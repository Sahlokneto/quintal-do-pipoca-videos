// ===== Foguete de Papelão — vídeo 112 (ska, contagem regressiva 5-4-3-2-1; faz de conta) =====
var YARD=scene.children.filter(function(o){return !o.isLight&&!(KIDS.leo.root===o||KIDS.bia.root===o||KIDS.teo.root===o||KIDS.duda.root===o||dog.root===o)&&CONF.indexOf(o)<0;});
makeBubs([]);radio.visible=false;YARD=YARD.filter(function(o){return o!==radio&&NOTES.indexOf(o)<0&&Object.keys(BUBS).every(function(k){return BUBS[k]!==o;})&&o.visible;});
var END=57.6,T={UP:13.4,WAVE:52.6,END:END},NM=['leo','bia','teo','duda'],BT=60/130,G0=0.1;
var P0={leo:[-2.2,1.0],bia:[-2.05,-1.5],teo:[2.05,-1.5],duda:[2.2,1.0]},SEAT={leo:[-0.78,0.42,0.06],bia:[-0.78,-0.5,0.55],teo:[0.78,-0.5,0.55],duda:[0.78,0.42,0.06]},DS=[0,2.7];
var ML={leo:[-1.85,0.5],bia:[-0.75,1.75],teo:[0.75,1.75],duda:[1.85,0.5]};
// fases: quintal / espaço / lua
function phase(t){return t<15.2?'Q':t<19.1?'E':t<35.4?(t<34.95?'L':'E'):t<40.95?'E':'Q';}
// posição do foguete
function RS(t){var x=0,y=0,z=-0.4,r=0,ph=phase(t);
 if(t<15.2){y=t<0.6?2.6*(1-Math.pow(lin(t,0,0.42),2))+0.25*bump(t,0.42,0.6):0;var sh=S(t,10.2,13.4);x=0.035*sh*Math.sin(t*53);y+=0.02*sh*Math.abs(Math.sin(t*47));if(t>T.UP)y+=2.1*Math.pow(t-T.UP,2.4);if(t>3.6&&t<4.6)y+=0;}
 else if(ph==='E'){y=30+0.25*Math.sin(t*3.1);x=0.35*Math.sin((t-15.2)*2.1);r=-0.16*Math.sin((t-15.2)*2.1+0.6);if(t>35){x=0.3*Math.sin((t-35.4)*2);r=0.14*Math.sin((t-35.4)*2.2)-2*PI*ez(lin(t,37.55,39.0));}z=0;}
 else if(ph==='L'){z=-2.3;y=t<22?9*Math.pow(1-lin(t,19.1,21.25),2):0;if(t>32.1){var s2=S(t,32.3,34.4);x=0.035*s2*Math.sin(t*53);if(t>34.4)y=9*Math.pow(t-34.4,2.2);}}
 else{y=10*Math.pow(1-lin(t,40.95,42.35),2)+0.3*bump(t,42.35,42.68);if(t>51.2&&t<56.4){r=0.07*Math.sin((t-51.2)*PI/BT/2)*win(t,51.2,56.4,0.4);y+=0.05*Math.abs(r)*14;}}
 return {x:x,y:y+G0,z:z,r:r};}
var PV=1.7;
function loc(lx,ly,lz,t){var s=RS(t),c=Math.cos(s.r),n=Math.sin(s.r),dy=ly-PV;return [s.x+lx*c-dy*n,s.y+PV+lx*n+dy*c,s.z+lz];}
// ----- caixa e peças do foguete -----
var ROCK=new THREE.Group(),RI=new THREE.Group();scene.add(ROCK);ROCK.add(RI);RI.position.y=-PV;
var CB=0xc98f52,CB2=0xb57b41;
(function(){[[0,0.5,1.1,3.3,1.0,0.1],[0,0.5,-1.1,3.3,1.0,0.1],[-1.6,0.5,0,0.1,1.0,2.2],[1.6,0.5,0,0.1,1.0,2.2]].forEach(function(b){var m=box(b[3],b[4],b[5],CB,{roughness:0.9});m.position.set(b[0],b[1],b[2]);RI.add(m);});
 var f=box(3.2,0.06,2.2,CB2,{roughness:0.9});f.position.y=0.05;RI.add(f);
 // abas dobradas
 [[-1.86,0,0.55,2.1,0.75],[1.86,0,0.55,2.1,-0.75]].forEach(function(b){var m=box(b[2],0.07,b[3],CB2,{roughness:0.9});m.position.set(b[0],0.86,0);m.rotation.z=b[4];RI.add(m);});
 var tp=box(3.32,0.14,0.02,0xe8d3a6);tp.position.set(0,0.12,1.16);RI.add(tp);})();
