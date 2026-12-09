// ----- Torre de Blocos -----
var TWX=0,TWZ=-0.7,BH=0.3,BWD=0.55,NB=7;
var BCOL=[0x4a8cff,0xff6fae,0xff9a2e,0x3ccf6e,0xffd166,0xb388ff,0xff6b6b];
var BLK=[];
(function(){for(var i=0;i<NB;i++){var g=new THREE.Group();var b=box(BWD,BH,BWD,BCOL[i]);g.add(b);
  // pinos de peça de montar em cima
  for(var a=0;a<2;a++)for(var c=0;c<2;c++){var s=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.06,12),mat(BCOL[i]));s.position.set(-0.13+0.26*a,BH/2+0.03,-0.13+0.26*c);g.add(s);}
  g.visible=false;scene.add(g);BLK.push(g);}
 // caixote de blocos atrás da turma (decoração)
 var cr=new THREE.Group();cr.position.set(0,0,-3.0);scene.add(cr);
 var cb=box(1.6,0.5,0.8,0xc8935a);cb.position.y=0.25;cr.add(cb);
 [0x4a8cff,0xff6fae,0xff9a2e,0x3ccf6e,0xffd166].forEach(function(c,i){var b=box(0.35,0.2,0.35,c);b.position.set(-0.6+i*0.3,0.55,(i%2)*0.15-0.07);b.rotation.y=i*0.5;cr.add(b);});
 // tapetinho embaixo da torre
 var mt=new THREE.Mesh(new THREE.CylinderGeometry(0.75,0.75,0.03,28),mat(0xfff3c4));mt.position.set(TWX,0.015,TWZ);mt.receiveShadow=true;scene.add(mt);})();
var T={P0:5.6,P1:8.6,P2:11.6,P3:14.6,P4:17.6,P5:21.4,P6:24.4,WOB:19.6,DOGGO:27.2,TF:29.9,SHAKE:35.0,RB:37.0,PICK:43.2,LIFT:44.4,UP:45.2,DROPB:45.6,DOWN:46.4,YAY:47.3,DANCE:48.8,WAVE:55.5,END:60};
var END=T.END;
var KP={leo:[-1.85,-0.3],bia:[-1.25,-1.6],teo:[1.25,-1.6],duda:[1.85,-0.3]};
var K0={leo:[-3.6,-5.0],bia:[-1.3,-5.6],teo:[1.3,-5.6],duda:[3.6,-5.0]};
var SPL=[-0.78,-0.7],SPR=[0.78,-0.7];
var STY={leo:0,bia:3,teo:2,duda:1};
// colocações: [criança, início, bloco]
var PL=[['leo',T.P0,0],['bia',T.P1,1],['teo',T.P2,2],['duda',T.P3,3],['leo',T.P4,4],['bia',T.P5,5],['teo',T.P6,6]];
var TT=[];PL.forEach(function(p){TT[p[2]]=p[1]+1.7;});
var HOLDA={aLx:-1.2,aRx:-1.2,aLz:0.3,aRz:-0.3,eL:-0.5,eR:-0.5};
function spotOf(n){return (n==='leo'||n==='bia')?SPL:SPR;}
function faceYaw(n){return (n==='leo'||n==='bia')?PI/2:-PI/2;}
function placeClips(n,tg,i){var p=KP[n],s=spotOf(n),fy=faceYaw(n),tt=tg+1.7,hi=i>=5,c=[];
 c.push(mv(tg,tg+1.0,[p,s],'walk',{face:'happy',A:HOLDA}));
 c.push(turnTo(tg+1.0,tg+1.25,s,yawTo(p,s),fy,'stand',{face:'focus',A:HOLDA}));
 c.push(cust(tg+1.25,tt+0.5,function(t){var u=ez(lin(t,tt-0.4,tt)),v=ez(lin(t,tt+0.1,tt+0.5)),up=hi?(i===6?-2.7:-2.4):-1.9;
  var ax=lerp(lerp(-1.2,up,u),-0.3,v),y=0;if(i===6)y=0.28*Math.sin(PI*lin(t,tt-0.45,tt+0.25));
  return {p:s,yaw:fy,pose:'none',y:y,A:{aLx:ax,aRx:ax,aLz:0.3,aRz:-0.3,eL:lerp(-0.5,-0.1,u),eR:lerp(-0.5,-0.1,u)},face:t<tt?'focus':'happy'};}));
 c.push(turnTo(tt+0.5,tt+0.75,s,fy,yawTo(s,p),'stand',{face:'happy'}));
 c.push(mv(tt+0.75,tt+1.75,[s,p],'walk',{face:'happy'}));
 c.push(turnTo(tt+1.75,tt+2.0,p,yawTo(s,p),0,'stand',{face:'happy'}));
 return {t0:tg,t1:tt+2.0,c:c};}
