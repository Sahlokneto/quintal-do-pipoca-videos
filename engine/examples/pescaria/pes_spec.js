// ===== Pescaria no Quintal =====
makeBubs([['Pescaria no quintal!',44],['Quem pega o primeiro?',40],['Peguei um!',66],['Esse é grandão!',50],['Um sapato?!',62],['Nada pra mim...',48],
 ['Pipoca, me ajuda!',46],['Pipoca pescador!',46],['Ai, molhou!',62],['Todo mundo pescou!',42],['Qual peixe você pegaria?',38]]);
radio.visible=false;
var T={DOWN:3.4,CB:8.2,CL:12.0,CD:15.6,BOOT:18.6,CT:20.2,HELP:23.6,EDGE:24.6,JUMP:25.6,SPL:26.3,CATCH:27.8,OUT:29.4,LANDO:30.2,GIVE:31.0,SHAKE:32.6,YAY:35.4,STOW:36.8,ROW:37.8,DANCE:40.2,WAVE:55.5,END:60};
var END=T.END;
function trk(K){return function(t){if(t<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(t<K[i][0]){var u=(t-K[i-1][0])/(K[i][0]-K[i-1][0]);return lerp(K[i-1][1],K[i][1],K[i][2]?ez(u):u);}return K[K.length-1][1];};}
var C=[0,-0.2];
// ----- piscininha -----
(function(){var g=new THREE.Group();g.position.set(C[0],0,C[1]);scene.add(g);
 [[0.18,0x4a8fe7],[0.42,0xffffff]].forEach(function(r){var m=new THREE.Mesh(new THREE.TorusGeometry(1.02,0.13,10,40),mat(r[1]));m.rotation.x=PI/2;m.position.y=r[0];m.castShadow=true;g.add(m);});
 var f=new THREE.Mesh(new THREE.CylinderGeometry(1.0,1.0,0.06,40),mat(0x4a8fe7));f.position.y=0.06;g.add(f);
 var w=new THREE.Mesh(new THREE.CylinderGeometry(0.97,0.97,0.04,40),mat(0x6fd3ff,{transparent:true,opacity:0.85}));w.position.y=0.36;g.add(w);})();
// ----- peixinhos -----
var FC=[0xff6fa3,0xffd23f,0x4a8fe7,0x34d399,0xc39bff,0xff5d5d],FISH=[];
FC.forEach(function(c,i){var g=new THREE.Group();var b=box(0.3,0.15,0.12,c);g.add(b);var tl=box(0.04,0.16,0.14,c);tl.position.x=-0.19;tl.rotation.x=PI/4;g.add(tl);
 [-1,1].forEach(function(s){var e=box(0.04,0.04,0.02,0x222222);e.position.set(0.1,0.03,s*0.065);g.add(e);});var r=new THREE.Mesh(new THREE.TorusGeometry(0.04,0.012,6,12),mat(0x888888));r.position.y=0.1;g.add(r);
 if(i===1)g.scale.setScalar(1.35);scene.add(g);FISH.push(g);});
var BOOT=new THREE.Group();(function(){var a=box(0.14,0.28,0.18,0x8b5a2b);a.position.y=0.06;BOOT.add(a);var b=box(0.3,0.12,0.18,0x8b5a2b);b.position.set(0.08,-0.12,0);BOOT.add(b);
 var s=box(0.32,0.03,0.19,0x3a2a1a);s.position.set(0.08,-0.19,0);BOOT.add(s);scene.add(BOOT);})();
function swimPos(i,t){var a=i/6*2*PI+t*0.35*(i%2?1:-1)*0.8,r=0.45+0.15*(i%3)/2;return V(C[0]+Math.cos(a)*r,0.37+0.02*Math.sin(t*3+i),C[1]+Math.sin(a)*r);}
function swimYaw(i,t){var a=i/6*2*PI+t*0.35*(i%2?1:-1)*0.8;return (i%2?-a:-a+PI)+PI/2*(i%2?-1:1)*0;}
// ----- baldes -----
var KP={leo:[-1.85,-0.4],bia:[-0.8,-1.75],teo:[0.8,-1.75],duda:[1.85,-0.4]},BK={};
Object.keys(KP).forEach(function(n){var p=KP[n],d=[p[0]-C[0],p[1]-C[1]],L=Math.hypot(d[0],d[1]);d=[d[0]/L,d[1]/L];var q=[p[0]+d[0]*0.55-d[1]*0.42*(n==='leo'||n==='teo'?1:-1),p[1]+d[1]*0.55+d[0]*0.42*(n==='leo'||n==='teo'?1:-1)];
 BK[n]=q;var b=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.16,0.34,16),mat({leo:0x2f7de0,bia:0xff6fa3,teo:0xff9f1c,duda:0x34d399}[n]));b.position.set(q[0],0.17,q[1]);b.castShadow=true;scene.add(b);});
