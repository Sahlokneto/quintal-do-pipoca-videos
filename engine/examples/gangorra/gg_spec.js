// ===== Gangorra com o Pipoca — vídeo 98 (carimbó, 114 BPM) =====
makeBubs([['Vamos de gangorra!',44],['Lá vou eu!',70],['Agora eu!',70],['Sobe e desce!',60],['Mais rápido!',60],['Uhuuu!',90],['Vez do Pipoca!',54],
 ['Pipoca, desce daí!',44],['Au?',96],['Todo mundo ajuda!',44],['Agora sim!',64],['AU AU!',80],['Ele adorou!',56],['Sobe e desce, que alegria!',36]]);
radio.visible=false;
var PP=60/BPM*4,PQ=60/BPM*2;
var T={IN:0.3,M1:3.4,R1:5.0,R1E:5.0+4*PP,OFF1:13.5,M2:14.3,R2:15.0,R2E:15.0+6*PQ,OFF2:21.4,PIP:22.0,BIA:23.0,PULL:23.7,SIT:24.3,HELP:27.0,PUSH:28.6,OSC:29.2,HOP:35.6,ROW:36.0,DANCE:38.0,WAVE:43.3,END:47.8};
T.OSCE=T.OSC+3*PP;
var END=T.END,NM=['leo','bia','teo','duda'],TM=0.2,SX=1.9;
// ----- gangorra -----
var GG=new THREE.Group();GG.position.set(0,0.55,0);scene.add(GG);
(function(){var pl=box(4.6,0.12,0.62,0xff8a3d);GG.add(pl);var st=box(4.6,0.03,0.2,0xffd23f);st.position.y=0.07;GG.add(st);
 [-1,1].forEach(function(s){var sp=box(0.62,0.08,0.62,s<0?0x3b8cff:0xff5d8f);sp.position.set(s*SX,0.08,0);GG.add(sp);
  var po=box(0.08,0.6,0.08,0x7d8794);po.position.set(s*1.3,0.36,0);GG.add(po);var hb=box(0.08,0.08,0.5,0xe0484f);hb.position.set(s*1.3,0.66,0);GG.add(hb);});
 var b1=box(0.5,0.55,0.9,0x8b5a2b);b1.position.set(0,0.275,0);scene.add(b1);var b2=box(0.3,0.12,1.0,0x6b4a2f);b2.position.set(0,0.56,0);scene.add(b2);})();
function osc(t,t0,P){return TM*Math.cos(2*PI*(t-t0)/P);}
function TH(t){if(t<T.R1)return TM;if(t<T.R1E)return osc(t,T.R1,PP);if(t<T.R2)return TM;if(t<T.R2E)return osc(t,T.R2,PQ);
 if(t<T.PULL)return TM;if(t<T.SIT)return lerp(TM,-TM,ez(lin(t,T.PULL,T.SIT)));if(t<T.PUSH)return -TM;if(t<T.OSC)return lerp(-TM,TM,ez(lin(t,T.PUSH,T.OSC)));
 if(t<T.OSCE)return osc(t,T.OSC,PP);return TM;}
function HY(x,t){var a=TH(t);return 0.55+0.06/Math.cos(a)+x*Math.sin(a);}
// estados sentados
var GRIP={aLx:-1.25,aRx:-1.25,aLz:0.15,aRz:-0.15,eL:-0.35,eR:-0.35};
function seat(n,s,t0,P0,face){var x=s*SX,yw=s<0?PI/2:-PI/2;return function(t){var u=lin(t,t0,t0+0.45),k=ez(u);
 var up=HY(x,t)-HY(-x,t),fc=face?face(t):(up>0.2?'wow':'happy');
 if(u<1){var p=L2(P0,[x,0],k);return {p:p,yaw:lerpAng(yawTo(P0,[x,0]),yw,k),pose:'sitg',y:HY(x,t)*k+0.35*Math.sin(PI*u),A:GRIP,face:'happy'};}
 return {p:[x,0],yaw:yw,pose:'sitg',y:HY(x,t),A:GRIP,face:fc};};}
