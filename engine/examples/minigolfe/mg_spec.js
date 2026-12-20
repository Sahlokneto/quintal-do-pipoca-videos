// ===== Minigolfe no Quintal — vídeo 109 (reggae infantil, eco; tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var END=54,T={ROW:43.0,HIT:45.0,WAVE:47.9,END:END},NM=['leo','bia','teo','duda'];
var BT=60/84,GY=0.16,TEE=[0,-3.0],BALLZ=-2.5,MH=[0,1.9],OZ=-0.35;
var P0={leo:[-1.8,-1.55],bia:[-1.8,0.75],teo:[1.8,-1.55],duda:[1.8,0.75]};
var FIN={leo:[-1.75,-1.6],bia:[-0.6,-1.85],teo:[0.6,-1.85],duda:[1.75,-1.6]},DF=[1.0,2.45];
// ----- gramado do minigolfe -----
(function(){var m=box(4.9,0.12,7.4,0x2fa85c,{roughness:0.95});m.position.set(0,0.1,-0.55);scene.add(m);
 for(var i=0;i<6;i++){var s=box(4.7,0.012,0.6,0x3dbd6b,{roughness:0.95});s.position.set(0,0.162,-3.6+i*1.2);s.castShadow=false;scene.add(s);}
 [[-2.5,0,0.14,7.6],[2.5,0,0.14,7.6]].forEach(function(b,i){var w=box(0.14,0.24,7.6,0xffffff);w.position.set(b[0],0.14,-0.55);scene.add(w);for(var k=0;k<7;k++){var r=box(0.16,0.25,0.54,0xff4f5f);r.position.set(b[0],0.145,-3.8+k*1.08);scene.add(r);}});
 var t=box(0.9,0.02,0.5,0xfff3d6);t.position.set(0,0.17,BALLZ);t.castShadow=false;scene.add(t);})();
// ----- buracos e bandeirinhas -----
function hole(x,z,r){var g=new THREE.Group();g.position.set(x,0.176,z);scene.add(g);var a=new THREE.Mesh(new THREE.CircleGeometry(r*1.18,36),new THREE.MeshBasicMaterial({color:col(0xfff3d6)}));a.rotation.x=-PI/2;g.add(a);var b=new THREE.Mesh(new THREE.CircleGeometry(r,36),new THREE.MeshBasicMaterial({color:col(0x22160f)}));b.rotation.x=-PI/2;b.position.y=0.004;g.add(b);g.ring=a;return g;}
function flag(x,z,c,h){var g=new THREE.Group();g.position.set(x,0.15,z);scene.add(g);var p=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,h,10),mat(0xffffff));p.position.y=h/2;p.castShadow=true;g.add(p);var s=new THREE.Shape();s.moveTo(0,0);s.lineTo(0.55,-0.2);s.lineTo(0,-0.4);s.closePath();var f=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshStandardMaterial({color:col(c),side:THREE.DoubleSide,roughness:0.7}));f.position.set(0.02,h-0.02,0);f.castShadow=true;g.add(f);g.f=f;return g;}
var HM=hole(MH[0],MH[1],0.24),FM=flag(MH[0]+0.34,MH[1]-0.05,0xff4f5f,1.5);
// buracos cavados pelo Pipoca: [x,z,t início,t fim,cor da bandeira]
var DIG=[[-0.62,0.5,36.7,38.7,0xff6fa3],[-1.6,1.45,38.95,39.5,0x2f7de0],[1.6,1.45,39.75,40.25,0x34d399],[0.68,0.5,40.45,41.0,0xff9f1c]];
DIG.forEach(function(d,i){d.h=hole(d[0],d[1],0.24);d.f=flag(d[0]+(i===2?-0.36:0.34),d[1]-0.05,d[4],1.15);d.m=new THREE.Group();scene.add(d.m);for(var k=0;k<9;k++){var a=k*0.7,r=0.16+0.1*(k%3),b=box(0.16,0.13,0.16,k%2?0x8b5a2b:0xa36b38);b.position.set(0.42+Math.cos(a)*r*0.9,0.2+0.06*(k%2),-0.1+Math.sin(a)*r);b.rotation.y=k;d.m.add(b);}d.m.position.set(d[0],0,d[1]);});
var DIRT=[];for(var i=0;i<48;i++){var m=box(0.1,0.1,0.1,i%2?0x8b5a2b:0xa36b38);m.visible=false;scene.add(m);DIRT.push(m);}
function digs(t){DIRT.forEach(function(m){m.visible=false;});DIG.forEach(function(d,i){var k=S(t,d[2]+0.05,d[3]);d.h.visible=k>0.02;d.h.scale.setScalar(Math.max(0.01,k));d.m.visible=k>0.02&&t<44;d.m.scale.setScalar(Math.max(0.01,k*(1-S(t,43.4,44))));
  var f=back(lin(t,41.42+i*0.5,41.8+i*0.5));d.f.visible=f>0.02;d.f.scale.setScalar(Math.max(0.01,f));
  DIRT.forEach(function(m,j){if(j%4!==i)return;var per=0.55,q=((t-d[2])/per+j/48)%1,t0=t-q*per;if(t0<d[2]||t0>d[3])return;var a=PI+(rnd(j)-0.5)*1.5,v=1.1+rnd(j+9),f=q*per*1.5;m.visible=true;m.position.set(d[0]+Math.sin(a)*v*f,Math.max(0.18,0.25+(2.6+rnd(j+3))*f-4.9*f*f),d[1]+Math.cos(a)*v*f);m.rotation.set(t*6+j,t*5,0);});});}
