// ===== Pipoca Mandou: Bichos v3 — 1ª rodada solo, 2ª rodada todos juntos =====
var W1={CMD1:[1.17,2.95],FROG:[2.95,5.85],CMD2:[5.95,7.45],BIRD:[7.45,10.55],CMD3:[10.75,13.55],ELE:[13.55,15.85],CMD4:[15.85,18.3],CAT:[18.3,20.15],RUN:[20.15,22.75]};
var W2={CMD:[22.75,24.55],FROG:[24.55,27.35],P2:[27.45,29.05],BIRD:[29.05,32.05],P3:[32.3,33.95],ELE:[33.95,36.85],P4:[37.1,38.65],CAT:[38.65,40.6],SCARE:39.56,POINT:[40.65,41.85],YAY:[41.95,43.1]};
var END=43.6,B0=0.03;var T={END:END};
function beat(t){return (t-B0)/0.6;}
function bounce(t){return Math.abs(Math.sin(PI*beat(t)));}
function env(t,r,a){a=a||0.2;return S(t,r[0]-a,r[0])*(1-S(t,r[1]-a,r[1]));}
function sec(t,r){return t>=r[0]&&t<r[1];}
function L2v(a,b,u){return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)];}
function popScale(t,r,a){a=a||0.35;return Math.max(0.001,Math.min(back(lin(t,r[0],r[0]+a)),1-S(t,r[1]-a,r[1])));}
dog.root.scale.multiplyScalar(1.5);
var KN=['leo','bia','teo','duda'];
// ---------- cenário ----------
function makePond(cx,cz,sx,sz,lanes,z0,dz,n){var g=new THREE.Group();scene.add(g);
 var w=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.04,40),mat(0x4fb3ff,{transparent:true,opacity:0.85}));w.position.set(cx,0.1,cz);w.scale.set(sx,1,sz);g.add(w);
 lanes.forEach(function(x,i){for(var k=0;k<=n;k++){var p=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.05,16),mat(0x3fbf5f));p.position.set(x+0.08*Math.sin(k*2.1+i),0.14,z0+dz*k);g.add(p);
  if((k+i)%3===1){var fl=new THREE.Mesh(new THREE.SphereGeometry(0.09,10,8),mat(0xff8fc8));fl.position.set(x+0.2,0.2,z0+dz*k+0.1);g.add(fl);}}});return g;}
var LP=[4.2,1.0],LDZ=0.5;            // lagoinha do Léo (1ª rodada)
var POND1=makePond(4.2,2.1,1.1,1.9,[4.2],LP[1],LDZ,5);
var LANE2={duda:-1.8,teo:-0.6,bia:0.6,leo:1.8},FZ0=-2.0,FDZ=0.48;
var POND2=makePond(0,-0.8,3.0,2.25,[-1.8,-0.6,0.6,1.8],FZ0,FDZ,5);
var BIRDS=[0,1,2].map(function(i){var g=new THREE.Group();var b=box(0.25,0.18,0.35,[0xffd166,0x6ec6ff,0xff8fc8][i]);g.add(b);
 var wl=box(0.3,0.04,0.18,0xffffff);wl.position.x=-0.25;g.add(wl);var wr=box(0.3,0.04,0.18,0xffffff);wr.position.x=0.25;g.add(wr);var bk=box(0.08,0.06,0.1,0xff9a2e);bk.position.z=0.22;g.add(bk);g.userData={wl:wl,wr:wr};scene.add(g);return g;});
