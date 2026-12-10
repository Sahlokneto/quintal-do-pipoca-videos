// ===== Pipoca Mandou: Bichos — v2 (encenação própria por bicho) =====
var T={P1:[2.0,3.45],FROG:[3.45,5.95],P2:[6.0,7.1],BIRD:[7.1,9.95],P3:[10.0,11.3],ELE:[11.3,13.95],P4:[14.0,16.2],CAT:[16.2,17.95],SCARE:16.95,POINT:[18.0,19.5],YAY:[19.95,21.3],END:22.0};
var END=T.END,B0=0.0;
function beat(t){return (t-B0)*2;}
function bounce(t){return Math.abs(Math.sin(PI*beat(t)));}
function env(t,r,a){a=a||0.25;return S(t,r[0]-a,r[0])*(1-S(t,r[1]-a,r[1]));}
function sec(t,r){return t>=r[0]&&t<r[1];}
dog.root.scale.multiplyScalar(1.5);
var KN=['leo','bia','teo','duda'];
// ---------- cenário que aparece por bicho ----------
// lagoinha com vitórias-régias (sapo)
var LANE={leo:-1.8,bia:-0.6,teo:0.6,duda:1.8},FZ0=-2.0,FDZ=0.48;
var POND=new THREE.Group();scene.add(POND);
(function(){var w=new THREE.Mesh(new THREE.CylinderGeometry(3.0,3.0,0.04,40),mat(0x4fb3ff,{transparent:true,opacity:0.85}));w.position.set(0,0.1,-0.8);w.scale.set(1,1,0.75);POND.add(w);
 KN.forEach(function(n){for(var k=0;k<=5;k++){var p=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.05,16),mat(0x3fbf5f));p.position.set(LANE[n]+0.08*Math.sin(k*2.1),0.14,FZ0+FDZ*k);POND.add(p);
  if(k===2&&n==='bia'){var fl=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),mat(0xff8fc8));fl.position.set(LANE[n]+0.2,0.2,FZ0+FDZ*k+0.1);POND.add(fl);}}});})();
// passarinhos voando (passarinho)
var BIRDS=[0,1,2].map(function(i){var g=new THREE.Group();var b=box(0.25,0.18,0.35,[0xffd166,0x6ec6ff,0xff8fc8][i]);g.add(b);
 var wl=box(0.3,0.04,0.18,0xffffff);wl.position.x=-0.25;g.add(wl);var wr=box(0.3,0.04,0.18,0xffffff);wr.position.x=0.25;g.add(wr);var bk=box(0.08,0.06,0.1,0xff9a2e);bk.position.z=0.22;g.add(bk);g.userData={wl:wl,wr:wr};scene.add(g);return g;});
// novelo de lã (gatinho)
var YARN=new THREE.Mesh(new THREE.SphereGeometry(0.22,14,12),mat(0xff6fae));scene.add(YARN);
function popScale(t,r,a){a=a||0.35;return Math.max(0.001,Math.min(back(lin(t,r[0],r[0]+a)),1-S(t,r[1]-a,r[1])));}
// ---------- posições por seção ----------
var CIRC={leo:200,bia:120,teo:60,duda:-20},R=1.7,WB=PI/2.85; // meia volta durante o passarinho
function circP(n,t){var a=(CIRC[n])*PI/180+WB*clamp(t-T.BIRD[0],0,T.BIRD[1]-T.BIRD[0]);return [R*Math.cos(a),-R*Math.sin(a)];}
var PAR={leo:2.4,bia:1.4,teo:0.4,dog:-0.6,duda:-1.6},PZ=-0.6,PDX=1.6;
function parP(n,t){return [PAR[n]+PDX*clamp((t-T.ELE[0])/(T.ELE[1]-T.ELE[0]),0,1),PZ];}
var CATP={leo:[3.3,-0.6],bia:[2.6,-1.0],teo:[1.4,-1.0],duda:[0.7,-0.6]},CATD=[2.0,0.6],SNK=0.7;
function catP(n,t){var c=CATP[n],u=ez(clamp((t-T.P4[0]-0.6)/(T.CAT[0]-T.P4[0]-0.6),0,1));return [c[0],c[1]-SNK+SNK*u];}
function frogP(n,t){var k=clamp((t-T.FROG[0])*2,0,5);return [LANE[n],FZ0+FDZ*Math.min(5,k)];}
function L2v(a,b,u){return [lerp(a[0],b[0],u),lerp(a[1],b[1],u)];}
function kidPos(n,t){
 if(t<T.P2[0])return frogP(n,t);
 if(t<T.BIRD[0]){return L2v(frogP(n,T.FROG[1]),circP(n,T.BIRD[0]),ez(lin(t,T.P2[0],T.BIRD[0])));}
 if(t<T.P3[0])return circP(n,t);
 if(t<T.ELE[0]){return L2v(circP(n,T.BIRD[1]),parP(n,T.ELE[0]),ez(lin(t,T.P3[0],T.ELE[0])));}
 if(t<T.P4[0])return parP(n,t);
 if(t<T.P4[0]+0.6){return L2v(parP(n,T.ELE[1]),catP(n,T.P4[0]+0.6),ez(lin(t,T.P4[0],T.P4[0]+0.6)));}
 return catP(n,t);}
