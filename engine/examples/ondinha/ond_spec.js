// ===== Pular Ondinha =====
makeBubs([['Vamos pular ondinha!',40],['Ondinha baixinha!',46],['Moleza!',66],['Au! Au!',80],['Não é cobra, Pipoca!',40],['Ondas maiores!',50],
 ['Ui, encostou!',54],['Ondas gigantes!',48],['Consegui!',62],['Pipoca, devolve!',48],['Olha, ele faz ondinha!',38],['Pipoca, mestre da ondinha!',32],['E você, pula a ondinha?',36]]);
radio.visible=false;
var T={PICK:3.2,R1:4.4,R2:13.4,TFAIL:17.4,R3:20.6,BIG:23.4,DOGGO:25.6,GRAB:27.0,DOGWAVE:29.5,JALL:31.5,YAY:35.0,DROP:35.4,ROW:36.0,DANCE:38.5,WAVE:55.5,END:60};
var END=T.END;
var WF=1.6;
function AMP(t){
 if(t<3.8)return 0;if(t<13.4)return 0.2*S(t,3.8,4.6);if(t<20.6)return lerp(0.2,0.36,S(t,13.6,14.2));if(t<24.6)return lerp(0.36,0.62,S(t,20.8,21.6));
 if(t<T.GRAB)return lerp(0.62,0.3,S(t,24.6,25.2));if(t<T.DOGWAVE)return lerp(0.1,0.05,S(t,27.0,27.6));if(t<34.6)return lerp(0.05,0.28,S(t,T.DOGWAVE,30.2));return 0.28*(1-S(t,34.6,35.2));}
// ----- corda -----
var ROPEM=mat(0xe8453c),ROPE=null;
var _a=new THREE.Vector3(),_b=new THREE.Vector3();
function handsMid(n){var k=KIDS[n];k.aL.e.children[1].getWorldPosition(_a);k.aR.e.children[1].getWorldPosition(_b);return _a.clone().add(_b).multiplyScalar(0.5);}
function mouth(){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.1,0.55));}
var G0=V(-1.6,0.06,0),G1=V(1.6,0.06,0),D0=V(-0.4,0.06,0.0),D1=V(2.2,0.06,0.5);
function ropePts(A,B,t){var amp=AMP(t),ph=2*PI*WF*t,pts=[];
 for(var i=0;i<=40;i++){var u=i/40,p=A.clone().lerp(B,u);
  var ye=(A.y-0.06)*Math.exp(-u*9)+(B.y-0.06)*Math.exp(-(1-u)*9),env=Math.pow(Math.sin(PI*u),0.6);
  p.y=0.06+ye+amp*env*(0.5+0.5*Math.sin(ph-2*PI*1.3*u));p.z+=amp*0.35*Math.sin(ph*0.5-2*PI*u)*Math.sin(PI*u);pts.push(p);}
 return pts;}
function _unused(x,t){return 0.06+AMP(t)*Math.pow(Math.sin(PI*clamp((x+1.1)/2.2,0,1)),0.6)*(0.5+0.5*Math.sin(2*PI*WF*t-2*PI*1.3*clamp((x+1.1)/2.2,0,1)));}
// ----- poses -----
function crouch(p,yaw,k,face){var f=1.0*k,sh=0.72*Math.sin(f);
 return {p:[p[0]-Math.sin(yaw)*sh,p[1]-Math.cos(yaw)*sh],yaw:yaw,pose:'none',pitch:f,y:0.72*(1-Math.cos(f)),face:face||'focus',
  A:{lL:-f,lR:-f,aLx:-f-0.2,aRx:-f-0.2,aLz:0.15,aRz:-0.15,eL:-0.3,eR:-0.3,hx:-0.8*k}};}
