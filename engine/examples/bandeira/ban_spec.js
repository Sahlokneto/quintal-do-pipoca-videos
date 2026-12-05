// ===== Pique-Bandeira =====
makeBubs([['Pique-bandeira!',58],['Pega a bandeira e volta!',40],['Au!',90],['Colou!',80],['Descolou!',70],['Peguei!',80],['Ei! Volta aqui!',58],
 ['Pega o Pipoca!',56],['Tô tonto!',70],['Pipoca, de que time você é?',30],['Au au!',80],['Time Pipoca venceu!',44],['Revanche amanhã!',48],['E você, ia ser de qual time?',30]]);
radio.visible=false;
var T={ARR:3.0,R1:7.2,TAG:9.0,RES:12.1,R2:15.0,GRAB:17.0,SNAP:18.85,CH:20.0,CHE:26.0,PLANT:27.0,PL2:27.6,WIN:30.8,YAY:32.0,ROW:35.0,DANCE:38.0,WAVE:55.5,END:60};
var END=T.END;
var C=[0,-0.8],FA=[0,-3.55],FB=[0,1.95],FA2=[-0.38,1.95];
var LA=[-0.9,-2.2],BA=[0.9,-2.2],TB=[-0.9,0.6],DB=[0.72,0.5],PJ=[2.35,-0.8];
var TAG=[-0.35,0.0],DT=[0.25,0.3],BR=[-0.15,-0.6],GA=[-0.5,-3.3],SN=[-0.15,-1.25],LE=[-0.5,-2.0],BS=[0.6,-1.5];
var DPL=[-0.38,1.07];
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
var _a=new THREE.Vector3(),_b=new THREE.Vector3();
function handR(n){KIDS[n].aR.e.children[1].getWorldPosition(_b);return _b.clone();}
function mouthNow(){return dog.head.localToWorld(V(0,-0.12,0.46));}
// ----- Pipoca: oval em volta do campo -----
var ORX=1.9,ORZ=2.3,OW=1.275;
function ovalP(th){return [ORX*Math.sin(th),C[1]+ORZ*Math.cos(th)];}
function thAt(t){return PI/2-OW*(t-T.CH);}
function dogP(t){return dogState(t).p;}
// ----- bandeiras -----
function makeFlag(c){var g=new THREE.Group();g.rotation.order='YXZ';var p=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,1.5,8),mat(0xf3efe6));p.position.y=0.75;p.castShadow=true;g.add(p);
 var k=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),mat(0xffd23f));k.position.y=1.52;g.add(k);
 var cl=new THREE.Group();cl.position.y=1.32;g.add(cl);var cb=box(0.55,0.36,0.03,c);cb.position.x=0.29;cl.add(cb);
 var st=box(0.14,0.14,0.035,0xffffff);st.position.set(0.29,0,0);st.rotation.z=PI/4;cl.add(st);g.cloth=cl;scene.add(g);return g;}
var FLA=makeFlag(0x2f7de0),FLB=makeFlag(0xff8a1c);
// linha de giz e marcas das bases
(function(){var l=box(4.4,0.03,0.12,0xffffff);l.position.set(0,0.07,C[1]);l.castShadow=false;scene.add(l);
 [FA,FB].forEach(function(f){var r=new THREE.Mesh(new THREE.RingGeometry(0.38,0.48,28),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide}));r.rotation.x=-PI/2;r.position.set(f[0],0.07,f[1]);scene.add(r);});})();