function dogPos(t){
 var D0=[0,1.6];
 if(t<T.P2[0])return D0;
 if(t<T.BIRD[0])return L2v(D0,[0,0],ez(lin(t,T.P2[0],T.BIRD[0])));
 if(t<T.P3[0])return [0,0];
 if(t<T.ELE[0])return L2v([0,0],parP('dog',T.ELE[0]),ez(lin(t,T.P3[0],T.ELE[0])));
 if(t<T.P4[0])return parP('dog',t);
 if(t<T.P4[0]+1.0)return L2v(parP('dog',T.ELE[1]),CATD,ez(lin(t,T.P4[0],T.P4[0]+1.0)));
 return CATD;}
function moving(fn,t){var a=fn(t-0.05),b=fn(t+0.05);var d=Math.hypot(b[0]-a[0],b[1]-a[1])/0.1;return {v:d,yaw:Math.atan2(b[0]-a[0],b[1]-a[1])};}
var OFF={leo:0,bia:0.06,teo:0.03,duda:0.09};
function kidState(n,t){var p=kidPos(n,t),b=beat(t),bo=bounce(t),tt=t-OFF[n];
 var s={p:p,yaw:0,pose:'none',face:(Math.floor(b/4)%2)?'tongue':'happy',y:0.05*bo,roll:0.05*Math.sin(PI*b/2)};
 var cl=Math.abs(Math.sin(PI*b));s.A={aLx:-1.25,aRx:-1.25,aLz:lerp(-0.15,0.35,cl),aRz:-lerp(-0.15,0.35,cl),eL:-0.7,eR:-0.7,lL:0.15*Math.sin(PI*b),lR:-0.15*Math.sin(PI*b)};
 var mv=moving(function(x){return kidPos(n,x);},t);
 if(mv.v>0.4&&!sec(t,T.BIRD)&&!sec(t,T.ELE)){var ph=t*14;s.yaw=mv.yaw;s.pose='run';s.A=null;s.y=0;s.roll=0;}
 // intro + frase 1: agachados prontos na lagoa
 if(t<T.FROG[0]){var pre=S(t,T.P1[0],T.P1[1]);s.y=lerp(s.y,-0.25,pre);s.pitch=0.15*pre;}
 var f=env(tt,T.FROG,0.15);if(f>0){var fr=((tt-T.FROG[0])*2)%1,hop=tt<T.FROG[1]-0.05?Math.sin(PI*fr):0;s.y=-0.42*f+0.55*hop*f;s.pitch=0.3*f-0.15*hop;s.roll=0;s.yaw=0;
  s.A={aLx:-0.55-0.8*hop,aRx:-0.55-0.8*hop,aLz:0.35,aRz:-0.35,eL:-0.3,eR:-0.3,lL:-1.3*f+0.9*hop*f,lR:-1.3*f+0.9*hop*f,hx:-0.3*f};s.face=hop>0.5?'tongue':'happy';}
 var bd=env(tt,T.BIRD,0.15);if(bd>0){var fl=Math.sin(2*PI*tt*3),ph2=tt*12;s.pose='none';s.yaw=mv.yaw;
  s.A={aLx:-0.1,aRx:-0.1,aLz:-(1.0+0.55*fl),aRz:(1.0+0.55*fl),eL:-0.1,eR:-0.1,lL:0.6*Math.sin(ph2),lR:-0.6*Math.sin(ph2)};s.y=0.12+0.1*Math.abs(fl);s.pitch=0.2;s.roll=0;s.face='happy';}
 var e=env(tt,T.ELE,0.15);if(e>0){var sw=Math.sin(PI*b/2),st=Math.sin(PI*b);s.yaw=PI/2;s.pose='none';
  s.A={aLx:-2.4,aRx:-1.0,aLz:-0.2,aRz:0.55*sw,eL:-2.2,eR:-0.1,lL:0.45*st,lR:-0.45*st};s.y=0.07*Math.abs(st);s.roll=0.12*sw;s.pitch=0.12;s.face='happy';}
 var snk=sec(t,[T.P4[0]+0.6,T.CAT[0]])?1:0;if(snk){var ph3=t*7;s.pose='none';s.yaw=0;s.y=-0.3;s.pitch=0.35;
  s.A={aLx:-1.6,aRx:-1.6,aLz:0.2,aRz:-0.2,eL:-1.2,eR:-1.2,lL:-0.9+0.3*Math.sin(ph3),lR:-0.9-0.3*Math.sin(ph3),hx:-0.25};s.face='focus';s.roll=0;}
 var c=env(tt,T.CAT,0.15);if(c>0){var w=Math.sin(PI*b);s.yaw=0;s.pose='none';s.A={aLx:-2.2,aRx:-2.2,aLz:0.35,aRz:-0.35,eL:-1.7,eR:-1.7,hz:0.25*w};s.roll=0.12*w;s.y=0.05*bo;s.pitch=0;s.face='tongue';
  if(tt>T.SCARE&&tt<T.SCARE+0.9)s.face='wow';}
 var pt=env(tt,T.POINT,0.2);if(pt>0){s.A={aLx:-0.4,aRx:-1.6,aLz:0.1,aRz:-0.1,eL:-0.5,eR:-0.05};s.yaw=0;s.pose='none';s.face='happy';s.pitch=0.06;s.roll=0;s.y=0;}
 var y=env(tt,T.YAY,0.15);if(y>0){s.A={aLx:-2.9,aRx:-2.9,aLz:-0.35,aRz:0.35,eL:-0.1,eR:-0.1};s.yaw=0;s.y=0.3*Math.abs(Math.sin(t*9));s.face='happy';s.roll=0;s.pitch=0;}
 if(t>=T.YAY[1]){s.yaw=0;}
 return s;}
