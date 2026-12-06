// ===== Boca do Palhaço =====
makeBubs([['Boca do palhaço! Acerta a boca!',30],['Bati no nariz!',60],['Acertei!',80],['Ué? A bola voltou!',46],['O palhaço devolveu!',44],['É o Pipoca!',66],
 ['Agora é a vez do Pipoca!',38],['Ele pulou na boca!',48],['Dez pontos pro Pipoca!',40],['Você acertaria a boca do palhaço?',30]]);
radio.visible=false;
var T={ARR:3.0,TL:6.0,TB:10.0,RB:11.6,TT:16.0,RT:17.0,TD:21.8,POP:22.9,OUT:25.6,DROP:27.5,LEAP:30.1,POP2:31.6,YAY:33.0,ROW:35.4,DANCE:38.0,WAVE:55.5,END:60};
var END=T.END;
var BZ=-1.6,HY=0.95,HR=0.42,PY0=0.2,PW=2.4,PH=2.2;
// ----- painel do palhaço -----
(function(){var c=document.createElement('canvas');c.width=512;c.height=470;var x=c.getContext('2d');
 x.fillStyle='#8fd3ff';x.fillRect(0,0,512,470);x.fillStyle='#ffe066';for(var i=0;i<14;i++){x.beginPath();x.arc(20+i*37,455,14,0,6.3);x.fill();x.beginPath();x.arc(38+i*37,14,12,0,6.3);x.fill();}
 x.fillStyle='#ff9f1c';[[110,190],[85,250],[105,300],[402,190],[427,250],[407,300]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],48,0,6.3);x.fill();});
 x.fillStyle='#fff6e8';x.beginPath();x.ellipse(256,245,165,190,0,0,6.3);x.fill();
 x.fillStyle='#7b5cff';x.beginPath();x.moveTo(196,78);x.lineTo(316,78);x.lineTo(256,8);x.closePath();x.fill();x.fillStyle='#ffd23f';x.beginPath();x.arc(256,10,12,0,6.3);x.fill();
 x.strokeStyle='#4ab3ff';x.lineWidth=7;[[195,165],[317,165]].forEach(function(p){x.beginPath();x.moveTo(p[0],p[1]-30);x.lineTo(p[0],p[1]+30);x.stroke();x.beginPath();x.moveTo(p[0]-22,p[1]);x.lineTo(p[0]+22,p[1]);x.stroke();});
 x.fillStyle='#222';[[195,165],[317,165]].forEach(function(p){x.beginPath();x.ellipse(p[0],p[1],13,18,0,0,6.3);x.fill();});
 x.fillStyle='rgba(255,110,140,0.55)';x.beginPath();x.arc(160,235,26,0,6.3);x.fill();x.beginPath();x.arc(352,235,26,0,6.3);x.fill();
 x.fillStyle='#ff2d4a';x.beginPath();x.ellipse(256,325,132,100,0,0,6.3);x.fill();
 x.fillStyle='#ff3b3b';x.beginPath();x.arc(256,212,30,0,6.3);x.fill();x.fillStyle='rgba(255,255,255,0.7)';x.beginPath();x.arc(246,202,9,0,6.3);x.fill();
 x.globalCompositeOperation='destination-out';x.beginPath();x.arc(256,325,90,0,6.3);x.fill();
 var tx=new THREE.CanvasTexture(c);tx.encoding=THREE.sRGBEncoding;
 var g=new THREE.Group();var pl=new THREE.Mesh(new THREE.PlaneGeometry(PW,PH),new THREE.MeshStandardMaterial({map:tx,transparent:true,alphaTest:0.5,side:THREE.DoubleSide,roughness:0.7}));
 pl.position.set(0,PY0+PH/2,BZ+0.045);g.add(pl);
 var sh=new THREE.Shape();sh.moveTo(-PW/2,0);sh.lineTo(PW/2,0);sh.lineTo(PW/2,PH);sh.lineTo(-PW/2,PH);sh.lineTo(-PW/2,0);var hp=new THREE.Path();hp.absarc(0,HY-PY0,HR,0,2*PI,true);sh.holes.push(hp);
 var ge=new THREE.ExtrudeGeometry(sh,{depth:0.08,bevelEnabled:false,curveSegments:32});var bd=new THREE.Mesh(ge,mat(0xc98b4f,{roughness:0.8}));bd.position.set(0,PY0,BZ-0.04);bd.castShadow=true;g.add(bd);
 [-1.0,1.0].forEach(function(px){var l=box(0.12,PY0+PH,0.12,0x9a6a3a);l.position.set(px,(PY0+PH)/2,BZ-0.12);g.add(l);var f=box(0.12,0.1,0.8,0x9a6a3a);f.position.set(px,0.12,BZ-0.3);g.add(f);});
 scene.add(g);
 function ln(xx,z,w,d){var m=box(w,0.03,d,0xffffff);m.position.set(xx,0.11,z);m.castShadow=false;scene.add(m);}ln(-0.3,0.95,1.8,0.08);})();
