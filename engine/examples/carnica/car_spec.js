var T={GO:6.0,YAY1:9.1,LGO:13.0,STUCK:16.0,OFF:19.2,PIP:25.6,PLAND:28.2,BARK:28.8,YAY:29.0,ROW:32.6,DANCE:36.0,WAVE:55.5,END:60};
var END=T.END;
var PL=-3.2,PB=-1.0,PD=1.2,PT=3.4,ZT0=-5.0;
// ----- poses -----
// carniça: corpo inclinado para a frente, pernas na vertical, mãos nos joelhos, cabeça para cima
function crouch(p,yaw,k,face){var f=1.1*k,sh=0.72*Math.sin(f);
 return {p:[p[0]-Math.sin(yaw)*sh,p[1]-Math.cos(yaw)*sh],yaw:yaw,pose:'none',pitch:f,y:0.72*(1-Math.cos(f)),face:face||'focus',
  A:{lL:-f,lR:-f,aLx:-f-0.2,aRx:-f-0.2,aLz:0.15,aRz:-0.15,eL:-0.3,eR:-0.3,hx:-0.8*k}};}
function crouchC(t0,t1,p,k0,k1,face){return cust(t0,t1,function(t,u){return crouch(p,0,lerp(k0,k1,S(t,t0,Math.min(t1,t0+0.5))),face);});}
// pulo de pernas abertas
function jumpK(t0,t1,z0,z1,pk,x,y1,sitEnd){return cust(t0,t1,function(t,u){var y=4*pk*u*(1-u)+(y1||0)*u;
 var s={p:[x||0,lerp(z0,z1,u)],yaw:0,pose:'none',y:y,pitch:0.3*Math.sin(PI*u),face:'happy',spread:Math.sin(PI*u),
  A:{aLx:-1.5+0.6*u,aRx:-1.5+0.6*u,aLz:0.25,aRz:-0.25,eL:-0.2,eR:-0.2,lL:-0.2,lR:-0.2}};
 if(sitEnd&&u>0.6){var k=S(u,0.6,1);s.A.lL=s.A.lR=lerp(-0.2,-PI/2,k);s.face='wow';s.pitch*=1-k;}return s;});}
