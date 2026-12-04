// ===== Dança do Jornal =====
makeBubs([['Dança do jornal!',56],['Solta o som, Pipoca!',44],['Dobra o jornal!',56],['Tá ficando apertado!',40],['Dobra de novo!',58],
 ['Segura firme, Bia!',46],['Ops! Pisei fora!',50],['Ganhamos!',72],['O Pipoca cabe inteirinho!',36],['Campeão do jornal!',44],['Você cabe num jornal dobrado?',30]]);
var R=[0,-2.75],DJP=[0,-2.0];
radio.position.set(R[0],0,R[1]);radio.rotation.y=0;
var T={ARR:3.0,P1:5.2,M1:5.6,S1:12.0,F1:13.0,P2:14.8,M2:15.2,S2:21.2,F2:22.2,P3:24.2,M3:24.6,WOB:28.4,FALL:29.4,S3:31.2,GRAB:32.6,DROP:34.0,SIT:34.3,YAY:36.2,ROW:38.0,DANCE:40.0,WAVE:55.5,END:60};
var END=T.END;
var PAWS=[T.P1,T.S1-0.2,T.P2,T.S2-0.2,T.P3,T.S3-0.2];
var MUS=[[T.M1,T.S1],[T.M2,T.S2],[T.M3,T.S3],[T.DANCE,END+2]];
function musicOn(t){return MUS.some(function(m){return t>=m[0]&&t<m[1];});}
function mt(t){var s=0;MUS.forEach(function(m){s+=clamp(t,m[0],m[1])-m[0];});return s;}
function th(t){return 0.55*Math.sin(0.9*mt(t));}
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
// ----- folhas de jornal -----
var PY=0.11;
function newsTex(){var c=document.createElement('canvas');c.width=280;c.height=200;var x=c.getContext('2d');x.fillStyle='#f3efe3';x.fillRect(0,0,280,200);
 x.fillStyle='#222';x.font='900 30px Georgia, serif';x.fillText('O QUINTAL',62,34);x.fillRect(10,42,260,4);
 x.fillStyle='#9aa3ad';x.fillRect(14,54,110,70);x.fillStyle='#c6a15b';x.beginPath();x.arc(69,92,20,0,6.3);x.fill();
 x.fillStyle='#555';for(var i=0;i<9;i++){x.fillRect(134,56+i*8,128,4);}for(var j=0;j<8;j++){x.fillRect(14,134+j*8,(j%3===2)?80:120,4);x.fillRect(146,134+j*8,(j%4===3)?70:116,4);}
 var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
var NT=newsTex(),NMAT=new THREE.MeshStandardMaterial({map:NT,roughness:0.9});
function pbox(w,d){var m=new THREE.Mesh(new THREE.BoxGeometry(w,0.02,d),NMAT);m.receiveShadow=true;m.castShadow=false;scene.add(m);return m;}
var C0={A:[-0.95,-0.9],B:[0.95,-0.9]},DIR={A:-1,B:1},C1={},C2={};
Object.keys(C0).forEach(function(k){C1[k]=[C0[k][0]+DIR[k]*0.35,C0[k][1]];C2[k]=[C1[k][0],C1[k][1]-0.25];});
var SHEET={};
Object.keys(C0).forEach(function(k){var s={full:pbox(1.4,1.0),half:pbox(0.7,1.0),quar:pbox(0.7,0.5)};
 s.p1=new THREE.Group();scene.add(s.p1);s.f1=pbox(0.7,1.0);scene.remove(s.f1);s.p1.add(s.f1);s.f1.position.x=-DIR[k]*0.35;
 s.p2=new THREE.Group();scene.add(s.p2);s.f2=pbox(0.7,0.5);scene.remove(s.f2);s.p2.add(s.f2);s.f2.position.z=0.25;SHEET[k]=s;});
var FD=1.1;
function sheets(t){Object.keys(SHEET).forEach(function(k){var s=SHEET[k],c0=C0[k],c1=C1[k],c2=C2[k];
 s.full.visible=t<T.F1;s.full.position.set(c0[0],PY,c0[1]);
 s.half.visible=t>=T.F1&&t<T.F2;s.half.position.set(c1[0],PY,c1[1]);
 s.p1.visible=t>=T.F1&&t<T.F2;s.p1.position.set(c0[0],PY+0.022,c0[1]);s.p1.rotation.set(0,0,-DIR[k]*PI*ez(lin(t,T.F1,T.F1+FD)));
 s.quar.visible=t>=T.F2;s.quar.position.set(c2[0],PY+0.02,c2[1]);s.quar.scale.y=2;
 s.p2.visible=t>=T.F2;s.p2.position.set(c1[0],PY+0.045,c1[1]);s.p2.rotation.set(-PI*ez(lin(t,T.F2,T.F2+FD)),0,0);});}
// pedacinho de jornal do Pipoca
var PPc=[0.6,-2.5],MINI=pbox(0.5,0.4);MINI.scale.y=2;
// ----- pares -----
var PAIR={leo:'A',bia:'A',teo:'B',duda:'B'},SIDE={leo:1,bia:0,teo:0,duda:1};
var RND=[{c:C0,psi:0,r:0.45},{c:C1,psi:PI/2,r:0.32},{c:C2,psi:0,r:0.26}];
function slot(n,ri,t){var R_=RND[ri],c=R_.c[PAIR[n]],a=th(t)+R_.psi+(SIDE[n]?PI:0);return [c[0]+R_.r*Math.cos(a),c[1]+R_.r*Math.sin(a)];}
function partner(n){return {leo:'bia',bia:'leo',teo:'duda',duda:'teo'}[n];}
function outP(n,ri,t,d){var R_=RND[ri],c=R_.c[PAIR[n]],a=th(t)+R_.psi+(SIDE[n]?PI:0);return [c[0]+d*Math.cos(a),c[1]+d*Math.sin(a)];}
function pairS(n,ri,t){var p=slot(n,ri,t),q=slot(partner(n),ri,t),b=t*BPM/60,on=musicOn(t);
 var s={p:p,yaw:yawTo(p,q),pose:'none',face:'happy',y:0.07,A:{aLx:-1.25,aRx:-1.25,eL:-0.35,eR:-0.35,aLz:0.15,aRz:-0.15}};
 if(ri===2)s.A={aLx:-1.45,aRx:-1.45,eL:-0.9,eR:-0.9,aLz:0.75,aRz:-0.75};
 if(on){s.y+=0.1*Math.abs(Math.sin(PI*b));s.roll=0.08*Math.sin(PI*b);s.face=(Math.floor(b/4)%2)?'tongue':'happy';}
 return s;}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,1.6],bia:[-0.65,1.6],teo:[1.95,1.6],duda:[0.65,1.6]},DF=[0,2.6],FP=[0,0.45];