// reações [t0,t1,pose,rosto]
var RE={
 leo:[[3.0,4.4,'clap','happy'],[10.6,11.8,'clap','happy'],[23.4,24.4,'look','focus'],[26.4,27.6,'cheer','happy'],[28.8,29.9,'look','wow'],[29.9,31.6,'look','wow'],[31.6,35.0,'laugh','tongue'],[35.0,35.6,'stand','happy']],
 bia:[[4.5,5.6,'clap','happy'],[13.6,14.7,'cheer','happy'],[17.0,17.6,'stand','happy'],[19.7,21.3,'look','wow'],[26.4,27.6,'clap','happy'],[28.8,29.9,'look','wow'],[29.9,31.6,'look','wow'],[31.6,35.0,'laugh','tongue'],[35.6,36.8,'clap','happy'],[41.3,42.6,'clap','happy']],
 teo:[[3.0,4.4,'stand','happy'],[7.6,8.8,'clap','happy'],[16.6,17.6,'cheer','happy'],[19.7,21.5,'look','wow'],[28.8,29.9,'look','wow'],[29.9,31.6,'look','wow'],[31.6,35.0,'laugh','tongue'],[35.6,36.8,'cheer','happy']],
 duda:[[4.5,5.6,'clap','happy'],[7.6,8.8,'cheer','happy'],[10.6,11.8,'clap','happy'],[19.7,21.5,'look','wow'],[23.4,24.4,'look','focus'],[26.4,27.6,'clap','happy'],[29.9,31.6,'look','wow'],[31.6,35.0,'laugh','tongue'],[35.6,36.8,'clap','happy'],[42.6,44.0,'look','wow'],[45.2,47.3,'cheer','happy']]};
// montagem: blocos 0..5 pulam de volta; quem "joga" cada um
var RBK=['leo','bia','teo','duda','leo','bia'];
function rbT(i){return T.RB+0.7*i;}
function tossC(t0,p){return cust(t0,t0+0.6,function(t,u){var a=lerp(-0.5,-2.6,ez(lin(u,0,0.5)))+lerp(0,2.2,ez(lin(u,0.5,1)));return {p:p,yaw:0,pose:'none',A:{aLx:a,aRx:a,aLz:0.3,aRz:-0.3,eL:-0.2,eR:-0.2},face:'happy',y:0.08*Math.sin(PI*u)};});}
function build(n){var p=KP[n],c=[hold(0,0.2,K0[n],yawTo(K0[n],p),'stand'),mv(0.2,2.6,[K0[n],p],'walk',{face:'happy'}),turnTo(2.6,2.9,p,yawTo(K0[n],p),0,'stand',{face:'happy'})];
 var ev=[];RE[n].forEach(function(r){ev.push({t0:r[0],t1:r[1],c:[hold(r[0],r[1],p,0,r[2],{face:r[3]})]});});
 PL.forEach(function(q){if(q[0]===n)ev.push(placeClips(n,q[1],q[2]));});
 RBK.forEach(function(k,i){if(k===n){var t0=rbT(i)-0.3;ev.push({t0:t0,t1:t0+0.6,c:[tossC(t0,p)]});}});
 if(n==='teo'){var s=SPR;
  ev.push({t0:42.0,t1:48.4,c:[mv(42.0,43.0,[p,s],'walk',{face:'happy'}),turnTo(43.0,43.3,s,yawTo(p,s),-PI/2,'stand',{face:'happy'}),
   cust(43.3,T.DOWN+0.8,function(t){var u=ez(lin(t,T.LIFT,T.UP)),d=ez(lin(t,T.DOWN,T.DOWN+0.8)),k=u*(1-d),ax=lerp(-0.9,-2.95,k);
    if(t<T.LIFT-0.4)ax=-0.3;else if(t<T.LIFT)ax=lerp(-0.3,-0.9,ez(lin(t,T.LIFT-0.4,T.LIFT)));
    return {p:s,yaw:-PI/2,pose:'none',A:{aLx:ax,aRx:ax,aLz:0.22,aRz:-0.22,eL:-0.15,eR:-0.15},face:t<T.LIFT?'focus':'happy'};}),
   turnTo(T.DOWN+0.8,T.DOWN+1.0,s,-PI/2,yawTo(s,p),'stand',{face:'happy'}),mv(T.DOWN+1.0,T.DOWN+1.8,[s,p],'walk',{face:'happy'}),turnTo(T.DOWN+1.8,T.DOWN+2.0,p,yawTo(s,p),0,'stand',{face:'happy'})]});}
 ev.sort(function(a,b){return a.t0-b.t0;});var t=2.9;
 ev.forEach(function(e){if(e.t0<t)e.t0=t;if(e.t0>t+0.01)c.push(hold(t,e.t0,p,0,'stand',{face:'happy'}));e.c.forEach(function(x){c.push(x);});t=e.t1;});
 if(t<T.YAY)c.push(hold(t,T.YAY,p,0,'stand',{face:'happy'}));
 c.push(hold(Math.max(t,T.YAY),T.DANCE,p,0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:p,yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:p,yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 return c;}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=build(n);});
