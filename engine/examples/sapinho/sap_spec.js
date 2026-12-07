var T={ARR:2.9,SQ:4.4,GO:6.0,TFLIP:8.1,TLAND:8.9,FROG:10.9,BACK:14.6,SQ2:18.2,GO2:19.4,STOP:24.8,HOP:28.0,YAY:30.0,ROW:31.6,DANCE:35.0,WAVE:55.5,END:60};
var END=T.END;
var LX={leo:-1.725,bia:-0.575,teo:0.575,duda:1.725},Z0=-3.4,ZF=3.0,XF=2.85;
// raias de giz
(function(){function ln(x,z,w,d,c){var m=box(w,0.03,d,c||0xffffff);m.position.set(x,0.11,z);m.castShadow=false;scene.add(m);}
 [-2.3,-1.15,0,1.15,2.3].forEach(function(x){ln(x,-0.2,0.07,7.0);});ln(0,Z0-0.35,4.7,0.12,0x5bd6a4);ln(0,ZF+0.35,4.7,0.12,0xff6b8a);
 // folhinhas de vitória-régia nas raias (enfeite) — pequenas, no fundo
 [[-1.725,-4.3],[-0.575,-4.3],[0.575,-4.3],[1.725,-4.3]].forEach(function(p){var m=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.04,20),mat(0x2f9e44));m.position.set(p[0],0.12,p[1]);scene.add(m);});})();
// ----- sapinho de verdade -----
var FROG=(function(){var g=new THREE.Group(),G=0x3fbf3f;
 var b=new THREE.Mesh(new THREE.SphereGeometry(0.17,16,12),mat(G));b.scale.set(1.1,0.7,1.25);b.position.y=0.13;g.add(b);
 var bl=new THREE.Mesh(new THREE.SphereGeometry(0.13,14,10),mat(0xc8f08a));bl.scale.set(1.0,0.5,1.1);bl.position.set(0,0.08,0.05);g.add(bl);
 [-1,1].forEach(function(s){var e=new THREE.Mesh(new THREE.SphereGeometry(0.065,12,10),mat(0xffffff));e.position.set(s*0.085,0.25,0.11);g.add(e);
  var p=new THREE.Mesh(new THREE.SphereGeometry(0.034,10,8),mat(0x111111));p.position.set(s*0.085,0.26,0.165);g.add(p);
  var lb=box(0.07,0.07,0.24,G);lb.position.set(s*0.17,0.06,-0.08);lb.castShadow=false;g.add(lb);var lf=box(0.05,0.1,0.05,G);lf.position.set(s*0.1,0.05,0.14);lf.castShadow=false;g.add(lf);});
 var m=box(0.14,0.015,0.02,0x1f6b1f);m.position.set(0,0.14,0.21);g.add(m);
 g.scale.setScalar(1.5);scene.add(g);return g;})();
// ----- poses -----
// sapinho: agachado (c=0..1), pulo com fase u (0..1) ou -1
function frogPose(x,z,c,u,face,yaw){var a=u>=0?Math.sin(PI*u):0,lSq=-PI/2-0.3;
 var lg=lerp(0,lSq,c)*(1-a)+0.45*a;
 return {p:[x,z],yaw:yaw||0,pose:'none',face:face||'focus',y:lerp(0,-0.42,c)+(u>=0?4*0.5*u*(1-u)+0.3*a:0),pitch:0.4*c+0.2*a,spread:0.42*c*(1-0.7*a),
  A:{lL:lg,lR:lg,aLx:lerp(-0.1,-0.6,c)*(1-a)-2.6*a,aRx:lerp(-0.1,-0.6,c)*(1-a)-2.6*a,aLz:0.18*c,aRz:-0.18*c,eL:-0.3,eR:-0.3,hx:-0.4*c}};}
function sched(t,t0,z0,L,dh,dp,n){if(t<t0)return {z:z0,u:-1};var c=dh+dp,k=Math.floor((t-t0)/c);if(k>=n)return {z:z0+n*L,u:-1};
 var r=(t-t0)-k*c;if(r<dh){var u=r/dh;return {z:z0+L*(k+ez(u)),u:u};}return {z:z0+L*(k+1),u:-1};}