function shake(t,s,k){var o=Math.sin(2*PI*WF*t)*(0.15+0.9*AMP(t));s.A.aLx=s.A.aRx=lerp(s.A.aLx,-1.35+o,k);s.A.eL=s.A.eR=-0.2;s.A.aLz=0.35;s.A.aRz=-0.35;return s;}
function holderUp(p,yaw,t){var k=S(t,T.PICK,3.8);if(t<T.PICK)return {p:p,yaw:yaw,pose:'stand',face:'happy'};var s=crouch(p,yaw,0.75*k,AMP(t)>0.4?'wow':'focus');return shake(t,s,k);}
// pulo: corre em linha reta e pula no meio
function jumpK(t0,t1,a,b,h,face,u0,u1){u0=u0||0.36;u1=u1||0.76;return cust(t0,t1,function(t,u){var y=yawTo(a,b),s={p:L2(a,b,u),yaw:y,face:face||'focus'};
 if(u<u0){s.pose='run';}else if(u<u1){var v=(u-u0)/(u1-u0);s.pose='none';s.y=h*4*v*(1-v);s.A={lL:-0.9*Math.sin(PI*v),lR:-0.3*Math.sin(PI*v),aLx:-2.5,aRx:-2.5,aLz:-0.3,aRz:0.3,eL:-0.3,eR:-0.3};s.face='wow';}
 else{s.pose='run';s.face='happy';}return s;});}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,1.0],bia:[-0.65,1.0],teo:[0.65,1.0],duda:[1.95,1.0]};
