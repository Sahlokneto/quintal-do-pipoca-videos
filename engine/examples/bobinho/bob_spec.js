// ===== Bobinho =====
makeBubs([['Pipoca, você é o bobinho!',36],['Au?',90],['Quase, Pipoca!',58],['Ele ficou tonto!',52],['Por cima dele!',58],['Ops! Escorregou!',50],
 ['O Teo é o bobinho!',48],['Passa a bola, Pipoca!',40],['Ele não quer soltar!',42],['Que craque!',66],['Peguei! Saí do meio!',44],['Você já foi o bobinho?',40]]);
radio.visible=false;
// roda de giz
(function(){var g=new THREE.Mesh(new THREE.TorusGeometry(1.45,0.04,6,60),mat(0xffffff));g.rotation.x=PI/2;g.position.set(0,0.1,-0.2);g.castShadow=false;scene.add(g);})();
var T={ARR:3.0,P1:5.6,SPIN:12.2,FUMB:21.3,GRAB:22.45,SWAP:24.6,NOSE:29.6,TOSS:32.4,HEAD:33.2,YAY:34.2,ROW:36.8,DANCE:39.0,WAVE:55.5,END:60};
var END=T.END;
var C=[0,-0.2],P0={leo:[0,-2.0],bia:[1.4,-0.2],duda:[-1.4,-0.2],teo:[0,1.6]};
var FIN={duda:[-1.95,2.6],leo:[-0.65,2.6],teo:[0.65,2.6],bia:[1.95,2.6]},DF=[0,3.6];
var STY={leo:0,bia:3,teo:2,duda:1};
var LAUGHW=[[13.6,14.9],[22.2,23.1],[28.2,29.2],[33.3,34.1]];
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
// passes: [soltar, chegar, de, para, altura]
var PS=[[5.6,6.4,'leo','bia',0.7],[7.6,8.6,'bia','duda',1.5],[9.8,10.6,'duda','teo',0.8],[12.1,13.1,'teo','leo',1.6],[15.6,16.5,'leo','duda',0.9],[18.0,19.0,'duda','bia',1.4]];
function thr(t,t0,tr,p,tgt){var a=S(t,t0,tr-0.15),b=S(t,tr-0.15,tr),c=S(t,tr,tr+0.4);var arx=lerp(lerp(-0.9,1.0,a),-2.3,b);arx=lerp(arx,-0.5,c);
 return {p:p,yaw:yawTo(p,tgt)+0.25*(1-b)*a,pose:'none',face:'focus',pitch:-0.08*a+0.18*b*(1-c),A:{aRx:arx,eR:-0.3,aRz:-0.1,aLx:-1.1*a,eL:-0.5,aLz:0.2}};}
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
var ST={leo:[-3.6,-4.4],bia:[4.0,-1.5],teo:[-3.8,3.4],duda:[-4.2,-0.8]};
function arrive(n,o){var p=P0[n],s=ST[n];return [hold(0,0.2,s,yawTo(s,p),'stand',o),mv(0.2,2.6,[s,p],'run',ext({face:'happy'},o)),turnTo(2.6,T.ARR,p,yawTo(s,p),yawTo(p,C),'stand',ext({face:'happy'},o))];}
// jogo genérico da roda: segura, arremessa, olha
function play(n,t,p){var y=yawTo(p,C);
 for(var i=0;i<PS.length;i++){var s=PS[i];
  if(s[2]===n&&t>=s[0]-0.6&&t<s[0]+0.4)return thr(t,s[0]-0.6,s[0],p,P0[s[3]]);
  if(s[3]===n&&t>=s[1]-0.25&&t<(i+1<PS.length&&PS[i+1][2]===n?PS[i+1][0]-0.6:s[1]+0.9)){var e=t<s[1]+0.3;return {p:p,yaw:y,pose:'hold',face:e?'focus':'happy',y:e?0:hopAt(t,s[1]+0.3,0.35,0.15)};}}
 if(inW(t,LAUGHW))return {p:p,yaw:y,pose:'laugh',face:'tongue'};
 return {p:p,yaw:y,pose:'stand',face:'happy'};}