// ----- varas -----
var RODS={},LINES={},HOOKS={};
Object.keys(KP).forEach(function(n){var r=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.04,1.5,8),mat(0x8b5a2b));r.castShadow=true;scene.add(r);RODS[n]=r;
 var l=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,1,4),new THREE.MeshBasicMaterial({color:0x333333}));scene.add(l);LINES[n]=l;
 var h=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),mat(0xff3030));scene.add(h);HOOKS[n]=h;});
function stick(m,a,b){var d=b.clone().sub(a),L=d.length();m.position.copy(a).add(b).multiplyScalar(0.5);m.scale.set(1,L/(m.geometry.parameters.height),1);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());}
// levantar a vara (0 = na água, 1 = para cima)
var LIFT={leo:trk([[0,1],[T.DOWN,1],[T.DOWN+0.7,0,1],[T.CL-0.1,0],[T.CL+0.35,1,1],[T.CL+2.6,1],[T.CL+3.1,0,1],[T.JUMP-0.4,0],[T.JUMP+0.1,1,1]]),
 bia:trk([[0,1],[T.DOWN,1],[T.DOWN+0.7,0,1],[T.CB-0.1,0],[T.CB+0.35,1,1],[T.CB+2.6,1],[T.CB+3.1,0,1],[T.JUMP-0.4,0],[T.JUMP+0.1,1,1]]),
 teo:trk([[0,1],[T.DOWN,1],[T.DOWN+0.7,0,1],[T.CT-0.1,0],[T.CT+0.35,1,1],[T.CT+1.8,1],[T.CT+2.3,0,1],[T.JUMP-0.4,0],[T.JUMP+0.1,1,1]]),
 duda:trk([[0,1],[T.DOWN,1],[T.DOWN+0.7,0,1],[T.CD-0.1,0],[T.CD+0.45,1,1],[T.BOOT,1],[T.BOOT+0.5,0,1],[T.JUMP-0.4,0],[T.JUMP+0.1,1,1]])};
var _a=new THREE.Vector3(),_b=new THREE.Vector3();
function handsMid(n){var k=KIDS[n];k.aL.e.children[1].getWorldPosition(_a);k.aR.e.children[1].getWorldPosition(_b);return _a.clone().add(_b).multiplyScalar(0.5);}
function rodPts(n,t){var l=LIFT[n](t),el=lerp(0.32,1.1,l),k=KIDS[n],y=k.root.rotation.y,f=V(Math.sin(y),0,Math.cos(y)),base=handsMid(n);
 var tip=base.clone().addScaledVector(f,1.45*Math.cos(el));tip.y+=1.45*Math.sin(el);var len=lerp(tip.y-0.36,0.5,l);
 var jig=(t>3*0&&l<0.05)?0.02*Math.sin(t*5+n.length):0;var hook=tip.clone();hook.y-=len;hook.y+=jig;return {base:base,tip:tip,hook:hook,l:l};}
