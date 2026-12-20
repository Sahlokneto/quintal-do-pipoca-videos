// ===== Quebra-Pote — vídeo 108 (toada de boi, história cantada; tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var END=58.4,T={BRK:48.44,HAT:49.45,ROW:50.6,DANCE:51.6,WAVE:53.7,END:END},NM=['leo','bia','teo','duda'];
var BT=60/107.3,PZ=0.3,PY=3.22,X0=[0,-0.95];
var P0={leo:[-1.62,-1.05],bia:[-1.5,1.15],teo:[1.62,-1.05],duda:[1.5,1.15]};
var FIN={leo:[-1.8,0.1],bia:[-0.62,-0.75],teo:[0.62,-0.75],duda:[1.8,0.1]},DF=[0,2.1];
// ----- varal com bandeirinhas -----
var POT=new THREE.Group();scene.add(POT);
(function(){[-2.35,2.35].forEach(function(x){var p=box(0.16,4.2,0.16,0xfff3d6);p.position.set(x,2.1,PZ);scene.add(p);for(var i=0;i<6;i++){var r=box(0.18,0.22,0.18,i%2?0xff4f5f:0x3f9cff);r.position.set(x,0.35+i*0.66,PZ);scene.add(r);}
  var b=new THREE.Mesh(new THREE.SphereGeometry(0.17,16,12),mat(0xffd23f));b.position.set(x,4.27,PZ);scene.add(b);});
 function rp(x){return 4.07-0.16*(1-Math.pow(x/2.35,2));}
 for(var i=0;i<16;i++){var x0=-2.35+i*4.7/16,x1=x0+4.7/16,a=V(x0,rp(x0),PZ),b=V(x1,rp(x1),PZ),m=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,a.distanceTo(b)+0.01,6),mat(0x8b5a2b));m.position.copy(a).add(b).multiplyScalar(0.5);m.quaternion.setFromUnitVectors(V(0,1,0),b.clone().sub(a).normalize());scene.add(m);
  if(i!==7&&i!==8){var s=new THREE.Shape();s.moveTo(-0.13,0);s.lineTo(0.13,0);s.lineTo(0.13,-0.34);s.lineTo(0,-0.22);s.lineTo(-0.13,-0.34);s.closePath();var f=new THREE.Mesh(new THREE.ShapeGeometry(s),new THREE.MeshStandardMaterial({color:col([0xff4f9a,0xffd23f,0x34d399,0x2f9cff,0xff8a1f,0xa66bff][i%6]),side:THREE.DoubleSide,roughness:0.8}));f.position.set((x0+x1)/2,rp((x0+x1)/2)-0.02,PZ+0.01);f.castShadow=true;scene.add(f);}}})();
// ----- pote: duas metades de barro com franjas coloridas; pendurado do ponto (0,3.64) -----
var HY=3.91,PL=HY-PY;POT.position.set(0,HY,PZ);
var strg=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,PL-0.3,8),mat(0x8b5a2b));strg.position.y=-(PL-0.3)/2;POT.add(strg);
function halfPot(up){var g=new THREE.Group(),th=up?[0,PI/2]:[PI/2,PI/2];
 var m=new THREE.Mesh(new THREE.SphereGeometry(0.47,30,14,0,2*PI,th[0],th[1]),new THREE.MeshStandardMaterial({color:col(0xd9703a),roughness:0.6,side:THREE.DoubleSide}));m.castShadow=true;g.add(m);
 var cs=up?[[0.1,0xffd23f],[0.25,0xff4f9a]]:[[-0.07,0x34d399],[-0.22,0x2f9cff]];cs.forEach(function(c){var r=Math.sqrt(0.47*0.47-c[0]*c[0]);for(var i=0;i<22;i++){var a=i*2*PI/22,f=box(0.1,0.13,0.04,i%2?c[1]:0xffffff);f.position.set(Math.sin(a)*(r+0.02),c[0],Math.cos(a)*(r+0.02));f.rotation.y=a;f.castShadow=false;g.add(f);}});
 if(up){var n=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.16,0.16,20),mat(0xc25c2a));n.position.y=0.49;g.add(n);var rm=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.045,8,24),mat(0xffd23f));rm.rotation.x=PI/2;rm.position.y=0.57;g.add(rm);}
 scene.add(g);return g;}
