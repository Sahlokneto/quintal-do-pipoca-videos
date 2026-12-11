// ===== pm_core.js — motor genérico do formato "Pipoca Mandou" (11/12/2026) =====
// O spec do tema define ANTES de chamar pmBuild():
//  P1,K1,P2,K2 (4 tempos cada: "Pipoca" e palavra do comando, 1ª e 2ª rodada), RUNT ("Agora todo mundo junto"), OUTT (aponta p/ câmera),
//  FINT ("Pipoca mandou!" final), END, B0 (fase da batida), ORDER (qual criança faz cada comando na 1ª rodada),
//  SPOT[n] (canto de cada criança), r1Pos(n,t) opcional, F2[i](n,t) formações da 2ª rodada, FEND[n], DF2[i](t), DEND, D0,
//  POSE[i](s,t,f,n,rnd,t0) poses, DOGPOSE[i](s,t,f) Pipoca na 2ª rodada, EXTRA e câmeras (SH) próprias.
var BEAT=0.6;
function beat(t){return (t-B0)/BEAT;}
function bounce(t){return Math.abs(Math.sin(PI*beat(t)));}
function env(t,r,a){a=a||0.2;return S(t,r[0]-a,r[0])*(1-S(t,r[1]-a,r[1]));}
function sec(t,r){return t>=r[0]&&t<r[1];}
function L2v(a,b,u){return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)];}
function popScale(t,r,a){a=a||0.35;return Math.max(0.001,Math.min(back(lin(t,r[0],r[0]+a)),1-S(t,r[1]-a,r[1])));}
function moving(fn,t){var a=fn(t-0.05),b=fn(t+0.05);return {v:Math.hypot(b[0]-a[0],b[1]-a[1])/0.1,yaw:Math.atan2(b[0]-a[0],b[1]-a[1])};}
function OC(a,e,d,lk,fov){var A=a*PI/180,E=e*PI/180;return {pos:[lk[0]+d*Math.sin(A)*Math.cos(E),lk[1]+d*Math.sin(E),lk[2]+d*Math.cos(A)*Math.cos(E)],look:lk,fov:fov||46};}
var KN=['leo','bia','teo','duda'];
var CMD1,ACT1,RUN,TR2,ACT2,GATH,POINT,YAY,CMDS;
function pmWin(){
 CMD1=[0,1,2,3].map(function(i){return [P1[i]-0.15,K1[i]+0.05];});
 ACT1=[0,1,2,3].map(function(i){return [K1[i]+0.05,i<3?P1[i+1]-0.15:RUNT];});
 RUN=[RUNT,K2[0]-0.5];
 TR2=[0,1,2,3].map(function(i){return [i===0?RUN[0]:P2[i]-0.1,K2[i]-0.2];});
 ACT2=[0,1,2,3].map(function(i){return [K2[i]-0.2,i<3?P2[i+1]-0.1:OUTT-0.8];});
 GATH=[OUTT-0.8,OUTT];POINT=[OUTT,FINT];YAY=[FINT,END];
 CMDS=CMD1.concat([0,1,2,3].map(function(i){return [P2[i]-0.1,K2[i]-0.2];}));}
function r1P(n,t){return (typeof r1Pos==='function')?r1Pos(n,t):SPOT[n];}
function kidPos(n,t){
 if(t<RUN[0])return r1P(n,t);
 if(t<RUN[1])return L2v(r1P(n,RUN[0]),F2[0](n,TR2[0][1]),ez(lin(t,RUN[0]+0.1,RUN[1])));
 for(var i=0;i<4;i++){
  if(i>0&&t<TR2[i][1])return L2v(F2[i-1](n,ACT2[i-1][1]),F2[i](n,TR2[i][1]),ez(lin(t,TR2[i][0],TR2[i][1])));
  if(t<ACT2[i][1])return F2[i](n,Math.max(t,TR2[i][1]));}
 if(t<GATH[1])return L2v(F2[3](n,ACT2[3][1]),FEND[n],ez(lin(t,GATH[0],GATH[1])));
 return FEND[n];}
