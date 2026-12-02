// ===== Seu Lobo =====
makeBubs([['Vamos brincar de seu lobo!',36],['O Pipoca é o lobo!',50],['Vamos passear no bosque...',34],['Seu lobo está?',60],['Tô tomando banho!',50],
 ['Tô pondo o chapéu!',48],['Tô pondo os óculos!',46],['Que lobo chique!',56],['Tô pronto!',80],['Lambida de lobo!',52],['Socorro, cócegas!',50],['O lobo mais fofo do mundo!',40]]);
radio.visible=false;
var C=[0,0.3];
(function(){var r=new THREE.Mesh(new THREE.TorusGeometry(1.6,0.05,6,60),new THREE.MeshStandardMaterial({color:col(0xffffff),roughness:0.9}));r.rotation.x=PI/2;r.position.set(C[0],0.13,C[1]);scene.add(r);
 for(var i=0;i<14;i++){var a=i/14*2*PI+0.2,rr=3.4+0.3*Math.sin(i*2.3),f=new THREE.Group();f.position.set(C[0]+Math.sin(a)*rr,0,C[1]+Math.cos(a)*rr);scene.add(f);
  var st=box(0.06,0.35,0.06,0x2f9e5b);st.position.y=0.17;f.add(st);var fl=box(0.24,0.08,0.24,[0xff5d8f,0xffd23f,0xffffff,0xc39bff][i%4]);fl.position.y=0.38;f.add(fl);var md=box(0.1,0.1,0.1,0xffb000);md.position.y=0.43;f.add(md);}})();
var T={ARR:3.0,ASK:3.2,V1:6.2,S1:10.4,Q1:10.6,A1:12.0,V2:15.0,S2:19.0,Q2:19.2,A2:20.6,HAT:21.0,V3:23.0,S3:27.0,Q3:27.2,A3:28.6,GLS:29.0,CHIC:30.4,
 V4:32.2,S4:35.4,Q4:35.6,READY:37.0,RUN:38.4,CATCH:43.0,STOP:43.5,LICK:43.6,TICK:45.2,ROW:47.0,YAY:48.6,DANCE:49.2,WAVE:55.5,END:60};
