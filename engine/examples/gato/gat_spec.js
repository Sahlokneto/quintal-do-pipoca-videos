// ===== Gato e Rato =====
makeBubs([['Gato e rato!',70],['O Pipoca é o rato!',46],['Seu rato está?',54],['Não está!',72],['A que horas ele chega?',38],['Às três horas!',54],['Uma, duas... três!',46],
 ['Ei! Fechou a porta!',44],['Deixa eu entrar!',50],['Não deixa!',72],['Cansei...',72],['Peguei o rato!',54],['Ele deixou, hein!',48],['Que rato fofinho!',46],['Você seria gato ou rato?',38]]);
radio.visible=false;
var T={ARR:3.0,EARS:4.5,GO:12.6,OUT1:13.2,IN1:17.6,INSIDE:18.2,BUMP:18.6,GO2:25.2,OUT2:25.8,TIRED:30.6,SIT:31.0,BACK:31.4,MEET:32.6,YAY:35.6,ROW:37.6,DANCE:40.0,WAVE:55.5,END:60};
var END=T.END;
var C=[0,-0.6];
function ringP(a,r){var q=a*PI/180;return [C[0]+r*Math.sin(q),C[1]+r*Math.cos(q)];}
var LRX=2.0,RZ=2.5,RO=2.3;function laneP(a){var q=a*PI/180;return [C[0]+LRX*Math.sin(q),C[1]+RZ*Math.cos(q)];}
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
// círculo de giz da pista
(function(){var r=new THREE.Mesh(new THREE.TorusGeometry(RO+0.45,0.04,6,60),new THREE.MeshStandardMaterial({color:col(0xffffff),roughness:0.9}));r.rotation.x=PI/2;r.scale.set((LRX+0.45)/(RO+0.45),(RZ+0.45)/(RO+0.45),1);r.position.set(C[0],0.13,C[1]);scene.add(r);
 var q=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,0.04,24),mat(0xffd23f));q.position.set(C[0],0.12,C[1]);scene.add(q);})();
function lap(t0,t1,a0,a1,pose,o){return cust(t0,t1,function(t,u){var e=lerp(a0,a1,u),p=laneP(e),q=laneP(e+(a1>a0?3:-3));return ext({p:p,yaw:yawTo(p,q),pose:pose},o,t,u);});}
// ----- roda -----
var RA={leo:180,bia:300,teo:60},RP={};Object.keys(RA).forEach(function(n){RP[n]=ringP(RA[n],1.25);});
var HOLD={aLx:-0.75,aRx:-0.75,aLz:-1.0,aRz:1.0,eL:-0.15,eR:-0.15},UP={aLx:-2.75,aRx:-2.75,aLz:-0.25,aRz:0.25,eL:-0.1,eR:-0.1};
var OPENW=[[12.2,13.6],[17.2,18.3],[24.8,26.1]];
var LAUGHW=[[19.1,20.8],[34.5,35.6]];
function dogP(t){return dogState(t).p;}
function ringS(n,t){var p=RP[n],y0=yawTo(p,C),s={p:p,yaw:y0,pose:'none',face:'happy',A:ext({},HOLD)};
 if(t<T.ARR+0.6){var k=S(t,T.ARR,T.ARR+0.6);s.A={aLx:-0.75*k,aRx:-0.75*k,aLz:-1.0*k,aRz:1.0*k,eL:-0.15,eR:-0.15};}
 var chase=(t>T.GO&&t<T.INSIDE+0.5)||(t>T.GO2&&t<T.TIRED);
 if(chase){s.y=0.05*Math.abs(Math.sin(t*10));s.face=(Math.floor(t*2)%2)?'tongue':'happy';s.yaw=lerpAng(y0,yawTo(p,dogP(t)),0.35);}
 if((n==='bia'||n==='teo')&&inW(t,OPENW)){var w=OPENW.filter(function(w){return t>=w[0]&&t<w[1];})[0],k2=S(t,w[0],w[0]+0.3)*(1-S(t,w[1]-0.3,w[1]));
  s.A={aLx:lerp(-0.75,-2.75,k2),aRx:lerp(-0.75,-2.75,k2),aLz:lerp(-1.0,-0.25,k2),aRz:lerp(1.0,0.25,k2),eL:-0.1,eR:-0.1};}
 if(t>=T.BUMP&&t<T.BUMP+0.6&&(n==='bia'||n==='teo')){s.face='focus';s.pitch=-0.06;}
 if(inW(t,LAUGHW)){s.face='tongue';s.roll=0.06*Math.sin(t*12);s.y=0.04*Math.abs(Math.sin(t*12));}
 if(t>=T.YAY){s.pose='clap';s.A=null;s.yaw=lerpAng(y0,yawTo(p,DUDA_S),0.6);}
 return s;}