function dogPos(t){
 if(t<RUN[0])return (typeof d1Pos==='function')?d1Pos(t):D0;
 var d0=(typeof d1Pos==='function')?d1Pos(RUN[0]):D0;
 if(t<RUN[1])return L2v(d0,DF2[0](TR2[0][1]),ez(lin(t,RUN[0]+0.2,RUN[1])));
 for(var i=0;i<4;i++){
  if(i>0&&t<TR2[i][1])return L2v(DF2[i-1](ACT2[i-1][1]),DF2[i](TR2[i][1]),ez(lin(t,TR2[i][0],TR2[i][1])));
  if(t<ACT2[i][1])return DF2[i](Math.max(t,TR2[i][1]));}
 if(t<GATH[1])return L2v(DF2[3](ACT2[3][1]),DEND,ez(lin(t,GATH[0],GATH[1])));
 return DEND;}
var OFF={leo:0,bia:0.06,teo:0.03,duda:0.09};
function runPose(s,mv){s.pose='run';s.A=null;s.yaw=mv.yaw;s.y=0;s.roll=0;s.pitch=0;s.face='happy';}
function kidState(n,t){var p=kidPos(n,t),b=beat(t),bo=bounce(t),tt=t-OFF[n];
 var s={p:p,yaw:0,pose:'none',face:(Math.floor(b/4)%2)?'tongue':'happy',y:0.05*bo,roll:0.05*Math.sin(PI*b/2),pitch:0};
 var cl=Math.abs(Math.sin(PI*b));s.A={aLx:-1.25,aRx:-1.25,aLz:lerp(-0.15,0.35,cl),aRz:-lerp(-0.15,0.35,cl),eL:-0.7,eR:-0.7,lL:0.15*Math.sin(PI*b),lR:-0.15*Math.sin(PI*b)};
 if(typeof SPOTYAW!=='undefined'&&t<RUN[0]&&SPOTYAW[n]!=null)s.yaw=SPOTYAW[n];
 var mv=moving(function(x){return kidPos(n,x);},t);
 // 1ª rodada: só a criança da vez faz o comando
 for(var i=0;i<4;i++){if(ORDER[i]===n){var w=[ACT1[i][0]-0.15,ACT1[i][1]+0.2],f=env(t,w,0.15);if(f>0)POSE[i](s,t,f,n,1,ACT1[i][0]);}}
 if(t<RUN[0]&&mv.v>0.6&&!(typeof R1MOVE!=='undefined'&&R1MOVE[n]&&sec(t,R1MOVE[n])))runPose(s,mv);
 if(sec(t,RUN)&&mv.v>0.3)runPose(s,mv);
 // 2ª rodada
 for(var j=0;j<4;j++){
  if(sec(t,TR2[j])&&mv.v>0.5&&j>0)runPose(s,mv);
  var f2=env(tt,ACT2[j],0.15);if(f2>0)POSE[j](s,tt,f2,n,2,ACT2[j][0]);}
 if(sec(t,GATH)&&mv.v>0.4)runPose(s,mv);
 var pt=env(tt,POINT,0.2);if(pt>0){s.A={aLx:-0.4,aRx:-1.6,aLz:0.1,aRz:-0.1,eL:-0.5,eR:-0.05};s.yaw=0;s.pose='none';s.face='happy';s.pitch=0.06;s.roll=0;s.y=0;}
 var y=env(tt,[YAY[0],END+3],0.15);if(y>0){s.A={aLx:-2.9,aRx:-2.9,aLz:-0.35,aRz:0.35,eL:-0.1,eR:-0.1};s.yaw=0;s.y=0.3*Math.abs(Math.sin(t*9));s.face='happy';s.roll=0;s.pitch=0;s.pose='none';}
 if(typeof KIDHOOK==='function')KIDHOOK(s,t,n);
 return s;}
