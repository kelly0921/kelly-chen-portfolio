import assert from 'node:assert/strict';
import {test} from 'node:test';
import {readFileSync} from 'node:fs';
import {gunzipSync} from 'node:zlib';
import choreography from '../scripts/character-choreography.cjs';
import hands from '../scripts/painted-hands.cjs';

const {graduate,gradCap,capRelease,boardContact,boardCenter}=choreography;
const distance=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
test('the backhand starts at the opposite hip and sweeps across the body before the wrist opens',()=>{
  const ready=graduate(0),release=graduate(capRelease),reach=graduate(.75);
  const shoulder=ready.arm(1207,590);
  assert.ok(ready.grip[0]<shoulder[0]-150 && ready.grip[1]>shoulder[1]+120);
  assert.ok(release.grip[0]>release.arm(1207,590)[0]+40);
  const elbowX=g=>g.arm(1275,509)[0];
  assert.ok(graduate(.4).grip[0]<elbowX(graduate(.4)));
  assert.ok(reach.grip[0]>elbowX(reach)+110);
  const crown=reach.body(1080,397);
  assert.ok(release.grip[1]<release.arm(1207,590)[1]-130);
  assert.ok(reach.arm(1275,509)[1]<release.arm(1275,509)[1]-40);
  assert.ok(reach.grip[1]<crown[1]-20);
  let previous=graduate(.14).grip;
  for(let frame=10;frame<=capRelease*64;frame++) {
    const grip=graduate(frame/64).grip;
    assert.ok(grip[0]>previous[0] && grip[1]<previous[1]);
    previous=grip;
  }
  assert.ok(release.yaw-graduate(.445).yaw>Math.PI/6);
  assert.ok(distance(graduate(.84).grip,graduate(1).grip)<1);
});

test('each published mesh contains every full-figure pose at the declared size',()=>{
  const root=new URL('../public/lanterns/roadmap/motion/',import.meta.url);
  const shots=JSON.parse(readFileSync(new URL('poses.json',root),'utf8'));
  assert.equal(shots.community,undefined);
  for(const key of ['graduation','nyc','building','speaking']) {
    const shot=shots[key], nodes=shot.layers.reduce((n,layer)=>n+layer.cols*layer.rows,0);
    const coordinates=gunzipSync(readFileSync(new URL(key+'.mesh',root)));
    assert.equal(coordinates.length,nodes*4*shot.frames);
    assert.equal(readFileSync(new URL(key+'.webp',root)).toString('ascii',8,12),'WEBP');
  }
  assert.deepEqual(shots.graduation.cap,Array.from({length:shots.graduation.frames},(_,i)=>{
    const t=i/(shots.graduation.frames-1);
    return gradCap(t,graduate(t)).board(...boardCenter).map(Math.round);
  }));
  const {alternate,layers}=shots.graduation;
  assert.equal(layers.filter(layer=>layer.heldOffset>0).length,4);
  assert.equal(shots.graduation.gripFade[0],capRelease);
  assert.deepEqual([...alternate.order].sort((a,b)=>a-b),Array.from(layers.keys()));
  // Both tassel orders put the back of the gown in front of the entire reach.
  const gown=layers.findIndex(({box,cols})=>box[2]===shots.graduation.box[2] && cols>2);
  for(const order of [Array.from(layers.keys()),alternate.order]) assert.equal(order.at(-1),gown);
  assert.deepEqual(alternate.frames,Array.from({length:shots.graduation.frames},
    (_,i)=>Number(choreography.tasselInFront(i/(shots.graduation.frames-1)))));
  assert.equal(shots.building.strokes.length,'run tests'.length);
});

