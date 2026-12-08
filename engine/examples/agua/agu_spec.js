var T={GO:6.0,FALL:12.9,DRINK:17.6,FULL:28.4,SHAKE:33.3,YAY:37.4,DANCE:39.0,WAVE:55.5,END:60};
var END=T.END;
var LX={leo:-1.8,bia:-0.6,teo:0.6,duda:1.8},KC={leo:0x4a8cff,bia:0xff6fae,teo:0xff9a2e,duda:0x3ccf6e};
var ZS=-2.6,ZB=-3.3,ZP=1.0,ZG=1.6;
// ----- baldes, garrafas, raias -----
var LEVEL={},BUCKW={},BOTW={};
(function(){function ln(x,z,w,d){var m=box(w,0.03,d,0xffffff);m.position.set(x,0.11,z);m.castShadow=false;scene.add(m);}
 [-2.4,-1.2,0,1.2,2.4].forEach(function(x){ln(x,-0.8,0.07,5.4);});ln(0,-2.0,4.8,0.08);
 Object.keys(LX).forEach(function(n){var x=LX[n];
  var g=new THREE.Group();g.position.set(x,0,ZB);scene.add(g);
  var c=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.27,0.5,16,1,true),mat(0x9aa7b5));c.position.y=0.25;c.material.side=THREE.DoubleSide;c.castShadow=true;g.add(c);
  var bt=new THREE.Mesh(new THREE.CylinderGeometry(0.27,0.27,0.03,16),mat(0x9aa7b5));bt.position.y=0.02;g.add(bt);
  var rr=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.035,6,20),mat(0x7d8794));rr.rotation.x=PI/2;rr.position.y=0.5;g.add(rr);
  var w=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.02,16),mat(0x4fb6ff,{transparent:true,opacity:0.9}));w.position.y=0.44;g.add(w);BUCKW[n]=w;
  var b=new THREE.Group();b.position.set(x,0,ZG);scene.add(b);
  var gl=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.3,1.0,18),mat(0xffffff,{transparent:true,opacity:0.22}));gl.position.y=0.5;b.add(gl);
  var nk=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.3,0.2,18),mat(0xffffff,{transparent:true,opacity:0.22}));nk.position.y=1.1;b.add(nk);
  var lab=box(0.5,0.16,0.02,KC[n]);lab.position.set(0,0.62,0.305);lab.castShadow=false;b.add(lab);
  var mk=new THREE.Mesh(new THREE.TorusGeometry(0.305,0.02,6,20),mat(0xe0484f));mk.rotation.x=PI/2;mk.position.y=0.9;b.add(mk);
  var wt=new THREE.Mesh(new THREE.CylinderGeometry(0.28,0.28,1,18),mat(0x1f6fe0));wt.position.y=0.02;b.add(wt);BOTW[n]=wt;
  });})();
// ----- viagens -----
// cada viagem: vira para o balde, enche, vira, corre até a garrafa, despeja, volta correndo
var RS={leo:1.05,bia:1.2,teo:1.3,duda:1.25},AMT={leo:0.08,bia:0.18,teo:0.13,duda:0.15};
var TRIPS={leo:[6.2,10.4,14.6,18.8,23.0],bia:[6.2,10.9,15.6,20.3,25.0],teo:[6.2,11.0,17.4,22.1,26.8],duda:[6.2,10.9,15.6,21.6,26.3]};
var POURS={leo:[],bia:[],teo:[],duda:[]};
var CARRY={A:{aRx:-0.95,eR:-0.8,aRz:-0.05}};
var SCOOP={A:{aRx:-0.7,eR:-0.2,aLx:-0.2},pitch:0.45,face:'focus'};
var POUR={A:{aRx:-1.75,eR:-0.25,aLx:-0.3},face:'happy'};
function trip(n,t0,c){var x=LX[n],SP=[x,ZS],P=[x,ZP],R=RS[n];
 c.push(turnTo(t0,t0+0.3,SP,0,PI,'stand',{face:'focus'}));
 c.push(hold(t0+0.3,t0+1.0,SP,PI,'none',SCOOP));
 c.push(turnTo(t0+1.0,t0+1.3,SP,PI,0,'stand',ext({face:'focus'},CARRY)));
 c.push(mv(t0+1.3,t0+1.3+R,[SP,P],'run',ext({face:'focus'},CARRY)));
 var tp=t0+1.3+R;POURS[n].push(tp);
 c.push(hold(tp,tp+0.7,P,0,'none',POUR));
 c.push(mv(tp+0.7,tp+0.7+R,[P,SP],'run',{face:'happy'}));
 return tp+0.7+R;}