// ----- crianças -----
var ST={leo:[-4.2,-4.0],bia:[4.2,-4.0],teo:[-4.2,3.2],duda:[4.2,3.2]};
var FIN={leo:[-1.95,2.6],teo:[-0.65,2.6],bia:[0.65,2.6],duda:[1.95,2.6]},DF=[0,3.45],STY={leo:0,bia:3,teo:2,duda:1};
function arrive(n,p,y1){return [hold(0,0.2,ST[n],yawTo(ST[n],p),'stand'),mv(0.2,2.7,[ST[n],p],'run',{face:'happy'}),turnTo(2.7,T.ARR,p,yawTo(ST[n],p),y1,'stand',{face:'happy'})];}
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
function rowEnd(n,t0,pts){return [mv(t0,t0+1.6,pts,'walk',{face:'happy'}),turnTo(t0+1.6,t0+1.9,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}),hold(t0+1.9,T.DANCE,FIN[n],0,'cheer',{face:'happy'})].concat(tail(n));}
var CHEERA=[[4.4,6.0]],TAGW=[[9.1,10.6]],WOWW=[[18.9,20.0]];
// espera parada: olha para o alvo
function look(n,p,tgt,extra){return function(t){var q=tgt(t);var s={p:p,yaw:yawTo(p,q),pose:'stand',face:'happy'};if(extra)extra(s,t);return s;};}
function center(){return C;}
var REACT=function(s,t,team){if(inW(t,CHEERA)){s.pose='cheer';s.yaw=lerpAng(s.yaw,0,0.6);}
 if(t>T.R1-0.6&&t<T.R1){s.face='focus';s.pose='none';s.pitch=0.12;s.A={aLx:-0.6,aRx:0.4,eL:-1.2,eR:-0.3};}
 if(inW(t,TAGW)){if(team==='L'){s.pose='clap';}else{s.face='wow';}}
 if(inW(t,WOWW)){s.pose='none';s.face='wow';s.A={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};}};
function KP(n){return stateOf(n,window._t||0).p;}
// Léo
var FROZ={aLx:-1.5,aRx:-2.7,aLz:-0.7,aRz:0.35,eL:-0.15,eR:-0.2,lL:-0.75};
TL.leo=arrive('leo',LA,0).concat([cust(T.ARR,T.R1,look('leo',LA,function(){return [0,0.6];},function(s,t){REACT(s,t,'A');})),
 mv(T.R1,T.TAG,[LA,[-0.8,-0.8],TAG],'run',{face:'focus'}),
 cust(T.TAG,12.4,function(t){return {p:TAG,yaw:lerpAng(yawTo([-0.8,-0.8],TAG),0.6,0.5),pose:'none',face:'wow',roll:0.04*Math.sin(t*9),A:FROZ};}),
 cust(12.4,12.9,function(t){return {p:TAG,yaw:yawTo(TAG,BR),pose:'cheer',face:'happy'};}),
 mv(12.9,14.2,[TAG,[-1.25,-0.4],[-1.25,-1.4],LA],'run',{face:'happy'}),turnTo(14.2,14.5,LA,yawTo([-1.25,-1.4],LA),0,'stand',{face:'happy'}),
 cust(14.5,18.3,function(t){var tp=stateOf('teo',t).p;var s={p:LA,yaw:t<15.8?0:yawTo(LA,tp),pose:'stand',face:t<15.8?'happy':'wow'};if(t>16.4){s.face='focus';s.pose='none';s.pitch=0.12;s.A={aLx:-0.6,aRx:0.4,eL:-1.2,eR:-0.3};}return s;}),
 mv(18.3,19.1,[LA,[-0.8,-2.35],LE],'run',{face:'focus'}),
 cust(19.1,T.CH,function(t){var s={p:LE,yaw:yawTo(LE,dogP(t)),pose:'none',face:'wow',A:{aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6}};return s;}),
 cust(T.CH,23.4,function(t){var s={p:LE,yaw:yawTo(LE,dogP(t)),pose:'none',face:'focus',pitch:0.15,A:{aLx:-1.5,aRx:-1.5,aLz:0.2,aRz:-0.2,eL:-0.3,eR:-0.3}};
  if(t>20.4&&t<21.6){s.pose='none';s.face='happy';s.A={aLx:-0.4,aRx:-2.7,aRz:0.4+0.3*Math.sin(t*10),eR:-0.3};}return s;}),
 cust(23.4,27.8,function(t){var u=S(t,23.4,23.85),d=yawTo(LE,[-0.8,-3.0]),up=S(t,27.2,27.8);var k=u*(1-up);
  return {p:LE,yaw:d,pose:'none',face:t<24.0?'focus':'tongue',pitch:1.42*k,y:0.28*k+0.25*Math.sin(PI*u)*(1-up),A:{aLx:lerp(-0.3,-2.9,u),aRx:lerp(-0.3,-2.9,u),aLz:0,aRz:0,eL:-0.1,eR:-0.1,lL:0.25*k,lR:0.25*k}};}),
 cust(27.8,T.YAY,function(t){return {p:LE,yaw:lerpAng(yawTo(LE,[-0.8,-3.0]),yawTo(LE,DPL),S(t,27.8,28.3)),pose:t<28.4?'stand':'look',face:t>T.WIN?'happy':'wow'};}),
 cust(T.YAY,T.ROW,function(t){return {p:LE,yaw:yawTo(LE,DPL),pose:t<34.2?'cheer':'laugh',face:'happy'};})
 ]).concat(rowEnd('leo',T.ROW,[LE,[-2.0,-0.9],FIN.leo]));
