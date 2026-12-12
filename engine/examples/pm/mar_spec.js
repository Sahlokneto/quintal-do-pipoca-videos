// ===== Pipoca Mandou: FUNDO DO MAR (vídeo 83) — peixinho, polvinho, caranguejo, baleia =====
makeBubs([]);radio.visible=false;dog.root.scale.multiplyScalar(1.5);var T;
var P1=[3.18,7.98,13.06,17.88],K1=[5.56,10.36,15.02,19.98];
var P2=[24.81,29.58,34.40,39.20],K2=[27.19,31.70,36.36,41.30];
var RUNT=23.04,OUTT=43.76,FINT=45.06,END=47.9,B0=0.18;
var FU1=[20.86,21.48,22.06],FU2=[42.2,42.82,43.38];
var ORDER=['duda','leo','teo','bia'];
pmWin();
// ---------- cenário ----------
scene.children.forEach(function(c){if(c.position.x===8.5&&c.position.z===6.5)c.visible=false;});
function pond(x,z,rx,rz){var m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.05,36),mat(0x4fb3ff,{transparent:true,opacity:0.85}));m.position.set(x,0.11,z);m.scale.set(rx,1,rz);scene.add(m);return m;}
var POND1=pond(5.8,4.8,2.1,1.5),POND2=pond(0,-0.4,3.3,2.4);
function weed(x,z,h){var g=new THREE.Group();g.position.set(x,0,z);scene.add(g);for(var i=0;i<3;i++){var b=box(0.14,h*(0.7+0.15*i),0.14,0x2fb36a);b.position.set((i-1)*0.17,h*(0.7+0.15*i)/2,0.05*i);b.rotation.z=(i-1)*0.18;g.add(b);}return g;}
function star(x,z,c,r){var g=new THREE.Group();g.position.set(x,0.16,z);g.rotation.y=r||0;scene.add(g);for(var k=0;k<5;k++){var a=box(0.11,0.06,0.32,c);a.position.set(0.14*Math.sin(k*1.2566),0,0.14*Math.cos(k*1.2566));a.rotation.y=k*1.2566;g.add(a);}return g;}
weed(7.9,3.2,0.9);weed(4.0,3.4,0.7);weed(6.9,2.9,1.1);star(4.6,3.6,0xff8a3c,0.3);star(7.0,3.4,0xff5d8f,1.0);
var W2=[weed(-3.3,-1.6,0.9),weed(3.4,-1.2,1.0),weed(-2.9,1.4,0.7),star(2.9,1.3,0xff8a3c,0.5),star(-3.5,0.4,0xffd23f,1.2)];
// ---------- acessórios ----------
function octoHat(g){var d=new THREE.Mesh(new THREE.SphereGeometry(0.62,18,12,0,PI*2,0,PI/2),mat(0xa05be0));d.position.y=0.9;g.add(d);
 [-0.2,0.2].forEach(function(x){var e=box(0.16,0.16,0.05,0xffffff);e.position.set(x,1.15,0.55);g.add(e);var p=box(0.07,0.08,0.03,0x222222);p.position.set(x,1.14,0.58);g.add(p);});
 for(var k=0;k<6;k++){var a=k*PI/3+PI/6,tt=box(0.13,0.5,0.13,0xa05be0);tt.position.set(0.6*Math.sin(a),0.72,0.6*Math.cos(a));tt.rotation.set(0.35*Math.cos(a),0,-0.35*Math.sin(a));g.add(tt);}}
function claw(sd){var g=new THREE.Group();g.position.set(0,-0.78,0.05);g.userData.k=1.6;var lo=box(0.2,0.14,0.5,0xe0484f);lo.position.set(0,-0.08,0.2);g.add(lo);
 var up=new THREE.Group();up.position.set(0,0.04,0);var ub=box(0.22,0.16,0.55,0xff5a4f);ub.position.set(0,0.06,0.24);up.add(ub);g.add(up);g.userData.up=up;g.visible=false;return g;}