function race(n,t0,t1,L,dh,dp,cnt){var x=LX[n];return cust(t0,t1,function(t){var h=sched(t,t0,Z0,L,dh,dp,cnt);return frogPose(x,h.z,1,h.u,'focus');});}
function squat(n,t0,t1,z,c0,c1,face){var x=LX[n];return cust(t0,t1,function(t){return frogPose(x,z,lerp(c0,c1,S(t,t0,t1)),-1,face||'happy');});}
function lookAt(p,q){return yawTo(p,q);}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,1.6],bia:[-0.65,1.6],teo:[0.65,1.6],duda:[1.95,1.6]};
function ending(n,from){var e=FIN[n];return [mv(T.ROW,33.0,[from,e],'walk',{face:'happy'}),turnTo(33.0,33.3,e,yawTo(from,e),0,'stand',{face:'happy'}),hold(33.3,T.DANCE,e,0,'cheer',{face:'happy'}),
 cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:e,yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:e,yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
var ST0={leo:[-3.4,-5.2],bia:[-1.2,-5.8],teo:[1.2,-5.8],duda:[3.4,-5.2]};
function arrive(n){var s=ST0[n],p=[LX[n],Z0];return [hold(0,0.2,s,yawTo(s,p),'stand',{face:'happy'}),mv(0.2,2.6,[s,p],'walk',{face:'happy'}),turnTo(2.6,T.ARR,p,yawTo(s,p),0,'stand',{face:'happy'})];}
function goBack(n,z,t0){var x=LX[n];return [mv(t0,17.2,[[x,z],[x,Z0]],'walk',{face:'happy'}),turnTo(17.2,17.6,[x,Z0],PI,0,'stand',{face:'happy'})];}
var FROGSPOT=[3.55,2.2];
var DOGEND=[XF,2.1];
// reação na 2ª rodada (depois de parar): levanta e olha para o Pipoca
function react(n,z,extra){var p=[LX[n],z];return [squat(n,T.STOP,T.STOP+0.4,z,1,0,'wow'),
 cust(T.STOP+0.4,T.ROW,function(t){var s={p:p,yaw:yawTo(p,DOGEND),pose:'stand',face:'wow'};if(t>25.6)s.face='happy';
  if(t>27.6&&t<29.8){s.pose='laugh';s.face='tongue';}if(t>=T.YAY){s.pose='cheer';s.face='happy';s.yaw=lerpAng(yawTo(p,DOGEND),0,S(t,T.YAY,T.YAY+0.5));}
  if(extra){var e=extra(t);if(e)for(var k in e)s[k]=e[k];}return s;})];}
// LÉO
TL.leo=arrive('leo').concat([hold(T.ARR,T.SQ,[LX.leo,Z0],0,'stand',{face:'happy'}),squat('leo',T.SQ,5.0,Z0,0,1,'focus'),hold(5.0,T.GO,[LX.leo,Z0],0,'none',function(){return frogPose(LX.leo,Z0,1,-1,'focus');}),
 race('leo',T.GO,11.75,0.8,0.45,0.3,8),squat('leo',11.75,12.15,ZF,1,0,'happy'),
 cust(12.15,T.BACK,function(t){var p=[LX.leo,ZF];var s={p:p,yaw:0,pose:'cheer',face:'happy'};if(t>12.6){s.yaw=lerpAng(0,yawTo(p,FROGSPOT),S(t,12.6,13.0));s.pose='none';s.face='wow';s.A={aRx:-1.6,eR:-0.1,aLx:-0.2};}if(t>14.3)s.pose='stand';return s;})])
 .concat(goBack('leo',ZF,T.BACK)).concat([hold(17.6,T.SQ2,[LX.leo,Z0],0,'stand',{face:'focus'}),squat('leo',T.SQ2,18.8,Z0,0,1,'focus'),hold(18.8,T.GO2,[LX.leo,Z0],0,'none',function(){return frogPose(LX.leo,Z0,1,-1,'happy');}),
 race('leo',T.GO2,T.STOP,0.8,0.45,0.45,6)]).concat(react('leo',1.4,function(t){if(t>25.2&&t<26.4)return {pose:'none',A:{aRx:-1.6,eR:-0.1,aLx:-0.2}};})).concat(ending('leo',[LX.leo,1.4]));
// BIA
TL.bia=arrive('bia').concat([hold(T.ARR,T.SQ,[LX.bia,Z0],0,'stand',function(t){return t>4.2?{pose:'cheer',face:'happy'}:{face:'happy'};}),squat('bia',T.SQ,5.0,Z0,0,1,'focus'),hold(5.0,T.GO,[LX.bia,Z0],0,'none',function(){return frogPose(LX.bia,Z0,1,-1,'focus');}),
 race('bia',T.GO,10.4,6.4/7,0.45,0.2,7),squat('bia',10.4,10.8,ZF,1,0,'happy'),
 cust(10.8,T.BACK,function(t){var p=[LX.bia,ZF];var s={p:p,yaw:0,pose:'cheer',face:'happy'};if(t>12.6){s.pose='clap';}if(t>13.0){s.yaw=lerpAng(0,yawTo(p,FROGSPOT),S(t,13.0,13.4));s.pose='stand';s.face='wow';}return s;})])
 .concat(goBack('bia',ZF,T.BACK)).concat([hold(17.6,T.SQ2,[LX.bia,Z0],0,'stand',{face:'focus'}),squat('bia',T.SQ2,18.8,Z0,0,1,'focus'),hold(18.8,T.GO2,[LX.bia,Z0],0,'none',function(){return frogPose(LX.bia,Z0,1,-1,'focus');}),
 race('bia',T.GO2,T.STOP,6.4/7,0.5,0.5,5)]).concat(react('bia',Z0+32/7)).concat(ending('bia',[LX.bia,Z0+32/7]));
// TEO: pulinhos rápidos, pulo gigante e cai de costas
var TZ1=-0.9,TZ2=0.1;
TL.teo=arrive('teo').concat([hold(T.ARR,T.SQ,[LX.teo,Z0],0,'stand',{face:'happy'}),squat('teo',T.SQ,5.0,Z0,0,1,'focus'),hold(5.0,T.GO,[LX.teo,Z0],0,'none',function(){return frogPose(LX.teo,Z0,1,-1,'focus');}),
 race('teo',T.GO,T.TFLIP,0.5,0.3,0.12,5),
 cust(T.TFLIP,T.TLAND,function(t,u){var a=Math.sin(PI*u);var s=frogPose(LX.teo,lerp(TZ1,TZ2,u),1-ez(u),-1,'wow');s.y=lerp(-0.42,0.24,ez(u))+4*1.1*u*(1-u);
  s.pitch=lerp(0.4,-PI/2,ez(u));s.A.aLx=s.A.aRx=-2.6*a-1.4*ez(u)*(1-a);s.A.lL=s.A.lR=lerp(s.A.lL,-PI/2,ez(u));s.spread=0.3*(1-u);return s;}),
 cust(T.TLAND,11.2,function(t){var w=Math.sin(t*11);return {p:[LX.teo,TZ2],yaw:0,pose:'none',pitch:-PI/2,y:0.24,face:t<9.4?'wow':'tongue',
  A:{lL:-PI/2+0.3*w,lR:-PI/2-0.3*w,aLx:-1.4+0.4*w,aRx:-1.4-0.4*w,aLz:0.2,aRz:-0.2,eL:-0.4,eR:-0.4,hx:0.3}};}),
 cust(11.2,11.8,function(t,u){return {p:[LX.teo,TZ2],yaw:0,pose:'none',pitch:lerp(-PI/2,0,ez(u)),y:lerp(0.24,0,ez(u)),face:'happy',A:{aLx:-0.6,aRx:-0.6,lL:lerp(-PI/2,0,ez(u)),lR:lerp(-PI/2,0,ez(u))}};}),
 mv(11.8,12.9,[[LX.teo,TZ2],[LX.teo,ZF]],'walk',{face:'tongue'}),
 cust(12.9,T.BACK,function(t){var p=[LX.teo,ZF];var s={p:p,yaw:0,pose:'laugh',face:'tongue'};if(t>13.0){s.yaw=lerpAng(0,yawTo(p,FROGSPOT),S(t,13.0,13.4));s.pose='stand';s.face='wow';}return s;})])
 .concat(goBack('teo',ZF,T.BACK)).concat([hold(17.6,T.SQ2,[LX.teo,Z0],0,'stand',function(t){return (t>16.9&&t<18.1)?{pose:'cheer',face:'focus'}:{face:'focus'};}),squat('teo',T.SQ2,18.8,Z0,0,1,'focus'),hold(18.8,T.GO2,[LX.teo,Z0],0,'none',function(){return frogPose(LX.teo,Z0,1,-1,'focus');}),
 race('teo',T.GO2,T.STOP,4/7,0.3,0.35,8)]).concat(react('teo',Z0+32/7,function(t){if(t>26.6&&t<27.6)return {pose:'cheer',face:'happy'};})).concat(ending('teo',[LX.teo,Z0+32/7]));
// DUDA
TL.duda=arrive('duda').concat([hold(T.ARR,T.SQ,[LX.duda,Z0],0,'stand',function(t){return t<4.2?{pose:'cheer',face:'happy'}:{face:'happy'};}),squat('duda',T.SQ,5.0,Z0,0,1,'focus'),hold(5.0,T.GO,[LX.duda,Z0],0,'none',function(){return frogPose(LX.duda,Z0,1,-1,'focus');}),
 race('duda',T.GO,12.1,0.8,0.45,0.35,8),squat('duda',12.1,12.5,ZF,1,0,'happy'),
 cust(12.5,T.BACK,function(t){var p=[LX.duda,ZF];var s={p:p,yaw:0,pose:'clap',face:'happy'};if(t>12.9){s.yaw=lerpAng(0,yawTo(p,FROGSPOT),S(t,12.9,13.3));s.pose='stand';s.face='wow';}return s;})])
 .concat(goBack('duda',ZF,T.BACK)).concat([hold(17.6,T.SQ2,[LX.duda,Z0],0,'stand',{face:'focus'}),squat('duda',T.SQ2,18.8,Z0,0,1,'focus'),hold(18.8,T.GO2,[LX.duda,Z0],0,'none',function(){return frogPose(LX.duda,Z0,1,-1,'focus');}),
 race('duda',T.GO2,T.STOP,0.8,0.45,0.45,6)]).concat(react('duda',1.4,function(t){if(t>28.7&&t<29.9)return {pose:'none',face:'happy',A:{aRx:-1.7,eR:-0.1,aLx:-0.2}};})).concat(ending('duda',[LX.duda,1.4]));
// ----- Pipoca -----
var DJ=[XF,3.1],DF=[0,2.85],DS2=[XF,-4.3];
function dogHop(t0,t1,z0,L,dh,dp,n){return cust(t0,t1,function(t){var h=sched(t,t0,z0,L,dh,dp,n);
 if(h.u>=0){var u=h.u;return {p:[XF,h.z],yaw:0,pose:'none',y:4*0.45*u*(1-u),pitch:lerp(-0.35,0.35,u),legs:[-1.1,-1.1,1.1,1.1],tailF:40,tailA:1.2};}
 return {p:[XF,h.z],yaw:0,pose:'sit',tailF:30};});}
DG=[hold(0,0.3,[5.2,1.0],-PI/2,'stand'),mv(0.3,2.5,[[5.2,1.0],DJ],'drun'),turnTo(2.5,2.9,DJ,yawTo([5.2,1.0],DJ),yawTo(DJ,[0,-0.5]),'sit'),
 hold(2.9,5.85,DJ,yawTo(DJ,[0,-0.5]),'sit',{tailF:24}),hold(5.85,6.5,DJ,yawTo(DJ,[0,-0.5]),'bark'),
 cust(6.5,10.4,function(t){var b=stateOf('bia',t).p;return {p:DJ,yaw:yawTo(DJ,b),pose:'sit',tailF:40,tailA:1.2};}),hold(10.4,10.9,DJ,yawTo(DJ,[LX.bia,ZF]),'bark'),
 hold(10.9,11.6,DJ,yawTo(DJ,[LX.bia,ZF]),'sit',{tailF:30}),turnTo(11.6,12.0,DJ,yawTo(DJ,[LX.bia,ZF]),yawTo(DJ,FROGSPOT),'stand'),
 hold(12.0,14.9,DJ,yawTo(DJ,FROGSPOT),'sniff',function(t){return {hz:t>13.2?0.3*Math.sin(t*4):0,tailF:36};}),
 mv(14.9,18.0,[DJ,[3.4,1.6],[XF,-1.5],DS2],'dwalk',{tailF:30}),turnTo(18.0,18.4,DS2,PI,0,'stand'),hold(18.4,19.75,DS2,0,'sit',{tailF:40,tailA:1.2}),
 dogHop(19.75,24.4,DS2[1],1.28,0.55,0.45,5),
 cust(24.4,T.ROW,function(t){var s={p:DOGEND,yaw:0,pose:'sit',tailF:34};if(t>25.4&&t<26.2)s.pose='bark';if(t>28.6&&t<T.YAY){s.hx=-0.2;}
  if(t>=T.YAY){s.pose='hind';s.lift=S(t,T.YAY,T.YAY+0.4);s.wig=1;s.tailF=40;}return s;}),
 mv(T.ROW,33.0,[DOGEND,[1.4,2.85],DF],'dwalk',{tailF:30}),turnTo(33.0,33.3,DF,-PI/2,0,'stand'),hold(33.3,T.DANCE,DF,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DF,0,'party')];
// ----- sapinho: agenda -----
function hopPts(t,t0,pts,dh,dp){var c=dh+dp,k=Math.floor((t-t0)/c),n=pts.length-1;if(t<t0)return {p:pts[0],u:-1,yaw:yawTo(pts[0],pts[1])};
 if(k>=n)return {p:pts[n],u:-1,yaw:yawTo(pts[n-1],pts[n])};var r=(t-t0)-k*c,y=yawTo(pts[k],pts[k+1]);if(r<dh){var u=r/dh;return {p:L2(pts[k],pts[k+1],ez(u)),u:u,yaw:y};}return {p:pts[k+1],u:-1,yaw:y};}
var FIN_IN=[[4.5,0.4],[4.1,1.3],FROGSPOT],FBACK=[FROGSPOT,[3.5,1.0],[3.2,-0.2],[XF,-1.4],[XF,-2.2],[XF,Z0]];
var _fh=new THREE.Vector3();
function headPt(){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,0.19,-0.02));}
var HOPC=null;
function frogAt(t){var p,u=-1,yaw=0,h=0.35,onHead=false;
 if(t<T.FROG){FROG.visible=false;return;}FROG.visible=true;
 if(t<12.3){var r=hopPts(t,T.FROG,FIN_IN,0.45,0.25);p=r.p;u=r.u;yaw=r.yaw;}
 else if(t<T.BACK){p=FROGSPOT;yaw=lerpAng(yawTo(FIN_IN[1],FROGSPOT),yawTo(FROGSPOT,DJ),S(t,12.3,12.7));}
 else if(t<17.6){var r=hopPts(t,T.BACK,FBACK,0.4,0.2);p=r.p;u=r.u;yaw=r.yaw;if(t>17.2)yaw=lerpAng(yaw,0,S(t,17.2,17.6));}
 else if(t<T.GO2){p=[XF,Z0];yaw=0;}
 else if(t<24.4){var hh=sched(t,T.GO2,Z0,1.28,0.55,0.45,5);p=[XF,hh.z];u=hh.u;yaw=0;h=0.45;}
 else if(t<T.HOP){p=[XF,3.0];yaw=lerpAng(0,PI,S(t,24.8,25.3));}
 else onHead=true;
 if(onHead){var hp=headPt();if(t<28.5){var u2=lin(t,T.HOP,28.5);if(!HOPC){HOPC=1;}var a=V(XF,0.12,3.0);var top=Math.max(a.y,hp.y)+0.7,m=a.clone().lerp(hp,0.5);m.y=2*top-(a.y+hp.y)/2;var v=1-u2;
   FROG.position.copy(a.clone().multiplyScalar(v*v).add(m.multiplyScalar(2*v*u2)).add(hp.clone().multiplyScalar(u2*u2)));FROG.rotation.set(-0.4*Math.sin(PI*u2),PI,0);return;}
  FROG.position.copy(hp);var dy=dog.root.rotation.y;var b=t*BPM/60;FROG.rotation.set(0,dy+(t>T.DANCE?0.25*Math.sin(PI*b):0),0);FROG.position.y+=t>T.DANCE?0.04*Math.abs(Math.sin(PI*b)):0;return;}
 var y=0.12;if(u>=0)y+=4*h*u*(1-u);FROG.position.set(p[0],y,p[1]);FROG.rotation.set(u>=0?-0.5*Math.sin(PI*u):0,yaw,0,'YXZ');}