var HU=halfPot(true),HL=halfPot(false);
// rachaduras (aparecem no CRAC)
var CRK=(function(){var g=new THREE.Group();[[[-0.28,0.1],[-0.12,0.0],[-0.2,-0.12],[0.0,-0.2]],[[0.05,0.22],[0.14,0.05],[0.05,-0.05],[0.22,-0.18]]].forEach(function(L,k){var q=new THREE.Group();for(var i=0;i<3;i++){var a=L[i],b=L[i+1],d=Math.hypot(b[0]-a[0],b[1]-a[1]),m=new THREE.Mesh(new THREE.BoxGeometry(d+0.03,0.045,0.02),new THREE.MeshBasicMaterial({color:0x3a1a10}));var x=(a[0]+b[0])/2,y=(a[1]+b[1])/2;m.position.set(x,y,Math.sqrt(0.47*0.47-x*x-y*y)+0.06);m.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0]);q.add(m);}g.add(q);});scene.add(g);return g;})();
var SWG=[[2.0,0.12,2.6],[5.4,0.22,4.2],[17.0,0.1,2],[26.0,0.12,2.2],[33.0,0.3,3.4],[46.24,0.1,1],[46.55,0.14,1],[46.85,0.18,1]];
function swg(t){var a=0.03*Math.sin(t*2.2);SWG.forEach(function(s){if(t>s[0])a+=s[1]*Math.sin((t-s[0])*5.2)*Math.exp(-(t-s[0])*1.1/Math.max(0.6,s[2]/2));});if(t>47.7&&t<T.BRK)a+=0.06*Math.sin(t*60);return a;}
var PUL=[46.24,46.54,46.86];
function dip(t){var y=0;PUL.forEach(function(p){y=Math.max(y,S(t,p-0.06,p+0.08)*(1-S(t,p+0.1,p+0.27)));});return y;}
function potC(t){var a=swg(t),L=PL+0.1*dip(t);return V(Math.sin(a)*L,HY-Math.cos(a)*L,PZ);}
// ----- fitinha -----
var FIT=(function(){var a=[];for(var i=0;i<12;i++){var m=box(0.07,0.22,0.025,i%2?0xff4f9a:0xffd23f);scene.add(m);a.push(m);}return a;})();
function ribbon(t){var c=potC(t),a=c.clone().add(V(0,-0.45,0)),on=t>41.0&&t<T.BRK+0.9,k=S(t,41.0,41.8),hold=t>45.45&&t<T.BRK+0.05;var e=V(c.x*1.5+0.05*Math.sin(t*3),a.y-1.5*k,PZ+0.02);
 if(hold){var m=dogPt(0,-0.12,0.42);e.lerp(m,S(t,45.45,45.65));}
 if(t>=T.BRK){var f=t-T.BRK;a.y-=4*f*f;e.y=Math.max(0.12,1.3-4*f*f);a.y=Math.max(0.14,a.y);}
 FIT.forEach(function(m,i){m.visible=on;if(!on)return;var u0=i/12,u1=(i+1)/12,sg=hold?0.03:0.1;function q(u){var p=a.clone().lerp(e,u);p.x+=sg*Math.sin(u*6+t*3)*u;return p;}var p=q(u0),r=q(u1),d=r.clone().sub(p),l=d.length();m.position.copy(p).add(r).multiplyScalar(0.5);m.scale.y=Math.max(0.01,l/0.22*1.05);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());});}
// ----- surpresas: estrelinhas, balinhas embrulhadas, coraçõezinhos -----
var SUR=[];(function(){var st=new THREE.Shape();for(var j=0;j<10;j++){var q=j%2?0.07:0.16,an=j*PI/5+PI/2;st[j?'lineTo':'moveTo'](Math.cos(an)*q,Math.sin(an)*q);}st.closePath();var SG=new THREE.ExtrudeGeometry(st,{depth:0.05,bevelEnabled:false});SG.translate(0,0,-0.025);
 var CO=[0xffd23f,0xff4f9a,0x34d399,0x2f9cff,0xff8a1f,0xa66bff];for(var i=0;i<90;i++){var g;if(i%3!==1){g=new THREE.Mesh(SG,mat(i%2?0xffd23f:CO[i%6],{roughness:0.3}));}else{g=new THREE.Group();var b=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,8),mat(CO[i%6]));g.add(b);[-1,1].forEach(function(s){var c=new THREE.Mesh(new THREE.ConeGeometry(0.08,0.12,8),mat(CO[i%6]));c.rotation.z=s*PI/2;c.position.x=s*0.14;g.add(c);});}
  g.castShadow=true;g.visible=false;scene.add(g);SUR.push(g);}})();