var OCTO={},CLAW={};
KN.forEach(function(n){OCTO[n]=headProp(n,octoHat);var cL=claw(-1),cR=claw(1);KIDS[n].aL.e.add(cL);KIDS[n].aR.e.add(cR);CLAW[n]=[cL,cR];});
var DMASK=dogHeadProp(function(g){var f=box(0.4,0.17,0.05,0x2a7de1);f.position.set(0,0.07,0.225);g.add(f);
 [-0.1,0.1].forEach(function(x){var gl=box(0.14,0.11,0.02,0xbfeaff);gl.position.set(x,0.07,0.255);g.add(gl);});
 var st=box(0.44,0.06,0.4,0x2a7de1);st.position.set(0,0.07,0.02);g.add(st);
 var sn=box(0.06,0.4,0.06,0xffd23f);sn.position.set(0.24,0.2,0.12);g.add(sn);var tp=box(0.08,0.08,0.08,0xff8a1c);tp.position.set(0.24,0.42,0.12);g.add(tp);});
DMASK.visible=true;
// siri de verdade (2ª rodada)
var CRAB=(function(){var g=new THREE.Group();scene.add(g);var b=box(0.42,0.18,0.3,0xe0484f);b.position.y=0.2;g.add(b);
 [-0.09,0.09].forEach(function(x){var e=box(0.05,0.12,0.05,0x222222);e.position.set(x,0.36,0.1);g.add(e);});
 [-1,1].forEach(function(sd){var c=box(0.14,0.1,0.16,0xff5a4f);c.position.set(sd*0.28,0.24,0.2);g.add(c);for(var k=0;k<3;k++){var l=box(0.2,0.04,0.04,0xc23a3a);l.position.set(sd*0.26,0.1,-0.1+k*0.1);l.rotation.z=sd*0.5;g.add(l);}});
 g.visible=false;return g;})();
var BUB=makeParts(14,0xcff2ff,0.11),SPOUT={};KN.forEach(function(n){SPOUT[n]=makeParts(22,0x8fd3ff,0.17);});
// ---------- 1ª rodada ----------
var SPOT={duda:[5.8,4.9],leo:[6.6,-5.6],teo:[-6.4,6.4],bia:[-8.0,-2.8]};
var SPOTYAW={duda:-0.35,leo:-0.44,teo:0.26,bia:1.1};
var R1MOVE={duda:[K1[0]-0.3,RUNT],teo:[K1[2]-0.3,RUNT]};
function r1Pos(n,t){
 if(n==='duda'){var u=Math.max(0,t-K1[0]);return [5.8+0.8*Math.sin(1.1*u),4.9+0.25*Math.sin(2.2*u)];}
 if(n==='teo'){var v=Math.max(0,t-K1[2]);return [-6.4+1.0*Math.sin(PI*v/(4*BEAT)),6.4];}
 return SPOT[n];}
// ---------- 2ª rodada ----------
var SCH={leo:[0,-1.25],bia:[-1.35,0],teo:[1.35,0],duda:[0,1.25]};
function schC(t){var u=Math.max(0,t-TR2[0][1]);return [1.3*Math.sin(0.95*u),-0.5+0.35*Math.sin(1.9*u)];}
var RING={leo:0,bia:90,teo:180,duda:270},RR=1.0;
function ringA(n,t){return RING[n]*PI/180+0.45*Math.max(0,t-TR2[1][1]);}
var ROWX={leo:-1.95,bia:-0.65,teo:0.65,duda:1.95};
function rowDx(t){return 0.65*Math.sin(2*PI*Math.max(0,t-TR2[2][1])/(8*BEAT));}
var GRID={leo:[-1.1,-1.0],bia:[1.1,-1.0],teo:[-1.1,0.9],duda:[1.1,0.9]};
var F2=[function(n,t){var c=schC(t);return [c[0]+SCH[n][0],c[1]+SCH[n][1]];},
 function(n,t){var a=ringA(n,t);return [RR*Math.sin(a),-0.4+RR*Math.cos(a)];},
 function(n,t){return [ROWX[n]+rowDx(t),0.1];},
 function(n){return GRID[n];}];
