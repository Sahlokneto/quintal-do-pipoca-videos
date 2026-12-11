// ===== Pipoca Mandou: FAZENDA (vídeo 81) — vaquinha, galinha, porquinho, cavalo =====
makeBubs([]);radio.visible=false;dog.root.scale.multiplyScalar(1.5);var T;
var P1=[3.85,8.69,13.43,18.25],K1=[6.23,11.05,15.83,20.65];
var P2=[28.13,32.69,37.45,42.25],K2=[30.25,35.07,39.83,44.62];
var RUNT=26.67,OUTT=48.0,FINT=49.39,END=51.9,B0=0.26;
var ORDER=['teo','duda','leo','bia'];
pmWin();
// ---------- cenário da fazenda ----------
function hay(x,z,ry){var g=new THREE.Group();g.position.set(x,0,z);g.rotation.y=ry||0;scene.add(g);var b=box(1.2,0.75,0.8,0xe8c35a);b.position.y=0.38;g.add(b);
 [-0.3,0.3].forEach(function(dx){var s=box(0.06,0.77,0.82,0xb8862f);s.position.set(dx,0.38,0);g.add(s);});return g;}
hay(-9.0,-4.6,0.3);hay(-8.6,-1.6,-0.2);hay(-9.6,5.6,0.5);hay(6.0,-9.0,0);hay(7.3,-6.6,0.4);hay(4.9,-5.6,-0.3);hay(-3.6,-3.0,0.2);hay(3.5,-3.2,-0.4);
(function(){var g=new THREE.Group();g.position.set(-4.2,0,-8.6);scene.add(g);var w=box(3.2,2.2,2.4,0xd23c3c);w.position.y=1.1;g.add(w);
 var r=box(3.6,0.3,2.8,0x8b5a2b);r.position.y=2.35;g.add(r);var d=box(1.2,1.5,0.08,0xffffff);d.position.set(0,0.75,1.22);g.add(d);
 var x1=box(1.5,0.12,0.1,0xffffff);x1.position.set(0,0.75,1.27);x1.rotation.z=0.9;g.add(x1);var x2=x1.clone();x2.rotation.z=-0.9;g.add(x2);})();
function fenceRow(x0,x1,z){for(var x=x0;x<=x1+0.01;x+=0.9){var p=box(0.16,0.8,0.16,0xa86b3c);p.position.set(x,0.4,z);scene.add(p);}
 [0.3,0.62].forEach(function(y){var r=box(x1-x0+0.2,0.1,0.08,0xc98a4f);r.position.set((x0+x1)/2,y,z);scene.add(r);});}
var FENCE=new THREE.Group();scene.add(FENCE);
(function(){for(var x=-2.7;x<=2.71;x+=0.9){var p=box(0.16,0.8,0.16,0xa86b3c);p.position.set(x,0.4,1.55);FENCE.add(p);}
 [0.3,0.62].forEach(function(y){var r=box(5.6,0.1,0.08,0xc98a4f);r.position.set(0,y,1.55);FENCE.add(r);});})();
function mud(x,z,r){var m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.05,32),mat(0x7a4a26));m.position.set(x,0.11,z);m.scale.set(r,1,r*0.8);m.receiveShadow=true;scene.add(m);return m;}
var MUD1=mud(6.2,4.4,1.5),MUD2=mud(0,-0.4,2.6);
var CORN=new THREE.Group();scene.add(CORN);for(var i=0;i<40;i++){var c=box(0.08,0.06,0.08,0xffd23f);var a=i*2.4,r=0.15+0.55*Math.sqrt(rnd(i*3.7));c.position.set(r*Math.cos(a),0.13,r*Math.sin(a));c.castShadow=false;CORN.add(c);}
var CHICKS=[0,1,2].map(function(i){var g=new THREE.Group();var b=box(0.22,0.2,0.26,0xffe066);b.position.y=0.22;g.add(b);var h=box(0.16,0.16,0.16,0xffe066);h.position.set(0,0.38,0.12);g.add(h);
 var bk=box(0.06,0.05,0.08,0xff8a1c);bk.position.set(0,0.36,0.23);g.add(bk);scene.add(g);return g;});