function part(){var g=new THREE.Group();RI.add(g);return g;}
var FINL=part(),FINR=part(),BUT=part(),ROOF=part(),LEDGE=part(),WIND=part();
[[FINL,-1],[FINR,1]].forEach(function(q){var s=new THREE.Shape();s.moveTo(0,1.5);s.lineTo(0.95,0.05);s.lineTo(0.95,-0.0);s.lineTo(0,0.25);s.closePath();var m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.14,bevelEnabled:false}),mat(0xff5a4f));m.position.z=-0.07;if(q[1]<0)m.rotation.y=PI,m.position.z=0.07;m.castShadow=true;q[0].add(m);q[0].position.set(q[1]*1.62,0,0.35);});
(function(){[0xff4f5f,0xffffff,0xff4f5f,0xffffff,0xff4f5f].forEach(function(c,i){var r0=2.05*(1-i/5),r1=2.05*(1-(i+1)/5),m=new THREE.Mesh(new THREE.CylinderGeometry(Math.max(0.01,r1),r0,0.42,30),mat(c));m.position.y=3.55+i*0.42;m.castShadow=true;ROOF.add(m);});
 var b=new THREE.Mesh(new THREE.SphereGeometry(0.2,18,14),mat(0xffd23f));b.position.y=5.5;ROOF.add(b);var rm=new THREE.Mesh(new THREE.TorusGeometry(2.03,0.09,10,40),mat(0xffd23f));rm.rotation.x=PI/2;rm.position.y=3.36;ROOF.add(rm);
 [[-1.5,1.0],[1.5,1.0],[-1.5,-1.0],[1.5,-1.0]].forEach(function(p){var c=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,2.5,12),mat(0xffffff));c.position.set(p[0],2.2,p[1]);c.castShadow=true;ROOF.add(c);});
 var lb=box(1.1,0.12,0.95,0xffd23f);lb.position.set(0,0.42,1.6);LEDGE.add(lb);[-0.4,0.4].forEach(function(x){var l=box(0.1,0.35,0.1,0xffffff);l.position.set(x,0.2,1.75);LEDGE.add(l);});
 [-1.02,1.02].forEach(function(x){var r=new THREE.Mesh(new THREE.TorusGeometry(0.27,0.06,10,28),mat(0xffffff));r.position.set(x,0.55,1.17);WIND.add(r);var g=new THREE.Mesh(new THREE.CircleGeometry(0.27,28),new THREE.MeshBasicMaterial({color:col(0x7fd4ff)}));g.position.set(x,0.55,1.16);WIND.add(g);});
 var bt_=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.24,0.14,24),mat(0xff2f45));bt_.rotation.x=PI/2;bt_.position.set(0,0.7,1.2);BUT.add(bt_);var ba=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,0.06,24),mat(0xffd23f));ba.rotation.x=PI/2;ba.position.set(0,0.7,1.16);BUT.add(ba);})();
var FLM=part(),FL3=[];[[-0.8,1.0],[0,1.5],[0.8,1.0]].forEach(function(p){[[0.42,0xff5d2e,1],[0.26,0xffd23f,0.7]].forEach(function(q){var m=new THREE.Mesh(new THREE.ConeGeometry(q[0],1,16),new THREE.MeshBasicMaterial({color:col(q[1])}));m.rotation.x=PI;m.position.set(p[0],0,q[2]<1?0.12:0);FLM.add(m);FL3.push([m,p[1]*q[2]]);});});
var SMK=[];for(var i=0;i<44;i++){var m=new THREE.Mesh(new THREE.SphereGeometry(0.4,14,10),mat(0xffffff,{roughness:1}));m.castShadow=false;m.visible=false;scene.add(m);SMK.push(m);}
function pop(g,s){g.visible=s>0.02;g.scale.setScalar(Math.max(0.01,s));}
var FT0=4.05;
function rocket(t){var s=RS(t);ROCK.position.set(s.x,s.y+PV,s.z);ROCK.rotation.z=s.r;var off=1-S(t,42.75,43.0),o2=1-S(t,42.95,43.2);
 pop(FINL,back(lin(t,1.95,2.3))*off);pop(FINR,back(lin(t,2.4,2.75))*off);pop(BUT,back(lin(t,3.05,3.35))*o2);pop(WIND,back(lin(t,3.6,3.9))*o2);pop(LEDGE,back(lin(t,4.6,4.95))*o2);
 ROOF.visible=t>3.55&&o2>0.02;var u=lin(t,3.55,FT0);ROOF.position.y=t<5?4.5*(1-u*u)+0.22*bump(t,FT0,FT0+0.22):6*Math.pow(1-o2,2);ROOF.scale.setScalar(Math.max(0.01,t<5?1:o2));
 var f=S(t,12.6,13.4)*(1-S(t,20.7,21.25))*(t<30?1:0)+S(t,33.8,34.4)*(1-S(t,41.9,42.35))*(t>30?1:0);FLM.visible=f>0.02;FL3.forEach(function(q,i){var h=q[1]*f*(1+0.25*Math.sin(t*47+i*2));q[0].scale.set(f,Math.max(0.01,h),f);q[0].position.y=-h/2+0.02;});
 // fumaça no chão nas saídas e chegadas
 SMK.forEach(function(m,i){m.visible=false;[[12.7,14.9,-0.4],[20.3,21.6,-2.3],[33.9,35.0,-2.3],[41.8,42.7,-0.4]].forEach(function(w){if(t<w[0]||t>w[1]+0.9)return;var per=0.95,q=((t-w[0])/per+i/44)%1,t0=t-q*per;if(t0<w[0]||t0>w[1]||phase(t0)!==phase(t))return;var a=i*2.399,d=0.7+2.1*Math.sqrt(q);m.visible=true;m.position.set(Math.cos(a)*d*1.0,0.25+0.7*q,w[2]+Math.sin(a)*d*0.8);m.scale.setScalar((0.5+0.8*q)*(1-Math.pow(q,3)));});});}
