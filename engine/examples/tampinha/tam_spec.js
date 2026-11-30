// ----- pista de giz -----
var ZS=-2.6,ZF=2.6,LX={leo:-1.5,bia:-0.5,teo:0.5,duda:1.5};
(function(){var ch=0xffffff;
 [-2,2].forEach(function(x){var l=box(0.1,0.03,5.6,ch);l.position.set(x,0.08,0);l.castShadow=false;scene.add(l);});
 [-1,0,1].forEach(function(x){for(var i=0;i<7;i++){var d=box(0.07,0.03,0.4,0xfff3a8);d.position.set(x,0.08,-2.3+i*0.8);d.castShadow=false;scene.add(d);}});
 var s=box(4.1,0.03,0.12,ch);s.position.set(0,0.08,ZS);s.castShadow=false;scene.add(s);
 for(var i=0;i<16;i++)for(var j=0;j<2;j++){var q=box(0.25,0.03,0.12,((i+j)%2)?0x222222:0xffffff);q.position.set(-1.875+i*0.25,0.085,ZF-0.06+j*0.12);q.castShadow=false;scene.add(q);}
 // bandeirinhas quadriculadas
 function ftex(){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d');for(var i=0;i<4;i++)for(var j=0;j<4;j++){x.fillStyle=((i+j)%2)?'#222':'#fff';x.fillRect(i*16,j*16,16,16);}var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
 window.FLAGS=[];[-2.35,2.35].forEach(function(x){var p=box(0.08,1.6,0.08,0x8b5a2b);p.position.set(x,0.8,ZF);scene.add(p);
  var g=new THREE.Group();g.position.set(x,1.4,ZF);scene.add(g);var f=new THREE.Mesh(new THREE.PlaneGeometry(0.6,0.4),new THREE.MeshLambertMaterial({map:ftex(),side:THREE.DoubleSide}));f.position.set(x<0?0.32:-0.32,0,0);g.add(f);FLAGS.push(g);});})();
// ----- tampinhas -----
var CAPC={leo:0x2f7de0,bia:0xff6fa3,teo:0xff9f1c,duda:0x34d399};
function makeCap(c){var g=new THREE.Group();var b=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.1,20),mat(c));b.position.y=0.05;b.castShadow=true;g.add(b);
 var t=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.02,18),mat(0xffffff));t.position.y=0.105;g.add(t);
 for(var i=0;i<10;i++){var r=box(0.04,0.08,0.03,c);var a=i*PI/5;r.position.set(Math.sin(a)*0.225,0.05,Math.cos(a)*0.225);r.rotation.y=a;g.add(r);}scene.add(g);return g;}
var CAPS={};Object.keys(LX).forEach(function(n){CAPS[n]=makeCap(CAPC[n]);});
var T={R1:6.0,M1:13.4,R2:15.6,M2:22.0,R3:24.4,DOG:28.2,SNIFF:30.6,ACHOO:31.6,YAY:33.9,UP:35.4,ROW:36.0,DANCE:38.0,WAVE:55.5,END:60};
var END=T.END,Y0=0.1;
// [tempo do peteleco, z final]
var FL_={leo:[[6.0,0.0],[15.6,1.4],[24.4,2.3]],bia:[[7.6,-0.6],[17.0,1.0],[25.8,2.35]],teo:[[9.2,-1.9],[18.4,1.6],[27.2,2.4]],duda:[[11.0,-0.3],[20.2,0.9],[28.6,2.45]]};
var CZ0=-2.3,CZF=3.15;
function capSegs(n){var s=[],z=CZ0;FL_[n].forEach(function(f){var d=f[1]-z;s.push({t0:f[0],z0:z,z1:f[1],dur:0.35+0.3*Math.abs(d)});z=f[1];});
 s.push({t0:T.ACHOO+0.1,z0:z,z1:CZF,dur:0.7});return s;}