// ----- Pipoca -----
var DS=[1.35,0.75],DB0=[0.15,0.5],DB1=[0.15,0.28],DS2=[1.15,0.6],DGR=[0.25,0.6],DT=[1.0,-0.1],DF=[0,0.75];
var DLIFT=[0.3,-0.72],DLY=2.32;
DG=[hold(0,0.3,[5.0,-1.0],yawTo([5.0,-1.0],DS),'stand'),mv(0.3,2.5,[[5.0,-1.0],DS],'drun'),turnTo(2.5,2.8,DS,yawTo([5.0,-1.0],DS),-0.5,'sit'),
 hold(2.8,7.5,DS,-0.5,'sit',{tailF:24}),hold(7.5,8.0,DS,-0.5,'bark'),hold(8.0,19.7,DS,-0.5,'sit',{tailF:24}),hold(19.7,20.3,DS,-0.5,'bark'),hold(20.3,T.DOGGO,DS,-0.5,'sit',{tailF:24}),
 mv(T.DOGGO,28.4,[DS,[0.8,0.95],DB0],'dwalk',{tailF:30}),turnTo(28.4,28.7,DB0,yawTo([0.8,0.95],DB0),0,'sit'),
 hold(28.7,29.6,DB0,0,'sit',{tailF:42,tailA:1.2}),cust(29.6,T.TF,function(t,u){return {p:L2(DB0,DB1,ez(u)),yaw:0,pose:'sit',tailF:42,tailA:1.2};}),
 hold(T.TF,T.SHAKE,DB1,0,'sit',{tailF:10,tailA:0.3}),
 cust(T.SHAKE,T.SHAKE+0.6,function(t,u){return {p:DB1,yaw:0,pose:'stand',roll:0.35*Math.sin(u*PI*6)*(1-u),hz:0.4*Math.sin(u*PI*6)};}),
 mv(36.0,36.9,[DB1,[0.9,0.45],DS2],'dwalk'),turnTo(36.9,37.2,DS2,yawTo([0.9,0.45],DS2),-0.9,'sit'),hold(37.2,41.4,DS2,-0.9,'sit',{tailF:26}),hold(41.4,41.9,DS2,-0.9,'bark'),
 mv(42.0,42.8,[DS2,[0.8,0.8],DGR],'dwalk'),turnTo(42.8,43.0,DGR,yawTo([0.8,0.8],DGR),-PI/2,'stand'),hold(43.0,43.4,DGR,-PI/2,'sniff'),
 mv(43.4,44.2,[DGR,[0.95,0.35],DT],'dwalk',{tailF:30}),turnTo(44.2,T.LIFT,DT,yawTo([0.95,0.35],DT),-PI/2,'stand'),
 cust(T.LIFT,T.DOWN+0.8,function(t){var u=ez(lin(t,T.LIFT,T.UP)),d=ez(lin(t,T.DOWN,T.DOWN+0.8)),k=u*(1-d);
  var x=lerp(DT[0],DLIFT[0],k),z=lerp(DT[1],DLIFT[1],k),dl=0.25*Math.sin(t*9)*k;
  return {p:[x,z],y:DLY*k,yaw:-PI/2,pose:'stand',legs:[0.4*k+dl,0.4*k-dl,-0.4*k-dl,-0.4*k+dl],tailF:30,tailA:1.0};}),
 mv(T.DOWN+0.8,T.YAY+0.6,[DT,[0.6,0.6],DF],'drun'),turnTo(T.YAY+0.6,T.YAY+0.8,DF,yawTo([0.6,0.6],DF),0,'stand'),hold(T.YAY+0.8,T.DANCE,DF,0,'bark'),hold(T.DANCE,END+2,DF,0,'party')];