function runK(t0,t1,pts){return mv(t0,t1,pts,'run',{face:'happy'});}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,2.2],bia:[-0.65,2.2],duda:[0.65,2.2],teo:[1.95,2.2]};
function ending(n,p,path){var c=[];var pts=[p].concat(path||[]).concat([FIN[n]]);c.push(mv(T.ROW,34.8,pts,'walk',{face:'happy'}));
 c.push(turnTo(34.8,35.1,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));c.push(hold(35.1,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function arrive(from,to){return [hold(0,0.2,from,yawTo(from,to),'stand',{face:'happy'}),mv(0.2,2.6,[from,to],'walk',{face:'happy'}),turnTo(2.6,2.9,to,yawTo(from,to),0,'stand',{face:'happy'})];}
function watchDog(p,pose,face){return function(t){var d=dogState(t).p;return {p:p,yaw:yawTo(p,d),pose:pose,face:face};};}
// pulos do Pipoca (dos 4 carniças)
var DJ=[];(function(){var z=PL-0.7,t=26.0;[PL,PB,PD,PT].forEach(function(p){DJ.push([t,t+0.55,p-0.7,p+1.5]);t+=0.55;});})();
// Léo
TL.leo=arrive([-3.0,-4.2],[0,PL]).concat([hold(2.9,5.0,[0,PL],0,'stand',{face:'happy'}),crouchC(5.0,10.6,[0,PL],0,1),
 crouchC(10.6,11.0,[0,PL],1,0,'happy'),mv(11.0,11.7,[[0,PL],[0,-4.4]],'walk',{face:'happy'}),turnTo(11.7,12.1,[0,-4.4],PI,0,'stand',{face:'happy'}),
 hold(12.1,T.LGO,[0,-4.4],0,'cheer',{face:'happy'}),runK(T.LGO,14.0,[[0,-4.4],[0,PB-0.5]]),jumpK(14.0,14.6,PB-0.5,PD-0.7,1.0),runK(14.6,14.7,[[0,PD-0.7],[0,PD-0.5]]),
 jumpK(14.7,15.3,PD-0.5,PD+1.5,1.0),runK(15.3,15.4,[[0,PD+1.5],[0,PT-0.5]]),jumpK(15.4,T.STUCK,PT-0.5,PT+0.8,0.9,0,0.4,true),
 cust(T.STUCK,T.OFF,function(t){var k=S(t,T.STUCK,16.5);return {p:[0,PT+0.8],yaw:0,pose:'sitg',y:lerp(0.95,0.6,k),face:t<17.6?'wow':'tongue',roll:0.04*Math.sin(t*12),
  A:{aLx:t<17.6?-2.6:-1.0,aRx:t<17.6?-2.6:-1.0,aLz:-0.3,aRz:0.3}};}),
 jumpK(T.OFF,19.8,PT+0.8,PT+0.6,0.4,0.9),hold(19.8,21.0,[0.9,PT+0.6],0,'laugh',{face:'tongue'}),
 runK(21.0,23.4,[[0.9,PT+0.6],[-1.1,4.7],[-1.2,3.0],[-1.2,PL],[0,PL-0.1]]),turnTo(23.4,23.7,[0,PL-0.1],-PI/2,0,'stand',{face:'happy'}),
 crouchC(23.8,28.9,[0,PL],0,1),crouchC(28.9,29.3,[0,PL],1,0,'happy'),cust(29.3,T.ROW,watchDog([0,PL],'cheer','happy'))]).concat(ending('leo',[0,PL],[[-1.5,-2.0]]));
// Bia
TL.bia=arrive([-3.0,0.2],[0,PB]).concat([hold(2.9,4.3,[0,PB],0,'stand',{face:'happy'}),hold(4.3,5.0,[0,PB],0,'cheer',{face:'happy'}),crouchC(5.0,16.5,[0,PB],0,1),
 crouchC(16.5,17.0,[0,PB],1,0,'tongue'),hold(17.0,19.4,[0,PB],0,'laugh',{face:'tongue'}),hold(19.4,22.0,[0,PB],0,'stand',{face:'happy'}),
 crouchC(22.0,28.9,[0,PB],0,1),crouchC(28.9,29.3,[0,PB],1,0,'happy'),cust(29.3,T.ROW,watchDog([0,PB],'cheer','happy'))]).concat(ending('bia',[0,PB],[[-0.8,0.0]]));
// Duda
TL.duda=arrive([3.0,1.6],[0,PD]).concat([hold(2.9,5.0,[0,PD],0,'stand',{face:'happy'}),crouchC(5.0,16.5,[0,PD],0,1),
 crouchC(16.5,17.0,[0,PD],1,0,'tongue'),hold(17.0,20.4,[0,PD],0,'laugh',{face:'tongue'}),hold(20.4,21.6,[0,PD],0,'cheer',{face:'happy'}),hold(21.6,22.0,[0,PD],0,'stand',{face:'happy'}),
 crouchC(22.0,28.9,[0,PD],0,1),crouchC(28.9,29.3,[0,PD],1,0,'happy'),cust(29.3,T.ROW,watchDog([0,PD],'cheer','happy'))]).concat(ending('duda',[0,PD],[[0.8,1.5]]));
// Teo
TL.teo=arrive([2.6,-5.8],[0,ZT0]).concat([hold(2.9,3.0,[0,ZT0],0,'stand',{face:'happy'}),hold(3.0,4.2,[0,ZT0],0,'cheer',{face:'happy'}),hold(4.2,T.GO,[0,ZT0],0,'stand',{face:'focus'}),
 runK(T.GO,6.8,[[0,ZT0],[0,PL-0.5]]),jumpK(6.8,7.4,PL-0.5,PB-0.7,1.0),runK(7.4,7.5,[[0,PB-0.7],[0,PB-0.5]]),jumpK(7.5,8.1,PB-0.5,PD-0.7,1.0),
 runK(8.1,8.2,[[0,PD-0.7],[0,PD-0.5]]),jumpK(8.2,8.8,PD-0.5,PD+1.5,1.0),runK(8.8,9.1,[[0,PD+1.5],[0,PT]]),hold(9.1,10.4,[0,PT],0,'cheer',{face:'happy'}),
 crouchC(10.4,T.STUCK,[0,PT],0,1,'happy'),
 cust(T.STUCK,19.6,function(t){var k=S(t,T.STUCK,16.4),c=crouch([0,PT],0,1-k,'wow');c.pitch=lerp(1.1,1.45,k);c.y=lerp(c.y,0.12,k);c.face=t<17.0?'wow':'tongue';c.A.aLx=c.A.aRx=lerp(-1.3,-2.7,k);c.A.hx=lerp(-0.8,-1.0,k);return c;}),
 cust(19.6,20.2,function(t,u){var k=1-S(t,19.6,20.2);return {p:[0,PT],yaw:0,pose:'none',pitch:1.45*k,y:0.12*k,face:'happy',A:{aLx:-2.7*k,aRx:-2.7*k}};}),
 hold(20.2,22.0,[0,PT],0,'laugh',{face:'tongue'}),crouchC(22.0,28.9,[0,PT],0,1),crouchC(28.9,29.3,[0,PT],1,0,'happy'),cust(29.3,30.4,watchDog([0,PT],'cheer','happy')),
 cust(30.4,31.6,watchDog([0,PT],'cheer','happy')),cust(31.6,T.ROW,watchDog([0,PT],'laugh','tongue'))]).concat(ending('teo',[0,PT],[]));
// ----- Pipoca -----
var DS=[1.9,-0.2],DST=[0,ZT0],DLAND=[0,PT+1.8],DF=[0,3.2];
var dj=[];DJ.forEach(function(j){dj.push(cust(j[0],j[1],function(t,u){return {p:[0,lerp(j[2],j[3],u)],yaw:0,pose:'none',y:4*1.25*u*(1-u),pitch:lerp(-0.45,0.45,u),legs:[-1.0,-1.0,1.0,1.0],tailF:40,tailA:1.2};}));});
DG=[hold(0,0.3,[4.4,-1.6],-PI/2,'stand'),mv(0.3,2.4,[[4.4,-1.6],DS],'drun'),turnTo(2.4,2.7,DS,-PI/2,-PI/2-0.25,'sit'),hold(2.7,6.0,DS,-PI/2-0.25,'sit',{tailF:24}),
 cust(6.0,9.2,function(t){var d=stateOf('teo',t).p;return {p:DS,yaw:yawTo(DS,d),pose:'sit',tailF:40,tailA:1.2};}),hold(9.2,9.7,DS,-PI/2,'bark'),hold(9.7,13.0,DS,-PI/2,'sit',{tailF:24}),
 cust(13.0,16.0,function(t){var d=stateOf('leo',t).p;return {p:DS,yaw:yawTo(DS,d),pose:'sit',tailF:40,tailA:1.2};}),hold(16.0,17.0,DS,-0.6,'bark'),hold(17.0,21.6,DS,-0.6,'sit',{tailF:30}),
 mv(21.6,23.6,[DS,[1.9,-4.2],[0.6,-5.4],DST],'dwalk'),turnTo(23.6,24.0,DST,yawTo([0.6,-5.4],DST),0,'stand'),hold(24.0,25.6,DST,0,'paw',{pw:0.6,tailF:40}),
 mv(25.6,26.0,[DST,[0,PL-0.7]],'drun')].concat(dj).concat([mv(T.PLAND,28.4,[[0,PT+1.5],DLAND],'drun'),turnTo(28.4,28.8,DLAND,0,PI,'stand'),hold(28.8,29.3,DLAND,PI,'bark'),
 hold(29.3,32.0,DLAND,PI,'hind',{wig:1,lift:1,tailF:36}),turnTo(32.0,32.4,DLAND,PI,0,'stand'),hold(32.4,T.ROW+0.6,DLAND,0,'sit',{tailF:30}),
 mv(T.ROW+0.6,34.6,[DLAND,[0,4.5],DF],'dwalk'),turnTo(34.6,34.9,DF,PI,0,'stand'),hold(34.9,T.DANCE,DF,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DF,0,'party')]);
// ----- pernas abertas no pulo -----
EXTRA=function(t){Object.keys(KIDS).forEach(function(n){var s=stateOf(n,t);if(s.spread){KIDS[n].legL.rotation.z=-0.75*s.spread;KIDS[n].legR.rotation.z=0.75*s.spread;}});};
BURST=[[T.YAY,[0,4.6],1.4],[T.DANCE,[0,3.0],2.2],[T.DANCE+3,[0,3.0],2.2]];
BW=[['Vamos pular carniça!',3.0,4.2,kp('teo',2.2,0),1],['Abaixa, turma!',4.3,5.4,kp('bia',2.2,0),1],['Três de uma vez!',9.1,10.4,kp('teo',2.2,1.3),1],
 ['Minha vez!',12.2,13.2,kp('leo',2.2,0),1],['Opa! Fiquei sentado!',16.4,17.6,kp('leo',1.8,0),1],['Sai das minhas costas!',17.8,19.1,kp('teo',1.0,0.6),1],
 ['Agora é o Pipoca!',20.4,21.6,kp('duda',2.2,0),1],['Vai, Pipoca!',24.4,25.6,kp('bia',1.7,0),1],['Au!',28.8,29.4,dp(1.3,0),0.8],
 ['Pipoca voador!',29.4,30.6,kp('duda',2.2,0),1],['Ele pulou todo mundo!',30.7,31.9,kp('teo',2.2,0),1],['Quem quer ser carniça amanhã?',50.0,54.0,kp('bia',2.9,0.2),1]];
var EXC=[[0,PT+1.6],[0,PL-0.9],[0.8,PT+1.6],[-0.8,PT+1.6]];
var KD=['leo','bia','teo','duda'];
function CK(a0,a1,e0,e1,t0,t1,z,nm,ex){return function(t){var u=ez(lin(t,t0,t1));return frameC(nm||ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,ex||EXC,z);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,T.GO,CK(-12,6,50,48,0,T.GO)],[T.GO,12.0,CK(6,10,48,46,T.GO,12.0)],[12.0,21.0,CK(10,-6,46,48,12.0,21.0)],[21.0,T.YAY,CK(-6,8,48,46,21.0,T.YAY)],[T.YAY,T.ROW,CK(8,4,46,42,T.YAY,T.ROW)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(4,0,42,40,T.ROW,T.DANCE)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.4,'bark'],[3.0,'ta'],[5.0,'down'],[T.GO,'run'],[6.8,'jump0'],[7.5,'jump1'],[8.2,'jump2'],[9.1,'ta'],[9.2,'bark'],[T.LGO,'run'],[14.0,'jump0'],[14.7,'jump1'],[15.4,'jump2'],
 [T.STUCK,'flop'],[16.0,'bark'],[17.0,'laugh'],[18.2,'laugh'],[T.OFF,'jump0'],[22.0,'down'],[25.0,'bark'],[25.6,'run']].concat(DJ.map(function(j,i){return [j[0],'djump'+i];})).concat(
 [[T.BARK,'bark'],[T.YAY,'confetti'],[30.0,'laugh'],[31.0,'laugh'],[T.DANCE,'confetti']]);
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