var FIN={duda:[-1.95,1.6],bia:[-0.65,1.6],teo:[0.65,1.6],leo:[1.95,1.6]},DF=[0,2.6],STY={leo:0,bia:3,teo:2,duda:1};
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
function rowEnd(n,t0,pts){return [mv(t0,t0+1.4,pts,'walk',{face:'happy'}),turnTo(t0+1.4,t0+1.65,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}),hold(t0+1.65,T.DANCE,FIN[n],0,'cheer',{face:'happy'})].concat(tail(n));}
var STARTS={leo:[-2.0,-4.4],bia:[-4.2,1.8],teo:[4.2,1.2]};
var DUDA_S=laneP(-440);
['leo','bia','teo'].forEach(function(n){var s0=STARTS[n];
 TL[n]=[hold(0,0.2,s0,yawTo(s0,RP[n]),'stand'),mv(0.2,2.6,[s0,RP[n]],'run',{face:'happy'}),turnTo(2.6,T.ARR,RP[n],yawTo(s0,RP[n]),yawTo(RP[n],C),'stand',{face:'happy'}),
  cust(T.ARR,T.ROW+(n==='leo'?0:0.3),function(t){return ringS(n,t);})];});
TL.leo=TL.leo.concat(rowEnd('leo',T.ROW,[RP.leo,[1.4,-1.5],[2.2,0.2],FIN.leo]));
TL.bia=TL.bia.concat(rowEnd('bia',T.ROW+0.3,[RP.bia,[-0.75,0.8],FIN.bia]));
TL.teo=TL.teo.concat(rowEnd('teo',T.ROW+0.3,[RP.teo,[0.75,0.8],FIN.teo]));
// ----- Duda, a gata -----
var WS=laneP(40),WS2=laneP(60),CAT={aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.5,eR:-1.5};
var DIN=[0,0.85],DBK=[0,1.55];
TL.duda=[hold(0,0.2,[4.0,3.4],yawTo([4.0,3.4],WS),'stand'),mv(0.2,2.6,[[4.0,3.4],WS],'run',{face:'happy'}),turnTo(2.6,3.0,WS,yawTo([4.0,3.4],WS),yawTo(WS,C),'stand',{face:'happy'}),
 cust(3.0,T.GO+0.2,function(t){var s={p:WS,yaw:yawTo(WS,C),pose:'none',face:'happy',A:ext({},CAT)};
  if(t>5.6&&t<6.8||t>8.4&&t<9.6){s.A={aLx:-1.5,aRx:-2.0,aLz:0.25,aRz:-0.1,eL:-1.5,eR:-1.2+0.4*Math.sin(t*14)};}
  if(t>11.0){s.pitch=0.25;s.face='focus';s.A={aLx:-1.2,aRx:-1.2,aLz:0.2,aRz:-0.2,eL:-1.6,eR:-1.6};}return s;}),
 hold(T.GO+0.2,T.OUT1+0.4,WS,yawTo(WS,C),'none',{face:'wow',A:{aLx:-1.2,aRx:-1.2,aLz:0.2,aRz:-0.2,eL:-1.6,eR:-1.6}}),lap(T.OUT1+0.4,T.INSIDE,40,-360,'run',{face:'focus'}),
 mv(T.INSIDE,T.BUMP,[laneP(-360),DIN],'run',{face:'focus'}),
 cust(T.BUMP,T.BUMP+0.5,function(t,u){return {p:L2(DIN,DBK,ez(u)),yaw:PI,pose:'none',pitch:-0.35*Math.sin(PI*u),face:'wow',A:{aLx:-2.4,aRx:-2.4,aLz:-0.3,aRz:0.3}};}),
 hold(T.BUMP+0.5,20.4,DBK,PI,'none',{face:'wow',A:{aLx:-0.3,aRx:-0.3,aLz:0.9,aRz:-0.9,eL:-2.0,eR:-2.0}}),
 lap(20.4,21.4,0,60,'walk',{face:'happy'}),turnTo(21.4,21.7,WS2,yawTo(laneP(57),WS2),yawTo(WS2,C),'stand',{face:'happy'}),
 cust(21.7,T.GO2+0.4,function(t){var s={p:WS2,yaw:yawTo(WS2,C),pose:'none',face:'focus',A:{aLx:-0.3,aRx:-0.3,aLz:0.9,aRz:-0.9,eL:-2.0,eR:-2.0}};
  if(t>22.0&&t<23.3){s.face='happy';s.A={aLx:-2.6,aRx:-2.6,aLz:-0.3,aRz:0.3,eL:-0.2,eR:-0.2};s.y=0.08*Math.abs(Math.sin(t*9));}
  if(t>24.6){s.pitch=0.25;s.A=ext({},CAT);}return s;}),
 lap(T.GO2+0.4,T.TIRED,60,-440,'run',{face:'focus'}),
 cust(T.TIRED,T.SIT,function(t,u){var p=DUDA_S;return {p:p,yaw:yawTo(p,laneP(-443))+1.5*u,pose:'none',roll:0.25*Math.sin(t*12),face:'wow',A:{aLx:-0.5,aRx:-0.5,aLz:-0.8,aRz:0.8}};}),
 cust(T.SIT,T.ROW+0.4,function(t){var p=DUDA_S,yf=yawTo(p,laneP(-443))+1.5,s={p:p,yaw:lerpAng(yf,yawTo(p,DOGM),S(t,T.BACK,T.MEET)),pose:'sitg',face:'tongue',A:{aLx:-0.5,aRx:-0.5,aLz:-0.6,aRz:0.6}};
  if(t<T.BACK+0.8){s.roll=0.08*Math.sin(t*8);s.A={aLx:-0.2,aRx:-0.2,aLz:-1.0,aRz:1.0};}
  if(t>=T.MEET){s.face='happy';s.A={aLx:-1.4,aRx:-1.4,aLz:0.55,aRz:-0.55,eL:-0.9,eR:-0.9};}
  if(inW(t,[LAUGHW[1]])){s.face='tongue';s.roll=0.06*Math.sin(t*12);}return s;})].concat(rowEnd('duda',T.ROW+0.4,[DUDA_S,[-2.1,0.7],FIN.duda]));
