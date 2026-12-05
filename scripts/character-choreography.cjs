const {graduateHand,typingHands,articulation,ownership}=require('./painted-hands.cjs');
// Coordinates are in the original paintings. Pelvis, spine and neck carry the
// head as one rigid piece. Arms inherit the same shoulder motion as the coat.
const clamp = x => Math.max(0, Math.min(1, x));
const smooth = x => { const v = clamp(x); return v*v*(3-2*v); };
const mix = (a,b,t) => a+(b-a)*t;
function rotate([x,y], cx,cy,degrees,weight=1) {
  const a=degrees*weight*Math.PI/180, c=Math.cos(a), s=Math.sin(a);
  return [cx+(x-cx)*c-(y-cy)*s, cy+(x-cx)*s+(y-cy)*c];
}
function blend(a,b,t) { return [mix(a[0],b[0],t),mix(a[1],b[1],t)]; }
function range(x,start,end) { return smooth((x-start)/(end-start)); }
function envelope(x,y,cx,cy,rx,ry) {
  return smooth(1-((x-cx)/rx)**2-((y-cy)/ry)**2);
}
// Interpolate the entire pose together, with soft arrival and a held beat
// where a character transfers weight or changes direction.
function pose(t,keys) {
  let i=1;
  while(i<keys.length-1 && t>keys[i][0]) i++;
  const a=keys[i-1],b=keys[i],dt=b[0]-a[0],f=clamp((t-a[0])/dt);
  function tangent(k,j) {
    if(k===0 || k===keys.length-1) return 0;
    const p=keys[k-1],q=keys[k],r=keys[k+1];
    const before=(q[j]-p[j])/(q[0]-p[0]),after=(r[j]-q[j])/(r[0]-q[0]);
    return before*after>0 ? 2*before*after/(before+after) : 0;
  }
  return a.slice(1).map((v,j)=>mix(v,b[j+1],smooth(f))
    +dt*f*(1-f)*((1-f)*tangent(i-1,j+1)-f*tangent(i,j+1)));
}
const capRelease=32/64;
const heldYaw=-48*Math.PI/180;
const boardCenter=[1433.5,239], tasselEye=[1530,246];
// Two contacts on the side of the mortarboard, away from the crown.
// The index hooks under the rim and the thumb presses just inboard of it.
const boardContact=[1343,218],indexPad=graduateHand[3].tip;
const thumbPad=[1329,331],thumbContact=[1356,221.5];
const rimDepth=4;
const heldPitch=.70;
const palmLength=Math.hypot(24,26),palmAxis=[24/palmLength,-26/palmLength];
// In the backhand the elbow leads, and the forearm passes across her chest
// before extending right. Its projected length is shortest across the torso.
// Columns: progress, upper-arm angle, wrist offset from elbow (x,y), disc yaw, bank.
const backhand=[
  [0,173,-116,55,-163,8], [.14,177,-120,66,-169,9],
  [.27,134,-91,26,-160,6], [.38,82,-28,-26,-137,1],
  [.445,53,7,-62,-113,-8], [.48,42,11,-81,-94,-14],
  [capRelease,35,47,-96,-76,-18], [.535,23,101,-108,-43,-24],
  [.58,13,83,-113,-12,-22], [.65,3,79,-121,4,-23],
  [.75,-4,75,-124,10,-27], [.84,-3,76,-122,8,-26], [1,-3,76,-122,8,-26]
];
function graduate(t) {
  const [upper,foreX,foreY,yawDegrees,bank]=pose(t,backhand);
  const yaw=yawDegrees*Math.PI/180;
  const [dip,spine,neck]=pose(t,[[0,3,-2,2],[.14,5,-2.8,2.5],
    [.38,2,-.8,1],[capRelease,-3,1.4,-2],[.68,-5,2.4,-4],[.84,-4,2,-4],[1,-4,2,-4]]);
  function torso(x,y) {
    const w=range(y,938,705);
    let p=rotate([x,y],1095,913,spine,w);
    return [p[0]+w*dip*.14,p[1]+w*dip];
  }
  const elbow=rotate([1275,509],1207,590,upper);
  const armLength=Math.hypot(41,123);
  const curl=[
    [.597,-73,116,1,.38,.27], [.59,-68,112,0,.38,.29],
    [.581,-45,109,-1,.39,.33], [.57,-48,100,-1,.42,.44]
  ];
  const joints=graduateHand.slice(0,4).map((digit,i)=>{
    const [end,knuckle,hinge,spread,depth,proximal]=curl[i];
    const held=1-range(t,capRelease,end);
    const relax=range(t,.69,.8);
    return articulation(digit,held*knuckle+(1-held)*spread+relax*3,
      held*hinge+relax*(i<2?8:4),held*depth,held*proximal);
  });
  const nominal=[elbow[0]+foreX,elbow[1]+foreY];
  const unfurl=range(t,capRelease,.64);
  const breadth=mix(.80,1,unfurl);
  const opposition=1-range(t,capRelease,.57);
  const thumbAdvance=20*opposition,thumbAcross=6*opposition;
  function local(x,y) {
    return [(x-1316)*palmAxis[0]+(y-386)*palmAxis[1],
      (-(x-1316)*palmAxis[1]+(y-386)*palmAxis[0])*breadth];
  }
  const index=local(...joints[3](...indexPad));
  // The rim follows the sweep of the backhand. Work back from that contact
  // to the wrist with a rigid palm, so turning the board cannot shear skin.
  const lever=rotate([34,-46],0,0,34);
  const sweep=rotate(spinInPlane(...lever,yaw,1),0,0,bank);
  const direction=Math.atan2(foreY,foreX);
  const natural=rotate(index,0,0,direction*180/Math.PI);
  // The follow-through carries out to her right as the cap gains height.
  natural[0]+=26;
  natural[1]+=20+12*(1-range(t,.66,.78));
  const target=blend(sweep,natural,unfurl).map((v,i)=>nominal[i]+v);
  const vx=target[0]-elbow[0],vy=target[1]-elbow[1],span=Math.hypot(vx,vy);
  const angle=Math.atan2(vy,vx)-Math.asin(Math.max(-1,Math.min(1,index[1]/span)));
  const ux=Math.cos(angle),uy=Math.sin(angle);
  const length=Math.sqrt(Math.max(0,span*span-index[1]*index[1]))-index[0];
  const dx=ux*length,dy=uy*length;
  const reach=Math.hypot(dx,dy);
  function palm(x,y,thenar) {
    const [along,across]=local(x,y);
    // The thumb rolls across the palm at its base. Carry the web with it
    // and pin the heel at the wrist as the four knuckles support the rim.
    const web=thenar ?? (range(along,1,17)*range(across/breadth,-6,-18));
    const l=along+web*thumbAdvance,w=across+web*thumbAcross;
    return [elbow[0]+dx+ux*l-uy*w,elbow[1]+dy+uy*l+ux*w];
  }
  // Oppose the thumb to the supporting index. Its pad presses the top
  // surface while the other fingers fold under the rim.
  const inset=rotate(spinInPlane(thumbContact[0]-boardContact[0],thumbContact[1]-boardContact[1],
    heldYaw+yaw,heldPitch),0,0,bank);
  inset[1]-=rimDepth;
  const a=index[0]+ux*inset[0]+uy*inset[1]-thumbAdvance;
  const b=(index[1]-uy*inset[0]+ux*inset[1]-thumbAcross)/breadth;
  const at=[1316+palmAxis[0]*a-palmAxis[1]*b,386+palmAxis[1]*a+palmAxis[0]*b];
  const thumb=graduateHand[4],delta=(p,q)=>[p[0]-q[0],p[1]-q[1]];
  const first=delta(thumb.hinge,thumb.root),second=delta(thumbPad,thumb.hinge),aim=delta(at,thumb.root);
  const l1=Math.hypot(...first),l2=Math.hypot(...second),d=Math.hypot(...aim);
  const opening=-Math.acos(Math.max(-1,Math.min(1,(d*d-l1*l1-l2*l2)/(2*l1*l2))));
  const base=Math.atan2(aim[1],aim[0])-Math.atan2(l2*Math.sin(opening),l1+l2*Math.cos(opening));
  const deg=180/Math.PI;
  const knuckle=(base-Math.atan2(first[1],first[0]))*deg;
  const hinge=opening*deg-(Math.atan2(second[1],second[0])-Math.atan2(first[1],first[0]))*deg;
  const press=1-range(t,capRelease,.553);
  joints.push(articulation(thumb,press*knuckle,press*hinge));
  function throwArm(x,y,thenar) {
    const along=((x-1275)*41-(y-509)*123)/armLength;
    const across=((x-1275)*123+(y-509)*41)/armLength;
    const forearm=[elbow[0]+dx*along/armLength-dy*across/reach,
      elbow[1]+dy*along/armLength+dx*across/reach];
    const sleeve=rotate([x,y],1207,590,upper);
    let point=blend(sleeve,forearm,range(along,-22,42));
    if(along>armLength-16) {
      point=blend(point,palm(x,y,thenar),range(along,armLength-16,armLength+12));
    }
    return torso(...point);
  }
  function body(x,y) {
    const head=range(y,651,541)*(1-range(x,1165,1230));
    const res=torso(...rotate([x,y],1104,626,neck,head));
    const stole=envelope(x,y,1058,790,132,170);
    res[0]+=stole*(spine*1.3-dip*.11);
    return blend([x,y],res,range(y,892,776));
  }
  const digits=joints.map((bend,i)=>(x,y)=>throwArm(...bend(x,y),i===4?1:0));
  const grip=digits[3](...indexPad);
  // The middle pad rolls along the same underside as the index while the
  // board turns. The adjustment fades into the proximal finger at its base.
  const middle=graduateHand[2],bendMiddle=digits[2],pad=bendMiddle(...middle.tip);
  const tangent=rotate(spinInPlane(98,-48.6,heldYaw+yaw,heldPitch),0,0,bank+spine);
  const norm=Math.hypot(...tangent),nx=tangent[1]/norm,ny=-tangent[0]/norm;
  const contact=(1.5-(pad[0]-grip[0])*nx-(pad[1]-grip[1])*ny)*(1-range(t,capRelease,.55));
  const mx=middle.tip[0]-middle.root[0],my=middle.tip[1]-middle.root[1];
  digits[2]=(x,y)=>{
    const point=bendMiddle(x,y);
    const weight=smooth(((x-middle.root[0])*mx+(y-middle.root[1])*my)/(mx*mx+my*my));
    return [point[0]+weight*contact*nx,point[1]+weight*contact*ny];
  };
  const hand=(x,y)=>(digits[ownership(x,y,graduateHand).selected] || throwArm)(x,y);
  return {body,arm:throwArm,hand,digits,grip,yaw,bank:bank+spine};
}
function capCenter(character) {
  const offset=rotate(spinInPlane(boardCenter[0]-boardContact[0],boardCenter[1]-boardContact[1],heldYaw+character.yaw,heldPitch),0,0,character.bank);
  return [character.grip[0]+offset[0],character.grip[1]+offset[1]-rimDepth];
}
// The painted square's two projected half-diagonals, from its centre
// to the right and front corners. Work in that plane for a disc-like spin.
const longX=106.5,longY=12.5,shortX=8.5,shortY=61;
const determinant=longX*shortY-shortX*longY;
function spinInPlane(x,y,angle,flatten) {
  const u=(shortY*x-shortX*y)/determinant, v=(longX*y-longY*x)/determinant;
  const a=u*Math.cos(angle)-v*Math.sin(angle), b=u*Math.sin(angle)+v*Math.cos(angle);
  return [a*longX+b*shortX,(a*longY+b*shortY)*flatten];
}
// Measure the velocity of the rim-held board, including its sweep around the
// fingertips. A fixed release also makes the handoff reversible on scroll.
const launch=graduate(capRelease), sampleInterval=1/4096;
const previousGrip=graduate(capRelease-sampleInterval);
const launchCenter=capCenter(launch), previousCenter=capCenter(previousGrip);
const launchVelocity=launchCenter.map((v,i)=>(v-previousCenter[i])/sampleInterval);
const spinSpeed=(launch.yaw-previousGrip.yaw)/sampleInterval;
const bankSpeed=(launch.bank-previousGrip.bank)/sampleInterval;
const airborneYaw=elapsed=>launch.yaw+spinSpeed*Math.log1p(.55*elapsed)/.55;
const tasselInFront=t=>Math.sin(heldYaw+(t<=capRelease ? pose(t,backhand)[3]*Math.PI/180 : airborneYaw(t-capRelease)))>=0;

