// The figure and its props share the original painting's coordinate system.
(() => {
  const W = 1672, H = 941;
  const clamp = n => Math.max(0, Math.min(1, n));
  const ease = n => { const t = clamp(n); return t * t * (3 - 2 * t); };
  const motionPath = '/lanterns/roadmap/motion/';

  function graduationProgress(local) {
    const t=ease((local+.18)/.72);
    // Clear the shoulder a little sooner and spend more scroll distance on
    // the closed grip. The wrist accelerates back into the upward flick.
    const reveal=ease((t-.17)/.18),hold=ease((t-.35)/.23),flight=ease((t-.58)/.21);
    return clamp(t+.05*reveal-.105*hold+.055*flight);
  }

  function canvasAt(parent, x, y, width, height, artWidth = W) {
    const canvas = document.createElement('canvas');
    canvas.className = 'scene-detail';
    canvas.width = width;
    canvas.height = height;
    Object.assign(canvas.style, {
      left: 100*x/artWidth+'%', top: 100*y/H+'%',
      width: 100*width/artWidth+'%', height: 100*height/H+'%'
    });
    parent.append(canvas);
    return canvas;
  }
  const detailCanvas=(...args)=>canvasAt(...args).getContext('2d');

  function city(plane, image) {
    const ctx = detailCanvas(plane,0,599,953,157);
    return t => {
      // Bend the illuminated reflections between the shore and the railing.
      ctx.save();
      ctx.beginPath();
      // Keep the water behind the coat even at the widest part of its billow.
      ctx.moveTo(0,0); ctx.lineTo(953,0); ctx.lineTo(924,157);
      ctx.lineTo(0,139); ctx.closePath(); ctx.clip();
      for (let y=0; y<157; y+=3) {
        const depth = y/157;
        const shift = (2+8*depth)*Math.sin(depth*19-t*8)*Math.sin(depth*Math.PI);
        ctx.drawImage(image,0,599+y,965,3,-6+shift,y,965,3);
      }
      ctx.restore();
    };
  }

  function desk(plane, image, timing) {
    const ctx = detailCanvas(plane,650,309,450,380);
    const command = 'run tests';
    return t => {
      ctx.clearRect(0,0,450,380);
      const light = ctx.createRadialGradient(113,111,8,113,111,132);
      light.addColorStop(0,'rgba(255,195,106,'+(.06+.16*Math.sin(Math.PI*t))+')');
      light.addColorStop(1,'rgba(255,174,83,0)');
      ctx.fillStyle = light; ctx.fillRect(0,0,285,282);
      ctx.save();
      ctx.translate(213,238); ctx.rotate(-.032);
      ctx.font = '12px monospace'; ctx.fillStyle = '#f9dfbd';
      const typed = command.slice(0,timing.strokes.filter(hit => t >= hit).length);
      ctx.fillText(typed,0,0);
      ctx.fillRect(ctx.measureText(typed).width+2,-8,2,9);
      ctx.restore();
    };
  }

  const ambience = {nyc:city, building:desk};
  let manifest;
  function loadManifest() {
    manifest ??= fetch(motionPath+'poses.json')
      .then(response => response.ok ? response.json() : null)
      .catch(() => null);
    return manifest;
  }

  window.createChapterMotion = (layer, requestPaint) => {
    const scene = layer.dataset.scene;
    if (scene === 'release') return null;
    let source = layer.querySelector('.chapter-illustration');
    const frame = document.createElement('div');
    frame.className = 'chapter-illustration painting-window';
    const plane = document.createElement('div');
    plane.className = 'painting-plane';
    let ready = false, loading = false;
    let waitForNextPass = false;
    let poses, drawFigure, paintAmbience, lastProgress;
    function prepare() {
      if (ready || !source.naturalWidth) return;
      frame.style.setProperty('--art-ratio', W/H);
      source.replaceWith(frame);
      source.className = 'painting-source';
      plane.append(source);
      frame.append(plane);
      ready = true;
      requestPaint();
    }
    async function loadFigure() {
      loading = true;
      const catalog = await loadManifest();
      if (!catalog?.[scene]) return;
      let canvas;
      try {
        const image = new Image();
        image.fetchPriority = 'low';
        image.src = motionPath + scene + '.webp';
        const readMesh=async()=>{
          const response=await fetch(motionPath+scene+'.mesh',{priority:'low'});
          if(!response.ok) throw Error('Missing character poses');
          const stream=response.body.pipeThrough(new DecompressionStream('gzip'));
          return new Int16Array(await new Response(stream).arrayBuffer());
        };
        const [coordinates]=await Promise.all([readMesh(),image.decode()]);
        poses=catalog[scene];
        canvas=canvasAt(plane,...poses.box,source.naturalWidth);
        drawFigure=window.createCharacterPainter(canvas,poses,image,coordinates);
        paintAmbience=ambience[scene]?.(plane,source,poses);
        // The painted cap is already airborne. Never reset a visible throw
        // to the starting pose if the motion data arrived late.
        waitForNextPass = scene === 'graduation' && Number(layer.style.opacity) > .1;
        canvas.addEventListener('webglcontextlost',()=>{
          canvas.remove();
          drawFigure=null;
          requestPaint();
        },{once:true});
      } catch {
        canvas?.remove();
        return;
      }
      requestPaint();
    }
    if (source.complete) prepare();
    else source.addEventListener('load',prepare,{once:true});
    // The final lantern climbs past the still painting and its canopy extension.
    if (scene==='community') return null;
    return (local, reduced) => {
      if (!ready) return;
      plane.toggleAttribute('data-still',reduced);
      if (reduced) return;
      if (!loading) {
        source = plane.querySelector('img');
        if (source.dataset.fullSrc) return;
        void loadFigure();
      }
      if (!drawFigure) return;
      if (waitForNextPass) {
        if (Number(layer.style.opacity) > .1) return;
        waitForNextPass = false;
      }
      // At the graduation stop the cap is still at her hip. The release happens
      // while the painting is fully legible, before the skyline dissolves in.
      const progress = scene==='graduation' ? graduationProgress(local) : ease((local+.48)/1.02);
      if (progress !== lastProgress) {
        drawFigure(progress);
        paintAmbience?.(progress);
        lastProgress=progress;
      }
      if (poses.cap) {
        const index=Math.round(progress*(poses.frames-1));
        const [x,y] = poses.cap[index];
        return {x:x/source.naturalWidth,y:y/source.naturalHeight,rx:.087,ry:.12};
      }
    };
  };
})();