var DROPS=makeParts(26,0x6b3d1e,0.13);
// ---------- acessórios ----------
function horns(g){[-1,1].forEach(function(sd){var h=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.42,10),mat(0xfff4d6));h.position.set(sd*0.42,1.08,0);h.rotation.z=-sd*0.6;g.add(h);
 var e=box(0.28,0.14,0.1,0x2a2a2a);e.position.set(sd*0.55,0.72,0);g.add(e);});var sp=box(0.4,0.3,0.05,0x2a2a2a);sp.position.set(-0.22,0.75,-0.47);g.add(sp);}
function beak(g){var b=new THREE.Mesh(new THREE.ConeGeometry(0.12,0.32,8),mat(0xffa51c));b.rotation.x=PI/2;b.position.set(0,0.34,0.6);g.add(b);
 [-0.18,0,0.18].forEach(function(x,i){var c=box(0.14,0.26-0.04*Math.abs(i-1),0.3,0xe0484f);c.position.set(x,1.12-0.03*Math.abs(i-1),0.1);g.add(c);});}
function snout(g){var s=box(0.42,0.3,0.14,0xff9ab8);s.position.set(0,0.3,0.52);g.add(s);[-0.09,0.09].forEach(function(x){var n=box(0.07,0.1,0.03,0x8a3a55);n.position.set(x,0.3,0.6);g.add(n);});
 [-1,1].forEach(function(sd){var e=box(0.26,0.26,0.07,0xff9ab8);e.position.set(sd*0.38,1.0,0);e.rotation.z=-sd*0.5;g.add(e);});}
function cowboy(g){var b=new THREE.Mesh(new THREE.CylinderGeometry(0.85,0.85,0.06,20),mat(0x9a6233));b.position.y=0.98;g.add(b);
 var c=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.5,0.45,16),mat(0x9a6233));c.position.y=1.2;g.add(c);var band=new THREE.Mesh(new THREE.CylinderGeometry(0.51,0.51,0.09,16),mat(0xe0484f));band.position.y=1.03;g.add(band);}
var HO={},BK={},SN={},CB={};KN.forEach(function(n){HO[n]=headProp(n,horns);BK[n]=headProp(n,beak);SN[n]=headProp(n,snout);CB[n]=headProp(n,cowboy);});
var DSTRAW=dogHeadProp(function(g){var b=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.42,0.04,18),mat(0xf2d16b));b.position.y=0.22;g.add(b);var c=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.22,0.2,14),mat(0xf2d16b));c.position.y=0.33;g.add(c);
 var r=new THREE.Mesh(new THREE.CylinderGeometry(0.225,0.225,0.06,14),mat(0xe0484f));r.position.y=0.26;g.add(r);});