// ----- poses -----
function fisher(n){var p=KP[n],yaw=yawTo(p,C);return function(t){var l=LIFT[n](t),ax=lerp(-0.85,-1.55,l);
 var s={p:p,yaw:yaw,pose:'none',face:'happy',A:{aLx:ax,aRx:ax,aLz:0.32,aRz:-0.32,eL:-0.5,eR:-0.5}};
 var tc={leo:T.CL,bia:T.CB,teo:T.CT,duda:T.CD}[n];
 if(t>tc-0.6&&t<tc)s.face='focus';if(t>=tc&&t<tc+2.4)s.face=n==='teo'?'wow':'happy';
 if(n==='duda'&&t>=T.CD+0.4&&t<T.BOOT+1.0)s.face=t<T.CD+1.5?'wow':'tongue';
 if(n!=='duda'&&t>=T.CD+1.2&&t<T.CD+3.0){s.face='tongue';s.y=0.03*Math.abs(Math.sin(t*12));}
 if(n==='teo'&&t>=T.CT+0.5&&t<T.CT+3.0)s.face='wow';
 if(t>=T.JUMP&&t<T.OUT)s.face='wow';
 if(t>=T.SHAKE&&t<T.YAY){s.face='tongue';if(n==='bia'||n==='teo'){s.A.aLx=-2.6;s.A.eL=-1.6;s.A.aLz=-0.2;s.pitch=-0.08;}}
 if(t>=T.YAY&&t<T.STOW){s.face='happy';s.y=0.08*Math.abs(Math.sin(t*9));}
 if(t>=T.STOW){var u=S(t,T.STOW,T.STOW+0.6);s.yaw=lerpAng(yaw,yawTo(p,BK[n]),u);s.pitch=0.3*Math.sin(PI*u);}
 return s;};}
var FIN={leo:[-1.95,1.5],bia:[-0.65,1.5],teo:[0.65,1.5],duda:[1.95,1.5]},STY={leo:0,bia:3,teo:2,duda:1};
var PATH={leo:[[-2.0,0.5]],bia:[[-1.35,-1.35],[-1.5,0.6]],teo:[[1.35,-1.35],[1.5,0.6]],duda:[[2.0,0.5]]};
var RT={leo:[T.ROW,39.5],duda:[T.ROW,39.5],bia:[T.ROW+0.3,40.0],teo:[T.ROW+0.3,40.0]};
var HOLDA={aLx:-1.25,aRx:-1.25,aLz:0.32,aRz:-0.32,eL:-0.45,eR:-0.45};
var STARTS={leo:[-3.8,1.0],bia:[-2.4,-3.6],teo:[2.4,-3.6],duda:[3.8,1.0]};
Object.keys(KP).forEach(function(n){var r=RT[n],pts=[KP[n]].concat(PATH[n]).concat([FIN[n]]);
 TL[n]=[hold(0,0.2,STARTS[n],yawTo(STARTS[n],KP[n]),'stand',{face:'happy',A:{aLx:-1.55,aRx:-1.55,aLz:0.32,aRz:-0.32,eL:-0.5,eR:-0.5}}),
  mv(0.2,2.6,[STARTS[n],KP[n]],'walk',{face:'happy',A:{aLx:-1.55,aRx:-1.55,aLz:0.32,aRz:-0.32,eL:-0.5,eR:-0.5}}),
  cust(2.6,r[0],fisher(n)),mv(r[0],r[1],pts,'walk',{face:'happy'}),turnTo(r[1],r[1]+0.3,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}),
  hold(r[1]+0.3,T.DANCE,FIN[n],0,'cheer',{face:'happy'}),
  cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
  cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];});