var CSEG={};Object.keys(LX).forEach(function(n){CSEG[n]=capSegs(n);});
function capZ(n,t){var z=CZ0,sp=0;CSEG[n].forEach(function(s){if(t>=s.t0){var u=clamp((t-s.t0)/s.dur,0,1),e=1-(1-u)*(1-u);z=lerp(s.z0,s.z1,e);if(u<1)sp=(1-u);}});return [z,sp];}
// ----- poses ajoelhado -----
var KY=-0.32;
function kneelS(p,mode,t){var A={lL:0.05,lR:0.05,aLx:-0.5,aRx:-0.5,aLz:0.15,aRz:-0.15,eL:-0.6,eR:-0.6},face='happy',roll=0,pitch=0.15,y=KY;
 if(mode==='cheer'){A.aLx=A.aRx=-2.8;A.aLz=-0.3;A.aRz=0.3;A.eL=A.eR=-0.1;y+=Math.abs(Math.sin(t*9))*0.06;pitch=0;}
 if(mode==='laugh'){face='tongue';roll=0.06*Math.sin(t*13);A.aLx=A.aRx=-1.0;A.eL=A.eR=-1.1;}
 if(mode==='wow'){face='wow';A.aLx=A.aRx=-1.6;A.aLz=0.5;A.aRz=-0.5;pitch=0;}
 if(mode==='clap'){var cc=Math.abs(Math.sin(t*9));A.aLx=A.aRx=-1.3;A.aLz=lerp(-0.2,0.32,cc);A.aRz=-A.aLz;}
 return {p:p,yaw:0,pose:'none',y:y,pitch:pitch,roll:roll,A:A,face:face};}
function kn(t0,t1,p,mode){return cust(t0,t1,function(t){return kneelS(p,mode||'idle',t);});}
function flick(tf,p){return cust(tf-0.7,tf+0.7,function(t){var s=kneelS(p,'idle',t);s.face='focus';
 if(t<tf){var u=ez(lin(t,tf-0.7,tf-0.2));s.pitch=lerp(0.15,0.38,u);s.A.aRx=lerp(-0.5,-0.55,u);s.A.aRz=lerp(-0.15,0.05,u);s.A.eR=lerp(-0.6,-0.2,u);s.y=KY-0.05*u;}
 else{var w=ez(lin(t,tf,tf+0.12)),v=ez(lin(t,tf+0.2,tf+0.7));s.pitch=lerp(0.38,0.1,v);s.A.aRx=lerp(lerp(-0.55,-0.85,w),-2.6,v);s.A.eR=lerp(-0.2,-0.1,v);s.A.aRz=lerp(0.05,0.3,v);s.face=v>0.3?'happy':'focus';s.y=KY-0.05*(1-v);}
 return s;});}
function getUp(t0,t1,p,down){return cust(t0,t1,function(t,u){var k=down?ez(u):1-ez(u);return {p:p,yaw:0,pose:'none',y:KY*k,pitch:0.15*k,A:{lL:0.05,lR:0.05,aLx:-0.5*k,aRx:-0.5*k},face:'happy'};});}
// ----- crianças -----
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,1.6],bia:[-0.65,1.6],teo:[0.65,1.6],duda:[1.95,1.6]};
function kz(n,r){return (r===0?CZ0:FL_[n][r-1][1])-0.75;}
var RE={leo:[[7.0,8.4,'cheer'],[9.6,11.0,'laugh'],[19.6,20.8,'wow'],[25.2,26.4,'wow'],[29.4,31.2,'wow'],[31.8,33.6,'wow'],[33.8,T.UP,'laugh']],
 bia:[[3.0,4.5,'idle'],[4.5,5.8,'cheer'],[9.6,11.0,'laugh'],[19.6,20.8,'clap'],[29.5,31.2,'wow'],[31.8,33.6,'cheer'],[33.8,T.UP,'laugh']],
 teo:[[3.0,4.4,'cheer'],[9.9,11.2,'laugh'],[19.8,21.2,'cheer'],[29.4,31.2,'wow'],[31.8,33.6,'wow'],[33.8,T.UP,'laugh']],
 duda:[[9.6,10.3,'laugh'],[12.0,13.3,'cheer'],[29.4,31.2,'wow'],[32.2,33.8,'cheer'],[33.8,T.UP,'laugh']]};