var YARN=new THREE.Mesh(new THREE.SphereGeometry(0.22,14,12),mat(0xff6fae));scene.add(YARN);
// ---------- 1ª rodada: cantinhos ----------
var SPOT={leo:[LP[0],LP[1]],bia:[5.0,-5.0],teo:[0,-7.6],duda:[-4.3,4.9]};
var TEOEND=[0,-5.0];
function r1Pos(n,t){if(n==='leo'){var k=clamp((t-W1.FROG[0])/0.6,0,4.8);return [LP[0],LP[1]+LDZ*Math.min(5,Math.floor(k)+ez(k%1))];}
 if(n==='bia'){if(!sec(t,W1.BIRD))return SPOT.bia;var a=(t-W1.BIRD[0])*1.6;return [SPOT.bia[0]+0.7*Math.sin(a),SPOT.bia[1]+0.7*(1-Math.cos(a))];}
 if(n==='teo'){return L2v(SPOT.teo,TEOEND,clamp((t-W1.ELE[0])/(W1.ELE[1]-W1.ELE[0]),0,1));}
 return SPOT.duda;}
// ---------- 2ª rodada (encenação do v2) ----------
var SLOT={duda:0,teo:1,bia:2,leo:3};
var CIRCA=[200,120,60,-20],R=1.7,WB=PI/(W2.BIRD[1]-W2.BIRD[0]);
function circP(n,t){var a=CIRCA[SLOT[n]]*PI/180+WB*clamp(t-W2.BIRD[0],0,W2.BIRD[1]-W2.BIRD[0]);return [R*Math.cos(a),-R*Math.sin(a)];}
var PARX=[2.4,1.4,0.4,-1.6],PZ=-0.6,PDX=1.6,DOGPX=-0.6;
function parP(n,t){var x=(n==='dog'?DOGPX:PARX[SLOT[n]]);return [x+PDX*clamp((t-W2.ELE[0])/(W2.ELE[1]-W2.ELE[0]),0,1),PZ];}
var CATP=[[3.3,-0.6],[2.6,-1.0],[1.4,-1.0],[0.7,-0.6]],CATD=[2.0,0.6],SNK=0.7;
function catP(n,t){var c=CATP[SLOT[n]],u=ez(clamp((t-W2.P4[0]-0.6)/(W2.CAT[0]-W2.P4[0]-0.6),0,1));return [c[0],c[1]-SNK+SNK*u];}
function frog2P(n,t){var k=clamp((t-W2.FROG[0])/0.6,0,4.6);return [LANE2[n],FZ0+FDZ*Math.min(5,Math.floor(k)+ez(k%1))];}
function r1End(n){return n==='teo'?TEOEND:(n==='leo'?r1Pos('leo',W1.FROG[1]):SPOT[n]);}
function kidPos(n,t){
 if(t<W1.RUN[0])return r1Pos(n,t);
 if(t<W1.RUN[1]-0.15)return L2v(r1End(n),[LANE2[n],FZ0],ez(lin(t,W1.RUN[0],W1.RUN[1]-0.15)));
 if(t<W2.P2[0])return frog2P(n,t);
 if(t<W2.BIRD[0])return L2v(frog2P(n,W2.FROG[1]),circP(n,W2.BIRD[0]),ez(lin(t,W2.P2[0],W2.BIRD[0])));
 if(t<W2.P3[0])return circP(n,t);
 if(t<W2.ELE[0])return L2v(circP(n,W2.BIRD[1]),parP(n,W2.ELE[0]),ez(lin(t,W2.P3[0],W2.ELE[0])));
 if(t<W2.P4[0])return parP(n,t);
 if(t<W2.P4[0]+0.6)return L2v(parP(n,W2.ELE[1]),catP(n,W2.P4[0]+0.6),ez(lin(t,W2.P4[0],W2.P4[0]+0.6)));
 return catP(n,t);}
var D0=[0,1.6];
function dogPos(t){
 if(t<W2.P2[0])return D0;
 if(t<W2.BIRD[0])return L2v(D0,[0,0],ez(lin(t,W2.P2[0],W2.BIRD[0])));
 if(t<W2.P3[0])return [0,0];
 if(t<W2.ELE[0])return L2v([0,0],parP('dog',W2.ELE[0]),ez(lin(t,W2.P3[0],W2.ELE[0])));
 if(t<W2.P4[0])return parP('dog',t);
 if(t<W2.P4[0]+1.0)return L2v(parP('dog',W2.ELE[1]),CATD,ez(lin(t,W2.P4[0],W2.P4[0]+1.0)));
 return CATD;}
