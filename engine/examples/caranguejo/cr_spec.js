// ===== Corrida de Caranguejo com o Pipoca — vídeo 92 (eletrônica infantil, 120 BPM) =====
makeBubs([['Corrida de caranguejo!',40],['Barriga pra cima!',48],['Au! Já!',80],['Ops! Caí sentado!',44],['Au! Eu também!',46],['De costas?!',60],
 ['Ele ganhou!',62],['Ele travou!',62],['Upa!',90],['Campeão caranguejo!',40],['Caranguejo não anda pra trás!',32]]);
radio.visible=false;
var T={GO:4.6,PRUN:11.0,PFLIP:13.2,PWIN:16.4,STAND:20.6,FLIP:23.0,YAY:24.0,ROW:25.0,DANCE:26.6,WAVE:34.5,END:39};
var END=T.END,NM=['leo','bia','teo','duda'];
var LX={leo:-2.1,bia:-0.7,teo:0.7,duda:2.1},Z0=-3.2,ZF=2.6;
// ----- linhas de giz e fita -----
(function(){[Z0,ZF].forEach(function(z,i){var l=box(6.4,0.02,0.14,0xffffff);l.position.set(0,0.1,z);l.castShadow=false;scene.add(l);});
 [-1.4,0,1.4].forEach(function(x){for(var z=Z0+0.4;z<ZF-0.2;z+=0.7){var d=box(0.06,0.02,0.32,0xffffff);d.position.set(x,0.1,z);d.castShadow=false;scene.add(d);}});
 [-3.3,3.3].forEach(function(x){var p=box(0.14,1.3,0.14,0xff8a3d);p.position.set(x,0.65,ZF);scene.add(p);});})();
var tapeL=box(3.3,0.06,0.03,0xffd23f),tapeR=box(3.3,0.06,0.03,0xffd23f);[tapeL,tapeR].forEach(function(m){m.castShadow=false;scene.add(m);m.geometry.translate(m===tapeL?1.65:-1.65,0,0);});
function tape(t){var u=ez(lin(t,T.PWIN,T.PWIN+0.6));tapeL.position.set(-3.3,0.9,ZF);tapeR.position.set(3.3,0.9,ZF);tapeL.rotation.set(0,-0.9*u,-1.2*u);tapeR.rotation.set(0,0.9*u,1.2*u);}
// ----- pose de caranguejo -----
// w: 0 = em pé, 1 = caranguejo; ph: fase do passo
function crab(w,ph,mv){var B=1.35*w,g=-0.35*w,s=Math.sin(ph)*mv;
 var lL=(g+B)+0.2*s,lR=(g+B)-0.2*s,aLx=lerp(-0.1,B+0.1,w)-0.2*s,aRx=lerp(-0.1,B+0.1,w)+0.2*s;
 var foot=1.2*Math.cos(B)-1.2*Math.cos(g),Y=-foot*KS+0.05*Math.abs(Math.cos(ph))*mv;
 return {pitch:-B,y:Y,A:{lL:lL,lR:lR,aLx:aLx,aRx:aRx,aLz:-0.12*w,aRz:0.12*w,eL:-0.1*(1-w),eR:-0.1*(1-w),hx:1.15*w}};}