function down(n,s,t0,P1){var x=s*SX;return function(t){var u=lin(t,t0,t0+0.45),k=ez(u);return {p:L2([x,0],P1,k),yaw:lerpAng(s<0?PI/2:-PI/2,yawTo([x,0],P1),k),pose:'stand',y:HY(x,t)*(1-k)+0.3*Math.sin(PI*u),face:'happy'};};}
function watchAt(p,f){return function(t){var a=yawTo(p,[0,0]);return {p:p,yaw:a,pose:'stand',face:f||'happy',A:{aRx:-0.4,eR:-0.8}};};}
// ----- crianças -----
var START={leo:[-3.7,2.9],bia:[3.7,2.9],teo:[-3.8,-3.2],duda:[3.8,-3.2]};
var W1={teo:[-3.1,-1.3],duda:[3.1,-1.3]},SIDE={leo:[-3.45,0.7],bia:[3.45,0.7]},SIDE2={teo:[-3.3,-1.3],duda:[3.3,-1.3]};
var PSH={leo:[-3.05,0.0],teo:[-2.45,-0.9],duda:[-1.35,-0.9]},ROW={teo:[-2.1,1.7],leo:[-0.7,1.7],bia:[0.7,1.7],duda:[2.1,1.7]},DF=[0,2.9];
function pushS(n,face){var p=PSH[n],yw=n==='leo'?PI/2:0+PI;return function(t){var k=(TH(t)+TM)/(2*TM);
 var y=n==='leo'?PI/2:PI;return {p:p,yaw:y,pose:'none',pitch:0.12+0.38*k,A:{aLx:-1.0-0.5*(1-k),aRx:-1.0-0.5*(1-k),aLz:0.2,aRz:-0.2,eL:-0.2,eR:-0.2},face:face?face(t):'focus'};};}
