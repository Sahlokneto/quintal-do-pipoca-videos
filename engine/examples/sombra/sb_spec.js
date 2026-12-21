// ===== Pisa na Sombra — vídeo 111 (rock infantil, canção de gestos) — sombras de verdade: o sol fica atrás da turma =====
makeBubs([]);radio.visible=false;
var END=58.6,T={WAVE:53.4,END:END},NM=['leo','bia','teo','duda'],BT=60/128.35,GY=0.155;
var HEMI=scene.children.filter(function(o){return o.isHemisphereLight;})[0];
// piso claro e liso para a sombra aparecer bem
(function(){var m=box(9.4,0.1,9.4,0xf0c98c,{roughness:0.95});m.position.set(0,0.105,0);m.castShadow=false;scene.add(m);
 for(var i=0;i<4;i++){var a=box(9.4,0.13,0.18,0xff9f6b);a.position.set(0,0.1,i<2?(i?4.7:-4.7):0);if(i>=2){a.rotation.y=PI/2;a.position.set(i===2?-4.7:4.7,0.1,0);}a.castShadow=false;scene.add(a);}})();
// luz de frente fraquinha, sem sombra
var FRONT=new THREE.DirectionalLight(0xffffff,0.3);FRONT.position.set(3,8,14);scene.add(FRONT);
sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;sun.shadow.camera.updateProjectionMatrix();sun.shadow.radius=2;
// sol: elevação e azimute; céu: nublado / pôr do sol
var EL=[[0,16],[3.6,46],[43.4,46],[46.0,38],[60,38]],AZ=[[0,-20],[3.6,-9],[43.4,-9],[46,0],[60,0]];
function cloudK(t){return S(t,30.5,31.6)*(1-S(t,34.5,35.6));}
function duskK(t){return S(t,43.4,46.2);}
var _k1=new THREE.Color(),_k2=new THREE.Color();
function sky(t){var e=kf(EL,t)*PI/180,a=kf(AZ,t)*PI/180,c=cloudK(t),k=duskK(t),m=1-S(t,0,3.2);sun.position.set(Math.sin(a)*Math.cos(e)*26*1,Math.sin(e)*26,-Math.cos(a)*Math.cos(e)*26);sun.target.position.set(0,0,0);
 sun.intensity=lerp(1.35,0.0,c);HEMI.intensity=lerp(lerp(0.4,0.72,c),0.38,k);FRONT.intensity=0.22;
 sun.color.setHex(0xffffff).lerp(_k2.setHex(0xffb070),Math.max(k*0.8,m*0.6));_k1.copy(col(0xbfe6ff)).lerp(_k2.setHex(0x9db4c8),c).lerp(_k2.setHex(0xffcf96),Math.max(k,m*0.7));scene.background.copy(_k1);scene.fog.color.copy(_k1);}
var SDX=Math.sin(9*PI/180)/Math.tan(46*PI/180),SDZ=Math.cos(9*PI/180)/Math.tan(46*PI/180); // sombra por unidade de altura
// solzinho no céu e a nuvem
var SOL=new THREE.Group();scene.add(SOL);(function(){var m=new THREE.Mesh(new THREE.CircleGeometry(1.5,36),new THREE.MeshBasicMaterial({color:col(0xffd23f),fog:false}));SOL.add(m);for(var i=0;i<12;i++){var r=new THREE.Mesh(new THREE.PlaneGeometry(0.32,0.9),new THREE.MeshBasicMaterial({color:col(0xffb52e),fog:false,side:THREE.DoubleSide}));var a=i*PI/6;r.position.set(Math.cos(a)*2.2,Math.sin(a)*2.2,0);r.rotation.z=a-PI/2;SOL.add(r);}
 [-0.45,0.45].forEach(function(x){var e=new THREE.Mesh(new THREE.CircleGeometry(0.16,16),new THREE.MeshBasicMaterial({color:0x5a3410,fog:false}));e.position.set(x,0.25,0.02);SOL.add(e);});var s=new THREE.Mesh(new THREE.TorusGeometry(0.55,0.08,8,24,PI),new THREE.MeshBasicMaterial({color:0x5a3410,fog:false}));s.rotation.z=PI;s.position.set(0,-0.1,0.02);SOL.add(s);})();
