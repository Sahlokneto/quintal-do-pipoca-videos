// ===== Pipoca Mandou: TRANSPORTES (vídeo 84) — trenzinho, aviãozinho, barquinho, carrinho =====
makeBubs([]);radio.visible=false;dog.root.scale.multiplyScalar(1.5);var T;BEAT=0.597;
var P1=[3.13,7.91,12.73,17.51],K1=[4.61,9.35,14.37,19.19];
var P2=[22.95,27.11,31.91,36.73],K2=[23.81,28.55,33.57,38.39];
var RUNT=21.51,OUTT=41.99,FINT=43.17,END=45.5,B0=0.13;
var ORDER=['teo','bia','leo','duda'];
pmWin();
scene.children.forEach(function(c){if(c.position.x===8.5&&c.position.z===6.5)c.visible=false;});
// ---------- cenário ----------
function pond(x,z,rx,rz){var m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.05,36),mat(0x4fb3ff,{transparent:true,opacity:0.85}));m.position.set(x,0.11,z);m.scale.set(rx,1,rz);scene.add(m);return m;}
var POND1=pond(5.8,4.8,1.8,1.4),POND2=pond(0.3,0,4.2,1.9);
function cone(x,z){var c=new THREE.Mesh(new THREE.ConeGeometry(0.22,0.6,12),mat(0xff8a1c));c.position.set(x,0.3,z);scene.add(c);var b=box(0.5,0.06,0.5,0xff8a1c);b.position.set(x,0.03,z);scene.add(b);return [c,b];}
[[-8.3,4.6],[-4.7,4.6],[-8.3,6.6],[-4.7,6.6]].forEach(function(p){cone(p[0],p[1]);});
// trilho em volta do oval do Teo
var RAIL=new THREE.Group();scene.add(RAIL);for(var i=0;i<36;i++){var a=i*PI*2/36,sl=box(0.5,0.05,0.12,0x8b5a2b);sl.position.set(-5.5+1.75*Math.cos(a),0.1,-5.5+1.15*Math.sin(a));sl.rotation.y=-a;RAIL.add(sl);}
// ---------- acessórios ----------
function capC(g){var c=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.52,0.32,16),mat(0x2a55c9));c.position.y=1.06;g.add(c);var v=box(0.75,0.06,0.38,0x222222);v.position.set(0,0.92,0.55);g.add(v);
 var st=box(0.62,0.08,0.62,0xffffff);st.position.y=1.24;g.add(st);}
function goggles(g){var b=box(1.0,0.16,0.96,0x8b5a2b);b.position.y=0.62;g.add(b);[-0.2,0.2].forEach(function(x){var l=box(0.28,0.24,0.08,0x8b5a2b);l.position.set(x,0.62,0.5);g.add(l);var gl=box(0.2,0.16,0.04,0xa9e4ff);gl.position.set(x,0.62,0.55);g.add(gl);});
 var hat=box(1.02,0.3,0.98,0x7a4a26);hat.position.y=0.92;g.add(hat);}
function oar(){var g=new THREE.Group();g.position.set(0,-0.72,0);var s=box(0.1,1.5,0.1,0xc98a4f);s.position.y=-0.45;g.add(s);var bl=box(0.1,0.55,0.32,0xe0484f);bl.position.y=-1.15;g.add(bl);g.visible=false;return g;}
function wheel(){var g=new THREE.Group();g.position.set(0,2.05,0.85);var tor=new THREE.Mesh(new THREE.TorusGeometry(0.38,0.07,8,20),mat(0x333333));g.add(tor);
 var hub=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.08,12),mat(0xe0484f));hub.rotation.x=PI/2;g.add(hub);[0,1,2].forEach(function(k){var sp=box(0.05,0.38,0.05,0x555555);sp.rotation.z=k*2.094;sp.position.set(-0.19*Math.sin(k*2.094),0.19*Math.cos(k*2.094),0);g.add(sp);});g.visible=false;return g;}