function capLayers(center,yaw,bank,flatten=1) {
  function place(offset) {
    const p=rotate(offset,0,0,bank);
    return [center[0]+p[0],center[1]+p[1]];
  }
  const board=(x,y)=>place(spinInPlane(x-boardCenter[0],y-boardCenter[1],heldYaw+yaw,flatten));
  const crown=(x,y)=>place([x-boardCenter[0],(y-boardCenter[1])*flatten]);
  return {board,crown};
}
function capFlight(elapsed) {
  const flight=elapsed/(1+6.8*elapsed);
  const bank=launch.bank+bankSpeed*elapsed*Math.exp(-elapsed/.055)
    +(-10-launch.bank)*range(elapsed,0,.22);
  const glide=elapsed/(1+10.9*elapsed);
  const center=[launchCenter[0]+launchVelocity[0]*glide,
    launchCenter[1]+launchVelocity[1]*flight+420*flight*flight];
  return capLayers(center,airborneYaw(elapsed),bank,mix(heldPitch,.84,range(elapsed,0,.16)));
}
function gradCap(t,character) {
  let {board,crown}=capLayers(capCenter(character),character.yaw,character.bank,heldPitch);
  const [swing]=pose(t,[[0,-2],[.14,-3],[.32,10],[.48,25],[capRelease,30],[1,0]]);
  let cordAngle=swing;
  if(t>capRelease) {
    const elapsed=t-capRelease,current=capFlight(elapsed);
    board=current.board;
    crown=current.crown;
    const eye=board(...tasselEye);
    const trailing=capFlight(Math.max(0,elapsed-.029)).board(...tasselEye);
    // The weight of the threads keeps them below the eye. Their delayed
    // response to the orbit makes the rotation legible between corners.
    const trail=Math.atan2(eye[0]-trailing[0],87+trailing[1]-eye[1])*180/Math.PI;
    cordAngle=mix(swing,trail,range(elapsed,0,.055));
  }
  const eye=board(...tasselEye);
  const tassel=(x,y)=>{
    const offset=rotate([x-tasselEye[0],y-tasselEye[1]],0,0,cordAngle);
    return [eye[0]+offset[0],eye[1]+offset[1]];
  };
  const edge=(x,y)=>{
    const top=board(x,y);
    return [top[0],top[1]+rimDepth];
  };
  return {board,crown,tassel,edge};
}
// Rest paths run through the painted waves from their attachments to their
// tips. Each segment keeps its length as a single breeze travels down it.
const cityLocks=[
  {path:[[1085,285],[1065,320],[1043,347],[1016,359],[989,371]],delay:0,turn:[7.8,9,3,3.4]},
  {path:[[1096,300],[1065,345],[1041,374],[1008,394],[997,423]],delay:.025,turn:[4,6.7,7.2,6.3]},
  {path:[[1090,328],[1050,380],[1029,418],[1020,454],[1033,475]],delay:.055,turn:[1.3,4.6,9.3,15.1]},
  {path:[[1124,328],[1073,392],[1048,438],[1062,485],[1049,501]],delay:.085,turn:[1.2,4.2,8.4,13.8]},
  {path:[[1173,338],[1124,397],[1096,456],[1100,491],[1109,526]],delay:.12,turn:[1,3.7,7.5,12.2]},
  {path:[[1217,350],[1187,407],[1157,453],[1133,490],[1134,520]],delay:.16,turn:[.8,2.8,5.7,9.2]}
];
// Trace the returns at the silhouette: the long guides above describe the
// weight of the bob, but a straight chord misses the hook at the very end.
const cityCurls=[
  {path:[[1021,432],[1018,444],[1017,454],[1018,461],[1021,465]],toward:146},
  {path:[[1030,444],[1032,456],[1038,466],[1040,471],[1037,475],[1031,476]],toward:142},
  {path:[[1073,481],[1072,490],[1067,496],[1059,500],[1052,500],[1047,498]],toward:145},
  {path:[[1090,488],[1087,498],[1084,505],[1077,510],[1069,512],[1063,510]],toward:147},
  {path:[[1110,493],[1106,504],[1106,513],[1108,521],[1112,527]],toward:150},
  {path:[[1136,486],[1132,498],[1130,508],[1131,515],[1135,521]],toward:151}
];