function ending(n,p,path){var c=[];var pts=[p].concat(path||[]).concat([FIN[n]]);c.push(mv(T.ROW,37.6,pts,'walk',{face:'happy'}));
 c.push(turnTo(37.6,37.9,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));c.push(hold(37.9,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function arrive(from,to,y1){return [hold(0,0.2,from,yawTo(from,to),'stand',{face:'happy'}),mv(0.2,2.6,[from,to],'walk',{face:'happy'}),turnTo(2.6,2.9,to,yawTo(from,to),y1,'stand',{face:'happy'})];}
var LH=[-2.6,0],DH=[2.6,0],LP=[-1.4,0];
// ----- Léo -----
TL.leo=arrive([-3.8,-1.4],LH,PI/2).concat([cust(2.9,T.GRAB,function(t){return holderUp(LH,PI/2,t);}),
 cust(T.GRAB,27.8,function(t,u){var s=crouch(L2(LH,LP,ez(u)),PI/2,0.75,'wow');s=shake(t,s,1);var k=S(t,27.3,27.8);s.pitch=lerp(s.pitch,1.42,k);s.y=lerp(s.y,0.22,k);s.A.aLx=s.A.aRx=lerp(s.A.aLx,-2.7,k);return s;}),
 cust(27.8,29.0,function(t){return {p:LP,yaw:PI/2,pose:'none',pitch:1.42,y:0.22,face:'tongue',A:{aLx:-2.7,aRx:-2.7,aLz:-0.2,aRz:0.2,eL:-0.2,eR:-0.2,lL:0.4*Math.sin(t*9),lR:-0.4*Math.sin(t*9)}};}),
 cust(29.0,29.8,function(t,u){var c=crouch(LP,PI/2,0.75,'happy');c=shake(t,c,1);var k=ez(u);c.pitch=lerp(1.42,c.pitch,k);c.y=lerp(0.22,c.y,k);c.p=L2([LP[0]+0.1,LP[1]],c.p,k);c.A.aLx=c.A.aRx=lerp(-2.7,c.A.aLx,k);return c;}),
 cust(29.8,T.DROP,function(t){var s=crouch(LP,PI/2,0.75,'happy');return shake(t,s,1);}),
 cust(T.DROP,T.ROW,function(t,u){var k=1-S(t,T.DROP,35.8);if(k<=0)return {p:LP,yaw:PI/2,pose:'cheer',face:'happy'};var s=crouch(LP,PI/2,0.75*k,'happy');return shake(t,s,k);})]).concat(ending('leo',LP,[[-1.6,0.4]]));
// ----- Duda -----
var DQ=[1.45,-1.8];
TL.duda=arrive([3.8,-1.4],DH,-PI/2).concat([cust(2.9,T.GRAB,function(t){return holderUp(DH,-PI/2,t);}),
 cust(T.GRAB,27.6,function(t,u){var s=crouch(DH,-PI/2,0.75,'wow');s=shake(t,s,1);var k=ez(u);s.pitch=lerp(s.pitch,-0.2,k);s.y=lerp(s.y,-0.35,k);s.A.aLx=s.A.aRx=lerp(s.A.aLx,-2.4,k);s.A.lL=s.A.lR=lerp(-0.75,-1.5,k);return s;}),
 cust(27.6,28.6,function(t){return {p:DH,yaw:-PI/2,pose:'none',pitch:-0.2,y:-0.35,face:t<28.0?'wow':'happy',A:{aLx:-2.4,aRx:-2.4,aLz:-0.4,aRz:0.4,lL:-1.5,lR:-1.5,eL:-0.2,eR:-0.2}};}),
 cust(28.6,29.0,function(t,u){var k=ez(u);return {p:DH,yaw:-PI/2,pose:'none',pitch:-0.2*(1-k),y:-0.35*(1-k),face:'happy',A:{lL:-1.5*(1-k),lR:-1.5*(1-k),aLx:-2.4*(1-k),aRx:-2.4*(1-k)}};}),
 mv(29.0,30.0,[DH,[2.7,-1.0],DQ],'walk',{face:'happy'}),turnTo(30.0,30.3,DQ,yawTo([2.7,-1.0],DQ),0,'stand',{face:'focus'}),hold(30.3,T.JALL,DQ,0,'look',{face:'focus'}),
 jumpK(T.JALL,33.2,DQ,[1.45,1.5],0.85,'focus',0.38,0.78),hold(33.2,T.ROW,[1.45,1.5],0,'cheer',{face:'happy'})]).concat(ending('duda',[1.45,1.5],[]));
// ----- Bia -----
var BWP=[-0.6,2.6],BQ=[0.2,-2.0],BF=[0.2,1.7],BB=[0.2,-2.0],BQ3=[0.15,-1.8];
TL.bia=arrive([-2.4,-4.4],BQ,0).concat([hold(2.9,6.0,BQ,0,'stand',function(t){if(t>3.0&&t<4.2)return {pose:'cheer',face:'happy'};return {face:'happy'};}),
 jumpK(6.0,7.6,BQ,BF,0.75,'focus'),mv(7.6,8.3,[BF,BWP],'walk',{face:'happy'}),turnTo(8.3,8.6,BWP,yawTo(BF,BWP),0,'stand',{face:'happy'}),
 cust(8.6,13.6,function(t){var s={p:BWP,yaw:0,pose:'clap',face:'happy'};if(t>9.4){s.yaw=lerpAng(0,yawTo(BWP,DS),S(t,10.6,11.0));s.pose=t>11.6&&t<13.0?'none':'stand';if(s.pose==='none'){s.A={aRx:-1.6,aRz:0.3,eR:-0.2,aLx:-0.2};}}return s;}),
 mv(13.6,14.4,[BWP,BF],'walk',{face:'happy'}),turnTo(14.4,14.7,BF,yawTo(BWP,BF),PI,'stand',{face:'focus'}),hold(14.7,15.0,BF,PI,'stand',{face:'focus'}),jumpK(15.0,16.6,BF,BB,0.8,'focus'),turnTo(16.6,17.0,BB,PI,0.4,'stand',{face:'happy'}),
 cust(17.0,22.5,function(t){var s={p:BB,yaw:lerpAng(0.4,0,S(t,21.6,22.0)),pose:'clap',face:'happy'};if(t>18.4&&t<19.6){s.pose='laugh';s.face='tongue';}if(t>20.6)s.pose='look';return s;}),
 jumpK(22.5,24.2,BB,BF,1.05,'focus',0.36,0.8),
 cust(24.2,28.0,function(t){var s={p:BF,yaw:0,pose:t<25.4?'cheer':'stand',face:'happy'};if(t>25.4)s.yaw=lerpAng(0,yawTo(BF,[2.0,0.6]),S(t,25.4,25.9));if(t>26.7){s.pose='none';s.face='wow';s.A={aLx:-1.6,aRx:-1.6,aLz:-0.6,aRz:0.6};}return s;}),
 cust(28.0,30.4,function(t){var c=mv(28.0,30.0,[BF,[-3.0,1.3],[-3.0,-1.2],BQ3],'walk',{face:'happy'});var s=clipAt([c],Math.min(t,30.0));if(t<29.6&&t>28.4)s.face='tongue';
  if(t>=30.0)s.yaw=lerpAng(s.yaw,0,S(t,30.0,30.4));return s;}),hold(30.4,T.JALL,BQ3,0,'look',{face:'focus'}),
 jumpK(T.JALL,33.2,BQ3,[0.15,1.5],0.85,'focus',0.38,0.78),hold(33.2,T.ROW,[0.15,1.5],0,'cheer',{face:'happy'})]).concat(ending('bia',[0.15,1.5],[]));
// ----- Teo -----
var TQ=[1.1,-2.0],TF=[1.1,1.7],TS=[1.1,-0.7],TOUT=[1.8,-2.5],TQ3=[0.8,-1.8];
TL.teo=arrive([2.4,-4.6],TQ,0).concat([hold(2.9,8.0,TQ,0,'clap',function(t){return t<6.0?{pose:'stand',face:'happy'}:{face:'happy'};}),
 jumpK(8.0,9.6,TQ,TF,0.75,'focus'),
 cust(9.6,15.0,function(t){var s={p:TF,yaw:0,pose:t<11.0?'cheer':'stand',face:'happy'};if(t>10.6&&t<13.0){s.yaw=lerpAng(0,yawTo(TF,DS),S(t,10.6,11.0));s.pose='laugh';}
  if(t>=13.0)s.yaw=lerpAng(yawTo(TF,DS),PI,S(t,13.0,13.6));if(t>=15.0)s.pose='look';return s;}),
 hold(15.0,16.6,TF,PI,'clap',{face:'happy'}),
 jumpK(16.6,17.4,TF,[1.1,-0.55],0.22,'focus',0.42,0.95),
 cust(17.4,17.9,function(t,u){var k=ez(u);return {p:L2([1.1,-0.55],TS,k),yaw:PI,pose:'none',roll:0.25*Math.sin(t*20)*(1-k),pitch:-0.3*k,y:-0.55*k,face:'wow',A:{aLx:-2.2,aRx:-2.2,aLz:-0.5,aRz:0.5,lL:-1.5*k,lR:-1.2*k}};}),
 cust(17.9,19.4,function(t){return {p:TS,yaw:PI,pose:'none',pitch:-0.3,y:-0.55,face:'tongue',A:{aLx:-0.6,aRx:-0.6,aLz:-0.5,aRz:0.5,lL:-1.5,lR:-1.2+0.2*Math.sin(t*8)}};}),
 cust(19.4,19.8,function(t,u){var k=1-ez(u);return {p:TS,yaw:PI,pose:'none',pitch:-0.3*k,y:-0.55*k,face:'happy',A:{lL:-1.5*k,lR:-1.2*k}};}),
 mv(19.8,20.6,[TS,TOUT],'walk',{face:'happy'}),turnTo(20.6,20.9,TOUT,yawTo(TS,TOUT),-0.2,'stand',{face:'happy'}),
 cust(20.9,29.0,function(t){var s={p:TOUT,yaw:-0.2,pose:'clap',face:'happy'};if(t>24.2&&t<25.4)s.pose='cheer';if(t>25.4)s.yaw=lerpAng(-0.2,yawTo(TOUT,[2.4,0.6]),S(t,25.4,25.8));if(t>26.7&&t<27.6){s.pose='none';s.face='wow';s.A={aLx:-1.6,aRx:-1.6,aLz:-0.6,aRz:0.6};}if(t>27.6){s.pose='laugh';s.face='tongue';}return s;}),
 mv(29.0,30.0,[TOUT,TQ3],'walk',{face:'happy'}),turnTo(30.0,30.3,TQ3,yawTo(TOUT,TQ3),0,'stand',{face:'focus'}),hold(30.3,T.JALL,TQ3,0,'look',{face:'focus'}),
 jumpK(T.JALL,33.2,TQ3,[0.8,1.5],0.85,'focus',0.38,0.78),hold(33.2,T.ROW,[0.8,1.5],0,'cheer',{face:'happy'})]).concat(ending('teo',[0.8,1.5],[]));
// ----- Pipoca -----
var DS=[3.2,2.2],GP=[1.6,0.9],DR=[3.8,1.4],DP=[3.2,0.5],DF=[0,2.1];
var DSY=yawTo(DS,[0,0]);
DG=[hold(0,0.3,[4.6,3.4],-2.4,'stand'),mv(0.3,2.4,[[4.6,3.4],DS],'drun'),turnTo(2.4,2.7,DS,yawTo([4.6,3.4],DS),DSY,'sit'),
 cust(2.7,10.6,function(t){return {p:DS,yaw:DSY,pose:'sit',tailF:24,hz:t>4.6?0.3*Math.sin(t*2.2):0};}),
 cust(10.6,11.8,function(t){return {p:DS,yaw:DSY,pose:'bark',tailF:40};}),
 cust(11.8,24.6,function(t){return {p:DS,yaw:DSY,pose:'sit',tailF:24,hz:(t>21&&t<24.6)?0.35*Math.sin(t*3):0.2*Math.sin(t*1.7)};}),
 hold(24.6,T.DOGGO,DS,DSY,'bark'),mv(T.DOGGO,26.4,[DS,[2.4,1.8],GP],'drun',{tailF:40}),turnTo(26.4,26.7,GP,yawTo([2.4,1.8],GP),PI,'stand'),hold(26.7,27.0,GP,PI,'stand',{hx:0.35,tailF:40}),turnTo(27.0,27.35,GP,PI,yawTo(GP,[2.2,1.6]),'stand',{tailF:40}),
 mv(27.35,28.2,[GP,[2.2,1.6],DR],'drun',{tailF:44,tailA:1.2}),turnTo(28.2,28.6,DR,yawTo([2.2,1.6],DR),-PI/2-0.4,'stand'),
 mv(28.6,T.DOGWAVE,[DR,DP],'dwalk',{tailF:30}),
 cust(T.DOGWAVE,T.YAY,function(t){var y=lerpAng(yawTo(DR,DP),-PI/2,S(t,T.DOGWAVE,29.8));return {p:DP,yaw:y,pose:'stand',hz:0.45*Math.sin(2*PI*WF*t)*S(t,29.6,30.2),hx:0.15*Math.sin(2*PI*WF*t),tailF:40,tailA:1.1};}),
 cust(T.YAY,T.ROW,function(t){return {p:DP,yaw:-PI/2+0.6*S(t,T.YAY,T.YAY+0.4),pose:'hind',lift:S(t,T.YAY,T.YAY+0.3),wig:1,tailF:40};}),
 mv(T.ROW,38.0,[DP,[2.9,2.1],DF],'dwalk',{tailF:30}),turnTo(38.0,38.3,DF,-PI/2,0,'sit'),hold(38.3,T.DANCE,DF,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DF,0,'party')];
// ----- corda nas mãos / boca -----
EXTRA=function(t){var A,B;
 if(t<T.PICK){A=G0.clone();B=G1.clone();}
 else if(t<T.DROP){var u=S(t,T.PICK,3.6);A=G0.clone().lerp(handsMid('leo'),u);
  if(t<T.GRAB-0.1)B=G1.clone().lerp(handsMid('duda'),u);else{var w=S(t,T.GRAB-0.1,T.GRAB+0.05);B=handsMid('duda').lerp(mouth(),w);}}
 else{var u2=S(t,T.DROP,35.7);A=handsMid('leo').lerp(D0,u2);B=mouth().lerp(D1,u2);if(t>=35.7){A=D0.clone();B=D1.clone();}}
 if(ROPE){scene.remove(ROPE);ROPE.geometry.dispose();}
 ROPE=new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ropePts(A,B,t)),64,0.06,8,false),ROPEM);ROPE.castShadow=true;scene.add(ROPE);};
