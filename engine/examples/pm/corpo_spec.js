// ===== Pipoca Mandou: CORPO (vídeo 82) — palminha, bater o pé, mão na cabeça, mão na barriga =====
makeBubs([]);radio.visible=false;dog.root.scale.multiplyScalar(1.5);var T;
var P1=[3.57,8.39,13.21,17.96],K1=[5.39,10.19,14.99,19.76];
var P2=[25.24,30.01,34.80,39.57],K2=[27.04,31.81,36.60,41.37];
var RUNT=23.15,OUTT=44.52,FINT=47.48,END=50.6,B0=0.27;
var ORDER=['bia','teo','leo','duda'];
pmWin();
// ---------- cenário ----------
function puddle(x,z,r){var m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.05,32),mat(0x5ab8ff,{transparent:true,opacity:0.85}));m.position.set(x,0.11,z);m.scale.set(r,1,r*0.85);scene.add(m);return m;}
var PUD1=puddle(5.9,4.8,1.3),PUD2=puddle(0,-0.3,2.3);
var DROPS=makeParts(24,0x8fd3ff,0.12);
function apple(){var g=new THREE.Group();var a=box(0.32,0.3,0.32,0xe0484f);g.add(a);var l=box(0.12,0.05,0.2,0x3fbf5f);l.position.set(0.06,0.2,0);l.rotation.z=0.4;g.add(l);var st=box(0.04,0.1,0.04,0x6b4a2f);st.position.y=0.2;g.add(st);g.visible=false;scene.add(g);return g;}
var APL={};KN.forEach(function(n){APL[n]=apple();});var DAPL=apple();
var STARS=[0,1,2].map(function(i){var m=new THREE.Mesh(new THREE.OctahedronGeometry(0.12),mat(0xffd23f,{emissive:col(0x886600)}));m.visible=false;scene.add(m);return m;});
// ---------- 1ª rodada ----------
var SPOT={bia:[-8.2,-2.6],teo:[5.9,4.8],leo:[7.0,-6.5],duda:[-6.2,4.8]};
var SPOTYAW={bia:1.2,teo:-0.5,leo:-0.3,duda:0.4};
// ---------- 2ª rodada ----------
var RING={leo:90,bia:180,teo:270,duda:0},RR=1.9;
var SQ={leo:[-0.95,-1.2],bia:[0.95,-1.2],teo:[-0.95,0.45],duda:[0.95,0.45]};
var DIAG={teo:[-2.1,0.7],bia:[-0.7,0.0],duda:[0.7,-0.7],leo:[2.1,-1.4]};
var ARC={duda:[-1.95,0.2],teo:[-0.65,0.75],leo:[0.65,0.75],bia:[1.95,0.2]};
var F2=[function(n){var a=RING[n]*PI/180;return [RR*Math.cos(a),-0.3-RR*Math.sin(a)];},function(n){return SQ[n];},function(n){return DIAG[n];},function(n){return ARC[n];}];
var D0=[0,1.6],D0YAW=0;
var DF2=[function(){return [0,-0.3];},function(){return [0,1.9];},function(){return [0.2,1.7];},function(){return [0,2.4];}];
var FEND={leo:[-2.0,0.3],bia:[-0.68,0.6],teo:[0.68,0.6],duda:[2.0,0.3]},DEND=[0,2.1];
// ---------- poses ----------
function setA(s,A,f){var o=s.A||{};var r={};['aLx','aRx','aLz','aRz','eL','eR','lL','lR','hx','hz'].forEach(function(k){var a=o[k]==null?0:o[k],b=A[k]==null?a:A[k];r[k]=lerp(a,b,f);});s.A=r;}
function faceC(n,t,c){var p=kidPos(n,t);return Math.atan2(c[0]-p[0],c[1]-p[1]);}
function stompPh(t){var b=beat(t);return {b:b,k:Math.floor(b),u:b-Math.floor(b)};}
var POSE=[
 function(s,t,f,n,rnd,t0){var up=S(t,t0+1.3,t0+1.5),cc=Math.abs(Math.sin(PI*beat(t)*(up>0.5?2:1)));
  setA(s,{aLx:lerp(-1.3,-2.75,up),aRx:lerp(-1.3,-2.75,up),aLz:lerp(-0.25,0.3,cc),aRz:-lerp(-0.25,0.3,cc),eL:lerp(-0.6,-0.25,up),eR:lerp(-0.6,-0.25,up),lL:0,lR:0},f);
  s.y=0.06*cc;s.face='happy';s.pose='none';s.roll=0;if(rnd===2)s.yaw=faceC(n,t,[0,-0.3]);},
 function(s,t,f,n,rnd,t0){var p=stompPh(t),lift=Math.sin(PI*p.u),L=p.k%2===0;setA(s,{aLx:-0.55,aRx:-0.55,aLz:-0.15,aRz:0.15,eL:-1.5,eR:-1.5,lL:L?-0.95*lift:0,lR:L?0:-0.95*lift},f);
  s.y=0.05*lift;s.roll=(L?0.08:-0.08)*lift;s.pitch=0.06;s.face=(p.k%4<2)?'focus':'happy';s.pose='none';},
 function(s,t,f,n,rnd,t0){var hz=0.18*Math.sin(PI*beat(t)/2),bonk=env(t,[t0+1.45,t0+2.1],0.1);setA(s,{aLx:-2.7,aRx:-2.7,aLz:0.62,aRz:-0.62,eL:-1.7,eR:-1.7,hz:hz,lL:0,lR:0},f);
  s.y=0.05*bounce(t)-0.08*bonk;s.roll=hz*0.4;s.face=bonk>0.5?'wow':'happy';s.pose='none';},
 function(s,t,f,n,rnd,t0){var b=beat(t),d=Math.sin(PI*b*2);setA(s,{aLx:-0.45+0.12*d,aRx:-0.45-0.12*d,aLz:0.62,aRz:-0.62,eL:-1.55,eR:-1.55,lL:0,lR:0},f);
  s.pitch=lerp(s.pitch,-0.16,f);s.y=0.07*Math.abs(d);s.roll=0.06*Math.sin(PI*b/2);s.face=(Math.floor(b)%2)?'tongue':'happy';s.pose='none';}];