var DMUD=new THREE.Group();dog.root.add(DMUD);[[0.12,0.62,0.1],[-0.15,0.55,-0.2],[0.2,0.45,-0.05],[-0.1,0.7,0.3]].forEach(function(p){var m=box(0.18,0.16,0.18,0x6b3d1e);m.position.set(p[0],p[1],p[2]);DMUD.add(m);});
var DMUDH=dogHeadProp(function(g){var m=box(0.2,0.12,0.2,0x6b3d1e);m.position.set(-0.08,0.2,0.05);g.add(m);var m2=box(0.12,0.12,0.12,0x6b3d1e);m2.position.set(0.12,-0.02,0.26);g.add(m2);});
// ---------- 1ª rodada: cantinhos ----------
var SPOT={teo:[-7.9,-3.0],duda:[-7.2,6.6],leo:[6.2,4.4],bia:[6.9,-8.0]};
var SPOTYAW={teo:0.4,duda:0.3,leo:-0.4,bia:PI};
var ZZ=[[6.9,-8.0],[5.3,-6.7],[6.6,-5.2],[5.2,-3.9],[6.0,-2.6]];
var ZL=[0];for(var zi=1;zi<ZZ.length;zi++)ZL.push(ZL[zi-1]+Math.hypot(ZZ[zi][0]-ZZ[zi-1][0],ZZ[zi][1]-ZZ[zi-1][1]));
function zz(u){var d=u*ZL[ZL.length-1];for(var i=1;i<ZZ.length;i++){if(d<=ZL[i]||i===ZZ.length-1){var w=clamp((d-ZL[i-1])/(ZL[i]-ZL[i-1]),0,1);return L2v(ZZ[i-1],ZZ[i],w);}}return ZZ[ZZ.length-1];}
var R1MOVE={bia:[K1[3],99]};
function r1Pos(n,t){if(n==='bia')return zz(clamp((t-K1[3]-0.15)/(RUNT-K1[3]-0.35),0,1));return SPOT[n];}
// ---------- 2ª rodada ----------
var ARC={bia:[-1.95,0.3],leo:[-0.65,0.75],duda:[0.65,0.75],teo:[1.95,0.3]};
var RING={leo:45,bia:135,teo:225,duda:315},RR=2.1;
var SQ={leo:[-1.0,-1.3],bia:[1.0,-1.3],teo:[-1.0,0.5],duda:[1.0,0.5]};
var FILE={leo:0,teo:1,bia:2,duda:3};
function zHead(t){return lerp(-0.8,2.6,clamp((t-K2[3]+0.2)/(OUTT-0.8-K2[3]+0.2),0,1));}
function fileP(k,t){var z=zHead(t)-1.25*(k+1);return [0.8*Math.sin(z*1.1),z];}
var F2=[function(n){return ARC[n];},
 function(n){var a=RING[n]*PI/180;return [RR*Math.cos(a),-0.4-RR*Math.sin(a)];},
 function(n){return SQ[n];},
 function(n,t){return fileP(FILE[n],t);}];
var D0=[0,1.6],D0YAW=0;
var DJ0=K2[2]+0.9,DJ1=DJ0+0.6;
var DF2=[function(){return [0,2.5];},function(){return [0,-0.4];},
 function(t){return L2v([2.0,2.4],[0.05,-0.3],ez(lin(t,DJ0,DJ1)));},
 function(t){var z=zHead(t);return [0.8*Math.sin(z*1.1),z];}];
var FEND={leo:[-2.0,0.3],bia:[-0.68,0.6],teo:[0.68,0.6],duda:[2.0,0.3]},DEND=[0,2.1];
// ---------- poses ----------
function setA(s,A,f){var o=s.A||{};var r={};['aLx','aRx','aLz','aRz','eL','eR','lL','lR','hx','hz'].forEach(function(k){var a=o[k]==null?0:o[k],b=A[k]==null?a:A[k];r[k]=lerp(a,b,f);});s.A=r;}
function moveYaw(n,t){var m=moving(function(x){return kidPos(n,x);},t);return m.v>0.2?m.yaw:null;}
function faceC(n,t,c){var p=kidPos(n,t);return Math.atan2(c[0]-p[0],c[1]-p[1]);}
var POSE=[
 function(s,t,f,n,rnd,t0){var moo=env(t,[t0+2.0,t0+2.9],0.15);setA(s,{aLx:-2.75,aRx:-2.75,aLz:0.3,aRz:-0.3,eL:-1.35,eR:-1.35,lL:0,lR:0,hx:lerp(0.18*Math.sin(PI*beat(t)),-0.45,moo)},f);
  s.y=0.05*bounce(t)+0.12*moo;s.roll=0.1*Math.sin(PI*beat(t)/2)*(1-moo);s.pitch=-0.12*moo;s.face=moo>0.5?'wow':'happy';s.pose='none';},
 function(s,t,f,n,rnd,t0){var fl=Math.abs(Math.sin(t*13)),pk=Math.max(0,Math.sin(PI*beat(t)*2));setA(s,{aLx:-0.35,aRx:-0.35,aLz:-(0.45+0.55*fl),aRz:(0.45+0.55*fl),eL:-2.5,eR:-2.5,lL:0.25*Math.sin(PI*beat(t)),lR:-0.25*Math.sin(PI*beat(t)),hx:0.25*pk},f);
  s.pitch=0.38*pk*f;s.y=0.04*fl;s.roll=0;s.face='focus';s.pose='none';if(rnd===2)s.yaw=faceC(n,t,[0,-0.4]);},
 function(s,t,f,n,rnd,t0){var oi=env(t,[t0+1.65,t0+2.35],0.12),w=Math.sin(t*8);setA(s,{aLx:-0.9,aRx:-2.0,aLz:-0.5,aRz:-0.42,eL:-1.0,eR:-1.95,lL:-1.0,lR:-1.0},f);
  s.y=lerp(s.y,-0.42+0.45*oi,f);s.pitch=0.25*f;s.roll=0.12*w*f;s.face=oi>0.4?'tongue':'happy';s.pose='none';if(rnd===1)s.yaw=lerp(s.yaw,0.6*Math.sin(t*2.5)-0.4,f);},
 function(s,t,f,n,rnd,t0){var b=beat(t),g=Math.sin(PI*b*2);setA(s,{aLx:-1.15,aRx:-1.15,aLz:0.32,aRz:-0.32,eL:-0.9,eR:-0.9,lL:0.85*g,lR:0.85*Math.sin(PI*b*2+1.6)},f);s.y=0.28*Math.abs(g)*f;s.pitch=0.12*f;s.roll=0;
  var y=moveYaw(n,t);if(y!=null)s.yaw=y;s.face=(Math.floor(b)%2)?'tongue':'happy';s.pose='none';}];
