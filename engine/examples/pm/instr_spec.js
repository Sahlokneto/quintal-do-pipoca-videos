// ===== Pipoca Mandou: INSTRUMENTOS (vídeo 85) — tambor, violão, flauta, piano =====
makeBubs([]);radio.visible=false;dog.root.scale.multiplyScalar(1.5);var T;BEAT=0.583;
var P1=[4.12,8.78,13.44,18.10],K1=[6.32,10.74,15.90,19.90];
var P2=[22.78,27.39,32.02,36.68],K2=[24.96,29.35,34.48,38.90];
var RUNT=21.66,OUTT=41.30,FINT=43.84,END=48.9,B0=0.04;
var ORDER=['leo','duda','bia','teo'];
pmWin();
scene.children.forEach(function(c){if(c.position.x===8.5&&c.position.z===6.5)c.visible=false;});
// ---------- acessórios ----------
function drum(){var g=new THREE.Group();g.position.set(0,1.45,0.78);var c=new THREE.Mesh(new THREE.CylinderGeometry(0.5,0.5,0.55,18),mat(0xe0484f));g.add(c);
 [0.28,-0.28].forEach(function(y){var r=new THREE.Mesh(new THREE.CylinderGeometry(0.53,0.53,0.07,18),mat(0xffffff));r.position.y=y;g.add(r);});
 for(var k=0;k<6;k++){var z=box(0.04,0.5,0.04,0xffd23f);var a=k*PI/3;z.position.set(0.5*Math.sin(a),0,0.5*Math.cos(a));z.rotation.set(0.5*Math.cos(a+PI/2),0,0.5*Math.sin(a+PI/2));g.add(z);}
 var strap=box(0.12,1.1,0.06,0x222222);strap.position.set(0,0.62,-0.42);strap.rotation.x=0.3;g.add(strap);g.visible=false;return g;}
function stick(){var g=new THREE.Group();g.position.set(0,-0.75,0.05);var s=box(0.07,0.07,0.75,0xe8c890);s.position.set(0,0,0.3);g.add(s);var b=box(0.13,0.13,0.13,0xffffff);b.position.set(0,0,0.68);g.add(b);g.visible=false;return g;}
function guitar(){var g=new THREE.Group();g.position.set(0.05,1.75,0.55);g.rotation.z=0.75;var b1=box(0.9,0.75,0.2,0xd9822b);b1.position.set(0,-0.35,0);g.add(b1);var b2=box(0.7,0.5,0.2,0xd9822b);b2.position.set(0,0.2,0);g.add(b2);
 var h=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.14,0.04,14),mat(0x3a2414));h.rotation.x=PI/2;h.position.set(0,-0.1,0.11);g.add(h);
 var nk=box(0.14,1.1,0.1,0x6b3d1e);nk.position.set(0,0.95,0);g.add(nk);var hd=box(0.2,0.25,0.12,0x3a2414);hd.position.set(0,1.55,0);g.add(hd);g.visible=false;return g;}
function flute(g){var f=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,1.0,10),mat(0xd7dde4));f.rotation.z=PI/2;f.position.set(0.5,0.18,0.55);g.add(f);
 for(var k=0;k<4;k++){var h=box(0.05,0.03,0.05,0x333333);h.position.set(0.35+0.15*k,0.235,0.55);g.add(h);}}
function keyboard(len){var g=new THREE.Group();scene.add(g);var b=box(len,0.18,0.75,0x2a2f36);b.position.y=1.05;g.add(b);var w=box(len-0.2,0.06,0.5,0xffffff);w.position.set(0,1.16,0.08);g.add(w);
 for(var x=-len/2+0.25;x<len/2-0.2;x+=0.22){if(Math.round((x+len)/0.22)%7===2||Math.round((x+len)/0.22)%7===6)continue;var k=box(0.1,0.08,0.28,0x111111);k.position.set(x,1.2,-0.04);g.add(k);}
 [-1,1].forEach(function(sd){var l=box(0.12,1.0,0.12,0x555555);l.position.set(sd*(len/2-0.3),0.5,0);g.add(l);var f=box(0.6,0.06,0.12,0x555555);f.position.set(sd*(len/2-0.3),0.03,0);g.add(f);});g.visible=false;return g;}