// Bia
TL.bia=arrive('bia',BA,0).concat([cust(T.ARR,10.6,look('bia',BA,function(t){return t<T.R1?[0,0.6]:KP('leo');},function(s,t){
  if(t>3.1&&t<4.5){s.pose='none';s.yaw=0;s.A={aLx:-0.3,aRx:-2.7,aRz:0.3+0.25*Math.sin(t*8),eR:-0.3};s.y=0.05*Math.abs(Math.sin(t*8));}else REACT(s,t,'A');})),
 mv(10.6,T.RES,[BA,[0.3,-1.4],BR],'run',{face:'focus'}),
 cust(T.RES,12.7,function(t,u){return {p:BR,yaw:yawTo(BR,TAG),pose:'none',pitch:0.2,face:'happy',A:{aLx:-0.3,aRx:-1.55,eR:-0.05}};}),
 cust(12.7,13.0,function(t){return {p:BR,yaw:yawTo(BR,TAG),pose:'cheer',face:'happy'};}),
 mv(13.0,14.4,[BR,[0.3,-1.4],BA],'run',{face:'happy'}),turnTo(14.4,14.7,BA,yawTo([0.3,-1.4],BA),0,'stand',{face:'happy'}),
 cust(14.7,17.6,look('bia',BA,function(t){return stateOf('teo',t).p;},function(s,t){if(t>16.2)s.face='wow';})),
 mv(17.6,18.8,[BA,BS],'run',{face:'focus'}),
 cust(18.8,T.CH,function(t){var s={p:BS,yaw:yawTo(BS,dogP(t)),pose:'none',face:'wow',A:{aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6}};return s;}),
 cust(T.CH,T.YAY,function(t){var d=dogP(t),s={p:BS,yaw:yawTo(BS,d),pose:'none',face:'focus',pitch:0.12,A:{aLx:-1.4,aRx:-1.4,aLz:0.2,aRz:-0.2,eL:-0.4,eR:-0.4}};
  if(t>24.8&&t<25.6){var u=Math.sin(PI*lin(t,24.8,25.6));s.yaw=yawTo(BS,[1.9,-1.4]);s.pitch=0.7*u;s.A={aLx:-1.6-0.6*u,aRx:-1.6-0.6*u,eL:-0.1,eR:-0.1};}
  if(t>=25.6&&t<26.6){s.pose='laugh';s.face='tongue';}
  if(t>=T.CHE+0.4){s.yaw=yawTo(BS,DPL);s.pose='look';s.face='happy';s.pitch=0;s.A=null;}
  if(t>=T.WIN&&t<T.WIN+1.2){s.pose='none';s.yaw=lerpAng(yawTo(BS,DPL),0,0.5);s.A={aLx:-0.3,aRx:-2.7,aRz:0.3+0.25*Math.sin(t*8),eR:-0.3};}
  return s;}),
 cust(T.YAY,T.ROW+0.2,function(t){return {p:BS,yaw:yawTo(BS,DPL),pose:t<34.0?'cheer':'clap',face:'happy'};})
 ]).concat(rowEnd('bia',T.ROW+0.2,[BS,[0.85,0.0],[1.05,2.1],FIN.bia]));
