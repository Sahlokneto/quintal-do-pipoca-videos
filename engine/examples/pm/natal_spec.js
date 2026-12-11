// ===== Pipoca Mandou: NATAL (vídeo 80) — Papai Noel, rena, boneco de neve, presente =====
makeBubs([]);radio.visible=false;dog.root.scale.multiplyScalar(1.5);var T;
var P1=[5.05,9.87,14.67,19.49],K1=[7.15,11.97,16.75,21.59];
var P2=[27.3,31.45,36.27,39.63],K2=[28.79,33.55,37.47,40.75];
var RUNT=25.83,OUTT=43.49,FINT=44.67,END=47.17,B0=0.28;
var ORDER=['duda','leo','bia','teo'];
pmWin();
// ---------- cenário de Natal ----------
function xmasTree(x,z,s){var g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);
 var tr=box(0.3,0.5,0.3,0x8b5a2b);tr.position.y=0.25;g.add(tr);
 [[1.3,1.1,0.95],[1.0,0.95,1.75],[0.7,0.8,2.45]].forEach(function(c){var m=new THREE.Mesh(new THREE.ConeGeometry(c[0],c[1],8),mat(0x1f9e4a));m.position.y=c[2]-0.1;m.castShadow=true;g.add(m);});
 var st=new THREE.Mesh(new THREE.OctahedronGeometry(0.22),mat(0xffd23f,{emissive:col(0x886600)}));st.position.y=3.05;g.add(st);
 [[0.6,0.8,0.5,0xe0484f],[-0.55,1.2,0.4,0x7aa7ff],[0.3,1.7,0.5,0xffd23f],[-0.3,2.1,0.35,0xff6fae],[0.65,1.25,-0.3,0xffffff],[-0.2,0.75,0.75,0xffd23f]].forEach(function(b){var o=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),mat(b[3]));o.position.set(b[0],b[1],b[2]);g.add(o);});
 return g;}
xmasTree(-4.3,2.4,0.9);xmasTree(-3.4,-3.6,1.15);
function snowman(x,z,s){var g=new THREE.Group();g.position.set(x,0,z);g.scale.setScalar(s);scene.add(g);
 [[0.55,0.5],[0.42,1.3],[0.32,1.95]].forEach(function(c){var m=new THREE.Mesh(new THREE.SphereGeometry(c[0],18,14),mat(0xffffff));m.position.y=c[1];m.castShadow=true;g.add(m);});
 var n=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.35,10),mat(0xff8a1c));n.rotation.x=PI/2;n.position.set(0,1.95,0.4);g.add(n);
 [-0.11,0.11].forEach(function(x){var e=box(0.07,0.07,0.04,0x222222);e.position.set(x,2.05,0.29);g.add(e);});
 var hat=box(0.36,0.32,0.36,0x333333);hat.position.y=2.38;g.add(hat);var br=box(0.55,0.05,0.55,0x333333);br.position.y=2.22;g.add(br);
 var sc=box(0.75,0.12,0.75,0xe0484f);sc.position.y=1.62;g.add(sc);
 [-1,1].forEach(function(sd){var a=box(0.7,0.05,0.05,0x8b5a2b);a.position.set(sd*0.65,1.4,0);a.rotation.z=sd*0.4;g.add(a);});return g;}
var SNOWM1=snowman(5.4,-7.2,1.0),SNOWM2=snowman(2.8,-3.3,1.25);
var SNOW=makeParts(110,0xffffff,0.09);
// ---------- acessórios ----------
function santa(g){var c=new THREE.Mesh(new THREE.ConeGeometry(0.5,0.95,14),mat(0xe0484f));c.position.set(0,1.45,-0.05);c.rotation.z=-0.3;g.add(c);
 var b=new THREE.Mesh(new THREE.CylinderGeometry(0.56,0.56,0.2,16),mat(0xffffff));b.position.y=1.02;g.add(b);
 var p=new THREE.Mesh(new THREE.SphereGeometry(0.14,10,8),mat(0xffffff));p.position.set(0.3,1.85,-0.05);g.add(p);}
