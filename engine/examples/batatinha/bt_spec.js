// ===== Batatinha Frita 1, 2, 3 =====
makeBubs([['Batatinha frita... 1, 2, 3!',40],['Ops!',110],['Teo, volta pro começo!',40],['Atchim!',96],['Espirrou, mexeu!',50],['O rabinho mexeu!',52],
 ['Rabinho não vale!',52],['Hmmm...',96],['Batatinha...',70],['Au!',120],['O Pipoca chegou primeiro!',40],['Pipoca campeão!',56],['Batatinha frita, 1, 2, 3!',38],['Agora brinca você!',48]]);
radio.visible=false;
var T={C1:3.4,T1:6.4,FALL:8.0,C2:11.2,T2:14.0,SNZ:15.2,C3:19.2,T3:21.6,C4:25.6,T4:28.2,C5:31.2,HIT:32.7,ROW:38.6,DANCE:40.6,FRZ:49.4,UNF:51.2,WAVE:55.5,END:60};
var END=T.END;
var MOVES=[[3.6,6.5],[11.4,14.1],[19.4,21.7],[25.8,28.3]];
var LF=[0,2.0];
var PZ={a:{A:{aLx:0,aRx:0,aLz:-1.5,aRz:1.5,eL:0,eR:0,lL:-0.5},face:'focus'},
 b:{A:{aLx:-3.0,aRx:-3.0,aLz:-0.2,aRz:0.2,eL:0,eR:0},face:'focus'},
 c:{A:{lR:-1.2,lL:0,aLz:-1.2,aRz:1.2,aLx:0,aRx:0},face:'wow'},
 d:{A:{aLx:-0.4,aLz:-0.9,eL:-1.7,aRx:-3.0,aRz:0.3,eR:-0.3},roll:-0.15,face:'focus'},
 e:{A:{aLx:-1.6,aRx:-1.6,aLz:-0.3,aRz:0.3,eL:-0.9,eR:-0.9,lL:-0.7},pitch:0.15,face:'tongue'},
 f:{A:{aLx:-1.5,aRx:-1.5,eL:0,eR:0,lL:-0.6,lR:-0.6},sit:0.35,y:-0.12,face:'tongue'}};
function fzh(t0,t1,p,yaw,k,o){var f=PZ[k];return hold(t0,t1,p,yaw,'none',function(t,u){var s={A:f.A,face:f.face,roll:f.roll||0,sit:f.sit||0,y:f.y||0,pitch:f.pitch||0};
 var q=t-t0;if(q<0.2)s.y+=0.1*Math.sin(q/0.2*PI);if(o){var e=o(t,u);for(var kk in e)s[kk]=e[kk];}return s;});}