var D0=[0,1.6],D0YAW=0;
function dogRing(t){var a=-1.2*Math.max(0,t-TR2[1][1])+PI;return [2.9*Math.sin(a),-0.4+2.9*Math.cos(a)];}
var DF2=[function(){return [0,3.0];},dogRing,function(){return [0,2.4];},function(){return [0,-0.05];}];
var FEND={leo:[-2.0,0.3],bia:[-0.68,0.6],teo:[0.68,0.6],duda:[2.0,0.3]},DEND=[0,2.1];
// ---------- poses ----------
function setA(s,A,f){var o=s.A||{};var r={};['aLx','aRx','aLz','aRz','eL','eR','lL','lR','hx','hz'].forEach(function(k){var a=o[k]==null?0:o[k],b=A[k]==null?a:A[k];r[k]=lerp(a,b,f);});s.A=r;}
function moveYaw(n,t){var m=moving(function(x){return kidPos(n,x);},t);return m.v>0.25?m.yaw:null;}
function fuJump(t,arr){var y=0;arr.forEach(function(fu){var u=lin(t,fu-0.12,fu+0.38);if(u>0&&u<1)y=Math.max(y,Math.sin(PI*u));});return y;}
var POSE=[
 function(s,t,f,n,rnd,t0){var w=Math.sin(t*7);setA(s,{aLx:-1.55,aRx:-1.55,aLz:0.42,aRz:-0.42,eL:-0.05,eR:-0.05,lL:0.3*w,lR:-0.3*w,hx:0},f);
  s.pitch=lerp(s.pitch,0.2,f);s.roll=0.1*w*f;var y=moveYaw(n,t);if(y!=null)s.yaw=y+0.22*w;s.face=(Math.floor(beat(t))%2)?'wow':'happy';s.pose='none';s.y=0.05*Math.abs(w);},
 function(s,t,f,n,rnd,t0){var a=Math.sin(t*5),b=Math.sin(t*6+1);setA(s,{aLx:-0.6+0.45*a,aRx:-0.6-0.45*a,aLz:-1.1+0.35*b,aRz:1.1-0.35*Math.sin(t*6+2.2),eL:-0.7+0.6*Math.sin(t*6+0.8),eR:-0.7+0.6*Math.sin(t*6+2.6),lL:0,lR:0},f);
  s.roll=0.12*Math.sin(t*3)*f;s.y=0.06*Math.abs(Math.sin(t*6));s.face=(Math.floor(beat(t)/2)%2)?'tongue':'happy';s.pose='none';
  if(rnd===2){var p=kidPos(n,t);s.yaw=Math.atan2(p[0],p[1]+0.4);}},
 function(s,t,f,n,rnd,t0){var sh=Math.sin(t*12);setA(s,{aLx:-2.3,aRx:-2.3,aLz:-0.55,aRz:0.55,eL:-0.6,eR:-0.6,lL:0.35*sh,lR:-0.35*sh},f);
  s.y=0.04*Math.abs(sh);s.roll=0.06*sh*f;s.face=(Math.floor(beat(t))%2)?'focus':'happy';s.pose='none';if(rnd===2)s.yaw=0;},
 function(s,t,f,n,rnd,t0){var arr=rnd===1?FU1:FU2,j=fuJump(t,arr),cr=arr.some(function(fu){return t>fu-0.45&&t<fu-0.1;})?1:0;
  setA(s,{aLx:-2.95,aRx:-2.95,aLz:0.32,aRz:-0.32,eL:-0.15,eR:-0.15,lL:-0.5*cr,lR:-0.5*cr},f);
  s.y=lerp(s.y,0.75*j-0.12*cr,f);s.pitch=0;s.roll=0;s.face=j>0.2?'wow':'happy';s.pose='none';if(rnd===2)s.yaw=0;}];