// Teo
TL.teo=arrive('teo',TB,PI).concat([cust(T.ARR,T.R2,look('teo',TB,function(t){return (t<T.R1||t>14.4)?C:stateOf('leo',t).p;},function(s,t){
  if(t>4.5&&t<6.2){s.pose='none';s.yaw=yawTo(TB,[0.6,2.5]);s.A={aLx:-0.3,aRx:-2.6,aRz:0.3,eR:-0.3};}else REACT(s,t,'L');})),
 mv(T.R2,T.GRAB,[TB,[-1.65,-0.4],[-1.65,-2.7],GA],'run',{face:'focus'}),
 cust(T.GRAB,17.5,function(t,u){return {p:GA,yaw:yawTo(GA,FA),pose:'none',face:'happy',pitch:0.3*Math.sin(PI*u),A:{aLx:-0.3,aRx:lerp(-1.5,-2.3,u),eR:-0.3}};}),
 mv(17.5,T.SNAP,[GA,[-0.1,-2.45],SN],'run',{face:'happy',A:{aRx:-2.3,eR:-0.35,aRz:0.1}}),
 cust(T.SNAP,T.CH,function(t){var s={p:SN,yaw:lerpAng(0.15,yawTo(SN,dogP(t)),S(t,T.SNAP,19.3)),pose:'none',face:'wow',A:{aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6}};
  if(t<19.0){s.A={aRx:lerp(-2.3,-1.0,lin(t,T.SNAP,19.0)),aLx:-0.2,eR:-0.3};}return s;}),
 cust(T.CH,25.2,function(t){var s={p:SN,yaw:yawTo(SN,dogP(t)),pose:'stand',face:'focus',A:{aLx:-1.2,aRx:-1.2,aLz:0.3,aRz:-0.3}};
  if(t>23.8){s.face='wow';s.roll=0.12*Math.sin(t*7);}return s;}),
 cust(25.2,31.6,function(t){var u=S(t,25.2,25.5);var s={p:SN,yaw:yawTo(SN,dogP(25.2))+(t<25.5?0:0.25*Math.sin(t*3)),pose:'sitg',face:t<30.8?'wow':'happy',y:0.55*(1-u)};
  s.roll=0.08*Math.sin(t*5)*(1-S(t,27.5,28.0));if(t>28.0)s.yaw=lerpAng(yawTo(SN,dogP(25.2)),yawTo(SN,DPL),S(t,28.0,28.5));return s;}),
 cust(31.6,T.ROW,function(t){var s={p:SN,yaw:yawTo(SN,DPL),pose:t<33.2?'cheer':'stand',face:'happy'};
  if(t>=33.2&&t<34.8){s.pose='none';s.yaw=lerpAng(yawTo(SN,DPL),0,0.6);s.A={aLx:-0.2,aRx:-2.8,aRz:0.2,eR:-0.1};}return s;})
 ]).concat(rowEnd('teo',T.ROW,[SN,[-1.05,0.3],[-1.1,2.1],FIN.teo]));
// Duda
TL.duda=arrive('duda',DB,PI).concat([cust(T.ARR,7.8,look('duda',DB,function(t){return t<T.R1?C:KP('leo');},function(s,t){REACT(s,t,'L');})),
 mv(7.8,T.TAG,[DB,[0.6,0.4],DT],'run',{face:'focus'}),
 cust(T.TAG,10.8,function(t){var s={p:DT,yaw:yawTo(DT,TAG),pose:'none',face:'happy',pitch:0.15,A:{aLx:-0.3,aRx:-1.55,eR:-0.05}};if(t>9.5){s.pose='laugh';s.face='tongue';s.pitch=0;s.A=null;}return s;}),
 mv(10.8,11.8,[DT,[0.75,0.2],DB],'walk',{face:'happy'}),
 cust(11.8,T.CH,look('duda',DB,function(t){return t<15?C:stateOf('teo',t).p;},function(s,t){REACT(s,t,'L');if(t>=T.SNAP)s.yaw=yawTo(DB,dogP(t));})),
 cust(T.CH,T.YAY,function(t){var d=dogP(t),s={p:DB,yaw:yawTo(DB,d),pose:'stand',face:'focus',A:{aLx:-1.2,aRx:-1.2,aLz:0.3,aRz:-0.3}};
  if(t>20.1&&t<20.9){var u=Math.sin(PI*lin(t,20.1,20.9));s.yaw=yawTo(DB,[1.0,1.35]);s.pose='none';s.pitch=0.6*u;s.A={aLx:-1.6-0.5*u,aRx:-1.6-0.5*u,eL:-0.1,eR:-0.1};}
  if(t>=20.9&&t<22.2){s.pose='laugh';s.face='tongue';}
  if(t>=T.CHE+0.4){s.yaw=yawTo(DB,DPL);s.pose='look';s.face='happy';s.A=null;}
  if(t>=28.2&&t<29.6){s.pose='none';s.face='happy';s.A={aLx:-0.4,aRx:-1.3,aRz:-0.2,eR:-0.6};}
  return s;}),
 cust(T.YAY,T.ROW,function(t){return {p:DB,yaw:yawTo(DB,DPL),pose:t<34.0?'cheer':'laugh',face:'happy'};})
 ]).concat(rowEnd('duda',T.ROW,[DB,[2.0,1.4],FIN.duda]));