// ----- Pipoca -----
var DS=[-0.95,1.6],EDGEP=[-0.78,0.62],PIN=[0.05,-0.25],POUT=[0.0,-1.28],DF=[0,2.4];
function jumpArc(t,t0,t1,a,b,y0,y1,h,yaw){var u=lin(t,t0,t1);return {p:L2(a,b,u),yaw:yaw,pose:'none',y:lerp(y0,y1,u)+h*4*u*(1-u),pitch:lerp(-0.5,0.5,u),legs:[-0.9,-0.9,0.9,0.9],tailF:30};}
DG=[hold(0,0.3,[-4.2,3.2],PI/2,'stand'),mv(0.3,2.4,[[-4.2,3.2],DS],'drun'),turnTo(2.4,2.7,DS,yawTo([-4.2,3.2],DS),yawTo(DS,C),'sit'),
 cust(2.7,22.0,function(t){var s={p:DS,yaw:yawTo(DS,C),pose:'sit',tailF:20};if((t>T.CB&&t<T.CB+0.8)||(t>T.CD+0.6&&t<T.CD+1.6))s.pose='bark';return s;}),
 mv(22.0,23.2,[DS,EDGEP],'dwalk'),cust(23.2,T.JUMP,function(t){var s={p:EDGEP,yaw:yawTo(EDGEP,C),pose:'sniff',tailF:30};if(t>T.HELP+0.3)s.pose='stand';if(t>T.EDGE+0.2){s.pitch=0.25*S(t,T.EDGE+0.2,T.JUMP);s.legs=[0.3,0.3,-0.5,-0.5];}return s;}),
 cust(T.JUMP,T.SPL,function(t){return jumpArc(t,T.JUMP,T.SPL,EDGEP,PIN,0,-0.2,0.9,yawTo(EDGEP,C));}),
 cust(T.SPL,T.OUT,function(t){var y0=yawTo(EDGEP,C),q=t*10,ya=lerpAng(y0,PI,S(t,T.CATCH+0.4,T.OUT-0.2));return {p:PIN,yaw:ya,pose:'none',y:-0.22+0.03*Math.sin(t*6),legs:[Math.sin(q)*0.6,-Math.sin(q)*0.6,-Math.sin(q)*0.6,Math.sin(q)*0.6],tailF:40,tailA:1,hx:t>T.CATCH-0.4&&t<T.CATCH?0.4:0};}),
 cust(T.OUT,T.LANDO,function(t){return jumpArc(t,T.OUT,T.LANDO,PIN,POUT,-0.2,0,0.9,PI);}),
 cust(T.LANDO,T.SHAKE,function(t){var yt=yawTo(POUT,BK.teo);return {p:POUT,yaw:lerpAng(PI,yt,S(t,T.LANDO,T.LANDO+0.4)),pose:t>T.GIVE-0.2&&t<T.GIVE+0.3?'paw':'stand',tailF:30};}),
 cust(T.SHAKE,T.YAY,function(t){var yt=yawTo(POUT,BK.teo);return {p:POUT,yaw:yt+(t<34.4?0.35*Math.sin(t*30):0),roll:t<34.4?0.35*Math.sin(t*30):0,pose:'stand',tailF:50,tailA:1.2};}),
 cust(T.YAY,T.ROW,function(t){return {p:POUT,yaw:yawTo(POUT,BK.teo),pose:'hind',wig:1,lift:S(t,T.YAY,T.YAY+0.4),tailF:36};}),
 turnTo(T.ROW,38.2,POUT,yawTo(POUT,BK.teo),0,'stand'),mv(38.2,38.5,[POUT,[0,-1.15]],'drun'),cust(38.5,39.4,function(t){return jumpArc(t,38.5,39.4,[0,-1.15],[0,1.1],0,0,1.3,0);}),mv(39.4,39.9,[[0,1.1],DF],'drun'),turnTo(39.9,40.2,DF,0,0,'stand'),hold(40.2,END+2,DF,0,'party')];
// ----- gotas de água -----
var DROPS=[];for(var i=0;i<60;i++){var m=box(0.07,0.07,0.07,0x8fdcff);m.castShadow=false;m.visible=false;scene.add(m);DROPS.push(m);}
var SPLS=[[T.SPL,PIN,3.2,0.35],[T.OUT,PIN,2.2,0.3],[T.SHAKE,POUT,2.0,0.7],[T.SHAKE+0.6,POUT,2.0,0.7],[T.BOOT+0.6,[1.0,-0.45],2.0,0.3]];
function drops(t){DROPS.forEach(function(m,i){m.visible=false;SPLS.forEach(function(s,j){if(i%SPLS.length!==j)return;var ct=t-s[0];if(ct<0||ct>1.0)return;
 var a=i*2.399+j,v=(0.8+(i%5)*0.35)*(s[3]>0.5?1.3:1),vy=s[2]+(i%4)*0.3;m.visible=true;m.position.set(s[1][0]+Math.cos(a)*v*ct,Math.max(0.05,s[3]+vy*ct-4.9*ct*ct),s[1][1]+Math.sin(a)*v*ct);});});}