KN.forEach(function(n){TL[n]=[cust(0,END+2,function(t){return kidState(n,t);})];});
DG=[cust(0,END+2,function(t){var p=dogPos(t),b=beat(t),bo=bounce(t),s={p:p,yaw:0,pose:'stand',y:0.06*bo,roll:0.06*Math.sin(PI*b/2),tailF:30,tailA:1.0,hx:-0.1*bo};
 var mv=moving(dogPos,t);if(mv.v>0.4&&!sec(t,T.ELE)){s.pose='drun';s.yaw=mv.yaw;s.roll=0;s.y=0;}
 if(t<T.P1[0]){s.pose=(t%1<0.5&&t>0.3)?'bark':'stand';s.roll=0.1*Math.sin(PI*b);}
 var f=env(t,T.FROG,0.2);if(f>0){var fr=((t-T.FROG[0])*2)%1;s.pose='sit';s.y=0.5*Math.sin(PI*fr)*f;s.roll=0;s.hx=0;s.yaw=0;}
 var bd=env(t,T.BIRD,0.25);if(bd>0){var fl=Math.sin(2*PI*t*3);s.pose='hind';s.lift=bd;s.legs=[-0.6*bd-0.7*fl*bd,-0.6*bd+0.7*fl*bd,1.25*bd,1.25*bd];s.roll=0;s.y=0.05*Math.abs(fl);s.hx=0.9*bd;s.yaw=t*1.5;}
 var e=env(t,T.ELE,0.15);if(e>0){s.pose='dwalk';s.yaw=PI/2;s.hx=0.35*Math.sin(PI*b/2)*e;s.roll=0.08*Math.sin(PI*b/2);s.y=0;}
 if(t>=T.P4[0]+1.0&&t<T.CAT[0]){s.pose='sit';s.yaw=0;s.y=0;s.roll=0;s.hx=0.15;s.tailF=20;}
 var c=env(t,T.CAT,0.15);if(c>0){s.yaw=0;
  if(t<T.SCARE){s.pose='sit';s.hx=0.15;s.y=0;s.roll=0;}
  else if(t<T.SCARE+0.55){var u=(t-T.SCARE)/0.55;s.pose='stand';s.y=1.1*Math.sin(PI*u);s.legs=[-0.9,0.9,0.9,-0.9];s.roll=0.2*Math.sin(u*PI*4);s.tailA=0;s.hx=-0.4;}
  else{s.pose='sit';s.y=0;s.roll=0.07*Math.sin(t*45);s.tailA=0.05;s.hx=-0.25;}}
 var pt=env(t,T.POINT,0.2);if(pt>0){s.pose='paw';s.pw=1;s.y=0;s.roll=0;s.hx=0;s.yaw=0;}
 var yy=env(t,T.YAY,0.15);if(yy>0){s.pose='party';s.roll=0;s.hx=0;s.yaw=0;}
 return s;})];