function sneak(t0,t1,a,b){return mv(t0,t1,[a,b],'walk',{face:'focus'});}
function P_cover(){return {pose:'none',A:{aLx:-2.5,aRx:-2.5,aLz:0.55,aRz:-0.55,eL:-1.7,eR:-1.7,hx:0.15},face:'idle'};}
function count(t0,t1){return cust(t0,t1,function(t){var s=P_cover();s.p=LF;s.yaw=0;s.y=0.03*Math.abs(Math.sin(t*7));s.roll=0.04*Math.sin(t*3.5);return s;});}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.35,1.0],bia:[-0.45,1.0],teo:[0.45,1.0],duda:[1.35,1.0]},DFIN=[0,2.0];
var FPZ={leo:'b',bia:'c',teo:'d',duda:'a'};
function ending(n,pts){var c=[];var P=pts.concat([FIN[n]]);c.push(mv(T.ROW,40.3,P,'walk',{face:'happy'}));
 c.push(turnTo(40.3,40.6,FIN[n],yawTo(P[P.length-2],FIN[n]),0,'stand',{face:'happy'}));
 c.push(cust(T.DANCE,T.FRZ,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(fzh(T.FRZ,T.UNF,FIN[n],0,FPZ[n]));
 c.push(cust(T.UNF,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function arrive(from,to){return [hold(0,0.2,from,yawTo(from,to),'walk',{face:'happy'}),mv(0.2,2.8,[from,to],'walk',{face:'happy'}),turnTo(2.8,3.1,to,yawTo(from,to),0,'stand',{face:'happy'})];}
function look(t0,t1,o){return hold(t0,t1,LF,PI,'look',o||{face:'focus'});}
function turnB(t0){return turnTo(t0,t0+0.35,LF,0,PI-0.001,'stand',{face:'focus'});}
function turnF(t0){return turnTo(t0,t0+0.35,LF,PI,0.001,'stand',{face:'happy'});}
function point(t0,t1,face){return hold(t0,t1,LF,PI,'none',{A:{aRx:-1.6,aRz:0,eR:-0.1,aLx:-0.2},face:face||'happy'});}
// ----- Léo (conta) -----
TL.leo=arrive([1.6,3.4],LF).concat([hold(3.1,T.C1,LF,0,'stand',{face:'happy'}),
 count(T.C1,T.T1),turnB(T.T1),look(T.T1+0.35,T.FALL),look(T.FALL,8.8,{face:'wow'}),point(8.8,10.2),turnF(10.4),hold(10.75,T.C2,LF,0,'stand',{face:'happy'}),
 count(T.C2,T.T2),turnB(T.T2),look(T.T2+0.35,T.SNZ),look(T.SNZ,16.2,{face:'wow'}),point(16.2,17.6),turnF(17.8),hold(18.15,T.C3,LF,0,'stand',{face:'happy'}),
 count(T.C3,T.T3),turnB(T.T3),look(T.T3+0.35,22.2),cust(22.2,23.7,function(t){return {p:LF,yaw:PI+0.25,pose:'none',pitch:0.18,face:'wow',A:{aRx:-1.6,eR:-0.1,aLx:-0.2}};}),
 hold(23.7,25.0,LF,PI,'laugh',{face:'tongue'}),turnF(25.0),hold(25.35,T.C4,LF,0,'stand',{face:'happy'}),
 count(T.C4,T.T4),turnB(T.T4),look(T.T4+0.35,28.8),mv(28.8,29.3,[LF,[0,1.72]],'walk',{face:'focus',yaw:PI}),
 cust(29.3,30.4,function(t){return {p:[0,1.72],yaw:PI+0.35*Math.sin((t-29.3)*2.8),pose:'none',pitch:0.22,face:'focus',A:{aLx:-0.3,aRx:-0.3,eL:-1.2,eR:-1.2,aLz:0.5,aRz:-0.5}};}),
 mv(30.4,30.8,[[0,1.72],LF],'walk',{face:'focus',yaw:PI}),turnF(30.8),hold(31.15,T.C5,LF,0,'stand',{face:'happy'}),
 count(T.C5,T.HIT),
 cust(T.HIT,33.2,function(t,u){return {p:[0,lerp(2.0,2.6,ez(u))],yaw:0,pose:'none',y:0.25*Math.sin(PI*u),pitch:0.25*Math.sin(PI*u),face:'wow',A:{aLx:-2.8,aRx:-2.8,aLz:-0.4,aRz:0.4}};}),
 cust(33.2,33.5,function(t,u){return {p:[0,2.6],yaw:0,pose:'none',y:lerp(0,GROUND_Y,u*u),sit:u,pitch:-0.2*u,face:'wow',A:{aLx:-2.6,aRx:-2.6,aLz:-0.5,aRz:0.5}};}),
 hold(33.5,36.6,[0,2.6],0,'sitg',function(t){return {face:'tongue',y:0.03*Math.abs(Math.sin(t*12)),A:{aLx:-1.0,aRx:-1.0,eL:-1.1,eR:-1.1}};}),
 cust(36.6,37.2,function(t,u){return {p:[0,2.6],yaw:0,pose:'walk',y:lerp(GROUND_Y,0,S(u,0,0.7)),sit:1-S(u,0,0.7),face:'happy'};}),
 hold(37.2,T.ROW,[0,2.6],0,'clap',{face:'happy'})]).concat(ending('leo',[[0,2.6],[-1.0,2.6]]));
// ----- Bia -----
var B=[[-1.5,-3.2],[-1.3,-1.8],[-1.1,-0.6],[-0.95,0.3],[-0.8,1.0],[-0.55,1.35]];
TL.bia=arrive([-2.0,-5.2],B[0]).concat([hold(3.1,MOVES[0][0],B[0],0,'stand',{face:'happy'}),
 sneak(MOVES[0][0],MOVES[0][1],B[0],B[1]),fzh(MOVES[0][1],MOVES[1][0],B[1],0,'b'),
 sneak(MOVES[1][0],MOVES[1][1],B[1],B[2]),fzh(MOVES[1][1],MOVES[2][0],B[2],0,'a'),
 sneak(MOVES[2][0],MOVES[2][1],B[2],B[3]),fzh(MOVES[2][1],MOVES[3][0],B[3],0,'e',function(t){return (t>23.8&&t<25.0)?{face:'happy',A:{aLx:-1.6,aRx:-2.6,aLz:-0.3,aRz:0.3,eL:-0.9,eR:-0.4,lL:-0.7}}:{};}),
 sneak(MOVES[3][0],MOVES[3][1],B[3],B[4]),fzh(MOVES[3][1],31.4,B[4],0,'d'),
 mv(31.4,32.6,[B[4],B[5]],'walk',{face:'focus',A:{aRx:-1.5,eR:-0.1,aRz:-0.1}}),
 hold(32.6,33.9,B[5],0.3,'none',{face:'wow',A:{aRx:-1.5,eR:-0.1,aLx:-0.3}}),hold(33.9,35.4,B[5],0.3,'none',{face:'happy',A:{aRx:-1.7,eR:-0.2,aRz:0.4,aLx:-0.2}}),
 hold(35.4,37.4,B[5],0.3,'laugh',{face:'tongue'}),hold(37.4,T.ROW,B[5],0.3,'clap',{face:'happy'})]).concat(ending('bia',[B[5]]));
// ----- Teo -----
var TP=[[-0.5,-3.2],[-0.5,-2.0],[-0.45,-2.0],[-0.45,-0.9],[-0.4,0.0]];
TL.teo=arrive([-0.6,-5.4],TP[0]).concat([hold(3.1,MOVES[0][0],TP[0],0,'stand',{face:'happy'}),
 sneak(MOVES[0][0],MOVES[0][1],TP[0],TP[1]),fzh(MOVES[0][1],7.0,TP[1],0,'c'),
 cust(7.0,T.FALL,function(t,u){var f=PZ.c;return {p:TP[1],yaw:0,pose:'none',A:f.A,roll:0.06*Math.sin(t*14)*(0.4+u*1.6),face:'wow'};}),
 cust(T.FALL,T.FALL+0.5,function(t,u){return {p:TP[1],yaw:0,pose:'none',y:lerp(0,GROUND_Y,u*u),sit:u,pitch:-0.3*u,face:'wow',A:{aLx:-2.6,aRx:-2.6,aLz:-0.5,aRz:0.5}};}),
 hold(T.FALL+0.5,9.4,TP[1],0,'sitg',function(t){return {face:'tongue',y:0.03*Math.abs(Math.sin(t*12)),A:{aLx:-1.0,aRx:-1.0,eL:-1.1,eR:-1.1}};}),
 cust(9.4,10.0,function(t,u){return {p:TP[1],yaw:0,pose:'walk',y:lerp(GROUND_Y,0,S(u,0,0.7)),sit:1-S(u,0,0.7),face:'happy'};}),
 turnTo(10.0,10.3,TP[1],0,PI,'stand',{face:'happy'}),mv(10.3,11.0,[TP[1],TP[0]],'walk',{face:'happy'}),turnTo(11.0,11.3,TP[0],PI,0.001,'stand',{face:'happy'}),
 sneak(11.4,MOVES[1][1],TP[0],TP[2]),fzh(MOVES[1][1],MOVES[2][0],TP[2],0,'f',function(t){return (t>23.8&&t<25.0)?{face:'happy'}:{};}),
 sneak(MOVES[2][0],MOVES[2][1],TP[2],TP[3]),fzh(MOVES[2][1],MOVES[3][0],TP[3],0,'a'),
 sneak(MOVES[3][0],MOVES[3][1],TP[3],TP[4]),fzh(MOVES[3][1],33.0,TP[4],0,'b'),
 hold(33.0,33.4,TP[4],0,'stand',{face:'wow'}),hold(33.4,37.1,TP[4],0,'laugh',{face:'tongue'}),hold(37.1,T.ROW,TP[4],0,'cheer',{face:'happy'})]).concat(ending('teo',[TP[4],[0.3,0.4]]));
// ----- Duda -----
var DP=[[0.5,-3.2],[0.5,-2.0],[0.5,-0.9]];
TL.duda=arrive([0.8,-5.4],DP[0]).concat([hold(3.1,MOVES[0][0],DP[0],0,'stand',{face:'happy'}),
 sneak(MOVES[0][0],MOVES[0][1],DP[0],DP[1]),fzh(MOVES[0][1],MOVES[1][0],DP[1],0,'d'),
 sneak(MOVES[1][0],MOVES[1][1],DP[1],DP[2]),fzh(MOVES[1][1],14.7,DP[2],0,'b'),
 cust(14.7,T.SNZ,function(t,u){return {p:DP[2],yaw:0,pose:'none',pitch:-0.15*u,face:'wow',A:{aLx:-3.0,aRx:-3.0,aLz:-0.2,aRz:0.2,hx:-0.3*u},roll:0.03*Math.sin(t*20)};}),
 cust(T.SNZ,15.7,function(t,u){var k=Math.sin(PI*Math.min(1,u*2));return {p:DP[2],yaw:0,pose:'none',pitch:0.45*k,face:'tongue',A:{aLx:-1.2,aRx:-1.2,aLz:0.4,aRz:-0.4,eL:-1.6,eR:-1.6,hx:0.4*k}};}),
 hold(15.7,17.2,DP[2],0,'none',{face:'happy',A:{aLx:-1.2,aRx:-1.2,aLz:0.4,aRz:-0.4,eL:-1.6,eR:-1.6}}),
 turnTo(17.2,17.5,DP[2],0,PI,'stand',{face:'happy'}),mv(17.5,18.8,[DP[2],DP[0]],'walk',{face:'happy'}),turnTo(18.8,19.2,DP[0],PI,0.001,'stand',{face:'happy'}),
 sneak(MOVES[2][0],MOVES[2][1],DP[0],DP[1]),fzh(MOVES[2][1],MOVES[3][0],DP[1],0,'e',function(t){return (t>23.8&&t<25.0)?{face:'happy'}:{};}),
 sneak(MOVES[3][0],MOVES[3][1],DP[1],DP[2]),fzh(MOVES[3][1],33.0,DP[2],0,'a'),
 hold(33.0,33.4,DP[2],0,'stand',{face:'wow'}),hold(33.4,T.ROW,DP[2],-0.2,'laugh',{face:'tongue'})]).concat(ending('duda',[DP[2]]));
// ----- Pipoca -----
var PP=[[1.5,-3.2],[1.5,-2.4],[1.45,-1.4],[1.35,-0.2],[1.2,0.7]],PJ=[0.05,1.3];
function dstand(t0,t1,p,o){return hold(t0,t1,p,0,'stand',o||{tailF:6,tailA:0.25});}
DG=[hold(0,0.3,[2.8,-5.2],yawTo([2.8,-5.2],PP[0]),'stand'),mv(0.3,2.6,[[2.8,-5.2],PP[0]],'drun'),turnTo(2.6,3.0,PP[0],yawTo([2.8,-5.2],PP[0]),0,'sit'),hold(3.0,MOVES[0][0],PP[0],0,'sit'),
 mv(MOVES[0][0],MOVES[0][1],[PP[0],PP[1]],'sniff'),dstand(MOVES[0][1],MOVES[1][0],PP[1]),
 mv(MOVES[1][0],MOVES[1][1],[PP[1],PP[2]],'dwalk'),dstand(MOVES[1][1],MOVES[2][0]-0.3,PP[2]),
 mv(MOVES[2][0]-0.3,MOVES[2][1],[PP[2],PP[3]],'drun'),dstand(MOVES[2][1],22.0,PP[3]),dstand(22.0,25.2,PP[3],{tailF:42,tailA:1.3}),dstand(25.2,MOVES[3][0],PP[3]),
 mv(MOVES[3][0],MOVES[3][1],[PP[3],PP[4]],'dwalk'),dstand(MOVES[3][1],31.6,PP[4]),
 mv(31.6,32.5,[PP[4],[0.6,1.0],PJ],'drun'),
 cust(32.5,32.8,function(t,u){return {p:PJ,yaw:0,pose:'hind',lift:ez(u),y:0.15*Math.sin(PI*u)};}),
 hold(32.8,33.3,PJ,0,'hind',{lift:1}),cust(33.3,35.6,function(t){return {p:PJ,yaw:0.4*Math.sin(t*4),pose:'hind',wig:1,lift:1,tailF:36};}),
 hold(35.6,T.ROW,PJ,0,'party'),mv(T.ROW,40.0,[PJ,DFIN],'dwalk'),hold(40.0,T.FRZ,DFIN,0,'party'),
 hold(T.FRZ,T.UNF,DFIN,0,'hind',{still:1,lift:1,tailF:40,tailA:1.2,hx:0.85}),hold(T.UNF,END+2,DFIN,0,'party')];
BURST=[[33.0,[0,1.8],1.6],[T.DANCE,[0,1.2],2.2],[T.UNF,[0,1.2],2.2]];
BW=[['Batatinha frita... 1, 2, 3!',3.6,6.2,kp('leo',2.5,0),1],['Ops!',8.2,9.3,kp('teo',1.7,0),1],['Teo, volta pro começo!',8.9,10.3,kp('leo',2.6,0),1],
 ['Batatinha frita... 1, 2, 3!',11.3,13.8,kp('leo',2.5,0),1],['Atchim!',T.SNZ,16.3,kp('duda',2.6,0),1],['Espirrou, mexeu!',16.3,17.6,kp('leo',2.6,0),1],
 ['Batatinha frita... 1, 2, 3!',19.3,21.5,kp('leo',2.5,0),1],['O rabinho mexeu!',22.3,23.7,kp('leo',2.6,0),1],['Rabinho não vale!',23.8,25.1,kp('bia',2.6,0),1],
 ['Batatinha frita... 1, 2, 3!',25.7,28.0,kp('leo',2.5,0),1],['Hmmm...',29.3,30.5,kp('leo',2.6,0),1],['Batatinha...',31.4,32.6,kp('leo',2.5,0),1],
 ['Au!',32.6,33.7,dp(1.6,0.3),0.9],['O Pipoca chegou primeiro!',33.9,35.5,kp('bia',2.6,0),1],['Pipoca campeão!',37.2,38.6,kp('teo',2.6,0),1],
 ['Batatinha frita, 1, 2, 3!',47.6,49.4,kp('duda',2.7,-0.6),1],['Agora brinca você!',51.5,53.4,kp('bia',2.8,0.2),1]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
function CK(a0,a1,e0,e1,t0,t1,z,names){return function(t){var u=ez(lin(t,t0,t1));return frameC(names||ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,[],z);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,3.4,CK(-25,0,46,40,0,3.2)],[3.4,6.4,CK(0,12,40,38,3.4,6.4,1.2)],[6.4,11.2,CK(12,-10,40,40,6.4,11.2,1.2)],[11.2,14.0,CK(-10,8,38,36,11.2,14.0,1.2)],
 [14.0,19.2,CK(8,18,40,40,14.0,19.2,1.25)],[19.2,21.6,CK(18,25,38,36,19.2,21.6,1.25)],[21.6,25.6,CK(25,20,34,36,21.6,25.6,1.3)],[25.6,28.4,CK(0,-8,40,40,25.6,28.4,1.25)],
 [28.4,31.0,CK(100,110,36,38,28.4,31.0,1.15)],[31.0,33.4,CK(70,60,30,32,31.0,33.4,1.3)],[33.4,T.ROW,CK(60,10,32,40,33.4,T.ROW,1.25)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(0,0,40,38,T.ROW,T.DANCE)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.6,'bark'],[T.FALL,'fall'],[8.6,'laugh'],[T.SNZ,'sneeze'],[22.0,'wag'],[23.9,'laugh'],[29.3,'hmm'],[T.HIT-0.9,'dash'],[T.HIT,'jump'],[33.0,'confetti'],[33.5,'thud'],[34.0,'laugh'],[35.0,'laugh'],
 [T.DANCE,'confetti'],[T.FRZ,'freeze'],[T.UNF,'confetti']];
[T.C1,T.C2,T.C3,T.C4].forEach(function(c,i){EV.push([MOVES[i][0],'on']);EV.push([MOVES[i][1]-0.1,'off']);});
EV.push([T.C5,'on2']);