function beard(g){var b=box(0.92,0.34,0.14,0xffffff);b.position.set(0,0.1,0.5);g.add(b);var m=box(0.5,0.1,0.1,0xffffff);m.position.set(0,0.3,0.52);g.add(m);}
function antlers(g){[-1,1].forEach(function(sd){var a=box(0.09,0.55,0.09,0x8b5a2b);a.position.set(sd*0.32,1.25,0);a.rotation.z=-sd*0.25;g.add(a);
 var b=box(0.3,0.08,0.08,0x8b5a2b);b.position.set(sd*0.45,1.35,0);b.rotation.z=sd*0.5;g.add(b);var c=box(0.25,0.08,0.08,0x8b5a2b);c.position.set(sd*0.38,1.55,0);c.rotation.z=sd*0.7;g.add(c);});
 var n=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),mat(0xe0484f,{emissive:col(0x661111)}));n.position.set(0,0.33,0.5);g.add(n);}
function carrot(g){var n=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.45,10),mat(0xff8a1c));n.rotation.x=PI/2;n.position.set(0,0.42,0.68);g.add(n);
 var s=box(1.0,0.12,0.95,0xe0484f);s.position.y=-0.12;g.add(s);}
var HAT={},BEARD={},ANT={},CAR={};
KN.forEach(function(n){HAT[n]=headProp(n,santa);BEARD[n]=headProp(n,beard);ANT[n]=headProp(n,antlers);CAR[n]=headProp(n,carrot);});
var DHAT=dogHeadProp(function(g){var c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.42,12),mat(0xe0484f));c.position.set(0.05,0.42,-0.02);c.rotation.z=-0.35;g.add(c);
 var b=new THREE.Mesh(new THREE.CylinderGeometry(0.23,0.23,0.09,14),mat(0xffffff));b.position.y=0.23;g.add(b);var p=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),mat(0xffffff));p.position.set(0.2,0.6,-0.02);g.add(p);});
var DNOSE=dogHeadProp(function(g){var n=new THREE.Mesh(new THREE.SphereGeometry(0.08,12,10),mat(0xff2a2a,{emissive:col(0xaa0000)}));n.position.set(0,-0.01,0.42);g.add(n);});
var DSNOW=dogHeadProp(function(g){var s=new THREE.Mesh(new THREE.SphereGeometry(0.22,12,8),mat(0xffffff));s.scale.y=0.5;s.position.y=0.25;g.add(s);});
var DBOW=dogHeadProp(function(g){[-1,1].forEach(function(sd){var l=box(0.16,0.12,0.05,0xffd23f);l.position.set(sd*0.1,0.3,0);l.rotation.z=sd*0.4;g.add(l);});var k=box(0.07,0.07,0.07,0xffd23f);k.position.y=0.3;g.add(k);});
// caixa de presente com 4 paredes que abrem
function giftBox(sz,hh,c,rc){var g=new THREE.Group();scene.add(g);var walls=[];
 for(var k=0;k<4;k++){var pv=new THREE.Group();pv.rotation.y=k*PI/2;g.add(pv);var hinge=new THREE.Group();hinge.position.set(0,0,sz/2);pv.add(hinge);
  var w=box(sz,hh,0.08,c);w.position.set(0,hh/2,0);hinge.add(w);var r=box(0.22,hh,0.1,rc);r.position.set(0,hh/2,0.02);hinge.add(r);walls.push(hinge);}
 var lid=new THREE.Group();g.add(lid);var l=box(sz+0.14,0.22,sz+0.14,c);lid.add(l);var r1=box(sz+0.16,0.24,0.22,rc);lid.add(r1);var r2=box(0.22,0.24,sz+0.16,rc);lid.add(r2);
 [-1,1].forEach(function(sd){var b=box(0.34,0.24,0.1,rc);b.position.set(sd*0.17,0.24,0);b.rotation.z=sd*0.5;lid.add(b);});
 g.userData={walls:walls,lid:lid,hh:hh};g.visible=false;return g;}