// ----- ponte e túnel -----
var BRI=new THREE.Group(),TUN=new THREE.Group();scene.add(BRI);scene.add(TUN);BRI.position.set(0,0.16,OZ);TUN.position.set(0,0.16,OZ);
function hum(z){var u=Math.abs(z-OZ)/1.15;return u>=1?0:0.5*0.5*(1+Math.cos(PI*u));}
(function(){for(var i=0;i<14;i++){var z=-1.15+(i+0.5)*2.3/14,y0=hum(OZ+z-0.08),y1=hum(OZ+z+0.08),b=box(0.95,0.07,0.185,i%2?0xffd23f:0xff8a3d);b.position.set(0,(y0+y1)/2-0.02,z);b.rotation.x=-Math.atan2(y1-y0,0.16);BRI.add(b);
  if(i%2===0)[-0.5,0.5].forEach(function(x){var p=box(0.07,0.3,0.07,0xe0484f);p.position.set(x,(y0+y1)/2+0.12,z);BRI.add(p);});}
 [-0.5,0.5].forEach(function(x){for(var i=0;i<10;i++){var z=-1.0+i*0.2,y=hum(OZ+z+0.1),y2=hum(OZ+z+0.2),y3=hum(OZ+z),b=box(0.06,0.06,0.23,0xffffff);b.position.set(x,y+0.28,z+0.1);b.rotation.x=-Math.atan2(y2-y3,0.2);BRI.add(b);}});
 // túnel listrado
 for(var k=0;k<6;k++){var c=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.62,0.36,28,1,true,-PI/2,PI),new THREE.MeshStandardMaterial({color:col([0xa66bff,0xffd23f][k%2]),side:THREE.DoubleSide,roughness:0.5}));c.rotation.x=-PI/2;c.rotation.y=0;c.position.set(0,0,-0.9+k*0.36);c.castShadow=true;TUN.add(c);}
 [-1.08,1.08].forEach(function(z){var r=new THREE.Mesh(new THREE.TorusGeometry(0.62,0.08,10,30,PI),mat(0xff4f9a));r.position.z=z;r.castShadow=true;TUN.add(r);});
 var e=[-0.22,0.22];e.forEach(function(x){var w=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,12),mat(0xffffff));w.position.set(x,0.76,0.98);TUN.add(w);var q=new THREE.Mesh(new THREE.SphereGeometry(0.07,12,10),mat(0x222222));q.position.set(x,0.77,1.1);TUN.add(q);});})();