// ----- crianças -----
var CARRY={A:{aRx:-0.9,eR:-0.7,aRz:-0.1}};
function goFin(n,t0,via){var e=FIN[n],pts=[P0[n]].concat(via,[e]),pr=pts[pts.length-2];if(n==='teo'){pts[0]=C;}
 return [mv(t0,t0+1.5,pts,'walk',{face:'happy'}),turnTo(t0+1.5,t0+1.8,e,yawTo(pr,e),0,'stand',{face:'happy'}),hold(t0+1.8,T.DANCE,e,0,'cheer',{face:'happy'})];}
function yayP(n){return function(t){var p=P0[n],s=play(n,t,p);
 if(t>=26.2&&t<T.YAY)s.yaw=yawTo(p,lerp(0,1,1)?[0,1.0]:C);
 if(t>=T.YAY){s.pose='cheer';s.face='happy';s.y=0;}
 return s;};}
TL.leo=arrive('leo',CARRY).concat([cust(T.ARR,T.ROW+0.4,function(t){var s=yayP('leo')(t);if(t<5.0){s.pose='stand';s.A=CARRY.A;if(t>3.2&&t<4.6){s.pose='none';s.A={aRx:-0.9,eR:-0.7,aLx:-1.6,aLz:0.3,eL:-0.4};}}return s;})],
 goFin('leo',T.ROW+0.4,[[-0.75,-0.9],[-0.75,1.4]]),tail('leo'));
TL.bia=arrive('bia').concat([cust(T.ARR,T.ROW+0.2,function(t){var s=yayP('bia')(t);if(t>13.4&&t<14.8){s.pose='laugh';s.face='tongue';}return s;})],goFin('bia',T.ROW+0.2,[]),tail('bia'));
TL.duda=arrive('duda').concat([cust(T.ARR,T.ROW,function(t){var s=yayP('duda')(t);if(t>23.2&&t<24.6){s.pose='none';s.face='happy';s.A={aRx:-1.7,eR:-0.1,aRz:-0.2,aLx:-0.2};s.yaw=yawTo(P0.duda,P0.teo);}return s;})],goFin('duda',T.ROW,[]),tail('duda'));
var TM=[[-0.7,0.7]];
TL.teo=arrive('teo').concat([cust(T.ARR,20.4,function(t){return play('teo',t,P0.teo);}),
 cust(20.4,T.SWAP+0.2,function(t){var p=P0.teo;
  if(t<T.FUMB)return {p:p,yaw:PI,pose:'hold',face:'focus'};
  if(t<22.4){var k=1-S(t,21.9,22.3);return {p:p,yaw:PI,pose:'none',pitch:-0.25*Math.sin(PI*clamp((t-T.FUMB)/0.6,0,1)),face:'wow',A:{aLx:-1.0-0.8*Math.abs(Math.sin(t*14)),aRx:-1.0-0.8*Math.abs(Math.cos(t*14)),aLz:0.5,aRz:-0.5,eL:-1.0,eR:-1.0}};}
  return {p:p,yaw:PI,pose:'laugh',face:'tongue'};}),
 mv(T.SWAP+0.2,26.0,[P0.teo,TM[0],C],'walk',{face:'happy'}),turnTo(26.0,26.3,C,yawTo(TM[0],C),0,'stand',{face:'happy'}),
 cust(26.3,T.ROW+0.6,function(t){var p=C,s={p:p,yaw:0,pose:'stand',face:'happy'};
  if(t<27.7){s.pose='none';s.A={aLx:-1.3,aRx:-1.3,aLz:0.5,aRz:-0.5,eL:-0.4,eR:-0.4};s.y=hopAt(t,26.4,0.4,0.15)+hopAt(t,26.9,0.4,0.15);}
  else if(t<29.4){s.pose='none';s.face='wow';s.A={aLx:-0.5,aRx:-0.5,aLz:-0.8,aRz:0.8,eL:-0.4,eR:-0.4};}
  else if(t<T.TOSS){s.pose='clap';}
  else if(t<T.HEAD){s.pose='look';s.face='wow';}
  else if(t<T.HEAD+0.5){var u=lin(t,T.HEAD,T.HEAD+0.5);s.pose='none';s.face='wow';s.pitch=0.25*Math.sin(PI*u);s.y=-0.1*Math.sin(PI*u);s.A={aLx:-1.2,aRx:-1.2,aLz:0.35,aRz:-0.35,eL:-0.6,eR:-0.6};}
  else if(t<36.1){s.pose='hold';s.face='happy';s.y=t>T.YAY?Math.abs(Math.sin(t*9))*0.16:0;}
  else{var a=S(t,36.1,36.4),b=S(t,36.4,36.8);s.pose='none';s.face='happy';s.A={aLx:lerp(-0.4,-1.6,b),aRx:lerp(-0.4,-1.6,b),aLz:0.3,aRz:-0.3,eL:-0.3,eR:-0.3};}
  return s;})].concat(goFin('teo',T.ROW+0.6,[[0.55,1.0]]),tail('teo')));