var HOLE=V(0,HY,BZ),NOSE=V(0,PY0+(470-212)/470*PH,BZ+0.12),INP=V(0,0.55,BZ-0.55);
var TH=[-0.6,1.3],Q={leo:[-1.3,0.5],bia:[-1.6,1.6],teo:[1.3,0.5],duda:[1.6,1.6]};
var FIN={bia:[-1.95,1.6],leo:[-0.65,1.6],teo:[0.65,1.6],duda:[1.95,1.6]},DF=[0,2.7];
var STY={leo:0,bia:3,teo:2,duda:1};
var LAUGHW=[[18.0,19.2],[24.0,25.4],[31.0,32.2]];
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
var CARRY={A:{aRx:-0.9,eR:-0.7,aRz:-0.1}};
function thr(t,t0,tr,p,tgt){var a=S(t,t0,tr-0.15),b=S(t,tr-0.15,tr),c=S(t,tr,tr+0.4);var arx=lerp(lerp(-0.9,1.0,a),-2.3,b);arx=lerp(arx,-0.5,c);
 return {p:p,yaw:yawTo(p,tgt)+0.25*(1-b)*a,pose:'none',face:'focus',pitch:-0.08*a+0.18*b*(1-c),A:{aRx:arx,eR:-0.3,aRz:-0.1,aLx:-1.1*a,eL:-0.5,aLz:0.2}};}
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
var ST={leo:[-4.2,-1.4],bia:[-4.4,1.8],teo:[4.2,-0.2],duda:[4.0,3.4]};
function QQ(n){return yawTo(Q[n],[0,0.2]);}// fila olhando para a linha/painel
function arrive(n){var p=Q[n],s=ST[n];return [hold(0,0.2,s,yawTo(s,p),'stand',CARRY),mv(0.2,2.6,[s,p],'run',ext({face:'happy'},CARRY)),turnTo(2.6,T.ARR,p,yawTo(s,p),QQ(n),'stand',ext({face:'happy'},CARRY))];}
function wait(n,o){return function(t){var s={p:Q[n],yaw:QQ(n),pose:'stand',face:'happy'};if(o&&o.ball)s.A=CARRY.A;
 if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';s.A=null;}if(t>=T.POP&&t<24.0){s.pose='none';s.face='wow';s.A={aLx:-1.6,aRx:-1.6,aLz:-0.6,aRz:0.6};}
 if(t>=T.LEAP&&t<31.0){s.pose='none';s.face='wow';s.A={aLx:-2.4,aRx:-2.4,aLz:0.3,aRz:-0.3,eL:-1.9,eR:-1.9};}
 if(t>=T.YAY){s.pose='cheer';s.A=null;s.face='happy';}if(o&&o.f)o.f(s,t);return s;};}