// reações das falas
var RX={leo:[[3.1,4.3,{aRx:-2.6,eR:-0.3}],[11.0,12.2,{aRx:-2.7,eR:-0.2}],[36.0,37.2,{aRx:-2.6,eR:-0.3}]],teo:[[7.0,8.2,{aRx:-1.7,eR:-0.2}],[23.4,24.6,{aRx:-1.7,eR:-0.2}]],
 bia:[[4.3,5.5,{aLx:-2.6,eL:-0.3}],[9.8,11.0,{aLx:-2.6,eL:-0.3}],[34.2,35.4,{aLx:-1.7,eL:-0.2}]]};
['leo','bia','teo'].forEach(function(n){TL[n]=TL[n].map(function(c){return {t0:c.t0,t1:c.t1,f:function(t,u){var s=c.f(t,u);
 (RX[n]||[]).forEach(function(w){if(t>=w[0]&&t<w[1]&&s.A&&t<T.YAY){s.A=Object.assign({},s.A,w[2]);s.face='happy';}});return s;}};});});
// ----- Pipoca, o rato -----
var DOGM=[-2.05,0.62],YF=0;
DG=[hold(0,0.3,[-3.0,4.0],PI/2,'stand'),mv(0.3,2.8,[[-3.0,4.0],[0,1.4],[0,0.05],C],'drun'),turnTo(2.8,3.1,C,PI,0,'sit'),
 cust(3.1,T.GO,function(t){var s={p:C,yaw:0,pose:'sit',tailF:24};if(t>T.EARS&&t<T.EARS+0.8)s.pose='hind',s.lift=S(t,T.EARS,T.EARS+0.2)*(1-S(t,T.EARS+0.6,T.EARS+0.8));
  if(t>5.6&&t<10.6)s.hz=0.2*Math.sin(t*3);if(t>11.0)s.pose='stand',s.pitch=0.1;return s;}),
 mv(T.GO,T.OUT1,[C,[0,0.05],laneP(0)],'drun',{tailF:40}),
 lap(T.OUT1,T.IN1,0,-360,'drun',{tailF:40}),
 mv(T.IN1,T.INSIDE,[laneP(-360),[0,0.05],C],'drun',{tailF:40}),
 turnTo(T.INSIDE,T.INSIDE+0.4,C,PI,0,'stand'),
 cust(T.INSIDE+0.4,T.GO2,function(t){var s={p:C,yaw:0,pose:'sit',tailF:30};if(t>19.0&&t<21.4){s.pose='hind';s.wig=1;s.lift=1;s.tailF=40;}if(t>23.4&&t<24.4)s.pose='bark';return s;}),
 mv(T.GO2,T.OUT2,[C,[0,0.05],laneP(0)],'drun',{tailF:40}),
 lap(T.OUT2,T.TIRED,0,-540,'drun',{tailF:40}),
 turnTo(T.TIRED,T.BACK,laneP(-540),yawTo(laneP(-540),laneP(-543)),yawTo(laneP(-540),laneP(-537)),'stand'),
 lap(T.BACK,32.0,-540,-468,'drun',{tailF:40}),mv(32.0,T.MEET,[laneP(-468),[-2.9,-0.35],DOGM],'drun',{tailF:40}),
 cust(T.MEET,T.ROW,function(t){var s={p:DOGM,yaw:yawTo(DOGM,DUDA_S),pose:'hind',lift:1,wig:1,tailF:44,tailA:1.2};if(t<T.MEET+0.5){s.y=0.3*Math.sin(PI*lin(t,T.MEET,T.MEET+0.5));}return s;}),
 mv(T.ROW,T.ROW+1.0,[DOGM,[-1.0,1.25],DF],'drun'),turnTo(T.ROW+1.0,T.ROW+1.2,DF,0,0,'stand'),
 cust(T.ROW+1.2,END+2,function(t){return {p:DF,yaw:0,pose:t<T.DANCE?'sit':'party',tailF:34,tailA:1.1};})];