var END=T.END;
function trk(K){return function(t){if(t<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(t<K[i][0]){var u=(t-K[i-1][0])/(K[i][0]-K[i-1][0]);return lerp(K[i-1][1],K[i][1],K[i][2]?ez(u):u);}return K[K.length-1][1];};}
// fase da roda (passeios com início e fim suaves)
var PH=trk([[T.V1,0],[T.S1,2.2,1],[T.V2,2.2],[T.S2,4.4,1],[T.V3,4.4],[T.S3,6.6,1],[T.V4,6.6],[T.S4,8.0,1]]);
var CH=trk([[T.RUN,0],[39.2,0.35],[T.CATCH,4.6],[T.STOP,4.75]]);
var RR=trk([[T.RUN,1.6],[39.4,2.3,1]]);
var B4={leo:0,bia:PI/2,teo:PI,duda:1.5*PI};
function ang(n,t){return B4[n]+PH(t)+CH(t);}
function ringP(a,r){return [C[0]+Math.sin(a)*r,C[1]+Math.cos(a)*r];}
function moving(t){return (PH(t+0.1)-PH(t-0.1))/0.2;}
var ASKER=[[T.Q1,T.A1,'teo'],[T.Q2,T.A2,'bia'],[T.Q3,T.A3,'leo'],[T.Q4,T.READY,'duda']];
var LAUGHW=[[13.4,14.8],[30.4,32.0],[T.LICK+0.4,T.ROW]];
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
var STY={leo:0,bia:3,teo:2,duda:1};
function ring(n,t){var a=ang(n,t),p=ringP(a,RR(t)),q=ringP(a+0.05,RR(t)),tg=Math.atan2(q[0]-p[0],q[1]-p[1]),ctr=yawTo(p,C),v=moving(t),s;
 if(t<T.RUN){var w=clamp(Math.abs(v)/0.25,0,1);s={p:p,yaw:lerpAng(ctr,tg,w),pose:w>0.3?'walk':'stand',face:'happy'};
  if(w>0.3){var sw=Math.sin(t*11);s.A={aLx:-0.6*sw,aRx:0.6*sw,eL:-0.4,eR:-0.4};s.pose='walk';}
  ASKER.forEach(function(q){if(q[2]===n&&t>=q[0]-0.1&&t<q[1]){s.pose='none';s.pitch=0.15;s.face='happy';s.A={aLx:-1.2,aRx:-1.2,aLz:0.55,aRz:-0.55,eL:-1.6,eR:-1.6};}});
  if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';}
  if(t>=T.HAT&&t<22.6&&n!=='bia'){s.pose='clap';}
  if(t>=T.READY&&t<T.RUN){s.pose='none';s.face='wow';s.A={aLx:-2.7,aRx:-2.7,aLz:-0.4,aRz:0.4};s.y=0.1*Math.abs(Math.sin(t*12));}
  return s;}
 // correria
 var spd=(CH(t+0.05)-CH(t-0.05))/0.1;
 if(t<T.STOP+0.1){s={p:p,yaw:tg,pose:spd>0.5?'run':'walk',face:(Math.floor(t*2.5+B4[n])%2)?'tongue':'wow'};if(n==='teo'&&t>42.3)s.face='wow';return s;}
 return null;}
// ----- crianças -----
var STARTS={leo:[1.2,4.8],bia:[4.6,0.9],teo:[-1.0,-4.4],duda:[-4.6,0.0]};
var PSTOP={};['leo','bia','teo','duda'].forEach(function(n){PSTOP[n]=ringP(ang(n,T.STOP+0.2),2.3);});
var FX=[-1.95,-0.65,0.65,1.95],FIN={},DF=[0,1.9];
(function(){var ns=['leo','bia','teo','duda'].map(function(n){return [n,PSTOP[n]];});ns.sort(function(a,b){return a[1][0]-b[1][0];});ns.forEach(function(e,i){FIN[e[0]]=[FX[i],0.3];});})();
function dogP(t){return dogState(t).p;}
function tailK(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
['leo','bia','teo','duda'].forEach(function(n){var s0=STARTS[n],p3=ringP(B4[n],1.6),ps=PSTOP[n];
 var c=[hold(0,0.2,s0,yawTo(s0,p3),'stand'),mv(0.2,2.7,[s0,p3],'run',{face:'happy'}),turnTo(2.7,3.0,p3,yawTo(s0,p3),yawTo(p3,C),'stand',{face:'happy'}),
  cust(3.0,T.STOP+0.1,function(t){var s=ring(n,t);
   if(t<T.V1){if((n==='bia'&&t>=3.1&&t<4.7)||(n==='leo'&&t>=4.7&&t<6.0)){s.pose='none';s.A={aRx:-2.7,aRz:0.25,eR:-0.2,aLx:-0.3};}
    if(n==='leo'&&t>=4.7&&t<6.0){s.A={aRx:-1.5,aRz:0.0,eR:-0.1,aLx:-0.2};}}
   return s;})];
 if(n==='teo'){var y0=yawTo(ps,C);
  c=c.concat([cust(T.STOP+0.1,T.STOP+0.55,function(t,u){return {p:ps,yaw:yawTo(ps,dogP(t)),pose:'none',y:lerp(0,GROUND_Y,u*u),sit:u,pitch:-0.25*u,face:'wow',A:{aLx:-2.6,aRx:-2.6,aLz:-0.5,aRz:0.5}};}),
   cust(T.STOP+0.55,T.ROW-0.2,function(t){return {p:ps,yaw:yawTo(ps,dogP(t)),pose:'sitg',face:'tongue',y:0.03*Math.abs(Math.sin(t*12)),roll:0.08*Math.sin(t*9),A:{aLx:-1.0,aRx:-1.0,eL:-1.1,eR:-1.1}};}),
   cust(T.ROW-0.2,T.ROW+0.4,function(t,u){return {p:ps,yaw:yawTo(ps,FIN[n]),pose:'walk',y:lerp(GROUND_Y,0,S(u,0,0.7)),sit:1-S(u,0,0.7),face:'happy'};}),
   mv(T.ROW+0.4,T.ROW+2.0,[ps,FIN[n]],'walk',{face:'happy'})]);}
 else{c=c.concat([cust(T.STOP+0.1,T.ROW,function(t){var d=stateOf('teo',t).p;var s={p:ps,yaw:lerpAng(ang(n,T.STOP)+PI/2,yawTo(ps,d),S(t,T.STOP+0.1,T.STOP+0.5)),pose:'look',face:'wow'};
   if(t>T.LICK+0.4){s.pose='laugh';s.face='tongue';}return s;}),mv(T.ROW,T.ROW+2.0,[ps,FIN[n]],'walk',{face:'happy'})]);}
 c=c.concat([turnTo(T.ROW+2.0,T.ROW+2.3,FIN[n],yawTo(ps,FIN[n]),0,'stand',{face:'happy'}),hold(T.ROW+2.3,T.DANCE,FIN[n],0,'cheer',{face:'happy'})]).concat(tailK(n));
 TL[n]=c;});
// ----- Pipoca -----
var d0=[-3.8,3.6];
var GAP=trk([[T.RUN,0.8],[39.6,0.85],[T.CATCH,0.38],[T.STOP,0.3]]);
function dogRun(t){var a=ang('teo',t)-GAP(t),r=lerp(0,2.3,S(t,T.RUN+0.1,39.6));return ringP(a,r);}
var DPC=null;
function answering(t){return ASKER.some(function(q){return t>=q[1]&&t<q[1]+1.6;});}
DG=[hold(0,0.4,d0,yawTo(d0,C),'stand'),mv(0.4,2.8,[d0,[-1.2,1.6],C],'drun'),turnTo(2.8,3.1,C,yawTo([-1.2,1.6],C),0,'sit'),
 cust(3.1,T.RUN,function(t){var s={p:C,yaw:0.35*Math.sin(t*0.6),pose:'sit',tailF:24};
  if(t>=4.8&&t<6.2)return {p:C,yaw:0,pose:'hind',wig:1,lift:S(t,4.8,5.1)*(1-S(t,5.9,6.2)),tailF:36};
  if(answering(t)){s.pose='bark';s.yaw=0;}
  if(t>=12.2&&t<14.8){s.pose='stand';s.roll=0.35*Math.sin(t*22)*(1-S(t,14.2,14.8));s.yaw=0;s.tailF=40;}
  if(t>=T.READY-0.2&&t<T.RUN)return {p:C,yaw:0,pose:'hind',wig:1,lift:S(t,T.READY-0.2,T.READY+0.1),tailF:40,tailA:1.2};
  return s;}),
 cust(T.RUN,T.STOP,function(t){var p=dogRun(t),q=dogRun(t+0.05);var yw=Math.hypot(q[0]-p[0],q[1]-p[1])>0.004?Math.atan2(q[0]-p[0],q[1]-p[1]):0;return {p:p,yaw:yw,pose:'drun',tailF:40,tailA:1.2};}),
 cust(T.STOP,T.ROW,function(t){var p=dogRun(T.STOP),tp=PSTOP.teo;return {p:p,yaw:yawTo(p,tp),pose:'hind',lift:S(t,T.STOP,T.STOP+0.3),wig:1,tailF:44,tailA:1.3,hx:0.6+0.35*Math.sin(t*16)};})];
(function(){var p=dogRun(T.STOP);DG.push(mv(T.ROW,T.ROW+1.6,[p,[p[0]*0.5,1.2],DF],'drun'),turnTo(T.ROW+1.6,T.ROW+1.9,DF,0,0,'stand'),hold(T.ROW+1.9,END+2,DF,0,'party'));})();
// ----- chapéu, óculos, bolhas de sabão -----
var HAT=new THREE.Group();dog.head.add(HAT);HAT.position.set(0,0.2,0);
(function(){var a=box(0.5,0.05,0.45,0x6b3fa0);HAT.add(a);var b=box(0.3,0.28,0.28,0x6b3fa0);b.position.y=0.16;HAT.add(b);var c=box(0.32,0.07,0.3,0xffd23f);c.position.y=0.05;HAT.add(c);})();
var GLS=new THREE.Group();dog.head.add(GLS);GLS.position.set(0,0.07,0.215);
(function(){[-1,1].forEach(function(s){var l=box(0.15,0.11,0.03,0x15171c);l.position.x=s*0.11;GLS.add(l);});var br=box(0.1,0.03,0.03,0x15171c);GLS.add(br);
 [-1,1].forEach(function(s){var h=box(0.03,0.03,0.25,0x15171c);h.position.set(s*0.2,0.02,-0.12);GLS.add(h);});})();
var SOAP=[];for(var i=0;i<10;i++){var m=new THREE.Mesh(new THREE.SphereGeometry(0.1+0.04*(i%3),12,8),new THREE.MeshStandardMaterial({color:0xcfefff,transparent:true,opacity:0.55,roughness:0.1}));m.castShadow=false;scene.add(m);SOAP.push(m);}
EXTRA=function(t){var hs=t<T.HAT?0:back((t-T.HAT)/0.3);HAT.scale.setScalar(Math.max(0.001,Math.min(hs,1.15)));HAT.visible=t>=T.HAT;
 var gs=t<T.GLS?0:back((t-T.GLS)/0.3);GLS.scale.setScalar(Math.max(0.001,Math.min(gs,1.15)));GLS.visible=t>=T.GLS;
 var dp_=dog.root.position;SOAP.forEach(function(m,i){var q=t-12.1-i*0.12;if(q<0||q>2.6){m.visible=false;return;}m.visible=true;var a=i*2.4+q*0.8;
  m.position.set(dp_.x+Math.sin(a)*(0.35+0.1*q),0.5+q*0.55+0.1*Math.sin(q*4+i),dp_.z+Math.cos(a)*(0.35+0.1*q));m.scale.setScalar(Math.max(0.001,Math.min(1,q*4)*(1-S(q,2.2,2.6))));});};
BURST=[[T.YAY,[0,1.0],2.0],[T.DANCE+2,[0,0.6],2.2],[T.DANCE+4.5,[0,0.6],2.2]];
BW=[['Vamos brincar de seu lobo!',3.2,4.6,kp('bia',2.9,0),1],['O Pipoca é o lobo!',4.8,6.1,kp('leo',2.9,0),1],['Vamos passear no bosque...',6.6,9.0,kp('duda',2.9,0),1],
 ['Seu lobo está?',T.Q1,T.A1,kp('teo',2.9,0),1],['Tô tomando banho!',T.A1,13.6,dp(1.4),0.9],
 ['Seu lobo está?',T.Q2,T.A2,kp('bia',2.9,0),1],['Tô pondo o chapéu!',T.A2,22.2,dp(1.7),0.9],
 ['Seu lobo está?',T.Q3,T.A3,kp('leo',2.9,0),1],['Tô pondo os óculos!',T.A3,30.2,dp(1.7),0.9],['Que lobo chique!',T.CHIC,31.8,kp('duda',2.9,0),1],
 ['Seu lobo está?',T.Q4,36.9,kp('duda',2.9,0),1],['Tô pronto!',T.READY,38.4,dp(2.2),0.9],
 ['Lambida de lobo!',T.LICK,45.0,dp(2.0),0.9],['Socorro, cócegas!',T.TICK,46.8,kp('teo',2.0,0),1],['O lobo mais fofo do mundo!',50.0,54.0,kp('leo',2.9,0.6),1]];
function ORB(a0,a1,e0,e1,t0,t1,fov,m){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),fov||44,m||0.06,null,1.3);};}
var FL=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ASK,ORB(-30,-15,56,56,0,T.ASK)],
 [T.ASK,T.V1,ORB(-15,0,56,54,T.ASK,T.V1)],
 [T.V1,T.A1,ORB(0,20,54,58,T.V1,T.A1)],
 [T.A1,T.V2,ORB(20,10,58,54,T.A1,T.V2)],
 [T.V2,T.A2,ORB(10,-15,54,58,T.V2,T.A2)],
 [T.A2,T.V3,ORB(-15,-5,58,54,T.A2,T.V3)],
 [T.V3,T.A3,ORB(-5,15,54,58,T.V3,T.A3)],
 [T.A3,T.V4,ORB(15,0,58,54,T.A3,T.V4)],
 [T.V4,T.RUN,ORB(0,0,54,50,T.V4,T.RUN)],
 [T.RUN,T.STOP,ORB(0,170,52,46,T.RUN,T.STOP)],
 [T.STOP,T.ROW,ORB(170,192,44,38,T.STOP,T.ROW)],
 [T.ROW,48.3,ORB(192,350,38,28,T.ROW,48.3)],
 [48.3,T.DANCE,function(t){return mixCam(frameC(ALL,350,28,44,0.06,null,1.3),FL(),ez(lin(t,48.3,T.DANCE)));}],
 [T.DANCE,END+2,FL]];
EV=[[2.8,'bark'],[T.ASK,'ta'],[4.8,'bark'],[T.S1,'stop'],[T.Q1,'ask'],[T.A1,'bark'],[12.2,'bubbles'],[13.4,'laugh'],[T.S2,'stop'],[T.Q2,'ask'],[T.A2,'bark'],[T.HAT,'pop'],
 [T.S3,'stop'],[T.Q3,'ask'],[T.A3,'bark'],[T.GLS,'pop'],[T.CHIC,'laugh'],[T.S4,'stop'],[T.Q4,'ask'],[T.READY,'ready'],[T.RUN,'run'],[T.STOP,'thud'],[T.LICK,'laugh'],[T.TICK,'laugh'],[T.YAY,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