// turno: vai até a linha, arremessa, reage, volta
function turn(n,g0,tr,react,back0){var q=Q[n];
 return [mv(g0,g0+0.7,[q,TH],'walk',ext({face:'happy'},CARRY)),turnTo(g0+0.7,tr-0.6,TH,yawTo(q,TH),PI,'stand',ext({face:'focus'},CARRY)),
  cust(tr-0.6,tr+0.4,function(t){return thr(t,tr-0.6,tr,TH,[0,BZ]);}),cust(tr+0.4,back0,react),
  mv(back0,back0+0.7,[TH,q],'walk',{face:'happy'}),turnTo(back0+0.7,back0+1.0,q,yawTo(TH,q),QQ(n),'stand',{face:'happy'})];}
// LÉO
TL.leo=arrive('leo').concat([cust(T.ARR,4.4,wait('leo',{ball:1}))],turn('leo',4.4,T.TL,function(t){var s={p:TH,yaw:PI,pose:'none',face:'wow',A:{aLx:-0.3,aRx:-0.3,aLz:-0.8,aRz:0.8}};
  if(t>7.0){s.A={aLx:-0.2,aRx:-2.3,aRz:0.2,eR:-1.6};s.face='tongue';}return s;},8.0),
 [cust(9.0,T.ROW+0.2,wait('leo',{f:function(s,t){if(t>=28.0&&t<29.3){s.pose='none';s.A={aRx:-1.7,eR:-0.1,aLx:-0.2};s.yaw=yawTo(Q.leo,[0.4,0.5]);}}}))],
 [mv(T.ROW+0.2,T.ROW+1.8,[Q.leo,FIN.leo],'walk',{face:'happy'}),turnTo(T.ROW+1.8,T.ROW+2.1,FIN.leo,yawTo(Q.leo,FIN.leo),0,'stand',{face:'happy'}),hold(T.ROW+2.1,T.DANCE,FIN.leo,0,'cheer',{face:'happy'})],tail('leo'));
// BIA
TL.bia=arrive('bia').concat([cust(T.ARR,8.8,wait('bia',{ball:1}))],turn('bia',8.8,T.TB,function(t){var s={p:TH,yaw:PI,pose:'cheer',face:'happy'};
  if(t>T.RB){s.pose='none';s.face='wow';s.A={aLx:-1.6,aRx:-1.6,aLz:-0.6,aRz:0.6};s.yaw=lerpAng(PI,yawTo(TH,[0.75,-0.1]),S(t,12.0,12.5));}return s;},14.0),
 [cust(15.0,T.ROW,wait('bia',{f:function(s,t){if(t>=30.8&&t<32.0){s.pose='none';s.face='wow';s.A={aRx:-1.7,eR:-0.1,aLx:-0.2};}}}))],
 [mv(T.ROW,T.ROW+1.4,[Q.bia,FIN.bia],'walk',{face:'happy'}),turnTo(T.ROW+1.4,T.ROW+1.7,FIN.bia,yawTo(Q.bia,FIN.bia),0,'stand',{face:'happy'}),hold(T.ROW+1.7,T.DANCE,FIN.bia,0,'cheer',{face:'happy'})],tail('bia'));
// TEO
TL.teo=arrive('teo').concat([cust(T.ARR,14.8,wait('teo',{ball:1}))],turn('teo',14.8,T.TT,function(t){var s={p:TH,yaw:PI,pose:'cheer',face:'happy'};
  if(t>T.RT+0.3){var u=lin(t,T.RT+0.45,T.RT+0.9);s.pose='none';s.face='wow';s.pitch=0.25*Math.sin(PI*u);s.A={aLx:-2.6,aRx:-2.6,aLz:0.2,aRz:-0.2,eL:-1.8,eR:-1.8};}
  if(t>18.0){s.pose='laugh';s.face='tongue';s.A=null;s.pitch=0;}return s;},19.4),
 [cust(20.4,T.ROW+0.5,wait('teo',{f:function(s,t){if(t>=32.2&&t<33.6){s.pose='cheer';s.face='happy';}}}))],
 [mv(T.ROW+0.5,T.ROW+1.8,[Q.teo,FIN.teo],'walk',{face:'happy'}),turnTo(T.ROW+1.8,T.ROW+2.1,FIN.teo,yawTo(Q.teo,FIN.teo),0,'stand',{face:'happy'}),hold(T.ROW+2.1,T.DANCE,FIN.teo,0,'cheer',{face:'happy'})],tail('teo'));