var CAP={},GOG={},OAR={},WHL={};
KN.forEach(function(n){CAP[n]=headProp(n,capC);GOG[n]=headProp(n,goggles);var oL=oar(),oR=oar();KIDS[n].aL.e.add(oL);KIDS[n].aR.e.add(oR);OAR[n]=[oL,oR];WHL[n]=wheel();KIDS[n].inner.add(WHL[n]);});
var DCAP=dogHeadProp(function(g){var c=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.22,0.14,14),mat(0xe0484f));c.position.y=0.26;g.add(c);var v=box(0.3,0.03,0.16,0xe0484f);v.position.set(0,0.2,0.24);g.add(v);});DCAP.visible=true;
function boatG(len){var g=new THREE.Group();scene.add(g);var b=box(1.3,0.2,len,0xc98a4f);b.position.y=0.18;g.add(b);
 [-1,1].forEach(function(sd){var w=box(0.12,0.5,len,0xb5763d);w.position.set(sd*0.65,0.4,0);g.add(w);var e=box(1.4,0.5,0.12,0xb5763d);e.position.set(0,0.4,sd*len/2);g.add(e);});
 var st=box(1.42,0.08,0.3,0xffffff);st.position.set(0,0.62,len/2-0.3);g.add(st);g.visible=false;return g;}
var BOAT1=boatG(2.0),BOAT2=boatG(6.0);
var TOYCAR=(function(){var g=new THREE.Group();scene.add(g);var b=box(1.0,0.4,1.5,0xe0484f);b.position.y=0.42;g.add(b);var h=box(0.9,0.12,0.5,0xffd23f);h.position.set(0,0.66,0.45);g.add(h);
 [[-0.55,0.5],[0.55,0.5],[-0.55,-0.5],[0.55,-0.5]].forEach(function(p){var w=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.14,14),mat(0x222222));w.rotation.z=PI/2;w.position.set(p[0],0.22,p[1]);g.add(w);});
 [-0.3,0.3].forEach(function(x){var l=box(0.16,0.12,0.04,0xfff3a0);l.position.set(x,0.48,0.76);g.add(l);});g.visible=false;return g;})();
var SMOKE=makeParts(14,0xdddddd,0.24);
// ---------- 1ª rodada ----------
var SPOT={teo:[-3.75,-5.5],bia:[7.4,-5.0],leo:[5.8,4.8],duda:[-6.5,5.6]};
var SPOTYAW={teo:0,bia:0,leo:-0.6,duda:0.2};
var R1MOVE={teo:[K1[0]-0.3,RUNT],bia:[K1[1]-0.3,RUNT],duda:[K1[3]-0.3,RUNT]};
function r1Pos(n,t){
 if(n==='teo'){var a=1.5*Math.max(0,t-K1[0]);return [-5.5+1.75*Math.cos(a),-5.5+1.15*Math.sin(-a)];}
 if(n==='bia'){var b=1.7*Math.max(0,t-K1[1]);return [6.0+1.4*Math.cos(b),-5.0+1.4*Math.sin(b)];}
 if(n==='duda'){var u=Math.max(0,t-K1[3]);return [-6.5+1.5*Math.sin(1.2*u),5.6+0.45*Math.sin(2.4*u)];}
 return SPOT[n];}