// ----- céu, estrelas, planetas, lua -----
var STG=new THREE.Group();scene.add(STG);for(i=0;i<170;i++){var sg=new THREE.Mesh(new THREE.BoxGeometry(1,1,1),new THREE.MeshBasicMaterial({color:[0xffffff,0xfff2b0,0xbfe0ff][i%3],fog:false}));sg.position.set(-38+rnd(i+1)*76,-34+rnd(i+77)*80,-52-rnd(i+3)*8);sg.userData.s=0.12+0.3*rnd(i+9);sg.rotation.z=0.78;STG.add(sg);}
var STK=[];for(i=0;i<34;i++){var sk=new THREE.Mesh(new THREE.BoxGeometry(0.06,1.5,0.06),new THREE.MeshBasicMaterial({color:0xcfe6ff,fog:false}));scene.add(sk);STK.push(sk);}
var SAT=new THREE.Group();scene.add(SAT);(function(){var a=new THREE.Mesh(new THREE.SphereGeometry(1.5,28,20),mat(0xffb25a));SAT.add(a);[-0.5,0.1,0.65].forEach(function(y){var r=Math.sqrt(2.25-y*y);var b=new THREE.Mesh(new THREE.CylinderGeometry(r+0.02,r+0.02,0.2,30),mat(0xff8f3d));b.position.y=y;SAT.add(b);});var r=new THREE.Mesh(new THREE.TorusGeometry(2.4,0.22,8,50),mat(0xffe08a));r.scale.z=0.25;r.rotation.x=1.25;SAT.add(r);SAT.rotation.z=0.35;})();
var ERT=new THREE.Group();scene.add(ERT);(function(){ERT.add(new THREE.Mesh(new THREE.SphereGeometry(2,36,26),mat(0x2f8fff)));[[0.3,0.5,0.8,0.8],[-0.7,0.1,0.7,0.6],[0.5,-0.6,0.6,0.6],[-0.3,-0.8,0.5,0.45],[-0.2,0.95,0.4,0.4]].forEach(function(p){var d=V(p[0],p[1],p[2]).normalize(),m=new THREE.Mesh(new THREE.SphereGeometry(p[3],18,12),mat(0x3fc46a));m.position.copy(d).multiplyScalar(1.72);m.scale.set(1,1,1);m.quaternion.setFromUnitVectors(V(0,0,1),d);m.scale.z=0.62;ERT.add(m);});})();
var MOO=new THREE.Group();scene.add(MOO);(function(){var g=new THREE.Mesh(new THREE.SphereGeometry(60,90,60),mat(0xaeb2c8,{roughness:1}));g.position.y=-59.98;g.receiveShadow=true;MOO.add(g);
 [[-2.6,-1.2,0.8],[2.9,-3.2,1.1],[0.2,3.9,0.7],[-3.6,2.6,0.6],[3.4,2.4,0.75],[-5.2,-4.6,1.5],[5.8,-6,1.4],[-1.2,-7,1.3]].forEach(function(c){var y=-(c[0]*c[0]+c[1]*c[1])/120+0.02,r=new THREE.Mesh(new THREE.TorusGeometry(c[2],0.13,8,34),mat(0xc3c7da,{roughness:1}));r.rotation.x=PI/2;r.position.set(c[0],y,c[1]);r.castShadow=true;r.receiveShadow=true;MOO.add(r);var d=new THREE.Mesh(new THREE.CircleGeometry(c[2],34),mat(0x868aa6,{roughness:1}));d.rotation.x=-PI/2;d.position.set(c[0],y+0.03,c[1]);d.receiveShadow=true;MOO.add(d);});
 [[-3.4,-3.4,0.7],[4.2,-0.6,0.5],[-4.4,0.6,0.45]].forEach(function(b){var m=box(b[2],b[2]*0.8,b[2],0xbfc3d4);m.position.set(b[0],b[2]*0.25,b[1]);MOO.add(m);});})();
