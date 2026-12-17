// ===== Bocha com o Pipoca — vídeo 100 (bluegrass, 129 BPM) =====
makeBubs([['Quem chega mais perto do bolim?',34],['Ficou curtinha!',54],['Pertinho!',70],['Opa!',90],['Ei! Minha bola!',52],['Encostou!',64],['Ué?!',90],['Eu ganhei?!',58],['Juiz trapalhão!',52],['Viva o juiz Pipoca!',44]]);
radio.visible=false;
var T={IN:0.3,B0:3.3,L:7.2,B:11.6,TE:16.0,D:21.0,DOG:26.4,PICK:27.6,DROP:29.2,ROW:34.0,DANCE:36.0,WAVE:41.4,END:45.9};
var END=T.END,NM=['leo','bia','teo','duda'];
var SPOT=[0,2.6],WT={leo:[-3.0,3.4],bia:[-1.9,2.0],teo:[1.9,2.0],duda:[3.0,3.4]},DJ=[2.3,-1.0];
var ROW={leo:[-2.1,1.0],bia:[-0.7,1.0],teo:[0.7,1.0],duda:[2.1,1.0]},DF=[0,2.4];
// raia e marca
(function(){var m=box(1.6,0.02,0.12,0xffffff);m.position.set(0,0.07,2.0);m.castShadow=false;scene.add(m);
 [[-1.15],[1.15]].forEach(function(x){var r=box(0.1,0.12,6.4,0x8b5a2b);r.position.set(x[0],0.06,-1.1);scene.add(r);});})();
// bolas
function ball(c,r){var b=new THREE.Mesh(new THREE.SphereGeometry(r,18,12),mat(c,{roughness:0.35}));b.castShadow=true;var s=new THREE.Mesh(new THREE.TorusGeometry(r*0.98,r*0.08,6,18),mat(0xffffff));b.add(s);scene.add(b);return b;}
var BC={leo:0x3b8cff,bia:0xff5d8f,teo:0xff9f1c,duda:0x34c77b},BALL={};NM.forEach(function(n){BALL[n]=ball(BC[n],0.2);});
var BOLM=new THREE.Mesh(new THREE.SphereGeometry(0.1,14,10),mat(0xffffff,{roughness:0.3}));BOLM.castShadow=true;scene.add(BOLM);
var BOL=[0.15,-2.6],LB=[-0.55,-0.9],BB=[0.55,-2.25],TB=[0.45,-2.3],BB2=[1.45,-3.75],DB=[0.0,-2.28];
var REL={bol:5.0,leo:8.9,bia:13.3,teo:17.7,duda:22.8};
var _dc={};function dogMouthAt(tq,tnow){var k=tq.toFixed(3);if(!_dc[k]){applyDog(tq);dog.root.updateMatrixWorld(true);_dc[k]=dogPt(0,-0.12,0.5);applyDog(tnow);dog.root.updateMatrixWorld(true);}return _dc[k].clone();}
function rollP(a,b,u,r){var k=4,e=(1-Math.exp(-k*u))/(1-Math.exp(-k));return V(lerp(a[0],b[0],e),r,lerp(a[1],b[1],e));}
// segmentos: [t1, tipo, dados]
function SEG(list){return list;}
var BS={
 bol:[[REL.bol,'hand','bia'],[REL.bol+0.6,'arc',{n:'bia',to:[0.1,-1.9],h:1.0}],[REL.bol+1.6,'roll',{a:[0.1,-1.9],b:BOL}],[T.PICK,'rest',BOL],[T.DROP,'mouth'],[T.DROP+0.35,'drop'],[99,'restd']],
 leo:[[REL.leo,'hand','leo'],[REL.leo+0.5,'arc',{n:'leo',to:[-0.35,0.3],h:0.7}],[REL.leo+1.4,'roll',{a:[-0.35,0.3],b:LB}],[99,'rest',LB]],
 bia:[[10.6,'hide'],[REL.bia,'hand','bia'],[REL.bia+0.55,'arc',{n:'bia',to:[0.35,-1.2],h:0.8}],[REL.bia+1.5,'roll',{a:[0.35,-1.2],b:BB}],[18.6,'rest',BB],[19.7,'roll',{a:BB,b:BB2}],[99,'rest',BB2]],
 teo:[[REL.teo,'hand','teo'],[REL.teo+0.4,'arc',{n:'teo',to:[0.5,-0.5],h:0.6}],[18.6,'lin',{a:[0.5,-0.5],b:[0.5,-1.95]}],[19.2,'roll',{a:[0.5,-1.95],b:TB}],[99,'rest',TB]],
 duda:[[REL.duda,'hand','duda'],[REL.duda+0.5,'arc',{n:'duda',to:[0.05,-0.7],h:0.5}],[REL.duda+1.9,'roll',{a:[0.05,-0.7],b:DB}],[99,'rest',DB]]};