// ---------- 2ª rodada ----------
var TRI={teo:1,leo:2,bia:3,duda:4};
function trA(k,t){return 1.0*Math.max(0,t-TR2[0][1])-0.52*k+PI*0.5;}
function ovP(a){return [2.6*Math.cos(a),-0.4+1.8*Math.sin(a)];}
var RING={leo:0,bia:90,teo:180,duda:270};
function plA(n,t){return RING[n]*PI/180+0.9*Math.max(0,t-TR2[1][1]);}
var CANOE={duda:-1.8,bia:-0.6,teo:0.6,leo:1.8};
var GRID={leo:[-1.35,-1.1],bia:[1.35,-1.1],teo:[-1.35,0.8],duda:[1.35,0.8]};
function carDx(t){return 0.7*Math.sin(2*PI*Math.max(0,t-TR2[3][1])/(8*BEAT));}
function carZ(t){return lerp(-1.2,0.0,clamp((t-TR2[3][1])/(ACT2[3][1]-TR2[3][1]),0,1));}
var F2=[function(n,t){return ovP(trA(TRI[n],t));},
 function(n,t){var a=plA(n,t);return [2.2*Math.sin(a),-0.4+2.2*Math.cos(a)];},
 function(n){return [CANOE[n],0];},
 function(n,t){return [GRID[n][0]+carDx(t),GRID[n][1]+carZ(t)];}];
var D0=[0,1.6],D0YAW=0;
var DF2=[function(t){return ovP(trA(0,t));},function(){return [0,-0.4];},function(){return [2.95,0];},function(t){return [carDx(t-0.3),carZ(t)+3.0];}];
var FEND={leo:[-2.0,0.3],bia:[-0.68,0.6],teo:[0.68,0.6],duda:[2.0,0.3]},DEND=[0,2.1];
// ---------- poses ----------
function setA(s,A,f){var o=s.A||{};var r={};['aLx','aRx','aLz','aRz','eL','eR','lL','lR','hx','hz'].forEach(function(k){var a=o[k]==null?0:o[k],b=A[k]==null?a:A[k];r[k]=lerp(a,b,f);});s.A=r;}
function moveYaw(n,t){var m=moving(function(x){return kidPos(n,x);},t);return m.v>0.25?m.yaw:null;}
var POSE=[
 function(s,t,f,n,rnd,t0){var ph=t*9,w=Math.sin(t*11);setA(s,{aLx:-0.7+0.6*Math.sin(ph),aRx:-0.7-0.6*Math.sin(ph),aLz:0.15,aRz:-0.15,eL:-1.6,eR:-1.6,lL:0.5*w,lR:-0.5*w},f);
  s.y=0.05*Math.abs(w);s.pitch=0.1*f;s.roll=0;var y=moveYaw(n,t);if(y!=null)s.yaw=y;s.face=(Math.floor(beat(t))%2)?'wow':'happy';s.pose='none';},
 function(s,t,f,n,rnd,t0){var w=Math.sin(t*14);setA(s,{aLx:0,aRx:0,aLz:-1.5,aRz:1.5,eL:0,eR:0,lL:0.8*w,lR:-0.8*w},f);
  s.y=0.1*Math.abs(w);s.pitch=0.15*f;s.roll=lerp(0,0.32,f);var y=moveYaw(n,t);if(y!=null)s.yaw=y;s.face='happy';s.pose='none';},
 function(s,t,f,n,rnd,t0){var r=Math.sin(PI*beat(t));setA(s,{aLx:-1.1+0.55*r,aRx:-1.1+0.55*r,aLz:-0.25,aRz:0.25,eL:-0.5-0.4*r,eR:-0.5-0.4*r,lL:-1.57,lR:-1.57},1);
  s.pose='sitg';s.y=0.3;s.pitch=0.12*r;s.roll=0.04*Math.sin(t*2);s.face=(Math.floor(beat(t))%2)?'focus':'happy';if(rnd===2)s.yaw=PI/2;},
 function(s,t,f,n,rnd,t0){var w=Math.sin(t*13),st=0.5*Math.sin(t*2.5);setA(s,{aLx:-1.35+0.2*st,aRx:-1.35-0.2*st,aLz:0.4,aRz:-0.4,eL:-0.45,eR:-0.45,lL:0.7*w,lR:-0.7*w},f);
  s.y=0.08*Math.abs(w);s.pitch=0.1*f;s.roll=0.08*st;var y=moveYaw(n,t);if(y!=null)s.yaw=y;s.face=(Math.floor(beat(t))%2)?'tongue':'happy';s.pose='none';}];