function build(n){var x=LX[n],p0=[x,kz(n,0)],st=[x*1.2,-5.8];
 var c=[hold(0,0.2,st,yawTo(st,p0),'stand'),mv(0.2,2.3,[st,p0],'walk',{face:'happy'}),turnTo(2.3,2.5,p0,yawTo(st,p0),0,'stand',{face:'happy'}),getUp(2.5,2.9,p0,true)];
 var ev=[];RE[n].forEach(function(r){ev.push({t0:r[0],t1:r[1],k:'re',m:r[2]});});
 FL_[n].forEach(function(f,i){ev.push({t0:f[0]-0.7,t1:f[0]+0.7,k:'fl',tf:f[0]});});
 [[T.M1,1],[T.M2,2]].forEach(function(m){var a=kz(n,m[1]-1),b=kz(n,m[1]);if(Math.abs(b-a)>0.05)ev.push({t0:m[0],t1:m[0]+1.6,k:'mv',a:a,b:b});});
 ev.sort(function(a,b){return a.t0-b.t0;});var t=2.9,p=p0;
 ev.forEach(function(e){if(e.t0<t-0.01){e.t0=t;}if(e.t0>t+0.01)c.push(kn(t,e.t0,p,'idle'));
  if(e.k==='re')c.push(kn(e.t0,e.t1,p,e.m));
  if(e.k==='fl')c.push(flick(e.tf,p));
  if(e.k==='mv'){var q=[x,e.b];c.push(getUp(e.t0,e.t0+0.3,p,false));c.push(mv(e.t0+0.3,e.t1-0.3,[p,q],'walk',{face:'happy'}));c.push(getUp(e.t1-0.3,e.t1,q,true));p=q;}
  t=e.t1;});
 c.push(getUp(T.UP,T.UP+0.5,p,false));c.push(hold(T.UP+0.5,T.ROW,p,0,'cheer',{face:'happy'}));
 c.push(mv(T.ROW,37.4,[p,FIN[n]],'walk',{face:'happy'}));c.push(turnTo(37.4,37.7,FIN[n],yawTo(p,FIN[n]),0,'stand',{face:'happy'}));c.push(hold(37.7,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 return c;}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=build(n);});
// ----- Pipoca -----
var DS=[2.75,-1.6],DSN=[0,3.45],DB=[0,4.45];
DG=[hold(0,0.3,[5.0,5.0],yawTo([5.0,5.0],DS),'stand'),mv(0.3,2.2,[[5.0,5.0],DS],'drun'),turnTo(2.2,2.5,DS,yawTo([5.0,5.0],DS),-PI*0.3,'sit'),
 hold(2.5,7.0,DS,-PI*0.3,'sit',{tailF:24}),hold(7.0,7.5,DS,-PI*0.3,'bark'),hold(7.5,19.6,DS,-PI*0.3,'sit',{tailF:24}),
 cust(19.6,21.0,function(t){return {p:DS,yaw:-PI*0.3,pose:'hind',wig:1,lift:S(t,19.6,19.9)*(1-S(t,20.7,21.0)),tailF:36,tailA:1.2};}),
 hold(21.0,T.DOG,DS,-PI*0.3,'sit',{tailF:24}),
 mv(T.DOG,T.SNIFF-0.3,[DS,[3.0,0],[3.0,4.3],[0,4.3],DSN],'drun'),turnTo(T.SNIFF-0.3,T.SNIFF,DSN,PI,PI,'stand'),
 cust(T.SNIFF,T.ACHOO,function(t,u){var w=S(t,31.2,T.ACHOO);return {p:DSN,yaw:PI,pose:'sniff',hx:lerp(0.35+0.08*Math.sin(t*18),-0.45,w),pitch:-0.1*w};}),
 cust(T.ACHOO,32.1,function(t,u){return {p:L2(DSN,DB,ez(u)),yaw:PI,pose:'stand',y:0.5*Math.sin(PI*u),hx:lerp(0.5,0,u),pitch:-0.2*Math.sin(PI*u)};}),
 hold(32.1,32.6,DB,PI,'stand'),turnTo(32.6,33.0,DB,PI,0,'stand'),hold(33.0,T.DANCE,DB,0,'party'),hold(T.DANCE,END+2,DB,0,'party')];