function dogStateF(t){var p=dogPos(t),b=beat(t),bo=bounce(t),s={p:p,yaw:0,pose:'stand',y:0.06*bo,roll:0.06*Math.sin(PI*b/2),tailF:30,tailA:1.0,hx:-0.1*bo};
 if(typeof D0YAW!=='undefined'&&t<RUN[0])s.yaw=D0YAW;
 var mv=moving(dogPos,t);if(mv.v>0.4){s.pose='drun';s.yaw=mv.yaw;s.roll=0;s.y=0;}
 CMDS.forEach(function(c){if(sec(t,c)){var u=(t-c[0])/(c[1]-c[0]);if(mv.v>0.4)return;if(u<0.62){s.pose=(beat(t)%1<0.45)?'bark':'stand';s.roll=0.08*Math.sin(PI*b);}else{s.pose='paw';s.pw=Math.min(1,(u-0.62)*5);s.roll=0;}}});
 if(t<RUN[0]&&!CMDS.some(function(c){return sec(t,c);})&&mv.v<0.4){s.pose='sit';s.y=0;s.roll=0;s.hx=0;s.tailF=24;}
 if(sec(t,RUN)&&mv.v<0.4){s.pose='party';s.roll=0;}
 for(var j=0;j<4;j++){var f=env(t,ACT2[j],0.2);if(f>0&&DOGPOSE[j])DOGPOSE[j](s,t,f,ACT2[j][0]);}
 var pt=env(t,POINT,0.2);if(pt>0){s.pose='paw';s.pw=1;s.y=0;s.roll=0;s.hx=0;s.yaw=0;}
 var yy=env(t,[YAY[0],END+3],0.15);if(yy>0){s.pose='party';s.roll=0;s.hx=0;s.yaw=0;}
 if(typeof DOGHOOK==='function')DOGHOOK(s,t);
 return s;}
function pmBuild(){pmWin();T={END:END};
 KN.forEach(function(n){TL[n]=[cust(0,END+2,function(t){return kidState(n,t);})];});
 DG=[cust(0,END+2,dogStateF)];
 BURST=[[YAY[0]+0.05,[FEND.leo[0]*0.5+FEND.duda[0]*0.5,FEND.leo[1]],2.6],[YAY[0]+0.5,[FEND.leo[0]*0.5+FEND.duda[0]*0.5,FEND.leo[1]],2.6]];}
// ---------- poses e objetos reaproveitáveis ----------
function headProp(n,build){var g=new THREE.Group();build(g);KIDS[n].head.add(g);g.visible=false;return g;}
function dogHeadProp(build){var g=new THREE.Group();build(g);dog.head.add(g);g.visible=false;return g;}
function showScale(g,t,r){var v=t>r[0]&&t<r[1];g.visible=v;if(v)g.scale.setScalar(popScale(t,r,0.3));}
function boxM(w,h,d,c){return box(w,h,d,c);}
// partículas simples (neve, gotas, poeira): n cubinhos que caem/sobem dentro de um volume
function makeParts(n,c,sz){var a=[];for(var i=0;i<n;i++){var m=box(sz,sz,sz,c);m.castShadow=false;m.visible=false;scene.add(m);a.push(m);}return a;}
function snowAt(parts,t,on,cx,cz,rad,h){parts.forEach(function(m,i){m.visible=on;if(!on)return;var ph=rnd(i*3.1),x=cx+(rnd(i*7.7)-0.5)*2*rad,z=cz+(rnd(i*5.3)-0.5)*2*rad,sp=0.9+0.6*rnd(i*1.9);
 var y=h-((t*sp+ph*h)%h);m.position.set(x+0.15*Math.sin(t*2+i),y,z);m.rotation.set(t+i,t*1.3,0);});}
function splashAt(parts,t,t0,cx,cz,col){parts.forEach(function(m,i){var ct=t-t0;if(ct<0||ct>0.7){m.visible=false;return;}m.visible=true;var a=i*2.399,v=0.8+0.6*rnd(i*3.3),vy=2.6+1.2*rnd(i*1.7);
 m.position.set(cx+Math.cos(a)*v*ct,Math.max(0.05,0.1+vy*ct-6*ct*ct),cz+Math.sin(a)*v*ct);m.scale.setScalar(Math.max(0.001,1-ct/0.7));});}