// Léo
var o=trk(START.leo,PI);o.go(T.IN,3.0,[[-1.9,1.05]],-PI/2+0.3,'run');o.wait(T.M1);
o.c.push(cust(T.M1,T.OFF1,seat('leo',-1,T.M1,[-1.9,1.05])));o.t=T.OFF1;
o.c.push(cust(T.OFF1,T.OFF1+0.45,down('leo',-1,T.OFF1,[-1.9,1.05])));o.t=T.OFF1+0.45;o.p=[-1.9,1.05];o.y=yawTo([-1.9,0],[-1.9,1.05]);
o.go(T.OFF1+0.5,T.OFF1+1.4,[SIDE.leo],yawTo(SIDE.leo,[0,0]),'walk');
o.c.push(cust(o.t,T.HELP+0.6,function(t){var s=watchAt(SIDE.leo)(t);if(t>T.R2&&t<T.R2E)s.pose='clap';if(t>T.SIT&&t<T.HELP)s.face='wow';return s;}));o.t=T.HELP+0.6;o.p=SIDE.leo;o.y=yawTo(SIDE.leo,[0,0]);
o.go(T.HELP+0.6,T.PUSH-0.2,[PSH.leo],PI/2,'walk');o.c.push(cust(T.PUSH-0.2,T.ROW,pushS('leo',function(t){return t>T.OSC?'happy':'focus';})));o.t=T.ROW;o.p=PSH.leo;o.y=PI/2;
o.go(T.ROW,T.DANCE-0.4,[[-2.7,1.2],ROW.leo],0,'run');TL.leo=kidEnd(o,'leo',T.DANCE,T.WAVE,END);
// Bia
o=trk(START.bia,PI);o.go(T.IN+0.1,3.0,[[1.9,1.05]],PI/2-0.3,'run');o.wait(T.M1+0.2);
o.c.push(cust(T.M1+0.2,T.OFF1,seat('bia',1,T.M1+0.2,[1.9,1.05])));o.t=T.OFF1;
o.c.push(cust(T.OFF1,T.OFF1+0.45,down('bia',1,T.OFF1,[1.9,1.05])));o.t=T.OFF1+0.45;o.p=[1.9,1.05];o.y=0;
o.go(T.OFF1+0.5,T.OFF1+1.4,[SIDE.bia],yawTo(SIDE.bia,[0,0]),'walk');
o.c.push(cust(o.t,T.BIA,function(t){var s=watchAt(SIDE.bia)(t);if(t>T.R2&&t<T.R2E)s.pose='clap';return s;}));o.t=T.BIA;o.p=SIDE.bia;o.y=yawTo(SIDE.bia,[0,0]);
o.go(T.BIA,T.PULL,[[2.8,0]],-PI/2,'walk');
o.c.push(cust(T.PULL,T.SIT,function(t,u){var h=HY(2.3,t);return {p:[2.8,0],yaw:-PI/2,pose:'none',pitch:0.1+0.3*u,A:{aLx:lerp(-2.2,-1.2,u),aRx:lerp(-2.2,-1.2,u),aLz:0.2,aRz:-0.2,eL:-0.3,eR:-0.3},face:'focus'};}));o.t=T.SIT;
o.c.push(cust(T.SIT,T.ROW,seat('bia',1,T.SIT,[2.8,0],function(t){return (t>T.OSC&&HY(SX,t)>0.8)?'wow':((t>T.SIT+0.5&&t<T.PUSH)?'search':'happy');})));o.t=T.ROW;
o.c.push(cust(T.ROW,T.ROW+0.45,down('bia',1,T.ROW,[1.9,0.95])));o.t=T.ROW+0.45;o.p=[1.9,0.95];o.y=0;
o.go(T.ROW+0.5,T.DANCE-0.4,[ROW.bia],0,'walk');TL.bia=kidEnd(o,'bia',T.DANCE,T.WAVE,END);
// Teo
o=trk(START.teo,PI);o.go(T.IN+0.2,3.2,[W1.teo],0.6,'run');
o.c.push(cust(3.2,T.M2,function(t){var s=watchAt(W1.teo)(t);s.yaw=0.9;if(t>T.R1+5.5)s.pose='clap';return s;}));o.t=T.M2;
o.c.push(cust(T.M2,T.OFF2,seat('teo',-1,T.M2,W1.teo,function(t){var x=-SX;return HY(x,t)>0.85?'wow':'happy';})));o.t=T.OFF2;
o.c.push(cust(T.OFF2,T.OFF2+0.45,down('teo',-1,T.OFF2,[-1.9,-1.05])));o.t=T.OFF2+0.45;o.p=[-1.9,-1.05];o.y=PI;
o.go(T.OFF2+0.5,T.OFF2+1.3,[SIDE2.teo],yawTo(SIDE2.teo,[0,0]),'walk');o.wait(T.HELP+0.3);
o.go(T.HELP+0.3,T.PUSH-0.2,[PSH.teo],PI,'walk');o.c.push(cust(T.PUSH-0.2,T.ROW+0.4,pushS('teo',function(t){return t>T.OSC?'tongue':'focus';})));o.t=T.ROW+0.4;o.p=PSH.teo;o.y=PI;
o.go(T.ROW+0.4,T.DANCE-0.3,[[-3.55,-0.6],[-3.35,1.0],ROW.teo],0,'run');TL.teo=kidEnd(o,'teo',T.DANCE,T.WAVE,END);
// Duda
o=trk(START.duda,PI);o.go(T.IN+0.3,3.2,[W1.duda],-0.6,'run');
o.c.push(cust(3.2,T.M2+0.15,function(t){var s=watchAt(W1.duda)(t);s.yaw=-0.9;if(t>T.R1+5.5)s.pose='clap';return s;}));o.t=T.M2+0.15;
o.c.push(cust(T.M2+0.15,T.OFF2,seat('duda',1,T.M2+0.15,W1.duda)));o.t=T.OFF2;
o.c.push(cust(T.OFF2,T.OFF2+0.45,down('duda',1,T.OFF2,[1.9,-1.05])));o.t=T.OFF2+0.45;o.p=[1.9,-1.05];o.y=PI;
o.go(T.OFF2+0.5,T.OFF2+1.3,[SIDE2.duda],yawTo(SIDE2.duda,[0,0]),'walk');
o.c.push(cust(o.t,T.HELP,function(t){var s=watchAt(SIDE2.duda)(t);if(t>T.SIT)s.face='wow';return s;}));o.t=T.HELP;o.p=SIDE2.duda;o.y=yawTo(SIDE2.duda,[0,0]);
o.go(T.HELP,T.PUSH-0.2,[[2.2,-1.95],[-0.6,-1.95],PSH.duda],PI,'run');o.c.push(cust(T.PUSH-0.2,T.ROW+0.6,pushS('duda',function(t){return t>T.OSC?'happy':'focus';})));o.t=T.ROW+0.6;o.p=PSH.duda;o.y=PI;
o.go(T.ROW+0.6,T.DANCE-0.2,[[0.6,-1.5],[2.95,-0.7],[3.0,1.0],ROW.duda],0,'run');TL.duda=kidEnd(o,'duda',T.DANCE,T.WAVE,END);
// Teo pulinhos no alto (ride 2)
var _teo=TL.teo;
// ----- Pipoca -----
var DW=[0.9,2.0],DS=[-1.9,1.05];
var d=trk([5.0,4.0],PI,{idle:'sit',walk:'drun'});d.go(T.IN+0.5,3.2,[DW],PI,'drun');
d.c.push(cust(3.2,T.PIP,function(t){var a=PI+0.25*Math.sin(TH(t)/TM*1.3);return {p:DW,yaw:a,pose:'sit',tailF:24};}));d.t=T.PIP;d.p=DW;d.y=PI;
d.go(T.PIP,T.PIP+0.7,[DS],PI,'drun');
d.c.push(cust(T.PIP+0.7,T.HOP,function(t){var u=lin(t,T.PIP+0.7,T.PIP+1.1),p=L2(DS,[-SX,0],ez(u)),h=HY(-SX,t)*ez(u)+0.4*Math.sin(PI*u);
 var hi=HY(-SX,t)>0.75,yw=u<1?PI:0;
 if(t>T.OSC){return {p:[-SX,0],yaw:0,pose:'party',y:h+0.0,tailF:30};}
 return {p:p,yaw:yw,pose:'sit',y:h,tailF:hi?6:24,hx:hi?0.35:0,tailA:hi?0.3:0.7};}));d.t=T.HOP;d.p=[-SX,0];d.y=0;