// ----- objetos por quadro -----
function arc3(a,b,u,h){var p=a.clone().lerp(b,u);p.y+=h*4*u*(1-u);return p;}
var SNAP={};
function snapAt(key,tt,fn){if(SNAP[key])return SNAP[key];var t0=window._t;
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,tt),tt);});applyDog(tt);scene.updateMatrixWorld(true);SNAP[key]=fn().clone();
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,t0),t0);});applyDog(t0);scene.updateMatrixWorld(true);return SNAP[key];}
function mouthNow(){return dog.head.localToWorld(V(0,-0.1,0.46));}
var CATCH=[[1,'bia',T.CB],[0,'leo',T.CL]];
EXTRA=function(t){var R={};
 Object.keys(KP).forEach(function(n){var r=rodPts(n,t);if(t>=T.STOW){var b=V(BK[n][0],0.15,BK[n][1]),tp=V(BK[n][0]+0.15,1.6,BK[n][1]+0.1);var u=S(t,T.STOW,T.STOW+0.6),h=tp.clone();h.y-=0.45;
   r={base:r.base.clone().lerp(b,u),tip:r.tip.clone().lerp(tp,u),hook:r.hook.clone().lerp(h,u)};}
  R[n]=r;stick(RODS[n],r.base,r.tip);stick(LINES[n],r.tip,r.hook);HOOKS[n].position.copy(r.hook);});
 FISH.forEach(function(f,i){var p=swimPos(i,t),ya=Math.atan2(-(p.z-C[1]),(p.x-C[0]))+(i%2?PI:0);f.position.copy(p);f.rotation.set(0,ya+PI/2*(i%2?1:-1),0.1*Math.sin(t*6+i));});
 // peixes fisgados
 CATCH.forEach(function(c){var f=FISH[c[0]],n=c[1],tc=c[2];if(t<tc-0.6)return;var hk=R[n].hook.clone();hk.y-=0.12;
  if(t<tc){f.position.lerp(V(hk.x,0.37,hk.z),S(t,tc-0.6,tc-0.1));return;}
  if(t<tc+2.0){f.position.copy(hk);f.rotation.set(0,t*2,PI/2+0.4*Math.sin(t*14));return;}
  var h0=snapAt('h'+n,tc+2.0,function(){var r=rodPts(n,tc+2.0);r.hook.y-=0.12;return r.hook;}),bk=V(BK[n][0],0.42,BK[n][1]);
  if(t<tc+2.5){f.position.copy(arc3(h0,bk,S(t,tc+2.0,tc+2.5),0.4));f.rotation.set(0,0,PI/2);return;}
  f.position.copy(bk);f.rotation.set(0,0.4*c[0],PI/2-0.3);});
 // sapato da Duda
 var bh=R.duda.hook.clone();bh.y-=0.18;
 if(t<T.CD-0.4){BOOT.position.set(1.0,0.2,-0.45);BOOT.rotation.set(0,0.5,0);}
 else if(t<T.BOOT){BOOT.position.copy(t<T.CD?V(1.0,0.2,-0.45).lerp(V(bh.x,0.3,bh.z),S(t,T.CD-0.4,T.CD)):bh);BOOT.rotation.set(0,t*1.5,0.3*Math.sin(t*9));}
 else if(t<T.BOOT+0.6){var b0=snapAt('boot',T.BOOT,function(){var r=rodPts('duda',T.BOOT);r.hook.y-=0.18;return r.hook;});BOOT.position.copy(arc3(b0,V(1.0,0.2,-0.45),S(t,T.BOOT,T.BOOT+0.6),0.3));}
 else{BOOT.position.set(1.0,0.2,-0.45);BOOT.rotation.set(0,0.5,0);}
 BOOT.visible=t>T.CD-0.4&&t<T.BOOT+0.6;
 // peixe azul do Pipoca
 var fb=FISH[2];
 if(t>=T.CATCH-0.4&&t<T.CATCH){fb.position.lerp(mouthNow(),S(t,T.CATCH-0.4,T.CATCH));}
 else if(t>=T.CATCH&&t<T.GIVE){fb.position.copy(mouthNow());fb.rotation.set(0,dog.root.rotation.y+PI/2,0.4*Math.sin(t*14));}
 else if(t>=T.GIVE){var m0=snapAt('give',T.GIVE,function(){return mouthNow();}),bt=V(BK.teo[0],0.42,BK.teo[1]);fb.position.copy(t<T.GIVE+0.5?arc3(m0,bt,S(t,T.GIVE,T.GIVE+0.5),0.5):bt);fb.rotation.set(0,1.0,PI/2-0.3);}
 drops(t);};