var _k1=new THREE.Color(),_k2=new THREE.Color(),SPC=0x18205c;
function world(t){var ph=phase(t),q=ph==='Q';YARD.forEach(function(o){o.visible=q;});MOO.visible=ph==='L';var sp=q?(t<20?S(t,13.9,15.1):1-S(t,41.0,41.9)):1,ev=S(t,45.0,46.6)*0.9;
 _k1.copy(col(0xbfe6ff)).lerp(_k2.setHex(0x3a4a9a),ev).lerp(_k2.setHex(SPC),sp);scene.background.copy(_k1);scene.fog.color.copy(_k1);sun.intensity=lerp(1,0.45,ev);HEMI.intensity=lerp(lerp(0.95,0.72,ev),0.72,q?0:1);
 STG.visible=sp>0.05||ev>0.3;var k=Math.max(sp,S(ev,0.3,0.9));STG.position.set(camera.position.x*0.8,camera.position.y-6,0);STG.children.forEach(function(s,i){s.scale.setScalar(Math.max(0.001,s.userData.s*k*(1+0.35*Math.sin(t*3+i))));});
 var fly=ph==='E'?1:(t>14.3&&t<15.2)||(t>34.5&&t<35)?0.8:0,s=RS(t),dn=t>35.3?1:-1;STK.forEach(function(m,i){m.visible=fly>0;var a=i*2.399,r=2.7+3.4*rnd(i),h=((rnd(i+4)*14+dn*-1*0+ (dn<0?-1:1)*t*17)%14+14)%14-6;m.position.set(Math.cos(a)*r,s.y+h,-1.5-Math.abs(Math.sin(a))*4);});
 SAT.visible=t>15.2&&t<19.1||t>35.4&&t<38;SAT.position.set(t<30?3.3:-3.2,t<30?kf([[15.2,41],[19.1,25]],t):lerp(24,42,lin(t,35.4,38)),-9);SAT.rotation.y=t*0.3;
 ERT.visible=ph==='L'||(ph==='E'&&t>36.5);if(ph==='L'){ERT.position.set(-3.6,7.6,-22);ERT.scale.setScalar(1.15);}else{var u=lin(t,37,40.95);ERT.position.set(2.0,lerp(22,28.5,u),lerp(-26,-9,u));ERT.scale.setScalar(1.1);}ERT.rotation.y=t*0.25;}
var HEMI=scene.children.filter(function(o){return o.isHemisphereLight;})[0];
// ----- capacetes -----
var HLM={};function helmet(r){var g=new THREE.Group(),s=new THREE.Mesh(new THREE.SphereGeometry(r,28,20),new THREE.MeshStandardMaterial({color:col(0xbfe9ff),transparent:true,opacity:0.2,roughness:0.05,depthWrite:false}));s.renderOrder=4;g.add(s);var h=new THREE.Mesh(new THREE.SphereGeometry(r*0.12,10,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.9}));h.position.set(-r*0.5,r*0.55,r*0.6);h.renderOrder=5;g.add(h);var t=new THREE.Mesh(new THREE.TorusGeometry(r*0.72,r*0.11,10,30),mat(0xffffff));t.rotation.x=PI/2;t.position.y=-r*0.68;t.castShadow=true;g.add(t);var a=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.3,8),mat(0xffffff));a.position.y=r+0.12;g.add(a);var b=new THREE.Mesh(new THREE.SphereGeometry(0.09,12,8),mat(0xff4f5f));b.position.y=r+0.3;g.add(b);return g;}
NM.forEach(function(n){var h=helmet(0.86);h.position.y=0.5;KIDS[n].head.add(h);HLM[n]=h;});HLM.dog=helmet(0.42);HLM.dog.position.set(0,0.02,0.08);dog.head.add(HLM.dog);
// ----- estrela -----
var STAR=new THREE.Group();scene.add(STAR);(function(){var s=new THREE.Shape();for(var i=0;i<10;i++){var a=i*PI/5+PI/2,r=i%2?0.15:0.33;s[i?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r);}s.closePath();var m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.1,bevelEnabled:true,bevelSize:0.03,bevelThickness:0.03,bevelSegments:2}),new THREE.MeshStandardMaterial({color:col(0xffd23f),emissive:col(0xffb400),emissiveIntensity:0.9,roughness:0.3}));m.position.z=-0.05;STAR.add(m);
 var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d'),g=x.createRadialGradient(64,64,4,64,64,62);g.addColorStop(0,'rgba(255,235,150,0.95)');g.addColorStop(0.4,'rgba(255,215,90,0.4)');g.addColorStop(1,'rgba(255,215,90,0)');x.fillStyle=g;x.fillRect(0,0,128,128);var h=new THREE.Mesh(new THREE.PlaneGeometry(2.0,2.0),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,depthWrite:false,fog:false}));h.position.z=-0.12;STAR.add(h);STAR.h=h;STAR.l=new THREE.PointLight(0xffd070,0,6,1.5);STAR.add(STAR.l);})();
var SP0=V(1.35,5.45,0.9),SNAP=30.9;
function star(t){var on=(t>27.2&&t<32.15)||(t>46.35);STAR.visible=on;STAR.l.intensity=0;if(!on)return;var w=1+0.08*Math.sin(t*8);
 if(t<SNAP){STAR.position.copy(SP0).add(V(0,0.08*Math.sin(t*3),0));STAR.rotation.set(0,0.5*Math.sin(t*2),0.1*Math.sin(t*3));}else{var p=dogPt(0,-0.21,0.46);STAR.position.copy(p);STAR.rotation.set(0,0.25*Math.sin(t*3),0);}
 STAR.scale.setScalar((t<SNAP?0.85:0.62)*w*(t>40?back(lin(t,46.35,46.7)):1));STAR.l.intensity=t>40?0.35:0.3;STAR.h.scale.setScalar(t>40?1.15:1);STAR.h.material.opacity=t>40?0.8:1;}