var DOGPOSE=[
 function(s,t,f,t0){var moo=env(t,[t0+2.0,t0+2.9],0.15);s.pose='sit';s.hx=lerp(0,-0.55,moo);s.y=0.08*moo;s.roll=0.06*Math.sin(t*4);},
 function(s,t,f){var pk=Math.max(0,Math.sin(PI*beat(t)*2));s.pose='stand';s.hx=0.2+0.55*pk;s.pitch=0.2*pk;s.y=0;s.roll=0;s.yaw=t*0.9;},
 function(s,t,f,t0){if(t<DJ0){s.pose='stand';s.yaw=-2.2;s.hx=-0.1;}else if(t<DJ1){var u=lin(t,DJ0,DJ1);s.pose='stand';s.legs=[-1.0,-1.0,0.9,0.9];s.y=1.3*Math.sin(PI*u);s.yaw=-2.2;s.pitch=-0.3+0.6*u;}
  else{s.pose='sit';s.y=-0.1;s.yaw=0;s.roll=0.12*Math.sin(t*10);s.hx=0;}},
 function(s,t,f){s.pose='drun';s.yaw=0;s.y=0;s.roll=0;}];
// ---------- objetos ----------
function r1w(i,n){return n===ORDER[i]?[ACT1[i][0]-0.1,ACT1[i][1]+0.1]:[-1,-1];}
function r2w(i){return [ACT2[i][0]-0.15,ACT2[i][1]+0.1];}
EXTRA=function(t){
 KN.forEach(function(n){[HO,BK,SN,CB].forEach(function(G,i){var a=r1w(i,n);showScale(G[n],t,sec(t,a)?a:r2w(i));});});
 showScale(DSTRAW,t,[-1,END+3]);DSTRAW.visible=!(t>DJ0&&t<OUTT);
 var mm=t>DJ1&&t<END+3;DMUD.visible=mm;DMUDH.visible=mm;
 FENCE.visible=t>RUNT+1.5&&t<TR2[1][1];
 CORN.visible=(t>ACT1[1][0]-0.5&&t<RUNT)||(t>TR2[1][0]&&t<TR2[2][0]+0.3);if(t<RUNT)CORN.position.set(-6.6,0,7.6);else CORN.position.set(0,0,-0.4);
 CHICKS.forEach(function(c,i){var on=t>ACT1[1][0]-0.5&&t<RUNT;c.visible=on;if(!on)return;var a=t*1.2+i*2.1,hp=Math.abs(Math.sin(t*8+i));c.position.set(-6.6+0.9*Math.cos(a),0.12*hp,7.6-0.9*Math.sin(a));c.rotation.y=a+PI;});
 MUD2.visible=t>TR2[2][0]-0.3&&t<TR2[3][0]+0.6;
 var sp1=ACT1[2][0]+1.7,sp2=DJ1;if(t>sp1-0.1&&t<sp1+0.8)splashAt(DROPS,t,sp1,6.2,4.4);else splashAt(DROPS,t,sp2,0,-0.3);};