var NUV=new THREE.Group();scene.add(NUV);[[0,0,4.6,1.3],[-1.4,0.8,2.2,1.1],[0.6,1.1,2.8,1.4],[1.9,0.4,1.8,0.9]].forEach(function(b){var m=box(b[2],b[3],1.6,0xf2f5fa,{emissive:col(0x8a93a5),emissiveIntensity:0.5,fog:false});m.castShadow=false;m.receiveShadow=false;m.position.set(b[0],b[1],0);NUV.add(m);});
function heaven(t){var b=1+0.04*Math.sin(t*4);SOL.position.set(kf([[0,-2.6],[60,-2.6]],t),kf([[0,3.5],[3.4,6.2],[43.4,6.2],[46.5,4.6]],t),-14);SOL.scale.setScalar(0.8*b);SOL.rotation.z=0;SOL.children.forEach(function(c,i){if(i>0&&i<13){var a=(i-1)*PI/6+t*0.4;c.position.set(Math.cos(a)*2.2,Math.sin(a)*2.2,0);c.rotation.z=a-PI/2;}});
 NUV.position.set(kf([[29.6,11],[31.5,-2.4],[34.3,-2.2],[36.4,-13]],t),5.7,-12.5);NUV.visible=t>29.6&&t<36.4;}
// ----- posições: dupla da frente e dupla de trás, com chão livre para a sombra -----
var P0={leo:[-1.8,-0.35],bia:[-0.85,-2.95],teo:[0.8,-2.95],duda:[1.6,-0.35]},DS=[-0.15,1.6];
var FIN={leo:[-2.2,2.3],bia:[-2.0,-1.75],duda:[2.2,2.3],teo:[2.0,-1.75]};
// ----- sombra gigante do Pipoca: um cachorro invisível que só faz sombra -----
var BIG=makeDog();BIG.root.traverse(function(o){if(o.isMesh){o.material=o.material.clone();o.material.colorWrite=false;o.material.depthWrite=false;o.receiveShadow=false;o.renderOrder=-5;}});
function bigK(t){return 1+1.45*S(t,44.6,47.4)+0.12*Math.sin(t*6)*S(t,47.4,47.8);}
function big(t){var k=bigK(t);BIG.root.visible=t>44.5;if(!BIG.root.visible)return;BIG.root.rotation.order='YXZ';BIG.root.position.copy(dog.root.position);BIG.root.position.y=GY+(dog.root.position.y-GY)*k*0.8;BIG.root.rotation.copy(dog.root.rotation);BIG.root.scale.setScalar(k);BIG.legs.forEach(function(l,i){l.rotation.copy(dog.legs[i].rotation);});BIG.tail.rotation.copy(dog.tail.rotation);BIG.head.rotation.copy(dog.head.rotation);}
// ----- estrelinhas de pisão -----
var STP=[],STT=[];for(var i=0;i<10;i++){var g=new THREE.Group();for(var j=0;j<6;j++){var b=box(0.1,0.1,0.34,j%2?0xffd23f:0xff6b8a);b.castShadow=false;var a=j*PI/3;b.position.set(Math.sin(a)*0.4,0,Math.cos(a)*0.4);b.rotation.y=a;g.add(b);}g.visible=false;scene.add(g);STP.push(g);}
function stars(t){STP.forEach(function(g){g.visible=false;});var k=0;STT.forEach(function(s){var w=t-s[0];if(w>=0&&w<0.4&&k<STP.length){var g=STP[k++];g.visible=true;g.position.set(s[1],GY+0.12,s[2]);g.scale.setScalar(0.6+1.5*w);g.children.forEach(function(c){c.scale.setScalar(1-w/0.42);});}});}
// ----- poses -----
var BO=0.154-0.0;function bt(t){return (t-0.154)/BT;}
var LOOKD=function(i){return function(t){return {face:'wow',pitch:0.12,yaw:0.2*Math.sin(t*2+i),A:{aRx:-0.95,aRz:0.1,eR:-0.15,aLx:-0.6,aLz:-0.5,eL:-1.4,hx:0.28}};};};
var SHAKE=function(i){return function(t){var k=Math.sin(t*15);var s=Math.floor((t+i*0.2)*1.3)%2;return {face:'focus',pitch:0.1,roll:0.07*(s?1:-1),A:{lL:s?-0.75+0.3*k:0,lR:s?0:-0.75+0.3*k,aLx:-0.5,aRx:-0.5,aLz:-0.85,aRz:0.85,eL:-0.3,eR:-0.3,hx:0.25}};};};
var UP=function(i){return function(t){var k=ez(lin(t,7.3+i*0.05,7.75+i*0.05)),w=0.14*Math.sin(t*7+i);return {face:'happy',y:0.05*Math.abs(Math.sin(PI*bt(t))),A:{aLx:0,aRx:0,aLz:lerp(-0.1,-2.75,k)+w,aRz:lerp(0.1,2.75,k)+w,eL:-0.05,eR:-0.05,hx:0.2}};};};
var SMALL=function(t){var k=ez(lin(t,8.9,9.5))*(1-ez(lin(t,10.6,10.95)));return {face:k>0.6?'hide':'happy',y:-0.7*k,pitch:0.28*k,A:{lL:-1.45*k,lR:-1.45*k,aLx:-1.25*k,aRx:-1.25*k,aLz:0.35*k,aRz:-0.35*k,eL:-0.9*k,eR:-0.9*k,hx:0.45*k}};};
var BIRD=function(i){return function(t){var f=Math.sin(bt(t)*PI+i*0.3);return {face:'happy',yaw:0,roll:0.1*Math.sin(bt(t)*PI/2+i*0.2),y:0.13*Math.abs(f),A:{aLx:0,aRx:0,aLz:-1.55-0.5*f,aRz:1.55+0.5*f,eL:-0.05,eR:-0.05}};};};
var BUNNY=function(i){return function(t){var h=Math.abs(Math.sin(bt(t)*PI/2*2/2+i*0.0));return {face:(Math.floor(t*2+i)%3)?'tongue':'happy',y:0.32*h,A:{aLx:-2.95,aRx:-2.95,aLz:0.28,aRz:-0.28,eL:-0.05+0.25*Math.sin(t*12)*0.4,eR:-0.05-0.25*Math.sin(t*12)*0.4,lL:-0.35*h,lR:-0.35*h}};};};
var POINTD=function(n){return function(t){return {face:t<28.05?'happy':'wow',y:0.03*Math.abs(Math.sin(t*6)),A:{aLx:-1.05,aRx:-1.05,aLz:0.25,aRz:-0.25,eL:-1.0,eR:-1.0,hx:0.25}};};};
var LAU=function(t){return {face:'tongue',y:0.06*Math.abs(Math.sin(t*12)),roll:0.05*Math.sin(t*12),pitch:0.1,A:{aLx:-0.95,aRx:-0.95,aLz:0.2,aRz:-0.2,eL:-1.2,eR:-1.2}};};
var SEEK=function(i){return function(t){return {yaw:0.95*Math.sin((t-31)*2.3+i*1.1),face:'search',A:{aRx:-1.95,aRz:-0.35,eR:-1.75,aLx:-0.7,aLz:0.2,eL:-1.0,hx:0.35}};};};
var SHRUG=function(t){var k=S(t,32.75,33.0);return {face:'hide',roll:0.06*Math.sin(t*4),A:{aLx:-0.55,aRx:-0.55,aLz:-0.75*k,aRz:0.75*k,eL:-1.3*k,eR:-1.3*k}};};
var WIN=function(t){return {face:'happy',y:0.17*Math.abs(Math.sin(t*7)),A:{aLx:-2.8,aRx:-2.8,aLz:-0.3,aRz:0.3,eL:-0.1,eR:-0.1}};};
var WOWP={face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}};
// pisões: pulo que cai em cima da batida; troca de lugar em cada pulo
function hops(o,n,L,yaw){L.forEach(function(h){var t0=h[0]-BT*0.86,t1=h[0]+0.02,p0=o.p,p1=h[1],ya=o.y;o.wait(t0);t0=o.t;
  o.c.push(cust(t0,t1,function(t,u){var k=4*u*(1-u);return {p:L2(p0,p1,ez(u)),yaw:h[2]==null?0:h[2],pose:'none',face:'happy',y:0.62*k,A:{lL:-0.85*k,lR:-0.55*k,aLx:-1.5*k-0.3,aRx:-1.5*k-0.3,aLz:-0.6*k,aRz:0.6*k,eL:-0.4,eR:-0.4,hx:0.3}};}));o.t=t1;o.p=p1;o.y=h[2]||0;STT.push([h[0],p1[0],p1[1]+0.2]);});}