d.c.push(cust(T.HOP,T.HOP+0.45,function(t,u){return {p:L2([-SX,0],[-1.9,1.2],u),yaw:0,pose:'drun',y:HY(-SX,t)*(1-u)+0.4*Math.sin(PI*u)};}));d.t=T.HOP+0.45;d.p=[-1.9,1.2];d.y=0;
d.c.push(cust(T.HOP+0.45,T.ROW+0.6,function(t){return {p:[-1.9,1.2],yaw:0,pose:'hind',wig:1};}));d.t=T.ROW+0.6;
d.go(T.ROW+0.6,T.DANCE-0.4,[[-1.4,2.6],DF],0,'drun');d.act(T.DANCE-0.4,END+2,'party');DG=d.c;
// pulinhos do Teo no alto: acrescenta altura no clipe sentado
var _seatTeo=TL.teo;TL.teo=_seatTeo.map(function(c){if(c.t0===T.M2){var f=c.f;return cust(c.t0,c.t1,function(t,u){var s=f(t,u);if(t>T.R2+1&&t<T.R2E){var h=HY(-SX,t);if(h>0.9)s.y+=0.35*Math.sin(PI*clamp((h-0.9)/0.05,0,1));}return s;});}return c;});
EXTRA=function(t){GG.rotation.z=TH(t);};
BURST=[[T.OSC+0.2,[-1.9,0],1.6],[T.DANCE+0.5,[0,1.4],2.2],[T.DANCE+3.0,[0,1.4],2.2]];
BW=[['Vamos de gangorra!',0.9,3.2,kp('bia',2.8),1],['Lá vou eu!',5.3,6.5,kp('leo',2.3),1],['Agora eu!',6.5,7.7,kp('bia',2.3),1],['Sobe e desce!',9.4,11.0,kp('leo',2.3),1],
 ['Mais rápido!',15.3,16.6,kp('duda',2.3),1],['Uhuuu!',17.6,18.9,kp('teo',2.4),1],['Vez do Pipoca!',21.5,22.8,kp('teo',2.8),1],
 ['Pipoca, desce daí!',24.8,26.3,kp('duda',2.8),1],['Au?',26.4,27.3,dp(1.4),1],['Todo mundo ajuda!',27.5,28.9,kp('leo',2.8),1],['Agora sim!',30.3,31.6,kp('bia',2.3),1],
 ['AU AU!',32.2,33.3,dp(1.4),1],['Ele adorou!',33.6,35.2,kp('teo',2.8),1],['Sobe e desce, que alegria!',T.DANCE+0.6,T.DANCE+3.2,kp('teo',2.8),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.4),V(p[0]+0.6,0,p[1]+0.4),V(p[0]-0.6,0,p[1]+0.4),V(p[0]+0.6,0,p[1]-0.4),V(p[0],h||2.9,p[1])];}