FROG.rotation.order='YXZ';
// ----- pernas abertas + sapinho -----
EXTRA=function(t){Object.keys(KIDS).forEach(function(n){var s=stateOf(n,t);if(s.spread){KIDS[n].legL.rotation.z=-s.spread;KIDS[n].legR.rotation.z=s.spread;}});frogAt(t);};
BURST=[[T.YAY,[XF,2.4],1.4],[T.DANCE,[0,2.2],2.2],[T.DANCE+3,[0,2.2],2.2]];
BW=[['Corrida de sapinho!',3.0,4.2,kp('duda',2.4,-0.4),1],['Agacha e pula!',4.3,5.4,kp('bia',2.4,0),1],['Au!',5.9,6.6,dp(1.3,0),0.8],
 ['Virei sapo de barriga pra cima!',9.6,11.0,kp('teo',1.2,0),1.2],['Croac! Cheguei!',11.0,12.0,kp('bia',2.4,-0.9),1],['Olha, um sapinho de verdade!',13.0,14.4,kp('leo',2.4,0.6),1.15],
 ['Agora eu vou ganhar!',16.9,18.1,kp('teo',2.4,0),1],['Já!',18.9,19.6,kp('leo',1.8,0),0.8],['O Pipoca virou sapo!',25.2,26.4,kp('leo',2.4,0.4),1.1],
 ['E o sapinho ganhou!',26.6,27.8,kp('teo',2.4,0),1.1],['Olha a carona!',28.7,29.9,kp('duda',2.4,0),1],['Você pula igual sapinho?',50.0,54.0,kp('bia',2.9,0.3),1.3]];