// ---------- câmeras ----------
function P(n,t){return kidPos(n,t);}
var CAMS=[
 [0,CMD1[0][0],function(t){return OC(-4*Math.sin(t*0.9),7,lerp(5.0,4.2,lin(t,0,3.7)),[0,1.05,1.6]);}],
 [CMD1[0][0],ACT1[0][0],function(t){return OC(30,10,lerp(6.0,5.5,lin(t,CMD1[0][0],ACT1[0][0])),[0.3,1.0,1.6]);}],
 [ACT1[0][0],CMD1[1][0],function(t){return OC(38,10,lerp(6.4,5.8,lin(t,ACT1[0][0],CMD1[1][0])),[-7.8,1.2,-3.0]);}],
 [CMD1[1][0],ACT1[1][0],function(t){return OC(-32,24,lerp(5.8,5.2,lin(t,CMD1[1][0],ACT1[1][0])),[-0.2,0.95,1.6]);}],
 [ACT1[1][0],CMD1[2][0],function(t){return OC(28,18,lerp(6.6,6.0,lin(t,ACT1[1][0],CMD1[2][0])),[-7.0,1.0,7.0]);}],
 [CMD1[2][0],ACT1[2][0],function(t){return OC(6,4,lerp(5.4,4.8,lin(t,CMD1[2][0],ACT1[2][0])),[0,1.1,1.6]);}],
 [ACT1[2][0],CMD1[3][0],function(t){return OC(-32,16,lerp(6.4,5.8,lin(t,ACT1[2][0],CMD1[3][0])),[6.2,0.95,4.4]);}],
 [CMD1[3][0],ACT1[3][0],function(t){return OC(36,30,lerp(5.8,5.2,lin(t,CMD1[3][0],ACT1[3][0])),[0.2,0.9,1.6]);}],
 [ACT1[3][0],RUNT,function(t){var p=P('bia',t);return OC(62,14,7.0,[p[0],1.1,p[1]]);}],
 [RUNT,TR2[0][1],function(t){return OC(-12*lin(t,RUNT,TR2[0][1]),62,20.0,[0,0.3,0]);}],
 [TR2[0][1],TR2[1][0],function(t){return OC(6*lin(t,TR2[0][1],TR2[1][0]),9,lerp(11.0,10.0,lin(t,TR2[0][1],TR2[1][0])),[0,1.2,0.9]);}],
 [TR2[1][0],TR2[2][0],function(t){return OC(-20+40*lin(t,TR2[1][0],TR2[2][0]),58,11.6,[0,0.3,-0.4]);}],
 [TR2[2][0],TR2[3][0],function(t){return OC(-14+12*lin(t,TR2[2][0],TR2[3][0]),30,lerp(15.0,14.2,lin(t,TR2[2][0],TR2[3][0])),[0.5,0.9,0.2]);}],
 [TR2[3][0],GATH[0],function(t){return (function(){var mx=0,mz=0;KN.forEach(function(n){var p=kidPos(n,t);mx+=p[0];mz+=p[1];});var d=dogPos(t);mx=(mx+d[0])/5;mz=(mz+d[1])/5;return OC(30,20,13.0,[mx,1.0,mz]);})();}],
 [GATH[0],END+2,function(t){return OC(0,12,10.6,[0,2.15,0.6]);}]];
SH=CAMS;EV=[];
pmBuild();