// ----- crianças -----
function seatS(n,t,ex){var q=SEAT[n],p=loc(q[0],q[2],q[1],t),s=RS(t);return ext({p:[p[0],p[2]],yaw:0,pose:'none',y:p[1]-G0,roll:s.r,face:'happy'},ex,t);}
var CN=[[10.16,11.08,11.98,12.5,13.06],[32.34,32.78,33.2,33.74,34.22]];
function RIDE(n,i){return function(t){var A={aLx:-1.25,aRx:-1.25,aLz:0.15,aRz:-0.15,eL:-0.5,eR:-0.5},f='happy',y=0,yaw=0;
 CN.forEach(function(c){c.forEach(function(q,j){var k=bump(t,q-0.06,q+0.34);if(t>q-0.06&&t<q+0.34){y+=0.13*k;A.aRx=lerp(-1.25,-2.75,k);A.aRz=0.1;A.eR=lerp(-0.5,-0.1,k);f=j>2?'wow':'happy';}});});
 var up=(t>13.4&&t<15.2)||(t>34.4&&t<35.4),z=(t>=15.2&&t<21.2)||(t>=35.4&&t<42.3);
 if(up){f='wow';A={aLx:-2.6+0.1*Math.sin(t*30+i),aRx:-2.6+0.1*Math.sin(t*28+i),aLz:-0.25,aRz:0.25,eL:-0.2,eR:-0.2,hx:-0.1};}
 if(z){var s=Math.sin(PI*t/BT/2);f=(Math.floor(t*0.9+i*0.4)%2)?'tongue':'happy';A=(i%2)?{aLx:-2.65,aRx:-2.65,aLz:-0.25+0.2*s,aRz:0.25+0.2*s,eL:-0.2,eR:-0.2}:{aLx:-1.4,aRx:-1.4,aLz:0.1+0.25*s,aRz:-0.1+0.25*s,eL:-0.4,eR:-0.4};y=0.05*Math.abs(s);if(t>37.5&&t<39.1)f='wow';}
 return {face:f,y:null,yy:y,A:A,yaw:yaw};};}
