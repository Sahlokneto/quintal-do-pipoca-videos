var T={JUMP:[5.7,7.4],CROUCH:[9.5,11.8],SPIN:[13.7,15.6],BARK:[17.7,21.2],POINT:[21.7,23.3],YAY:[23.35,24.4],END:25.96};
var END=T.END,B0=0.49;
function beat(t){return (t-B0)*2;}               // tempo em batidas
function bounce(t){return Math.abs(Math.sin(PI*beat(t)));}
function inR(t,r){return t>=r[0]&&t<r[1];}
function env(t,r,a){a=a||0.25;return S(t,r[0]-a,r[0])*(1-S(t,r[1]-a,r[1]));}
dog.root.scale.multiplyScalar(1.6);
var POS={leo:[-1.6,0.1],bia:[-0.8,-0.9],teo:[0.8,-0.9],duda:[1.6,0.1]},DP=[0,1.3];
var SGN={leo:-1,bia:-1,teo:1,duda:1},OFF={leo:0,bia:0.08,teo:0.04,duda:0.12};
function kidState(n,t){var p=POS[n],b=beat(t),bo=bounce(t),s={p:p,yaw:0,pose:'none',face:(Math.floor(b/4)%2)?'tongue':'happy',y:0.05*bo,roll:0.05*Math.sin(PI*b/2)};
 // base: balanço com palmas no tempo
 var cl=Math.abs(Math.sin(PI*b));s.A={aLx:-1.25,aRx:-1.25,aLz:lerp(-0.15,0.35,cl),aRz:-lerp(-0.15,0.35,cl),eL:-0.7,eR:-0.7,lL:0.15*Math.sin(PI*b),lR:-0.15*Math.sin(PI*b)};
 var tt=t-OFF[n];
 var j=env(tt,T.JUMP,0.15);if(j>0){var h=Math.abs(Math.sin(PI*(tt-T.JUMP[0])*2.0));s.y=lerp(s.y,0.75*h,j);s.A={aLx:-2.8,aRx:-2.8,aLz:-0.3,aRz:0.3,eL:-0.1,eR:-0.1,lL:-0.3*h,lR:-0.3*h};s.face='happy';s.roll=0;}
 var c=env(tt,T.CROUCH,0.2);if(c>0){s.y=lerp(s.y,-0.42,c);s.pitch=0.28*c;s.A={aLx:-1.0,aRx:-1.0,aLz:0.15,aRz:-0.15,eL:-0.6,eR:-0.6,lL:-1.3*c,lR:-1.3*c,hx:-0.2*c};s.face='focus';s.roll=0;}
 var sp=env(tt,T.SPIN,0.1);if(sp>0){var u=clamp((tt-T.SPIN[0])/(T.SPIN[1]-T.SPIN[0]),0,1);s.yaw=SGN[n]*2*PI*ez(u);s.A={aLx:-0.5,aRx:-0.5,aLz:-1.3,aRz:1.3,eL:-0.1,eR:-0.1};s.y=0.08*bo;s.face='happy';}
 var bk=env(tt,T.BARK,0.2);if(bk>0){var ba=Math.abs(Math.sin(PI*b*2));s.A={aLx:-2.1,aRx:-2.1,aLz:0.25,aRz:-0.25,eL:-1.6,eR:-1.6,hx:-0.15*ba};s.y=0.12*ba;s.face=tt>19.7?'tongue':'happy';s.pitch=0.1*ba;}
 var pt=env(tt,T.POINT,0.2);if(pt>0){s.A={aLx:-0.4,aRx:-1.6,aLz:0.1,aRz:-0.1,eL:-0.5,eR:-0.05};s.face='happy';s.pitch=0.06;}
 var y=env(tt,T.YAY,0.15);if(y>0){s.A={aLx:-2.9,aRx:-2.9,aLz:-0.35,aRz:0.35,eL:-0.1,eR:-0.1};s.y=0.3*Math.abs(Math.sin(t*9));s.face='happy';}
 return s;}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=[cust(0,END+2,function(t){return kidState(n,t);})];});
DG=[cust(0,END+2,function(t){var b=beat(t),bo=bounce(t),s={p:DP,yaw:0,pose:'stand',y:0.06*bo,roll:0.06*Math.sin(PI*b/2),tailF:30,tailA:1.0,hx:-0.1*bo};
 var j=env(t,T.JUMP,0.15);if(j>0){var h=Math.abs(Math.sin(PI*(t-T.JUMP[0])*2.0));s.y=0.8*h*j;s.legs=[-0.6*h,-0.6*h,0.6*h,0.6*h];s.roll=0;}
 var c=env(t,T.CROUCH,0.2);if(c>0){s.pose='sit';s.y=0;s.roll=0;s.hx=0;}
 var sp=env(t,T.SPIN,0.1);if(sp>0){var u=clamp((t-T.SPIN[0])/(T.SPIN[1]-T.SPIN[0]),0,1);s.yaw=-4*PI*ez(u);s.pose='dwalk';s.y=0;s.roll=0;}
 if(t>=T.BARK[0]&&t<19.75){s.pose='bark';s.y=0;s.roll=0;}
 if(t>=19.75&&t<T.BARK[1]+0.2){var u2=S(t,19.75,20.1)*(1-S(t,21.0,21.4));s.pose='stand';s.roll=1.45*u2+0.12*u2*Math.sin(t*14);s.y=0.18*u2;
  var k=Math.sin(t*16);s.legs=[0.7*k*u2,-0.7*k*u2,0.7*k*u2,-0.7*k*u2];s.hx=-0.3*u2;s.tailF=40;}
 var pt=env(t,T.POINT,0.2);if(pt>0){s.pose='paw';s.pw=1;s.y=0;s.roll=0;}
 var yy=env(t,T.YAY,0.15);if(yy>0){s.pose='party';s.roll=0;}
 return s;})];
BURST=[[T.YAY[0],[0,0.4],2.6],[T.YAY[0]+0.5,[0,0.4],2.6]];
var LK=[0,1.85,-0.1];
function OC(a,e,d,lk){lk=lk||LK;var A=a*PI/180,E=e*PI/180;return {pos:[lk[0]+d*Math.sin(A)*Math.cos(E),lk[1]+d*Math.sin(E),lk[2]+d*Math.cos(A)*Math.cos(E)],look:lk,fov:46};}
SH=[[0,END+2,function(t){var push=0.25*Math.sin(PI*t/END);return OC(4*Math.sin(t*0.25),13,10.0-push);}]];
EV=[];