test('the wrist stays neutral, with the thumb on the board and the fingers tucked until release',()=>{
  // The thumb rests just inside the edge that the hooked index supports.
  const thumbContact=[1356,221.5],indexPad=hands.graduateHand[3].tip;
  function extension(g,i) {
    const {root,hinge,tip}=hands.graduateHand[i],bone=g.digits[i];
    const a=bone(...root),b=bone(...hinge),c=bone(...tip);
    return distance(a,c)/(distance(a,b)+distance(b,c));
  }
  for(let frame=0;frame<=capRelease*64;frame++) {
    const t=frame/64,g=graduate(t),cap=gradCap(t,g);
    assert.ok(distance(cap.edge(...boardContact),g.digits[3](...indexPad))<1e-8);
    assert.ok(distance(g.hand(1329,331),cap.board(...thumbContact))<1.5);
    const elbow=g.arm(1275,509),wrist=g.arm(1316,386),knuckle=g.arm(1340,360);
    const bend=Math.atan2(wrist[1]-elbow[1],wrist[0]-elbow[0])
      -Math.atan2(knuckle[1]-wrist[1],knuckle[0]-wrist[0]);
    assert.ok(Math.cos(bend)>Math.cos(5*Math.PI/180));
    if(t>=.4) {
      assert.ok(Math.abs(distance(wrist,knuckle)-Math.hypot(24,26))<.1);
      assert.ok(distance(g.arm(1314,358),g.digits[4](1314,358))<.1);
      const [x,y]=g.grip,pad=g.hand(1329,331);
      const a=cap.edge(1326.8,225.9),b=cap.edge(1424.8,177.3),length=distance(a,b);
      const below=point=>((point[0]-x)*(b[1]-a[1])-(point[1]-y)*(b[0]-a[0]))/length;
      assert.ok(below(pad)<-6);
      assert.ok(g.digits[4](1324,342)[0]-pad[0]>5);
      const middle=hands.graduateHand[2];
      assert.ok(Math.abs(below(g.digits[2](...middle.tip))-1.5)<.01);
      assert.ok(below(g.digits[3](...hands.graduateHand[3].hinge))>3);
    }
    for(let i=0;i<4;i++) assert.ok(extension(g,i)<.88);
  }
  const open=graduate(.75);
  for(let i=0;i<4;i++) assert.ok(extension(open,i)>.97);
  const [,,,index,thumb]=hands.graduateHand;
  const spread=g=>distance(g.hand(...index.tip),g.hand(...thumb.tip));
  assert.ok(spread(graduate(.76))>spread(graduate(capRelease))+10);
});

test('the wrist transfers its velocity and spin into a rightward glide',()=>{
  const at=(t,mark=boardCenter)=>gradCap(t,graduate(t)).board(...mark);
  const dt=1/4096;
  for(const mark of [boardCenter,boardContact,[1541,251]]) {
    const before=at(capRelease-dt,mark),launch=at(capRelease,mark),after=at(capRelease+dt,mark);
    const incoming=launch.map((v,i)=>(v-before[i])/dt);
    const outgoing=after.map((v,i)=>(v-launch[i])/dt);
    assert.ok(distance(incoming,outgoing)<Math.hypot(...incoming)*.025);
  }
  const launch=at(capRelease),end=at(1),rise=launch[1]-end[1];
  assert.ok(rise>120 && end[0]-launch[0]>1.5*rise);
  const reach=graduate(.75);
  assert.ok(gradCap(.75,reach).crown(1421,304)[1]<reach.grip[1]-15);
  assert.ok(end[1]<reach.grip[1]-95);
  for(let frame=32;frame<=64;frame++) {
    for(const mark of [[1327,226],[1425,177],[1541,251],[1442,301]]) {
      const [x,y]=at(frame/64,mark);
      assert.ok(x<1672 && y>0);
    }
  }
});

test('the airborne square spins in its own plane while its crown stays underneath and its cord stays attached',()=>{
  let previous,turn=0;
  const eye=[1530,246],layers=[];
  for(let frame=capRelease*64;frame<=64;frame++) {
    const t=frame/64,cap=gradCap(t,graduate(t));
    const center=cap.board(...boardCenter),corner=cap.board(1540,251.5);
    const angle=Math.atan2(corner[1]-center[1],corner[0]-center[0]);
    if(previous!==undefined) {
      const step=Math.atan2(Math.sin(angle-previous),Math.cos(angle-previous));
      assert.ok(step>0 && step<Math.PI/2);
      turn+=step;
    }
    previous=angle;
    assert.deepEqual(cap.tassel(...eye),cap.board(...eye));
    const rim=cap.crown(1417,296);
    assert.ok(rim[1]>center[1]+30);
    const front=choreography.tasselInFront(t);
    if(front!==layers.at(-1)) layers.push(front);
  }
  assert.ok(turn>2*Math.PI && turn<3*Math.PI);
  assert.deepEqual(layers,[false,true,false]);
});

test('the exposed hair catches the leftward gust before the heavier ends and coat',()=>{
  const tip=lock=>lock.path.at(-1);
  const drift=(lock,t)=>tip(lock)[0]-choreography.nycHair(t)(...tip(lock))[0];
  const [outer,second]=choreography.cityLocks,inner=choreography.cityLocks.at(-1);
  assert.ok(drift(outer,.15)>1 && drift(second,.15)>.35);
  assert.ok(drift(inner,.15)<.1 && drift(inner,.55)>5);
  const coat=[933,805];
  assert.deepEqual(choreography.nycCoat(.23)(...coat),coat);
  const coatShift=coat[0]-choreography.nycCoat(1)(...coat)[0];
  assert.ok(coatShift>2 && coatShift<drift(inner,1)/3);
  for(const point of [[1230,410],[1111,528],[1171,794]]) {
    assert.deepEqual(choreography.nycCoat(1)(...point),point);
  }
});

