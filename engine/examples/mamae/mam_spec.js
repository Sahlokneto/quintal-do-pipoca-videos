// ===== Mamãe da Rua =====
makeBubs([['Eu sou a mamãe da rua!',40],['Num pé só, hein!',50],['Pode atravessar!',50],['Ah, me pegou!',56],['Agora eu ajudo!',50],['Volta, volta!',60],
 ['Ai, me pegaram!',50],['Ufa, escapei!',56],['Vem, Pipoca!',64],['Ele não pulou num pé só!',36],['Mas é rápido demais!',42],['Agora o Pipoca é a mamãe!',34],
 ['Ele pegou todo mundo!',40],['Amanhã eu sou a mamãe!',38]]);
radio.visible=false;
// rua cinza + faixa tracejada + calçadas de giz
(function(){var r=box(7.2,0.04,4.4,0x8d939c);r.position.set(0,0.07,0);r.castShadow=false;scene.add(r);
 for(var i=0;i<6;i++){var d=box(0.7,0.02,0.14,0xffd23f);d.position.set(-3.0+i*1.2,0.1,0);d.castShadow=false;scene.add(d);}
 [-2.3,2.3].forEach(function(z){var l=box(7.2,0.03,0.16,0xffffff);l.position.set(0,0.1,z);l.castShadow=false;scene.add(l);});
 for(var i=0;i<10;i++){var a=i*0.63,f=new THREE.Group();f.position.set((i%2?-1:1)*(3.9+0.2*Math.sin(i)),0,-3.6+i*0.8);scene.add(f);
  var st=box(0.06,0.35,0.06,0x2f9e5b);st.position.y=0.17;f.add(st);var fl=box(0.24,0.08,0.24,[0xff5d8f,0xffd23f,0xffffff,0xc39bff][i%4]);fl.position.y=0.38;f.add(fl);}})();