function moving(fn,t){var a=fn(t-0.05),b=fn(t+0.05);return {v:Math.hypot(b[0]-a[0],b[1]-a[1])/0.1,yaw:Math.atan2(b[0]-a[0],b[1]-a[1])};}
// ---------- poses ----------
function frogPose(s,t,t0,f){var fr=((t-t0)/0.6)%1,hop=Math.sin(PI*fr);s.y=-0.42*f+0.55*hop*f;s.pitch=0.3*f-0.15*hop;s.roll=0;s.yaw=0;s.pose='none';
 s.A={aLx:-0.55-0.8*hop,aRx:-0.55-0.8*hop,aLz:0.35,aRz:-0.35,eL:-0.3,eR:-0.3,lL:-1.3*f+0.9*hop*f,lR:-1.3*f+0.9*hop*f,hx:-0.3*f};s.face=hop>0.5?'tongue':'happy';}
function birdPose(s,t,yaw){var fl=Math.sin(2*PI*t*2.5),ph=t*12;s.pose='none';s.yaw=yaw;s.A={aLx:-0.1,aRx:-0.1,aLz:-(1.0+0.55*fl),aRz:(1.0+0.55*fl),eL:-0.1,eR:-0.1,lL:0.6*Math.sin(ph),lR:-0.6*Math.sin(ph)};s.y=0.12+0.1*Math.abs(fl);s.pitch=0.2;s.roll=0;s.face='happy';}
function elePose(s,t,yaw){var b=beat(t),sw=Math.sin(PI*b/2),st=Math.sin(PI*b);s.yaw=yaw;s.pose='none';s.A={aLx:-2.4,aRx:-1.0,aLz:-0.2,aRz:0.55*sw,eL:-2.2,eR:-0.1,lL:0.45*st,lR:-0.45*st};s.y=0.07*Math.abs(st);s.roll=0.12*sw;s.pitch=0.12;s.face='happy';}
function catPose(s,t){var w=Math.sin(PI*beat(t));s.yaw=0;s.pose='none';s.A={aLx:-2.2,aRx:-2.2,aLz:0.35,aRz:-0.35,eL:-1.7,eR:-1.7,hz:0.25*w};s.roll=0.12*w;s.y=0.05*bounce(t);s.pitch=0;s.face='tongue';}
function sneakPose(s,t){var ph=t*7;s.pose='none';s.yaw=0;s.y=-0.3;s.pitch=0.35;s.A={aLx:-1.6,aRx:-1.6,aLz:0.2,aRz:-0.2,eL:-1.2,eR:-1.2,lL:-0.9+0.3*Math.sin(ph),lR:-0.9-0.3*Math.sin(ph),hx:-0.25};s.face='focus';s.roll=0;}
var OFF={leo:0,bia:0.06,teo:0.03,duda:0.09};
function kidState(n,t){var p=kidPos(n,t),b=beat(t),bo=bounce(t),tt=t-OFF[n];
 var s={p:p,yaw:0,pose:'none',face:(Math.floor(b/4)%2)?'tongue':'happy',y:0.05*bo,roll:0.05*Math.sin(PI*b/2)};
 var cl=Math.abs(Math.sin(PI*b));s.A={aLx:-1.25,aRx:-1.25,aLz:lerp(-0.15,0.35,cl),aRz:-lerp(-0.15,0.35,cl),eL:-0.7,eR:-0.7,lL:0.15*Math.sin(PI*b),lR:-0.15*Math.sin(PI*b)};
 var mv=moving(function(x){return kidPos(n,x);},t);
 // 1ª rodada (solo)
 if(n==='leo'&&env(t,W1.FROG,0.15)>0)frogPose(s,t,W1.FROG[0],env(t,W1.FROG,0.15));
 if(n==='bia'&&sec(t,[W1.BIRD[0]-0.1,W1.BIRD[1]]))birdPose(s,t,mv.v>0.2?mv.yaw:0);
 if(n==='teo'&&sec(t,W1.ELE))elePose(s,t,0);
 if(n==='duda'&&sec(t,W1.CAT))catPose(s,t);
 // corrida para o meio
 if(sec(t,[W1.RUN[0],W1.RUN[1]-0.15])&&mv.v>0.3){s.pose='run';s.A=null;s.yaw=mv.yaw;s.y=0;s.roll=0;s.pitch=0;s.face='happy';}
 if(sec(t,[W1.RUN[1]-0.15,W2.FROG[0]])){var pre=S(t,W2.CMD[0],W2.CMD[1]);s.y=lerp(s.y,-0.25,pre);s.pitch=0.15*pre;s.yaw=0;}
 // 2ª rodada (todos juntos)
 var f=env(tt,W2.FROG,0.15);if(f>0)frogPose(s,tt,W2.FROG[0],f);
 if(sec(t,[W2.P2[0],W2.BIRD[0]])&&mv.v>0.4){s.pose='run';s.A=null;s.yaw=mv.yaw;s.y=0;s.roll=0;s.pitch=0;}
 if(sec(tt,W2.BIRD))birdPose(s,tt,mv.yaw);
 if(sec(t,[W2.P3[0],W2.ELE[0]])&&mv.v>0.4){s.pose='run';s.A=null;s.yaw=mv.yaw;s.y=0;s.roll=0;s.pitch=0;}
 if(sec(tt,W2.ELE))elePose(s,tt,PI/2);
 if(sec(t,[W2.P4[0],W2.P4[0]+0.6])&&mv.v>0.4){s.pose='run';s.A=null;s.yaw=mv.yaw;s.y=0;s.roll=0;s.pitch=0;}
 if(sec(t,[W2.P4[0]+0.6,W2.CAT[0]]))sneakPose(s,t);
 if(sec(tt,W2.CAT)){catPose(s,tt);if(tt>W2.SCARE&&tt<W2.SCARE+0.9)s.face='wow';}
 var pt=env(tt,W2.POINT,0.2);if(pt>0){s.A={aLx:-0.4,aRx:-1.6,aLz:0.1,aRz:-0.1,eL:-0.5,eR:-0.05};s.yaw=0;s.pose='none';s.face='happy';s.pitch=0.06;s.roll=0;s.y=0;}
 var y=env(tt,W2.YAY,0.15);if(y>0){s.A={aLx:-2.9,aRx:-2.9,aLz:-0.35,aRz:0.35,eL:-0.1,eR:-0.1};s.yaw=0;s.y=0.3*Math.abs(Math.sin(t*9));s.face='happy';s.roll=0;s.pitch=0;}
 if(t>=W2.YAY[1])s.yaw=0;
 return s;}
