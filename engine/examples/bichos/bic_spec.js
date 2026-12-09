var T={FROG:[3.45,5.95],BIRD:[7.1,9.95],ELE:[11.3,13.95],CAT:[16.2,17.95],SCARE:16.95,POINT:[18.0,19.5],YAY:[19.95,21.3],END:22.0};
var END=T.END,B0=0.0;
function beat(t){return (t-B0)*2;}
function bounce(t){return Math.abs(Math.sin(PI*beat(t)));}
function env(t,r,a){a=a||0.25;return S(t,r[0]-a,r[0])*(1-S(t,r[1]-a,r[1]));}
dog.root.scale.multiplyScalar(1.6);
var POS={leo:[-1.6,0.1],bia:[-0.8,-0.9],teo:[0.8,-0.9],duda:[1.6,0.1]},DP=[0,1.3];
var OFF={leo:0,bia:0.08,teo:0.04,duda:0.12};
function kidState(n,t){var p=POS[n],b=beat(t),bo=bounce(t),s={p:p,yaw:0,pose:'none',face:(Math.floor(b/4)%2)?'tongue':'happy',y:0.05*bo,roll:0.05*Math.sin(PI*b/2)};
 var cl=Math.abs(Math.sin(PI*b));s.A={aLx:-1.25,aRx:-1.25,aLz:lerp(-0.15,0.35,cl),aRz:-lerp(-0.15,0.35,cl),eL:-0.7,eR:-0.7,lL:0.15*Math.sin(PI*b),lR:-0.15*Math.sin(PI*b)};
 var tt=t-OFF[n];
 var f=env(tt,T.FROG,0.2);if(f>0){var h=Math.abs(Math.sin(PI*(tt-T.FROG[0])*2));s.y=-0.42*f+0.5*h*f;s.pitch=0.3*f;s.roll=0;
  s.A={aLx:-0.55,aRx:-0.55,aLz:0.35,aRz:-0.35,eL:-0.3,eR:-0.3,lL:-1.3*f+0.6*h*f,lR:-1.3*f+0.6*h*f,hx:-0.3*f};s.face='happy';}
 var bd=env(tt,T.BIRD,0.2);if(bd>0){var fl=Math.sin(2*PI*tt*3);s.A={aLx:-0.1,aRx:-0.1,aLz:-(1.0+0.55*fl)*bd,aRz:(1.0+0.55*fl)*bd,eL:-0.1,eR:-0.1,lL:0.25*Math.sin(PI*b*2),lR:-0.25*Math.sin(PI*b*2)};s.y=0.12+0.08*Math.abs(fl);s.pitch=0.15;s.roll=0.1*Math.sin(PI*b/2);s.face='happy';}
 var e=env(tt,T.ELE,0.2);if(e>0){var sw=Math.sin(PI*b/2);s.A={aLx:-2.4,aRx:-1.0,aLz:-0.2,aRz:0.55*sw,eL:-2.2,eR:-0.1,lL:-0.35*Math.max(0,Math.sin(PI*b/2)),lR:-0.35*Math.max(0,-Math.sin(PI*b/2))};
  s.y=0.06*Math.abs(Math.sin(PI*b/2));s.roll=0.14*sw;s.pitch=0.12;s.face='happy';}
 var c=env(tt,T.CAT,0.2);if(c>0){var w=Math.sin(PI*b);s.A={aLx:-2.2,aRx:-2.2,aLz:0.35,aRz:-0.35,eL:-1.7,eR:-1.7,hz:0.25*w};s.roll=0.12*w;s.y=0.05*bo;s.face='tongue';
  if(tt>T.SCARE&&tt<T.SCARE+0.9){s.face='wow';}}
 var pt=env(tt,T.POINT,0.2);if(pt>0){s.A={aLx:-0.4,aRx:-1.6,aLz:0.1,aRz:-0.1,eL:-0.5,eR:-0.05};s.face='happy';s.pitch=0.06;s.roll=0;}
 var y=env(tt,T.YAY,0.15);if(y>0){s.A={aLx:-2.9,aRx:-2.9,aLz:-0.35,aRz:0.35,eL:-0.1,eR:-0.1};s.y=0.3*Math.abs(Math.sin(t*9));s.face='happy';s.roll=0;}
 return s;}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=[cust(0,END+2,function(t){return kidState(n,t);})];});
DG=[cust(0,END+2,function(t){var b=beat(t),bo=bounce(t),s={p:DP,yaw:0,pose:'stand',y:0.06*bo,roll:0.06*Math.sin(PI*b/2),tailF:30,tailA:1.0,hx:-0.1*bo};
 var f=env(t,T.FROG,0.2);if(f>0){var h=Math.abs(Math.sin(PI*(t-T.FROG[0])*2));s.pose='sit';s.y=0.55*h*f;s.roll=0;s.hx=0;}
 var bd=env(t,T.BIRD,0.25);if(bd>0){var fl=Math.sin(2*PI*t*3);s.pose='hind';s.lift=bd;s.legs=[-0.6*bd-0.7*fl*bd,-0.6*bd+0.7*fl*bd,1.25*bd,1.25*bd];s.roll=0;s.y=0.05*Math.abs(fl);s.hx=0.9*bd;}
 var e=env(t,T.ELE,0.2);if(e>0){s.pose='dwalk';s.hx=0.35*Math.sin(PI*b/2)*e;s.hz=0;s.roll=0.08*Math.sin(PI*b/2);s.y=0;}
 var c=env(t,T.CAT,0.15);if(c>0){
  if(t<T.SCARE){s.pose='stand';s.hx=-0.2;s.y=0;}
  else if(t<T.SCARE+0.55){var u=(t-T.SCARE)/0.55;s.pose='stand';s.y=1.0*Math.sin(PI*u);s.legs=[-0.9,0.9,0.9,-0.9];s.roll=0.2*Math.sin(u*PI*4);s.tailA=0;s.hx=-0.4;}
  else{s.pose='sit';s.y=0;s.roll=0.07*Math.sin(t*45);s.tailA=0.05;s.hx=-0.25;}}
 var pt=env(t,T.POINT,0.2);if(pt>0){s.pose='paw';s.pw=1;s.y=0;s.roll=0;s.hx=0;}
 var yy=env(t,T.YAY,0.15);if(yy>0){s.pose='party';s.roll=0;s.hx=0;}
 return s;})];
BURST=[[T.YAY[0],[0,0.4],2.6],[T.YAY[0]+0.5,[0,0.4],2.6]];
var LK=[0,1.85,-0.1];
function OC(a,e,d,lk){lk=lk||LK;var A=a*PI/180,E=e*PI/180;return {pos:[lk[0]+d*Math.sin(A)*Math.cos(E),lk[1]+d*Math.sin(E),lk[2]+d*Math.cos(A)*Math.cos(E)],look:lk,fov:46};}
SH=[[0,END+2,function(t){var push=0.25*Math.sin(PI*t/END);return OC(4*Math.sin(t*0.25),13,10.0-push);}]];
EV=[];