function surp(t){SUR.forEach(function(g,i){var first=i<42,t0=first?T.BRK+rnd(i)*0.18:T.BRK+0.6+rnd(i+5)*4.6,f=t-t0;g.visible=f>0;if(f<=0)return;var a=rnd(i+11)*6.283,v=first?0.5+rnd(i+21)*1.5:0,x0=first?0:(rnd(i+31)-0.5)*4.4,z0=first?PZ:(rnd(i+41)-0.35)*3.2,y0=first?PY:6.6,vy=first?1.2+rnd(i+51)*2.4:0,gr=first?6:1.2;
  var tl=(vy+Math.sqrt(vy*vy+2*gr*(y0-0.13)))/gr,u=Math.min(f,tl),b=f>tl&&f<tl+0.3?0.22*4*((f-tl)/0.3)*(1-(f-tl)/0.3):0;g.position.set(x0+Math.sin(a)*v*u+(first?0:0.12*Math.sin(f*3+i)),Math.max(0.13,y0+vy*u-gr/2*u*u)+b,z0+Math.cos(a)*v*u);
  var w=f<tl?1:Math.max(0,1-(f-tl)*4);if(f<tl)g.rotation.set(f*3+i,f*4,f*2);else g.rotation.set(-PI/2,0,i);});}
// ----- vara com pompom (cosquinha) e vendas -----
var STK={},BFD={};['leo','bia'].forEach(function(n){var g=new THREE.Group();g.position.set(0,-0.68,0);var r=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,1.5,12),mat(0xffffff));r.position.y=-0.62;r.castShadow=true;g.add(r);for(var i=0;i<4;i++){var s=new THREE.Mesh(new THREE.CylinderGeometry(0.078,0.078,0.16,12),mat(0xff4f5f));s.position.y=-0.1-i*0.34;g.add(s);}
  for(i=0;i<16;i++){var q=V(rnd(i+2)-0.5,rnd(i+9)-0.5,rnd(i+17)-0.5).normalize(),b=new THREE.Mesh(new THREE.SphereGeometry(0.11,8,6),mat([0xffd23f,0xff4f9a,0x2f9cff,0x34d399][i%4],{roughness:0.95}));b.position.set(q.x*0.15,-1.42+q.y*0.15,q.z*0.15);g.add(b);}
  KIDS[n].aR.e.add(g);STK[n]=g;
  var h=new THREE.Group();h.position.set(0,0.48,0);var bb=box(1.04,0.24,1.0,n==='leo'?0xff4f5f:0xa66bff);h.add(bb);[-1,1].forEach(function(s){var k=box(0.2,0.4,0.06,n==='leo'?0xe0303f:0x8f52e0);k.position.set(s*0.14,-0.12,-0.54);k.rotation.z=s*0.4;h.add(k);});KIDS[n].head.add(h);BFD[n]=h;});