function placeBall(m,key,t,r){var L=BS[key],t0=0;for(var i=0;i<L.length;i++){var s=L[i];if(t<s[0]||i===L.length-1){var u=clamp((t-t0)/Math.max(1e-6,s[0]-t0),0,1),d=s[2];m.visible=true;
 if(s[1]==='hide'){m.visible=false;}
 else if(s[1]==='hand'){var h=handR(d);m.position.set(h.x,h.y-0.08,h.z);}
 else if(s[1]==='arc'){var p0=kidAt('rel',d.n,t0,t,handR);var q=V(d.to[0],r,d.to[1]);var p=p0.clone().lerp(q,u);p.y+=d.h*4*u*(1-u);m.position.copy(p);m.rotation.x=-t*10;}
 else if(s[1]==='roll'){m.position.copy(rollP(d.a,d.b,u,r));m.rotation.x=-(1-Math.exp(-4*u))*6;}
 else if(s[1]==='lin'){m.position.set(lerp(d.a[0],d.b[0],u),r,lerp(d.a[1],d.b[1],u));m.rotation.x=-u*8;}
 else if(s[1]==='rest'){m.position.set(d[0],r,d[1]);}
 else if(s[1]==='mouth'){m.position.copy(dogPt(0,-0.12,0.5));}
 else if(s[1]==='drop'||s[1]==='restd'){var a=dogMouthAt(T.DROP,t),uu=s[1]==='drop'?u:1;m.position.set(a.x,lerp(a.y,r,uu*uu),a.z);}
 return;}t0=s[0];}}
// ----- arremesso por baixo -----
function throwU(n,r,soft){return function(t){var u=t-r,s={p:SPOT,yaw:PI,pose:'none',face:'focus',A:{aLx:-0.5,aLz:-0.2,eL:-0.4,aRz:0.1}};
 if(u<-0.7){s.A.aRx=-0.5;s.A.eR=-0.6;}
 else if(u<-0.12){var k=ez((u+0.7)/0.58);s.A.aRx=lerp(-0.5,soft?0.5:0.95,k);s.A.eR=-0.1;s.pitch=0.25*k;}
 else if(u<0.18){var k2=ez((u+0.12)/0.3);s.A.aRx=lerp(soft?0.5:0.95,-1.3,k2);s.A.eR=-0.1;s.pitch=0.25;}
 else{s.A.aRx=-1.2;s.A.eR=-0.2;s.pitch=lerp(0.25,0,ez(lin(u,0.18,0.7)));s.face='wow';}
 return s;};}
