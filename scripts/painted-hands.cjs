// Joint centers and widths are measured in the original panorama. Some rear
// fingers in the typing illustration are occluded; rig the visible contours.
const finger=(name,root,hinge,tip,width)=>({name,root,hinge,tip,width});
const graduateHand=[
  finger('little',[1347,372],[1361,370],[1372,368],4.5),
  finger('ring',[1345,368],[1364,361],[1382,357],5.4),
  finger('middle',[1340,361],[1363,349],[1384,338],5.4),
  finger('index',[1334,354],[1355,340],[1374,326],6.2),
  finger('thumb',[1314,358],[1324,342],[1330,329],6.4)
];
const typingHands=[
  [
    finger('ring',[1037,656],[1027,652.3],[1018.7,657.9],3.8),
    finger('middle',[1030.2,663.4],[1018.4,657.5],[1006.4,670.5],4.4),
    finger('index',[1028,676],[1011,671],[998.7,680.6],4.8)
  ],
  [
    finger('middle',[1140,648],[1122.8,638],[1109,648],4.2),
    finger('index',[1138,645.6],[1113.7,645],[1093.5,664.6],5.4),
    finger('thumb',[1147,670],[1127,669],[1111.2,667.5],5.3)
  ]
];
function clamp(n){return Math.max(0,Math.min(1,n));}
function ease(n){const v=clamp(n);return v*v*(3-2*v);}
function along(x,y,start,end) {
  const dx=end[0]-start[0],dy=end[1]-start[1];
  return ((x-start[0])*dx+(y-start[1])*dy)/(dx*dx+dy*dy);
}
function distance(x,y,start,end) {
  const t=clamp(along(x,y,start,end));
  return Math.hypot(x-start[0]-t*(end[0]-start[0]),y-start[1]-t*(end[1]-start[1]));
}
// Pixels beyond the knuckle belong to one digit. Leave a short overlap
// at the crease so the palm stays joined as the finger changes angle.
function ownership(x,y,digits) {
  let selected=-1,score=1.55,reach=0;
  digits.forEach(({root,hinge,tip,width},i)=>{
    const extension=along(x,y,root,hinge)*Math.hypot(root[0]-hinge[0],root[1]-hinge[1]);
    if(extension< -2.3) return;
    const d=Math.min(distance(x,y,root,hinge),distance(x,y,hinge,tip))/width;
    if(d<score) {selected=i;score=d;reach=extension;}
  });
  const overlap=selected<0?0:digits[selected].width;
  return {selected,keepPalm:1-ease((reach-overlap)/(overlap+2))};
}
function rotate(x,y,cx,cy,a){
  return [cx+(x-cx)*Math.cos(a)-(y-cy)*Math.sin(a),cy+(x-cx)*Math.sin(a)+(y-cy)*Math.cos(a)];
}
function articulation(digit,knuckleDegrees,hingeDegrees,depth=0,proximalDepth=depth*.35) {
  const {root,hinge,tip,width}=digit;
  const radians=Math.PI/180;
  return (x,y)=>{
    // Assign each bone a rigid rotation away from the soft crease.
    const distalAxis=along(x,y,hinge,tip),proximalAxis=along(x,y,root,hinge);
    const distal=ease((distalAxis*Math.hypot(tip[0]-hinge[0],tip[1]-hinge[1])+width*.6)/(width*1.3));
    const proximal=ease((proximalAxis*Math.hypot(hinge[0]-root[0],hinge[1]-root[1])+1)/(width+2));
    // Fingers curled around an edge also bend into the painting. Shorten
    // the projected bones along their axes while preserving their widths.
    const tipFold=depth*clamp(distalAxis),baseFold=proximalDepth*clamp(proximalAxis);
    const [dx,dy]=rotate(x-tipFold*(tip[0]-hinge[0]),y-tipFold*(tip[1]-hinge[1]),
      ...hinge,distal*hingeDegrees*radians);
    return rotate(dx-baseFold*(hinge[0]-root[0]),dy-baseFold*(hinge[1]-root[1]),
      ...root,proximal*knuckleDegrees*radians);
  };
}
// Skin the palm and the spaces between the fingers as one painted surface.
// A knuckle influences the skin on either side of its crease. At the tips,
// the nearest finger bone takes essentially the entire weight.
function skinHand(digits,bones) {
  return (x,y)=>{
    let dx=0,dy=0,total=0;
    for(const [i,{root,hinge,tip,width}] of digits.entries()) {
      const d=Math.min(distance(x,y,root,hinge),distance(x,y,hinge,tip))/width;
      if(d>=3) continue;
      const weight=(1-ease((d-1)/2))/(.18+d*d)**2;
      const p=bones[i](x,y);
      dx+=weight*(p[0]-x);
      dy+=weight*(p[1]-y);
      total+=weight;
    }
    return total?[x+dx/total,y+dy/total]:[x,y];
  };
}
module.exports={graduateHand,typingHands,ownership,articulation,skinHand};