// ----- tacos e bolinhas -----
var CC2={leo:0x2f7de0,bia:0xff4f9a,teo:0xff8a1f,duda:0x22c07a},CLB={},BAL={};
NM.forEach(function(n){var g=new THREE.Group();g.position.set(0,-0.68,0);var s=new THREE.Mesh(new THREE.CylinderGeometry(0.055,0.055,1.15,10),mat(0xe9edf2));s.position.y=-0.5;s.castShadow=true;g.add(s);var gr=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.075,0.35,10),mat(0x2b2f3a));gr.position.y=-0.02;g.add(gr);var h=box(0.5,0.26,0.2,CC2[n]);h.position.y=-1.1;g.add(h);KIDS[n].aR.e.add(g);CLB[n]=g;
 var b=new THREE.Group(),q=new THREE.Mesh(new THREE.SphereGeometry(0.16,22,16),mat(CC2[n],{roughness:0.3}));q.castShadow=true;b.add(q);var r=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.025,8,28),mat(0xffffff));b.add(r);scene.add(b);BAL[n]=b;});
var DB=(function(){var b=new THREE.Group(),q=new THREE.Mesh(new THREE.SphereGeometry(0.16,22,16),mat(0xffd23f,{roughness:0.3}));q.castShadow=true;b.add(q);var r=new THREE.Mesh(new THREE.TorusGeometry(0.16,0.025,8,28),mat(0xe0303f));b.add(r);scene.add(b);return b;})();
var WCL={leo:[[0.0,10.0],[43.3,47.6]],bia:[[21.2,27.0],[43.3,47.6]],teo:[[27.2,30.6],[43.3,47.6]],duda:[[43.3,47.6]]};
// z da bolinha por tempo
function kf(K,t){if(t<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(t<=K[i][0])return lerp(K[i-1][1],K[i][1],(t-K[i-1][0])/(K[i][0]-K[i-1][0]));return K[K.length-1][1];}
function smk(K,t){return (kf(K,t-0.12)+2*kf(K,t)+kf(K,t+0.12))/4;}
var KL=[[4.15,BALLZ],[5.2,-1.75],[6.4,-1.35],[7.5,OZ-0.05],[7.9,OZ+0.05],[8.7,1.1],[9.2,MH[1]]],KB=[[22.95,BALLZ],[23.7,-1.5],[24.2,-1.1],[25.2,0.1],[25.75,0.95],[26.2,MH[1]]];
var R0=GY+0.17,HT=29.05,CT=33.35;
function put(b,x,y,z,s){b.visible=s>0.02;b.position.set(x,y,z);b.scale.setScalar(Math.max(0.01,s));}
function sink(t,t0){return Math.max(0,t-t0);}
function balls(t){
 // Léo
 var z=smk(KL,t),s=1,y=R0+(t<10?hum(z)*1:0);if(t>9.25)y=R0-1.6*sink(t,9.25);put(BAL.leo,0,y,z,t<9.5?1:0);BAL.leo.rotation.x=z/0.16;
 z=smk(KB,t);y=R0;if(t>26.22)y=R0-1.6*sink(t,26.22);put(BAL.bia,0,y,z,t>20.9&&t<26.5?1:0);BAL.bia.rotation.x=z/0.16;
 // Teo: voa, sobe, o Pipoca pega
 if(t>27.3&&t<HT)put(BAL.teo,0,R0,BALLZ,back(lin(t,27.3,27.6)));
 else if(t<CT){var u=(t-HT)/(CT-HT);put(BAL.teo,0,lerp(R0,1.5,u)+3.9*4*u*(1-u),lerp(BALLZ,1.7,u),t>HT?1:0);BAL.teo.rotation.set(t*9,t*4,0);}
 else if(t<36.9){var p=dogPt(0,-0.12,0.5);put(BAL.teo,p.x,p.y,p.z,1);}
 else if(t<37.15){var q=lin(t,36.9,37.15);put(BAL.teo,DIG[0][0],lerp(0.65,0.1,q*q),DIG[0][1],1);}else put(BAL.teo,0,0,0,0);
 // rodada final: cada um no seu buraco
 if(t>43.2){[['leo',DIG[1],0],['bia',DIG[0],0.35],['teo',DIG[3],0.5],['duda',DIG[2],0.15]].forEach(function(e){var n=e[0],h=e[1],f=FIN[n],z0=f[1]+0.5,t0=T.HIT+e[2],L=h[1]-z0,D=L*0.62,u=lin(t,t0,t0+D),k=1-Math.pow(1-u,1.5),yy=R0;if(t>t0+D)yy=R0-1.6*(t-t0-D);put(BAL[n],lerp(f[0],h[0],k),yy,lerp(z0,h[1],k),t<t0+D+0.3?back(lin(t,43.6,43.9)):0);BAL[n].rotation.x=k*L/0.16;});}
 var dz=kf([[47.3,0.1],[50.1,MH[1]]],t);put(DB,0,R0-(t>50.12?1.6*(t-50.12):0),dz,t>46.9&&t<50.4?back(lin(t,46.9,47.2)):0);DB.rotation.x=dz/0.16;}
// ----- crianças -----
var _c0=clipAt;stateOf=function(n,t){var s=_c0(TL[n],t);s.y=(s.y||0)+GY;return s;};
function grip(th,ex){var A={aLx:-th,aRx:-th,aLz:0.42,aRz:-0.36,eL:-0.02,eR:-0.02};if(ex)for(var k in ex)A[k]=ex[k];return A;}
function putt(t0,big){return function(t){var b=S(t,t0-(big?0.9:0.55),t0-0.15),h=ez(lin(t,t0-0.12,t0+0.14)),e=S(t,t0+0.6,t0+1.0);var th=0.36-(big?1.5:0.62)*b+(big?3.3:1.1)*h;if(!big)th-=0.5*e;
  return {face:t<t0?'focus':'happy',pitch:0.1*(1-h),yaw:0,y:(big?0.14*Math.sin(PI*lin(t,t0,t0+0.4)):0)+0.03*b,A:grip(th,{hx:t>t0&&big?-0.35:0.15*(1-h)})};};}
// braços: ombro para trás levanta o taco (não entra no chão)
var AIMP=function(t){return {face:'focus',pitch:0.1,roll:0.03*Math.sin(t*4),A:grip(0.36+0.05*Math.sin(t*5),{hx:0.12})};};
var WATCH=function(t){return {face:'happy',A:{aLx:-1.1,aRx:-1.1,aLz:0.25,aRz:-0.25,eL:-1.1,eR:-1.1,hx:0.16}};};
var ROLLA=function(t){var a=t*2*PI/BT*0.75;return {face:'happy',y:0.07*Math.abs(Math.sin(PI*t/BT)),roll:0.07*Math.sin(PI*t/BT),A:{aLx:-1.15+0.28*Math.sin(a),aRx:-1.15-0.28*Math.sin(a),aLz:0.42,aRz:-0.42,eL:-1.0+0.3*Math.cos(a),eR:-1.0-0.3*Math.cos(a)}};};
var WIN=function(t){return {face:'happy',y:0.17*Math.abs(Math.sin(t*7)),A:{aLx:-2.8,aRx:-2.8,aLz:-0.3+0.12*Math.sin(t*9),aRz:0.3+0.12*Math.sin(t*9),eL:-0.1,eR:-0.1}};};
var SEEK=function(t){return {face:'search',A:{aRx:-1.95,aRz:-0.35,eR:-1.75,aLx:-0.7,aLz:0.4,eL:-1.1,hz:0.12*Math.sin(t*2.5)}};};
var SKY=function(t){var u=lin(t,HT,CT);return {face:'wow',A:{aRx:-2.2-0.3*Math.sin(PI*u),eR:-0.1,aLx:-0.7,eL:-0.9,hx:-0.42*Math.sin(PI*Math.min(1,u*1.05))}};};
var WOWP={face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}};
function gy(n){return P0[n][0]<0?0.6:-0.6;}
function toH(n){return yawTo(P0[n],[0,1.2])*0.85;}
NM.forEach(function(n,i){var st=n==='leo'?TEE:P0[n],o=trk(st,n==='leo'?0:gy(n)),G=gy(n);TL[n]=o.c;function dn(a,b,s){o.act(a,b,'dance',{st:s});}
 if(n==='leo'){o.act(0,0.9,'none',function(t){return {face:'happy',A:grip(0.5)};});o.act(0.9,3.5,'none',AIMP);o.act(3.5,5.7,'none',putt(4.15));o.act(5.7,9.2,'none',function(t){return {face:'focus',pitch:0.12,A:grip(0.95,{hx:0.12})};});o.act(9.22,9.95,'none',WIN);o.go(10.0,11.6,[[-1.1,-2.5],P0.leo],G,'walk');}
 else{o.act(0.1,3.4,'none',WATCH,toH(n));o.act(3.5,4.4,'none',WOWP);o.act(4.5,9.2,'none',WATCH,yawTo(P0[n],[0,0.6])*0.9);o.act(9.22,11.6,'none',WIN,G);}
 o.act(12.0,15.1,'none',ROLLA,G);dn(15.2,17.7,STY[n]);o.act(17.8,20.75,'none',ROLLA,G);
 if(n==='bia'){o.c.length=o.c.length;o.t=20.9;o.p=TEE;o.y=0;o.act(20.9,22.3,'none',AIMP);o.act(22.3,24.2,'none',putt(22.95));o.act(24.2,26.2,'none',function(t){return {face:'search',pitch:0.12,A:grip(0.95,{hx:0.12})};});o.act(26.22,26.95,'none',WIN);o.go(27.0,28.4,[[-1.15,-2.4],[-1.0,-0.1],P0.bia],toH('bia'),'walk');}
 else{o.act(20.9,23.6,'none',WATCH,yawTo(P0[n],[0,-0.6])*0.95);o.act(23.7,25.6,'none',SEEK);o.act(26.22,n==='teo'?26.8:27.9,'none',WIN,G);}
 if(n==='teo'){o.go(26.85,28.1,[[1.1,-2.6],TEE],0,'walk');o.act(28.1,30.2,'none',putt(HT,true));o.act(30.2,CT,'none',SKY);}
 else{o.act(28.45,29.0,'none',WATCH,yawTo(P0[n],TEE)*0.6);o.act(29.05,CT,'none',SKY,G);}
 o.act(CT+0.02,34.1,'none',WIN);if(n==='teo')o.go(34.1,35.2,[[1.1,-2.5],P0.teo],G,'walk');
 o.act(n==='teo'?35.2:34.15,36.75,'none',function(t){return ext({yaw:G*0.6+0.9*Math.sin((t-34.1)*2.6+i*1.4)},SEEK,t);});
 o.act(36.8,38.85,'none',WOWP,yawTo(P0[n],DIG[0]));
 o.act(38.9,41.2,'none',function(t){var q=t<39.6?DIG[1]:t<40.35?DIG[2]:DIG[3];return {yaw:yawTo(P0[n],q),face:'wow',A:{aRx:-1.45,eR:-0.05,aLx:-0.8,aLz:0.2,eL:-1.2}};});
 o.act(41.4,T.ROW,'none',WIN,G);o.go(T.ROW,44.2,[n==='bia'?[-0.75,-0.6]:n==='duda'?[1.7,-0.5]:FIN[n],FIN[n]],0,'walk');
 o.act(44.2,T.HIT-0.7,'none',AIMP);var h0=T.HIT+{leo:0,bia:0.35,teo:0.5,duda:0.15}[n];o.act(T.HIT-0.7,h0+0.9,'none',putt(h0));o.act(h0+0.9,47.0,'none',{face:'focus',A:grip(0.7)});o.act(47.0,T.WAVE,'none',WIN);
 o.c.push(cust(T.WAVE,END+2,function(t){return {p:FIN[n],yaw:0,pose:'wave',b:t/BT+(i%2)*0.5,face:(Math.floor(t*1.1+i*0.5)%3)?'happy':'tongue'};}));});