// DUDA
TL.duda=arrive('duda').concat([cust(T.ARR,20.2,wait('duda',{ball:1,f:function(s,t){if(t>3.2&&t<4.7){s.pose='none';s.face='happy';s.A={aRx:-0.9,eR:-0.7,aLx:-1.8,aLz:0.2,eL:-0.2};s.yaw=yawTo(Q.duda,[0,BZ]);}}}))],
 turn('duda',20.2,T.TD,function(t){var s={p:TH,yaw:PI,pose:'cheer',face:'happy'};
  if(t>T.POP-0.1){s.pose='none';s.face='wow';s.A={aLx:-2.4,aRx:-2.4,aLz:0.3,aRz:-0.3,eL:-1.9,eR:-1.9};}
  if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';s.A=null;}
  if(t>25.6){s.pose='stand';s.face='happy';s.A=null;s.yaw=lerpAng(PI,yawTo(TH,[0.4,0.5]),S(t,26.4,27.0));}
  if(t>27.5&&t<28.0){s.pose='clap';}return s;},28.6),
 [cust(29.6,T.ROW,wait('duda'))],[mv(T.ROW,T.ROW+1.3,[Q.duda,FIN.duda],'walk',{face:'happy'}),turnTo(T.ROW+1.3,T.ROW+1.6,FIN.duda,yawTo(Q.duda,FIN.duda),0,'stand',{face:'happy'}),hold(T.ROW+1.6,T.DANCE,FIN.duda,0,'cheer',{face:'happy'})],tail('duda'));
// ----- Pipoca -----
var DB=[0.85,-2.35],DPOP=[0,-1.95],DPY=0.2,DFR=[0.4,0.5];
function popS(t0,t1){return cust(t0,t1,function(t){var l=S(t,t0,t0+0.4)*(1-S(t,t1-0.4,t1));return {p:DPOP,yaw:0,pose:'stand',tailF:40,tailA:1.1,hz:0.25*Math.sin(t*4)*l,hx:-0.15*l,y:lerp(-0.5,DPY,l)};});}
DG=[hold(0,0.4,[3.6,-3.2],-2.0,'stand'),mv(0.4,2.6,[[3.6,-3.2],[1.9,-2.8],DB],'drun'),turnTo(2.6,2.9,DB,yawTo([1.7,-2.9],DB),0,'sit'),
 hold(2.9,11.0,DB,0,'sit',{tailF:28}),hold(11.0,12.0,DB,0,'paw',{tailF:40}),
 hold(12.0,16.4,DB,0,'sit',{tailF:28}),hold(16.4,17.4,DB,0,'paw',{tailF:40}),
 hold(17.4,22.0,DB,0,'sit',{tailF:28}),mv(22.0,22.4,[DB,DPOP],'dwalk'),popS(22.4,T.OUT),
 mv(T.OUT,27.2,[DPOP,[1.7,-2.4],[1.7,-0.7],DFR],'drun',{tailF:40}),turnTo(27.2,27.4,DFR,yawTo([1.7,-0.7],DFR),yawTo(DFR,TH),'stand'),
 cust(27.4,29.4,function(t){return {p:DFR,yaw:yawTo(DFR,TH),pose:t<28.0?'stand':'sit',hx:t<27.8?0.4*Math.sin(PI*lin(t,27.4,27.8)):0,tailF:36};}),
 turnTo(29.4,29.6,DFR,yawTo(DFR,TH),PI,'stand'),mv(29.6,T.LEAP,[DFR,[0,-0.9]],'drun',{tailF:40}),
 cust(T.LEAP,30.7,function(t){var u=lin(t,T.LEAP,30.7);return {p:[0,lerp(-0.9,-2.4,u)],yaw:PI,pose:'drun',y:0.75*Math.sin(PI*u)+0.15*u,pitch:-0.5+1.0*u,legs:[-1.2,-1.2,1.2,1.2]};}),
 hold(30.7,31.2,[0,-2.4],PI,'stand'),turnTo(31.2,31.4,[0,-2.4],PI,0,'stand'),popS(31.4,34.8),
 hold(34.8,T.ROW,DPOP,0,'party'),mv(T.ROW,37.0,[DPOP,[1.7,-2.4],[2.6,0.0],[2.6,2.8],DF],'drun',{tailF:40}),turnTo(37.0,37.3,DF,-PI/2,0,'sit'),hold(37.3,T.DANCE,DF,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DF,0,'party')];