var DPINCH=K2[2]+1.55;
var DOGPOSE=[
 function(s,t,f){var c=schC(t);s.pose='sit';s.yaw=Math.atan2(c[0],c[1]-2.7)+PI;s.yaw=Math.atan2(c[0],c[1]-3.0);s.hx=0.1;s.roll=0;s.y=0;},
 function(s,t,f){var m=moving(dogPos,t);s.pose='drun';s.yaw=m.yaw;s.roll=0;s.y=0;},
 function(s,t,f){if(t<DPINCH){s.pose='sit';s.hx=0.15;s.roll=0;s.y=0;s.yaw=-0.6;}else{var u=lin(t,DPINCH,DPINCH+0.6);s.pose='hind';s.lift=1;s.y=1.1*Math.sin(PI*u);s.hx=-0.3;s.roll=0;s.yaw=-0.6+2.0*u;s.tailA=1.4;s.tailF=40;}},
 function(s,t,f){var wet=t>FU2[0]+0.6;s.pose=wet?'stand':'sit';s.y=0;s.hx=wet?0:-0.4;s.roll=wet?0.25*Math.sin(t*42):0;s.yaw=0;}];
// ---------- objetos ----------
function r1w(i,n){return n===ORDER[i]?[ACT1[i][0]-0.1,ACT1[i][1]+0.1]:[-1,-1];}
function r2w(i){return [ACT2[i][0]-0.15,ACT2[i][1]+0.1];}
function headW(n){return KIDS[n].head.getWorldPosition(V(0,0,0));}
function bubblesAt(parts,t,on,c){parts.forEach(function(m,i){m.visible=on;if(!on)return;var ph=(t*0.7+rnd(i*3.3))%1;m.position.set(c.x+0.5*Math.sin(i*2.1)+0.12*Math.sin(t*3+i),c.y+0.2+1.8*ph,c.z+0.4*Math.cos(i*1.7));m.scale.setScalar(Math.max(0.001,1-ph*0.6));});}
function spoutAt(parts,t,arr,on,h){parts.forEach(function(m,i){var best=null;arr.forEach(function(fu){var ct=t-fu+0.1;if(ct>=0&&ct<1.1)best=ct;});
 if(!on||best===null){m.visible=false;return;}var ct=best-0.04*(i%5);if(ct<0){m.visible=false;return;}m.visible=true;var a=i*2.399,sp=0.35+0.55*rnd(i*1.3),vy=3.4+0.8*rnd(i*2.7);
 m.position.set(h.x+Math.cos(a)*sp*ct,h.y+0.55+vy*ct-4.6*ct*ct,h.z+Math.sin(a)*sp*ct);m.scale.setScalar(Math.max(0.001,1-ct/1.2));});}
EXTRA=function(t){
 POND1.visible=t<RUNT+1;POND2.visible=t>RUNT+0.5&&t<TR2[1][0]+0.4;W2.forEach(function(g){g.visible=t>RUNT;});
 KN.forEach(function(n){var a=r1w(1,n);showScale(OCTO[n],t,sec(t,a)?a:r2w(1));
  var c=r1w(2,n),cw=sec(t,c)?c:r2w(2),cv=sec(t,cw);CLAW[n].forEach(function(g,k){g.visible=cv;if(cv){g.scale.setScalar(1.6*popScale(t,cw,0.3));g.userData.up.rotation.x=-0.45*Math.max(0,Math.sin(t*9+k));}});
  var hp=headW(n);var r1=(n===ORDER[3]&&t<RUNT);spoutAt(SPOUT[n],t,r1?FU1:FU2,r1||(t>RUNT&&t<ACT2[3][1]+0.6),hp);});
 var b1=sec(t,[ACT1[0][0],ACT1[0][1]]),b2=sec(t,[ACT2[0][0],ACT2[0][1]]);
 if(b1)bubblesAt(BUB,t,true,headW('duda'));else if(b2){var c=schC(t);bubblesAt(BUB,t,true,V(c[0],1.6,c[1]));}else bubblesAt(BUB,t,false);
 // siri belisca o rabo do Pipoca
 var cw2=[ACT2[2][0]-0.1,ACT2[2][1]+0.1];CRAB.visible=sec(t,cw2);if(CRAB.visible){var p;if(t<DPINCH)p=L2v([-2.2,1.6],[-0.15,1.75],ez(lin(t,cw2[0],DPINCH)));else p=L2v([-0.15,1.75],[-2.8,1.3],ez(lin(t,DPINCH+0.2,cw2[1])));
  CRAB.position.set(p[0],0.02*Math.abs(Math.sin(t*20)),p[1]);CRAB.rotation.y=PI/2;CRAB.scale.setScalar(popScale(t,cw2,0.3)*1.3);}};