BURST=[[T.YAY,[0.6,1.2],1.4],[T.DANCE,[0,0.6],2.2],[T.DANCE+3,[0,0.6],2.2]];
BW=[['Vamos pular ondinha!',3.0,4.3,kp('bia',2.6,0),1],['Ondinha baixinha!',4.4,5.6,kp('duda',2.2,-0.3),1],['Moleza!',9.8,10.6,kp('teo',2.6,0),0.9],
 ['Au! Au!',10.7,11.7,dp(1.3,0),0.8],['Não é cobra, Pipoca!',11.8,13.1,kp('bia',2.6,0),1.05],['Ondas maiores!',13.4,14.6,kp('leo',2.2,0.3),1],
 ['Ui, encostou!',18.2,19.4,kp('teo',1.8,0),1],['Ondas gigantes!',20.6,21.8,kp('duda',2.2,-0.3),1],['Consegui!',24.3,25.4,kp('bia',2.6,0),0.95],
 ['Pipoca, devolve!',27.9,29.1,kp('duda',1.9,0),1],['Olha, ele faz ondinha!',29.8,31.1,kp('bia',2.6,0),1.05],['Pipoca, mestre da ondinha!',33.4,34.8,kp('teo',2.6,0),1.15],
 ['E você, pula a ondinha?',50.0,54.0,kp('bia',2.9,0.2),1.3]];