var WATCH={};
function build(n){var x=LX[n],SP=[x,ZS],s0=[x*1.4,-5.6];
 var c=[hold(0,0.2,s0,yawTo(s0,SP),'stand'),mv(0.2,2.6,[s0,SP],'walk',{face:'happy'}),turnTo(2.6,2.9,SP,yawTo(s0,SP),0,'stand',{face:'happy'})];
 c.push(hold(2.9,6.2,SP,0,'stand',function(t){if(n==='duda'&&t>3&&t<4.4)return {pose:'cheer',face:'happy'};if(n==='leo'&&t>4.5&&t<5.9)return {pose:'clap',face:'happy'};if(t>5.2)return {pose:'none',face:'focus',pitch:0.25,A:{aLx:0.4,aRx:-0.8,lL:-0.35,lR:0.2}};return {face:'happy'};}));
 var t=6.2;TRIPS[n].forEach(function(t0,i){
  if(t0>t+0.01)c.push(hold(t,t0,SP,(n==='duda'&&t>19)?yawTo(SP,[2.45,ZB]):0,'stand',function(tt){
   if(n==='duda'&&tt>19.5&&tt<21.6)return {pose:'none',face:'wow',A:{aLx:-1.6,aRx:-1.6,aLz:-0.5,aRz:0.5}};
   if(n==='teo'&&tt>15.6&&tt<16.4)return {pose:'none',face:'tongue',A:{aRx:-2.6,eR:-1.6,aLx:-0.2}};return {face:'happy'};}));
  if(n==='teo'&&i===1){c.push(turnTo(t0,t0+0.3,SP,0,PI,'stand',{face:'focus'}));c.push(hold(t0+0.3,t0+1.0,SP,PI,'none',SCOOP));c.push(turnTo(t0+1.0,t0+1.3,SP,PI,0,'stand',ext({face:'focus'},CARRY)));
   var M=[x,-0.6];c.push(mv(t0+1.3,T.FALL,[SP,M],'run',ext({face:'focus'},CARRY)));
   c.push(cust(T.FALL,14.9,function(tt){var u=S(tt,T.FALL,T.FALL+0.35),g=S(tt,14.4,14.9);return {p:M,yaw:0,pose:'none',y:0.35*Math.sin(PI*lin(tt,T.FALL,T.FALL+0.25))*(1-u)-0.7*u*(1-g),pitch:-0.6*u*(1-g),
     face:tt<13.5?'wow':'tongue',A:{lL:-(1.9+0.3*Math.sin(tt*14))*u*(1-g),lR:-(1.9-0.3*Math.sin(tt*14))*u*(1-g),aLx:-0.6*u,aRx:-0.6*u,aLz:-1.1*u,aRz:1.1*u,eL:-0.2,eR:-0.2}};}));
   c.push(mv(14.9,15.6,[M,SP],'walk',{face:'tongue'}));c.push(turnTo(15.6,15.6,SP,0,0,'stand'));t=15.6;return;}
  t=trip(n,t0,c);});
 c.push(hold(t,T.DANCE,SP,0,'stand',function(tt){var r={face:'happy'};if(n==='bia'&&tt<30.0)r={pose:'cheer',face:'happy'};
   if(tt>T.SHAKE&&tt<T.SHAKE+2.0)r={pose:'none',face:'wow',A:{aLx:-2.2,aRx:-2.2,aLz:-0.2,aRz:0.2,eL:-1.8,eR:-1.8}};
   if(tt>=T.SHAKE+2.0&&tt<T.YAY)r={pose:'laugh',face:'tongue'};if(tt>=T.YAY)r={pose:'cheer',face:'happy'};
   if(n==='teo'&&tt>21.9&&tt<23.2)r={pose:'laugh',face:'tongue'};return r;}));
 var STY={leo:0,bia:3,teo:2,duda:1};
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:SP,yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:SP,yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 return c;}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=build(n);});
// ----- Pipoca -----
var DS=[3.1,-0.6],DB=[2.5,ZB],DC=[0,-1.55];
DG=[hold(0,0.3,[5.2,-1.6],yawTo([5.2,-1.6],DS),'stand'),mv(0.3,2.5,[[5.2,-1.6],DS],'drun'),turnTo(2.5,2.8,DS,yawTo([5.2,-1.6],DS),-PI/2,'sit'),
 hold(2.8,5.9,DS,-PI/2,'sit',{tailF:24}),hold(5.9,6.6,DS,-PI/2,'bark'),hold(6.6,13.2,DS,-PI/2,'sit',{tailF:24}),hold(13.2,13.7,DS,-PI/2,'bark'),hold(13.7,16.8,DS,-PI/2,'sit',{tailF:24}),
 mv(16.8,17.6,[DS,[3.0,-2.6],DB],'dwalk',{tailF:30}),turnTo(17.6,17.8,DB,yawTo([3.0,-2.6],DB),-PI/2,'stand'),
 cust(17.8,20.4,function(t){return {p:DB,yaw:-PI/2,pose:'stand',hx:0.75+0.1*Math.sin(t*16),pitch:0.12,tailF:34,tailA:1.0};}),
 cust(20.4,21.2,function(t){return {p:DB,yaw:lerpAng(-PI/2,-PI*0.8,S(t,20.6,21.0)),pose:'stand',hx:-0.2,tailF:40,tailA:1.2};}),
 mv(21.2,22.4,[DB,[3.0,-2.6],DS],'drun',{tailF:40}),turnTo(22.4,22.7,DS,0,-PI/2,'sit'),hold(22.7,31.4,DS,-PI/2,'sit',{tailF:24}),
 hold(28.5,29.0,DS,-PI/2,'bark'),
 mv(31.4,32.9,[DS,[2.4,-1.4],[1.0,-1.6],DC],'drun',{tailF:40}),turnTo(32.9,33.3,DC,yawTo([1.0,-1.6],DC),0,'stand'),
 cust(T.SHAKE,T.SHAKE+2.0,function(t){var k=Math.sin(PI*lin(t,T.SHAKE,T.SHAKE+2.0));return {p:DC,yaw:0.25*Math.sin(t*20)*k,roll:0.55*Math.sin(t*42)*k,pose:'stand',hz:-0.5*Math.sin(t*42)*k,tailF:50,tailA:1.3};}),
 hold(T.SHAKE+2.0,T.DANCE,DC,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DC,0,'party')];