// ----- Pipoca (o bobinho) -----
var G1=[0.35,0.55],G2=[0.22,0.32],DGB=[0.22,-0.12];
var DK=[[0,4.2,1.6],[0.4,4.2,1.6],[2.6,0,-0.2],[5.75,0,-0.2],[6.35,0.6,-0.2],[7.0,0.6,-0.2],[7.5,0,-0.2],[9.9,0,-0.2],[10.5,-0.15,0.55],[11.0,-0.15,0.55],[11.6,0,-0.2],
 [15.7,0,-0.2],[16.35,-0.6,-0.45],[19.05,-0.6,-0.45],[19.6,0,-0.2],[21.35,0,-0.2],[21.9,DGB[0],DGB[1]],[24.7,DGB[0],DGB[1]],[25.4,0.85,0.65],[26.2,0,1.6],[36.8,0,1.6],[37.6,0,2.6],[38.0,DF[0],DF[1]]];
function dkAt(t){for(var i=1;i<DK.length;i++){if(t<=DK[i][0]){var a=DK[i-1],b=DK[i],u=lin(t,a[0],b[0]);var mvg=(a[1]!==b[1]||a[2]!==b[2]);return {p:[lerp(a[1],b[1],ez(u)),lerp(a[2],b[2],ez(u))],mv:mvg&&u>0&&u<1,dir:Math.atan2(b[1]-a[1],b[2]-a[2])};}}var l=DK[DK.length-1];return {p:[l[1],l[2]],mv:false,dir:0};}
function ballGuess(t){for(var i=0;i<PS.length;i++){var s=PS[i];if(t>=s[0]-0.6&&t<s[1])return L2(P0[s[2]],P0[s[3]],lin(t,s[0],s[1]));
 if(t>=s[1]&&(i+1===PS.length||t<PS[i+1][0]-0.6))return P0[s[3]];}if(t<PS[0][0])return P0.leo;return P0.teo;}
var JUMPS=[[7.85,8.6],[18.25,19.0]];
DG=[cust(0,END+2,function(t){var k=dkAt(t),s={p:k.p,yaw:0,pose:'stand',tailF:26,tailA:0.9};
 if(k.mv){s.pose='drun';s.yaw=k.dir;}
 else if(t<T.ARR){s.yaw=-PI/2;}
 else if(t<T.FUMB){s.yaw=yawTo(k.p,ballGuess(t));s.pose=t<5.4?'sit':'stand';}
 if(t>=4.7&&t<5.3){s.pose='bark';}
 JUMPS.forEach(function(j){if(t>=j[0]&&t<j[1]){var u=lin(t,j[0],j[1]);s.pose='hind';s.lift=Math.sin(PI*u);s.y=0.5*Math.sin(PI*u);s.wig=0;}});
 if(t>=T.SPIN&&t<13.9){var u=lin(t,T.SPIN,13.9);s.yaw=yawTo(k.p,P0.teo)+ez(u)*4*PI;s.pose=u<0.95?'drun':'stand';}
 if(t>=13.9&&t<15.4){s.pose='stand';s.roll=0.25*Math.sin(t*6)*(1-lin(t,14.9,15.4));s.yaw=PI+0.4*Math.sin(t*3);s.hz=0.3*Math.sin(t*5);}
 if(t>=T.FUMB&&!k.mv&&t<T.SWAP){s.yaw=yawTo(k.p,G2);if(t<T.GRAB+0.1){s.pose='sniff';}else if(t<23.4){s.pose='party';}else s.pose='stand';s.tailF=40;}
 if(t>=26.2&&t<T.ROW){s.yaw=PI;s.pose='sit';
  if(t>=27.8&&t<29.3){s.yaw=PI+0.35*Math.sin((t-27.8)*12);}
  if(t>=29.3&&t<T.YAY){var lf=S(t,29.3,29.7);s.pose='hind';s.lift=lf;s.wig=t>T.TOSS?1:0;s.tailF=40;s.tailA=1.1;}
  if(t>=T.YAY){s.pose='party';}}
 if(t>=T.ROW&&k.mv){s.pose='dwalk';}
 if(t>=38.0){s.yaw=0;s.pose=t<T.DANCE?'sit':'party';}
 return s;})];