var EXS=[[-3.0,0],[3.0,0],[0,-2.0],[0,1.7]];
function CK(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXS,z);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,6.0,CK(10,38,52,44,0,6.0,1.3)],[6.0,13.4,CK(38,44,44,40,6.0,13.4,1.35)],[13.4,20.6,CK(44,34,40,44,13.4,20.6,1.35)],[20.6,26.0,CK(34,42,44,40,20.6,26.0,1.35)],
 [26.0,T.ROW,CK(42,30,40,44,26.0,30.0,1.3)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(30,0,44,30,T.ROW,T.DANCE)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.4,'bark'],[3.0,'ta'],[3.4,'up'],[6.6,'boing'],[8.6,'boing'],[9.8,'ta'],[10.7,'bark'],[11.2,'bark'],[T.R2,'raise'],[15.6,'boing'],[17.1,'snap'],[17.8,'thud'],[18.4,'laugh'],
 [T.R3,'raise2'],[23.1,'boing'],[24.3,'ta'],[24.7,'bark'],[T.DOGGO,'whoosh'],[T.GRAB,'snap'],[27.6,'thud'],[27.9,'thud'],[28.2,'laugh'],[29.0,'laugh'],[T.DOGWAVE+0.3,'wiggle'],
 [32.1,'boing'],[32.15,'boing'],[33.3,'ta'],[T.YAY,'confetti'],[35.2,'bark'],[T.DANCE,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.4)*(w[4]||1)*1.25;
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
window.handsMid=handsMid;window.mouth=mouth;window.dogS=dogState;