// ordenar (hold do latido no meio): reordena por t0
DG.sort(function(a,b){return a.t0-b.t0;});DG=DG.filter(function(c,i){return !(c.t0===22.7);}).concat([]);
DG.push(hold(22.7,28.5,DS,-PI/2,'sit',{tailF:24}));DG.push(hold(29.0,31.4,DS,-PI/2,'sit',{tailF:24}));DG.sort(function(a,b){return a.t0-b.t0;});
// ----- copinhos, jato, gotas -----
var CUPS={},CUPW={};
Object.keys(LX).forEach(function(n){var g=new THREE.Group();var cp=new THREE.Mesh(new THREE.CylinderGeometry(0.11,0.08,0.22,14,1,true),mat(KC[n]));cp.material.side=THREE.DoubleSide;cp.castShadow=true;g.add(cp);
 var bt=new THREE.Mesh(new THREE.CylinderGeometry(0.08,0.08,0.02,12),mat(KC[n]));bt.position.y=-0.1;g.add(bt);
 var w=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.02,12),mat(0x4fb6ff));w.position.y=0.07;g.add(w);CUPW[n]=w;scene.add(g);CUPS[n]=g;});
var STREAM={};Object.keys(LX).forEach(function(n){var s=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,1,8),mat(0x4fb6ff,{transparent:true,opacity:0.85}));s.visible=false;scene.add(s);STREAM[n]=s;});
var DROPS=[];for(var i=0;i<90;i++){var d=new THREE.Mesh(new THREE.SphereGeometry(0.08,6,5),mat(0x3aa8ff));d.visible=false;scene.add(d);DROPS.push(d);}
var _hp=new THREE.Vector3();function hand(n){KIDS[n].aR.e.children[1].getWorldPosition(_hp);return _hp.clone();}
function headTop(n){KIDS[n].head.updateMatrixWorld(true);return KIDS[n].head.localToWorld(V(0,1.05,0));}
var HC={};function handAt(n,tq,tnow){var key=n+tq.toFixed(3);if(HC[key])return HC[key].clone();applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);var h=hand(n);HC[key]=h.clone();applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);return h;}
function full(n,t){// copo cheio?
 var tr=TRIPS[n];for(var i=tr.length-1;i>=0;i--){if(t>=tr[i]+0.9){var tp=tr[i]+1.3+RS[n];if(n==='teo'&&i===1)return t<T.FALL;return t<tp+0.35;}}return false;}