KN.forEach(function(n){TL[n]=[cust(0,END+2,function(t){return kidState(n,t);})];});
// Pipoca: na 1ª rodada é o "mestre" que dá os comandos
var CMDS=[W1.CMD1,W1.CMD2,W1.CMD3,W1.CMD4,W2.CMD];
DG=[cust(0,END+2,function(t){var p=dogPos(t),b=beat(t),bo=bounce(t),s={p:p,yaw:0,pose:'stand',y:0.06*bo,roll:0.06*Math.sin(PI*b/2),tailF:30,tailA:1.0,hx:-0.1*bo};
 var mv=moving(dogPos,t);if(mv.v>0.4&&!sec(t,W2.ELE)){s.pose='drun';s.yaw=mv.yaw;s.roll=0;s.y=0;}
 CMDS.forEach(function(c){if(sec(t,c)){var u=(t-c[0])/(c[1]-c[0]);if(u<0.6){s.pose=(beat(t)%1<0.45)?'bark':'stand';s.roll=0.08*Math.sin(PI*b);}else{s.pose='paw';s.pw=Math.min(1,(u-0.6)*5);s.roll=0;}}});
 if(sec(t,[W1.FROG[0],W1.RUN[0]])&&!CMDS.some(function(c){return sec(t,c);})){s.pose='sit';s.y=0;s.roll=0;s.hx=0;s.tailF=24;}
 if(sec(t,W1.RUN)){s.pose='party';s.roll=0;}
 var f=env(t,W2.FROG,0.2);if(f>0){var fr=((t-W2.FROG[0])/0.6)%1;s.pose='sit';s.y=0.5*Math.sin(PI*fr)*f;s.roll=0;s.hx=0;s.yaw=0;}
 var bd=env(t,W2.BIRD,0.25);if(bd>0){var fl=Math.sin(2*PI*t*2.5);s.pose='hind';s.lift=bd;s.legs=[-0.6*bd-0.7*fl*bd,-0.6*bd+0.7*fl*bd,1.25*bd,1.25*bd];s.roll=0;s.y=0.05*Math.abs(fl);s.hx=0.9*bd;s.yaw=t*1.5;}
 var e=env(t,W2.ELE,0.15);if(e>0){s.pose='dwalk';s.yaw=PI/2;s.hx=0.35*Math.sin(PI*b/2)*e;s.roll=0.08*Math.sin(PI*b/2);s.y=0;}
 if(t>=W2.P4[0]+1.0&&t<W2.CAT[0]){s.pose='sit';s.yaw=0;s.y=0;s.roll=0;s.hx=0.15;s.tailF=20;}
 var c=env(t,W2.CAT,0.15);if(c>0){s.yaw=0;
  if(t<W2.SCARE){s.pose='sit';s.hx=0.15;s.y=0;s.roll=0;}
  else if(t<W2.SCARE+0.55){var u2=(t-W2.SCARE)/0.55;s.pose='stand';s.y=1.1*Math.sin(PI*u2);s.legs=[-0.9,0.9,0.9,-0.9];s.roll=0.2*Math.sin(u2*PI*4);s.tailA=0;s.hx=-0.4;}
  else{s.pose='sit';s.y=0;s.roll=0.07*Math.sin(t*45);s.tailA=0.05;s.hx=-0.25;}}
 var pt=env(t,W2.POINT,0.2);if(pt>0){s.pose='paw';s.pw=1;s.y=0;s.roll=0;s.hx=0;s.yaw=0;}
 var yy=env(t,W2.YAY,0.15);if(yy>0){s.pose='party';s.roll=0;s.hx=0;s.yaw=0;}
 return s;})];