// ----- Pipoca -----
var d=trk(DF,0.2,{idle:'sit',walk:'dwalk'});
d.act(0.7,1.6,'bark');d.turn(2.0,yawTo(DF,MH));d.act(2.2,3.4,'sniff');d.act(3.5,9.1,'sit',{tailF:30},PI+0.5);d.act(9.2,11.2,'party',{},0.1);
function rollD(a,b,x0,dx){d.c.push(cust(a,b,function(t,u){var r=2*PI*ez(u)*(dx<0?1:-1)*-1,w=Math.abs(Math.sin(r/2));return {p:[lerp(x0,x0+dx,ez(u)),DF[1]],yaw:0,pose:'stand',roll:r,y:0.75*w*w,legs:[0.4*Math.sin(t*12)*w,-0.4*Math.sin(t*12)*w,-0.4*w,0.4*w]};}));d.t=b;d.p=[x0+dx,DF[1]];d.y=0;}
d.turn(11.5,0);d.wait(12.1);rollD(12.1,13.3,1.0,-2.0);rollD(13.55,14.75,-1.0,2.0);d.act(15.2,17.6,'party');d.wait(17.85);rollD(17.85,19.05,1.0,-2.0);rollD(19.3,20.5,-1.0,2.0);
d.act(20.9,23.6,'sit',{tailF:30},PI+0.5);d.go(23.7,24.5,[[0.95,1.35]],yawTo([0.95,1.35],[0,0.6]),'dwalk');d.act(24.5,25.5,'sniff');d.act(25.6,26.15,'bark');d.act(26.22,28.0,'party');
d.turn(28.2,PI);d.act(28.4,HT,'sit',{hx:-0.1});d.act(HT+0.1,30.6,'bark');
d.go(30.7,31.5,[[-0.5,1.9]],PI,'drun');d.go(31.5,32.3,[[0.5,1.9]],PI,'drun');d.go(32.3,32.85,[[0,1.95]],PI,'drun');
d.c.push(cust(32.85,33.9,function(t){var j=lin(t,33.0,33.85),k=Math.sin(PI*j);return {p:[0,1.95+0.1*j],yaw:PI,pose:'stand',pitch:-0.75*k,y:1.15*4*j*(1-j)*0.8,legs:[-0.9*k,-0.9*k,0.8*k,0.8*k],tailF:44};}));d.t=33.9;d.p=[0,2.05];
d.turn(33.95,0);d.act(34.2,35.0,'sit',{hz:0.3});d.go(35.1,36.5,[[-0.9,1.9],[-0.62,1.12]],PI,'dwalk');
function digP(a,b){d.act(a,b,'none',function(t){return {pitch:0.28,y:0.05+0.03*Math.sin(t*30),legs:[-0.6+0.7*Math.sin(t*26),-0.6-0.7*Math.sin(t*26),0.1,0.1],hx:0.35,tailF:40};});}
digP(36.7,38.6);d.go(38.62,38.95,[[-1.6,2.05]],PI,'drun');digP(38.96,39.45);d.go(39.46,39.8,[[1.6,2.05]],PI,'drun');digP(39.81,40.2);d.go(40.21,40.5,[[0.72,1.12]],PI,'drun');digP(40.51,41.0);
d.go(41.1,41.8,[[0.95,1.9],DF],0,'dwalk');d.act(41.9,43.8,'party');d.act(44.2,46.6,'sit',{tailF:34},PI+0.6);
d.go(46.6,47.25,[[1.15,0.9],[0.4,-0.55],[0,-0.6]],0,'drun');
d.c.push(cust(47.3,50.1,function(t){return {p:[0,kf([[47.3,0.1],[50.1,MH[1]]],t)-0.72],yaw:0,pose:'sniff',tailF:40};}));d.t=50.1;d.p=[0,MH[1]-0.72];d.y=0;
d.act(50.12,50.6,'bark');d.act(50.6,END+2,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.65});DG=d.c;
dogState=function(t){var s=_c0(DG,t);s.y=(s.y||0)+GY;return s;};
EXTRA=function(t){digs(t);balls(t);
 var b=1-S(t,20.6,20.85);BRI.visible=b>0.02;BRI.scale.setScalar(Math.max(0.01,b));var u=back(lin(t,20.95,21.35))*(1-S(t,27.4,27.75));TUN.visible=u>0.02;TUN.scale.setScalar(Math.max(0.01,u));
 TUN.scale.x*=1+0.05*Math.sin(t*9)*(t>24.2&&t<25.6?1:0);
 NM.forEach(function(n){var k=0;WCL[n].forEach(function(w){k=Math.max(k,(w[0]===0?1:S(t,w[0],w[0]+0.2))*(1-S(t,w[1]-0.2,w[1])));});if(n==='bia'&&t>20.88&&t<21.5)k=1;CLB[n].visible=k>0.02;CLB[n].scale.setScalar(Math.max(0.01,k));});
 var fk=1-S(t,46.2,46.6);FM.visible=fk>0.02;FM.scale.setScalar(Math.max(0.01,fk));[FM].concat(DIG.map(function(d){return d.f;})).forEach(function(f,i){f.f.rotation.y=0.35*Math.sin(t*3+i);});};
