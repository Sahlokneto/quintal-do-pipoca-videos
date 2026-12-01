var T={PICK:3.2,R2:14.8,R3:25.6,FALL:28.6,DCR:33.5,DUP:35.3,YAY:35.6,DOWN:37.0,ROW:37.6,DANCE:40.0,WAVE:55.5,END:60};
var END=T.END;
// ----- vareta listrada -----
var STK=new THREE.Group();scene.add(STK);
(function(){for(var i=0;i<8;i++){var m=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.33,10),mat(i%2?0xffffff:[0xe0484f,0x4a8fe7,0xffd23f,0x34d399][(i/2|0)%4]));
 m.rotation.z=PI/2;m.position.x=-1.155+i*0.33;m.castShadow=true;STK.add(m);}})();
var _a=new THREE.Vector3(),_b=new THREE.Vector3(),_h=new THREE.Vector3();
function handsMid(n){var k=KIDS[n];k.aL.e.children[1].getWorldPosition(_a);k.aR.e.children[1].getWorldPosition(_b);return _a.clone().add(_b).multiplyScalar(0.5);}
var G0=V(-0.95,0.08,0),G1=V(0.95,0.08,0);
// ----- poses -----
function P_bend(t){return {pose:'none',pitch:0.5,A:{aLx:-1.0,aRx:-1.0,aLz:0.2,aRz:-0.2,eL:-0.4,eR:-0.4,hx:0.1},face:'focus'};}
function crouch(p,yaw,k,face){var f=1.0*k,sh=0.72*Math.sin(f);
 return {p:[p[0]-Math.sin(yaw)*sh,p[1]-Math.cos(yaw)*sh],yaw:yaw,pose:'none',pitch:f,y:0.72*(1-Math.cos(f)),face:face||'focus',
  A:{lL:-f,lR:-f,aLx:-f-0.2,aRx:-f-0.2,aLz:0.15,aRz:-0.15,eL:-0.3,eR:-0.3,hx:-0.8*k}};}
// segurar a vareta: nível dos braços e agachamento
function holder(p,yaw){return function(t){var s,face='happy';
 if(t<T.PICK)return {p:p,yaw:yaw,pose:'stand',face:'happy'};
 if(t<3.6){s=P_bend(t);s.p=p;s.yaw=yaw;s.A.aLz=0.5;s.A.aRz=-0.5;return s;}
 var ax,k=0;
 if(t<4.0)ax=lerp(-1.0,-2.0,S(t,3.6,4.0));else if(t<T.R2)ax=-2.0;else if(t<15.6)ax=lerp(-2.0,-1.45,S(t,T.R2,15.6));else if(t<T.R3)ax=-1.45;
 else if(t<35.6){k=S(t,T.R3,26.4);ax=-1.45;}else if(t<36.2){k=1-S(t,35.6,36.2);ax=-1.45;}else if(t<T.DOWN)ax=-1.45;
 else{s=P_bend(t);var u=S(t,T.DOWN,37.4);s.pitch=0.5*u;s.A.aLx=s.A.aRx=lerp(-1.45,-1.0,u);s.A.aLz=0.5;s.A.aRz=-0.5;s.p=p;s.yaw=yaw;s.face='happy';return s;}
 if(k>0){s=crouch(p,yaw,0.85*k,'focus');s.A.aLx=s.A.aRx=lerp(-1.45,-0.85*1.0-0.75,k);}
 else s={p:p,yaw:yaw,pose:'none',face:'focus',A:{}};
 s.A.aLx=s.A.aLx!=null&&k>0?s.A.aLx:ax;s.A.aRx=s.A.aLx;s.A.aLz=0.5;s.A.aRz=-0.5;s.A.eL=-0.15;s.A.eR=-0.15;s.face=(t>T.FALL&&t<31.5)||t>35.6?'tongue':'focus';return s;};}
// pose do limbo: corpo para trás, pernas para a frente, braços abertos
function limboS(p,yaw,k,phi,beta,t,face){var f=phi*k,b=beta*k;
 return {p:p,yaw:yaw,pose:'none',pitch:-f,y:0.72*(Math.cos(b)-Math.cos(f))+0.02*Math.abs(Math.sin(t*7))*k,roll:0.06*Math.sin(t*3.5)*k,face:face||'focus',
  A:{lL:(-b+f)+0.12*Math.sin(t*7)*k,lR:(-b+f)-0.12*Math.sin(t*7)*k,aLx:-0.3*k,aRx:-0.3*k,aLz:-1.25*k,aRz:1.25*k,eL:-0.3,eR:-0.3,hx:0.75*f}};}