var WST={leo:[20.2,29.0],bia:[30.12,35.3]},WBF={leo:[21.6,28.75],bia:[30.35,34.95]};
// ----- crianças -----
var CNT=[[16.85,17.35,17.85],[40.35,40.85,41.35]];
function DNC(t){return {};}
var SPIN=function(t0,t1,y,k){return function(t){var u=lin(t,t0,t1);return {yaw:y+2*PI*k*u,face:'happy',y:0.07*Math.abs(Math.sin(PI*t/BT)),A:{aLx:-0.2,aRx:-0.2,aLz:-0.72,aRz:0.72,eL:-0.1,eR:-0.1,lL:0.3*Math.sin(PI*t/BT),lR:-0.3*Math.sin(PI*t/BT)}};};};
var COUNT=function(c){return function(t){var k=0;c.forEach(function(q,i){if(t>=q-0.1)k=i+1;});var h=0;c.forEach(function(q){h+=Math.max(0,Math.sin(PI*lin(t,q-0.08,q+0.3)));});return {face:'wow',y:0.22*h,A:{aRx:-2.5-0.2*h,eR:-0.2,aLx:-0.5-0.6*h,eL:-0.9}};};};
var SHRUG=function(t){return {face:'search',A:{aLx:-0.75,aRx:-0.75,aLz:-0.75,aRz:0.75,eL:-1.0,eR:-1.0,hz:0.16*Math.sin(t*5)}};};
var LUP=function(t){return {face:'happy',A:{aRx:-2.35,eR:-0.05,aLx:-0.4,hx:-0.28,eL:-0.6}};};
var LAUGH=function(t){return {face:'tongue',y:0.05*Math.abs(Math.sin(t*13)),roll:0.05*Math.sin(t*13),A:{aLx:-1.0,aRx:-1.0,aLz:0.35,aRz:-0.35,eL:-1.2,eR:-1.2}};};
var WIN=function(t){return {face:'happy',y:0.18*Math.abs(Math.sin(t*7)),A:{aLx:-2.8,aRx:-2.8,aLz:-0.35+0.15*Math.sin(t*9),aRz:0.35+0.15*Math.sin(t*9),eL:-0.1,eR:-0.1,hx:-0.15}};};
function gy(n){return P0[n][0]<0?0.55:-0.55;}
function cy(n){return yawTo(P0[n],[0,PZ-0.3]);}
var K0={leo:[-1.5,-4.4],bia:[-0.5,-5.6],teo:[1.5,-4.4],duda:[0.5,-5.6]};
function hold2(th){return {aLx:-th,aRx:-th,aLz:0.34,aRz:-0.30,eL:-0.05,eR:-0.02};}
NM.forEach(function(n,i){var o=trk(K0[n],0);TL[n]=o.c;var G=gy(n);function dn(a,b,st){o.act(a,b,'dance',{st:st});}
 o.go(0.02+0.06*i,1.9,n==='bia'?[[-0.5,-1.6],[-0.6,0.2],P0.bia]:n==='duda'?[[0.5,-1.6],[0.6,0.2],P0.duda]:[P0[n]],G,'run');
 o.act(2.0,5.0,'none',LUP,(n==='bia'||n==='duda')?PI+(n==='bia'?-0.9:0.9):G);
 o.act(5.3,7.6,'none',WIN,G);dn(7.7,11.9,STY[n]);
 o.turn(12.0,G*0.4);o.act(12.22,16.1,'none',SPIN(12.22,16.1,o.y,4));o.act(16.5,18.1,'none',COUNT(CNT[0]));o.act(18.15,19.2,'none',n==='leo'?{face:'happy',A:{aRx:-2.9,eR:-0.05,aLx:-0.2},y:0.1}:SHRUG);
 if(n==='leo'){
  o.go(19.3,20.4,[X0],0,'walk');o.act(20.45,21.2,'none',function(t){return {face:'happy',A:hold2(1.9)};});
  o.act(21.2,23.3,'none',function(t){var k=S(t,21.2,21.5)*(1-S(t,22.4,22.8));return {face:'happy',A:{aLx:lerp(-1.9,-2.35,k),aRx:lerp(-1.9,-2.0,k),aLz:0.34,aRz:-0.3,eL:lerp(-0.05,-1.2,k),eR:-0.05}};});
  o.act(23.4,25.0,'none',function(t,u){return {yaw:2*PI*1.0*ez(u)+PI/2*0.0,face:'happy',roll:0.08*Math.sin(t*6),A:hold2(2.5)};});
  // bate no vento, olhando para a câmera, longe do pote
  o.act(25.05,27.0,'none',function(t){var k=ez(lin(t,25.3,25.55)),r=ez(lin(t,25.9,26.3)),k2=ez(lin(t,26.4,26.6));var th=2.75-1.75*k+1.7*r-1.75*k2;return {yaw:0.62-0.35*r,face:'happy',roll:0.1*Math.sin(t*5),pitch:0.12*(k-r+k2),A:hold2(th)};},0.62);
  // cosquinha na barriga do Teo
  o.c.push(cust(27.0,28.7,function(t){var q=S(t,27.0,27.35);return {p:L2(X0,[0.12,-0.98],q),yaw:lerp(0.27,1.5,q),pose:'none',face:'happy',A:ext(hold2(lerp(1.0,1.38,q)+0.05*Math.sin(t*24)),{}) ,roll:0.02*Math.sin(t*20)};}));o.t=28.7;o.p=[0.12,-0.98];o.y=1.5;
  o.act(28.7,29.0,'none',{face:'wow',A:hold2(1.0)});o.go(29.05,30.0,[[-0.5,-1.4],P0.leo],G,'walk');
 }else if(n==='teo'){o.act(19.4,21.4,'clap');o.act(21.5,25.2,'none',function(t){return {face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}};});o.act(25.3,26.9,'none',LAUGH);
  o.act(27.1,28.7,'none',function(t){var w=Math.sin(t*22);return {face:'tongue',y:0.06*Math.abs(w),roll:0.10*w,A:{aLx:-2.6,aRx:-2.6,aLz:-0.5+0.15*w,aRz:0.5+0.15*w,eL:-0.4,eR:-0.4,hz:0.12*w,lL:-0.35*Math.max(0,w),lR:-0.35*Math.max(0,-w)}};},-1.1);o.act(28.8,30.0,'none',LAUGH,G);
 }else{o.act(19.4,21.4,'clap');o.act(21.5,25.2,'none',function(t){return {face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}};},cy(n)*0.75);o.act(25.3,n==='bia'?28.3:30.0,'none',LAUGH);}
 if(n==='bia'){o.go(28.6,30.0,[[-0.95,0.2],[-0.35,-0.5],X0],0,'walk');o.act(30.05,30.75,'none',function(t){return {face:'happy',A:hold2(1.9)};});
  o.act(30.8,32.1,'none',function(t,u){return {yaw:4*PI*ez(u),face:'tongue',roll:0.08*Math.sin(t*7),A:hold2(2.6)};});
  o.act(32.1,33.15,'none',function(t){var k=ez(lin(t,32.45,32.7));return {face:'tongue',pitch:0.16*k,roll:0.05*Math.sin(t*6),yaw:0.5*k,A:hold2(2.85-1.75*k)};});
  o.c.push(cust(33.15,33.95,function(t,u){return {p:X0,yaw:0.5+(2*PI-0.5)*ez(u),pose:'none',face:'wow',roll:0.18*Math.sin(u*9),A:hold2(lerp(1.1,2.65,Math.min(1,u*3.5)))};}));
  o.c.push(cust(33.95,35.45,function(t){var k=ez(lin(t,33.95,34.2)),b=Math.max(0,Math.sin(PI*lin(t,34.2,34.45)))*0.14;return {p:X0,yaw:0,pose:'none',face:t<34.5?'wow':'tongue',y:GROUND_Y*k+b,A:{lL:-PI/2*k,lR:-PI/2*k,aLx:lerp(-2.2,-0.5,k),aRx:lerp(-2.2,-0.9,k),aLz:-0.4*k,aRz:0.3*k,eL:-0.3,eR:-0.3,hz:0.2*Math.sin(t*6)}};}));
  o.c.push(cust(35.45,35.75,function(t,u){return {p:X0,yaw:0,pose:'none',face:'happy',y:GROUND_Y*(1-ez(u)),A:{lL:-PI/2*(1-u),lR:-PI/2*(1-u),aLx:-0.5,aRx:-0.5}};}));o.t=35.75;o.p=X0;o.y=0;
  o.act(35.78,38.4,'none',SPIN(35.78,38.4,0,3));o.go(38.5,39.9,[[-0.5,0.3],P0.bia],G,'walk');}
 else{o.act(30.1,32.2,'clap',{},cy(n)*0.8);o.act(32.3,33.9,'none',{face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}});o.act(34.0,35.5,'none',LAUGH);o.turn(35.5,G*0.4);o.act(35.78,39.6,'none',SPIN(35.78,39.6,o.y,4),G*0.4);}
 o.act(40.0,41.55,'none',COUNT(CNT[1]));o.act(41.6,42.75,'none',SHRUG);
 o.act(42.85,45.0,'none',function(t){return {face:'search',A:{aRx:-1.9,aRz:-0.35,eR:-1.75,aLx:-0.75,aLz:0.5,eL:-1.1,hz:0.12*Math.sin(t*2.5)}};},cy(n));
 o.act(45.1,47.7,'none',function(t){return {face:'focus',A:{aLx:-1.2,aRx:-1.2,aLz:0.2,aRz:-0.2,eL:-1.0-0.4*dip(t),eR:-1.0-0.4*dip(t)},pitch:0.12-0.14*dip(t)};});
 o.act(47.72,48.44,'none',{face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75,hx:-0.15}});
 o.act(48.46,T.ROW,'none',WIN,G);o.go(T.ROW,T.DANCE,[FIN[n]],0,'run');dn(T.DANCE+0.05,T.WAVE,(STY[n]+2)%4);
 o.c.push(cust(T.WAVE,END+2,function(t){return {p:FIN[n],yaw:0,pose:'wave',b:t/BT+(i%2)*0.5,face:(Math.floor(t*1.1+i*0.5)%3)?'happy':'tongue'};}));});