var DBONK=K2[2]+1.5;
var DOGPOSE=[
 function(s,t,f){var cc=Math.abs(Math.sin(PI*beat(t)));s.pose='hind';s.lift=f;s.legs=[-1.3+0.6*cc,-1.3+0.6*cc,1.25,1.25];s.y=0.05*cc;s.roll=0;s.hx=0.9;s.yaw=t*0.7;},
 function(s,t,f){var p=stompPh(t),lift=Math.sin(PI*p.u),L=p.k%2===0;s.pose='stand';s.legs=[L?-1.0*lift:0,L?0:-1.0*lift,0,0];s.y=0.04*lift;s.roll=0;s.hx=0.1;},
 function(s,t,f){s.pose='sit';s.hx=t<DBONK?-0.45:0.1;if(t>DBONK){s.roll=0.18*Math.sin((t-DBONK)*7);s.hz=0.25*Math.sin((t-DBONK)*7);s.tailA=0.2;}else{s.roll=0;}s.y=0;},
 function(s,t,f,t0){var u=S(t,t0+0.2,t0+0.7),w=Math.sin(t*14);s.pose='stand';s.roll=PI*u;s.y=1.05*u;s.legs=[0.5*w*u,-0.5*w*u,-0.5*w*u,0.5*w*u];s.hx=0;s.tailF=40;s.yaw=0.3;}];
// ---------- objetos ----------
function appleRun(g,t,tl,head,fromY){var u=lin(t,tl-0.55,tl);if(t<tl-0.55||t>tl+1.0){g.visible=false;return;}g.visible=true;
 if(t<tl){g.position.set(head[0],lerp(fromY,head[1],u*u),head[2]);g.rotation.set(0,t*3,0);}
 else{var v=lin(t,tl,tl+1.0);g.position.set(head[0]+0.6*v,head[1]+1.2*v-2.6*v*v,head[2]+0.3*v);g.rotation.set(v*4,t*3,0);g.scale.setScalar(Math.max(0.001,1-S(v,0.7,1)));}}