function rideClip(n,i,a,b){return cust(a,b,function(t){var e=RIDE(n,i)(t),s=seatS(n,t);s.face=e.face;s.A=e.A;s.y+=e.yy;return s;});}
var WOWP={face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}};
var WIN=function(t){return {face:'happy',y:0.17*Math.abs(Math.sin(t*7)),A:{aLx:-2.8,aRx:-2.8,aLz:-0.3,aRz:0.3,eL:-0.1,eR:-0.1}};};
var LAU=function(t){return {face:'tongue',y:0.05*Math.abs(Math.sin(t*12)),roll:0.05*Math.sin(t*12),pitch:0.08,A:{aLx:-0.95,aRx:-0.95,aLz:0.2,aRz:-0.2,eL:-1.2,eR:-1.2}};};
function moonHop(t0,t1,p0,p1,y0,y1,h,yw,f){return cust(t0,t1,function(t,u){var k=4*u*(1-u),g=Math.sin(t*3);return {p:L2(p0,p1,u),yaw:yw,pose:'none',y:lerp(y0,y1,u)+h*k,face:f||'happy',roll:0.1*Math.sin(u*PI*2),A:{aLx:-1.0*k,aRx:-1.0*k,aLz:-1.4*k-0.1+0.15*g,aRz:1.4*k+0.1+0.15*g,eL:-0.3,eR:-0.3,lL:-0.7*k,lR:0.35*k}};});}
NM.forEach(function(n,i){var p=P0[n],Y=yawTo(p,[0,0.3]),o=trk(p,Y*0.7),C=TL[n]=o.c,q=SEAT[n],left=p[0]<0;
 o.act(0,1.75,'none',function(t){return t<0.75?ext({y:0.12*bump(t,0.4,0.7)},WOWP,t):{face:'happy',y:0.05*Math.abs(Math.sin(t*6)),A:{aLx:-1.2,aRx:-1.2,aLz:0.3,aRz:-0.3,eL:-0.8,eR:-0.8}};});
 o.act(1.75,3.5,'none',function(t){var tt=left?2.1:2.55,k=win(t,tt-0.25,tt+0.35,0.15),w=(n==='leo'||n==='duda');return w?{face:'focus',yaw:Y,pitch:0.12*k,A:{aLx:-0.8-0.75*k,aRx:-0.8-0.75*k,aLz:0.1,aRz:-0.1,eL:-0.9*(1-k),eR:-0.9*(1-k)}}:{face:'happy',A:{aLx:-1.3,aRx:-1.3,aLz:lerp(-0.2,0.32,Math.abs(Math.sin(t*9))),aRz:-lerp(-0.2,0.32,Math.abs(Math.sin(t*9))),eL:-0.6,eR:-0.6}};});
 o.act(3.55,4.7,'none',function(t){return ext({A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75,hx:-0.3*(1-lin(t,3.9,4.2))}},{face:'wow'});});
 o.act(4.75,6.6,'dance',{st:STY[n]});
 var tj=6.75+i*0.28;o.act(6.62,tj,'none',function(t){return {face:'happy',yaw:Y,y:-0.05*lin(t,tj-0.2,tj),A:{aLx:0.5,aRx:0.5}};});
 C.push(cust(o.t,tj+0.75,function(t){var u=lin(t,tj,tj+0.75),k=4*u*(1-u);return {p:L2(p,[q[0],q[1]-0.4],u),yaw:lerpAng(Y,0,u),pose:'none',y:lerp(0,q[2],u)+1.12*k,face:'happy',A:{aLx:-2.4*k,aRx:-2.4*k,aLz:-0.3,aRz:0.3,lL:-1.0*k,lR:-0.7*k}};}));
 C.push(cust(tj+0.75,10.0,function(t){var w=t-tj-0.75,s=seatS(n,t,t<9.0?WIN(t):{A:{aLx:-1.25,aRx:-1.25,aLz:0.15,aRz:-0.15,eL:-0.5,eR:-0.5}});s.y=q[2]+0.1*Math.abs(Math.sin(t*7))*(t<9?1:0);return s;}));
 C.push(rideClip(n,i,10.0,21.4));
 // na lua
 var m=ML[n],sm=[q[0],q[1]-2.3],m2=[m[0]*0.98,m[1]-0.15];
 var td=21.45+(n==='leo'||n==='duda'?0:0.12);C.push(cust(21.4,td,function(t){return seatS(n,t);}));
 C.push(moonHop(td,23.3,sm,m,q[2],0,q[2]>0.3?0.85:1.05,0,'wow'));
 C.push(moonHop(23.35,24.5,m,m,0,0,1.15,left?0.4:-0.4,'happy'));C.push(moonHop(24.55,25.6,m,m,0,0,0.95,left?-0.3:0.3,'tongue'));
 C.push(cust(25.6,27.25,function(t){return {p:m,yaw:0.95*Math.sin((t-25.6)*3.2+i*1.1),pose:'none',face:'search',A:{aRx:-1.95,aRz:-0.35,eR:-1.75,aLx:-0.7,aLz:0.2,eL:-1.0}};}));
 var yu=yawTo(m,[0,-1.2])*0.0+(left?0.35:-0.35);
 C.push(cust(27.25,30.4,function(t){var k=S(t,27.25,27.5);return {p:m,yaw:yu,pose:'none',y:0.05*Math.abs(Math.sin(t*5+i)),face:t<29?'wow':'tongue',A:{aRx:-2.55*k,aRz:left?-0.25:0.1,eR:-0.05,aLx:-0.7,aLz:0.2,eL:-1.0,hx:-0.35*k}};}));
 C.push(cust(30.4,32.15,function(t){return ext({p:m,yaw:yu,pose:'none'},t<31.2?{face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75,hx:-0.3}}:WIN(t),t);}));
 C.push(rideClip(n,i,32.15,42.4));
 // de volta: era só uma caixa
 C.push(cust(42.4,45.9,function(t){var s=seatS(n,t,t<43.3?{face:'wow',A:{aLx:-1.1,aRx:-1.1,aLz:-0.3,aRz:0.3,eL:-1.0,eR:-1.0,hx:-0.25*win(t,42.8,43.3)}}:t<44.1?{face:'hide',A:{aLx:-0.75,aRx:-0.75,aLz:-0.55,aRz:0.55,eL:-1.3,eR:-1.3}}:LAU(t));var y=s.y;s.y=q[2]+(t>44.1?0.05*Math.abs(Math.sin(t*12)):0);return s;}));
 C.push(cust(45.9,49.0,function(t){var s=seatS(n,t);s.face=t<48.3?'wow':'happy';s.pitch=0.1;s.yaw=(left?0.25:-0.25);s.A={aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75,hx:0.12};if(t<46.4){s.yaw=0.7*Math.sin((t-45.9)*7+i);s.face='search';}return s;}));
 C.push(cust(49.0,51.15,function(t){var s=seatS(n,t),b=Math.abs(Math.sin(PI*t/BT/2));s.y=q[2]+0.14*b;s.face='happy';s.A=WIN(t).A;return s;}));
 C.push(cust(51.15,T.WAVE,function(t){var s=seatS(n,t),w=Math.sin((t-51.2)*PI/BT/2);s.face=i%2?'tongue':'happy';s.A={aLx:-1.45,aRx:-1.45,aLz:-0.1+0.25*w,aRz:0.1+0.25*w,eL:-0.2,eR:-0.2};return s;}));
 C.push(cust(T.WAVE,END+2,function(t){var s=seatS(n,t);s.pose='wave';s.b=t/BT/2+(i%2)*0.5;s.face=(Math.floor(t*1.1+i*0.5)%3)?'happy':'tongue';return s;}));});