// ----- bolinhas -----
function mkBall(c){var b=new THREE.Mesh(new THREE.SphereGeometry(0.17,18,14),mat(c,{roughness:0.6}));b.castShadow=true;scene.add(b);return b;}
var BALLS={leo:mkBall(0xff4d4d),bia:mkBall(0xffd23f),teo:mkBall(0x4fa3ff),duda:mkBall(0x34d399)};var BR=0.17;
var GY=[0.75,-0.1],GT=[-0.3,2.4],GD=[0.2,0.95];
var SCH={
 leo:[[0,T.TL,['h','leo']],[T.TL,6.6,'F',['h','leo'],['p',NOSE],0.5],[6.6,7.1,'F',['p',NOSE],['g',0.5,-0.9],0.3],[7.1,7.6,'R',[0.5,-0.9],[0.9,-0.6]],[7.6,999,['g',0.9,-0.6]]],
 bia:[[0,T.TB,['h','bia']],[T.TB,10.6,'F',['h','bia'],['p',HOLE],0.7],[10.6,10.8,'F',['p',HOLE],['p',INP],0.1],[10.8,T.RB,['x']],[T.RB,12.2,'F',['p',HOLE],['g',0.4,0.6],0.6],[12.2,12.9,'R',[0.4,0.6],GY],[12.9,999,['g',GY[0],GY[1]]]],
 teo:[[0,T.TT,['h','teo']],[T.TT,16.6,'F',['h','teo'],['p',HOLE],0.7],[16.6,16.8,'F',['p',HOLE],['p',INP],0.1],[16.8,T.RT,['x']],[T.RT,17.5,'F',['p',HOLE],['head','teo'],0.5],[17.5,18.0,'F',['head','teo'],['g',-0.5,1.9],0.5],[18.0,18.6,'R',[-0.5,1.9],GT],[18.6,999,['g',GT[0],GT[1]]]],
 duda:[[0,T.TD,['h','duda']],[T.TD,22.4,'F',['h','duda'],['p',HOLE],0.7],[22.4,22.6,'F',['p',HOLE],['p',INP],0.1],[22.6,23.0,['x']],[23.0,T.DROP,['m']],[T.DROP,27.8,'F',['m'],['g',GD[0],GD[1]],0.1],[27.8,999,['g',GD[0],GD[1]]]]};
var _hp=new THREE.Vector3();
function live(a){var k=a[0];
 if(k==='h'){KIDS[a[1]].aR.e.children[1].getWorldPosition(_hp);return _hp.clone().add(V(0,-0.05,0));}
 if(k==='head'){KIDS[a[1]].head.getWorldPosition(_hp);return _hp.clone().add(V(0,0.55,0));}
 if(k==='m'){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.1,0.55));}
 if(k==='p')return a[1].clone();if(k==='x')return V(0,-5,0);
 return V(a[1],BR,a[2]);}
var PC={};
function ptAt(a,tq,tnow){if(a[0]==='g'||a[0]==='p')return live(a);var key=a.join()+tq.toFixed(3);if(PC[key])return PC[key].clone();var r;
 if(a[0]==='m'){applyDog(tq);dog.root.updateMatrixWorld(true);r=live(a);applyDog(tnow);dog.root.updateMatrixWorld(true);}
 else{var n=a[1];applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);r=live(a);applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);}
 PC[key]=r.clone();return r;}