function C(p,w,ph,mv,face){var c=crab(w,ph,mv);return {p:p,yaw:0,pose:'none',y:c.y,pitch:c.pitch,face:face||'happy',A:c.A};}
// corrida: posição z em função do tempo (keyframes) por criança
var RZ={leo:[[5.2,Z0],[9.4,-1.2],[11.0,-1.2],[20.2,ZF+0.15]],bia:[[5.2,Z0],[17.4,ZF+0.15]],teo:[[5.2,Z0],[18.6,ZF+0.15]],duda:[[5.2,Z0],[8.0,-2.6],[19.4,ZF+0.15]]};
function rz(n,t){var k=RZ[n];if(t<=k[0][0])return k[0][1];for(var i=1;i<k.length;i++)if(t<=k[i][0])return lerp(k[i-1][1],k[i][1],(t-k[i-1][0])/(k[i][0]-k[i-1][0]));return k[k.length-1][1];}
var K0={leo:[-2.6,-6.2],bia:[-0.9,-6.8],teo:[0.9,-6.8],duda:[2.6,-6.2]};
var ROW={leo:[-2.1,2.1],bia:[-0.7,2.1],teo:[0.7,2.1],duda:[2.1,2.1]};
var WOW=function(){return {face:'wow',A:{aLx:-2.4,aRx:-2.4,aLz:-0.5,aRz:0.5}};};
NM.forEach(function(n){var S0=[LX[n],Z0],o=trk(K0[n],0);o.go(0.2,2.2,[S0],0,'walk');
 if(n==='duda')o.act(2.2,3.4,'cheer');else o.act(2.2,3.4,'clap');
 // vira caranguejo
 o.c.push(cust(3.4,4.4,function(t,u){return C(S0,ez(u),0,0,'happy');}));
 o.c.push(cust(4.4,5.2,function(t){return C(S0,1,0,0,t>T.GO?'focus':'happy');}));
 o.c.push(cust(5.2,20.2,function(t){var x=LX[n],z=rz(n,t),f=(n==='bia'?9:n==='teo'?8:n==='leo'?8.5:6);
   if(n==='leo'&&t>9.4&&t<11.0){var u=lin(t,9.4,9.8),v=lin(t,10.5,11.0);var w=1-ez(u)+ez(v);return ext({p:[x,z],yaw:0,pose:u>0.5&&v<0.5?'sitg':'none',face:'wow'},function(){if(u>0.5&&v<0.5)return {A:{aLx:-1.8,aRx:-1.8,aLz:-0.5,aRz:0.5}};var c=crab(1,0,0);return {y:c.y,pitch:c.pitch,A:c.A};},t);}
   var mvA=(z>=ZF+0.1)?0:1;var fc=(t>T.PFLIP+0.6&&t<T.PWIN+0.4)?'wow':(Math.floor(t*1.3+x)%3===0?'tongue':'focus');return C([x,z],1,t*f,mvA,z>=ZF+0.1?'happy':fc);}));
 o.c.push(cust(20.2,T.STAND,function(t){return C([LX[n],ZF+0.15],1,0,0,'tongue');}));
 o.c.push(cust(T.STAND,T.STAND+0.8,function(t,u){return C([LX[n],ZF+0.15],1-ez(u),0,0,'happy');}));
 o.t=T.STAND+0.8;o.p=[LX[n],ZF+0.15];o.y=0;
 if(n==='bia'||n==='teo'){var H=[n==='bia'?-0.55:0.55,ZF+0.15];o.go(21.6,22.6,[H],n==='bia'?PI*0.55:-PI*0.55,'walk');
  o.act(22.6,T.FLIP+0.6,'none',function(t,u){var r=lin(t,T.FLIP-0.2,T.FLIP+0.4);return {face:'focus',pitch:0.35,A:{aLx:-1.0-0.9*ez(r),aRx:-1.0-0.9*ez(r),aLz:0.2,aRz:-0.2,eL:-0.4,eR:-0.4}};});
  o.act(T.FLIP+0.6,T.YAY,'laugh',{face:'tongue'});}
 else {o.turn(21.2,yawTo(o.p,[0,3.3]));o.act(21.3,T.YAY,'look',{face:n==='leo'?'wow':'search'});}
 o.go(T.YAY+0.1,T.ROW+0.9,[ROW[n]],0,'walk');o.act(T.ROW+0.9,T.DANCE-0.3,'cheer');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var D0=[3.75,Z0+0.6],PF=[0,ZF+1.0];
var d=trk(D0,-PI*0.5,{idle:'sit',walk:'drun'});
d.act(T.GO-0.1,T.GO+0.7,'bark');d.act(T.GO+0.7,9.8,'sit');d.act(9.8,10.6,'bark');
d.go(T.PRUN,12.6,[[3.6,-4.4],[0,-3.9]],0,'drun',{tailF:40,tailA:1.2});
d.c.push(cust(12.6,T.PFLIP,function(t,u){return {p:[0,-3.9],yaw:0,pose:'hind',lift:ez(u),face:'happy',tailF:30};}));
// de costas, pedalando
d.c.push(cust(T.PFLIP,T.PFLIP+0.4,function(t,u){var r=PI*ez(u);return {p:[0,-3.9],yaw:0,pose:'stand',y:0.55*Math.sin(r)+0.85*ez(u),roll:r,tailA:1.2,tailF:30};}));
var PED=function(t){return [Math.sin(t*24)*0.9,-Math.sin(t*24)*0.9,-Math.sin(t*24)*0.9,Math.sin(t*24)*0.9];};
d.c.push(cust(T.PFLIP+0.4,T.PWIN+0.9,function(t,u){var z=lerp(-3.9,PF[1],ez(u)*0.25+u*0.75);return {p:[0,z],yaw:0.12*Math.sin(t*9),pose:'stand',y:0.85+0.04*Math.sin(t*24),roll:PI,legs:PED(t),tailF:40,tailA:1.3,hx:-0.4};}));
d.c.push(cust(T.PWIN+0.9,T.FLIP,function(t){var fast=t>21.0;return {p:PF,yaw:0.25*Math.sin(t*(fast?7:3)),pose:'stand',y:0.85,roll:PI+(fast?0.25*Math.sin(t*12):0),legs:fast?PED(t):[-0.6,-0.6,0.6,0.6],tailF:40,tailA:1.2,hx:-0.4};}));
d.c.push(cust(T.FLIP,T.FLIP+0.6,function(t,u){var r=PI+PI*ez(u);return {p:PF,yaw:0,pose:'stand',y:0.85*(1-ez(u))+0.5*Math.sin(PI*u),roll:r,tailF:30,tailA:1.2};}));
d.c.push(cust(T.FLIP+0.6,T.DANCE,function(t){return {p:PF,yaw:0,pose:t<T.YAY?'bark':'hind',wig:1,lift:1,tailF:40,tailA:1.2};}));
d.c.push(cust(T.DANCE,END+2,function(t){return {p:PF,yaw:0,pose:'party',tailF:34,tailA:1.1};}));DG=d.c;
EXTRA=function(t){tape(t);};
BURST=[[T.YAY,[0,ZF+0.8],1.6],[T.DANCE+0.6,[0,1.2],2.2],[T.DANCE+3.0,[0,1.2],2.2]];
BW=[['Corrida de caranguejo!',2.2,3.6,kp('teo',2.7),1],['Barriga pra cima!',3.6,4.6,kp('bia',2.2),1],['Au! Já!',T.GO,T.GO+1.0,dp(1.6),1],
 ['Ops! Caí sentado!',9.6,10.9,kp('leo',1.9),1],['Au! Eu também!',T.PRUN,12.4,dp(1.6),1],['De costas?!',13.6,15.0,kp('duda',2.0),1],
 ['Ele ganhou!',T.PWIN+0.3,T.PWIN+1.7,kp('bia',2.0),1],['Ele travou!',21.3,22.6,kp('leo',2.6),1],['Upa!',T.FLIP-0.2,T.FLIP+0.8,kp('teo',2.6,0.4),1],
 ['Campeão caranguejo!',T.YAY+0.1,T.YAY+1.6,kp('duda',2.7),1],['Caranguejo não anda pra trás!',T.DANCE+1.0,T.DANCE+3.6,kp('bia',2.7),1]];
// ----- câmeras -----
function PK(x,z,h){return [V(x-0.6,0,z),V(x+0.6,0,z),V(x,h||2.8,z)];}
var PSTART=[];NM.forEach(function(n){PSTART=PSTART.concat(PK(LX[n],Z0));});
var PTRK=[V(-2.7,0,Z0-1.3),V(2.7,0,Z0-1.3),V(-2.7,0,ZF+0.4),V(2.7,0,ZF+0.4),V(0,1.6,ZF),V(3.4,1.0,ZF+0.6)];
var PEND=[];NM.forEach(function(n){PEND=PEND.concat(PK(LX[n],ZF+0.15));});PEND=PEND.concat([V(0,1.2,PF[1]+0.5)]);
var PR=[];NM.forEach(function(n){PR=PR.concat(PK(ROW[n][0],ROW[n][1]));});PR=PR.concat([V(-0.4,0,PF[1]+0.4),V(0.4,1.2,PF[1]+0.4)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.08,b:0.05});};}
function DOG(t){var p=dog.root.position;return V(p.x,0,p.z);}
var FL=function(){return fit(PR,0,22,44,{l:0.07,t:0.36,b:0.04,low:1});};
function RC(a0,a1,e0,e1,t0,t1,wd){return function(t){var u=ez(lin(t,t0,t1)),P=[];NM.forEach(function(n){var p=KIDS[n].root.position;P.push(V(p.x-0.95,0,p.z+0.6),V(p.x+0.95,0,p.z-1.8),V(p.x-0.95,0,p.z-1.8),V(p.x+0.95,0,p.z+0.6),V(p.x,2.0,p.z-0.7));});
 if(wd){var q=dog.root.position;P.push(V(q.x-0.5,0,q.z-0.5),V(q.x+0.5,1.3,q.z+0.5));}return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.09,t:0.12,b:0.08});};}