// ----- Pipoca -----
var d=trk([0,-3.4],0,{idle:'sit',walk:'dwalk'}),DR=[0,0.98];
d.go(0.3,2.2,[[0,-1],[0,1.2],DF],0,'drun');d.turn(2.3,PI);d.act(2.6,4.9,'bark');d.turn(5.0,0);d.act(5.3,9.6,'party');
d.act(9.8,12.0,'sit');d.act(12.22,16.1,'drun',SPIN2(12.22,16.1,5));d.act(16.8,18.1,'bark');d.act(18.2,19.2,'sit',{hz:0.35});
d.act(19.4,24.9,'sit',{tailF:34},0.4);d.act(25.6,26.6,'bark',{},PI);d.turn(26.8,0.3);d.act(27.3,28.6,'party');d.act(28.8,32.2,'sit');d.act(33.2,33.9,'bark',{},PI*0.9);d.act(34.2,35.4,'party',{},0);
d.act(35.78,39.6,'drun',SPIN2(35.78,39.6,5));d.act(40.3,41.5,'bark');
d.turn(41.7,PI);d.act(42.0,43.1,'sit',{hx:-0.45,tailF:34});d.go(43.2,44.5,[[0.35,1.7],DR],0,'sniff');
d.c.push(cust(d.t,T.BRK,function(t){var k=ez(lin(t,44.7,45.35)),q=dip(t);return {p:DR,yaw:0,pose:'hind',lift:0.98*k-0.22*q,wig:t>45.6?0.15:0,tailF:44,hx:0.9*k-0.55*k*(1-q)};}));
d.c.push(cust(T.BRK,T.BRK+0.75,function(t,u){return {p:L2(DR,DF,ez(u)),yaw:0,pose:'stand',pitch:-1.2*(1-ez(u)),y:0.42*(1-u)+0.5*4*u*(1-u),legs:[-0.8,-0.8,0.8,0.8],tailF:44};}));d.t=T.BRK+0.75;d.p=DF;d.y=0;
d.act(T.BRK+0.8,50.0,'sit',{tailF:40,hz:0});d.act(50.0,50.5,'bark');d.act(50.6,T.WAVE,'party');d.act(T.WAVE,END+2,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.65});DG=d.c;
function SPIN2(a,b,k){return function(t){return {yaw:2*PI*k*lin(t,a,b),tailF:40};};}
var _q=new THREE.Quaternion();
EXTRA=function(t){var c=potC(t),a=swg(t);POT.rotation.z=a;strg.visible=true;strg.scale.y=(t<T.BRK?1+0.1*dip(t)/(PL-0.3):0.6);strg.position.y=-(PL-0.3)/2*strg.scale.y;
 CRK.visible=t>47.74&&t<T.BRK;CRK.children[1].visible=t>48.02;CRK.position.copy(c);CRK.rotation.z=a;
 if(t<T.BRK){[HU,HL].forEach(function(h){h.visible=true;h.position.copy(c);h.rotation.set(0,0,a);h.scale.setScalar(1);});}
 else{var f=t-T.BRK;HL.position.set(-0.25-Math.min(f,1.05)*0.5,Math.max(0.5,PY+0.8*f-4.9*f*f),PZ+1.0*Math.min(f,1.05));HL.rotation.set(0.3*Math.min(1,f),0,0.25*Math.min(1,f)*(1+Math.sin(f*7)*Math.exp(-f*2)));HL.visible=f<3;if(f>2.4)HL.scale.setScalar(Math.max(0.01,1-(f-2.4)/0.5));
  // a metade de cima vira chapéu do Pipoca
  dog.head.updateMatrixWorld(true);var hp=dog.head.localToWorld(V(0,0.2,0.02));dog.head.getWorldQuaternion(_q);var u=lin(t,T.BRK,T.HAT);HU.scale.setScalar(lerp(1,0.72,u));
  if(u<1){HU.position.set(lerp(c.x,hp.x,u),lerp(PY,hp.y,u)+1.15*4*u*(1-u),lerp(PZ,hp.z,u));HU.rotation.set(2*PI*u,0,0);}else{HU.position.copy(hp);HU.quaternion.copy(_q);}}
 ribbon(t);surp(t);
 ['leo','bia'].forEach(function(n){var k=back(lin(t,WST[n][0],WST[n][0]+0.25))*(1-S(t,WST[n][1]-0.2,WST[n][1]));STK[n].visible=k>0.02;STK[n].scale.setScalar(Math.max(0.01,k));
  k=lin(t,WBF[n][0],WBF[n][0]+0.5)*(1-S(t,WBF[n][1]-0.15,WBF[n][1]));BFD[n].visible=k>0.02;BFD[n].position.y=0.48+0.9*(1-S(t,WBF[n][0],WBF[n][0]+0.5));});};
