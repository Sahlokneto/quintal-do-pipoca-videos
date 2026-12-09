var T={GO:7.0,BACK:14.6,HOP:15.8,TROT:16.3,FIN:20.5,YAY:28.6,STEP:29.5,DANCE:31.0,WAVE:55.5,END:60};
var END=T.END;
var LX={leo:-1.65,bia:-0.55,teo:0.55,duda:1.65},DX=2.75,ZS=-3.4,ZF=1.4,ZE=1.9;
var CANK=0.5; // altura da lata das crianças (mundo)
// ----- pista -----
(function(){for(var q=0;q<9;q++){var d=box(0.4,0.03,0.09,0xffffff);d.position.set(-2.4+q*0.7,0.03,-3.0);d.castShadow=false;scene.add(d);}
 for(var q2=0;q2<9;q2++){var d2=box(0.4,0.03,0.09,0xffffff);d2.position.set(-2.4+q2*0.7,0.03,ZF);d2.castShadow=false;scene.add(d2);}
 [-2.5,3.45].forEach(function(x,i){var p=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.09,1.5,10),mat(i?0xff6b6b:0x4a8cff));p.position.set(x,0.75,ZF);p.castShadow=true;scene.add(p);
  var b=new THREE.Mesh(new THREE.SphereGeometry(0.12,12,10),mat(0xffd166));b.position.set(x,1.55,ZF);scene.add(b);});})();
var RIB=[];[-2.5,3.45].forEach(function(x,i){var g=new THREE.Group();g.position.set(x,1.15,ZF);scene.add(g);var len=(3.45+2.5)/2;
 var r=box(len,0.06,0.02,0xff3b5c);r.position.x=(i?-1:1)*len/2;r.castShadow=false;g.add(r);RIB.push(g);});
// ----- latas -----
var canGeo=new THREE.CylinderGeometry(0.36,0.36,0.83,16),canMat=mat(0xc9ced6,{metalness:0.5,roughness:0.35}),bandMat=mat(0xff6b6b);
function makeCan(s,bc){var g=new THREE.Group();var c=new THREE.Mesh(canGeo,canMat);c.castShadow=true;g.add(c);var b=new THREE.Mesh(new THREE.CylinderGeometry(0.365,0.365,0.22,16),mat(bc||0xff6b6b));g.add(b);g.scale.setScalar(s);scene.add(g);return g;}
var KCOL={leo:0x4a8cff,bia:0xff6fae,teo:0xff9a2e,duda:0x3ccf6e};
var KC={};['leo','bia','teo','duda'].forEach(function(n){KC[n]=[makeCan(0.6,KCOL[n]),makeCan(0.6,KCOL[n])];});
var DCAN=[0,1,2,3].map(function(){return makeCan(0.33,0xffd166);});
// barbantes
var STR={};var smat=new THREE.LineBasicMaterial({color:0x8a5a2b});
['leo','bia','teo','duda'].forEach(function(n){STR[n]=[0,1].map(function(){var l=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,1,6),mat(0x8a5a2b));scene.add(l);return l;});});
// ----- corrida: posição z por chaves -----
var KZ={leo:[[T.GO,ZS],[11.0,-1.2],[12.6,-1.2],[25.2,ZF],[26.2,ZE]],bia:[[T.GO,ZS],[23.0,ZF],[23.7,ZE]],teo:[[T.GO,ZS],[24.4,ZF],[25.1,ZE]],duda:[[T.GO,ZS],[23.7,ZF],[24.4,ZE]]};
function zAt(n,t){var K=KZ[n];if(t<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++){if(t<=K[i][0]){var u=(t-K[i-1][0])/(K[i][0]-K[i-1][0]);if(i===K.length-1)u=ez(u);return lerp(K[i-1][1],K[i][1],u);}}return K[K.length-1][1];}
var WOWW=[[20.4,21.6]],LAUGHW=[[25.8,27.0]];
function inW(t,L){return (L||[]).some(function(w){return t>=w[0]&&t<w[1];});}
function canState(n,t,p,moving){var ph=(p[1]+(n==='bia'||n==='teo'?0.3:0))*5.2,sw=moving?Math.sin(ph):0;
 var A={lL:0.38*sw,lR:-0.38*sw,aLx:-1.0-0.35*Math.max(0,sw),aRx:-1.0-0.35*Math.max(0,-sw),aLz:0.15,aRz:-0.15,eL:-1.0,eR:-1.0};
 return {p:p,yaw:0,pose:'none',y:CANK+(moving?0.06*Math.abs(sw):0),A:A,face:'focus'};}