BURST=[[T.YAY,[0,-1.0],1.8],[T.DANCE,[0,1.0],2.2],[T.DANCE+3,[0,1.0],2.2]];
BW=[['Pescaria no quintal!',2.8,4.0,kp('teo',2.2,0),1],['Quem pega o primeiro?',4.4,5.6,kp('duda',2.2,0),1],['Peguei um!',T.CB+0.4,T.CB+1.6,kp('bia',2.2,0),1],
 ['Esse é grandão!',T.CL+0.4,T.CL+1.6,kp('leo',2.2,0),1],['Um sapato?!',T.CD+0.5,T.CD+1.7,kp('duda',2.2,0),1],['Nada pra mim...',T.CT+0.6,T.CT+1.8,kp('teo',2.2,0),1],
 ['Pipoca, me ajuda!',T.HELP,T.HELP+1.2,kp('teo',2.2,0),1],['Pipoca pescador!',T.GIVE+0.4,T.GIVE+1.6,kp('teo',2.2,0),1],['Ai, molhou!',T.SHAKE+0.5,T.SHAKE+1.7,kp('bia',2.2,0),1],
 ['Todo mundo pescou!',T.YAY+0.2,T.YAY+1.4,kp('leo',2.2,0),1],['Qual peixe você pegaria?',50.0,54.0,kp('duda',2.9,-0.4),1]];
var EXS=[[-1.0,-1.2],[1.0,-1.2],[-1.0,0.8],[1.0,0.8]];
function CK(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));var c=frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXS,z);var dy=2.2*(z?1:0);c.pos[1]+=dy;c.look[1]+=dy;return c;};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,T.CB-1,CK(-15,0,44,40,0,T.CB-1,1.4)],[T.CB-1,T.CD-1,CK(0,15,40,38,T.CB-1,T.CD-1,1.6)],[T.CD-1,T.EDGE,CK(15,-10,38,40,T.CD-1,T.EDGE,1.6)],[T.EDGE,T.YAY,CK(-10,10,42,38,T.EDGE,T.YAY,1.6)],
 [T.YAY,T.ROW,CK(10,0,38,40,T.YAY,T.ROW,1.5)],[T.ROW,T.DANCE,function(t){return mixCam(CK(0,0,40,36,T.ROW,T.DANCE)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.4,'bark'],[2.8,'ta'],[T.DOWN+0.6,'plops'],[T.CB-0.5,'nib'],[T.CB,'reel'],[T.CB+2.4,'plop'],[T.CL-0.5,'nib'],[T.CL,'reel'],[T.CL+2.4,'plop'],[T.CD-0.5,'nib'],[T.CD,'reel'],[T.CD+0.6,'bark'],[T.CD+1.3,'laugh'],
 [T.BOOT+0.6,'splash'],[T.CT,'reel'],[T.CT+0.6,'sad'],[22.0,'bark'],[T.JUMP,'whoosh'],[T.SPL,'bigsplash'],[T.CATCH,'plop'],[T.OUT,'whoosh'],[T.LANDO,'thud'],[T.GIVE+0.4,'plop'],[T.GIVE+0.6,'bark'],
 [T.SHAKE,'shake'],[T.SHAKE+0.8,'laugh'],[T.YAY,'confetti'],[T.YAY+0.5,'bark'],[T.DANCE,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
