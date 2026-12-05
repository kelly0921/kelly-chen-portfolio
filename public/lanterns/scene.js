/* A single camera space keeps the river, lights and sky registered across chapters. */
(() => {
  const W = 1440, H = 900;
  const scenes = [];
  function random(seed) {
    return () => {
      seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
      return seed / 4294967296;
    };
  }
  function gradient(g, y, end, stops) {
    const fill = g.createLinearGradient(0,y,0,end);
    stops.forEach(([at,color]) => fill.addColorStop(at,color));
    return fill;
  }
  function glow(g,x,y,r,color) {
    const fill = g.createRadialGradient(x,y,0,x,y,r);
    fill.addColorStop(0,color); fill.addColorStop(1,'transparent');
    g.fillStyle=fill; g.fillRect(x-r,y-r,r*2,r*2);
  }
  function polygon(g, points, color) {
    g.fillStyle=color; g.beginPath(); points.forEach(([x,y],i) => i ? g.lineTo(x,y) : g.moveTo(x,y));
    g.closePath(); g.fill();
  }
  function ellipse(g,x,y,rx,ry,color) {
    g.fillStyle=color; g.beginPath(); g.ellipse(x,y,rx,ry,0,0,Math.PI*2); g.fill();
  }
  function ridge(g,rng,base,height,tint) {
    const points=[[0,H],[0,base]];
    for(let x=-60;x<W+90;x+=13) {
      points.push([x,base+Math.sin(x/160)*height+Math.cos(x/85)*height*.46+rng()*height*.16]);
    }
    points.push([W,H]); polygon(g,points,tint);
  }
  function windowArch(g,x,y,w,h,tint) {
    g.fillStyle=tint; g.beginPath(); g.moveTo(x,y+h); g.lineTo(x,y+w);
    g.quadraticCurveTo(x,y+w*.4,x+w/2,y);
    g.quadraticCurveTo(x+w,y+w*.4,x+w,y+w); g.lineTo(x+w,y+h); g.fill();
    g.fillStyle='#302a3b'; g.fillRect(x+w*.46,y+2,w*.09,h-2);
    g.fillRect(x,y+h*.59,w,h*.07);
  }
  function campus(g,rng) {
    const ground=688;
    for(const [x,y,w] of [[625,623,130],[720,595,142],[850,612,105],[1114,600,189],[1270,586,118]]) {
      g.fillStyle='#443746'; g.fillRect(x,y,w,ground-y);
      polygon(g,[[x-8,y],[x+19,y-35],[x+w-15,y-35],[x+w+8,y]],'#332c40');
      for(let j=8;j<w-8;j+=18) {
        windowArch(g,x+j,y+14,8,20,rng()>.4?'#ba865f':'#67505a');
        windowArch(g,x+j,y+43,8,18,'#765957');
      }
    }
    g.fillStyle='#3c3446'; g.fillRect(1007,478,74,202);
    polygon(g,[[1060,480],[1081,473],[1081,680],[1060,680]],'#2c293b');
    g.fillStyle='#403447'; g.fillRect(1002,469,82,10);
    polygon(g,[[1007,469],[1042,423],[1080,469]],'#303042');
    for(const x of [1005,1020,1063,1078]) {
      polygon(g,[[x-4,474],[x-3,448],[x,430],[x+3,448],[x+4,474]],'#373043');
    }
    for(const x of [1018,1033,1048]) windowArch(g,x,486,9,27,'#c99b74');
    ellipse(g,1040,538,13,14,'#62515b'); ellipse(g,1040,538,10,11,'#d5af84');
    g.strokeStyle='#51414a'; g.lineWidth=1.6; g.beginPath();g.moveTo(1035,534);g.lineTo(1040,538);g.lineTo(1043,531);g.stroke();
    for(const y of [520,560,610]) {g.fillStyle='#63505a';g.fillRect(1004,y,77,3);}
    for(const x of [1020,1044]) windowArch(g,x,570,10,23,'#8f6864');
    // The arcade joins the clock tower to the riverbank.
    g.fillStyle='#332e40';g.fillRect(820,650,365,37);
    for(let x=824;x<1180;x+=23) windowArch(g,x,654,14,31,'#9c786e');
  }
  function city(g,rng,row) {
    {
      for(let x=-10;x<W+60;) {
        const w=15+rng()*39, height=35+rng()*(row?144:94);
        const y=690-height;
        g.fillStyle=row?'#303347':'#474557';g.fillRect(x,y,w,height);
        if(rng()>.5)g.fillRect(x+w*.22,y-9,w*.55,12);
        for(let a=x+3;a<x+w-3;a+=7) for(let b=y+6;b<680;b+=10) {
          if(rng()>.55){g.fillStyle=rng()>.5?'#ba906e':'#777786';g.fillRect(a,b,2.2,3);}
        }
        x+=w+rng()*7;
      }
    }
    if(!row)return;
    const x=1025;
    polygon(g,[[x-31,681],[x-31,484],[x-21,484],[x-21,448],[x-13,448],[x-13,421],[x-5,413],[x,369],[x+4,413],[x+14,424],[x+14,449],[x+21,449],[x+21,484],[x+31,484],[x+31,681]],'#282d43');
    for(let j=-16;j<20;j+=7){g.fillStyle='#b19c85';g.fillRect(x+j,488,1.7,150);}
  }
  function spotlights(g,progress,time) {
    for(const x of [350,970,1300]) {
      g.save();g.translate(x,105);
      g.rotate((1-progress)*.43+Math.sin(time*.18+x)*.035);g.translate(-x,-105);
      const beam=g.createLinearGradient(x,105,x-100,664);
      beam.addColorStop(0,'rgba(255,218,158,.30)');beam.addColorStop(1,'rgba(255,218,158,.015)');
      polygon(g,[[x-4,105],[x+4,105],[x-68,678],[x-316,678]],beam);
      glow(g,x,105,31,'rgba(255,225,180,.78)');g.restore();
    }
  }
  function stage(g) {
    polygon(g,[[420,672],[1320,672],[1440,750],[175,750]],'#73545b');
    g.fillStyle='#322a3c'; g.fillRect(175,750,1265,15);
    g.strokeStyle='#322b3b'; g.lineWidth=4;g.beginPath();g.moveTo(1000,672);g.lineTo(1000,590);g.lineTo(981,581);g.stroke();
    ellipse(g,980,580,6,3,'#241f30');
  }
  function audience(g,rng) {
    for(let i=0;i<115;i++) {
      const x=rng()*W, y=770+rng()*105;
      ellipse(g,x,y,10,13,'#242334');ellipse(g,x,y+31,24,27,'#242334');
    }
  }
  function paintScene(index) {
    const layer=document.createElement('canvas');layer.width=W;layer.height=H;
    const g=layer.getContext('2d'), rng=random(778+index);
    const skies=[
      ['#10182c','#34364f','#7e6275','#ca9485','#e6b18c'],
      ['#101c36','#323c60','#736782','#ac8290','#dfae91'],
      ['#12182b','#2d2c47','#514156','#846568','#ba8c7b']
    ][index];
    g.fillStyle=gradient(g,0,720,skies.map((s,i)=>[i/4,s]));g.fillRect(0,0,W,H);
    glow(g,1040,576,355,'rgba(255,192,127,.20)');
    for(let i=0;i<200;i++) {
      const x=rng()*W,y=rng()*490;
      ellipse(g,x,y,rng()*1.1+.2,.7,'rgba(255,234,204,'+(rng()*.54+.1)+')');
    }
    // Feathered cloud banks are assembled from translucent horizontal strokes.
    for(let i=0;i<43;i++){
      const x=rng()*W,y=90+rng()*490,span=42+rng()*187;
      for(let j=0;j<17;j++) {
        ellipse(g,x+(rng()-.5)*span,y+(rng()-.5)*14,span*(.12+rng()*.45),1+rng()*3,'rgba(166,141,165,.047)');
      }
    }
    ridge(g,rng,594,31,'#746477');ridge(g,rng,622,30,'#63586c');ridge(g,rng,648,28,'#514b60');
    return layer;
  }
  function water(g,rng) {
    ridge(g,rng,682,5,'#3d394a');
    g.fillStyle=gradient(g,689,H,[[0,'#948087'],[.16,'#806e7e'],[.64,'#464457'],[1,'#252b3d']]);g.fillRect(0,689,W,H-689);
    for(let i=0;i<3800;i++){
      const y=690+rng()*210,x=rng()*W;
      const warm=Math.abs(x-1000+Math.sin(y*.16)*30)<45+(y-689)*.72;
      g.fillStyle=warm?'rgba(255,197,137,'+(rng()*.23)+')':'rgba(44,43,67,'+(rng()*.25)+')';
      g.fillRect(x,y,2+rng()*(y-662)*.2,.4+rng()*1.4);
    }
  }
  function banks(g,rng) {
    // Dark headlands frame the bright water and keep the horizon open.
    polygon(g,[[0,625],[120,659],[239,698],[344,706],[393,717],[305,728],[134,732],[0,749]],'#292b3b');
    polygon(g,[[1440,650],[1370,678],[1291,692],[1232,708],[1320,715],[1440,727]],'#343041');
    for(let i=0;i<220;i++){
      const x=rng()*286,y=649+x*.19+rng()*19,r=3+rng()*13;
      ellipse(g,x,y,r,r*.64,'#2c2d3c');
    }
  }
  // Allocate just the painted bounds for each plane. Window grids, rooflines and
  // reflected ripples are rasterized once, independently of animation timing.
  const planes = new Map();
  function plane(g, draw, y, height, dx=0, dy=0, stretch=1, alpha=1) {
    if(alpha<=0 || stretch<=0)return;
    if(!planes.has(draw)){
      const layer=document.createElement('canvas');layer.width=W;layer.height=height;
      const painter=layer.getContext('2d');painter.translate(0,-y);
      draw(painter,random(117+height));planes.set(draw,layer);
    }
    g.save();g.globalAlpha=alpha;
    g.drawImage(planes.get(draw),dx,y+dy,W,height*stretch);
    g.restore();
  }
  const farCity=(g,rng)=>city(g,rng,0);
  const nearCity=(g,rng)=>city(g,rng,1);
  const rng=random(311);
  const lanterns=Array.from({length:64},(_,i)=>({
    x: i<4 ? [.84,.71,.93,.58][i] : rng(),
    y: i<4 ? [.35,.62,.75,.22][i] : .14+rng()*.72,
    size: i<4 ? [36,22,18,13][i] : 1.8+rng()**3*10,
    phase:rng()*6.28, speed:.8+rng()*1.2
  })).sort((a,b)=>a.size-b.size);
  function lantern(g,x,y,s,t,phase) {
    g.save();g.translate(x,y);g.rotate(Math.sin(t*.28+phase)*.105);g.scale(s,s);
    glow(g,0,0,1.85 + .13*Math.sin(t*.8+phase),'rgba(252,162,74,.23)');
    const paper=gradient(g,-.64,.65,[[0,'#dc9569'],[.27,'#efae73'],[.68,'#ffd691'],[.9,'#ffedb2'],[1,'#eab578']]);
    g.beginPath();g.moveTo(-.40,-.53);g.quadraticCurveTo(-.48,-.12,-.31,.47);
    g.quadraticCurveTo(.02,.63,.30,.46);g.quadraticCurveTo(.46,.05,.39,-.53);g.quadraticCurveTo(0,-.67,-.40,-.53);g.fillStyle=paper;g.fill();
    polygon(g,[[-.40,-.53],[-.23,-.56],[-.17,.48],[-.31,.47]],'rgba(169,84,55,.22)');
    if(s>45) {
      g.strokeStyle='rgba(156,83,48,.19)'; g.lineWidth=.005;
      for(let i=0;i<5;i++){
        const y=-.39+i*.18, edge=.405-(i/4)**2*.07;
        g.beginPath();g.moveTo(-edge,y);g.quadraticCurveTo(0,y+.095,edge,y);g.stroke();
      }
      g.beginPath();g.moveTo(.18,-.55);g.quadraticCurveTo(.21,-.06,.14,.48);g.stroke();
      glow(g,0,.30,.42,'rgba(255,248,187,.5)');
    }
    ellipse(g,0,-.53,.39,.073,'#b97e5f');ellipse(g,0,.47,.30,.07,'#bc855e');
    ellipse(g,.014,.43,.15,.082,'#fff2b7');g.restore();
  }
  function smooth(x){x=Math.min(1,Math.max(0,x));return x*x*(3-2*x);}

  // Each outline follows the same landmarks, clockwise from the crown.
  // Matching sections keep the cap tip attached to the tower spire and the
  // outstretched hand attached to the lower roofs throughout the transition.
  const shadowProfiles = [
    [
      // Graduate in profile, fingers extended just after releasing her cap.
      'M0 -242 Q12 -244 16 -235 Q18 -230 15 -227 C20 -227 15 -218 22 -214 C31 -209 34 -221 44 -214 C35 -216 35 -205 27 -206 C43 -203 45 -213 56 -205 C45 -208 43 -194 29 -196 Q20 -197 16 -194',
      'M16 -194 Q27 -193 30 -178 C31 -166 37 -156 45 -140 L29 -128 25 -132 25 -121 Q25 -116 21 -116 L19 -128 16 -125 14 -128 17 -139 12 -145',
      'M12 -145 Q10 -118 27 -92 Q36 -76 48 -62 Q44 -57 35 -58 Q28 -50 20 -53 L22 -15 Q22 -11 27 -8 L32 -6 Q36 -2 32 0 L12 0 8 -9 6 -47 Q0 -44 -6 -48 L-16 -12 -19 -4 Q-23 0 -41 -1 Q-47 -2 -43 -6 L-32 -12 -23 -49 Q-30 -53 -37 -50 L-46 -55',
      'M-46 -55 Q-28 -96 -21 -151 L-34 -157 -59 -191 -50 -199 -55 -215 -59 -227 -65 -239 Q-66 -244 -63 -242 L-55 -232 -59 -244 Q-59 -247 -57 -246 L-51 -234 -52 -242 Q-51 -246 -49 -241 L-45 -227 -45 -235 Q-43 -239 -42 -234 L-41 -224 -45 -214 -39 -201 -38 -198 -34 -201 -26 -183 -24 -181',
      'M-24 -181 Q-19 -187 -9 -190 Q-5 -194 -9 -200 Q-16 -198 -18 -203 L-18 -207 -20 -208 -19 -210 -23 -212 Q-25 -213 -22 -215 L-19 -219 -20 -222 Q-22 -236 -9 -241Z'
    ],
    [
      // The central setback tower shares the graduate’s crown and hemline.
      'M0 -247 L2 -222 7 -217 7 -204 12 -204 12 -191 18 -191 18 -157 30 -157 30 -141 41 -141 41 -100',
      'M41 -100 L48 -100 48 -123 55 -123 55 -137 58 -143 62 -137 62 -123 69 -123 69 -89 81 -89 81 -102 97 -102 97 -67 108 -67',
      'M108 -67 L122 -67 122 -51 137 -51 137 -14 149 -14 149 0 -155 0 -155 -25 -144 -25 -144 -51 -127 -51 -127 -77',
      'M-127 -77 L-113 -77 -113 -65 -99 -65 -99 -107 -91 -107 -91 -123 -83 -123 -83 -112 -75 -112 -75 -87 -65 -87 -65 -145 -61 -145 -61 -155 -48 -155 -48 -145 -44 -145 -44 -119',
      'M-44 -119 L-30 -119 -30 -136 -18 -136 -18 -191 -12 -191 -12 -204 -7 -204 -7 -217 -2 -222Z'
    ],
    [
      // Speaker: microphone at the mouth, free arm open toward the audience.
      'M0 -241 Q16 -242 19 -229 Q22 -220 15 -211 Q27 -217 28 -205 Q27 -191 37 -185 Q20 -185 16 -197 Q13 -203 10 -202 L6 -192',
      'M6 -192 Q19 -191 25 -177 L39 -157 60 -165 65 -174 Q67 -175 65 -168 L74 -172 Q79 -174 75 -169 L70 -165 78 -167 Q81 -166 77 -163 L64 -155 39 -143 Q32 -141 27 -148 L18 -156',
      'M18 -156 L16 -129 22 -99 17 -97 19 -53 23 -12 33 -5 Q35 -1 32 0 L12 0 5 -44 -3 -69 -8 -48 -26 -7 -26 0 -49 0 Q-52 -3 -44 -6 L-36 -14 -23 -61 -24 -99 -27 -102',
      'M-27 -102 L-21 -139 -20 -156 -32 -146 Q-42 -143 -46 -152 L-50 -184 -48 -192 -54 -194 -53 -198 -43 -195 -38 -203 Q-38 -209 -32 -210 Q-26 -210 -26 -205 Q-26 -200 -32 -200 L-39 -192 -38 -183 -36 -163 -24 -182',
      'M-24 -182 Q-18 -189 -7 -192 L-8 -201 Q-15 -200 -17 -207 L-18 -212 -23 -214 -19 -220 Q-20 -238 -7 -240Z'
    ]
  ];
  // Sample each open section separately. Z would close it back to the start
  // of that section, so spell out the final point of the complete outline.
  const crownHeights = [-242,-247,-241];
  function sampleProfile(sections, profile) {
    return sections.flatMap((section, index) => {
      const path = document.createElementNS('http://www.w3.org/2000/svg','path');
      path.setAttribute('d',section.replace(/Z$/, ' L0 ' + crownHeights[profile]));
      const length = path.getTotalLength();
      return Array.from({length: 128}, (_,i) => path.getPointAtLength(length * i / 128));
    });
  }
  // The alternatives share five silhouette landmarks with the production
  // figure. Each can therefore morph into the same skyline on the live page.
  const profile = shadowProfiles[0];
  // The portrait and mortarboard have independent silhouettes so only the
  // cap travels during the throw. Coordinates follow the supplied artwork.
  const portraitOrigin = { x: 650, y: 941 };
  const portraitOutline = [
    'M602 386 C642 374 683 392 690 432 Q691 437 695 440 L708 445 Q716 448 717 460 L721 475 718 482 Q728 490 729 499 Q729 505 716 511 Q703 514 698 523 Q690 548 697 570 L735 568 Q751 559 775 552 L787 518 Q798 511 819 517 Q843 477 870 444 L917 408 923 409 Q958 360 974 322 Q976 304 988 294 L1028 265 Q1034 263 1031 270 L1015 293 Q1034 288 1050 278 L1079 269 Q1088 267 1088 272 L1051 299',
    'M1051 299 L1083 294 Q1091 294 1087 299 L1048 315 1027 329 Q1006 336 1000 345 L944 456 Q954 496 952 550 L940 641 Q937 680 928 695 Q899 702 866 695 L825 707 774 762',
    'M774 762 Q794 849 791 941 L0 941',
    'M0 941 Q26 916 76 899 C92 849 118 805 168 783 Q215 752 249 754 Q292 755 351 777 L421 745 459 733 Q471 697 495 658 Q515 630 556 614 L595 599 617 577 Q601 599 568 594 Q540 592 531 575 Q522 554 537 528',
    'M537 528 Q527 516 531 500 Q538 486 543 483 C528 467 539 424 559 403 Q579 385 602 386'
  ];
  const portraitCap = new Path2D('M1216 44 L1338 126 1305 165 Q1288 205 1272 228 Q1238 177 1176 151 L1196 113Z');
  const portrait = new Image();
  let portraitRequested = false;
  function requestPortrait() {
    if (!portraitRequested) {
      portraitRequested = true;
      portrait.onload = () => window.dispatchEvent(new Event('graduate-art-ready'));
      portrait.src = '/lanterns/graduation-light.webp';
    }
    return portrait.complete && portrait.naturalWidth > 0;
  }
  const graduatePoses = {
    profile,
    horizon: portraitOutline,
    leap: [
      'M0 -242 Q15 -244 16 -230 Q25 -234 36 -225 C43 -220 47 -225 54 -226 Q48 -211 34 -215 Q24 -221 19 -215 Q17 -209 24 -201 L16 -194',
      'M16 -194 Q26 -193 35 -184 L55 -173 67 -172 78 -179 Q81 -178 76 -173 L71 -168 83 -171 Q86 -169 79 -165 L66 -160 Q44 -160 27 -167 L14 -158 12 -145',
      'M12 -145 Q19 -113 51 -87 L65 -70 Q49 -67 40 -60 L51 -42 74 -52 Q80 -54 81 -48 L62 -29 Q57 -22 51 -25 L22 -50 13 -48 -4 -29 -9 -7 -8 1 -18 8 -25 11 Q-31 10 -25 0 L-22 -11 -21 -37 -11 -55 Q-27 -52 -40 -59 L-46 -55',
      profile[3], profile[4]
    ],
    salute: [
      'M0 -242 Q16 -242 18 -226 Q17 -209 29 -201 Q19 -194 13 -194 L16 -194',
      'M16 -194 Q25 -202 34 -210 L49 -238 52 -248 54 -260 Q56 -265 57 -257 L57 -250 61 -262 Q64 -265 63 -259 L61 -249 66 -254 Q70 -256 68 -251 L60 -238 56 -234 51 -214 59 -210 42 -178 Q33 -159 20 -155 L12 -145',
      'M12 -145 Q16 -99 43 -56 L28 -52 12 -54 12 -12 19 -4 Q22 0 14 1 L2 1 -1 -42 -7 -51 -12 -14 -12 -5 Q-12 0 -21 0 L-35 0 Q-38 -3 -31 -6 L-24 -13 -23 -55 -46 -55',
      'M-46 -55 Q-25 -107 -22 -154 L-36 -165 -61 -192 -55 -197 -65 -214 -70 -217 -75 -228 Q-75 -232 -72 -229 L-66 -222 -70 -235 Q-69 -239 -66 -233 L-61 -224 -62 -232 Q-60 -236 -58 -228 L-55 -216 -47 -204 -41 -207 -28 -192 -24 -181',
      'M-24 -181 Q-20 -189 -9 -193 L-9 -198 Q-22 -196 -27 -203 Q-17 -211 -18 -223 Q-19 -238 -6 -241Z'
    ]
  };
  const sampled = new Map();
  let contour;
  let lastMorph = -1;
  let lastPose;
  function shadowContour(morph,pose) {
    if (morph === lastMorph && pose === lastPose) return contour;
    lastPose=pose;
    if (!sampled.has(pose)) {
      const stages = [graduatePoses[pose],...shadowProfiles.slice(1)].map(sampleProfile);
      if (pose === 'horizon') stages[0] = stages[0].map(point => ({
        x:(point.x-portraitOrigin.x)/3, y:(point.y-portraitOrigin.y)/3
      }));
      sampled.set(pose,stages);
    }
    const outlines=sampled.get(pose);
    const index = morph < 1 ? 0 : 1;
    const t = morph - index;
    contour = new Path2D();
    outlines[index].forEach((a,i) => {
      const b = outlines[index+1][i];
      const x = a.x + (b.x-a.x)*t, y = a.y + (b.y-a.y)*t;
      if (i === 0) contour.moveTo(x,y);
      else contour.lineTo(x,y);
    });
    contour.closePath();
    lastMorph = morph;
    return contour;
  }

  // Low-contrast cut-paper layers give the graduate dimensional detail while
  // letting the single outer contour carry the skyline transition.
  const graduateArt = [
    ['#282333', 'M-18-230Q-8-240 8-234Q20-230 15-219Q14-209 26-207Q36-206 43-213Q37-198 22-201Q13-201 18-194Q11-196 6-205Q4-213-4-214Q-10-216-12-225Z'],
    ['#71545a', 'M-16-230Q-2-236 9-231Q15-227 14-219Q12-211 18-207Q10-211 11-219Q12-232-3-231Z'],
    ['#564456', 'M-12-191Q-2-185 12-192L17-188Q9-177 1-173Q-6-175-18-185Z'],
    ['#8d6e68', 'M-15-188L-8-190Q-8-184-3-180L-8-143 -13-148 -15-145 -9-178Z'],
    ['#64505b', 'M10-191L14-189Q9-182 3-177L2-143 -3-147 -7-144 -3-180Z'],
    ['#353040', 'M-17-153Q-19-128-23-110L-39-56Q-32-51-27-55Q-20-107-12-143Z M8-143Q12-107 29-78L42-61 32-58Q15-86 8-115Z'],
    ['#413647', 'M-3-138Q-7-101-7-48L-16-50Q-13-106-3-138Z M-49-182Q-46-169-37-157L-28-171 -37-148Q-48-160-56-177Z'],
    ['#584450', 'M19-176Q23-158 38-139L30-134Q21-150 19-176Z']
  ].map(([ink,outline]) => [ink,new Path2D(outline)]);

  function drawStoryShadow(g,w,h,dpr,arrival,curtain,pose,progress) {
    const opening = pose === 'horizon' ? 1-arrival : 0;
    const normalSize = Math.min(h*(.53-.12*arrival)/261,w*(.0023-.0006*arrival));
    const portraitScale = Math.min(w*.76/1090,h*.68/675);
    const size = normalSize*(1-opening) + portraitScale*3*opening;
    const portraitX = w*.82 - (1090-portraitOrigin.x)*portraitScale;
    const footX = w*.65*(1-opening) + portraitX*opening;
    const footY = h*(.87+.135*opening);
    g.save();
    g.setTransform(dpr,0,0,dpr,0,0);
    const bank = new Path2D();
    bank.moveTo(0,footY+h*.065);
    bank.bezierCurveTo(w*.4,footY+h*.056,footX-size*82,footY+size*3,footX-size*40,footY);
    bank.bezierCurveTo(footX+size*35,footY+size*2,w*.96,footY-size*7,w,footY-size*17);
    bank.lineTo(w,h); bank.lineTo(0,h); bank.closePath();
    g.fillStyle=gradient(g,footY,h,[[0,'#1c2031'],[1,'#111828']]); g.fill(bank);
    g.translate(footX,footY); g.scale(size,size);
    const shape = shadowContour(arrival+curtain,pose);
    g.fillStyle=gradient(g,-245,0,[[0,'#242333'],[.7,'#201f30'],[1,'#1b1e2e']]);
    g.fill(shape);
    g.save();
    g.clip(shape);
    // Restrict the warm edge to the light-facing side.
    g.strokeStyle=gradient(g,-252,-30,[[0,'rgba(255,205,137,.72)'],[.55,'rgba(208,141,100,.24)'],[1,'rgba(208,141,100,0)']]);
    g.lineWidth=1.8; g.stroke(shape);
    if (opening > 0 && requestPortrait()) {
      g.save();
      g.globalAlpha = 1-smooth(arrival/.75);
      g.scale(1/3,1/3);
      g.drawImage(portrait,-portraitOrigin.x,-portraitOrigin.y);
      g.restore();
    } else if (arrival < .6 && pose !== 'horizon') {
      g.globalAlpha=1-smooth(arrival/.6);
      for (const [ink,panel] of graduateArt) {
        g.fillStyle=ink; g.fill(panel);
      }
    }
    if (arrival>curtain) {
      g.globalAlpha=arrival*(1-curtain)*.57;
      g.fillStyle='#cfab79';
      for(let x=-140;x<137;x+=9) for(let y=-201;y< -15;y+=13) {
        if ((x*7+y*3)%5 < -1) g.fillRect(x,y,2.1,4);
      }
    }
    g.restore();
    if (opening > 0) {
      g.save();
      g.globalAlpha=1-smooth(arrival/.78);
      g.scale(1/3,1/3);
      g.translate(-portraitOrigin.x,-portraitOrigin.y);
      // Fine backlit strands extend past the broad contour as the bun lifts.
      g.lineWidth=1.8;
      g.strokeStyle='#edbc82';
      g.stroke(new Path2D('M552 495 C506 458 533 388 578 380 Q607 368 622 385 M552 541 C505 573 477 561 450 542 Q424 520 408 533 M548 556 C505 591 480 565 448 584 Q412 607 385 593 M555 558 C533 591 505 584 491 608'));
      const toss=smooth(progress/.28);
      g.translate(1250+32*toss,150-135*toss);
      g.rotate(.27*toss);
      g.translate(-1250,-150);
      g.save();
      g.clip(portraitCap);
      if(requestPortrait()) g.drawImage(portrait,0,0);
      else {g.fillStyle='#35283b'; g.fill(portraitCap);}
      g.restore();
      g.strokeStyle='#ffcf82'; g.lineWidth=3.3;
      g.stroke(new Path2D('M1203 93 Q1175 116 1157 118 Q1125 123 1092 130'));
      for(let i=0;i<11;i++){
        g.beginPath();g.moveTo(1156,118);
        g.bezierCurveTo(1122,125+i*.45,1093-i*1.9,130+i,1070-i*.9,151+i*2.3);
        g.stroke();
      }
      g.restore();
    }
    if (arrival<1 && pose !== 'horizon') {
      g.globalAlpha=1-arrival;
      // The cap starts clear of the fingers. Scroll traces its rising arc,
      // including the rotation and the trailing gold tassel.
      const toss=smooth(progress/.29);
      const right=pose==='salute';
      g.translate((right ? 63 : -56)+(right ? 32 : -33)*toss,-282-67*Math.sin(toss*2.1));
      g.rotate((right ? .25 : -.28) + toss*.9);
      polygon(g,[[-16,0],[16,0],[13,11],[-11,14]],'#282536');
      polygon(g,[[-34,0],[1,-12],[35,-1],[-1,11]],'#413547');
      g.strokeStyle='#d2a273';g.lineWidth=1.2;
      g.beginPath();g.moveTo(-33,.4);g.lineTo(-1,11);g.lineTo(35,-1);g.stroke();
      g.beginPath();g.moveTo(1,-1);g.lineTo(24,-1);
      g.quadraticCurveTo(28,8,27+5*toss,20);g.stroke();
      polygon(g,[[26+5*toss,19],[28+5*toss,19],[31+5*toss,27],[26+5*toss,26]],'#dbac6f');
    }
    g.restore();
  }

  // Separating the room from the person lets the office windows pick up the
  // skyline first, and the audience appear before the microphone comes close.
  const paintedChapters = [
    {
      name:'city', verticalFocus:.34,
      subject:new Path2D('M1254 714 C1218 643 1150 600 1097 591 L1080 556 Q1085 540 1096 528 C1201 502 1192 420 1149 384 Q1110 348 1060 357 C1005 219 912 189 809 230 C706 266 650 360 677 465 L700 512 724 528 737 545 735 554 750 565 760 571 771 587 Q790 609 821 580 L854 570 875 591 C823 597 793 642 773 716 L748 807 726 831 727 884 700 907 Q653 889 611 851 Q591 832 559 839 Q527 836 525 852 L518 881 514 909 530 929 Q544 946 595 936 L690 966 Q680 1028 705 1087 Q732 1113 783 1080 L877 1047 862 1176 811 1254 1254 1254Z')
    },
    {
      name:'stage', verticalFocus:.24,
      subject:new Path2D('M1254 393 Q1213 365 1194 335 C1150 209 1038 159 935 182 C810 191 739 264 732 385 L747 448 756 458 747 485 765 501 766 515 777 523 770 531 786 539 797 563 Q812 613 851 606 L901 589 906 635 871 661 822 670 Q761 673 708 746 L697 738 713 684 753 651 Q780 643 776 610 Q770 583 746 576 Q722 567 705 588 Q683 601 694 632 L678 677 Q658 668 650 693 L633 733 Q617 759 637 798 L621 902 Q614 918 631 922 L646 919 660 875 671 858 647 967 Q588 1021 535 1053 L466 1014 Q448 983 411 954 L349 916 309 872 Q293 860 293 875 Q300 899 331 923 L343 938 301 952 255 934 Q231 925 234 940 L272 967 232 959 Q191 947 199 967 L254 1004 301 1019 353 1024 396 1038 Q428 1082 512 1114 L672 1210 718 1254 1254 1254Z')
    }
  ];

  function prepareChapter(chapter) {
    if(chapter.requested) return;
    chapter.requested=true;
    const image=new Image();
    image.onload=()=>{
      function makePlane(subject) {
        const layer=document.createElement('canvas');
        layer.width=layer.height=1254;
        const ctx=layer.getContext('2d');
        ctx.drawImage(image,0,0,1254,1254);
        ctx.globalCompositeOperation=subject?'destination-in':'destination-out';
        ctx.fill(chapter.subject);
        return layer;
      }
      chapter.room=makePlane(false);
      chapter.figure=makePlane(true);
      window.dispatchEvent(new Event('chapter-art-ready'));
    };
    image.src='/lanterns/'+chapter.name+'-light.webp';
  }

  function paintChapter(g,chapter,w,h,dpr,roomLight,figureLight,camera) {
    if(!chapter.room || roomLight<=0) return;
    const extent=Math.max(w,h)*(1.035+camera*.025);
    const x=(w-extent)*.61;
    const y=(h-extent)*(chapter.verticalFocus+camera*.025);
    g.save();
    g.setTransform(dpr,0,0,dpr,0,0);
    g.globalAlpha=roomLight;
    g.drawImage(chapter.room,x,y,extent,extent);
    if(figureLight>0) {
      g.globalAlpha=figureLight;
      g.drawImage(chapter.figure,x,y+(1-figureLight)*h*.017,extent,extent);
    }
    g.restore();
  }

  function risingLanterns(g,w,h,p,timeSeconds) {
      // The nearest lantern is a single large light. Start part-way through
      // its ascent so its paper and flame are visible on first paint.
      const flight=(.35+timeSeconds*.018+p*.81)%1;
      const heroSize=Math.min(w*.39,h*.30);
      const heroX=w*(.22+.024*Math.sin(flight*7));
      const heroY=h*(1.17-flight*1.45);
      g.globalAlpha=smooth(flight/.11)*(1-smooth((flight-.86)/.14));
      lantern(g,heroX,heroY,heroSize,timeSeconds,1.3);
      for(let i=0;i<4;i++) {
        const lift=(i*.24+.17+timeSeconds*.023+p*.61)%1;
        g.globalAlpha=smooth(lift/.08)*(1-smooth((lift-.88)/.12));
        const x=w*(.08+i*.09+.025*Math.sin(lift*6+i));
        const y=h*(1.08-lift*1.25);
        lantern(g,x,y,heroSize*(.19+i*.055),timeSeconds,i*1.6);
      }
  }

  // The camera climbs faster than the distant lanterns. They pass downward
  // at different speeds depending on their distance from the lens.
  const roadmapLights = [
    // Stagger each depth across a full vertical repeat so open sky keeps
    // its lights as one row leaves the frame and the next comes into view.
    [.045,.10,.016],[.29,.28,.016],[.12,.47,.016],[.39,.66,.016],[.20,.85,.016],
    [.44,.02,.026],[.075,.21,.026],[.32,.40,.026],[.19,.59,.026],[.42,.78,.026],
    [.10,.48,.038],[.35,.72,.038],[.07,.01,.038],[.46,.25,.038],
    [.54,.09,.018],[.63,.82,.018],[.59,.68,.030]
  ];
  const upperRightLights = [
    [.665,.13,.018],[.785,.05,.022],[.935,.14,.028],[.735,.265,.021],
    [.872,.225,.016],[.963,.355,.018],[.824,.415,.026],[.695,.38,.014]
  ];
  // Seen beyond the canopy. Their placement leaves a gap for the tracked
  // lantern, which comes to rest among the smaller lights near the center.
  const highSkyLights = [
    [.08,.35,.024],[.17,.17,.012],[.24,.43,.019],[.32,.25,.016],
    [.38,.07,.013],[.53,.15,.019],[.58,.065,.010],[.62,.34,.013],
    [.72,.21,.025],[.83,.41,.018],[.91,.12,.015],[.94,.56,.029],
    [.56,.49,.023],[.36,.62,.030],[.15,.74,.019],[.72,.67,.013]
  ];
  window.drawRoadmapLanterns=function(canvas,paper,position,communitySky,details=[],departure=0) {
    const w=canvas.clientWidth, h=canvas.clientHeight;
    if(!w || !h)return;
    const dpr=Math.min(devicePixelRatio||1,1.65);
    const pw=Math.round(w*dpr), ph=Math.round(h*dpr);
    if(canvas.width!==pw || canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
    const g=canvas.getContext('2d');
    g.setTransform(dpr,0,0,dpr,0,0);
    g.clearRect(0,0,w,h);
    if (!paper.complete || !paper.naturalWidth) return;
    g.save();
    const scale = Math.min(w,h);
    // Integrate the camera's acceleration. Distant paper rises slightly
    // during the release, then passes downward as the camera overtakes it.
    const ramp = Math.max(0, Math.min(1,(position-.23)/.70));
    const climb = .70*ramp**3*(1-ramp/2) + Math.max(0,position-.93);
    const rise = .033*smooth(position/.65);
    const horizon = .70 - .10*smooth((h/w-1)/.65);
    function skyOpacity(x,y) {
      const skyBottom = horizon - (horizon-.16)*smooth((x-.43)/.22);
      return 1-smooth((y-skyBottom+.13)/.13);
    }
    function clearOfGroup(x,y,radius) {
      if (!communitySky) return 1;
      const clearance = Math.max(communitySky.left-x,communitySky.top-y)-radius;
      return 1-communitySky.strength*(1-smooth(clearance/(scale*.05)));
    }
    function paintLight(x,y,height,tilt,alpha) {
      for (const detail of details) {
        const distance = Math.hypot((x-detail.x)/(detail.rx+height*.38),(y-detail.y)/(detail.ry+height*.45));
        alpha *= 1-detail.opacity*(1-smooth((distance-.91)/.22));
      }
      if (!alpha) return;
      const width = height * paper.naturalWidth / paper.naturalHeight;
      g.save();
      g.translate(x, y);
      g.rotate(tilt);
      g.globalAlpha = alpha;
      glow(g, 0, 0, height*.92, 'rgba(255,177,99,.21)');
      g.drawImage(paper, -width / 2, -height / 2, width, height);
      g.restore();
    }
    function drawPaper([startX,startY,size],i,upperRight) {
      // Successive lights in each lane enter above the frame. The same
      // world positions are sampled when scrolling forward or backward.
      const spacing = upperRight ? .46 : .95;
      const travel = startY + climb*(.14 + size*3.8) - rise;
      const band = Math.floor((travel+(upperRight ? .07 : .12))/spacing);
      const depth = travel-band*spacing;
      const x = w*(startX + .025*Math.sin(band*2.4+i) + .010*Math.sin(position*.85+i));
      const y = h*depth;
      const height = scale*size*1.52;
      // High far-right lights stay visible longer than lights low among
      // the subjects. Each repeat still enters above the top of the frame.
      const visibility = (upperRight ? 1-smooth((depth-.18)/.13) : skyOpacity(x/w,depth))*clearOfGroup(x,y,height);
      if (y < -height || !visibility) return;
      paintLight(x,y,height,.105*Math.sin(i+position*.85),visibility*(.50+size*5));
    }
    roadmapLights.forEach((light,i)=>drawPaper(light,i,false));
    upperRightLights.forEach((light,i)=>drawPaper(light,i+roadmapLights.length,true));
    if (departure > 0) {
      highSkyLights.forEach(([x,y,size],i) => {
        const reveal = smooth((departure-.12-y*.26)/.51);
        if (!reveal) return;
        const depth = y-(1-smooth(departure))*(.13+size*2);
        const height = scale*size;
        const visibility = reveal*clearOfGroup(w*x,h*depth,height);
        paintLight(w*x,h*depth,height,.12*Math.sin(i),visibility*(.45+size*5));
      });
    }
    // Fine points in the far sky move more slowly than the paper lights.
    for (let i=0; i<34; i++) {
      const x = w*((i*.61803+.047)%1);
      const y = h*((i*.38197+climb*(.06+(i%4)*.012))%1);
      g.globalAlpha = (.20+(i%3)*.07)*smooth(y/(h*.06))*skyOpacity(x/w,y/h)*clearOfGroup(x,y,2);
      ellipse(g,x,y,.7+(i%3)*.22,.7+(i%3)*.22,'#f9d7a8');
    }
    g.restore();
  };
  window.drawWorld=function(canvas,progress=0,timeSeconds=0,showWatcher=false,pose='profile') {
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w||!h)return;
    const dpr=Math.min(window.devicePixelRatio||1,1.65);
    const pw=Math.round(w*dpr),ph=Math.round(h*dpr);
    if(canvas.width!==pw || canvas.height!==ph){canvas.width=pw;canvas.height=ph;}
    const g=canvas.getContext('2d'),p=Math.max(0,Math.min(1,progress));
    const scale=Math.max(w/W,h/H),left=(w-W*scale)*(w<700?.68:.5);
    const top = (h-H*scale)*.55;
    g.setTransform(dpr*scale,0,0,dpr*scale,dpr*left,dpr*top);
    const arrival=smooth((p-.10)/.36), curtain=smooth((p-.58)/.29);
    const mix=[1,arrival,curtain];
    g.save();
    const shift=22*p;
    g.translate(0,shift);g.scale(1,(H-shift)/H);
    for(let i=0;i<3;i++){
      if(!mix[i] || mix[i+1]===1)continue;
      if(!scenes[i])scenes[i]=paintScene(i);
      g.globalAlpha=mix[i];g.drawImage(scenes[i],0,0);
    }
    g.globalAlpha=1;
    const farRise=smooth((p-.10)/.32), nearRise=smooth((p-.16)/.32);
    // Water occludes the descending facade while two skyline planes rise
    // from the same bank at different rates and travel different distances.
    plane(g,farCity,535,156,24*(1-farRise),156*(1-farRise)+42*curtain,farRise,farRise*(1-curtain));
    plane(g,campus,420,271,-48*arrival,214*arrival,1,1-arrival);
    plane(g,nearCity,365,326,54*(1-nearRise)-26*curtain,326*(1-nearRise)+105*curtain,nearRise,nearRise*(1-curtain));
    plane(g,water,670,230);
    plane(g,banks,620,140,-9*p,5*p);
    if(curtain){
      g.save();g.globalAlpha=curtain;spotlights(g,curtain,timeSeconds);g.restore();
      plane(g,stage,570,201,0,68*(1-curtain),1,curtain);
      plane(g,audience,750,150,0,150*(1-curtain),1,curtain);
    }
    g.restore();
    if (showWatcher) drawStoryShadow(g,w,h,dpr,arrival,curtain,Object.hasOwn(graduatePoses,pose)?pose:'profile',p);
    let paintedLight=0;
    if (showWatcher) {
      prepareChapter(paintedChapters[0]);
      if(p>.22) prepareChapter(paintedChapters[1]);
      const office=smooth((p-.22)/.21);
      const room=smooth((p-.65)/.22);
      // Return briefly to the changing silhouette between the two paintings.
      const officeExit=1-smooth((p-.55)/.18);
      paintChapter(g,paintedChapters[0],w,h,dpr,office*officeExit,
        smooth((p-.28)/.18)*officeExit,Math.min(1,p*2));
      paintChapter(g,paintedChapters[1],w,h,dpr,room,
        smooth((p-.7)/.20),Math.max(0,p*2-1));
      paintedLight=Math.max(paintedChapters[0].room?office*officeExit:0,
        paintedChapters[1].room?room:0);
    }
    for(const l of lanterns){
      const x=W*l.x+Math.sin(timeSeconds*.14+l.phase)*(4+l.size*.14);
      const distance=(timeSeconds*(.9+l.size*.07)*l.speed+p*(28+l.size*2.2));
      const y=((l.y*H-distance+80)%820+820)%820-80;
      g.globalAlpha=1-paintedLight*(l.x>.48?.90:.49);
      lantern(g,x,y,l.size,timeSeconds,l.phase);
    }
    g.globalAlpha=1;
    // A near stream rises from the direction of her palm. Work in viewport
    // coordinates so the lights stay in the composition on a narrow phone.
    if (showWatcher) {
      g.save();
      g.setTransform(dpr,0,0,dpr,0,0);
      risingLanterns(g,w,h,p,timeSeconds);
      g.restore();
    }
  };
  window.drawGraduateStudy=function(canvas,pose) {
    const w=canvas.clientWidth,h=canvas.clientHeight;
    if(!w || !h)return;
    const dpr=Math.min(devicePixelRatio||1,2);
    canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);
    const g=canvas.getContext('2d');
    g.setTransform(dpr,0,0,dpr,0,0);
    g.fillStyle=gradient(g,0,h,[[0,'#38374e'],[.48,'#a58083'],[.87,'#edbd92'],[1,'#8e7580']]);
    g.fillRect(0,0,w,h);
    glow(g,w*.48,h*.56,w*.51,'rgba(255,214,152,.38)');
    drawStoryShadow(g,w,h,dpr,0,0,pose,.065);
  };
})();