var STARTS={leo:[-4.3,1.4],bia:[-3.4,-3.6],teo:[3.6,-3.4],duda:[4.3,1.6]};
var TEOF=null;
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
function foldSeq(n,ri,tS,tF,tM){var p0=slot(n,ri,tS),o=ri===0?[p0[0],p0[1]+(SIDE[n]?-0.75:0.75)]:outP(n,ri,tS,0.9),c=RND[ri].c[PAIR[n]],p1=slot(n,ri+1,tM);
 return [mv(tS+0.4,tS+0.95,[p0,o],'walk',{face:'happy'}),
  cust(tS+0.95,tF+FD+0.1,function(t){var u=S(t,tS+0.95,tS+1.2)*(1-S(t,tF+FD-0.1,tF+FD+0.1));return {p:o,yaw:yawTo(o,c),pose:'none',pitch:0.5*u,face:'focus',A:{aLx:lerp(-0.2,-1.3,u),aRx:lerp(-0.2,-1.3,u),eL:-0.3,eR:-0.3,aLz:0.2,aRz:-0.2}};}),
  mv(tF+FD+0.1,tM-0.25,[o,p1],'walk',{face:'happy'})];}
['leo','bia','teo','duda'].forEach(function(n){var s0=STARTS[n],p0=slot(n,0,2.6);
 var L=[hold(0,0.2,s0,yawTo(s0,p0),'stand'),mv(0.2,2.6,[s0,p0],'run',{face:'happy'}),cust(2.6,T.S1+0.4,function(t){return pairS(n,0,t);})];
 L=L.concat(foldSeq(n,0,T.S1,T.F1,T.M2));L.push(cust(T.M2-0.25,T.S2+0.4,function(t){return pairS(n,1,t);}));
 L=L.concat(foldSeq(n,1,T.S2,T.F2,T.M3));L.push(cust(T.M3-0.25,T.ROW,function(t){return pairS(n,2,t);}));
 TL[n]=L;});