function place(b,L,t){var s=L[0];for(var i=0;i<L.length;i++)if(t>=L[i][0])s=L[i];b.visible=true;
 if(s[2]==='F'){var a=ptAt(s[3],s[0],t),c=ptAt(s[4],s[1],t),u=clamp((t-s[0])/(s[1]-s[0]),0,1);var top=Math.max(a.y,c.y)+s[5],m=a.clone().lerp(c,0.5);m.y=2*top-(a.y+c.y)/2;var v=1-u;
  b.position.copy(a.clone().multiplyScalar(v*v).add(m.multiplyScalar(2*v*u)).add(c.clone().multiplyScalar(u*u)));b.rotation.set(t*7,t*3,0);return;}
 if(s[2]==='R'){var w=1-Math.pow(1-lin(t,s[0],s[1]),2);b.position.set(lerp(s[3][0],s[4][0],w),BR,lerp(s[3][1],s[4][1],w));b.rotation.set(w*5,0,0);return;}
 if(s[2][0]==='x'){b.visible=false;return;}b.position.copy(live(s[2]));}
EXTRA=function(t){Object.keys(BALLS).forEach(function(n){place(BALLS[n],SCH[n],t);});};
BURST=[[T.YAY,[0,-0.6],2.2],[T.DANCE,[0,2.6],2.2],[T.DANCE+3,[0,2.6],2.2]];
BW=[['Boca do palhaço! Acerta a boca!',3.2,4.7,kp('duda',2.9,0.8),1.2],['Bati no nariz!',6.8,8.0,kp('leo',2.9,0),1],['Acertei!',10.7,11.6,kp('bia',2.9,0),0.9],
 ['Ué? A bola voltou!',12.4,13.8,kp('bia',2.9,0),1.1],['O palhaço devolveu!',17.8,19.2,kp('teo',2.9,0),1.1],['É o Pipoca!',23.2,24.6,kp('duda',2.9,-1.0),1],
 ['Agora é a vez do Pipoca!',28.0,29.3,kp('leo',2.9,0.6),1.1],['Ele pulou na boca!',30.8,32.0,kp('bia',2.9,0.6),1.1],['Dez pontos pro Pipoca!',32.2,33.6,kp('teo',2.9,0.6),1.1],
 ['Você acertaria a boca do palhaço?',50.5,54.5,kp('duda',2.9,0.9),1.35]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
var EXB=[[-1.4,BZ],[1.4,BZ]];
function PANC(a0,a1,e0,e1,t0,t1,zm){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.08,EXB,zm||1.12);};}
var FL=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ARR,PANC(35,12,50,34,0,T.ARR)],[T.ARR,T.POP,PANC(12,20,34,34,T.ARR,T.POP)],[T.POP,T.OUT,PANC(20,18,34,36,T.POP,T.OUT,1.2)],[T.OUT,29.6,PANC(18,15,36,34,T.OUT,29.6)],
 [29.6,T.YAY,PANC(15,5,34,30,29.6,T.YAY)],[T.YAY,T.ROW+0.4,PANC(5,0,30,34,T.YAY,T.ROW+0.4)],
 [T.ROW+0.4,T.DANCE,function(t){return mixCam(frameC(ALL,0,34,46,0.1,[]),FL(),ez(lin(t,T.ROW+0.4,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[T.TL,'throw'],[6.6,'boing'],[7.0,'laugh'],[T.TB,'throw'],[10.6,'plop'],[10.7,'ta'],[T.RB,'whoosh'],[T.TT,'throw'],[16.6,'plop'],[T.RT,'whoosh'],[17.5,'boing'],[18.0,'laugh'],
 [T.TD,'throw'],[22.4,'plop'],[T.POP,'pop'],[23.3,'bark'],[24.0,'laugh'],[T.OUT,'run'],[T.DROP,'boing'],[T.LEAP,'whoosh'],[30.6,'plop'],[31.0,'laugh'],[T.POP2,'pop'],[32.3,'bark'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