function lvl(n,t){var L=0;POURS[n].forEach(function(tp){L+=AMT[n]*S(t,tp+0.2,tp+0.6);});return Math.min(L,0.9);}
function splashAt(t,t0,c,k0,k1,sp,up){for(var i=k0;i<k1;i++){var d=DROPS[i],ct=t-t0;if(ct<0||ct>0.9){continue;}var a=i*2.399,v=sp*(0.6+(i%5)*0.15),vy=up*(0.7+(i%4)*0.15);
  d.visible=true;d.position.set(c.x+Math.cos(a)*v*ct,Math.max(0.05,c.y+vy*ct-4.9*ct*ct),c.z+Math.sin(a)*v*ct);d.scale.setScalar(Math.max(0.01,1-ct/0.9));}}
EXTRA=function(t){DROPS.forEach(function(d){d.visible=false;});
 Object.keys(LX).forEach(function(n){var cup=CUPS[n],x=LX[n],yaw=KIDS[n].root.rotation.y;
  BOTW[n].scale.y=Math.max(0.02,lvl(n,t));BOTW[n].position.y=0.02+BOTW[n].scale.y/2;
  CUPW[n].visible=full(n,t);STREAM[n].visible=false;
  var b=BUCKW[n];b.position.y=(n==='duda')?lerp(0.44,0.2,S(t,17.9,20.3)):0.44;
  if(n==='teo'&&t>=T.FALL&&t<16.2){var h0=handAt('teo',T.FALL,t),u=lin(t,T.FALL,T.FALL+0.7);
   if(u<1){var ht=headTop('teo');cup.position.set(lerp(h0.x,ht.x,u),lerp(h0.y,ht.y,u)+1.4*4*u*(1-u),lerp(h0.z,ht.z,u));cup.rotation.set(u*PI*3,0,0);}
   else{var ht2=headTop('teo');cup.position.copy(ht2);cup.position.y+=0.05;cup.rotation.set(PI+KIDS.teo.root.rotation.x,yaw,0,'YXZ');}
   if(t>=T.FALL+0.7)splashAt(t,T.FALL+0.7,headTop('teo'),0,30,1.3,2.2);CUPW[n].visible=false;return;}
  var h=hand(n);cup.position.copy(h);cup.position.y+=0.06;var tilt=0;
  POURS[n].forEach(function(tp){if(t>=tp&&t<tp+0.7){tilt=Math.max(tilt,1.9*S(t,tp,tp+0.2)*(1-S(t,tp+0.55,tp+0.7)));
    if(t>tp+0.15&&t<tp+0.6){var s=STREAM[n],top=V(h.x,h.y,h.z+0.12),bt=V(x,0.25+Math.max(0.02,lvl(n,t)),ZG);var mid=top.clone().add(bt).multiplyScalar(0.5);
     s.visible=true;s.position.copy(mid);s.scale.set(1,top.distanceTo(bt),1);s.lookAt(bt);s.rotateX(PI/2);}}});
  cup.rotation.set(tilt,yaw,0,'YXZ');
  // Léo pinga no caminho
  if(n==='leo'&&full(n,t)&&t>6.5){for(var j=0;j<6;j++){var d=DROPS[40+j],ph=((t*3+j/6)%1);d.visible=true;d.position.set(h.x,Math.max(0.05,h.y-ph*1.2),h.z-0.05);d.scale.setScalar(0.6);}}
 });
 if(t>=T.SHAKE&&t<T.SHAKE+2.2){var dc=V(DC[0],0.6,DC[1]);for(var k=0;k<4;k++)splashAt(t,T.SHAKE+k*0.45,dc,50+k*10,60+k*10,2.6,1.6);}
 if(t>=17.9&&t<20.3){for(var j2=0;j2<4;j2++){var d2=DROPS[86+j2],ph2=((t*2.2+j2/4)%1);d2.visible=true;d2.position.set(DB[0]-0.55,0.45+0.15*Math.sin(ph2*PI),DB[1]+0.1*(j2-1.5));d2.scale.setScalar(0.5);}}};