// ----- blocos -----
var _ha=new THREE.Vector3(),_hb=new THREE.Vector3();
function handsMid(n){KIDS[n].aL.e.children[1].getWorldPosition(_ha);KIDS[n].aR.e.children[1].getWorldPosition(_hb);return _ha.clone().add(_hb).multiplyScalar(0.5);}
var HC={},MC={};
function handsAt(n,tq,tnow){var key=n+tq.toFixed(3);if(HC[key])return HC[key].clone();applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);var h=handsMid(n);HC[key]=h.clone();applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);return h;}
function mouthLive(){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.12,0.5));}
function headTop(){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,0.42,0.05));}
function mouthAt(tq,tnow){var key=tq.toFixed(3);if(MC[key])return MC[key].clone();applyDog(tq);dog.root.updateMatrixWorld(true);var m=mouthLive();MC[key]=m.clone();applyDog(tnow);dog.root.updateMatrixWorld(true);return m;}
function headAt(tq,tnow){var key='h'+tq.toFixed(3);if(MC[key])return MC[key].clone();applyDog(tq);dog.root.updateMatrixWorld(true);var m=headTop();MC[key]=m.clone();applyDog(tnow);dog.root.updateMatrixWorld(true);return m;}
// balanço da torre (ângulo em z)
function wob(t){var w=0;if(t>=T.WOB&&t<T.WOB+2.2){var u=lin(t,T.WOB,T.WOB+2.2);w=0.09*Math.sin(u*PI*5)*(1-u);}
 if(t>=T.P6+1.9&&t<T.P6+3.0){var u2=lin(t,T.P6+1.9,T.P6+3.0);w+=0.04*Math.sin(u2*PI*4)*(1-u2);}
 if(t>=T.TF-0.25&&t<T.TF+0.3){w+=0.07*Math.sin(lin(t,T.TF-0.25,T.TF+0.3)*PI*3);}
 return w;}
function slot(i,w){var yc=BH*(i+0.5);return {x:TWX-yc*Math.sin(w),y:yc*Math.cos(w),z:TWZ,r:w};}
// onde cada bloco cai: [x,z,giro final y, voltas x, voltas z]
var GT=[[-0.75,-0.3,0.4,0,0],[-1.05,0.25,1.1,2,0],[0.98,-0.55,0.7,0,2],[-0.55,-1.4,2.0,2,2],[0.95,-1.05,0.2,2,0],[0.4,-1.55,1.5,0,2]];
var G6=[-0.3,0.62];
function fallTo(m,t,t0,dur,p0,g,hop){var u=lin(t,t0,t0+dur);var e=u*u;
 m.position.set(lerp(p0.x,g[0],u),lerp(p0.y,0.15,e)+hop*4*u*(1-u),lerp(p0.z,g[1],u));m.rotation.set(g[3]*PI*u,g[2]*u,g[4]*PI*u+(p0.r||0)*(1-u));}