// ----- Pipoca -----
var J0=[2.0,-0.45],J1=[0.25,-0.45],O0=ovalP(PI/2),OE=ovalP(thAt(T.CHE));
DG=[hold(0,0.3,[5,1.5],-2.0,'stand'),mv(0.3,2.8,[[5,1.5],PJ],'drun'),turnTo(2.8,3.1,PJ,-1.8,-PI/2,'sit'),
 cust(3.1,17.9,function(t){var s={p:PJ,yaw:-PI/2,pose:'sit',tailF:24};
  if(t>6.3&&t<7.1)s.pose='bark';
  if(t>T.TAG&&t<9.8){s.pose='bark';}
  s.yaw=lerpAng(-PI/2,yawTo(PJ,t<T.R1?C:(t<T.R2?KP('leo'):KP('teo'))),0.6);return s;}),
 mv(17.9,18.55,[PJ,J0],'drun',{tailF:40}),
 cust(18.55,19.15,function(t,u){return {p:L2(J0,J1,u),yaw:-PI/2,pose:'stand',y:0.85*Math.sin(PI*u),pitch:-0.45+0.9*u,legs:[-0.9,-0.9,0.9,0.9],tailF:40,tailA:1.1};}),
 mv(19.15,T.CH,[J1,[1.2,-0.3],O0],'drun',{tailF:40}),
 cust(T.CH,T.CHE,function(t){var th=thAt(t),p=ovalP(th),q=ovalP(th-0.05);var lp=t*26;
  return {p:p,yaw:Math.atan2(q[0]-p[0],q[1]-p[1]),pose:'drun',tailF:44,tailA:1.1};}),
 mv(T.CHE,26.8,[OE,[0.15,0.55],DPL],'drun',{tailF:40}),turnTo(26.8,T.PLANT,DPL,yawTo([0.15,0.55],DPL),0,'stand'),
 cust(T.PLANT,T.PL2,function(t,u){return {p:DPL,yaw:0,pose:'stand',pitch:0.35*Math.sin(PI*u),hx:0.3*Math.sin(PI*u),tailF:40};}),
 cust(T.PL2,T.ROW,function(t){var s={p:DPL,yaw:0,pose:'sit',tailF:30,tailA:1.0};if(t>29.8&&t<30.6)s.pose='bark';
  if(t>=T.YAY&&t<34.6){s.pose='hind';s.lift=S(t,T.YAY,T.YAY+0.3);s.wig=1;s.tailF=40;}return s;}),
 mv(T.ROW,T.ROW+0.9,[DPL,[0.38,1.3],[0.32,2.4],DF],'drun'),turnTo(T.ROW+0.9,T.ROW+1.1,DF,PI,0,'stand'),
 cust(T.ROW+1.1,END+2,function(t){return {p:DF,yaw:0,pose:t<T.DANCE?'sit':'party',tailF:34,tailA:1.1};})];