// ----- extras -----
EXTRA=function(t){Object.keys(CAPS).forEach(function(n){var c=capZ(n,t),g=CAPS[n];g.position.set(LX[n],Y0,c[0]);g.rotation.set(0,(c[0]-CZ0)*4,0);
  if(n==='teo'&&t>18.4&&t<19.8)g.rotation.z=0.12*Math.sin(t*30);else g.rotation.z=0;});
 FLAGS.forEach(function(f,i){f.rotation.y=0.25*Math.sin(t*3+i);});};
BURST=[[T.YAY,[0,3.2],1.4],[T.DANCE,[0,2.6],2.2],[T.DANCE+3,[0,2.6],2.2]];
BW=[['Corrida de tampinhas!',3.0,4.4,kp('teo',1.9,0),1],['Só vale peteleco!',4.5,5.8,kp('bia',1.9,0),1],['Voou!',7.0,8.2,kp('leo',1.9,0),1],
 ['Ué, nem andou!',9.8,11.0,kp('teo',1.9,0),1],['Essa foi boa!',12.0,13.3,kp('duda',1.9,0),1],['Turbo!',19.8,21.0,kp('teo',1.9,0),1],
 ['Faltou pouquinho!',25.2,26.4,kp('leo',1.9,0),1],['Ninguém chegou!',29.6,30.9,kp('bia',1.9,0),1],['Atchim!',31.5,32.6,dp(1.4,0),1],
 ['Chegaram juntas!',32.4,33.7,kp('duda',1.9,0),1],['Ganhou o espirro!',33.9,35.2,kp('leo',1.9,0),1],['Meu dedo é turbo!',50.0,54.0,kp('teo',2.9,0.3),1]];
var EXP=[[-2,-2.6],[2,-2.6],[-2,3.3],[2,3.3]];
function capPts(t){return Object.keys(LX).map(function(n){return [LX[n],capZ(n,t)[0]+0.3];});}
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.12,capPts(t),z||1.2);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,T.R1,CA(-25,-8,50,44,0,T.R1)],[T.R1,T.R2,CA(-8,10,44,42,T.R1,T.R2)],[T.R2,T.R3,CA(10,-10,42,44,T.R2,T.R3)],[T.R3,T.ACHOO,CA(-10,8,44,40,T.R3,T.ACHOO)],
 [T.ACHOO,T.UP,CA(8,0,40,40,T.ACHOO,T.UP)],
 [T.UP,T.DANCE,function(t){return mixCam(CA(0,0,40,40,0,1)(t),FLW(),ez(lin(t,T.UP,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.2,'bark'],[3.0,'ta'],[7.0,'bark'],[9.8,'laugh'],[13.6,'laugh'],[19.7,'bark'],[20.2,'bark'],[29.6,'aww'],[T.SNIFF,'sniff'],[T.ACHOO,'achoo'],[T.ACHOO+0.1,'slide4'],
 [32.4,'ta'],[T.YAY,'confetti'],[34.2,'laugh'],[T.DANCE,'confetti']];
Object.keys(CSEG).forEach(function(n){CSEG[n].forEach(function(s,i){if(i<3){EV.push([s.t0,'flick']);EV.push([s.t0,'slide',s.dur]);}});});
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