// ----- Pipoca -----
function ledge(t,ex){var p=loc(0,0.48,1.58,t),s=RS(t);return ext({p:[p[0],p[2]],yaw:0,pose:'stand',y:p[1]-G0,roll:s.r,tailF:36},ex,t);}
var d=trk(DS,PI,{idle:'sit',walk:'dwalk'});
d.act(0.05,1.6,'sit',{tailF:34,hx:-0.1});d.act(1.7,3.4,'bark',{},PI);d.act(3.5,4.6,'sit',{hx:-0.5});d.act(4.7,6.5,'party',{},0);d.act(6.7,7.9,'sit',{tailF:34},PI+0.5);
d.turn(7.95,PI);d.c.push(cust(8.2,8.95,function(t,u){var k=4*u*(1-u);return {p:L2(DS,[0,1.18],u),yaw:lerpAng(PI,2*PI,ez(u)),pose:'none',y:0.48*u+1.1*k,legs:[-0.9*k,-0.9*k,0.9*k,0.9*k],tailF:40};}));
d.c.push(cust(8.95,21.45,function(t){var ex={};CN[0].forEach(function(q){var k=bump(t,q-0.05,q+0.28);if(k>0&&t>q-0.05&&t<q+0.28)ex={hx:-0.35*k,yy:0.12*k};});if(t<10)ex={hx:-0.12};if(t>13.4)ex={hx:-0.2,legs:[-0.35,-0.35,0.35,0.35]};var s=ledge(t,ex);s.y+=ex.yy||0;return s;}));
// na lua: pula, sobe e some
d.c.push(cust(21.45,23.2,function(t,u){var k=4*u*(1-u);return {p:L2([0,-0.72],[0,3.3],u),yaw:0,pose:'none',y:0.48*(1-u)+1.9*k,legs:[-0.9*k,-0.9*k,0.9*k,0.9*k],tailF:20};}));
d.c.push(cust(23.2,25.6,function(t,u){return {p:[0.5*Math.sin(u*3),lerp(3.3,2.7,u)],yaw:u*3.4,pose:'none',y:u<0.12?0:7.5*Math.pow((u-0.12)/0.88,1.7),roll:u*1.2,legs:[-0.9,-0.6,0.9,0.6].map(function(q,i){return q+0.4*Math.sin(t*9+i*1.6);}),tailF:20};}));
d.c.push(cust(25.6,27.2,function(t){return {p:[0,-1],yaw:0,pose:'none',y:9.5,roll:PI};}));
d.c.push(cust(27.2,32.15,function(t){var a=(t-27.2)*1.15,k=S(t,30.0,SNAP),p=[-0.95+0.7*Math.sin(a),0.55],yaw=PI/2+0.35*Math.sin(a*1.3),y=4.75+0.25*Math.sin(t*2.1);
 p=L2(p,[0.42,0.8],k);y=lerp(y,5.05,k);yaw=lerp(yaw,PI/2-0.25,k);if(t>SNAP+0.1){var w=t-SNAP-0.1;yaw=lerp(yaw,0.35,S(w,0,0.4));y+=0.1*Math.sin(w*5);}
 return {p:p,yaw:yaw,pose:'none',y:y+1.35,roll:PI+0.18*Math.sin(t*3),legs:[1.0*Math.sin(t*11),-1.0*Math.sin(t*11),-1.0*Math.sin(t*11+0.6),1.0*Math.sin(t*11+0.6)],tailF:26,hx:t>SNAP-0.25&&t<SNAP+0.1?-0.3:0};}));
d.c.push(cust(32.15,42.75,function(t){var ex={};CN[1].forEach(function(q){if(t>q-0.05&&t<q+0.28)ex={hx:-0.35*bump(t,q-0.05,q+0.28)};});if(t>34.4)ex={hx:-0.2,legs:[-0.35,-0.35,0.35,0.35]};return ledge(t,ex);}));
// o balcão some: ele cai para dentro da caixa e se esconde
d.c.push(cust(42.75,43.3,function(t,u){return {p:[0,lerp(1.18,-0.3,u)],yaw:0,pose:'none',y:lerp(0.48,0.05,u)+0.9*4*u*(1-u),legs:[-0.5,-0.5,0.5,0.5]};}));
d.c.push(cust(43.3,46.35,function(t){return {p:[0,-0.3],yaw:0,pose:'none',y:-0.12};}));
d.c.push(cust(46.35,47.2,function(t,u){var k=back(lin(u,0,0.5));return {p:[0,-0.3+0.65*k],yaw:0,pose:'none',y:-0.12+0.62*k,pitch:-0.35*k,legs:[-0.9*k,-0.9*k,0,0],tailF:40};}));
d.c.push(cust(47.2,47.95,function(t,u){var k=4*u*(1-u);return {p:L2([0,0.35],[0,2.15],u),yaw:0,pose:'none',y:lerp(0.5,0,u)+0.85*k,pitch:-0.35*(1-u),legs:[-0.9*k,-0.9*k,0.9*k,0.9*k],tailF:40};}));d.t=47.95;d.p=[0,2.15];d.y=0;
d.act(47.95,49.0,'sit',{tailF:44,hx:-0.1});d.act(49.0,END+2,'party',{tailF:44,hx:-0.1});DG=d.c;
liftAll(G0);
EXTRA=function(t){world(t);rocket(t);star(t);var h=back(lin(t,9.05,9.4))*(1-S(t,42.95,43.2));NM.concat(['dog']).forEach(function(n,i){pop(HLM[n],h);});
 var ho=S(t,42.9,43.3);};