// ---------- objetos ----------
EXTRA=function(t){POND1.scale.setScalar(1);POND1.visible=t>2.2&&t<6.4;
 POND2.visible=t>21.8&&t<28.2;if(POND2.visible){var sc=popScale(t,[21.8,28.2]);POND2.scale.set(sc,1,sc);POND2.position.set(0,0,0);}
 BIRDS.forEach(function(g,i){var r1=t>7.0&&t<10.9,r2=t>28.6&&t<32.4;g.visible=r1||r2;if(!g.visible)return;
  var c=r1?[SPOT.bia[0],0,SPOT.bia[1]+0.4]:[0,0,0],a=t*1.4+i*2.1,rr=(r1?1.6:2.6)+0.3*i;g.position.set(c[0]+rr*Math.cos(a),(r1?2.2:2.4)+0.3*Math.sin(t*3+i),c[2]-rr*Math.sin(a));g.rotation.set(0,a+PI,0);
  var fl=0.7*Math.sin(t*16+i);g.userData.wl.rotation.z=fl;g.userData.wr.rotation.z=-fl;g.scale.setScalar(popScale(t,r1?[7.0,10.9]:[28.6,32.4]));});
 var y1=t>17.8&&t<20.4,y2=t>36.6&&t<40.7;YARN.visible=y1||y2;
 if(y1){var u=clamp((t-17.8)/1.0,0,1);YARN.position.set(lerp(-2.6,-3.5,ez(u)),0.22,lerp(5.8,5.3,ez(u)));YARN.rotation.set(t*4,0,0);YARN.scale.setScalar(popScale(t,[17.8,20.4]));}
 if(y2){var u3=clamp((t-36.6)/1.2,0,1);YARN.position.set(lerp(3.6,2.75,ez(u3)),0.22,lerp(1.4,0.9,ez(u3)));YARN.rotation.set(t*4,0,0);YARN.scale.setScalar(popScale(t,[36.6,40.7]));}};