BURST=[[T.FULL+0.2,[LX.bia,ZG],1.4],[T.YAY,[0,-1.6],1.8],[T.DANCE,[0,-2.2],2.2],[T.DANCE+3,[0,-2.2],2.2]];
BW=[['Corrida da água!',3.0,4.4,kp('duda',2.2,0),1],['Quem enche a garrafa primeiro?',4.5,5.9,kp('leo',2.2,0.4),1],['Tô derramando tudo!',12.0,13.2,kp('leo',2.2,0),1],
 ['Molhei tudo!',13.8,15.2,kp('teo',1.8,0),1],['Pipoca, essa água é da corrida!',20.3,21.8,kp('duda',2.2,-0.3),1],['Ele tava com sede!',22.0,23.2,kp('teo',2.2,0),1],
 ['Enchi primeiro!',28.5,29.8,kp('bia',2.2,0),1],['Banho de Pipoca!',35.8,37.2,kp('leo',2.2,0.3),1],['Qual garrafa você ia encher?',50.0,54.0,kp('bia',2.9,0.3),1]];
var EXP=[[-2.3,-3.5],[2.3,-3.5],[-2.3,1.9],[2.3,1.9]];
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));var c=frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u)-6,46,0.1,EXP,z||1.25);c.pos[1]+=0.8;c.look[1]+=0.8;return c;};}
var FL=function(){var c=frameLow(ALL,0,20,46,0.06);c.pos[1]-=0.35;c.look[1]-=0.35;return c;};
SH=[[0,6,CA(-28,-10,52,46,0,6)],[6,16,CA(-10,10,46,44,6,16)],[16,24,CA(10,22,44,46,16,24)],[24,31,CA(22,0,46,44,24,31)],[31,T.YAY,CA(0,0,44,42,31,T.YAY)],
 [T.YAY,T.DANCE+0.5,function(t){return mixCam(CA(0,0,42,42,0,1)(t),FL(),ez(lin(t,T.YAY,T.DANCE+0.5)));}],[T.DANCE+0.5,END+2,FL]];
EV=[[2.5,'bark'],[3.0,'ta'],[5.9,'bark'],[6.0,'whistle'],[13.2,'bark'],[T.FALL,'oops'],[T.FALL+0.7,'splash'],[13.9,'laugh'],[17.9,'lap'],[20.4,'oops2'],[22.0,'laugh'],
 [T.FULL,'ta'],[T.FULL+0.2,'confetti'],[28.5,'bark'],[31.4,'run'],[T.SHAKE,'shake'],[35.8,'laugh'],[36.2,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
Object.keys(POURS).forEach(function(n){POURS[n].forEach(function(tp){EV.push([tp+0.2,'pour']);});TRIPS[n].forEach(function(t0){EV.push([t0+0.5,'scoop']);});});
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