// ----- bola -----
var BALL=new THREE.Group();scene.add(BALL);
(function(){var b=new THREE.Mesh(new THREE.SphereGeometry(0.24,22,16),mat(0xffd23f,{roughness:0.8}));b.castShadow=true;BALL.add(b);
 [0,PI/2].forEach(function(r){var s=new THREE.Mesh(new THREE.TorusGeometry(0.242,0.035,8,28),mat(0x4fa3ff,{roughness:0.8}));s.rotation.y=r;BALL.add(s);});})();
var BR=0.24;
var BS=[[0,5.0,['h','leo']]];
PS.forEach(function(s,i){var from=['h',s[2]],to=['2',s[3]];BS.push([s[0],s[1],'F',from,to,s[4]]);var nx=(i+1<PS.length)?PS[i+1][0]:20.5;BS.push([s[1],nx-0.6,to]);BS.push([nx-0.6,nx,['h',s[3]]]);});
BS[0]=[0,5.0,['h','leo']];BS.splice(1,0,[5.0,5.6,['h','leo']]);
BS.push([20.5,T.FUMB,'F',['h','bia'],['belly','teo'],0.5],[T.FUMB,21.9,'F',['belly','teo'],['g',G1[0],G1[1]],0.5],[21.9,22.3,'R',G1,G2],[22.3,T.GRAB,'F',['g',G2[0],G2[1]],['m'],0.05],
 [T.GRAB,T.NOSE,['m']],[T.NOSE,T.TOSS,['nose']],[T.TOSS,T.HEAD,'F',['nose'],['head','teo'],1.1],[T.HEAD,33.7,'F',['head','teo'],['2','teo'],0.35],[33.7,36.4,['2','teo']],
 [36.4,37.0,'F',['2','teo'],['m'],0.5],[37.0,999,['m']]);
var _hp=new THREE.Vector3(),_hq=new THREE.Vector3();
function live(a){var k=a[0];
 if(k==='h'){KIDS[a[1]].aR.e.children[1].getWorldPosition(_hp);return _hp.clone().add(V(0,-0.05,0));}
 if(k==='2'){KIDS[a[1]].aR.e.children[1].getWorldPosition(_hp);KIDS[a[1]].aL.e.children[1].getWorldPosition(_hq);var m=_hp.clone().add(_hq).multiplyScalar(0.5);
  var y=KIDS[a[1]].root.rotation.y;m.x+=Math.sin(y)*0.12;m.z+=Math.cos(y)*0.12;return m;}
 if(k==='belly')return KIDS[a[1]].root.localToWorld(V(0,2.0,0.9));
 if(k==='head'){KIDS[a[1]].head.getWorldPosition(_hp);return _hp.clone().add(V(0,0.62,0));}
 if(k==='m'){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.1,0.55));}
 if(k==='nose'){dog.head.updateMatrixWorld(true);var q=dog.head.localToWorld(V(0,0.1,0.45));q.y+=0.28;return q;}
 return V(a[1],BR,a[2]);}
var PC={};
function ptAt(a,tq,tnow){if(a[0]==='g')return live(a);var key=a.join()+tq.toFixed(3);if(PC[key])return PC[key].clone();var r;
 if(a[0]==='m'||a[0]==='nose'){applyDog(tq);dog.root.updateMatrixWorld(true);r=live(a);applyDog(tnow);dog.root.updateMatrixWorld(true);}
 else{var n=a[1];applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);r=live(a);applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);}
 PC[key]=r.clone();return r;}