var T={R1:6.6,R2:12.8,R3:20.5,R4:31.0,YAY:37.8,ROW:39.0,DANCE:41.0,WAVE:55.5,END:60};
var END=T.END;
function HOPF(lead){return function(t){return {pose:'none',y:0.22*Math.abs(Math.sin(t*9)),A:{lR:0.95,lL:-0.15,aLz:-0.75,aRz:0.75,aLx:-0.25,aRx:-0.25,eL:-0.3,eR:-0.3},face:'focus'};};}
var HOP=HOPF();
function lunge(t,u){var w=Math.sin(PI*u);return {pose:'none',pitch:0.25*w,A:{aLx:-1.6*w-0.2,aRx:-1.6*w-0.2,aLz:0,aRz:0},face:'focus'};}
function hopTo(t0,t1,a,b){return mv(t0,t1,[a,b],'none',HOP);}
function fallSit(t0,p,yaw,dur,p0){return cust(t0,t0+(dur||0.5),function(t,u){var k=ez(u);return {p:p0?L2(p0,p,k):p,yaw:yaw,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,pitch:-0.25*Math.sin(PI*u),face:'wow',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-1.8*k,aRx:-1.8*k}};});}
function sitLaugh(t0,t1,p,yaw){return cust(t0,t1,function(t){return {p:p,yaw:yaw,pose:'sitg',face:'tongue',roll:0.06*Math.sin(t*13),A:{aLx:-1.0,aRx:-1.0,eL:-1.1,eR:-1.1}};});}
function standUp(t0,t1,p,yaw){return cust(t0,t1,function(t,u){var k=1-ez(u);return {p:p,yaw:yaw,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'happy',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-2.6,aRx:-2.6,aLz:-0.4,aRz:0.4}};});}
var F=-3.0,N=3.0;  // calçadas
var STY={leo:0,bia:3,teo:2,duda:1},FX={leo:-1.95,teo:-0.65,bia:0.65,duda:1.95},FIN={},DF=[0,4.4];
['leo','teo','bia','duda'].forEach(function(n){FIN[n]=[FX[n],3.4];});
function tail(n,p,yaw){return [standUp(T.YAY,T.YAY+0.6,p,yaw),hold(T.YAY+0.6,T.ROW,p,yaw,'cheer',{face:'happy'}),
 mv(T.ROW,40.6,[p,FIN[n]],'walk',{face:'happy'}),turnTo(40.6,40.9,FIN[n],yawTo(p,FIN[n]),0,'stand',{face:'happy'}),hold(40.9,T.DANCE,FIN[n],0,'cheer',{face:'happy'}),
 cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
// rodada 4: travessia de todos; o Pipoca pega um por um
var LANE={leo:-2.1,teo:-0.7,bia:0.7,duda:2.1},TAG4={leo:32.2,teo:33.0,bia:33.8,duda:34.6};
function z4(t){return F+6*(t-T.R4)/4.5;}
function r4(n){var tg=TAG4[n],p=[LANE[n],z4(tg)];return [hold(29.8,T.R4,[LANE[n],F],0,'stand',{face:'focus'}),mv(T.R4,tg,[[LANE[n],F],p],'none',HOP),fallSit(tg,p,0,0.5),sitLaugh(tg+0.5,T.YAY,p,0)].concat(tail(n,p,0));}
// ----- Léo -----
var L0=[-1.6,F],LZ=[[-1.6,N],[-1.6,1.2],[-2.7,0.2],[-2.2,-1.2],[-1.6,F]],LC=[-1.6,-1.4];
TL.leo=[hold(0,0.2,[-4,-4.2],yawTo([-4,-4.2],L0),'stand'),mv(0.2,2.8,[[-4,-4.2],L0],'walk',{face:'happy'}),turnTo(2.8,3.2,L0,yawTo([-4,-4.2],L0),0,'stand',{face:'happy'}),
 hold(3.2,T.R1,L0,0,'stand',{face:'happy'}),hopTo(T.R1,9.8,L0,[-1.6,N]),turnTo(9.8,10.4,[-1.6,N],0,PI,'stand',{face:'happy'}),hold(10.4,T.R2,[-1.6,N],PI,'laugh',{face:'happy'}),
 mv(T.R2,16.4,LZ,'none',HOP),turnTo(16.4,16.8,[-1.6,F],PI,0,'cheer',{face:'happy'}),hold(16.8,18.2,[-1.6,F],0,'cheer',{face:'happy'}),
 hold(18.2,T.R3,[-1.6,F],0.5,'wave',{face:'happy'}),hopTo(T.R3,22.0,[-1.6,F],LC),hold(22.0,23.0,LC,0,'stand',{face:'wow'}),hold(23.0,24.0,LC,0.6,'look',{face:'wow'}),hold(24.0,28.0,LC,0.4,'laugh',{face:'tongue'}),
 mv(28.0,29.8,[LC,[-2.1,F]],'walk',{face:'happy'})].concat(r4('leo'));
// ----- Teo -----
var T0=[0,F],TC=[0.4,-1.0],TM=[-0.7,0],TM2=[-1.2,0],TL3=[-1.3,-0.6];
TL.teo=[hold(0,0.2,[0.3,-5.5],0,'stand'),mv(0.2,2.8,[[0.3,-5.5],[0.6,-4.2],T0],'walk',{face:'happy'}),turnTo(2.8,3.2,T0,PI,0,'stand',{face:'happy'}),
 hold(3.2,T.R1,T0,0,'stand',{face:'happy'}),mv(T.R1,8.2,[T0,TC],'none',HOP),hold(8.2,9.0,TC,0,'stand',{face:'wow'}),hold(9.0,10.4,TC,-0.4,'laugh',{face:'tongue'}),
 mv(10.4,11.6,[TC,TM],'walk',{face:'happy'}),turnTo(11.6,12.0,TM,yawTo(TC,TM),PI,'stand',{face:'focus'}),hold(12.0,T.R2,TM,PI,'cheer',{face:'focus'}),
 mv(T.R2,14.2,[TM,[-1.2,0.5]],'none',HOP),cust(14.2,14.9,function(t,u){var s=lunge(t,u);s.p=[-1.2,0.5];s.yaw=-PI/2-0.3;return s;}),hold(14.9,16.4,[-1.2,0.5],-PI/2,'look',{face:'wow'}),
 mv(16.4,17.6,[[-1.2,0.5],TM2],'walk',{face:'happy'}),turnTo(17.6,18.0,TM2,PI/2,PI,'stand',{face:'focus'}),hold(18.0,T.R3,TM2,PI,'stand',{face:'focus'}),
 mv(T.R3,21.6,[TM2,TL3],'none',HOP),cust(21.6,22.3,function(t,u){var s=lunge(t,u);s.p=TL3;s.yaw=yawTo(TL3,LC);return s;}),hold(22.3,24.0,TL3,yawTo(TL3,LC),'cheer',{face:'happy'}),
 hold(24.0,25.8,TL3,0.3,'stand',{face:'focus'}),hold(25.8,28.0,TL3,0.3,'laugh',{face:'tongue'}),mv(28.0,29.8,[TL3,[-0.7,F]],'walk',{face:'happy'})].concat(r4('teo'));
// ----- Bia (mamãe) -----
var B0=[0,0],BC=[0.4,-0.1],BM=[0.7,0],BC2=[1.05,0.4],BM3=[0,0],BL=[-0.25,0.3],BLU=[0.15,0.3];
TL.bia=[hold(0,0.2,[3.6,2.4],yawTo([3.6,2.4],B0),'stand'),mv(0.2,2.8,[[3.6,2.4],B0],'walk',{face:'happy'}),turnTo(2.8,3.2,B0,yawTo([3.6,2.4],B0),PI,'stand',{face:'happy'}),
 hold(3.2,6.0,B0,PI,'cheer',{face:'happy'}),hold(6.0,T.R1,B0,PI,'stand',{face:'focus'}),mv(T.R1,7.6,[B0,BC],'none',HOP),cust(7.6,8.3,function(t,u){var s=lunge(t,u);s.p=BC;s.yaw=PI;return s;}),
 hold(8.3,10.0,BC,PI,'cheer',{face:'happy'}),mv(10.0,11.0,[BC,BM],'walk',{face:'happy'}),turnTo(11.0,11.4,BM,PI/2,0,'stand',{face:'focus'}),hold(11.4,T.R2,BM,0,'stand',{face:'focus'}),
 mv(T.R2,13.4,[BM,BC2],'none',HOP),cust(13.4,14.1,function(t,u){var s=lunge(t,u);s.p=BC2;s.yaw=yawTo(BC2,[1.6,1.0]);return s;}),hold(14.1,16.4,BC2,yawTo(BC2,[1.6,1.0]),'cheer',{face:'happy'}),
 mv(16.4,17.4,[BC2,BM3],'walk',{face:'happy'}),turnTo(17.4,17.8,BM3,-PI/2,PI,'stand',{face:'focus'}),hold(17.8,22.6,BM3,PI,'stand',{face:'focus'}),
 cust(22.6,23.2,function(t,u){var s=lunge(t,u);s.p=L2(BM3,BLU,ez(u));s.yaw=PI/2;return s;}),fallSit(23.2,BL,PI/2,0.5,BLU),sitLaugh(23.7,27.4,BL,PI/2),
 standUp(27.4,28.0,BL,PI/2),mv(28.0,29.8,[BL,[0.7,F]],'walk',{face:'happy'})].concat(r4('bia'));
// ----- Duda -----
var D0=[1.6,F],DC=[1.6,1.0],DM=[1.2,0],DL=[1.45,0.3],DLU=[1.05,0.3];
TL.duda=[hold(0,0.2,[4.2,-4.0],yawTo([4.2,-4.0],D0),'stand'),mv(0.2,2.8,[[4.2,-4.0],D0],'walk',{face:'happy'}),turnTo(2.8,3.2,D0,yawTo([4.2,-4.0],D0),0,'stand',{face:'happy'}),
 hold(3.2,T.R1,D0,0,'stand',{face:'happy'}),hopTo(T.R1,9.8,D0,[1.6,N]),turnTo(9.8,10.4,[1.6,N],0,PI,'stand',{face:'happy'}),hold(10.4,T.R2,[1.6,N],PI,'stand',{face:'happy'}),
 mv(T.R2,14.0,[[1.6,N],DC],'none',HOP),hold(14.0,14.6,DC,PI,'stand',{face:'wow'}),hold(14.6,16.4,DC,PI,'laugh',{face:'tongue'}),
 mv(16.4,17.4,[DC,DM],'walk',{face:'happy'}),turnTo(17.4,17.8,DM,PI,PI,'stand',{face:'focus'}),hold(17.8,22.6,DM,PI,'stand',{face:'focus'}),
 cust(22.6,23.2,function(t,u){var s=lunge(t,u);s.p=L2(DM,DLU,ez(u));s.yaw=-PI/2;return s;}),fallSit(23.2,DL,-PI/2,0.5,DLU),sitLaugh(23.7,27.4,DL,-PI/2),
 standUp(27.4,28.0,DL,-PI/2),mv(28.0,29.8,[DL,[1.5,-0.6],[2.1,F]],'walk',{face:'happy'})].concat(r4('duda'));
// ----- Pipoca -----
var P0=[2.7,-3.3],P1=[0.6,F],PN=[0.6,N],PM=[0,0.4];
var PTAG=['leo','teo','bia','duda'].map(function(n){return [TAG4[n],[LANE[n],z4(TAG4[n])+0.75]];});
DG=[hold(0,0.4,[4.6,-1.5],yawTo([4.6,-1.5],P0),'stand'),mv(0.4,2.6,[[4.6,-1.5],P0],'drun'),turnTo(2.6,3.0,P0,yawTo([4.6,-1.5],P0),-0.4,'sit'),
 hold(3.0,8.2,P0,-0.4,'sit',{tailF:24}),hold(8.2,9.0,P0,-0.4,'bark'),hold(9.0,14.0,P0,-0.2,'sit',{tailF:24}),hold(14.0,14.8,P0,0.1,'bark'),hold(14.8,18.4,P0,0.1,'sit'),
 mv(18.4,19.6,[P0,[1.6,-3.6],P1],'dwalk'),turnTo(19.6,19.9,P1,-PI/2,0,'stand'),hold(19.9,T.R3,P1,0,'stand',{tailF:30}),
 mv(T.R3+0.4,23.4,[P1,[0.6,-1.0],[0.6,0],[0.6,1.0],PN],'drun'),cust(23.4,27.6,function(t){return {p:PN,yaw:lerpAng(PI,0.2,S(t,23.4,24.0)),pose:'hind',wig:1,lift:S(t,23.4,23.8),tailF:36,tailA:1.2};}),
 mv(29.0,30.2,[PN,[1.4,1.6],PM],'dwalk'),turnTo(30.2,T.R4,PM,yawTo([1.4,1.6],PM),PI,'stand',{tailF:30})];
(function(){var prev=PM,t=T.R4;PTAG.forEach(function(e,i){DG.push(mv(t,e[0]-0.25,[prev,e[1]],'drun'));
 DG.push(cust(e[0]-0.25,e[0]+0.45,function(tt,u){return {p:e[1],yaw:PI,pose:'hind',lift:Math.sin(PI*u),hx:0.6,tailF:40,tailA:1.2};}));prev=e[1];t=e[0]+0.45;});
 var last=prev;DG.push(cust(t,T.YAY,function(tt){return {p:last,yaw:PI,pose:'party'};}));
 DG.push(mv(T.YAY,38.8,[last,[3.0,3.6],[1.3,4.5],DF],'drun'));DG.push(turnTo(38.8,39.0,DF,-PI/2,0,'stand'));DG.push(hold(39.0,END+2,DF,0,'party'));})();
// ----- estrelinha dos pegas -----
function starTex(){var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d');x.fillStyle='#ffd23f';x.strokeStyle='#ff8a00';x.lineWidth=6;x.beginPath();
 for(var i=0;i<10;i++){var r=i%2?24:58,a=i*PI/5-PI/2;x.lineTo(64+r*Math.cos(a),64+r*Math.sin(a));}x.closePath();x.fill();x.stroke();var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
var STAR=new THREE.Mesh(new THREE.PlaneGeometry(0.8,0.8),new THREE.MeshBasicMaterial({map:starTex(),transparent:true,depthTest:false}));STAR.renderOrder=9;scene.add(STAR);
var TAGS=[[8.0,'teo',1.2],[13.8,'duda',1.2],[22.0,'leo',1.2],[23.1,null,1.7,[0.6,0.3]]];
['leo','teo','bia','duda'].forEach(function(n){TAGS.push([TAG4[n],n,1.2]);});
EXTRA=function(t){STAR.visible=false;
 TAGS.forEach(function(e){if(t>=e[0]&&t<e[0]+0.45){var u=(t-e[0])/0.45,p;if(e[1]){var q=KIDS[e[1]].root.position;p=[q.x,q.z];}else p=e[3];
  STAR.visible=true;STAR.position.set(p[0],e[2],p[1]);STAR.quaternion.copy(camera.quaternion);STAR.rotateZ(u*2);STAR.scale.setScalar(Math.max(0.001,back(u*2)*(1-u)*1.4));}});};
BURST=[[T.YAY,[0,0.3],1.4],[T.DANCE,[0,3.4],2.2],[T.DANCE+3,[0,3.4],2.2]];
BW=[['Eu sou a mamãe da rua!',3.2,4.7,kp('bia',2.2,0),1],['Num pé só, hein!',4.8,6.0,kp('duda',2.2,0),1],['Pode atravessar!',6.0,7.3,kp('bia',2.2,0),1],
 ['Ah, me pegou!',9.0,10.4,kp('teo',2.2,0),1],['Agora eu ajudo!',10.6,12.0,kp('teo',2.2,0),1],['Volta, volta!',12.0,13.0,kp('teo',2.2,0),1],
 ['Ai, me pegaram!',14.6,16.0,kp('duda',2.2,0),1],['Ufa, escapei!',16.6,18.0,kp('leo',2.2,0),1],['Vem, Pipoca!',18.2,19.6,kp('leo',2.2,0),1],
 ['Ele não pulou num pé só!',24.2,25.7,kp('teo',2.2,0),1],['Mas é rápido demais!',25.9,27.3,kp('duda',1.8,0),1],['Agora o Pipoca é a mamãe!',27.5,28.9,kp('bia',2.2,0),1],
 ['Ele pegou todo mundo!',36.0,37.4,kp('leo',1.8,0),1],['Amanhã eu sou a mamãe!',50.5,54.5,kp('teo',2.9,0.3),1]];
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.12,[],z||1.05);};}
var FL=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.R1,CA(25,10,46,40,0,T.R1)],[T.R1,T.R2,CA(10,-10,40,38,T.R1,T.R2)],[T.R2,T.R3,CA(-10,15,38,40,T.R2,T.R3)],
 [T.R3,T.R4,CA(15,0,40,40,T.R3,T.R4)],[T.R4,T.YAY,CA(0,-15,40,42,T.R4,T.YAY)],[T.YAY,T.ROW,CA(-15,0,42,42,T.YAY,T.ROW)],
 [T.ROW,T.DANCE,function(t){return mixCam(CA(0,0,42,42,0,1)(t),FL(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[3.2,'ta'],[6.0,'go'],[T.R2-0.8,'go'],[T.R3,'go'],[T.R4,'go'],[8.2,'bark'],[14.0,'bark'],[9.0,'laugh'],[14.6,'laugh'],[16.6,'ta'],[23.2,'bonk'],[24.0,'bark'],[24.3,'laugh'],
 [25.9,'laugh'],[36.0,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
TAGS.forEach(function(e){if(e[1])EV.push([e[0],'tag']);});
[T.R1,T.R2,T.R3,T.R4].forEach(function(r){for(var k=0;k<12;k++)EV.push([r+k*0.35,'hop']);});
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