var DRUM={},STK={},GUIT={},FLUTE={};
KN.forEach(function(n){DRUM[n]=drum();KIDS[n].inner.add(DRUM[n]);var sL=stick(),sR=stick();KIDS[n].aL.e.add(sL);KIDS[n].aR.e.add(sR);STK[n]=[sL,sR];
 GUIT[n]=guitar();KIDS[n].inner.add(GUIT[n]);FLUTE[n]=headProp(n,flute);});
var KB1=keyboard(2.2),KB2=keyboard(6.4);
var DHAT=dogHeadProp(function(g){var c=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.19,0.34,14),mat(0xe0484f));c.position.y=0.36;g.add(c);var v=box(0.28,0.03,0.12,0x222222);v.position.set(0,0.2,0.22);g.add(v);
 var p=box(0.07,0.22,0.07,0xffd23f);p.position.set(0,0.62,0);g.add(p);var bd=new THREE.Mesh(new THREE.CylinderGeometry(0.195,0.195,0.05,14),mat(0xffd23f));bd.position.y=0.25;g.add(bd);});DHAT.visible=true;
var NOTES=[];for(var i=0;i<14;i++){var ng=new THREE.Group();var hd=box(0.18,0.14,0.08,0x2b2346);ng.add(hd);var st=box(0.04,0.38,0.04,0x2b2346);st.position.set(0.08,0.2,0);ng.add(st);
 if(i%2){var fl=box(0.14,0.05,0.04,0x2b2346);fl.position.set(0.14,0.36,0);fl.rotation.z=-0.5;ng.add(fl);}ng.visible=false;scene.add(ng);NOTES.push(ng);}
// ---------- 1ª rodada ----------
var SPOT={leo:[0,-8.6],duda:[-6.2,5.0],bia:[6.4,-5.4],teo:[5.8,4.4]};
var SPOTYAW={leo:0,duda:0.35,bia:-0.42,teo:-0.5};
var R1MOVE={leo:[K1[0]-0.3,RUNT]};
function r1Pos(n,t){if(n==='leo')return [0,-8.6+2.4*clamp((t-K1[0])/(P1[1]-K1[0]-0.3),0,1)];return SPOT[n];}
// ---------- 2ª rodada ----------
var BAND={leo:[-1.15,0],bia:[1.15,0],teo:[-1.15,-1.8],duda:[1.15,-1.8]};
function bandZ(t){return lerp(-1.4,0.6,clamp((t-TR2[0][1])/(ACT2[0][1]-TR2[0][1]),0,1));}
var ARC={duda:[-1.95,0.1],teo:[-0.65,0.7],leo:[0.65,0.7],bia:[1.95,0.1]};
var CIR={leo:0,bia:90,teo:180,duda:270},CRR=2.25;
function cirA(n,t){return CIR[n]*PI/180+0.35*Math.max(0,t-TR2[2][1]);}
var KROW={duda:-2.25,bia:-0.75,teo:0.75,leo:2.25};
var F2=[function(n,t){return [BAND[n][0],BAND[n][1]+bandZ(t)];},
 function(n){return ARC[n];},
 function(n,t){var a=cirA(n,t);return [CRR*Math.sin(a),-0.4+CRR*Math.cos(a)];},
 function(n){return [KROW[n],-0.55];}];
var D0=[0,1.6],D0YAW=0;
var DJ=K2[3]+0.15;
var DF2=[function(t){return [0,bandZ(t)+1.9];},function(){return [0,2.5];},function(){return [0,-0.4];},
 function(t){if(t<DJ)return [-3.7,0.6];if(t<DJ+0.45)return L2v([-3.7,0.6],[-2.7,0.3],lin(t,DJ,DJ+0.45));return [lerp(-2.7,1.6,clamp((t-DJ-0.45)/1.4,0,1)),0.3];}];