function ballAt(t){var s=BS[0];for(var i=0;i<BS.length;i++)if(t>=BS[i][0])s=BS[i];
 if(s[2]==='F'){var a=ptAt(s[3],s[0],t),b=ptAt(s[4],s[1],t),u=clamp((t-s[0])/(s[1]-s[0]),0,1);var top=Math.max(a.y,b.y)+s[5],m=a.clone().lerp(b,0.5);m.y=2*top-(a.y+b.y)/2;var v=1-u;
  return {p:a.clone().multiplyScalar(v*v).add(m.multiplyScalar(2*v*u)).add(b.clone().multiplyScalar(u*u)),spin:true};}
 if(s[2]==='R'){var w=1-Math.pow(1-lin(t,s[0],s[1]),2);return {p:V(lerp(s[3][0],s[4][0],w),BR,lerp(s[3][1],s[4][1],w)),roll:w*Math.hypot(s[4][0]-s[3][0],s[4][1]-s[3][1])/BR,dir:Math.atan2(s[4][0]-s[3][0],s[4][1]-s[3][1])};}
 var p=live(s[2]);if(s[2][0]==='nose'){var bb=t-T.NOSE;p.y+=0.45*Math.abs(Math.sin(bb*PI*1.6))*S(bb,0,0.4);return {p:p,spin:true};}
 return {p:p};}
EXTRA=function(t){var b=ballAt(t);BALL.position.copy(b.p);if(b.spin)BALL.rotation.set(t*7,t*3,0);else if(b.roll!=null)BALL.rotation.set(b.roll,b.dir,0,'YXZ');};
BURST=[[T.YAY,[0,0.6],1.8],[T.DANCE,[0,2.6],2.2],[T.DANCE+3,[0,2.6],2.2]];
BW=[['Pipoca, você é o bobinho!',3.2,4.6,kp('leo',2.9,0),1.1],['Au?',4.7,5.4,dp(1.3,0),0.8],['Quase, Pipoca!',10.8,12.0,kp('teo',2.9,0),1],
 ['Ele ficou tonto!',13.4,14.8,kp('bia',2.9,0),1],['Por cima dele!',17.0,18.0,kp('duda',2.9,0),1],['Ops! Escorregou!',21.6,22.9,kp('teo',2.9,0),1],
 ['O Teo é o bobinho!',23.2,24.6,kp('duda',2.9,0),1],['Passa a bola, Pipoca!',26.3,27.7,kp('teo',2.9,0),1.1],['Ele não quer soltar!',28.0,29.3,kp('leo',2.9,0),1.1],
 ['Que craque!',30.4,31.6,kp('bia',2.9,0),1],['Peguei! Saí do meio!',33.8,35.2,kp('teo',2.9,0),1.1],['Você já foi o bobinho?',50.5,54.5,kp('bia',2.9,-0.6),1.3]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
var EXR=[[0,-2.5],[0,2.1],[-1.9,-0.2],[1.9,-0.2]];
function PANC(a0,a1,e0,e1,t0,t1,zm){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXR,zm||1.3);};}
var FL=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ARR,PANC(40,30,62,58,0,T.ARR)],[T.ARR,12.0,PANC(30,-25,58,60,T.ARR,12.0)],[12.0,20.0,PANC(-25,25,60,58,12.0,20.0)],[20.0,24.4,PANC(25,30,58,56,20.0,24.4)],
 [24.4,26.4,PANC(30,28,56,50,24.4,26.4,1.1)],[26.4,T.YAY,PANC(28,18,50,48,26.4,T.YAY,1.05)],[T.YAY,T.ROW+0.4,PANC(18,8,48,46,T.YAY,T.ROW+0.4,1.05)],
 [T.ROW+0.4,T.DANCE,function(t){return mixCam(frameC(ALL,0,46,46,0.12,[]),FL(),ez(lin(t,T.ROW+0.4,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[4.7,'bark'],[5.6,'throw'],[7.6,'throw'],[7.9,'boing'],[9.8,'throw'],[12.1,'throw'],[T.SPIN,'spin'],[13.6,'laugh'],[15.6,'throw'],[18.0,'throw'],[18.3,'boing'],
 [20.5,'throw'],[T.FUMB,'boing'],[22.3,'pop'],[22.3,'laugh'],[23.3,'whistle'],[27.8,'bark'],[28.2,'laugh'],[T.NOSE,'trick'],[T.TOSS,'throw'],[T.HEAD,'boing'],[33.3,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