var STY={leo:0,bia:3,teo:2,duda:1};
function build(n){var x=LX[n],s0=[x*1.2,-6.2];
 return [cust(0,3.0,function(t){var z=lerp(-6.2,ZS,ez(lin(t,0.2,2.9)));var s=canState(n,t,[lerp(s0[0],x,lin(t,0.2,2.9)),z],t>0.2&&t<2.9);s.face='happy';return s;}),
  cust(3.0,T.STEP,function(t){var z=zAt(n,t),moving=t>T.GO&&z<ZE-0.01&&!(n==='leo'&&t>11.0&&t<12.6);var s=canState(n,t,[x,z],moving);
   if(t<T.GO){s.face='happy';if(t>5.8){s.face='focus';s.pitch=0.08;}}
   if(n==='leo'&&t>11.0&&t<12.6){var w=lin(t,11.0,12.6);s.roll=0.22*Math.sin(t*13)*(1-w*0.6);s.A.aLx=-2.3+0.6*Math.sin(t*13);s.A.aRx=-2.3-0.6*Math.sin(t*13);s.A.aLz=-0.6;s.A.aRz=0.6;s.face='wow';}
   if(inW(t,WOWW))s.face='wow';
   if(z>=ZE-0.01||t>T.YAY-0.1){s.face='happy';if(inW(t,LAUGHW))s.face='tongue';}
   if(t>=T.YAY){s.A.aLx=s.A.aRx=-2.8;s.A.aLz=-0.3;s.A.aRz=0.3;s.y=CANK+0.04*Math.abs(Math.sin(t*9));}
   return s;}),
  cust(T.STEP,T.DANCE,function(t){var u=lin(t,T.STEP,T.STEP+0.6);return {p:[x,ZE+0.45*ez(u)],yaw:0,pose:u<1?'none':'cheer',y:lerp(CANK,0,u)+0.35*Math.sin(PI*u),A:u<1?{aLx:-2.6,aRx:-2.6,aLz:-0.3,aRz:0.3,lL:-0.3,lR:-0.3}:null,face:'happy'};}),
  cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:[x,ZE+0.45],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
  cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:[x,ZE+0.45],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=build(n);});
// ----- Pipoca -----
var DSC=dog.root.scale.y,DCH=0.83*0.33;var _dp=new THREE.Vector3(),_dq=new THREE.Quaternion(),_ds=new THREE.Vector3();function rotOf(o){o.matrixWorld.decompose(_dp,_dq,_ds);return _dq;}
var D0=[2.9,-2.9],D1=[2.9,-0.5],DSP=[DX,-4.2],DB=[DX,-4.85],DFIN=[DX,2.3],DF=[0.0,2.75];
DG=[hold(0,0.3,[5.0,-4.5],yawTo([5.0,-4.5],D0),'stand'),mv(0.3,2.6,[[5.0,-4.5],D0],'drun'),turnTo(2.6,2.9,D0,yawTo([5.0,-4.5],D0),-PI/2,'sit'),
 hold(2.9,T.GO-0.3,D0,-PI/2,'sit',{tailF:24}),hold(T.GO-0.3,T.GO+0.4,D0,-PI/2,'bark'),
 mv(T.GO+0.4,10.0,[D0,[3.2,-1.8],D1],'drun',{tailF:40}),turnTo(10.0,10.3,D1,0,-PI/2,'sit'),hold(10.3,11.1,D1,-PI/2,'sit',{tailF:24}),hold(11.1,11.7,D1,-PI/2,'bark'),
 hold(11.7,T.BACK,D1,-PI/2,'sit',{tailF:24}),
 mv(T.BACK,15.55,[D1,[3.55,-2.5],[3.35,-4.6],DB],'drun',{tailF:40}),turnTo(15.55,T.HOP,DB,yawTo([3.35,-4.6],DB),0,'stand'),
 cust(T.HOP,T.TROT,function(t,u){return {p:[DX,lerp(DB[1],DSP[1],u)],yaw:0,pose:'stand',y:DCH*ez(u)+0.35*Math.sin(PI*u),legs:[-0.5*Math.sin(PI*u),-0.5*Math.sin(PI*u),0.5*Math.sin(PI*u),0.5*Math.sin(PI*u)]};}),
 cust(T.TROT,21.3,function(t){var z=lerp(DSP[1],DFIN[1],lin(t,T.TROT,21.3)),q=t*13;return {p:[DX,z],yaw:0,pose:'stand',y:DCH+0.05*Math.abs(Math.sin(q)),legs:[Math.sin(q)*0.45,-Math.sin(q)*0.45,-Math.sin(q)*0.45,Math.sin(q)*0.45],tailF:40,tailA:1.1};}),
 hold(21.3,22.0,DFIN,0,'bark',{y:DCH}),hold(22.0,T.YAY,DFIN,0,'sit',{y:DCH,tailF:34}),
 cust(T.YAY,T.DANCE,function(t){if(t<29.0)return {p:DFIN,yaw:0,pose:'party',y:DCH};var u=lin(t,29.0,30.4),p=L2(DFIN,DF,ez(u)),q=t*13;
  return u<1?{p:p,yaw:yawTo(DFIN,DF),pose:'stand',y:DCH+0.05*Math.abs(Math.sin(q)),legs:[Math.sin(q)*0.45,-Math.sin(q)*0.45,-Math.sin(q)*0.45,Math.sin(q)*0.45]}:{p:DF,yaw:0,pose:'party',y:DCH};}),
 hold(T.DANCE,END+2,DF,0,'party',{y:DCH})];