var CAPPOP=K2[3]+1.7;
var DOGPOSE=[
 function(s,t,f){var m=moving(dogPos,t);s.pose='drun';s.yaw=m.yaw;s.roll=0;s.y=0;},
 function(s,t,f){s.pose='sit';s.yaw=-1.6*Math.max(0,t-TR2[1][1]);s.hx=-0.35;s.roll=0.12*Math.sin(t*5);s.y=0;},
 function(s,t,f){s.pose='sit';s.yaw=PI/2;s.y=0.25+0.03*Math.sin(t*2);s.hx=-0.15;s.roll=0.04*Math.sin(t*2);},
 function(s,t,f){var m=moving(dogPos,t);s.pose=(t>CAPPOP-0.3&&t<CAPPOP+0.4)?'paw':'sit';s.pw=1;s.yaw=m.v>0.2?m.yaw:0;s.y=0.42;s.roll=0;s.hx=0;}];
// ---------- objetos ----------
function r1w(i,n){return n===ORDER[i]?[ACT1[i][0]-0.1,ACT1[i][1]+0.1]:[-1,-1];}
function r2w(i){return [ACT2[i][0]-0.15,ACT2[i][1]+0.1];}
function smokeAt(t,on,h){SMOKE.forEach(function(m,i){m.visible=on;if(!on)return;var ph=(t*0.9+i/SMOKE.length)%1;m.position.set(h.x+0.25*Math.sin(i*1.7)+0.3*ph,h.y+0.5+1.6*ph,h.z+0.2*Math.cos(i*2.3));m.scale.setScalar(0.5+1.3*ph);m.rotation.set(i,ph*3,0);});}
EXTRA=function(t){
 POND1.visible=t<RUNT+1;RAIL.visible=t<RUNT+1;POND2.visible=t>TR2[2][0]-0.3&&t<TR2[3][0]+0.3;
 KN.forEach(function(n){var a=r1w(0,n);showScale(CAP[n],t,sec(t,a)?a:r2w(0));var b=r1w(1,n);showScale(GOG[n],t,sec(t,b)?b:r2w(1));
  var c=r1w(2,n),cw=sec(t,c)?c:r2w(2),cv=sec(t,cw);OAR[n].forEach(function(g){g.visible=cv;if(cv)g.scale.setScalar(popScale(t,cw,0.3));});
  var d=r1w(3,n),dw=sec(t,d)?d:r2w(3);showScale(WHL[n],t,dw);if(WHL[n].visible)WHL[n].rotation.z=0.6*Math.sin(t*2.5);});
 // barquinhos
 var bw1=[ACT1[2][0]-0.2,ACT1[2][1]+0.2];BOAT1.visible=sec(t,bw1);if(BOAT1.visible){BOAT1.position.set(SPOT.leo[0],0.02*Math.sin(t*2),SPOT.leo[1]);BOAT1.rotation.set(0,SPOTYAW.leo,0.04*Math.sin(t*2));}
 var bw2=[ACT2[2][0]-0.25,ACT2[2][1]+0.1];BOAT2.visible=sec(t,bw2);if(BOAT2.visible){BOAT2.position.set(0.55,0.02*Math.sin(t*2),0);BOAT2.rotation.set(0,PI/2,0.04*Math.sin(t*2));BOAT2.scale.setScalar(popScale(t,bw2,0.25));}
 // fumacinha: Teo na 1ª rodada, Pipoca-locomotiva na 2ª
 if(sec(t,ACT1[0]))smokeAt(t,true,KIDS.teo.head.getWorldPosition(V(0,0,0)).add(V(0,0.4,0)));else if(sec(t,ACT2[0]))smokeAt(t,true,dog.head.getWorldPosition(V(0,0,0)));else smokeAt(t,false);
 // carrinho do Pipoca
 var cw3=[ACT2[3][0]-0.2,OUTT-0.75];TOYCAR.visible=sec(t,cw3);if(TOYCAR.visible){var dp=dogPos(t),m=moving(dogPos,t);TOYCAR.position.set(dp[0],0,dp[1]-0.05);TOYCAR.rotation.y=m.v>0.2?m.yaw:0;TOYCAR.scale.setScalar(popScale(t,cw3,0.3));}
 var cp=lin(t,CAPPOP,CAPPOP+0.8);DCAP.position.set(0,cp>0&&cp<1?1.0*Math.sin(PI*cp):0,0);DCAP.rotation.y=cp>0&&cp<1?cp*PI*4:0;};