// ----- objetos por quadro -----
var SNAPS={};
function snapAt(key,tt,fn){if(SNAPS[key])return SNAPS[key];var t0=window._t;
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,tt),tt);});applyDog(tt);scene.updateMatrixWorld(true);SNAPS[key]=fn().clone();
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,t0),t0);});applyDog(t0);scene.updateMatrixWorld(true);return SNAPS[key];}
function flagInMouth(){var y=dog.root.rotation.y,m=mouthNow();return {p:m.add(V(Math.cos(y)*0.55,-0.05,-Math.sin(y)*0.55)),y:y};}
EXTRA=function(t){
 FLB.position.set(FB[0],0.05,FB[1]);FLB.rotation.set(0,0,0);FLB.cloth.rotation.y=0.25*Math.sin(t*5);
 FLA.cloth.rotation.y=0.25*Math.sin(t*5+1);
 if(t<T.GRAB+0.25){FLA.position.set(FA[0],0.05,FA[1]);FLA.rotation.set(0,0,0);}
 else if(t<T.SNAP-0.05){var h=handR('teo').add(V(0,-0.45,0));var g0=V(FA[0],0.05,FA[1]);FLA.position.copy(t<T.GRAB+0.45?g0.lerp(h,S(t,T.GRAB+0.25,T.GRAB+0.45)):h);FLA.rotation.set(0,dogState(0)?0:0,0);}
 else if(t<T.PLANT+0.1){var f=flagInMouth();if(t<T.SNAP+0.1){var h0=snapAt('h0',T.SNAP-0.05,function(){return handR('teo').add(V(0,-0.45,0));});var u=S(t,T.SNAP-0.05,T.SNAP+0.1);FLA.position.copy(h0.clone().lerp(f.p,u));FLA.rotation.set(0,f.y,u*PI/2);}
  else{FLA.position.copy(f.p);FLA.rotation.set(0,f.y,PI/2);}FLA.cloth.rotation.y=0.5*Math.sin(t*14);}
 else{var f0=snapAt('f0',T.PLANT+0.1,function(){return flagInMouth().p;});var u2=S(t,T.PLANT+0.1,T.PL2);
  FLA.position.copy(f0.clone().lerp(V(FA2[0],0.05,FA2[1]),u2));FLA.rotation.set(0,0,(1-u2)*PI/2);}
};
BURST=[[T.YAY,[DPL[0],DPL[1]],1.6],[T.DANCE,[0,2.0],2.2],[T.DANCE+3,[0,2.0],2.2]];
BW=[['Pique-bandeira!',3.2,4.4,kp('bia',2.2,0),1],['Pega a bandeira e volta!',4.6,6.2,kp('teo',2.2,0),1.25],['Au!',6.3,7.1,dp(1.3,0),0.8],
 ['Colou!',9.3,10.5,kp('duda',2.2,0),1],['Descolou!',12.2,13.3,kp('bia',2.2,0),1],['Peguei!',17.2,18.2,kp('teo',2.2,0),1],['Ei! Volta aqui!',19.2,20.4,kp('teo',2.2,0),1],
 ['Pega o Pipoca!',20.4,21.6,kp('leo',2.2,0),1],['Tô tonto!',25.5,26.7,kp('teo',1.5,0),1],['Pipoca, de que time você é?',28.2,29.7,kp('duda',2.2,0),1.3],['Au au!',29.8,30.6,dp(1.2,0),0.8],
 ['Time Pipoca venceu!',30.8,32.0,kp('bia',2.2,0),1.1],['Revanche amanhã!',33.4,34.6,kp('teo',2.2,0),1.1],['E você, ia ser de qual time?',49.5,53.5,kp('duda',2.9,-0.4),1.35]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
var EXF=[[-1.9,-3.6],[2.2,-3.6],[-1.9,1.95],[2.2,1.95]];
function GC(t){var a=lerp(10,4,lin(t,T.ARR,T.CHE));var w=0.5-0.3*S(t,T.CH-0.5,T.CH+0.5)*(1-S(t,T.CHE+1.5,T.CHE+2.5));return mixCam(frameC(ALL,a,50,46,0.03,EXF),frameC(ALL,a,50,46,0.03,EXF,1.45),w);}
var FLW=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.YAY+2,GC],[T.YAY+2,T.DANCE,function(t){return mixCam(GC(t),FLW(),ez(lin(t,T.ROW,T.ROW+2.0)));}],[T.DANCE,END+2,FLW]];
EV=[[2.8,'bark'],[3.2,'ta'],[6.3,'whistle'],[T.R1,'whoosh'],[T.TAG,'freeze'],[10.6,'whoosh'],[T.RES,'unfreeze'],[T.R2,'whoosh'],[T.GRAB,'pop'],[18.55,'boing'],[T.SNAP,'pop'],[19.2,'huh'],
 [T.CH,'whoosh'],[20.2,'whoosh'],[23.6,'thud'],[24.8,'whoosh'],[25.3,'dizzy'],[T.PLANT+0.3,'pop'],[29.8,'bark'],[T.WIN,'ta'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