SH=[[0,3.4,CA(20,8,30,26,0,3.4,PSTART.concat([V(-2.6,0,-6.2),V(2.6,2.8,-6.2),V(4.3,0,-2.6),V(3.3,1.2,-2.6)]))],
 [3.4,5.2,function(t){return mixCam(CA(8,8,26,26,3.4,5.2,PSTART.concat([V(-2.6,0,Z0-1.0),V(2.6,0,Z0-1.0)]))(t),RC(40,34,30,30,3.4,5.2,1)(t),ez(lin(t,3.4,4.4)));}],
 [5.2,11.0,RC(48,38,30,32,5.2,11.0,0)],
 [11.0,13.2,RC(38,30,32,32,11.0,13.2,1)],
 [13.2,17.2,RC(-24,-18,30,30,13.2,17.2,1)],
 [17.2,20.6,RC(-18,-10,30,28,17.2,20.6,1)],
 [20.6,T.ROW,CA(-14,-4,24,22,20.6,T.ROW,PEND)],
 [T.ROW,T.DANCE-0.3,CA(-4,0,24,22,T.ROW,T.DANCE,PR.concat(PEND))],
 [T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,22,22,0,1,PR.concat(PEND))(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[[T.GO,'bark'],[T.GO+0.35,'go'],[9.4,'thud'],[9.8,'bark'],[T.PRUN,'bark'],[T.PFLIP,'boing'],[T.PFLIP+0.4,'zoom'],[T.PWIN,'snap'],[T.PWIN+0.2,'win'],
 [21.3,'wobble'],[T.FLIP,'boing'],[T.YAY,'confetti'],[T.DANCE,'confetti'],[T.DANCE+1.0,'laugh']];
