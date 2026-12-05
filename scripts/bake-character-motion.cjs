// Bake native-resolution paint and a compact lattice of joint positions.
// Rebuild with Node and sharp. Scroll interpolates these poses at display resolution.
const sharp = require('sharp');
const fs = require('node:fs/promises');
const path = require('node:path');
const pose = require('./character-choreography.cjs');
const roadmap = path.resolve(__dirname,'../public/lanterns/roadmap');
const out = path.join(roadmap,'motion');
const {clamp,range} = pose;
const {graduateHand,typingHands,ownership}=require('./painted-hands.cjs');
const smooth = n => range(n,0,1);
const mix = (a,b,t) => a+(b-a)*t;
const scenes = {
  graduation: {
    box:[923,0,749,605], parts:[
      { sky:true, path:`M1326 226 L1425 177 L1521 236 Q1536 239 1541 253 L1534 253
        Q1542 272 1545 282 Q1561 339 1550 364 L1538 378 L1489 381 L1482 352 Q1537 332 1536 279
        L1527 254 L1471 282 Q1464 304 1455 308 Q1416 316 1375 276 Q1367 267 1374 252 Z`},
      { sky:true, skin:true, path:`M1198 583 Q1201 548 1212 520 L1247 465 Q1256 455 1264 451
        Q1287 409 1302 377 Q1303 360 1312 349 L1327 327 Q1332 322 1333 329 L1327 350
        Q1345 345 1367 327 Q1381 318 1376 329 L1357 348 L1379 336 Q1391 331 1386 340
        L1360 360 L1379 354 Q1388 354 1382 360 L1355 371 L1370 365 Q1375 367 1368 372
        L1328 394 Q1317 422 1304 474 Q1343 521 1359 581 L1360 595 L1200 595 Z`}
    ]
  },
  speaking: {
    box:[1229,306,442,435],parts:[{path:`M1306 624 L1331 607 Q1353 582 1384 534
      Q1389 522 1399 522 L1411 502 Q1411 479 1424 461 L1440 449 L1466 426
      Q1482 412 1481 426 Q1477 440 1460 458 Q1480 461 1500 447 L1533 420
      Q1548 412 1550 422 L1541 433 Q1558 419 1557 432 L1544 447 Q1549 445 1546 452
      L1524 479 L1499 498 L1452 518 L1435 545 Q1445 561 1449 585 L1426 612
      Q1381 695 1338 725 Q1315 743 1289 716 L1265 681 L1274 647 Z`}]
  },
};
// Build a soft matte from the traced silhouette and the colors immediately
// inside and outside its edge. Thin strands and finger gaps keep their ink.
async function matte(part,box,rgb) {
  const [x,y,w,h]=box;
  const svg=Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><path fill="white" d="${part.path}"/></svg>`);
  const mask=await sharp(svg).ensureAlpha().extractChannel(3).raw().toBuffer();
  const soft=await sharp(mask,{raw:{width:w,height:h,channels:1}}).blur(part.feather || 3.1).greyscale().raw().toBuffer();
  const alpha=Buffer.alloc(w*h);
  for(let i=0;i<alpha.length;i++) {
    if(soft[i]===0) continue;
    const px=i%w,py=(i-px)/w;
    if(part.sky && py+y<403) {
      const warmth=rgb[i*3]-rgb[i*3+2];
      alpha[i]=255*(part.skin ? range(warmth,-12,54) : clamp(Math.max((warmth+23)/21,(76-rgb[i*3+2])/20)));
      continue;
    }
    if(soft[i]===255) { alpha[i]=255; continue; }
    let fg=4000,bg=4000;
    for(const radius of [4,9,15,24,34]) {
      for(let dir=0;dir<16;dir++) {
        const angle=dir*Math.PI/8;
        const xx=Math.round(px+radius*Math.cos(angle)), yy=Math.round(py+radius*Math.sin(angle));
        if(xx<0||yy<0||xx>=w||yy>=h) continue;
        const j=yy*w+xx;
        if(soft[j]>7 && soft[j]<248) continue;
        const distance=(rgb[i*3]-rgb[j*3])**2+(rgb[i*3+1]-rgb[j*3+1])**2+(rgb[i*3+2]-rgb[j*3+2])**2+radius*.6;
        if(soft[j]>247) fg=Math.min(fg,distance);
        else bg=Math.min(bg,distance);
      }
    }
    const likelihood=bg/(fg+bg);
    alpha[i]=255*smooth((likelihood+.13*(mask[i]/255-.5)-.30)/.40);
  }
  return alpha;
}

// Interpolate across complete scanlines of clean sky or lectern. Sample
// outside the whole traced shape so a fine painted outline cannot ghost.
async function backingPlate(scene,rgb) {
  const [x0,y0,w,h]=scene.box;
  const paths=scene.parts.map(part=>'<path d="'+part.path+'"/>').join('');
  const svg=Buffer.from('<svg xmlns="http://www.w3.org/2000/svg" width="'+w+'" height="'+h+'" viewBox="'+scene.box.join(' ')+'"><g fill="white" stroke="white" stroke-linejoin="round" stroke-width="10">'+paths+'</g></svg>');
  const solid=await sharp(svg).ensureAlpha().extractChannel(3).raw().toBuffer();
  const feather=await sharp(solid,{raw:{width:w,height:h,channels:1}}).blur(2).greyscale().raw().toBuffer();
  const plate=Buffer.alloc(w*h*4);
  // Diffuse the neighboring sky through the masked area, excluding the
  // microphone and figure. Normalize by the visible sky in each sample.
  const donor=Buffer.alloc(w*h*3),coverage=Buffer.alloc(w*h);
  for(let i=0;i<w*h;i++) {
    const px=x0+i%w,py=y0+Math.floor(i/w);
    const sky=scene===scenes.graduation ? py<515 && (px>1210 || py<358)
      : py<524 && (px>1426 || (px>1325 && px<1370 && py>420));
    if(feather[i] || !sky) continue;
    coverage[i]=255;
    rgb.copy(donor,3*i,3*i,3*i+3);
  }
  const blur=sharp(donor,{raw:{width:w,height:h,channels:3}}).blur(40);
  const colors=await blur.raw().toBuffer();
  const weights=await sharp(coverage,{raw:{width:w,height:h,channels:1}}).blur(40).greyscale().raw().toBuffer();
  for(let y=0;y<h;y++) {
    let x=0;
    while(x<w) {
      if(!feather[y*w+x]) {x++;continue;}
      const start=x;
      while(x<w && feather[y*w+x]) x++;
      const end=x-1;
      for(let col=start;col<=end;col++) {
        const i=y*w+col;
        for(let c=0;c<3;c++) {
          // Use the unbroken bands of wood to the right of the speaker's
          // cuff. Her stationary upper arm is often the nearest left sample.
          let left=Math.max(0,start-3),right=Math.min(w-1,end+3);
          if(scene===scenes.speaking && y+y0>=528 && y+y0<711) {
            const nearEdge=1557-(y+y0-550)*.80;
            right=Math.min(right,Math.max(end+1,Math.floor(nearEdge-x0-3)));
            left=right;
          }
          if(scene===scenes.graduation && y+y0>469) left=right;
          const a=rgb[(y*w+left)*3+c],b=rgb[(y*w+right)*3+c];
          let value=mix(a,b,(col-start+1)/(end-start+2));
          plate[4*i+c]=value;
        }
        const joint=scene===scenes.graduation ? smooth((579-y-y0)/28)
          : smooth((col+x0-1307+(669-y-y0)*.6)/104);
        plate[4*i+3]=feather[i]*joint;
      }
    }
  }
  // Lay the clean sky in broad feathered patches, so subtle differences in
  // sky color cannot leave the outline of a hand or a mortarboard behind.
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const px=x0+x,py=y0+y,i=y*w+x;
    const rect=(left,top,right,bottom,edge)=>smooth(Math.min(
      px-left,py-top,right-px,bottom-py)/edge);
    let amount, sample;
    const row=(xx,c)=>rgb[(y*w+Math.round(xx-x0))*3+c];
    if(scene===scenes.graduation) {
      amount=Math.max(rect(1265,125,1615,427,43),rect(1205,268,1440,466,36));
      sample=c=>colors[3*i+c]*255/Math.max(1,weights[i]);
    } else {
      // Continue the metal microphone foot behind the wrist using the
      // visible left half of the stand. The stem stays in its original spot.
      const stem=1411-8*smooth((py-446)/64);
      amount=smooth((px-stem)/5)*rect(1389,373,1612,567,31);
      if(py>=528) amount=0;
      sample=c=>{
        const sky=colors[3*i+c]*255/Math.max(1,weights[i]);
        const t=clamp((py-495)/29);
        const edge=1414+62*Math.sqrt(Math.max(0,1-(1-t)**2));
        const inside=smooth((edge-px)/2)*smooth((py-493)/8);
        const donor=1404-Math.max(0,(px-1412)/3.3);
        const metal=row(Math.max(1379,donor),c);
        return mix(sky,metal,inside);
      };
    }
    if(!amount) continue;
    const previous=plate[i*4+3]/255;
    const opacity=amount+previous*(1-amount);
    for(let c=0;c<3;c++) plate[i*4+c]=(amount*sample(c)+previous*(1-amount)*plate[i*4+c])/opacity;
    plate[i*4+3]=Math.round(255*opacity);
  }
  return plate;
}

const shots = {
  graduation: {
    bounds:[706,0,966,941], frames:65, spread:37,
    isolate:`M740 945 Q761 911 802 866 Q845 810 888 736 Q930 659 992 647
      Q964 638 955 615 Q935 585 960 556 Q927 550 958 525 Q980 496 992 457
      Q1013 400 1074 398 Q1082 384 1102 397 Q1148 393 1173 442 Q1206 489 1191 530
      Q1206 547 1177 566 L1167 584 L1182 583 L1205 563 Q1217 517 1253 467
      L1304 372 L1384 323 L1391 343 L1328 399 L1305 477 Q1355 543 1367 633
      Q1369 644 1323 691 Q1322 785 1283 945Z`,
    pose:t=>{
      const g=pose.graduate(t),cap=pose.gradCap(t,g);
      return [g.body,cap.board,g.arm,cap.crown,cap.tassel,...g.digits,cap.edge];
    },
    cuts:[[1309,166,265,222],[1180,305,231,300]]
  },
  nyc: {
    bounds:[903,195,417,746],frames:57,
    foreground:[{box:[910,530,236,411],feather:2.4,path:`M1023 528
        Q1008 536 1001 555 Q990 579 982 610 L956 699 Q940 754 932 780
        Q923 815 934 851 L949 889 L923 944 H1147 V528Z`},
      {box:[974,276,270,267],step:3}],
    pose:t=>[pose.nycCoat(t),pose.nycHair(t)]
  },
  building: {
    bounds:[975,609,244,110],frames:105,
    foreground:[
      {box:[988,642,102,69],feather:1.25,path:`M997 682 Q995 679 1003 672
        Q1003 667 1008 664 Q1012 656 1017 657 Q1022 651 1027 651 L1036 654
        Q1042 648 1046 653 L1053 659 Q1056 656 1060 663 L1079 684
        L1083 687 Q1073 689 1060 705 Q1044 704 1032 697 L1016 684
        Q1011 676 1007 679 L1002 683 Q999 685 997 682Z`},
      {box:[1084,629,112,59],feather:1.3,path:`M1091 665 Q1095 657 1100 651
        L1108 642 Q1111 640 1117 639 Q1122 634 1128 637 L1134 639
        Q1137 635 1142 639 Q1149 637 1154 645 L1178 655 L1188 651
        L1175 679 Q1159 682 1145 678 L1119 671 Q1104 671 1110 665
        Q1116 659 1125 663 L1136 664 Q1126 651 1113 651 L1101 664 Q1094 671 1091 665Z`}
    ],
    hands:{1:typingHands[0],2:typingHands[1]},
    pose:pose.building, strokes:pose.strokes.map(([time])=>time)
  },
  speaking: {
    bounds:[865,56,788,885],frames:49,spread:23,
    isolate:`M981 946 L1009 853 L1000 845 L1008 812 Q988 775 966 735
      Q949 698 951 645 L950 560 Q941 531 950 507 L957 455 Q961 430 1007 414
      Q978 398 993 367 L1018 313 L1013 293 Q1008 271 1018 239 Q1012 193 1053 154
      Q1096 112 1144 121 Q1197 109 1239 163 Q1272 199 1261 253 Q1267 292 1240 327
      L1221 352 Q1216 361 1196 353 Q1195 391 1213 403 Q1256 414 1277 426 Q1301 436 1305 500
      L1314 553 L1329 613 L1385 535 L1410 502 L1428 459 L1559 415 L1558 444
      L1511 489 L1451 519 L1435 547 L1448 584 Q1383 695 1328 730 Q1273 733 1251 649
      L1243 715 Q1248 750 1291 840 L1285 850 L1311 945Z
      M1036 669 Q1048 700 1040 734 L1019 794 Q1031 749 1032 728Z`,
    pose:t=>{const s=pose.speaking(t);return [s.body,s.arm];},
    cuts:[[1247,390,335,351]]
  }
};

async function channelMask(shot) {
  const [x,y,w,h]=shot.bounds;
  const svg=Buffer.from(`<svg width="${w}" height="${h}" viewBox="${x} ${y} ${w} ${h}"><path fill="white" stroke="white" stroke-linejoin="round" stroke-width="${shot.spread}" d="${shot.isolate || shot.outline}"/></svg>`);
  const channel=await sharp(svg).ensureAlpha().extractChannel(3).raw().toBuffer();
  return sharp(channel,{raw:{width:w,height:h,channels:1}}).blur(shot.spread).greyscale().raw().toBuffer();
}

// The fine gold paint crosses three materials: sky, windows and the dark
// coat. Keep them on the stationary plate, including in the gaps in each curl.
async function cityLayers(shot,rgb) {
  const [sx,sy,w,h]=shot.bounds,raw={width:w,height:h,channels:3};
  const [coat,hair]=shot.foreground,[left,top,width,height]=hair.box;
  const mask=async path=>{
    const svg=`<svg width="${width}" height="${height}" viewBox="${hair.box.join(' ')}"><path fill="white" d="${path}"/></svg>`;
    return sharp(Buffer.from(svg)).ensureAlpha().extractChannel(3).raw().toBuffer();
  };
  // Clear foreground inside the bob and a trimap around its actual outer
  // silhouette. Between these contours retain the individual painted hairs.
  const core=await mask(`M1120 277 L1241 277 L1241 416 Q1224 434 1202 445
    Q1168 466 1144 485 Q1128 492 1120 506 L1111 512 Q1098 503 1087 508
    Q1078 501 1071 498 Q1062 488 1056 478 Q1043 466 1038 450
    Q1028 432 1040 411 Q1041 394 1055 382 Q1061 360 1071 346
    Q1094 314 1120 277Z`);
  const outer=await mask(`M1079 275 L1244 275 L1244 456 Q1206 479 1171 493
    Q1151 517 1134 531 Q1107 540 1087 530 L1078 532 L1072 524
    Q1054 527 1049 515 L1049 508 Q1042 504 1043 496 L1043 489
    Q1032 488 1023 483 L1026 480 L1030 477 L1030 473 L1024 467
    Q1015 468 1014 459 L1014 451 Q1006 451 1009 439 L1012 426
    Q995 430 992 422 Q988 412 994 398 L987 391 L982 389
    Q976 368 990 345 L992 314 Q1013 303 1033 312 Q1051 297 1079 275Z`);
  const imageIndex=(x,y)=>3*((y-sy)*w+x-sx);
  const coverage=Buffer.alloc(width*height),base=Buffer.from(rgb);
  const peak=pose.nycHair(.94);
  const seam=x=>507-.64*(x-1058);
  function garment(x,y) {
    const offset=y-seam(x);
    const donorX=1023+Math.round(2*Math.sin((x-1030)*.14));
    const donorY=Math.max(475,Math.min(620,Math.round(seam(donorX)+offset)));
    return imageIndex(donorX,donorY);
  }
  // Nearby unobscured pixels supply the sky behind the thin strands.
  // Along the shoulder, sample at the same distance from the lit seam.
  const samples=Buffer.alloc(width*height*3),weight=Buffer.alloc(width*height);
  for(let row=0;row<height;row++) for(let col=0;col<width;col++) {
    const i=row*width+col,x=left+col,y=top+row,k=imageIndex(x,y);
    const onCoat=range(y-seam(x),-8,5);
    const dark=garment(x,y),sky=imageIndex(982,y);
    const skyline=range(y,398,445);
    const outdoor=mix(rgb[sky]-rgb[sky+2],23,skyline);
    const ambient=mix(outdoor,rgb[dark]-rgb[dark+2],onCoat);
    let strand=range(rgb[k]-rgb[k+2]-ambient,5,70);
    if(onCoat && x<1076) {
      const difference=Math.max(...[0,1,2].map(c=>Math.abs(rgb[k+c]-rgb[dark+c])));
      strand=mix(strand,range(difference,10,68)*range(x+Math.max(0,seam(x)-y),1045,1063),onCoat);
    }
    // The skyline is visible between the bright loops. The nape lies over
    // uninterrupted dark cloth, which also reveals the finest brown tips.
    const cloth=range(x,1057,1083)*range(y-seam(x),-3,12);
    const coatSample=imageIndex(Math.max(1068,x),555);
    const ink=Math.max(...[0,1,2].map(c=>Math.abs(rgb[k+c]-rgb[coatSample+c])));
    strand=mix(strand,range(ink,2,33),cloth);
    const rim=(1-range(x,1056,1069))*(1-range(Math.abs(y-seam(x)-1),2.5,7));
    // At this junction the gold stroke continuing down-left is the coat.
    // Trace the two loops above it so the stroke cannot travel with them.
    const hem=503+7.7*range(x,1057,1063.5)+4.2*range(x,1062,1070)+4.8*range(x,1069,1078);
    const sleeve=(1-range(x,1074,1083))*range(y,hem-.6,hem+1);
    coverage[i]=Math.round(Math.max(core[i],strand*outer[i])*(1-rim)*(1-sleeve));
    if(coverage[i]>20) continue;
    weight[i]=255;
    rgb.copy(samples,3*i,k,k+3);
  }
  const colours=await sharp(samples,{raw:{width,height,channels:3}}).blur(6).raw().toBuffer();
  const weights=await sharp(weight,{raw:{width,height,channels:1}}).blur(6).greyscale().raw().toBuffer();
  const paint=Buffer.alloc(width*height*4);
  for(let row=0;row<height;row++) for(let col=0;col<width;col++) {
    const i=row*width+col,a=coverage[i]/255;
    if(!a) continue;
    const x=left+col,y=top+row,k=imageIndex(x,y),dark=garment(x,y);
    const onCoat=range(y-seam(x),-9,4);
    const city=imageIndex(982,y);
    const coatSample=imageIndex(Math.max(1068,x),555);
    const cuff=range(x,1057,1083);
    const [tx,ty]=peak(x,y),dx=x-tx,dy=y-ty;
    const feather=range(Math.hypot(dx,dy),.04,1.7)*range(Math.min(col,row,width-1-col,height-1-row),0,7);
    if(!feather) continue;
    // Only clear paint that the moving silhouette can actually uncover.
    // The backing under the unbroken mass stays the original dark hair.
    let vacancy=1-a;
    for(const f of [.33,.67,1,1.15]) {
      const xx=Math.round(col+f*dx),yy=Math.round(row+f*dy);
      const behind=xx<0||xx>=width||yy<0||yy>=height ? 0 : coverage[yy*width+xx]/255;
      vacancy=Math.max(vacancy,1-behind);
    }
    const clear=range(vacancy,0,.36)*Math.min(1,a*3.5)*feather;
    let opacity=a*feather;
    for(let c=0;c<3;c++) {
      const outside=weights[i]>12 ? colours[3*i+c]*255/weights[i] : rgb[city+c];
      const bg=mix(outside,mix(rgb[dark+c],rgb[coatSample+c],cuff),onCoat);
      base[k+c]=Math.round(mix(rgb[k+c],Math.max(0,Math.min(255,bg)),clear));
      const diff=rgb[k+c]-base[k+c];
      if(diff>0) opacity=Math.max(opacity,diff/(255-base[k+c]));
      if(diff<0) opacity=Math.max(opacity,-diff/base[k+c]);
    }
    paint[4*i+3]=Math.ceil(255*opacity);
    for(let c=0;c<3;c++) paint[4*i+c]=Math.round(base[k+c]+(rgb[k+c]-base[k+c])*255/paint[4*i+3]);
  }
  const coatMask=await matte(coat,shot.bounds,rgb);
  const cloth=await sharp(base,{raw}).joinChannel(coatMask,{raw:{width:w,height:h,channels:1}}).png().toBuffer();
  const [x,y,cw,ch]=coat.box;
  return [await sharp(base,{raw}).png().toBuffer(),
    await sharp(cloth).extract({left:x-sx,top:y-sy,width:cw,height:ch}).png().toBuffer(),
    await sharp(paint,{raw:{width,height,channels:4}}).png().toBuffer()];
}

// Recover the keyboard beneath the separate painted fingers.
async function foregroundLayers(name,shot,body) {
  const [sx,sy,w,h]=shot.bounds;
  const raw={width:w,height:h,channels:3};
  const rgb=await body.removeAlpha().raw().toBuffer();
  if(name==='nyc') return cityLayers(shot,rgb);
  const occupied=Buffer.alloc(w*h), layers=[];
  for(const part of shot.foreground) {
    const alpha=await matte(part,shot.bounds,rgb);
    if(name==='building') {
      // Close tiny holes in skin shadows without closing the clefts between
      // fingers. Keep a fractional pixel of coverage around the inked edge.
      const covered=await sharp(alpha,{raw:{width:w,height:h,channels:1}})
        .median(3).blur(.7).greyscale().raw().toBuffer();
      for(let i=0;i<alpha.length;i++) alpha[i]=255*range(covered[i]/255,.18,.75);
    }
    const [x,y,width,height]=part.box;
    const rgba=await sharp(rgb,{raw}).joinChannel(alpha,{raw:{width:w,height:h,channels:1}}).png().toBuffer();
    layers.push(await sharp(rgba).extract({left:x-sx,top:y-sy,width,height}).png().toBuffer());
    for(let i=0;i<occupied.length;i++) occupied[i]=Math.max(occupied[i],alpha[i]);
  }
  const soft=await sharp(occupied,{raw:{width:w,height:h,channels:1}}).blur(1.2).greyscale().raw().toBuffer();
  const fixed=Buffer.from(rgb);
  // A pitch of the keyboard follows its perspective. Look for the closest
  // undisturbed repeat in that row, including the gap between the two hands.
  function keyDonor(x,y) {
    for(let n=1;n<=9;n++) for(const sign of [-1,1]) {
      const dx=Math.round(sign*n*16.3),xx=x+dx,yy=y-Math.round(dx*.133);
      if(xx>=0 && xx<w && yy>=0 && yy<h && !soft[yy*w+xx]) return yy*w+xx;
    }
    return null;
  }
  for(let y=0;y<h;y++) for(let x=0;x<w;x++) {
    const i=y*w+x;
    const px=sx+x;
    if(!soft[i]) continue;
    let donor=keyDonor(x,y);
    if(donor===null) {
      let best=Infinity;
      for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1]]) {
        let xx=x,yy=y;
        for(let d=1;d<Math.min(best,200);d++) {
          xx+=dx; yy+=dy;
          if(xx<0 || yy<0 || xx>=w || yy>=h) break;
          if(soft[yy*w+xx]) continue;
          const reach=Math.min(20,Math.floor(d*.6));
          const rx=Math.max(0,Math.min(w-1,xx+reach*dx)),ry=Math.max(0,Math.min(h-1,yy+reach*dy));
          donor=soft[ry*w+rx]?yy*w+xx:ry*w+rx;
          best=d; break;
        }
      }
    }
    if(donor===null) continue;
    const clearance=1-range(px,px<1086?1036:1145,px<1086?1069:1171);
    const coverage=clearance*Math.min(1,soft[i]/65);
    for(let c=0;c<3;c++) fixed[i*3+c]=mix(rgb[i*3+c],rgb[donor*3+c],coverage);
  }
  return [await sharp(fixed,{raw}).png().toBuffer(),...layers];
}

async function separateDigits(layer,digits) {
  const [x,y,w,h]=layer.box;
  const pixels=await sharp(layer.image).ensureAlpha().raw().toBuffer();
  const palm=Buffer.from(pixels);
  const paint=digits.map(()=>Buffer.alloc(pixels.length));
  const bounds=digits.map(()=>[w,h,-1,-1]);
  for(let row=0;row<h;row++) for(let col=0;col<w;col++) {
    const i=(row*w+col)*4;
    if(!pixels[i+3]) continue;
    const {selected,keepPalm}=ownership(x+col,y+row,digits);
    if(selected<0) continue;
    pixels.copy(paint[selected],i,i,i+4);
    let knuckles=keepPalm;
    if(digits===typingHands[0]) knuckles=Math.max(knuckles,range(x+col,1020+range(y+row,659,683)*7,1031+range(y+row,659,683)*7));
    if(digits===typingHands[1]) knuckles=Math.max(knuckles,range(x+col,1119+range(y+row,649,668)*16,1128+range(y+row,649,668)*16));
    palm[i+3]=Math.round(palm[i+3]*knuckles);
    const b=bounds[selected];
    b[0]=Math.min(b[0],col); b[1]=Math.min(b[1],row);
    b[2]=Math.max(b[2],col); b[3]=Math.max(b[3],row);
  }
  const raw={width:w,height:h,channels:4};
  const layers=[{...layer,image:await sharp(palm,{raw}).png().toBuffer()}];
  for(const [i,b] of bounds.entries()) {
    if(b[2]<b[0]) throw Error('Missing paint for '+digits[i].name);
    const left=Math.max(0,b[0]-2),top=Math.max(0,b[1]-2);
    const width=Math.min(w,b[2]+3)-left,height=Math.min(h,b[3]+3)-top;
    const patch=sharp(paint[i],{raw}).extract({left,top,width,height});
    const part={box:[x+left,y+top,width,height],image:await patch.clone().png().toBuffer(),step:2};
    if(digits===graduateHand && i<4) {
      // The folded side of each finger receives less sky light under the cap.
      // Leave the golden knuckle ridge exposed between the two softer creases.
      const shaded=await patch.raw().toBuffer();
      const {root,hinge,tip,width:radius}=digits[i];
      const dx=tip[0]-root[0],dy=tip[1]-root[1],length=Math.hypot(dx,dy);
      const crease=((hinge[0]-root[0])*dx+(hinge[1]-root[1])*dy)/length;
      for(let row=0;row<height;row++) for(let col=0;col<width;col++) {
        const k=4*(row*width+col);
        if(!shaded[k+3]) continue;
        const px=x+left+col-root[0],py=y+top+row-root[1];
        const along=(px*dx+py*dy)/length,across=(py*dx-px*dy)/length;
        const inner=range(across,-radius*.7,radius*.65);
        const joint=Math.exp(-(((along-crease-1)/(radius*.8))**2));
        const shade=range(along,-2,radius*1.4)*(.08+.15*inner+.17*joint+.13*range(along,crease,length));
        for(let c=0;c<3;c++) shaded[k+c]*=1-shade*(c===0?.83:1);
      }
      part.heldPaint=await sharp(shaded,{raw:{width,height,channels:4}}).png().toBuffer();
    }
    layers.push(part);
  }
  return layers;
}

async function graduationSleeve(gown,arm) {
  // The lowered sleeve crosses the torso. Give it a complete silhouette
  // behind the stole and leave a rounded, painted shoulder on the gown.
  const [x,y,w,h]=gown.box,box=[1180,305,231,414];
  const [sx,sy,sw,sh]=box;
  const gownPixels=await sharp(gown.image).ensureAlpha().raw().toBuffer();
  const armPixels=await sharp(arm.image).ensureAlpha().raw().toBuffer();
  const original=await sharp(path.join(roadmap,'panoramas','graduation.webp'))
    .extract({left:sx,top:sy,width:sw,height:sh}).ensureAlpha().raw().toBuffer();
  const svg=Buffer.from(`<svg width="${sw}" height="${sh}" viewBox="${box.join(' ')}"><path fill="white" d="M1198 558 Q1221 565 1240 579 Q1281 605 1299 647 Q1318 675 1324 695 L1414 716 V300 H1198Z"/></svg>`);
  const edge=await sharp(svg).ensureAlpha().extractChannel(3).raw().toBuffer();
  for(let row=0;row<sh;row++) for(let col=0;col<sw;col++) {
    const i=row*sw+col,j=i*4,k=((sy-y+row)*w+sx-x+col)*4;
    const py=sy+row,px=sx+col;
    const oldArm=row<arm.box[3]?armPixels[j+3]/255:0;
    const oldBody=gownPixels[k+3]/255,whole=oldArm+oldBody*(1-oldArm);
    const outside=edge[i]/255;
    // Leave overlapping cloth beneath the shoulder seam, but keep the
    // golden stole and hair on the torso side of the joint.
    const overlap=range(px,1198,1222)*(1-range(py,675,711));
    original[j+3]=255*(py<560?oldArm:whole*Math.max(outside,overlap));
    if(outside>0) gownPixels[k+3]=255*(py<560?oldBody:whole)*(1-outside);
  }
  gown.image=await sharp(gownPixels,{raw:{width:w,height:h,channels:4}}).png().toBuffer();
  arm.box=box;
  arm.image=await sharp(original,{raw:{width:sw,height:sh,channels:4}}).png().toBuffer();
}
async function capPaint(cap) {
  const [sx,sy,width,height]=cap.box, raw={width,height,channels:4};
  const paint=await sharp(cap.image).ensureAlpha().raw().toBuffer();
  async function mask(path) {
    const svg=`<svg width="${width}" height="${height}" viewBox="${sx} ${sy} ${width} ${height}"><path fill="white" d="${path}"/></svg>`;
    return sharp(Buffer.from(svg)).ensureAlpha().extractChannel(3).raw().toBuffer();
  }
  const square=await mask('M1326.8 225.9 L1424.8 177.3 L1540.8 250.8 L1442.2 300.6 Z');
  const mount=await mask('M1370 261 Q1378 233 1396 221 Q1410 210 1435 216 Q1467 222 1477 248 Q1483 260 1474 281 L1468 314 L1389 313 Z');
  const crownMask=await sharp(mount,{raw:{width,height,channels:1}}).blur(2).greyscale().raw().toBuffer();
  const board=Buffer.from(paint),edge=Buffer.alloc(paint.length),crown=Buffer.from(paint),tassel=Buffer.from(paint);
  const pixel=(x,y)=>4*((y-sy)*width+x-sx);
  for(let i=0;i<square.length;i++) {
    const x=sx+i%width,y=sy+Math.floor(i/width),k=4*i;
    const string=x>1475 && (y>264 || (y>=245 && Math.abs(x-1529.8-.37*(y-246))<2.3));
    const gold=string?range(paint[k]-paint[k+2],5,34):0;
    tassel[k+3]=paint[k+3]*gold;
    // The crown's underside is circular. Keep its original light and rim
    // facing the viewer while the flat square turns above it.
    const underEdge=x>1368 && x<1477 && y>244 ? 1-square[i]/255 : 0;
    const crownPart=Math.max(underEdge,crownMask[i]/255);
    crown[k+3]=paint[k+3]*crownPart;
    board[k+3]=square[i];
    // A separate bevel lets the fingertips tuck under a visible thickness.
    // Its warm reflected light comes from the bound edge in the painting.
    edge[k+3]=square[i];
    const rimLight=1-range(x,1355,1500);
    edge[k]=64+50*rimLight; edge[k+1]=45+25*rimLight; edge[k+2]=48+17*rimLight;
    // Retain the little loop of thread where it crosses the board edge.
    if(x>1500 && x<1532 && y>224 && y<249 && !string) {
      board[k+3]=Math.max(board[k+3],paint[k+3]*range(paint[k]-paint[k+2],15,50));
    }
    if(!board[k+3]) continue;
    // Extend paint from the exposed back panel underneath the crown.
    // That part of the board comes into view on each quarter turn.
    const donor=pixel(Math.round(1417+.22*(x-1380)),Math.round(200+.17*(y-222)));
    const fill=Math.max(crownMask[i]/255,1-paint[k+3]/255);
    for(let ch=0;ch<3;ch++) {
      board[k+ch]=mix(paint[k+ch],paint[donor+ch],fill);
      if(gold) board[k+ch]=mix(board[k+ch],paint[pixel(x-7,y-5)+ch],gold);
    }
  }
  async function crop(pixels,box,poseLayer) {
    const [x,y,w,h]=box;
    const image=await sharp(pixels,{raw}).extract({left:x-sx,top:y-sy,width:w,height:h}).png().toBuffer();
    return {box,image,poseLayer,step:Math.max(w,h)};
  }
  return {
    board:await crop(board,[1323,173,222,133],2),
    edge:await crop(edge,[1323,173,222,133],11),
    crown:await crop(crown,[1366,210,116,103],4),
    tassel:await crop(tassel,[1477,240,86,145],5)
  };
}
async function paintLayers(name,shot) {
  const [x,y,w,h]=shot.bounds, source=path.join(roadmap,'panoramas',name+'.webp');
  const body=sharp(source).extract({left:x,top:y,width:w,height:h});
  if(shot.foreground) return foregroundLayers(name,shot,body);
  if(!shot.isolate) return [await body.png().toBuffer()];
  let base=await body.png().toBuffer(), erased;
  const limbs=[];
  if(shot.cuts) {
    const scene=scenes[name], [sx,sy,sw,sh]=scene.box;
    const rgb=await sharp(source).extract({left:sx,top:sy,width:sw,height:sh}).removeAlpha().raw().toBuffer();
    const blank=await backingPlate(scene,rgb);
    base=await sharp(base).composite([{input:blank,raw:{width:sw,height:sh,channels:4},left:sx-x,top:sy-y}]).png().toBuffer();
    erased={blank,sx:sx-x,sy:sy-y,sw,sh};
    for(const [i,part] of scene.parts.entries()) {
      const alpha=await matte(part,scene.box,rgb);
      const [cx,cy,cw,ch]=shot.cuts[i];
      const rgba=await sharp(rgb,{raw:{width:sw,height:sh,channels:3}}).joinChannel(alpha,{raw:{width:sw,height:sh,channels:1}}).png().toBuffer();
      limbs.push(await sharp(rgba).extract({left:cx-sx,top:cy-sy,width:cw,height:ch}).png().toBuffer());
    }
  }
  const rgb=await sharp(base).removeAlpha().raw().toBuffer();
  const alpha=await matte({path:shot.isolate,feather:5.2},shot.bounds,rgb);
  if(erased) {
    const {blank,sx,sy,sw,sh}=erased;
    for(let row=0;row<sh;row++) for(let col=0;col<sw;col++) {
      alpha[(row+sy)*w+col+sx]*=1-blank[(row*sw+col)*4+3]/255;
    }
  }
  // Keep the architecture on a fixed layer. Reflect adjacent paint into
  // the small areas revealed at the moving hair, jacket and gown edges.
  const padded=await sharp(alpha,{raw:{width:w,height:h,channels:1}}).blur(6.4).greyscale().raw().toBuffer();
  const background=Buffer.from(rgb);
  for(let y=0;y<h;y++) {
    const startRow=y*w;
    for(let x=0;x<w;) {
      if(!padded[startRow+x]) { x++; continue; }
      const start=x;
      while(x<w && padded[startRow+x]) x++;
      const end=x-1;
      for(let xx=start;xx<=end;xx++) {
        const left=Math.max(0,start-2-Math.min(xx-start,48));
        const right=Math.min(w-1,end+2+Math.min(end-xx,48));
        const weight=range((xx-start)/Math.max(1,end-start),.3,.7);
        const bottom=name==='graduation' ? range(y+shot.bounds[1],910,842) : 1;
        const amount=Math.min(1,padded[startRow+xx]/26)*bottom;
        for(let c=0;c<3;c++) {
          const i=(startRow+xx)*3+c;
          const color=mix(rgb[(startRow+left)*3+c],rgb[(startRow+right)*3+c],weight);
          background[i]=mix(rgb[i],color,amount);
        }
      }
    }
  }
  if(name==='graduation') {
    // Lowering the arm uncovers the sunset all the way to the hills.
    // Continue an adjacent patch of the actual clouds across that opening.
    const sky=await sharp(source).extract({left:1394,top:375,width:160,height:352})
      .removeAlpha().raw().toBuffer();
    for(let py=380;py<718;py++) for(let px=1145;px<1418;px++) {
      const feather=range(px,1145,1203)*(1-range(px,1366,1418))
        *range(py,380,440)*(1-range(py,666,718));
      const u=(px-1145)/273,depth=range(py,550,648);
      const tx=Math.round(10+u*mix(134,85,depth));
      const ty=Math.round(py-375-10*(1-depth)+3*u);
      const i=3*((py-y)*w+px-x),j=3*(Math.max(0,ty)*160+tx);
      for(let c=0;c<3;c++) background[i+c]=mix(background[i+c],sky[j+c],feather);
    }
  }
  const photograph={raw:{width:w,height:h,channels:3}};
  const fixed=await sharp(background,photograph).png().toBuffer();
  const figure=await sharp(rgb,photograph).joinChannel(alpha,{raw:{width:w,height:h,channels:1}}).png().toBuffer();
  return [fixed,figure,...limbs];
}

// Keep a finer mesh across fingers and joints. An opaque, fixed border on
// the base layer lets the shot meet the rest of its original panorama exactly.
async function bake(name,shot) {
  const [sx,sy,w,h]=shot.bounds;
  const fixed=Boolean(shot.isolate || shot.foreground);
  const boxes=shot.foreground ? [shot.bounds,...shot.foreground.map(part=>part.box)]
    : [...(fixed?[shot.bounds]:[]),shot.bounds,...(shot.cuts || [])];
  const images=await paintLayers(name,shot);
  const mask=shot.foreground ? null : await channelMask(shot);
  const parts=[];
  for(const [index,box] of boxes.entries()) {
    const stationary=fixed && index===0,body=!shot.foreground && index===(fixed?1:0);
    const part={box,image:images[index],stationary,body,step:stationary?Math.max(w,h):body?14:7};
    if(shot.foreground?.[index-1]?.step) part.step=shot.foreground[index-1].step;
    if(shot.hands?.[index]) parts.push(...await separateDigits(part,shot.hands[index]));
    else parts.push(part);
  }
  const nodes=[],layers=[],composites=[];
  let top=0,frontTasselOrder;
  if(name==='graduation') {
    const [background,gown,cap,arm]=parts;
    const {board,edge,crown,tassel}=await capPaint(cap);
    await graduationSleeve(gown,arm);
    arm.step=3;
    arm.poseLayer=3;
    arm.clipToPaint=true;
    gown.poseLayer=1;
    // Seen from behind: the reach passes across her chest, so her back and
    // hair occlude the entire grip until it clears her right shoulder.
    const [palm,...digits]=await separateDigits(arm,graduateHand);
    digits.forEach((digit,i)=>{digit.poseLayer=6+i;});
    const thumb=digits.pop();
    const grip=[palm,...digits,edge,board];
    parts.splice(0,parts.length,background,tassel,crown,...grip,thumb,gown);
    frontTasselOrder=[background,crown,...grip,tassel,thumb,gown].map(part=>parts.indexOf(part));
  }
  for(const [i,part] of parts.entries()) {
    const {box:[x,y,width,height],step}=part;
    const cols=Math.ceil(width/step)+1, rows=Math.ceil(height/step)+1;
    // Most of the fine hand grid is empty sky. A node needs pose data
    // only if one of its adjacent triangles can sample a painted pixel.
    const handAlpha=part.clipToPaint
      ? await sharp(part.image).extractChannel(3).raw().toBuffer() : null;
    const heldOffset=part.heldPaint ? width+2 : undefined;
    layers.push({box:[x-sx,y-sy,width,height],top,cols,rows,heldOffset});
    composites.push({input:part.image,left:0,top});
    if(heldOffset) composites.push({input:part.heldPaint,left:heldOffset,top});
    top+=height+2;
    for(let row=0;row<rows;row++) for(let col=0;col<cols;col++) {
      const px=x+col*width/(cols-1),py=y+row*height/(rows-1);
      let weight=1;
      if(part.stationary) weight=0;
      else if(handAlpha) {
        const cx=Math.floor(px-x),cy=Math.floor(py-y),pad=step+2;
        const left=Math.max(0,cx-pad),right=Math.min(width,cx+pad+1);
        weight=0;
        for(let row=Math.max(0,cy-pad);row<Math.min(height,cy+pad+1) && !weight;row++) {
          if(handAlpha.subarray(row*width+left,row*width+right).some(Boolean)) weight=1;
        }
      }
      else if(part.body) {
        const mx=Math.min(w-1,Math.round(px-sx)),my=Math.min(h-1,Math.round(py-sy));
        weight=range(mask[my*w+mx]/255,.006,shot.isolate ? .24 : .51);
        weight*=range(Math.min(px-sx,sx+w-px,py-sy,sy+h-py),0,27);
        if(shot.pin && !shot.isolate) weight*=shot.pin(px,py);
      }
      nodes.push({px,py,weight,layer:part.poseLayer ?? i});
    }
  }
  await sharp({create:{width:w,height:top,channels:4,background:'#00000000'}})
    .composite(composites).webp({quality:95,alphaQuality:100,effort:5}).toFile(path.join(out,name+'.webp'));
  const offsets=Buffer.alloc(nodes.length*shot.frames*4);
  const centers=[];
  for(let i=0;i<shot.frames;i++) {
    const choreo=shot.pose(i/(shot.frames-1));
    const transforms=fixed?[null,...choreo]:choreo;
    for(const [j,node] of nodes.entries()) {
      if(!node.weight) continue;
      const [x,y]=transforms[node.layer](node.px,node.py);
      const offset=(i*nodes.length+j)*4;
      offsets.writeInt16LE(Math.round((x-node.px)*node.weight*32),offset);
      offsets.writeInt16LE(Math.round((y-node.py)*node.weight*32),offset+2);
    }
    if(name==='graduation') centers.push(choreo[1](...pose.boardCenter).map(Math.round));
  }
  // Adjacent poses share almost all of their displacement. Delta encoding
  // keeps the on-demand download small without losing subpixel precision.
  const stride=nodes.length*4;
  for(let at=offsets.length-2;at>=stride;at-=2) {
    offsets.writeInt16LE(offsets.readInt16LE(at)-offsets.readInt16LE(at-stride),at);
  }
  const gzip=require('node:zlib').gzipSync;
  await fs.writeFile(path.join(out,name+'.mesh'),gzip(offsets,{level:9}));
  // Switch depth only when the cord passes around the outside of the square.
  const alternate=name==='graduation' ? {order:frontTasselOrder,
    frames:Array.from({length:shot.frames},(_,i)=>Number(pose.tasselInFront(i/(shot.frames-1))))} : undefined;
  const gripFade=centers.length ? [pose.capRelease,.595] : undefined;
  return {box:shot.bounds,frames:shot.frames,layers,alternate,gripFade,cap:centers.length?centers:undefined,strokes:shot.strokes};
}

(async()=>{
  await fs.mkdir(out,{recursive:true});
  const manifest={};
  for(const [name,shot] of Object.entries(shots)) manifest[name]=await bake(name,shot);
  await fs.writeFile(path.join(out,'poses.json'),JSON.stringify(manifest)+'\n');
})().catch(error=>{console.error(error);process.exitCode=1;});