// Teo se desequilibra e cai fora
(function(){var p=slot('teo',2,T.WOB),c=C2.B,d=[p[0]-c[0],p[1]-c[1]],l=Math.hypot(d[0],d[1]);TEOF=[p[0]+0.15,p[1]+0.8];var y0=yawTo(p,slot('duda',2,T.WOB));
 TL.teo[TL.teo.length-1].t1=T.WOB;
 TL.teo.push(cust(T.WOB,T.FALL,function(t){var w=Math.sin((t-T.WOB)*9);return {p:p,yaw:y0,pose:'none',y:0.07,roll:0.22*w,face:'wow',A:{lR:-1.1,lL:0,aLx:-0.6,aRx:-0.6,aLz:-1.3+0.4*w,aRz:1.3+0.4*w,eL:-0.2,eR:-0.2}};}),
  cust(T.FALL,T.FALL+0.5,function(t,u){return {p:L2(p,TEOF,ez(u)),yaw:y0,pose:u<0.6?'none':'sitg',y:0,pitch:-0.3*Math.sin(PI*u),face:'wow',A:{aLx:-2.4,aRx:-2.4,aLz:-0.4,aRz:0.4}};}),
  cust(T.FALL+0.5,T.ROW,function(t){var s={p:TEOF,yaw:y0,pose:'sitg',face:'tongue',A:{aLx:-0.5,aRx:-0.5,aLz:-0.4,aRz:0.4}};if(t<T.FALL+1.8)s.roll=0.06*Math.sin(t*12);return s;}));})();
// reações e olhar no Pipoca
var LAUGHW=[[30.0,31.2],[34.8,36.1]];
var RX={
 bia:[[3.1,4.3,{A:{aRx:-2.6,eR:-0.3,aLx:-1.2},face:'happy'},1],[31.6,32.8,{A:{aLx:-2.8,aRx:-2.8,aLz:-0.3,aRz:0.3},face:'happy'},1]],
 leo:[[12.6,13.0,{face:'happy'},0],[26.8,28.0,{face:'focus'},0],[31.6,32.8,{A:{aLx:-2.8,aRx:-2.8,aLz:-0.3,aRz:0.3},face:'happy'},1]],
 teo:[[4.4,5.6,{A:{aRx:-2.5,eR:-0.4,aLx:-1.2,eL:-0.35},face:'happy'},1]],
 duda:[[16.6,17.8,{face:'wow'},0],[34.6,35.8,{A:{aRx:-1.6,eR:-0.1,aLx:-1.2},face:'wow'},1]]};
Object.keys(KIDS).forEach(function(n){TL[n]=TL[n].map(function(c){return {t0:c.t0,t1:c.t1,f:function(t,u){var s=c.f(t,u);
 if(t>T.S3+0.6&&t<T.ROW&&!(n==='teo')){var dp=dogState(t).p;s.yaw=lerpAng(s.yaw,yawTo(s.p,dp),S(t,T.S3+0.6,T.S3+1.2));}
 if(t>T.S3+0.6&&t<T.ROW&&n==='teo'){var dp2=dogState(t).p;s.yaw=lerpAng(s.yaw,yawTo(s.p,dp2),0.7);}
 if(inW(t,LAUGHW)&&t<T.ROW&&n!=='teo'&&!(t<31.2&&(n==='leo'||n==='bia'))){s.pose='laugh';s.face='tongue';s.A=null;}
 (RX[n]||[]).forEach(function(w){if(t>=w[0]&&t<w[1]){if(w[2].A&&w[3])s.A=Object.assign({},s.A||{},w[2].A),s.pose='none';s.face=w[2].face;}});
 return s;}};});});