var GC={leo:[0x7aa7ff,0xffd23f],bia:[0xff6fae,0xffffff],teo:[0x5bd6a4,0xe0484f],duda:[0xffd23f,0xe0484f]};
var GIFT={};KN.forEach(function(n){GIFT[n]=giftBox(1.45,1.35,GC[n][0],GC[n][1]);});var DGIFT=giftBox(1.15,1.0,0xe0484f,0xffd23f);
var SURP1=K1[3]+1.75,SURP2=K2[3]+1.8,DSURP=SURP2+0.55;
function runGift(g,t,t0,ts,p,tend){if(t<t0||t>tend){g.visible=false;return;}g.visible=true;var u=lin(t,t0,t0+0.45);g.position.set(p[0],3.5*(1-ez(u)),p[1]);
 var o=ez(lin(t,ts,ts+0.35));g.userData.walls.forEach(function(w){w.rotation.x=o*PI/2*0.98;});
 var lu=lin(t,ts,ts+0.9);g.userData.lid.position.set(0.6*lu,g.userData.hh+0.11+4.2*lu-3.5*lu*lu,0.3*lu);g.userData.lid.rotation.set(lu*2,lu*3,0);g.userData.lid.visible=lu<0.97;
 if(t>tend-0.3)g.scale.setScalar(Math.max(0.001,(tend-t)/0.3));else g.scale.setScalar(1);}
// ---------- 1ª rodada: cantinhos ----------
var SPOT={duda:[-6.2,4.9],leo:[6.4,-3.4],bia:[7.4,-5.9],teo:[6.0,5.3]};
var SPOTYAW={duda:0,leo:0,bia:-0.35,teo:-0.3};
var LEOEND=[6.4,1.6];var R1MOVE={leo:[ACT1_0(),99]};
function ACT1_0(){return K1[1]+0.05;}
function r1Pos(n,t){if(n==='leo'){return L2v(SPOT.leo,LEOEND,clamp((t-K1[1]-0.1)/(P1[2]-K1[1]-0.4),0,1));}return SPOT[n];}
// ---------- 2ª rodada ----------
var ROWX={bia:-1.95,leo:-0.65,duda:0.65,teo:1.95},ROWZ={bia:0.2,leo:0.8,duda:0.8,teo:0.2};
var CIRC={leo:0,bia:1,teo:2,duda:3},CR=2.3,CW=0.8;
function circA(i,t){return i*72*PI/180+CW*(t-K2[1]);}
var DIAG={leo:[-2.1,-1.5],duda:[-0.7,-0.75],bia:[0.7,0.0],teo:[2.1,0.75]};
var GRID={leo:[-1.3,-1.4],bia:[1.3,-1.4],teo:[-1.3,0.9],duda:[1.3,0.9]};
var F2=[function(n,t){return [ROWX[n],ROWZ[n]];},
 function(n,t){var a=circA(CIRC[n],t);return [CR*Math.cos(a),-0.6-CR*Math.sin(a)];},
 function(n,t){return DIAG[n];},
 function(n,t){return GRID[n];}];