var FEND={leo:[-2.0,0.3],bia:[-0.68,0.6],teo:[0.68,0.6],duda:[2.0,0.3]},DEND=[0,2.1];
// ---------- poses ----------
function setA(s,A,f){var o=s.A||{};var r={};['aLx','aRx','aLz','aRz','eL','eR','lL','lR','hx','hz'].forEach(function(k){var a=o[k]==null?0:o[k],b=A[k]==null?a:A[k];r[k]=lerp(a,b,f);});s.A=r;}
var POSE=[
 function(s,t,f,n,rnd,t0){var b=beat(t),hL=Math.max(0,Math.sin(PI*b*2)),hR=Math.max(0,-Math.sin(PI*b*2)),m=Math.sin(PI*b);
  setA(s,{aLx:-0.55-0.45*hL,aRx:-0.55-0.45*hR,aLz:0.25,aRz:-0.25,eL:-1.15+0.4*hL,eR:-1.15+0.4*hR,lL:-0.55*Math.max(0,m),lR:-0.55*Math.max(0,-m)},f);
  s.y=0.06*Math.abs(m);s.roll=0.04*m;s.face=(Math.floor(b/2)%2)?'focus':'happy';s.pose='none';if(rnd===2)s.yaw=0;},
 function(s,t,f,n,rnd,t0){var st=Math.sin(t*12),b=beat(t);setA(s,{aLx:-1.0,aRx:-0.75+0.2*st,aLz:-0.35,aRz:-0.05,eL:-1.35,eR:-1.2+0.3*st,lL:0,lR:0},f);
  s.roll=0.08*Math.sin(PI*b/2)*f;s.y=0.04*bounce(t);s.face=(Math.floor(b/2)%2)?'tongue':'happy';s.pose='none';if(rnd===2){var p=kidPos(n,t);s.yaw=Math.atan2(-p[0],3.2-p[1])*0.6;}},
 function(s,t,f,n,rnd,t0){var w=Math.sin(t*6);setA(s,{aLx:-1.5,aRx:-1.35,aLz:0.75,aRz:0.15,eL:-1.25,eR:-1.15,lL:0,lR:0,hz:0.12},f);
  s.roll=0.08*w*f;s.y=0.04*Math.abs(w);s.face='focus';s.pose='none';if(rnd===2){var p=kidPos(n,t);s.yaw=Math.atan2(-p[0],-0.4-p[1]);}},
 function(s,t,f,n,rnd,t0){var a=Math.sin(t*15),b=Math.sin(t*13+1);setA(s,{aLx:-1.2+0.12*a,aRx:-1.2+0.12*b,aLz:0.22+0.1*a,aRz:-0.22-0.1*b,eL:-0.55,eR:-0.55,lL:0,lR:0},f);
  s.roll=0.07*Math.sin(t*3)*f;s.y=0.03*Math.abs(a);s.pitch=0.06*f;s.face=(rnd===2&&t>DJ+0.5)?'laugh2':((Math.floor(beat(t))%2)?'happy':'tongue');if(s.face==='laugh2')s.face='wow';s.pose='none';if(rnd===2)s.yaw=0;}];
var DOGPOSE=[
 function(s,t,f){var m=moving(dogPos,t);s.pose=m.v>0.2?'dwalk':'stand';s.yaw=0;s.y=0;s.roll=0;s.hx=-0.2;},
 function(s,t,f){var how=Math.max(0,Math.sin(PI*beat(t)/2));s.pose='sit';s.hx=-0.7*how;s.yaw=0;s.roll=0;s.y=0;},
 function(s,t,f){s.pose='party';s.roll=0;s.hx=-0.3;s.yaw=t*1.2;},
 function(s,t,f){if(t<DJ){s.pose='stand';s.yaw=PI/2;s.y=0;}else if(t<DJ+0.45){var u=lin(t,DJ,DJ+0.45);s.pose='stand';s.legs=[-1.0,-1.0,0.9,0.9];s.y=1.25*u+0.6*Math.sin(PI*u);s.yaw=PI/2;}
  else{var w=Math.sin(t*16);s.pose='stand';s.legs=[0.5*w,-0.5*w,-0.5*w,0.5*w];s.y=1.25*f;s.yaw=PI/2;s.roll=0;s.hx=0.3;s.tailF=40;}}];
// ---------- objetos ----------
function r1w(i,n){return n===ORDER[i]?[ACT1[i][0]-0.1,ACT1[i][1]+0.1]:[-1,-1];}
function r2w(i){return [ACT2[i][0]-0.15,ACT2[i][1]+0.1];}
function notesAt(t,on,srcs){NOTES.forEach(function(m,i){m.visible=on;if(!on)return;var h=srcs[i%srcs.length],ph=(t*0.55+i/NOTES.length*1.7)%1;
 m.position.set(h.x+0.5*Math.sin(i*1.3)+0.8*ph*Math.cos(i),h.y+0.4+1.7*ph,h.z+0.3*Math.cos(i*2.1));m.rotation.set(0,0,0.3*Math.sin(t*4+i));m.scale.setScalar(Math.max(0.001,Math.min(1,ph*5))*(1-0.5*ph));});}