// ---------- câmeras ----------
var CAMS=[
 [0,CMD1[0][0],function(t){return OC(3*Math.sin(t),8,lerp(4.6,4.0,lin(t,0,3.2)),[0,1.05,1.6]);}],
 [CMD1[0][0],ACT1[0][0],function(t){return OC(-30,12,lerp(5.8,5.3,lin(t,CMD1[0][0],ACT1[0][0])),[-0.2,1.0,1.6]);}],
 [ACT1[0][0],CMD1[1][0],function(t){var p=kidPos('duda',t);return OC(-40,18,lerp(7.8,7.2,lin(t,ACT1[0][0],CMD1[1][0])),[p[0],1.0,p[1]]);}],
 [CMD1[1][0],ACT1[1][0],function(t){return OC(35,10,lerp(6.0,5.5,lin(t,CMD1[1][0],ACT1[1][0])),[0.3,1.0,1.6]);}],
 [ACT1[1][0],CMD1[2][0],function(t){return OC(-25,10,lerp(6.4,5.8,lin(t,ACT1[1][0],CMD1[2][0])),[6.6,1.3,-5.6]);}],
 [CMD1[2][0],ACT1[2][0],function(t){return OC(-8,26,lerp(5.6,5.0,lin(t,CMD1[2][0],ACT1[2][0])),[0,0.95,1.6]);}],
 [ACT1[2][0],CMD1[3][0],function(t){var p=kidPos('teo',t);return OC(15,14,lerp(8.0,7.4,lin(t,ACT1[2][0],CMD1[3][0])),[p[0],1.3,6.4]);}],
 [CMD1[3][0],ACT1[3][0],function(t){return OC(26,4,lerp(5.6,5.0,lin(t,CMD1[3][0],ACT1[3][0])),[0.2,1.05,1.6]);}],
 [ACT1[3][0],RUNT,function(t){return OC(64,10,lerp(7.6,7.0,lin(t,ACT1[3][0],RUNT)),[-8.0,2.1,-2.8]);}],
 [RUNT,TR2[0][1],function(t){return OC(8*lin(t,RUNT,TR2[0][1]),62,22.0,[0,0.3,0]);}],
 [TR2[0][1],TR2[1][0],function(t){return OC(-20+30*lin(t,TR2[0][1],TR2[1][0]),40,14.0,[0,0.6,0.3]);}],
 [TR2[1][0],TR2[2][0],function(t){return OC(20+40*lin(t,TR2[1][0],TR2[2][0]),58,14.0,[0,0.4,-0.4]);}],
 [TR2[2][0],TR2[3][0],function(t){return OC(-10+8*lin(t,TR2[2][0],TR2[3][0]),16,lerp(12.6,11.8,lin(t,TR2[2][0],TR2[3][0])),[0,1.1,0.9]);}],
 [TR2[3][0],GATH[0],function(t){return OC(25-10*lin(t,TR2[3][0],GATH[0]),14,12.4,[0,1.8,0]);}],
 [GATH[0],END+2,function(t){return OC(0,12,10.6,[0,2.15,0.6]);}]];
SH=CAMS;EV=[];
pmBuild();