BURST=[[T.BRK,[0,PZ],2.8],[53.6,[0,1.2],2.2]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.35),V(p[0]+0.6,0,p[1]+0.35),V(p[0]-0.6,0,p[1]+0.35),V(p[0]+0.6,0,p[1]-0.35),V(p[0]-0.5,h||2.5,p[1]),V(p[0]+0.5,h||2.5,p[1])];}
var PB=[];NM.forEach(function(n){PB=PB.concat(PK(P0[n]));});var PT=[V(-0.6,3.75,PZ),V(0.6,3.75,PZ)],PA=PB.concat(PK(DF,1.1),PT),PH=PK(X0,2.9).concat(PK(P0.teo),PK(P0.leo),PT,PK([0,1.0],0.3)),PD=PK(DR,1.9).concat(PT,PK([0,1.6],0.4),[V(-1.15,0,DR[1]),V(1.15,0,DR[1])]);
var PB2=PB.concat(PK([0,1.8],0.5),PT),PF=PK(FIN.leo).concat(PK(FIN.duda),PK(FIN.bia),PK(DF,1.5));
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.05,low:1});};}
var FL=function(){return fit(PF,0,14,44,{l:0.03,t:0.40,b:0.05,low:1});};
SH=[[0,5.2,CA(-16,0,16,20,0,5.2,PA)],[5.2,9.7,CA(18,6,26,22,5.2,9.7,PA)],[9.7,12.1,CA(-8,-4,20,20,9.7,12.1,PA)],[12.1,16.3,CA(-10,10,40,34,12.1,16.3,PA,{l:0.10,t:0.2,b:0.06,low:1})],[16.3,19.3,CA(0,0,14,14,16.3,19.3,PA)],
 [19.3,23.3,CA(-12,-4,12,11,19.3,23.3,PA)],[23.3,25.1,CA(10,4,22,20,23.3,25.1,PA)],[25.1,26.95,CA(-20,-14,16,16,25.1,26.95,PA)],[26.95,28.8,CA(-12,-6,14,14,26.95,28.8,PA)],[28.8,30.7,CA(12,6,20,18,28.8,30.7,PA)],
 [30.7,33.1,CA(16,8,14,14,30.7,33.1,PA)],[33.1,35.7,CA(-8,0,20,20,33.1,35.7,PA)],[35.7,39.9,CA(10,-10,36,42,35.7,39.9,PA,{l:0.10,t:0.2,b:0.06,low:1})],[39.9,42.8,CA(0,0,14,14,39.9,42.8,PA)],[42.8,44.7,CA(18,12,18,16,42.8,44.7,PA)],[44.7,47.7,CA(8,-4,9,9,44.7,47.7,PB2)],[47.7,48.4,CA(0,0,8,8,47.7,48.4,PB2)],
 [48.4,50.6,CA(-6,4,18,20,48.4,50.6,PA)],[50.6,53.8,function(t){return mixCam(CA(4,0,20,16,50.6,53,PA)(t),FL(),ez(lin(t,51.8,53.6)));}],[53.8,END+2,FL]];
EV=[];