function unfoldCityCurls(t,drape) {
  const controls=[];
  for(const {path,toward} of cityCurls) {
    const first=path[0];
    const lag=.16+.10*range(first[0],995,1136);
    const load=range(t,lag,lag+.61);
    const posed=path.map(point=>drape(...point));
    let [qx,qy]=posed[0];
    let previous=Math.atan2(posed[1][1]-qy,posed[1][0]-qx);
    controls.push({x:qx,y:qy,dx:0,dy:0});
    for(let i=1;i<path.length;i++) {
      const [x,y]=posed[i],dx=x-posed[i-1][0],dy=y-posed[i-1][1];
      const angle=Math.atan2(dy,dx);
      const tangent=previous+Math.atan2(Math.sin(angle-previous),Math.cos(angle-previous));
      previous=tangent;
      // Keep the attachment tangent. The finer end gives up more curvature
      // than the bend above it, with each piece retaining its painted length.
      const give=range(i-.5,0,path.length-1);
      const heading=tangent+(toward*Math.PI/180-tangent)*.51*give*load;
      const restLength=Math.hypot(path[i][0]-path[i-1][0],path[i][1]-path[i-1][1]);
      const length=mix(Math.hypot(dx,dy),restLength,load);
      qx+=length*Math.cos(heading);
      qy+=length*Math.sin(heading);
      controls.push({x,y,dx:qx-x,dy:qy-y});
    }
  }
  // Fit a local rigid transform to the neighbouring landmarks. The paint
  // on either side of a strand follows its centreline at the same width.
  return (x,y)=>{
    const active=range(y,421,444)*(1-range(y,535,553))*(1-range(x,1147,1171));
    if(!active) return [x,y];
    let weight=0,px=0,py=0,dx=0,dy=0,dot=0,cross=0;
    for(const c of controls) {
      const rx=c.x-x,ry=c.y-y,d2=rx*rx+ry*ry;
      const w=1/(d2+.25)**1.7;
      weight+=w; px+=w*rx; py+=w*ry;
      dx+=w*c.dx; dy+=w*c.dy;
      dot+=w*(rx*(rx+c.dx)+ry*(ry+c.dy));
      cross+=w*(rx*c.dy-ry*c.dx);
    }
    px/=weight; py/=weight; dx/=weight; dy/=weight;
    // Remove the translation before finding the best local rotation.
    dot-=weight*(px*(px+dx)+py*(py+dy));
    cross-=weight*(px*dy-py*dx);
    const length=Math.hypot(dot,cross),cos=dot/length,sin=cross/length;
    return [x+active*(dx+(1-cos)*px+sin*py),y+active*(dy+(1-cos)*py-sin*px)];
  };
}
function nycHair(t) {
  const segments=cityLocks.map(({path,delay,turn})=>{
    let placed=path[0];
    return path.slice(1).map((end,i)=>{
      const start=path[i],dx=end[0]-start[0],dy=end[1]-start[1];
      const arrival=delay+i*.05;
      const pressure=.72*range(t,arrival,arrival+.42)+.28*range(t,arrival+.40,arrival+.69);
      const angle=turn[i]*pressure*Math.PI/180;
      const cos=Math.cos(angle),sin=Math.sin(angle);
      const next=[placed[0]+cos*dx-sin*dy,placed[1]+sin*dx+cos*dy];
      const segment={start,dx,dy,length2:dx*dx+dy*dy,cos,sin,
        ax:placed[0]-start[0],ay:placed[1]-start[1],bx:next[0]-end[0],by:next[1]-end[1]};
      placed=next;
      return segment;
    });
  });
  function drape(x,y) {
    const free=range(y,297,352)*(1-range(x,1170,1224));
    if(!free) return [x,y];
    let sum=0,drift=0,lift=0;
    for(const chain of segments) {
      for(const bone of chain) {
        const rx=x-bone.start[0],ry=y-bone.start[1];
        const f=clamp((rx*bone.dx+ry*bone.dy)/bone.length2);
        const distance=(rx-bone.dx*f)**2+(ry-bone.dy*f)**2;
        const ox=rx-bone.dx*f,oy=ry-bone.dy*f;
        const weight=Math.exp(-distance/(2*17**2));
        drift+=weight*(mix(bone.ax,bone.bx,f)+(bone.cos-1)*ox-bone.sin*oy);
        lift+=weight*(mix(bone.ay,bone.by,f)+bone.sin*ox+(bone.cos-1)*oy);
        sum+=weight;
      }
    }
    if(!sum) return [x,y];
    // The tips lose a little height as the gust eases, still trailing left.
    const lag=.09*range(x,1020,1140);
    const rise=range(y,370,495)*(4.6*range(t,.10+lag,.63+lag)-1.4*range(t,.73,.98));
    return [x+free*drift/sum,y+free*(lift/sum-rise)];
  }
  if(t<=.16) return drape;
  const unfold=unfoldCityCurls(t,drape);
  return (x,y)=>unfold(...drape(x,y));
}
function nycCoat(t) {
  // The same gust catches the free back panel later. The shoulder seam
  // and the cloth under the weight of the tote stay anchored.
  const swell=3*range(t,.23,.78),hem=4*range(t,.29,.94);
  return (x,y)=>{
    const depth=range(y,545,870);
    const free=range(y,545,683)*(1-range(x,995,1136));
    const drift=free*mix(swell,hem,depth);
    return [x-drift,y-drift*.16*depth*(1-range(y,900,941))];
  };
}
// Each terminal character belongs to a visible digit. The thumb supplies
// the space while the other fingers hover above their own keys.
const strokes=[[.14,0,'index'],[.238,1,'middle'],[.326,1,'index'],[.42,1,'thumb'],
  [.53,0,'index'],[.627,0,'middle'],[.71,0,'ring'],[.815,0,'index'],[.91,0,'ring']];