EXTRA=function(t){var w=wob(t);
 BLK.forEach(function(m,i){
  var pl=PL[i],tg=pl[1],tt=TT[i];
  if(t<tg){m.visible=false;return;}m.visible=true;m.scale.setScalar(Math.max(0.001,back(lin(t,tg,tg+0.3))));
  if(t<tt){var h=handsMid(pl[0]);m.position.set(h.x,h.y+0.12,h.z);m.rotation.set(0,KIDS[pl[0]].root.rotation.y,0);return;}
  if(t<T.TF){var sl=slot(i,w),u=lin(t,tt,tt+0.4);
   if(u<1){var p0=handsAt(pl[0],tt,t);m.position.set(lerp(p0.x,sl.x,ez(u)),lerp(p0.y+0.12,sl.y,u)+0.35*4*u*(1-u),lerp(p0.z,sl.z,ez(u)));m.rotation.set(0,lerp(KIDS[pl[0]].root.rotation.y,0,u),0);return;}
   m.position.set(sl.x,sl.y,sl.z);m.rotation.set(0,0,sl.r);return;}
  var st=T.TF+0.25+0.04*(6-i),s0=slot(i,wob(st));
  if(i<6){
   var rb=rbT(i);
   if(t<rb){if(t<st){var sl2=slot(i,w);m.position.set(sl2.x,sl2.y,sl2.z);m.rotation.set(0,0,sl2.r);return;}
    fallTo(m,t,st,0.5+0.05*i,s0,GT[i],0.25);return;}
   var g=GT[i],u2=lin(t,rb,rb+0.55),sl3=slot(i,0);
   if(u2<1){m.position.set(lerp(g[0],sl3.x,ez(u2)),lerp(0.15,sl3.y,u2)+1.2*4*u2*(1-u2),lerp(g[1],sl3.z,ez(u2)));m.rotation.set(g[3]*PI*(1-u2),g[2]*(1-u2),g[4]*PI*(1-u2));return;}
   var bob=t<rb+0.8?0.04*Math.sin(lin(t,rb+0.55,rb+0.8)*PI):0;m.position.set(sl3.x,sl3.y+bob,sl3.z);m.rotation.set(0,0,0);return;}
  // bloco 6: cai na cabeça do Pipoca, depois chão, boca, topo
  var land=T.TF+0.95;
  if(t<st){var sl4=slot(6,w);m.position.set(sl4.x,sl4.y,sl4.z);m.rotation.set(0,0,sl4.r);return;}
  if(t<land){var u3=lin(t,st,land),ht=headAt(land,t);m.position.set(lerp(s0.x,ht.x,u3),lerp(s0.y,ht.y+0.15,u3*u3)+0.5*4*u3*(1-u3),lerp(s0.z,ht.z,u3));m.rotation.set(0,PI*0.5*u3,0.6*u3);return;}
  if(t<T.SHAKE+0.15){var ht2=headTop();m.position.set(ht2.x,ht2.y+0.15+(t<land+0.2?0.08*Math.sin(lin(t,land,land+0.2)*PI):0),ht2.z);m.rotation.set(dog.root.rotation.x,dog.root.rotation.y+PI*0.5,0.6+dog.head.rotation.z);return;}
  if(t<T.SHAKE+0.6){var hs=headAt(T.SHAKE+0.15,t);fallTo(m,t,T.SHAKE+0.15,0.45,{x:hs.x,y:hs.y+0.15,z:hs.z,r:0.6},[G6[0],G6[1],1.2,0,0],0.3);return;}
  if(t<T.PICK){m.position.set(G6[0],0.15,G6[1]);m.rotation.set(0,1.2,0);return;}
  if(t<T.DROPB){var mo=mouthLive();m.position.set(mo.x,mo.y,mo.z);m.rotation.set(0,dog.root.rotation.y,0);m.scale.setScalar(0.85);return;}
  var mo2=mouthAt(T.DROPB,t),sl5=slot(6,0),u4=lin(t,T.DROPB,T.DROPB+0.4);m.scale.setScalar(lerp(0.85,1,u4));
  if(u4<1){m.position.set(lerp(mo2.x,sl5.x,u4),lerp(mo2.y,sl5.y,u4*u4),lerp(mo2.z,sl5.z,u4));m.rotation.set(0,lerp(-PI/2,0,u4),0);return;}
  m.position.set(sl5.x,sl5.y+(t<T.DROPB+0.6?0.05*Math.sin(lin(t,T.DROPB+0.4,T.DROPB+0.6)*PI):0),sl5.z);m.rotation.set(0,0,0);});};