// ----- latas e barbantes -----
var FROZ={};
EXTRA=function(t){
 ['leo','bia','teo','duda'].forEach(function(n){var K=KIDS[n];[K.legL,K.legR].forEach(function(leg,i){var m=KC[n][i],key=n+i;
   if(t>=T.STEP){if(!FROZ[key]){applyKid(K,stateOf(n,T.STEP),T.STEP);K.root.updateMatrixWorld(true);leg.updateMatrixWorld(true);var p=leg.localToWorld(V(0,-1.615,0.12));FROZ[key]=[p.x,p.z];applyKid(K,stateOf(n,t),t);K.root.updateMatrixWorld(true);}
    m.position.set(FROZ[key][0],CANK/2,FROZ[key][1]);m.rotation.set(0,0,0);}
   else{leg.updateMatrixWorld(true);m.position.copy(leg.localToWorld(V(0,-1.615,0.12)));m.quaternion.copy(rotOf(leg));}
   var l=STR[n][i],hand=(i?K.aR:K.aL).e.children[1],hp=new THREE.Vector3();hand.getWorldPosition(hp);
   var top=m.position.clone();top.y+=CANK*0.3;top.z+=0.2;
   if(t>=T.STEP){var u=clamp((t-T.STEP)/0.4,0,1);hp.lerp(V(top.x+0.25*(i?1:-1),0.02,top.z+0.3),u);if(u>=1)top.y=CANK;}
   hp.y-=0.05;var dv=hp.clone().sub(top),ln=dv.length();l.position.copy(top).addScaledVector(dv,0.5);l.scale.set(1,Math.max(ln,0.01),1);l.quaternion.setFromUnitVectors(V(0,1,0),dv.normalize());});});
 DCAN.forEach(function(m,i){if(t<T.HOP+0.2){var ox=(i%2?0.14:-0.14)*DSC,oz=(i<2?0.3:-0.3)*DSC;m.position.set(DSP[0]+ox,DCH/2,DSP[1]+oz);m.rotation.set(0,0,0);return;}
  var leg=dog.legs[i];leg.updateMatrixWorld(true);m.position.copy(leg.localToWorld(V(0,-0.32-DCH/2/DSC,0)));m.quaternion.copy(rotOf(leg));});
 RIB.forEach(function(g,i){if(t<T.FIN){g.rotation.set(0,0,0);return;}var u=lin(t,T.FIN,T.FIN+0.8);g.rotation.z=(i?-1:1)*(-1.35*ez(u)+0.25*Math.sin(u*PI*3)*(1-u));});};
BURST=[[T.YAY,[0.5,1.8],1.8],[T.DANCE,[0,1.6],2.2],[T.DANCE+3,[0,1.6],2.2]];
BW=[['Corrida de pé de lata!',3.0,4.3,kp('bia',2.5,0),1],['Segura firme o barbante!',4.4,5.7,kp('teo',2.5,0),1],['Preparar... já!',5.8,7.0,kp('duda',2.5,0),1],
 ['Opa, opa!',11.2,12.4,kp('leo',2.5,0),1],['Devagar e sempre!',13.0,14.3,kp('teo',2.5,0),1],['O Pipoca também?!',17.0,18.3,kp('duda',2.5,0),1],
 ['Quatro latas!',19.0,20.2,kp('teo',2.5,0),1],['Quatro latas não vale!',25.6,27.0,kp('bia',2.5,0),1],['Vale sim! Ele é o campeão!',27.1,28.5,kp('leo',2.5,0),1],
 ['Você já andou de pé de lata?',50.5,54.8,kp('duda',2.9,-0.4),1]];
function EXP(t){var e=[];if(t>15&&t<T.YAY)e.push([-2.5,ZF],[3.45,ZF]);if(t>14&&t<16.5)e.push([DX,-4.2]);return e;}
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXP(t),z||1.3);};}
var FL=function(){return frameLow(ALL,0,20,44,0.12);};
SH=[[0,7,CA(-22,-6,44,40,0,7)],[7,14.5,CA(-6,10,40,38,7,14.5)],[14.5,21.5,CA(10,18,38,36,14.5,21.5)],[21.5,T.YAY,CA(18,4,36,38,21.5,T.YAY)],
 [T.YAY,T.DANCE,function(t){return mixCam(CA(4,4,38,38,0,1)(t),FL(),ez(lin(t,T.YAY+0.3,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[3.0,'ta'],[T.GO-0.3,'bark'],[T.GO,'whistle'],[11.0,'oops'],[11.1,'bark'],[T.BACK,'run'],[T.HOP,'boing'],[T.FIN,'snap'],[T.FIN,'ding'],[21.3,'bark'],
 [23.0,'ding'],[23.7,'ding'],[24.4,'ding'],[25.2,'ding'],[25.8,'laugh'],[26.2,'laugh'],[T.YAY,'confetti'],[T.STEP,'hop'],[T.DANCE,'confetti']];
// passos (clec) das crianças e do Pipoca
for(var tt=T.GO+0.2;tt<25.2;tt+=0.42)EV.push([tt,'clank']);
for(var td=T.TROT;td<21.3;td+=0.24)EV.push([td,'tink']);
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