BURST=[[W2.YAY[0],[2.0,0.2],2.6],[W2.YAY[0]+0.5,[2.0,0.2],2.6]];
// ---------- câmeras: cortes secos, um plano por momento ----------
function OC(a,e,d,lk){var A=a*PI/180,E=e*PI/180;return {pos:[lk[0]+d*Math.sin(A)*Math.cos(E),lk[1]+d*Math.sin(E),lk[2]+d*Math.cos(A)*Math.cos(E)],look:lk,fov:46};}
function kidsMeanX(t){var s=0;KN.forEach(function(n){s+=kidPos(n,t)[0];});return s/4;}
function P(n,t){return kidPos(n,t);}
var CAM={
 intro:function(t){return OC(3*Math.sin(t),6,lerp(4.4,3.6,lin(t,0,2.95)),[0,1.15,1.6]);},
 leo:function(t){var p=P('leo',t);return OC(-28,16,5.6,[p[0],0.75,p[1]+0.3]);},
 cmd2:function(t){return OC(-38,10,lerp(4.2,3.7,lin(t,5.95,7.45)),[0,1.05,1.6]);},
 bia:function(t){return OC(-45,9,7.2,[SPOT.bia[0],1.4,SPOT.bia[1]+0.4]);},
 cmd3:function(t){return OC(36,26,lerp(4.6,4.0,lin(t,10.75,13.55)),[0,0.95,1.6]);},
 teo:function(t){var p=P('teo',t);return OC(0,6,lerp(6.2,5.4,lin(t,13.55,15.85)),[0,1.15,p[1]]);},
 cmd4:function(t){return OC(8,4,lerp(4.4,3.9,lin(t,15.85,18.3)),[0,1.15,1.6]);},
 duda:function(t){return OC(32,12,4.6,[-4.0,1.05,5.0]);},
 run:function(t){return OC(10*lin(t,20.15,22.75),52,15.5,[-0.3,0.4,-0.3]);},
 frog2:function(t){var z=FZ0+FDZ*clamp((t-W2.FROG[0])/0.6,0,4.6);return OC(8,24,10.8,[0,0.7,z+0.1]);},
 bird2:function(t){return OC(10+25*lin(t,27.45,32.3),58,13.0,[0,0.6,0.2]);},
 ele2:function(t){var x=kidsMeanX(t)+0.1;return OC(4,13,12.8,[x,1.3,-0.6]);},
 cat2:function(t){return OC(-6+6*lin(t,37.1,40.65),9,8.0,[2.0,1.3,-0.3]);},
 end:function(t){return OC(-8,13,9.6,[2.0,1.9,-0.4]);}};
var CS=[[0,2.95,'intro'],[2.95,5.95,'leo'],[5.95,7.45,'cmd2'],[7.45,10.75,'bia'],[10.75,13.55,'cmd3'],[13.55,15.85,'teo'],[15.85,18.3,'cmd4'],[18.3,20.15,'duda'],
 [20.15,22.75,'run'],[22.75,27.45,'frog2'],[27.45,32.3,'bird2'],[32.3,37.1,'ele2'],[37.1,40.65,'cat2'],[40.65,END+2,'end']];
SH=CS.map(function(c){return [c[0],c[1],function(t){return CAM[c[2]](t);}];});
EV=[];