EXTRA=function(t){
 PUD1.visible=t<RUNT+1;PUD2.visible=t>TR2[1][0]&&t<TR2[2][0]+0.4;
 var a1=sec(t,ACT1[1]),a2=sec(t,ACT2[1]);
 if(a1||a2){var p=stompPh(t),tk=(p.k+1)*BEAT+B0-BEAT*0.5;var t0=B0+BEAT*(p.k+0.5);var c=a1?SPOT.teo:[0,-0.3];splashAt(DROPS,t,t0,c[0]+(a1?0:(p.k%2?0.9:-0.9)),c[1]+(a1?0.3:0.2));}else splashAt(DROPS,t,-9,0,0);
 // maçãs caindo na cabeça na hora do "Cabecinha"
 var tl1=ACT1[2][0]+1.5,tl2=ACT2[2][0]+1.5;
 KN.forEach(function(n){var g=APL[n];if(n===ORDER[2]&&t<RUNT){var hp=KIDS[n].head.getWorldPosition(V(0,0,0));appleRun(g,t,tl1,[hp.x,hp.y+0.95,hp.z],5.5);}
  else if(t>RUNT){var hp2=KIDS[n].head.getWorldPosition(V(0,0,0));appleRun(g,t,tl2+0.08*KN.indexOf(n),[hp2.x,hp2.y+0.95,hp2.z],6.0);}else g.visible=false;});
 var dh=dog.head.getWorldPosition(V(0,0,0));appleRun(DAPL,t,DBONK,[dh.x,dh.y+0.45,dh.z],6.0);
 STARS.forEach(function(m,i){var on=t>DBONK&&t<ACT2[2][1];m.visible=on;if(!on)return;var a=t*5+i*2.09;m.position.set(dh.x+0.45*Math.cos(a),dh.y+0.55,dh.z+0.45*Math.sin(a));m.rotation.y=t*4;});};
// ---------- câmeras ----------
var CAMS=[
 [0,CMD1[0][0],function(t){return OC(3*Math.sin(t),8,lerp(4.6,4.1,lin(t,0,3.4)),[0,1.05,1.6]);}],
 [CMD1[0][0],ACT1[0][0],function(t){return OC(-25,14,lerp(5.8,5.3,lin(t,CMD1[0][0],ACT1[0][0])),[-0.2,1.0,1.6]);}],
 [ACT1[0][0],CMD1[1][0],function(t){return OC(68,10,lerp(5.6,5.0,lin(t,ACT1[0][0],CMD1[1][0])),[-8.1,1.75,-2.6]);}],
 [CMD1[1][0],ACT1[1][0],function(t){return OC(38,8,lerp(6.0,5.5,lin(t,CMD1[1][0],ACT1[1][0])),[0.3,1.0,1.6]);}],
 [ACT1[1][0],CMD1[2][0],function(t){return OC(-30,22,lerp(6.4,5.8,lin(t,ACT1[1][0],CMD1[2][0])),[5.9,0.95,4.9]);}],
 [CMD1[2][0],ACT1[2][0],function(t){return OC(-8,26,lerp(5.6,5.0,lin(t,CMD1[2][0],ACT1[2][0])),[0,0.95,1.6]);}],
 [ACT1[2][0],CMD1[3][0],function(t){return OC(-14,6,lerp(6.6,6.0,lin(t,ACT1[2][0],CMD1[3][0])),[7.0,1.55,-6.5]);}],
 [CMD1[3][0],ACT1[3][0],function(t){return OC(24,4,lerp(5.6,5.0,lin(t,CMD1[3][0],ACT1[3][0])),[0.2,1.05,1.6]);}],
 [ACT1[3][0],RUNT,function(t){return OC(30,8,lerp(5.6,5.1,lin(t,ACT1[3][0],RUNT)),[-6.2,1.65,4.8]);}],
 [RUNT,TR2[0][1],function(t){return OC(8*lin(t,RUNT,TR2[0][1]),62,19.0,[0,0.3,0]);}],
 [TR2[0][1],TR2[1][0],function(t){return OC(-30+40*lin(t,TR2[0][1],TR2[1][0]),60,12.4,[0,0.4,-0.3]);}],
 [TR2[1][0],TR2[2][0],function(t){return OC(4,22,lerp(11.0,10.0,lin(t,TR2[1][0],TR2[2][0])),[0,1.1,0.0]);}],
 [TR2[2][0],TR2[3][0],function(t){return OC(28+8*lin(t,TR2[2][0],TR2[3][0]),16,12.6,[0.1,1.25,-0.1]);}],
 [TR2[3][0],GATH[0],function(t){return OC(-6+6*lin(t,TR2[3][0],GATH[0]),8,lerp(10.6,9.8,lin(t,TR2[3][0],GATH[0])),[0,1.25,1.0]);}],
 [GATH[0],END+2,function(t){return OC(0,12,10.6,[0,2.15,0.6]);}]];
SH=CAMS;EV=[];
pmBuild();