var PGG=[V(-2.4,0,-0.4),V(2.4,0,0.4),V(-2.4,2.4,0),V(2.4,2.4,0)];
var PA=[].concat(PGG,PK(START.leo),PK(START.bia),PK(W1.teo),PK(W1.duda),PK(DW,1.3),PK([-1.9,1.05]),PK([1.9,1.05]));
var P1=[].concat(PGG,PK(W1.teo),PK(W1.duda),PK(DW,1.3));
var P2=[].concat(PGG,PK(SIDE.leo),PK(SIDE.bia),PK(DW,1.3),[V(-1.9,3.2,0),V(1.9,3.2,0)]);
var P3=[].concat(PGG,PK(SIDE2.teo),PK(SIDE2.duda),PK(SIDE.leo),PK([2.8,0]),[V(-1.9,2.6,0)]);var P3b=[].concat(PGG,PK([2.8,0]),PK(DS,1.3),[V(-1.9,2.7,0)]);
var P4=[].concat(PGG,PK(PSH.leo),PK(PSH.teo),PK(PSH.duda),[V(1.9,3.3,0),V(2.4,0,0)]);
var PR=[].concat(PK(ROW.teo),PK(ROW.leo),PK(ROW.bia),PK(ROW.duda),[V(-0.5,0,DF[1]+0.6),V(0.5,1.2,DF[1])]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.05,t:0.1,b:0.06});};}
var FL=function(){return fit(PR,0,26,44,{l:0.06,t:0.36,b:0.05,low:1});};
SH=[[0,T.R1,CA(20,30,32,28,0,T.R1,PA)],[T.R1,T.OFF1,CA(32,12,26,24,T.R1,T.OFF1,P1)],[T.OFF1,T.OFF2,CA(-30,-14,26,24,T.OFF1,T.OFF2,P2)],
 [T.OFF2,T.SIT,CA(24,16,22,20,T.OFF2,T.SIT,P3)],[T.SIT,T.HELP,CA(8,2,18,16,T.SIT,T.HELP,P3b)],[T.HELP,T.ROW,CA(26,14,28,26,T.HELP,T.ROW,P4)],
 [T.ROW,T.DANCE-0.3,CA(0,0,30,26,T.ROW,T.DANCE,PR.concat(PK(PSH.leo),PK(PSH.teo),PK([3.0,0.6]),PK([1.9,0.9])))],[T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,26,26,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[];