// corrida em volta: oval; ang(t)
var OC=[-0.05,-1.35],RXO=1.6,RZO=1.65;
function ovP(a,k){return [OC[0]+RXO*(k||1)*Math.sin(a),OC[1]+RZO*(k||1)*Math.cos(a)];}
function runOv(o,t0,t1,a0,a1,ex){o.go(t0,t0+0.45,[ovP(a0)],a1>a0?a0+PI/2:a0-PI/2,'run',ex);o.c.push(cust(t0+0.45,t1,function(t,u){var a=lerp(a0,a1,u);return ext({p:ovP(a),yaw:a+(a1>a0?PI/2:-PI/2),pose:'run',face:'happy'},ex,t);}));o.t=t1;o.p=ovP(a1);o.y=a1+(a1>a0?PI/2:-PI/2);}
var A0={leo:-2.3,bia:-3.7,teo:-5.2+0.0,duda:-6.75},FACE={leo:'focus',bia:'tongue',teo:'happy',duda:'wow'};
var CH=ARM=function(t){return {face:'focus',A:{aLx:-1.6,aRx:-1.6,aLz:0.1,aRz:-0.1,eL:-0.2,eR:-0.2}};};
// 1º refrão: cada um pisa na sombra do vizinho
var J1=[11.1,11.56,12.02],J2=[14.84,15.3,15.74],J3=[37.34,37.8,38.24],J4=[49.44,49.9,50.36],J5=[53.2,53.65,54.1];
NM.forEach(function(n,i){var p=P0[n],o=trk([p[0]*1.0,p[1]],0);TL[n]=o.c;
 o.act(0,1.6,'none',function(t){var k=1-ez(lin(t,0.6,1.5));return {face:k>0.5?'hide':'happy',roll:0.05*Math.sin(t*2+i),A:{aLx:-2.7*Math.sin(PI*lin(t,0.2,1.6)),aRx:-2.7*Math.sin(PI*lin(t,0.2,1.6)),aLz:-0.35,aRz:0.35,eL:-0.4,eR:-0.4}};});
 o.act(1.6,3.55,'dance',{st:STY[n]});o.act(3.6,5.1,'none',LOOKD(i));o.act(5.1,7.0,'none',SHAKE(i));o.act(7.0,8.88,'none',UP(i));o.act(8.88,10.55,'none',SMALL);
 var D=[[0.42,0.62],[0,0],[0.42,0.62]];
 hops(o,n,J1.map(function(t,j){return [t,[p[0]+(j%2?0:1)*0.32,p[1]+(j%2?0:1)*0.7],j%2?-0.3:0.3];}));
 runOv(o,12.75,14.35,A0[n],A0[n]+3.9,n==='leo'?ARM:{face:FACE[n]});
 o.go(14.36,14.55,[ovP(A0[n]+3.9+0.2)],0,'run');var q=o.p;
 hops(o,n,J2.map(function(t,j){return [t,[q[0]*(j%2?1:0.9),q[1]+(j%2?0.35:0)],j%2?0.35:-0.35];}));
 runOv(o,16.35,18.95,A0[n]+4.1,{leo:-1.05,bia:-2.68,teo:-3.63,duda:-5.26}[n],n==='duda'?ARM:{face:FACE[n==='duda'?'leo':n]});
 o.go(18.96,19.7,[p],0,'run');
 if(n==='leo'){hops(o,n,[[20.55,[-0.2,-1.0],0.2]]);o.act(20.6,21.5,'none',WIN);o.go(21.5,22.2,[p],0,'walk');}
 else if(n==='bia'){o.act(20.0,20.5,'none',WOWP);o.act(20.55,22.1,'none',LAU);}
 else o.act(20.0,22.1,'dance',{st:STY[n]});
 o.act(22.25,24.1,'none',BIRD(i));o.act(24.12,26.0,'none',BUNNY(i));
 o.act(26.05,29.1,'none',POINTD(n),yawTo(p,[0.3,1.4])*0.8);o.act(29.15,30.45,'none',LAU,yawTo(p,[0.3,1.4])*0.5);
 o.act(30.6,31.0,'none',function(t){return {face:'wow',A:{aLx:-0.4,aRx:-0.4,hx:-0.4}};},0);o.act(31.0,32.75,'none',SEEK(i));o.act(32.8,34.2,'none',SHRUG);
 o.act(34.25,35.55,'none',function(t){return {face:'wow',A:{aRx:-2.3,aRz:-0.1,eR:-0.1,aLx:-0.4,hx:-0.35}};});o.act(35.6,36.7,'none',WIN);
 hops(o,n,J3.map(function(t,j){return [t,[p[0]+(j%2?0:1)*0.32,p[1]+(j%2?0:1)*0.7],j%2?-0.3:0.3];}));
 runOv(o,39.0,42.0,A0[n],{leo:5.75,bia:4.51,teo:1.77,duda:0.53}[n],n==='leo'?ARM:{face:FACE[n]});
 var f=FIN[n];o.go(42.05,43.3,f[1]>0?[[f[0],0.6],f]:[f],0,'run');
 o.act(43.35,45.95,'none',function(t){return {face:t<44.8?'happy':'wow',yaw:(f[1]>0?1.9:0.6)*(f[0]<0?1:-1),A:{aLx:-0.6,aRx:-0.6,aLz:-0.2,aRz:0.2,eL:-1.1,eR:-1.1,hx:0.2*S(t,44.6,45.4)}};});
 o.act(45.95,48.2,'none',function(t){return ext({yaw:(f[1]>0?1.9:0.6)*(f[0]<0?1:-1),y:0.12*Math.abs(Math.sin(t*9))*(t<46.8?0:1)},ext({A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75,hx:0.3}},{face:'wow'}),t);});
 o.act(48.2,48.95,'none',WIN,0);
 hops(o,n,J4.map(function(t,j){return [t,[f[0]*(j%2?1:(f[1]>0?0.62:0.8)),f[1]+(j%2?0:(f[1]>0?-0.85:0.35))],j%2?0:0.3*(f[0]<0?1:-1)];}));
 o.go(50.9,51.3,[f],0,'walk');o.act(51.35,52.7,'dance',{st:(STY[n]+1)%4});o.act(52.7,T.WAVE,'none',WIN);waveEnd(o,n,i,T.WAVE,END,f);});