const strandLength=points=>points.slice(1).reduce((sum,point,i)=>sum+distance(points[i],point),0);

test('the NYC curls keep their length as they bend, lift and settle below the fixed head',()=>{
  const {nyc}=JSON.parse(readFileSync(new URL('../public/lanterns/roadmap/motion/poses.json',import.meta.url)));
  const [,,hair]=nyc.layers;
  const [left,top,w,h]=hair.box;
  for(const {path} of choreography.cityLocks) {
    const tip=path.at(-1),restLength=strandLength(path);
    const [x,y]=tip;
    assert.ok(x>=nyc.box[0]+left && x<nyc.box[0]+left+w && y>=nyc.box[1]+top && y<nyc.box[1]+top+h);
    let previous=tip;
    for(let i=0;i<=nyc.frames-1;i++) {
      const move=choreography.nycHair(i/(nyc.frames-1)),next=move(...tip);
      assert.ok(next[0]<=previous[0]+.02);
      assert.ok(Math.abs(strandLength(path.map(point=>move(...point)))/restLength-1)<.035);
      previous=next;
    }
    assert.ok(x-previous[0]>8 && x-previous[0]<25 && y-previous[1]>3);
  }
  const low=choreography.cityLocks.at(-2).path.at(-1);
  assert.ok(choreography.nycHair(1)(...low)[1]>choreography.nycHair(.79)(...low)[1]+.4);
  for(const t of [0,.25,.55,.8,1]) {
    const move=choreography.nycHair(t);
    for(const point of [[1160,236],[1085,285],[1250,404],[1268,439]]) assert.deepEqual(move(...point),point);
  }
});

test('the inward-facing tips uncurl after the wind arrives while the golden shoulder curl keeps a gentle bend',()=>{
  const traces=[
    [[1021,432],[1018,444],[1017,454],[1018,461],[1021,465]],
    [[1110,493],[1106,504],[1106,513],[1108,521],[1112,527]],
    [[1073,481],[1072,490],[1067,496],[1059,500],[1052,500],[1047,498]]
  ];
  function curvature(points) {
    const headings=points.slice(1).map(([x,y],i)=>Math.atan2(y-points[i][1],x-points[i][0]));
    return headings.slice(1).reduce((total,a,i)=>{
      const turn=a-headings[i];
      return total+Math.abs(Math.atan2(Math.sin(turn),Math.cos(turn)));
    },0);
  }
  for(const trace of traces) {
    const posed=t=>trace.map(point=>choreography.nycHair(t)(...point));
    const first=posed(0),half=posed(.5),end=posed(1);
    assert.deepEqual(first,trace);
    assert.ok(curvature(half)<curvature(first)-.12);
    assert.ok(curvature(end)<curvature(half)-.12 && curvature(end)>.10);
    assert.ok(end.at(-1)[0]<end.at(-2)[0]);
    for(const t of [.25,.5,.75,1]) assert.ok(Math.abs(strandLength(posed(t))/strandLength(first)-1)<.035);
  }
});

test('a typing finger travels to its key independently of the neighboring finger',()=>{
  for(const [time,side,name] of choreography.strokes) {
    const digits=hands.typingHands[side];
    const i=digits.findIndex(finger=>finger.name===name), other=(i+1)%digits.length;
    const first=side===0 ? 1 : 2+hands.typingHands[0].length;
    const raised=choreography.building(time-.044),contact=choreography.building(time);
    const tip=digits[i].tip;
    assert.ok(contact[first+i](...tip)[1]-raised[first+i](...tip)[1]>3);
    assert.ok(distance(contact[first+other](...digits[other].tip),raised[first+other](...digits[other].tip))<1.5);
  }
});

test('the speaker keeps her arm proportions',()=>{
  const elbow=[1319,673], wrist=[1416,525], tip=[1542,425];
  for(let i=0;i<=32;i++) {
    const t=i/32,arm=choreography.speaking(t).arm;
    assert.ok(Math.abs(distance(arm(...elbow),arm(...wrist))-distance(elbow,wrist))<.001);
    assert.ok(Math.abs(distance(arm(...wrist),arm(...tip))-distance(wrist,tip))<.001);
  }
});