BURST=[[T.YAY,[0,-0.7],2.4],[T.DANCE,[0,-1.2],2.2],[T.DANCE+3,[0,-1.2],2.2]];
BW=[['Vamos fazer a torre mais alta!',3.0,4.4,kp('duda',2.2,0),1],['Um bloco de cada vez!',4.5,5.6,kp('leo',2.2,0),1],['Base forte!',7.6,8.8,kp('leo',2.2,0),1],
 ['Lá vai o rosa!',10.5,11.7,kp('bia',2.2,0),1],['Bem no meio!',13.5,14.7,kp('teo',2.2,0),1],['Tá ficando alta!',16.5,17.7,kp('duda',2.2,0),1],
 ['Opa, opa, opa!',19.8,21.2,kp('bia',2.2,0),1],['Devagarinho...',22.4,23.6,kp('bia',2.2,0),1],['Quase no céu!',26.4,27.6,kp('teo',2.2,0),1],
 ['Pipoca, cuidado!',28.6,29.9,kp('duda',2.2,0),1],['Caiu tudo!',31.0,32.2,kp('teo',2.2,0),1],['Pipocaaa!',32.3,33.5,kp('bia',2.2,0),1],
 ['Bora reconstruir!',35.6,36.8,kp('leo',2.2,0),1],['Falta o último!',41.3,42.6,kp('duda',2.2,0),1],['Torre do Pipoca!',47.3,48.7,kp('bia',2.2,0),1],
 ['Quantos blocos você empilha?',51.0,54.8,kp('teo',2.9,-0.4),1]];
var EXP=[[-0.5,-1.1],[0.5,-0.3]];
var LK=[0,1.55,-0.8];
function OC(a,e,d,lk){lk=lk||LK;var A=a*PI/180,E=e*PI/180;return {pos:[lk[0]+d*Math.sin(A)*Math.cos(E),lk[1]+d*Math.sin(E),lk[2]+d*Math.cos(A)*Math.cos(E)],look:lk,fov:46};}
function CA(a0,a1,e0,e1,t0,t1,d0,d1){return function(t){var u=ez(lin(t,t0,t1));return OC(lerp(a0,a1,u),lerp(e0,e1,u),lerp(d0||11.6,d1||d0||11.6,u));};}
var FL=function(){return frameLow(ALL,0,20,40,0.06,EXP);};
SH=[[0,5,CA(-20,-14,50,40,0,5,16,11.6)],[5,17,CA(-14,12,40,36,5,17)],[17,29,CA(12,-8,36,38,17,29)],[29,36,CA(-8,4,38,40,29,36,11.6,11)],[36,43.5,CA(4,16,40,36,36,43.5,11,11.6)],
 [43.5,T.YAY,function(t){var u=ez(lin(t,43.5,45.0));return OC(lerp(16,10,u),lerp(36,26,u),lerp(11.6,11.8,u),[0,lerp(1.55,1.9,u),-0.8]);}],
 [T.YAY,T.DANCE,function(t){return mixCam(OC(10,26,11.8,[0,1.9,-0.8]),FL(),ez(lin(t,T.YAY+0.3,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.5,'bark'],[3.0,'ta'],[7.5,'bark'],[19.6,'wobble'],[19.7,'bark'],[T.P6+1.9,'wobble'],[T.TF-0.25,'wobble'],[T.TF+0.25,'crash'],[T.TF+0.95,'bonk'],[31.6,'laugh'],[32.0,'laugh'],
 [T.SHAKE,'shake'],[41.4,'bark'],[T.PICK,'gulp'],[T.LIFT,'lift'],[T.DROPB+0.4,'ding'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
TT.forEach(function(tt){EV.push([tt+0.4,'place']);});
for(var ii=0;ii<6;ii++){EV.push([rbT(ii),'zip']);EV.push([rbT(ii)+0.55,'place']);}
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