function watchB(p,face){return function(t){return {p:p,yaw:yawTo(p,[0.2,-1.6]),pose:'stand',face:face||'happy',A:{aRx:-0.4,eR:-0.8}};};}
var TURN={leo:[[T.L],REL.leo],bia:[[T.B0,T.B],null],teo:[[T.TE],REL.teo],duda:[[T.D],REL.duda]};
var REACT={leo:[10.0,'laugh'],bia:[14.5,'cheer'],teo:[18.8,'wow'],duda:[24.4,'cheer']};
NM.forEach(function(n){var st={leo:[-4.6,5.2],bia:[-4.4,4.0],teo:[4.4,4.0],duda:[4.6,5.2]}[n];var o=trk(st,PI);o.go(T.IN+0.1*NM.indexOf(n),3.0,[WT[n]],yawTo(WT[n],[0.2,-1.6]),'run');
 var turns=n==='bia'?[[T.B0,REL.bol],[T.B,REL.bia]]:[[TURN[n][0][0],TURN[n][1]]];
 turns.forEach(function(tr,ix){var t0=tr[0],r=tr[1];
  o.c.push(cust(o.t,t0,watchB(WT[n])));o.t=t0;o.p=WT[n];o.y=yawTo(WT[n],[0.2,-1.6]);
  o.go(t0,t0+1.0,[SPOT],PI,'walk');
  var re=(n==='bia'&&ix===0)?[r+1.0,'stand']:REACT[n];
  o.c.push(cust(t0+1.0,re[0],throwU(n,r,n==='duda'||(n==='bia'&&ix===0))));
  var tback=re[0]+(n==='teo'?1.6:1.2);if(n==='duda')tback=re[0]+1.2;
  o.c.push(cust(re[0],tback,function(t){var s={p:SPOT,yaw:PI,pose:re[1],face:re[1]==='wow'?'wow':'happy'};if(re[1]==='wow')s.A={aLx:-2.0,aRx:-2.0,aLz:-0.4,aRz:0.4,eL:-1.4,eR:-1.4};if(re[1]==='stand')s.A={aRx:-0.6};return s;}));
  o.t=tback;o.p=SPOT;o.y=PI;o.go(tback,tback+1.0,[WT[n]],yawTo(WT[n],[0.2,-1.6]),'walk');});
 o.c.push(cust(o.t,T.ROW,function(t){var s=watchB(WT[n])(t);
  if(n==='bia'&&t>19.6&&t<21.2){s.pose='none';s.face='wow';s.A={aLx:-1.6,aRx:-1.6,aLz:-0.5,aRz:0.5,eL:-1.0,eR:-1.0};}
  if(t>T.DOG&&t<T.DROP)s.face='search';
  if(t>T.DROP&&t<30.8){s.face='wow';s.pose='none';s.A={aLx:-1.0,aRx:-1.0,aLz:-0.7,aRz:0.7,eL:-0.6,eR:-0.6};}
  if(n==='leo'&&t>30.8&&t<32.4){s.pose='cheer';s.face='happy';}
  if(t>32.4&&t<T.ROW){s.pose='laugh';s.face='tongue';}
  return s;}));o.t=T.ROW;o.p=WT[n];o.y=yawTo(WT[n],[0.2,-1.6]);
 TL[n]=null;o.go(T.ROW+(n==='bia'||n==='duda'?0.3:0),T.DANCE-0.3,[ROW[n]],0,'walk');TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca juiz -----
var DPK=[0.78,-3.05],DDR=[0.2,-0.5];
var d=trk([5.4,-0.6],PI,{idle:'sit',walk:'drun'});d.go(T.IN+0.5,3.2,[DJ],-PI/2-0.4,'drun');
d.c.push(cust(3.2,T.DOG,function(t){var a=yawTo(DJ,[0,0.5]);var hop=0;[[18.6,0.6],[24.5,0.6]].forEach(function(h){if(t>h[0]&&t<h[0]+h[1])hop=Math.sin(PI*(t-h[0])/h[1]);});
 return {p:DJ,yaw:a,pose:'sit',y:0.2*hop,tailF:24};}));d.t=T.DOG;d.p=DJ;d.y=yawTo(DJ,[0,0.5]);
d.go(T.DOG,T.PICK-0.5,[[1.9,-2.9],DPK],yawTo(DPK,BOL),'dwalk');
d.c.push(cust(T.PICK-0.5,T.PICK,function(t){return {p:DPK,yaw:yawTo(DPK,BOL),pose:'sniff'};}));d.t=T.PICK;d.p=DPK;d.y=yawTo(DPK,BOL);
d.go(T.PICK,T.DROP-0.4,[[1.4,-2.5],[1.0,-1.2],DDR],yawTo(DDR,[-0.35,-1.05]),'dwalk');
d.c.push(cust(T.DROP-0.4,T.DROP+0.4,function(t){return {p:DDR,yaw:yawTo(DDR,[-0.35,-1.05]),pose:'sniff',hx:0.3};}));
d.c.push(cust(T.DROP+0.4,T.ROW,function(t){return {p:DDR,yaw:lerpAng(yawTo(DDR,[-0.35,-1.05]),0,ez(lin(t,T.DROP+0.4,T.DROP+0.8))),pose:t>32.4?'hind':'sit',wig:1,tailF:30};}));d.t=T.ROW;d.p=DDR;d.y=0;
d.go(T.ROW,T.ROW+1.0,[[0,0.4],[0,1.6],DF],0,'drun');d.act(T.DANCE-0.3,END+2,'party');DG=d.c;
EXTRA=function(t){placeBall(BOLM,'bol',t,0.1);NM.forEach(function(n){placeBall(BALL[n],n,t,0.2);});};
BURST=[[31.0,[-0.4,-0.9],1.4],[T.DANCE+0.5,[0,1.4],2.2],[T.DANCE+3.0,[0,1.4],2.2]];
BW=[['Quem chega mais perto do bolim?',0.9,3.3,kp('bia',2.8),1],['Ficou curtinha!',10.1,11.6,kp('leo',2.8),1],['Pertinho!',14.6,15.9,kp('bia',2.8),1],
 ['Opa!',18.8,19.8,kp('teo',2.8),1],['Ei! Minha bola!',19.8,21.2,kp('bia',2.8),1],['Encostou!',24.5,25.9,kp('duda',2.8),1],['Ué?!',29.5,30.7,kp('duda',2.8),1],
 ['Eu ganhei?!',30.8,32.3,kp('leo',2.8),1],['Juiz trapalhão!',32.4,33.9,kp('teo',2.8),1],['Viva o juiz Pipoca!',T.DANCE+0.6,T.DANCE+3.2,kp('bia',2.8),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.4),V(p[0]+0.6,0,p[1]+0.4),V(p[0]-0.6,0,p[1]+0.4),V(p[0]+0.6,0,p[1]-0.4),V(p[0],h||2.9,p[1])];}
var PLANE=[V(-1.2,0,-4.0),V(1.6,0,-4.0),V(-1.2,0,2.0),V(1.2,0,2.0)];
var PA=[].concat(PK(WT.leo),PK(WT.bia),PK(WT.teo),PK(WT.duda),PK(SPOT),PK(DJ,1.3),PLANE);
var PEND=[].concat(PK(SPOT),PK(WT.leo),PK(WT.duda),PK(WT.bia),PK(WT.teo),PK(BOL,0.8),PK(LB,0.6),PK(BB2,0.6),PK(DJ,1.3),PK(DPK,1.3),[V(0,1.8,-0.5)]);
var PR=[].concat(PK(ROW.leo),PK(ROW.bia),PK(ROW.teo),PK(ROW.duda),[V(-0.5,0,DF[1]+0.6),V(0.5,1.2,DF[1])]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.08,t:0.1,b:0.06});};}
var FL=function(){return fit(PR,0,26,44,{l:0.06,t:0.36,b:0.05,low:1});};
SH=[[0,T.B0,CA(12,0,40,36,0,T.B0,PA)],[T.B0,T.L,CA(170,180,32,30,T.B0,T.L,PA)],[T.L,10.0,CA(190,182,30,32,T.L,10.0,PA)],[10.0,T.B,CA(200,190,52,50,10.0,T.B,PEND,{l:0.12,t:0.1,b:0.06})],
 [T.B,14.4,CA(165,175,32,30,T.B,14.4,PA)],[14.4,T.TE,CA(160,170,50,52,14.4,T.TE,PEND,{l:0.12,t:0.1,b:0.06})],[T.TE,18.3,CA(185,178,30,32,T.TE,18.3,PA)],[18.3,T.D,CA(190,200,52,50,18.3,T.D,PEND,{l:0.12,t:0.1,b:0.06})],
 [T.D,24.2,CA(172,180,30,30,T.D,24.2,PA)],[24.2,T.DOG+1.0,CA(165,175,50,48,24.2,T.DOG+1.0,PEND,{l:0.12,t:0.1,b:0.06})],[T.DOG+1.0,T.DROP+1.0,CA(200,212,50,46,T.DOG+1.0,T.DROP+1.0,PEND.concat(PK(DDR,1.3)))],
 [T.DROP+1.0,T.ROW,CA(195,185,32,30,T.DROP+1.0,T.ROW,PA.concat(PK(DDR,1.3)))],
 [T.ROW,T.DANCE-0.3,CA(20,0,30,26,T.ROW,T.DANCE,PR.concat(PK(WT.leo),PK(WT.teo)))],[T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,26,26,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[];