// passagem: anda até a vareta, entra na pose, passa arrastando, levanta
function pass(t0,from,z0,z1,phi,beta,yaw,dur){var c=[],p0=[0,z0],p1=[0,z1];c.push(mv(t0,t0+0.5,[from,p0],'walk',{face:'happy'}));
 c.push(cust(t0+0.5,t0+1.1,function(t,u){return limboS(p0,yaw,S(t,t0+0.5,t0+1.1),phi,beta,t);}));
 c.push(cust(t0+1.1,t0+1.1+dur,function(t,u){return limboS([0,lerp(z0,z1,u)],yaw,1,phi,beta,t,u>0.85?'happy':'focus');}));
 c.push(cust(t0+1.1+dur,t0+1.5+dur,function(t,u){return limboS(p1,yaw,1-S(t,t0+1.1+dur,t0+1.5+dur),phi,beta,t,'happy');}));return c;}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,-1.2],bia:[-0.65,-1.2],teo:[0.65,-1.2],duda:[1.95,-1.2]};
function ending(n,p,y0,path){var c=[];var pts=[p].concat(path||[]).concat([FIN[n]]);c.push(mv(T.ROW,39.4,pts,'walk',{face:'happy'}));
 c.push(turnTo(39.4,39.7,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));c.push(hold(39.7,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function arrive(from,to,y1){return [hold(0,0.2,from,yawTo(from,to),'stand',{face:'happy'}),mv(0.2,2.6,[from,to],'walk',{face:'happy'}),turnTo(2.6,2.9,to,yawTo(from,to),y1,'stand',{face:'happy'})];}
var LH=[-1.5,0],DH=[1.5,0],BQ=[0,-2.2],TQ=[0,-3.4],BF=[-0.85,2.0],TF=[0.85,2.0],BB=[-1.0,-2.4],TB=[1.0,-2.4];
// Léo e Duda seguram
TL.leo=arrive([-3.6,-1.2],LH,PI/2).concat([cust(2.9,T.ROW,holder(LH,PI/2))]).concat(ending('leo',LH,0,[]));
TL.duda=arrive([3.6,-1.2],DH,-PI/2).concat([cust(2.9,T.ROW,holder(DH,-PI/2))]).concat(ending('duda',DH,0,[]));
// Bia
TL.bia=arrive([-2.6,-3.6],BQ,0).concat([hold(2.9,3.0,BQ,0,'stand',{face:'happy'}),hold(3.0,4.2,BQ,0,'cheer',{face:'happy'}),hold(4.2,6.0,BQ,0,'stand',{face:'happy'})])
 .concat(pass(6.0,BQ,-1.5,1.4,1.0,0.9,0,1.8)).concat([mv(9.4,10.0,[[0,1.4],BF],'walk',{face:'happy'}),turnTo(10.0,10.3,BF,yawTo([0,1.4],BF),0,'stand',{face:'happy'}),
 hold(10.3,10.4,BF,0,'cheer',{face:'happy'}),cust(10.4,14.4,function(t){var d=stateOf('teo',t).p;return {p:BF,yaw:yawTo(BF,d),pose:'clap',face:'happy'};}),
 hold(14.4,16.0,BF,0,'stand',{face:'happy'}),turnTo(16.0,16.4,BF,0,PI,'stand',{face:'happy'}),hold(16.4,20.6,BF,PI,'clap',{face:'happy'})])
 .concat(pass(20.6,BF,1.5,-1.5,1.2,1.05,PI,2.3)).concat([mv(24.4,24.9,[[0,-1.5],BB],'walk',{face:'happy'}),turnTo(24.9,25.3,BB,yawTo([0,-1.5],BB),0,'stand',{face:'happy'}),
 hold(25.3,28.8,BB,0.3,'stand',{face:'happy'}),hold(28.8,31.8,BB,0.3,'laugh',{face:'tongue'}),cust(31.8,33.0,function(t){return {p:BB,yaw:0.3,pose:'none',face:'happy',A:{aRx:-1.7,aRz:0.1,eR:-0.1,aLx:-0.1}};}),
 cust(33.0,T.YAY,function(t){var d=dogState(t).p;return {p:BB,yaw:yawTo(BB,d),pose:'stand',face:'wow'};}),hold(T.YAY,T.ROW,BB,0.3,'cheer',{face:'happy'})]).concat(ending('bia',BB,0,[]));
// Teo
TL.teo=arrive([2.6,-4.6],TQ,0).concat([hold(2.9,6.0,TQ,0,'stand',{face:'happy'}),mv(6.0,6.6,[TQ,BQ],'walk',{face:'happy'}),hold(6.6,10.4,BQ,0,'clap',{face:'happy'})])
 .concat(pass(10.4,BQ,-1.5,1.4,1.0,0.9,0,2.0)).concat([mv(14.0,14.6,[[0,1.4],TF],'walk',{face:'happy'}),turnTo(14.6,14.9,TF,yawTo([0,1.4],TF),0,'stand',{face:'happy'}),
 hold(14.9,15.6,TF,0,'stand',{face:'happy'}),turnTo(15.6,16.0,TF,0,PI,'stand',{face:'focus'})])
 .concat(pass(16.0,TF,1.5,-1.5,1.2,1.05,PI,2.5)).concat([mv(20.0,20.5,[[0,-1.5],TB],'walk',{face:'happy'}),turnTo(20.5,20.8,TB,yawTo([0,-1.5],TB),0,'stand',{face:'happy'}),
 hold(20.8,21.4,TB,0,'cheer',{face:'happy'}),cust(21.4,24.8,function(t){var d=stateOf('bia',t).p;return {p:TB,yaw:yawTo(TB,d),pose:'clap',face:'happy'};}),hold(24.8,26.6,TB,0,'stand',{face:'happy'}),
 mv(26.6,27.1,[TB,[0,-1.6]],'walk',{face:'focus'}),
 cust(27.1,27.8,function(t){return limboS([0,-1.6],0,S(t,27.1,27.8),1.38,1.2,t,'focus');}),
 cust(27.8,T.FALL,function(t,u){var s=limboS([0,lerp(-1.6,-1.15,u)],0,1,1.38,1.2,t,'wow');s.roll=0.22*Math.sin(t*16)*u;return s;}),
 cust(T.FALL,29.0,function(t,u){var s=limboS([0,-1.15],0,1,1.38,1.2,t,'wow');var k=S(t,T.FALL,29.0);s.pitch=lerp(-1.38,-1.5,k);s.y=lerp(s.y,0.14,k);s.A.lL=s.A.lR=lerp(0.18,-0.5,k);return s;}),
 cust(29.0,31.0,function(t){return {p:[0,-1.15],yaw:0,pose:'none',pitch:-1.5,y:0.14,roll:0.04*Math.sin(t*13),face:'tongue',A:{lL:-0.5+0.3*Math.sin(t*9),lR:-0.5-0.3*Math.sin(t*9),aLx:-0.6,aRx:-0.6,aLz:-1.2,aRz:1.2,hx:0.5}};}),
 cust(31.0,31.6,function(t,u){var k=1-S(t,31.0,31.6);return {p:[0,-1.15],yaw:0,pose:'none',pitch:-1.5*k,y:0.14*k,face:'happy',A:{lL:-0.5*k,lR:-0.5*k,aLx:-0.6*k,aRx:-0.6*k}};}),
 mv(31.6,32.2,[[0,-1.15],TB],'walk',{face:'happy'}),turnTo(32.2,32.5,TB,yawTo([0,-1.15],TB),0,'stand',{face:'happy'}),
 cust(32.5,T.YAY,function(t){var d=dogState(t).p;return {p:TB,yaw:yawTo(TB,d),pose:'stand',face:'wow'};}),hold(T.YAY,T.ROW,TB,-0.3,'cheer',{face:'happy'})]).concat(ending('teo',TB,0,[]));
// ----- Pipoca -----
var DS=[-2.4,1.8],DA=[0,1.7],DE=[0,-1.45],DF=[0,-0.45];
function crawl(t,p,yaw,k){var q=t*12;return {p:p,yaw:yaw,pose:'none',y:-0.3*k,pitch:0,hx:0.45*k,hz:0,legs:[(-1.1+0.25*Math.sin(q))*k,(-1.1-0.25*Math.sin(q))*k,(1.1+0.25*Math.sin(q))*k,(1.1-0.25*Math.sin(q))*k],tailF:30,tailA:1.0};}
DG=[hold(0,0.3,[-4.4,3.2],PI/2,'stand'),mv(0.3,2.4,[[-4.4,3.2],DS],'drun'),turnTo(2.4,2.7,DS,yawTo([-4.4,3.2],DS),PI/2+0.6,'sit'),
 cust(2.7,T.FALL,function(t){var a=yawTo(DS,[0,0]);return {p:DS,yaw:a,pose:'sit',tailF:24};}),hold(T.FALL,29.4,DS,yawTo(DS,[0,0]),'bark'),
 hold(29.4,32.4,DS,yawTo(DS,[0,0]),'sit',{tailF:36}),mv(32.4,33.2,[DS,[-1.2,2.3],DA],'dwalk'),turnTo(33.2,33.5,DA,yawTo([-1.2,2.3],DA),PI,'stand'),
 cust(T.DCR,33.8,function(t,u){return crawl(t,DA,PI,u);}),cust(33.8,T.DUP,function(t,u){return crawl(t,[0,lerp(DA[1],DE[1],u)],PI,1);}),
 cust(T.DUP,T.YAY,function(t,u){return crawl(t,DE,PI,1-u);}),turnTo(T.YAY,35.9,DE,PI,0,'stand'),hold(35.9,T.ROW,DE,0,'hind',{wig:1,lift:1,tailF:36}),
 mv(T.ROW,38.4,[DE,DF],'dwalk'),hold(38.4,T.DANCE,DF,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DF,0,'party')];
// ----- vareta nas mãos -----
EXTRA=function(t){var a,b;
 if(t<3.4||t>=37.6){a=G0.clone();b=G1.clone();}
 else{var u=t<3.6?S(t,3.4,3.6):(t>37.2?1-S(t,37.2,37.6):1);var la=handsMid('leo'),lb=handsMid('duda');a=G0.clone().lerp(la,u);b=G1.clone().lerp(lb,u);}
 var d=b.clone().sub(a),len=d.length();d.normalize();var ext=len+0.6;STK.position.copy(a).add(b).multiplyScalar(0.5);STK.scale.set(ext/2.64,1,1);
 STK.quaternion.setFromUnitVectors(V(1,0,0),d);window._stk=STK.position.y;};
BURST=[[T.YAY,[0,-1.2],1.4],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Dança do limbo!',3.0,4.2,kp('bia',2.2,0),1],['Passa sem encostar!',4.4,5.6,kp('duda',2.2,0),1],['Moleza!',9.4,10.4,kp('bia',2.2,0),1],
 ['Mais baixo!',14.6,15.8,kp('leo',2.2,0),1],['Quase encostei!',20.2,21.4,kp('teo',2.2,0),1],['Mais baixo ainda!',25.0,26.2,kp('duda',2.2,0),1],
 ['Ai, não dá!',29.4,30.6,kp('teo',1.2,-1.8),1],['Só o Pipoca passa!',31.8,33.0,kp('bia',2.2,0),1],['Pipoca, rei do limbo!',35.8,37.0,kp('leo',2.2,0),1],
 ['Agora é a vez de vocês!',50.0,54.0,kp('bia',2.9,0.2),1]];
var EXS=[[-1.3,0],[1.3,0],[0,-1.5],[0,1.5]];
function CK(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXS,z);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,6.0,CK(-10,30,40,30,0,6.0)],[6.0,14.6,CK(30,36,32,30,6.0,14.6,1.25)],[14.6,25.0,CK(36,28,30,32,14.6,25.0,1.25)],[25.0,T.YAY,CK(10,0,40,50,25.0,27.0,1.3)],[T.YAY,T.ROW,CK(0,5,50,40,T.YAY,T.ROW,1.2)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(5,0,40,38,T.ROW,T.DANCE)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.4,'bark'],[3.0,'ta'],[3.5,'up'],[6.6,'lean'],[9.4,'ta'],[11.0,'lean'],[14.0,'ta'],[T.R2,'lower'],[16.5,'lean'],[20.2,'ta'],[21.1,'lean'],[24.4,'ta'],[T.R3,'lower2'],
 [27.1,'lean'],[27.8,'wobble'],[T.FALL+0.3,'fall'],[28.6,'bark'],[29.6,'laugh'],[30.4,'laugh'],[T.DCR,'crawl'],[T.YAY,'confetti'],[36.0,'bark'],[37.4,'drop'],[T.DANCE,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