// fila final
['leo','bia','teo','duda'].forEach(function(n){var t0=T.ROW+0.4+(n==='bia'||n==='teo'?0.2:0),p0=n==='teo'?TEOF:slot(n,2,T.S3);
 var mid=[lerp(p0[0],FIN[n][0],0.5),lerp(p0[1],FIN[n][1],0.5)];
 TL[n].push(cust(T.ROW,t0,function(t){var s=stateOf(n,T.ROW-0.01);s.face='happy';s.pose=n==='teo'?'sitg':'stand';s.A=null;return s;}),
  mv(t0,t0+1.3,[p0,mid,FIN[n]],'walk',{face:'happy'}),turnTo(t0+1.3,t0+1.55,FIN[n],yawTo(mid,FIN[n]),0,'stand',{face:'happy'}),hold(t0+1.55,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 TL[n]=TL[n].concat(tail(n));});
// ----- Pipoca (DJ) -----
var YR=yawTo(DJP,R),YK=yawTo(DJP,[0,-0.9]);
function dj(t){var s={p:DJP,yaw:YK,pose:'sit',tailF:22};
 for(var i=0;i<PAWS.length;i++){var P=PAWS[i];if(t>=P-0.5&&t<P+0.7){var u=S(t,P-0.5,P-0.2)*(1-S(t,P+0.4,P+0.7));s.yaw=lerpAng(YK,YR,u);s.pose=(t>=P-0.2&&t<P+0.4)?'paw':'stand';s.pw=Math.abs(Math.sin((t-P+0.2)*8));return s;}}
 if(musicOn(t)){s.pose='hind';s.lift=1;s.wig=1;s.tailF=34;s.tailA=1.1;s.yaw=YK+0.25*Math.sin(PI*t*BPM/120);}
 return s;}
var GP=[0.55,-1.85],YG=yawTo(GP,PPc);
DG=[hold(0,0.3,[2.6,-4.2],0,'stand'),mv(0.3,2.8,[[2.6,-4.2],[0.6,-2.3],DJP],'drun'),turnTo(2.8,3.1,DJP,yawTo([0.6,-2.3],DJP),YK,'sit'),
 cust(3.1,T.S3+0.7,dj),
 mv(T.S3+0.7,32.1,[DJP,GP],'dwalk'),turnTo(32.1,32.3,GP,yawTo(DJP,GP),YG,'stand'),
 cust(32.3,T.GRAB+0.2,function(t){return {p:GP,yaw:YG,pose:'sniff',hx:0.5};}),
 mv(T.GRAB+0.2,T.DROP,[GP,[0.25,-0.8],[0,-0.2],FP],'dwalk',{tailF:30}),
 cust(T.DROP,T.SIT,function(t,u){return {p:FP,yaw:0,pose:'stand',hx:0.45*Math.sin(PI*u)};}),
 cust(T.SIT,T.ROW,function(t,u){var y0=0;return {p:FP,yaw:lerpAng(y0,0,S(t,T.SIT,T.SIT+0.5)),pose:t>T.YAY?'party':'sit',y:0.05,tailF:30};}),
 mv(T.ROW,T.ROW+0.6,[FP,[0,1.4],DF],'drun'),turnTo(T.ROW+0.6,T.ROW+0.9,DF,PI,0,'stand'),
 cust(T.ROW+0.9,END+2,function(t){return {p:DF,yaw:0,pose:t<T.DANCE?'sit':'hind',lift:S(t,T.DANCE,T.DANCE+0.3),wig:1,tailF:34,tailA:1.1};})];
// ----- objetos por quadro -----
function mouthNow(){return dog.head.localToWorld(V(0,-0.12,0.46));}
var SNAP={};
EXTRA=function(t){sheets(t);var on=musicOn(t);radioLight.material.color.setHex(on?0x34ff7a:0x333333);
 // pedacinho de jornal
 if(t<T.GRAB){MINI.position.set(PPc[0],PY+0.01,PPc[1]);MINI.rotation.set(0,0.4,0);}
 else if(t<T.GRAB+0.25){MINI.position.lerp(mouthNow(),S(t,T.GRAB,T.GRAB+0.25));}
 else if(t<T.DROP+0.1){MINI.position.copy(mouthNow());MINI.rotation.set(-0.5,dog.root.rotation.y,0.2*Math.sin(t*10));}
 else{if(!SNAP.drop)SNAP.drop=true;MINI.position.set(FP[0],PY+0.01,FP[1]);MINI.rotation.set(0,0,0);}
 NOTES.forEach(function(m,i){if(!on){m.visible=false;return;}var ph=((t*0.7+i/6)%1);m.visible=true;var a=i*1.7;
  m.position.set(R[0]+Math.sin(a)*(0.3+ph*0.6),0.9+ph*1.8,R[1]+0.25+Math.cos(a)*0.2);m.scale.setScalar(0.6*Math.sin(PI*ph)+0.01);m.quaternion.copy(camera.quaternion);});};
BURST=[[T.YAY,[0,0.2],1.8],[T.DANCE,[0,1.8],2.2],[T.DANCE+3,[0,1.8],2.2]];
BW=[['Dança do jornal!',3.1,4.3,kp('bia',2.2,0),1],['Solta o som, Pipoca!',4.4,5.6,kp('teo',2.2,0),1],['Dobra o jornal!',12.6,13.8,kp('leo',2.2,0),1],
 ['Tá ficando apertado!',16.6,17.8,kp('duda',2.2,0),1],['Dobra de novo!',22.0,23.2,kp('bia',2.2,0),1],['Segura firme, Bia!',26.8,28.0,kp('leo',2.2,0),1],
 ['Ops! Pisei fora!',29.9,31.1,kp('teo',1.6,0),1],['Ganhamos!',31.6,32.8,kp('bia',2.2,0),1],['O Pipoca cabe inteirinho!',34.6,35.8,kp('duda',2.2,0),1],
 ['Campeão do jornal!',36.4,37.6,kp('leo',2.2,0),1],['Você cabe num jornal dobrado?',50.0,54.0,kp('duda',2.9,-0.4),1.35]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
function FU(c,d,z){var P=V(c.pos[0],c.pos[1],c.pos[2]),L=V(c.look[0],c.look[1],c.look[2]);_cam.position.copy(P);_cam.lookAt(L);_cam.updateMatrixWorld();var up=V(0,1,0).applyQuaternion(_cam.quaternion);
 P.addScaledVector(up,d);L.addScaledVector(up,d);P.copy(L.clone().add(P.clone().sub(L).multiplyScalar(z)));return {pos:[P.x,P.y,P.z],look:[L.x,L.y,L.z],fov:c.fov};}
var EXS=[[-1.9,-1.4],[1.9,-1.4],[-1.9,0.0],[1.9,0.0],[R[0],-2.7]];
var FLW=function(){return frameLow(ALL,0,18,50,0.06);};
function OC(a,e,D,lk){var q=a*PI/180,w=e*PI/180;return {pos:[lk[0]+D*Math.sin(q)*Math.cos(w),lk[1]+D*Math.sin(w),lk[2]+D*Math.cos(q)*Math.cos(w)],look:lk,fov:46};}
var LK=[0,1.5,-2.6];
function CK(a0,a1,e0,e1,t0,t1,D0,D1){return function(t){var u=ez(lin(t,t0,t1));return OC(lerp(a0,a1,u),lerp(e0,e1,u),lerp(D0,D1||D0,u),LK);};}
SH=[[0,T.ARR,CK(-20,-8,64,50,0,T.ARR,16,13.4)],[T.ARR,T.S1,CK(-8,8,50,46,T.ARR,T.S1,13.4)],[T.S1,T.M2,CK(8,0,50,58,T.S1,T.M2,13.4)],[T.M2,T.S2,CK(0,-8,50,46,T.M2,T.S2,13.4)],
 [T.S2,T.M3,CK(-8,0,50,58,T.S2,T.M3,13.4)],[T.M3,T.S3,CK(0,8,48,46,T.M3,T.S3,13.4,13.0)],[T.S3,T.ROW,CK(8,0,48,50,T.S3,T.ROW,13.0,13.2)],
 [T.ROW,T.DANCE,function(t){return mixCam(OC(0,50,13.2,LK),FLW(),ez(lin(t,T.ROW,T.ROW+0.9)));}],[T.DANCE,END+2,FLW]];
EV=[[2.8,'bark'],[T.ARR+0.1,'ta'],[T.P1,'click'],[T.S1-0.2,'click'],[T.S1,'off'],[T.F1,'fold'],[T.P2,'click'],[T.S2-0.2,'click'],[T.S2,'off'],[T.F2,'fold'],[T.P3,'click'],
 [T.WOB,'wobble'],[T.FALL+0.4,'boing'],[T.FALL+0.6,'laugh'],[T.S3-0.2,'click'],[T.S3,'off'],[31.6,'ta'],[T.GRAB,'plop'],[T.DROP,'fold'],[T.SIT,'bark'],[34.8,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