// ----- orelhas -----
var MEARS=new THREE.Group();dog.head.add(MEARS);MEARS.position.set(0,0.2,-0.02);
[-1,1].forEach(function(s){var e=new THREE.Mesh(new THREE.CylinderGeometry(0.14,0.14,0.04,20),mat(0x9aa3ad));e.rotation.x=PI/2;e.position.set(s*0.17,0.1,0);MEARS.add(e);
 var i=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.045,20),mat(0xffa3c0));i.rotation.x=PI/2;i.position.set(s*0.17,0.1,0.005);MEARS.add(i);});
var CEARS=new THREE.Group();KIDS.duda.head.add(CEARS);CEARS.position.set(0,1.0,0);
[-1,1].forEach(function(s){var g=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.42,4),mat(0x3a3a44));g.position.set(s*0.3,0.2,0);g.rotation.y=PI/4;CEARS.add(g);
 var i=new THREE.Mesh(new THREE.ConeGeometry(0.1,0.25,4),mat(0xffa3c0));i.position.set(s*0.3,0.16,0.08);i.rotation.y=PI/4;CEARS.add(i);});
EXTRA=function(t){var k=back(lin(t,T.EARS,T.EARS+0.4));MEARS.scale.setScalar(Math.max(0.001,k));};
BURST=[[T.YAY,[DUDA_S[0]+0.3,DUDA_S[1]],1.8],[T.DANCE,[0,1.8],2.2],[T.DANCE+3,[0,1.8],2.2]];
BW=[['Gato e rato!',3.1,4.3,kp('leo',2.2,0),1],['O Pipoca é o rato!',4.3,5.5,kp('bia',2.2,0),1],['Seu rato está?',5.6,6.8,kp('duda',2.2,0),1],['Não está!',7.0,8.2,kp('teo',2.2,0),1],
 ['A que horas ele chega?',8.4,9.6,kp('duda',2.2,0),1],['Às três horas!',9.8,11.0,kp('bia',2.2,0),1],['Uma, duas... três!',11.0,12.2,kp('leo',2.2,0),1],
 ['Ei! Fechou a porta!',19.0,20.2,kp('duda',2.2,0),1],['Deixa eu entrar!',22.0,23.2,kp('duda',2.2,0),1],['Não deixa!',23.4,24.6,kp('teo',2.2,0),1],
 ['Cansei...',31.2,32.4,kp('duda',1.6,0),1],['Peguei o rato!',32.8,34.0,kp('duda',1.6,0),1],['Ele deixou, hein!',34.2,35.4,kp('bia',2.2,0),1],['Que rato fofinho!',36.0,37.2,kp('leo',2.2,0),1],
 ['Você seria gato ou rato?',50.0,54.0,kp('duda',2.9,0.4),1.35]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
function OC(a,e,D,lk){var q=a*PI/180,w=e*PI/180;return {pos:[lk[0]+D*Math.sin(q)*Math.cos(w),lk[1]+D*Math.sin(w),lk[2]+D*Math.cos(q)*Math.cos(w)],look:lk,fov:46};}
var LK=[0,1.3,-2.0];
function CK(a0,a1,e0,e1,t0,t1,D0,D1){return function(t){var u=ez(lin(t,t0,t1));return OC(lerp(a0,a1,u),lerp(e0,e1,u),lerp(D0,D1||D0,u),LK);};}
var FLW=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ARR,CK(-20,-6,60,48,0,T.ARR,16,13.4)],[T.ARR,T.GO,CK(-6,6,48,46,T.ARR,T.GO,13.4,13.0)],[T.GO,T.INSIDE+1,CK(2,0,46,50,T.GO,T.INSIDE+1,13.4,14.6)],
 [T.INSIDE+1,T.GO2,CK(0,2,50,46,T.INSIDE+1,T.GO2,14.6,13.6)],[T.GO2,T.TIRED,CK(2,0,46,50,T.GO2,T.TIRED,13.6,14.6)],[T.TIRED,T.ROW,function(t){var u=ez(lin(t,T.TIRED,T.TIRED+1.2));return OC(lerp(0,-6,u),lerp(50,46,u),lerp(14.6,13.4,u),[lerp(0,-0.8,u),1.3,-2.0]);}],
 [T.ROW,T.DANCE,function(t){return mixCam(OC(-6,46,13.4,[-0.8,1.3,-2.0]),FLW(),ez(lin(t,T.ROW,T.ROW+1.0)));}],[T.DANCE,END+2,FLW]];
EV=[[2.8,'bark'],[T.ARR+0.1,'ta'],[T.EARS,'boing'],[5.6,'knock'],[8.4,'knock'],[11.0,'count'],[T.GO,'go'],[T.IN1,'whoosh'],[T.BUMP,'bump'],[19.1,'laugh'],[20.0,'bark'],[23.6,'bark'],
 [T.GO2,'go'],[T.TIRED,'dizzy'],[T.SIT,'thud'],[T.BACK,'whoosh'],[T.MEET,'bark'],[T.MEET+0.3,'boing'],[34.5,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