var EXC=[[-2.4,Z0-0.6],[3.6,Z0-0.6],[-2.4,ZF+0.5],[3.6,ZF+0.5]];
function frogEx(){frogAt(window._t||0);return FROG.visible?[[FROG.position.x,FROG.position.z]]:[];}
function CK(a0,a1,e0,e1,t0,t1,z,nm,ex){return function(t){var u=ez(lin(t,t0,t1));return frameC(nm||ALL,lerp(a0,a1,u),lerp(e0,e1,u),42,0.08,ex||frogEx());};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,T.GO,CK(-12,4,58,56,0,T.GO,1.3)],[T.GO,12.0,CK(4,8,56,56,T.GO,12.0,1.3)],[12.0,T.GO2,CK(8,14,56,56,12.0,T.GO2,1.3)],[T.GO2,T.STOP,CK(14,10,56,56,T.GO2,T.STOP,1.3)],
 [T.STOP,T.ROW,CK(10,6,54,50,T.STOP,T.ROW,1.3)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(6,0,50,44,T.ROW,T.DANCE,1.3)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
var BIAHOPS=[];for(var i=0;i<7;i++)BIAHOPS.push([T.GO+i*0.65,'hop']);for(var i=0;i<5;i++)BIAHOPS.push([T.GO2+i*1.0,'hop2']);
EV=[[2.5,'bark'],[3.0,'ta'],[T.SQ,'down'],[5.85,'bark'],[T.GO,'whistle'],[T.TFLIP,'boingbig'],[T.TLAND,'thud'],[9.4,'laugh'],[10.4,'ta'],[10.4,'bark'],[T.FROG,'croak'],[11.6,'croak'],
 [12.5,'croak'],[T.BACK,'croak'],[T.SQ2,'down'],[T.GO2,'whistle'],[24.0,'ta'],[25.4,'bark'],[25.0,'croak'],[27.8,'laugh'],[T.HOP,'boingbig'],[28.5,'croak'],[T.YAY,'confetti'],[T.DANCE,'confetti']].concat(BIAHOPS);
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