var D0=[0,1.6],D0YAW=0;
var DF2=[function(t){return [0,2.3];},function(t){var a=circA(4,t);return [CR*Math.cos(a),-0.6-CR*Math.sin(a)];},function(t){return [0.4,2.2];},function(t){return [0,3.0];}];
var FEND={leo:[-2.0,0.3],bia:[-0.68,0.6],teo:[0.68,0.6],duda:[2.0,0.3]},DEND=[0,2.1];
// ---------- poses ----------
function setA(s,A,f){var o=s.A||{};var r={};['aLx','aRx','aLz','aRz','eL','eR','lL','lR','hx','hz'].forEach(function(k){var a=o[k]==null?0:o[k],b=A[k]==null?a:A[k];r[k]=lerp(a,b,f);});s.A=r;}
function moveYaw(n,t){var m=moving(function(x){return kidPos(n,x);},t);return m.v>0.2?m.yaw:null;}
var POSE=[
 function(s,t,f,n,rnd,t0){var lg=Math.abs(Math.sin(t*9));setA(s,{aLx:-0.45,aRx:-0.45,aLz:0.62,aRz:-0.62,eL:-1.55,eR:-1.55,lL:0,lR:0},f);s.pitch=lerp(s.pitch,-0.14,f);s.y=lerp(s.y,0.08*lg,f);s.roll=0.06*Math.sin(t*4.5);s.face='happy';s.pose='none';},
 function(s,t,f,n,rnd,t0){var b=beat(t),g=Math.sin(PI*b*2);setA(s,{aLx:-1.15,aRx:-1.15,aLz:0.32,aRz:-0.32,eL:-0.9,eR:-0.9,lL:0.85*g,lR:0.85*Math.sin(PI*b*2+1.6)},f);s.y=0.28*Math.abs(g)*f;s.pitch=0.12*f;s.roll=0;
  var y=moveYaw(n,t);if(y!=null)s.yaw=y;s.face=(Math.floor(b)%2)?'tongue':'happy';s.pose='none';},
 function(s,t,f,n,rnd,t0){var cold=S(t,t0+1.15,t0+1.4);
  if(cold<0.5){setA(s,{aLx:0,aRx:0,aLz:-1.45,aRz:1.45,eL:0,eR:0,lL:0,lR:0},f);s.y=0;s.roll=0.03*Math.sin(t*30)*f;s.pitch=0;s.face='wow';}
  else{setA(s,{aLx:-1.25,aRx:-1.25,aLz:0.95,aRz:-0.95,eL:-1.9,eR:-1.9,lL:0,lR:0},f);s.y=0.03*Math.abs(Math.sin(t*40));s.roll=0.07*Math.sin(t*42);s.pitch=0.1;s.face='hide';}s.pose='none';s.yaw=lerp(s.yaw,0,f);},
 function(s,t,f,n,rnd,t0){var ts=(rnd===1?SURP1:SURP2);
  if(t<ts){var c=S(t,t0,t0+0.4);setA(s,{aLx:-0.5,aRx:-0.5,aLz:0.7,aRz:-0.7,eL:-1.9,eR:-1.9,lL:-1.6,lR:-1.6},c);s.y=-1.08*c;s.pitch=0.0;s.face='hide';s.roll=0;}
  else{var u=lin(t,ts,ts+0.55);setA(s,{aLx:-2.9,aRx:-2.9,aLz:-0.4,aRz:0.4,eL:-0.1,eR:-0.1,lL:0,lR:0},1);s.y=lerp(-1.0,0,ez(lin(t,ts,ts+0.2)))+0.75*Math.sin(PI*u);s.pitch=0;s.roll=0;s.face=(t<ts+0.6)?'wow':'happy';}
  s.pose='none';s.yaw=0;}];
var DOGPOSE=[
 function(s,t,f){s.pose='sit';s.y=0.05*Math.abs(Math.sin(t*9));s.roll=0.1*Math.sin(t*4.5);s.hx=-0.2;},
 function(s,t,f){s.pose='drun';var m=moving(dogPos,t);s.yaw=m.yaw;s.roll=0;s.y=0;},
 function(s,t,f,t0){var sh=sec(t,[t0+1.4,t0+2.2]);s.pose='stand';s.y=0;s.hx=0;s.roll=sh?0.22*Math.sin(t*48):0.02*Math.sin(t*30);s.tailA=sh?1.2:0.05;},
 function(s,t,f){if(t<DSURP){s.pose='sit';s.y=-1.3;s.hx=0;s.roll=0;}else{var u=lin(t,DSURP,DSURP+0.6);s.pose='hind';s.lift=1;s.wig=1;s.y=0.5*Math.sin(PI*u);s.hx=0.9;s.roll=0;}}];
// ---------- objetos por tempo ----------
EXTRA=function(t){dog.root.visible=!(t>ACT2[3][0]+0.35&&t<DSURP);
 KN.forEach(function(n){var r1=(n===ORDER[0])?[ACT1[0][0]-0.1,ACT1[0][1]+0.15]:[-1,-1];showScale(HAT[n],t,sec(t,r1)?r1:[ACT2[0][0]-0.15,ACT2[0][1]+0.1]);
  BEARD[n].visible=HAT[n].visible;BEARD[n].scale.copy(HAT[n].scale);
  var a1=(n===ORDER[1])?[ACT1[1][0]-0.1,ACT1[1][1]+0.1]:[-1,-1];showScale(ANT[n],t,sec(t,a1)?a1:[ACT2[1][0]-0.15,ACT2[1][1]+0.1]);
  var c1=(n===ORDER[2])?[ACT1[2][0]-0.1,ACT1[2][1]+0.1]:[-1,-1];showScale(CAR[n],t,sec(t,c1)?c1:[ACT2[2][0]-0.15,ACT2[2][1]+0.1]);
  if(n===ORDER[3]&&t<RUNT)runGift(GIFT[n],t,ACT1[3][0]-0.2,SURP1,SPOT.teo,ACT1[3][1]+0.3);else runGift(GIFT[n],t,ACT2[3][0]-0.2,SURP2,GRID[n],OUTT-0.85);});
 DHAT.visible=!(t>ACT2[3][0]-0.3&&t<DSURP);DHAT.scale.setScalar(1);
 showScale(DNOSE,t,[TR2[1][1]-0.3,ACT2[1][1]+0.2]);showScale(DSNOW,t,[ACT2[2][0]+0.4,ACT2[2][0]+1.45]);showScale(DBOW,t,[DSURP,OUTT+0.2]);
 runGift(DGIFT,t,ACT2[3][0]-0.1,DSURP,DF2[3](0),OUTT-0.85);
 var s1=sec(t,[ACT1[2][0]-0.3,ACT1[2][1]+0.2]),s2=sec(t,[TR2[2][1]-0.4,ACT2[2][1]+0.2]);
 snowAt(SNOW,t,s1||s2,s1?6.3:0,s1?-6.4:-0.3,s1?3.0:4.0,5.5);};
