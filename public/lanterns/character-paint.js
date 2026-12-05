// A lattice shares vertices across the entire figure. Pose data contains only
// displacements. The original paint supplies every displayed frame at full detail.
(() => {
  function geometry(layers,textureWidth,textureHeight,alternateOrder) {
    const xy=[],uv=[],held=[],indices=[],starts=[];
    for (const {box:[x,y,w,h],top,cols,rows,heldOffset=0} of layers) {
      starts.push(indices.length);
      const first=xy.length/2;
      for(let row=0;row<rows;row++) for(let col=0;col<cols;col++) {
        const u=col/(cols-1),v=row/(rows-1);
        xy.push(x+w*u,y+h*v);
        // Sample inside each atlas panel, including its transparent padding.
        uv.push((.5+(w-1)*u)/textureWidth,(top+.5+(h-1)*v)/textureHeight);
        held.push(heldOffset/textureWidth);
        if (row+1<rows && col+1<cols) {
          const a=first+row*cols+col,b=a+1,c=a+cols,d=c+1;
          indices.push(a,b,d,a,d,c);
        }
      }
    }
    starts.push(indices.length);
    const normal=new Uint16Array(indices);
    let alternate;
    if(alternateOrder) {
      alternate=new Uint16Array(normal.length);
      let offset=0;
      for(const layer of alternateOrder) {
        const group=normal.subarray(starts[layer],starts[layer+1]);
        alternate.set(group,offset);
        offset+=group.length;
      }
    }
    return {rest:new Float32Array(xy),uv:new Float32Array(uv),held:new Float32Array(held),indices:normal,alternate};
  }

  function hardware(gl,mesh,image,width,height) {
    function compile(type,source) {
      const shader=gl.createShader(type);
      gl.shaderSource(shader,source); gl.compileShader(shader);
      if(!gl.getShaderParameter(shader,gl.COMPILE_STATUS)) throw Error('Character shader compilation failed');
      return shader;
    }
    const program=gl.createProgram();
    gl.attachShader(program,compile(gl.VERTEX_SHADER,
      'attribute vec2 p; attribute vec2 uv; attribute float held; uniform vec2 size; varying vec2 at; varying float shift; void main(){at=uv; shift=held; gl_Position=vec4((p/size*2.-1.)*vec2(1.,-1.),0.,1.);}'));
    gl.attachShader(program,compile(gl.FRAGMENT_SHADER,
      `precision mediump float;
       varying vec2 at; varying float shift; uniform sampler2D paint; uniform float grip;
       void main(){
         vec4 color=texture2D(paint,at);
         if(shift>0.0 && grip>0.0) color=mix(color,texture2D(paint,at+vec2(shift,0.0)),grip);
         gl_FragColor=color;
       }`));
    gl.linkProgram(program);
    if(!gl.getProgramParameter(program,gl.LINK_STATUS)) throw Error('Character shader linking failed');
    gl.useProgram(program);
    function attribute(name,data,usage,components=2) {
      const buffer=gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER,buffer); gl.bufferData(gl.ARRAY_BUFFER,data,usage);
      const index=gl.getAttribLocation(program,name);
      gl.enableVertexAttribArray(index); gl.vertexAttribPointer(index,components,gl.FLOAT,false,0,0);
    }
    attribute('uv',mesh.uv,gl.STATIC_DRAW);
    attribute('held',mesh.held,gl.STATIC_DRAW,1);
    attribute('p',mesh.rest,gl.DYNAMIC_DRAW);
    const gripUniform=gl.getUniformLocation(program,'grip');
    gl.uniform2f(gl.getUniformLocation(program,'size'),width,height);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,gl.createBuffer());
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,mesh.indices,gl.STATIC_DRAW);
    gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);
    gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,image);
    for(const axis of [gl.TEXTURE_WRAP_S,gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D,axis,gl.CLAMP_TO_EDGE);
    for(const filter of [gl.TEXTURE_MIN_FILTER,gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D,filter,gl.LINEAR);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
    gl.viewport(0,0,gl.drawingBufferWidth,gl.drawingBufferHeight);
    let order=mesh.indices;
    return (positions,indices,grip)=>{
      gl.uniform1f(gripUniform,grip);
      if(order!==indices) {
        gl.bufferSubData(gl.ELEMENT_ARRAY_BUFFER,0,indices);
        order=indices;
      }
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.bufferSubData(gl.ARRAY_BUFFER,0,positions);
      gl.drawElements(gl.TRIANGLES,mesh.indices.length,gl.UNSIGNED_SHORT,0);
    };
  }

  // Canvas fallback uses the same joints and atlas on devices without WebGL.
  function software(canvas,mesh,image,width,height) {
    const scale=Math.min(1,540/width);
    canvas.width=Math.round(width*scale); canvas.height=Math.round(height*scale);
    const ctx=canvas.getContext('2d');
    const source=document.createElement('canvas');
    source.width=image.naturalWidth; source.height=image.naturalHeight;
    const sampler=source.getContext('2d',{willReadFrequently:true});
    sampler.drawImage(image,0,0);
    const texture=sampler.getImageData(0,0,source.width,source.height).data;
    const pixels=ctx.createImageData(canvas.width,canvas.height), data=pixels.data;
    const uv=Float32Array.from(mesh.uv,(v,i)=>v*(i%2?source.height:source.width)-.5);
    return (vertices,indices,grip)=>{
      data.fill(0);
      for(let i=0;i<indices.length;i+=3) {
        const a=indices[i]*2,b=indices[i+1]*2,c=indices[i+2]*2;
        const shift=grip ? Math.round(mesh.held[a/2]*source.width)*4 : 0;
        const ax=vertices[a]*scale,ay=vertices[a+1]*scale;
        const bx=vertices[b]*scale,by=vertices[b+1]*scale,cx=vertices[c]*scale,cy=vertices[c+1]*scale;
        const det=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);
        // A curled phalanx can turn its paint away from the viewer. WebGL
        // samples both windings, so do the same in the software renderer.
        if(Math.abs(det)<=.001) continue;
        const left=Math.max(0,Math.floor(Math.min(ax,bx,cx))),right=Math.min(canvas.width-1,Math.ceil(Math.max(ax,bx,cx)));
        const top=Math.max(0,Math.floor(Math.min(ay,by,cy))),bottom=Math.min(canvas.height-1,Math.ceil(Math.max(ay,by,cy)));
        for(let y=top;y<=bottom;y++) for(let x=left;x<=right;x++) {
          const dx=x+.5-ax,dy=y+.5-ay;
          const u=(dx*(cy-ay)-dy*(cx-ax))/det,v=((bx-ax)*dy-(by-ay)*dx)/det;
          if(u<0 || v<0 || u+v>1) continue;
          // Filter premultiplied colors, like the GPU. Nearest-neighbor
          // sampling makes a fingertip shimmer as it crosses a subpixel.
          const tx=Math.max(0,uv[a]+u*(uv[b]-uv[a])+v*(uv[c]-uv[a]));
          const ty=Math.max(0,uv[a+1]+u*(uv[b+1]-uv[a+1])+v*(uv[c+1]-uv[a+1]));
          const ix=Math.floor(tx),iy=Math.floor(ty),fx=tx-ix,fy=ty-iy;
          const tl=(iy*source.width+ix)*4,tr=ix+1<source.width?tl+4:tl;
          const row=iy+1<source.height?source.width*4:0,bl=tl+row,br=tr+row;
          const w0=(1-fx)*(1-fy)*texture[tl+3]/255,w1=fx*(1-fy)*texture[tr+3]/255;
          const w2=(1-fx)*fy*texture[bl+3]/255,w3=fx*fy*texture[br+3]/255;
          const alpha=w0+w1+w2+w3, dst=(y*canvas.width+x)*4;
          if(!alpha) continue;
          for(let ch=0;ch<3;ch++) {
            let color=w0*texture[tl+ch]+w1*texture[tr+ch]+w2*texture[bl+ch]+w3*texture[br+ch];
            if(shift) {
              const held=w0*texture[tl+ch+shift]+w1*texture[tr+ch+shift]
                +w2*texture[bl+ch+shift]+w3*texture[br+ch+shift];
              color+=grip*(held-color);
            }
            data[dst+ch]=color+(1-alpha)*data[dst+ch];
          }
          data[dst+3]=255;
        }
      }
      ctx.putImageData(pixels,0,0);
    };
  }

  window.createCharacterPainter=(canvas,layout,image,deltas)=>{
    const [, ,width,height]=layout.box;
    const mesh=geometry(layout.layers,image.naturalWidth,image.naturalHeight,layout.alternate?.order);
    const count=mesh.rest.length,positions=new Float32Array(count);
    if(deltas.length!==count*layout.frames) throw Error('Character poses do not match the illustration');
    for(let i=count;i<deltas.length;i++) deltas[i]+=deltas[i-count];
    const gl=canvas.getContext('webgl',{alpha:true,antialias:false,premultipliedAlpha:true,preserveDrawingBuffer:true});
    const draw=gl ? hardware(gl,mesh,image,width,height) : software(canvas,mesh,image,width,height);
    return t=>{
      const frame=t*(layout.frames-1);
      const a=Math.floor(frame)*count,b=Math.ceil(frame)*count,f=frame-Math.floor(frame);
      for(let j=0;j<count;j++) positions[j]=mesh.rest[j]+(deltas[a+j]+f*(deltas[b+j]-deltas[a+j]))/32;
      let grip=0;
      if(layout.gripFade) {
        const [start,end]=layout.gripFade,open=Math.min(1,Math.max(0,(t-start)/(end-start)));
        grip=1-open*open*(3-2*open);
      }
      draw(positions,layout.alternate?.frames[Math.round(frame)] ? mesh.alternate : mesh.indices,grip);
    };
  };
})();