// ---------- câmeras ----------
var CAMS=[
 [0,CMD1[0][0],function(t){return OC(-3*Math.sin(t),8,lerp(4.6,4.0,lin(t,0,3.1)),[0,1.05,1.6]);}],
 [CMD1[0][0],ACT1[0][0],function(t){return OC(28,14,lerp(5.8,5.3,lin(t,CMD1[0][0],ACT1[0][0])),[0.2,1.0,1.6]);}],
 [ACT1[0][0],CMD1[1][0],function(t){return OC(30,24,lerp(9.6,9.0,lin(t,ACT1[0][0],CMD1[1][0])),[-5.5,1.0,-5.5]);}],
 [CMD1[1][0],ACT1[1][0],function(t){return OC(-34,8,lerp(6.0,5.5,lin(t,CMD1[1][0],ACT1[1][0])),[-0.3,1.0,1.6]);}],
 [ACT1[1][0],CMD1[2][0],function(t){var p=kidPos('bia',t);return OC(-30,20,lerp(8.6,8.0,lin(t,ACT1[1][0],CMD1[2][0])),[lerp(6.0,p[0],0.7),1.1,lerp(-5.0,p[1],0.7)]);}],
 [CMD1[2][0],ACT1[2][0],function(t){return OC(6,28,lerp(5.6,5.0,lin(t,CMD1[2][0],ACT1[2][0])),[0,0.95,1.6]);}],
 [ACT1[2][0],CMD1[3][0],function(t){return OC(-38,24,lerp(7.0,6.4,lin(t,ACT1[2][0],CMD1[3][0])),[5.8,0.7,4.8]);}],
 [CMD1[3][0],ACT1[3][0],function(t){return OC(-22,5,lerp(5.6,5.0,lin(t,CMD1[3][0],ACT1[3][0])),[0.2,1.05,1.6]);}],
 [ACT1[3][0],RUNT,function(t){var p=kidPos('duda',t);return OC(12,16,8.6,[p[0],1.1,5.6]);}],
 [RUNT,TR2[0][1],function(t){return OC(-8*lin(t,RUNT,TR2[0][1]),62,22.0,[0,0.3,0]);}],
 [TR2[0][1],TR2[1][0],function(t){return OC(-15+25*lin(t,TR2[0][1],TR2[1][0]),40,15.0,[0,0.5,-0.3]);}],
 [TR2[1][0],TR2[2][0],function(t){return OC(10+30*lin(t,TR2[1][0],TR2[2][0]),34,16.0,[0,1.0,-0.4]);}],
 [TR2[2][0],TR2[3][0],function(t){return OC(62,16,lerp(13.0,12.2,lin(t,TR2[2][0],TR2[3][0])),[0.5,0.9,0]);}],
 [TR2[3][0],GATH[0],function(t){return OC(22-10*lin(t,TR2[3][0],GATH[0]),34,14.6,[carDx(t)+0.3,0.9,0.4]);}],
 [GATH[0],END+2,function(t){return OC(0,12,10.6,[0,2.15,0.6]);}]];
SH=CAMS;EV=[];
pmBuild();