// ----- Pipoca -----
var d=trk(DS,0,{idle:'sit',walk:'dwalk'});
d.act(0,1.5,'sit',{hx:0.35});d.act(1.6,3.5,'party');d.act(3.6,6.9,'sniff',{},0.35);d.act(7.0,8.8,'hind',{lift:0.9,wig:0.5},0);
d.c.push(cust(8.9,10.9,function(t){var k=ez(lin(t,9.0,9.5))*(1-ez(lin(t,10.6,10.9)));return {p:DS,yaw:0,pose:'none',y:-0.2*k,legs:[-1.4*k,-1.4*k,1.4*k,1.4*k],hx:0.3*k};}));d.t=10.9;
d.act(11.0,12.6,'party');d.act(12.75,14.6,'bark',{},PI);d.act(14.7,16.2,'party',{},0);d.act(16.4,18.8,'sit',function(t){return {yaw:0.8*Math.sin(t*4)};});d.act(19.0,20.4,'sit');d.act(20.55,22.0,'party');
d.act(22.25,24.1,'stand',function(t){var f=Math.sin(bt(t)*PI);return {y:0.35+0.15*f,legs:[-1.1,-1.1,1.1,1.1],roll:0.12*f};});d.act(24.12,26.0,'party');
// vê a própria sombra, late, pula nela e cai de bumbum
d.act(26.05,27.3,'stand',function(t){return {hx:0.35+0.1*Math.sin(t*8),hz:0.3*Math.sin(t*3.4),tailA:0.2};},0.27);
d.c.push(cust(27.3,28.05,function(t){var k=0;[27.42,27.68,27.94].forEach(function(q){k=Math.max(k,bump(t,q-0.08,q+0.14));});return {p:DS,yaw:0.27,pose:'stand',hx:0.3-0.65*k,y:0.12*k,pitch:-0.12*k,tailF:40};}));
var DL=[0.32,2.7];
d.c.push(cust(28.05,29.0,function(t,u){var j=lin(u,0.28,1),c=1-lin(u,0.2,0.3);return {p:L2(DS,DL,j),yaw:0.27,pose:'none',y:1.25*4*j*(1-j)-0.08*c*lin(u,0,0.2),pitch:lerp(-0.6,0.5,j)*(j>0?1:0),legs:j>0?[-1.1,-1.1,1.1,1.1]:[0,0,0,0],tailF:44};}));
d.c.push(cust(29.0,30.3,function(t){var w=t-29.0;return {p:L2(DL,[0.42,3.0],ez(lin(w,0,0.5))),yaw:0.27,pose:'none',pitch:-0.62,y:0.02+0.18*Math.abs(Math.sin(w*9))*Math.exp(-w*4),legs:[-0.9+0.3*Math.sin(t*12),-0.9-0.3*Math.sin(t*12),-0.95,-0.95],hx:0.3,hz:0.25*Math.sin(w*9),tailA:0.2};}));d.t=30.3;d.p=[0.42,3.0];d.y=0.27;
d.go(30.4,31.2,[[-0.6,2.2],DS],0,'dwalk');d.act(31.3,32.7,'sniff',function(t){return {yaw:0.9*Math.sin((t-31.3)*4)};});d.act(32.8,34.2,'sit',{hz:0.35,tailA:0.1});d.act(34.3,35.5,'sit',{hx:-0.4});d.act(35.6,38.5,'party');
d.act(39.0,42.0,'party',function(t){return {yaw:(t-39)*4*PI/3};});d.go(42.05,43.2,[[0,0.2],[0,-0.8]],0.0,'dwalk');d.act(43.3,44.6,'sit',{hx:-0.1});
d.c.push(cust(44.6,45.1,function(t,u){return {p:[0,-0.8],yaw:PI/2*ez(u),pose:'stand',tailF:20};}));d.t=45.1;d.p=[0,-0.8];d.y=PI/2;
d.act(45.1,46.75,'stand',{tailF:16,tailA:0.6});d.act(46.75,48.0,'stand',function(t){return {legs:[-1.2*Math.abs(Math.sin((t-46.75)*5)),0,0,0],hx:-0.15,tailF:20};});
d.act(48.0,48.9,'bark');d.act(48.95,END+2,'stand',function(t){var q=bt(t);return {y:0.3*Math.abs(Math.sin(q*PI/2)),legs:[-0.6*Math.sin(q*PI/2),-0.6*Math.sin(q*PI/2),0.5*Math.sin(q*PI/2),0.5*Math.sin(q*PI/2)],hx:-0.1,tailF:26};});DG=d.c;
liftAll(GY);
EXTRA=function(t){sky(t);heaven(t);big(t);stars(t);var r=t<44.5;dog.root.traverse(function(o){if(o.isMesh)o.receiveShadow=r;});};
BURST=[[35.6,[0,0.6],1.8],[48.3,[0,-0.6],1.6],[54.1,[0,0.8],1.8]];
// ----- câmeras -----
var SHP=[];NM.forEach(function(n){SHP.push(V(P0[n][0]+SDX*2.2,0,P0[n][1]+SDZ*2.4));});
var PA=PKs(P0).concat(SHP,PK(DS,1.1),[V(0.5,0,2.6)]),PUP=PA.concat([V(0,3.2,-2)]),PSK=PKs(P0).concat(PK(DS,1.0),[V(0,5.0,-2)]),PR=[V(-2.35,0,0.9),V(2.35,0,0.9),V(-2.3,2.5,-1.4),V(2.3,2.5,-1.4),V(0,2.6,-3.3),V(0,0,3.0)],PD=PA.concat([V(0.4,0,3.7)]);
var PFN=PKs(FIN).concat([V(0,0.1,2.9)]),MF={l:0.03,t:0.2,b:0.05,low:1};
var FL=function(){return fit(PFN,0,33,44,{l:0.03,t:0.39,b:0.04,low:1});};
SH=[[0,3.6,CA(-8,2,17,24,0,3.6,PSK,{l:0.03,t:0.3,b:0.05,low:1})],[3.6,5.05,CA(10,6,38,40,3.6,5.05,PA)],[5.05,7.0,CA(-14,-8,34,34,5.05,7,PA)],[7.0,8.85,CA(6,2,42,43,7,8.85,PUP)],[8.85,10.95,CA(-10,-6,38,40,8.85,10.95,PA)],
 [10.95,12.7,CA(12,6,40,40,10.95,12.7,PA)],[12.7,14.7,CA(-14,-4,40,42,12.7,14.7,PR)],[14.7,16.3,CA(8,2,34,34,14.7,16.3,PR)],[16.3,19.0,CA(16,-6,43,40,16.3,19,PR)],[19.0,22.2,CA(-6,2,39,39,19,22.2,PA)],
 [22.2,24.1,CA(6,-2,42,42,22.2,24.1,PUP)],[24.1,26.0,CA(-8,-2,41,41,24.1,26,PUP)],[26.0,28.0,CA(14,10,32,32,26,28,PA)],[28.0,30.45,CA(-14,-10,28,30,28,30.45,PD)],[30.45,32.75,CA(0,0,17,20,30.45,32.75,PSK,{l:0.03,t:0.28,b:0.05,low:1})],[32.75,34.2,CA(10,6,34,34,32.75,34.2,PA)],[34.2,36.75,CA(-4,0,20,36,34.7,36,PA.concat([V(0,3.6,-2)]))],
 [36.75,38.9,CA(-12,-6,40,40,36.75,38.9,PA)],[38.9,42.0,CA(10,-10,42,39,38.9,42,PR)],[42.0,45.0,CA(6,0,20,24,42,45,PFN.concat([V(0,4.4,-1)]))],[45.0,48.95,CA(0,0,34,44,45,47,PFN,MF)],[48.95,52.6,CA(-8,6,42,42,48.95,52.6,PFN,MF)],[52.6,53.7,function(t){return mixCam(CA(6,6,42,42,0,1,PFN,MF)(t),FL(),ez(lin(t,52.6,53.6)));}],[53.7,END+2,FL]];
EV=[];