function building(t) {
  const transforms=[];
  for(const [side,digits] of typingHands.entries()) {
    const cx=side===0?1076:1174,cy=side===0?696:662;
    const support=strokes.filter(([,hand])=>hand===side).reduce((sum,[at])=>
      sum+Math.exp(-(((t-at+.01)/.052)**2)),0);
    const palm=(x,y)=>rotate([x,y],cx,cy,-.65*support,range(x,cx,cx-30));
    transforms.push(palm);
    for(const digit of digits) {
      let lift=0,contact=0,rebound=0;
      for(const [at,hand,name] of strokes) {
        if(hand!==side || name!==digit.name) continue;
        lift+=Math.exp(-(((t-at+.044)/.024)**2));
        contact+=Math.exp(-(((t-at)/.015)**2));
        rebound+=Math.exp(-(((t-at-.028)/.021)**2));
      }
      const thumb=digit.name==='thumb',longIndex=side===1 && digit.name==='index';
      const rest=thumb?2.5:4,travel=thumb?7:longIndex?10:13;
      const occluded=(side===1 && digit.name==='middle') || (side===0 && digit.name==='ring');
      const knuckle=rest*(1-contact)+travel*lift+3*rebound;
      const hinge=(thumb?1:4)*(1-contact)+4*lift-2*rebound;
      const bend=articulation(digit,knuckle*(occluded ? .62 : 1),hinge);
      transforms.push((x,y)=>palm(...bend(x,y)));
    }
  }
  return transforms;
}
function speaking(t) {
  const [shift,elbow,look]=pose(t,[[0,0,0,0],[.18,-.55,3,-.8],
    [.43,.5,-4,1],[.60,.65,-6,1.5],[.81,.1,-2,.5],[1,0,0,0]]);
  const torso=(x,y)=>rotate([x,y],1140,874,shift);
  function arm(x,y) {
    // This is one rigid forearm from cuff to fingertips. Rotation about
    // the elbow preserves the palm and sleeve proportions at every angle.
    return torso(...rotate([x,y],1319,673,elbow));
  }
  function body(x,y) {
    const neck=range(y,457,351);
    return torso(...rotate([x,y],1152,412,look,neck));
  }
  return {body,arm};
}
module.exports={graduate,gradCap,boardCenter,boardContact,capRelease,tasselInFront,cityLocks,nycHair,nycCoat,building,speaking,strokes,clamp,range,blend};