BURST=[[4.08,[0,-0.4],3.2],[43.05,[0,-0.4],2.2],[46.5,[0,0.9],1.4],[52.6,[0,0.6],2.4]];
// ----- câmeras -----
var RL=[[-2.5,0,0.4],[2.5,0,0.4],[-2.05,3.5,0],[2.05,3.5,0],[0,5.7,0],[0,0,2.1]],RLF=RL.concat([[0,-1.3,0]]);
function RP(L,t,flat){return L.map(function(p){var s=RS(t);return V(flat?0:s.x*0.5+p[0],s.y+p[1],s.z+p[2]).setX((flat?0:s.x*0.5)+p[0]);});}
function RC(a0,a1,e0,e1,t0,t1,L,m){return function(t){var u=ez(lin(t,t0,t1));return fit(RP(L||RLF,t),lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.04,low:1});};}
var PA=PKs(P0).concat(PK(DS,1.1)),PRK=PA.concat([V(0,5.8,-0.4)]),PM=PKs(ML).concat([V(-2.95,1.6,0.5),V(2.95,1.6,0.5),V(0,5.9,-2.3),V(-2.2,3.6,-2.3),V(2.2,3.6,-2.3),V(0,0,3.3)]),PMK=PKs(ML).concat([V(0,0,3.2)]),PMU=PKs(ML).concat([V(-2.0,6.7,0.6),V(2.0,6.7,0.6)]);
var PBX=[V(-2.25,0,0.8),V(2.25,0,0.8),V(-1.7,2.6,0.4),V(1.7,2.6,0.4),V(-1.5,3.3,-0.9),V(1.5,3.3,-0.9),V(0,0,2.7)];
var FL=function(){return fit(PBX,0,16,44,{l:0.05,t:0.40,b:0.05,low:1});};
var LND=[V(-2.6,0,0),V(2.6,0,0),V(0,0,3),V(-2,3,-2.3),V(2,3,-2.3)];
SH=[[0,1.8,CA(-10,-4,24,22,0,1.8,PA)],[1.8,3.5,CA(8,4,16,16,1.8,3.5,PA)],[3.5,6.6,CA(-8,8,10,13,3.5,6.6,PRK)],[6.6,8.95,CA(-14,-6,16,14,6.6,8.95,PRK)],[8.95,10.1,RC(6,2,8,8,8.95,10.1,RL)],[10.1,13.38,RC(-10,8,8,5,10.1,13.4,RL)],
 [13.38,15.2,function(t){var c=fit(RP(RLF,13.3),0,-0,44,{l:0.06,t:0.26,b:0.12,low:1}),dy=(RS(t).y-G0)*0.93;return {pos:[c.pos[0],Math.max(1.4,c.pos[1])+dy*0.9,c.pos[2]],look:[c.look[0],c.look[1]+dy,c.look[2]],fov:44};}],
 [15.2,19.1,RC(-16,16,4,-6,15.2,19.1)],[19.1,21.45,function(t){var y=RS(t).y;return fit([V(-2.6,0,0),V(2.6,0,0),V(0,Math.max(5.8,y+4.2),-2.3),V(-2.2,3.6+y*0.6,-2.3),V(2.2,3.6+y*0.6,-2.3)],lerp(-12,-6,lin(t,19.1,21.4)),7,44,{l:0.03,t:0.2,b:0.06,low:1});}],
 [21.45,23.35,CA(8,2,8,10,21.45,23.35,PM)],[23.35,25.65,CA(-14,-6,10,12,23.35,25.65,PM)],[25.65,27.25,CA(6,0,18,18,25.65,27.25,PMK,{l:0.03,t:0.27,b:0.05,low:1})],[27.25,29.2,CA(-8,-4,3,3,27.25,29.2,PMU)],[29.2,32.15,CA(6,14,4,4,29.2,32.15,PMU)],
 [32.15,34.45,RC(10,-6,8,6,32.15,34.4,RL)],[34.45,35.4,RC(-6,-2,6,3,34.45,35.4,RLF,{l:0.05,t:0.27,b:0.06,low:1})],
 [35.4,37.4,RC(14,-4,4,-4,35.4,37.4)],[37.4,40.95,function(t){var u=ez(lin(t,37.4,38)),b=RP([[-4.0,-0.6,0],[4.0,-0.6,0],[0,5.8,0],[0,-2.3,0]],t);return mixCam(RC(-4,-4,-4,-4,0,1)(t),fit(b,lerp(-4,10,lin(t,37.4,40.95)),0,44,{l:0.02,t:0.16,b:0.04,low:1}),u);}],
 [40.95,42.7,function(t){var y=RS(t).y;return fit(PBX.concat([V(0,Math.max(5.8,y+4.5),-0.4),V(-2.6,3.4,-0.4),V(2.6,3.4,-0.4)]),lerp(8,2,lin(t,41,42.6)),8,44,{l:0.03,t:0.18,b:0.05,low:1});}],[42.7,45.9,CA(-10,8,16,16,42.7,45.9,PBX,{l:0.05,t:0.28,b:0.07,low:1})],
 [45.9,49.0,CA(-6,2,14,12,45.9,48,PBX,{l:0.05,t:0.28,b:0.07,low:1})],[49.0,51.6,CA(8,-4,18,16,49,51.6,PBX,{l:0.05,t:0.28,b:0.07,low:1})],[51.6,52.7,function(t){return mixCam(CA(-4,-4,16,16,0,1,PBX,{l:0.05,t:0.28,b:0.07,low:1})(t),FL(),ez(lin(t,51.7,52.6)));}],[52.7,END+2,FL]];
EV=[];