// ---------- objetos de cena ----------
EXTRA=function(t){POND.scale.setScalar(popScale(t,[1.6,6.6]));POND.visible=t<6.7;
 BIRDS.forEach(function(g,i){var on=t>6.6&&t<10.6;g.visible=on;if(!on)return;var a=t*1.3+i*2.1,r=2.6+0.3*i;g.position.set(r*Math.cos(a),2.4+0.3*Math.sin(t*3+i),-r*Math.sin(a));g.rotation.set(0,a+PI,0);
  var fl=0.7*Math.sin(t*16+i);g.userData.wl.rotation.z=fl;g.userData.wr.rotation.z=-fl;g.scale.setScalar(popScale(t,[6.6,10.6]));});
 var yon=t>14.6&&t<18.0;YARN.visible=yon;if(yon){var u=clamp((t-14.6)/1.2,0,1);YARN.position.set(lerp(3.6,2.75,ez(u)),0.22,lerp(1.4,0.9,ez(u)));YARN.rotation.set(t*4,0,0);YARN.scale.setScalar(popScale(t,[14.6,18.0]));}};
BURST=[[T.YAY[0],[2.0,0.2],2.6],[T.YAY[0]+0.5,[2.0,0.2],2.6]];
// ---------- câmera: um plano por bicho ----------
function OC(a,e,d,lk){var A=a*PI/180,E=e*PI/180;return {pos:[lk[0]+d*Math.sin(A)*Math.cos(E),lk[1]+d*Math.sin(E),lk[2]+d*Math.cos(A)*Math.cos(E)],look:lk,fov:46};}
function kidsMeanX(t){var s=0;KN.forEach(function(n){s+=kidPos(n,t)[0];});return s/4;}
var CAM={
 intro:function(t){return OC(4*Math.sin(t),6,3.9,[0,1.15,1.6]);},
 frog:function(t){var z=FZ0+FDZ*clamp((t-T.FROG[0])*2,0,5);return OC(8,24,10.8,[0,0.7,z+0.1]);},
 bird:function(t){return OC(10+25*lin(t,6,10),58,13.0,[0,0.6,0.2]);},
 ele:function(t){var x=kidsMeanX(t)+0.1;return OC(4,13,12.8,[x,1.3,-0.6]);},
 cat:function(t){return OC(-6+6*lin(t,14,18),9,8.0,[2.0,1.3,-0.3]);},
 end:function(t){return OC(-8,13,9.6,[2.0,1.9,-0.4]);}};
var CS=[[0,1.8,'intro'],[1.8,2.8,'intro','frog'],[2.8,6.0,'frog'],[6.0,10.0,'bird'],[10.0,14.0,'ele'],[14.0,17.95,'cat'],[17.95,END+2,'end']];
SH=CS.map(function(c){return [c[0],c[1],c.length===3?function(t){return CAM[c[2]](t);}:function(t){return mixCam(CAM[c[2]](t),CAM[c[3]](t),ez(lin(t,c[0],c[1])));}];});
EV=[];