// ---------- câmeras ----------
function P(n,t){return kidPos(n,t);}
var CAMS=[
 [0,CMD1[0][0],function(t){return OC(4*Math.sin(t*0.8),8,lerp(4.3,3.5,lin(t,0,4.9)),[0,1.05,1.6]);}],
 [CMD1[0][0],ACT1[0][0],function(t){return OC(-35,10,lerp(6.0,5.5,lin(t,CMD1[0][0],ACT1[0][0])),[-0.3,1.0,1.6]);}],
 [ACT1[0][0],CMD1[1][0],function(t){return OC(22,9,lerp(5.6,5.0,lin(t,ACT1[0][0],CMD1[1][0])),[-6.0,1.15,4.6]);}],
 [CMD1[1][0],ACT1[1][0],function(t){return OC(32,24,lerp(5.4,4.8,lin(t,CMD1[1][0],ACT1[1][0])),[0,0.95,1.6]);}],
 [ACT1[1][0],CMD1[2][0],function(t){var p=P('leo',t);return OC(-62,12,6.6,[p[0],1.05,p[1]+0.3]);}],
 [CMD1[2][0],ACT1[2][0],function(t){return OC(4,6,lerp(5.2,4.6,lin(t,CMD1[2][0],ACT1[2][0])),[0,1.1,1.6]);}],
 [ACT1[2][0],CMD1[3][0],function(t){return OC(-18,10,lerp(7.4,6.8,lin(t,ACT1[2][0],CMD1[3][0])),[6.55,1.25,-6.5]);}],
 [CMD1[3][0],ACT1[3][0],function(t){return OC(-24,30,lerp(5.3,4.7,lin(t,CMD1[3][0],ACT1[3][0])),[0,0.9,1.6]);}],
 [ACT1[3][0],RUNT,function(t){return OC(-26,14,5.8,[6.0,1.15,5.3]);}],
 [RUNT,TR2[0][1],function(t){return OC(12*lin(t,RUNT,TR2[0][1]),55,15.5,[0,0.3,0]);}],
 [TR2[0][1],TR2[1][0],function(t){return OC(-5+10*lin(t,TR2[0][1],TR2[1][0]),12,lerp(10.6,9.6,lin(t,TR2[0][1],TR2[1][0])),[0,1.25,0.9]);}],
 [TR2[1][0],TR2[2][0],function(t){return OC(15+30*lin(t,TR2[1][0],TR2[2][0]),56,12.2,[0,0.4,-0.4]);}],
 [TR2[2][0],TR2[3][0],function(t){return OC(-18-10*lin(t,TR2[2][0],TR2[3][0]),14,lerp(13.4,12.6,lin(t,TR2[2][0],TR2[3][0])),[0.2,1.3,-0.2]);}],
 [TR2[3][0],GATH[0],function(t){return OC(-8+8*lin(t,TR2[3][0],GATH[0]),26,lerp(12.2,11.4,lin(t,TR2[3][0],GATH[0])),[0,1.0,0.4]);}],
 [GATH[0],END+2,function(t){return OC(0,12,10.6,[0,2.15,0.6]);}]];
SH=CAMS;EV=[];
pmBuild();