function headPos(n){return KIDS[n].head.getWorldPosition(V(0,0,0));}
EXTRA=function(t){
 KN.forEach(function(n){var a=r1w(0,n),aw=sec(t,a)?a:r2w(0);showScale(DRUM[n],t,aw);STK[n].forEach(function(g){g.visible=DRUM[n].visible;});
  var b=r1w(1,n);showScale(GUIT[n],t,sec(t,b)?b:r2w(1));var c=r1w(2,n);showScale(FLUTE[n],t,sec(t,c)?c:r2w(2));});
 var k1=[ACT1[3][0]-0.2,ACT1[3][1]+0.2];KB1.visible=sec(t,k1);if(KB1.visible){KB1.position.set(SPOT.teo[0]+0.85*Math.sin(SPOTYAW.teo),0,SPOT.teo[1]+0.85*Math.cos(SPOTYAW.teo));KB1.rotation.y=SPOTYAW.teo;KB1.scale.setScalar(popScale(t,k1,0.25));}
 var k2=[ACT2[3][0]-0.25,ACT2[3][1]+0.15];KB2.visible=sec(t,k2);if(KB2.visible){KB2.position.set(0,0,0.3);KB2.rotation.y=0;KB2.scale.setScalar(popScale(t,k2,0.25));}
 if(sec(t,ACT1[1]))notesAt(t,true,[headPos('duda')]);else if(sec(t,ACT1[2]))notesAt(t,true,[headPos('bia')]);else if(sec(t,ACT1[3]))notesAt(t,true,[headPos('teo')]);
 else if(t>ACT2[1][0]&&t<ACT2[3][1])notesAt(t,true,KN.map(headPos));else notesAt(t,false);};
// ---------- câmeras ----------
var CAMS=[
 [0,CMD1[0][0],function(t){return OC(2*Math.sin(t),8,lerp(4.6,4.0,lin(t,0,4.0)),[0,1.05,1.6]);}],
 [CMD1[0][0],ACT1[0][0],function(t){return OC(-32,10,lerp(5.8,5.3,lin(t,CMD1[0][0],ACT1[0][0])),[-0.2,1.0,1.6]);}],
 [ACT1[0][0],CMD1[1][0],function(t){var p=kidPos('leo',t);return OC(18,10,7.0,[p[0],1.3,p[1]]);}],
 [CMD1[1][0],ACT1[1][0],function(t){return OC(30,22,lerp(5.8,5.2,lin(t,CMD1[1][0],ACT1[1][0])),[0.2,0.95,1.6]);}],
 [ACT1[1][0],CMD1[2][0],function(t){return OC(22,12,lerp(6.8,6.2,lin(t,ACT1[1][0],CMD1[2][0])),[-6.2,1.4,5.0]);}],
 [CMD1[2][0],ACT1[2][0],function(t){return OC(-6,6,lerp(5.4,4.8,lin(t,CMD1[2][0],ACT1[2][0])),[0,1.1,1.6]);}],
 [ACT1[2][0],CMD1[3][0],function(t){return OC(-25,10,lerp(6.6,6.0,lin(t,ACT1[2][0],CMD1[3][0])),[6.4,1.7,-5.4]);}],
 [CMD1[3][0],ACT1[3][0],function(t){return OC(36,26,lerp(5.6,5.0,lin(t,CMD1[3][0],ACT1[3][0])),[0.2,0.9,1.6]);}],
 [ACT1[3][0],RUNT,function(t){return OC(-30,22,lerp(7.2,6.6,lin(t,ACT1[3][0],RUNT)),[5.8,1.2,4.8]);}],
 [RUNT,TR2[0][1],function(t){return OC(10*lin(t,RUNT,TR2[0][1]),62,22.0,[0,0.3,0]);}],
 [TR2[0][1],TR2[1][0],function(t){return OC(18,30,13.0,[0,0.9,bandZ(t)]);}],
 [TR2[1][0],TR2[2][0],function(t){return OC(-30+50*lin(t,TR2[1][0],TR2[2][0]),14,12.0,[0,1.3,0.6]);}],
 [TR2[2][0],TR2[3][0],function(t){return OC(20*lin(t,TR2[2][0],TR2[3][0]),56,14.5,[0,0.4,-0.4]);}],
 [TR2[3][0],GATH[0],function(t){return OC(-15+10*lin(t,TR2[3][0],GATH[0]),16,12.0,[0,1.4,0.2]);}],
 [GATH[0],END+2,function(t){return OC(0,12,10.6,[0,2.15,0.6]);}]];
SH=CAMS;EV=[];
pmBuild();