BURST=[[9.25,[0,1.7],1.2],[26.22,[0,1.7],1.2],[47.0,[0,0.8],1.6],[50.15,[0,1.8],1.4]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.35),V(p[0]+0.6,0,p[1]+0.35),V(p[0]-0.6,0,p[1]+0.35),V(p[0]+0.6,0,p[1]-0.35),V(p[0]-0.5,h||2.65,p[1]),V(p[0]+0.5,h||2.65,p[1])];}
var PB=[];NM.forEach(function(n){PB=PB.concat(PK(P0[n]));});var PA=PB.concat(PK(TEE),PK([1.0,2.45],1.1),PK([-1.0,2.45],0.9)),PSK=PA.concat([V(0,4.9,-0.8)]),PRW=[];NM.forEach(function(n){PRW=PRW.concat(PK(FIN[n]));});PRW=PRW.concat([V(-2.05,0.1,2.2),V(2.05,0.1,2.2),V(-2.45,2,-1.6),V(2.45,2,-1.6)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.05,low:1});};}
var FL=function(){return fit(PRW.concat(PK(DF,1.3)),0,22,44,{l:0.03,t:0.39,b:0.05,low:1});};
SH=[[0,3.45,CA(-16,-6,30,34,0,3.45,PA)],[3.45,6.3,CA(12,8,26,28,3.45,6.3,PA)],[6.3,9.1,CA(-20,-12,38,36,6.3,9.1,PA)],[9.1,12.0,CA(6,0,30,30,9.1,12,PA)],[12.0,15.1,CA(-12,10,44,40,12,15.1,PA)],[15.1,17.8,CA(14,8,28,28,15.1,17.8,PA)],[17.8,20.88,CA(-8,8,34,40,17.8,20.88,PA)],
 [20.88,23.6,CA(-14,-8,30,32,20.88,23.6,PA)],[23.6,26.1,CA(18,10,34,36,23.6,26.1,PA)],[26.1,28.3,CA(-6,0,30,30,26.1,28.3,PA)],[28.3,33.95,CA(-10,6,18,18,28.3,33.95,PSK)],[33.95,36.65,CA(12,4,32,34,33.95,36.65,PA)],[36.65,38.9,CA(-16,-10,40,40,36.65,38.9,PA)],[38.9,41.3,CA(0,0,46,46,38.9,41.3,PA)],[41.3,44.2,CA(10,0,34,34,41.3,44.2,PA)],
 [44.2,47.0,CA(-10,0,36,34,44.2,47,PRW.concat(PK(DF,1.1)))],[47.0,49.0,function(t){return mixCam(CA(0,0,34,34,0,1,PRW.concat(PK(DF,1.1)))(t),FL(),ez(lin(t,47.2,48.8)));}],[49.0,END+2,FL]];
EV=[];
