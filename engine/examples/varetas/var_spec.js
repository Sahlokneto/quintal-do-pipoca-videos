var T={SIT:3.0,SNEEZE:22.0,GRAB:26.8,YAY:32.4,UP:33.5,DANCE:35.0,WAVE:55.5,END:60};
var END=T.END;
var C=[0,0];function at(a,r){return [C[0]+r*Math.cos(a*PI/180),C[1]+r*Math.sin(a*PI/180)];}
var ANG={leo:197,bia:240,teo:300,duda:343},SEAT={},KEEP={};
Object.keys(ANG).forEach(function(n){SEAT[n]=at(ANG[n],1.85);KEEP[n]=at(ANG[n],1.0);});
// tapetinho
(function(){var m=new THREE.Mesh(new THREE.CylinderGeometry(1.35,1.35,0.03,40),mat(0xbfe3ff));m.position.set(C[0],0.015,C[1]);m.receiveShadow=true;scene.add(m);
 var r=new THREE.Mesh(new THREE.TorusGeometry(1.35,0.04,6,48),mat(0x7aa7ff));r.rotation.x=PI/2;r.position.set(C[0],0.03,C[1]);scene.add(r);})();
// ----- varetas -----
var SC=[0x4a8cff,0x3ccf6e,0xff9a2e,0x222222,0xff6fae,0xffd166,0xb388ff,0xff6b6b,0x4a8cff,0x3ccf6e,0xffd166,0xff9a2e,0xff6fae];
var STK=SC.map(function(c,i){var g=new THREE.Group();var cy=new THREE.Mesh(new THREE.CylinderGeometry(0.045,0.045,1.1,8),mat(c));cy.rotation.z=PI/2;cy.castShadow=true;g.add(cy);
 [-1,1].forEach(function(s){var tp=new THREE.Mesh(new THREE.ConeGeometry(0.045,0.09,8),mat(i===3?0xffffff:c));tp.rotation.z=-s*PI/2;tp.position.x=s*0.595;g.add(tp);});scene.add(g);return g;});
var seed=7;function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647;}
var PILEP=SC.map(function(c,i){var a=rnd()*PI*2,r=0.05+rnd()*0.22;return {x:C[0]+r*Math.cos(a),y:0.05+0.032*(i%5),z:C[1]+r*Math.sin(a),ry:rnd()*PI,rz:(rnd()-0.5)*0.12,rx:0};});
// preta bem por cima, mais fácil de ver
PILEP[3].y=0.2;PILEP[3].ry=0.3;
// onde as varetas caem depois do espirro (índices 3..12)
var SCAT={3:[-0.5,1.3,1.4],4:[-1.0,0.6,0.3],5:[0.3,0.75,2.2],6:[-0.3,0.2,1.0],7:[1.15,0.35,0.6],8:[-1.45,1.3,2.6],9:[0.05,-0.25,0.1],10:[0.0,1.65,1.9],11:[-0.75,1.0,0.8],12:[0.55,-0.45,2.9]};
// segmentos
var BS=STK.map(function(){return [];});function seg(i,a){BS[i].push(a);}
function pickSeq(i,n,t0,t1,tup,tlay){seg(i,[0,t0,'S',['pile',i]]);seg(i,[t0,t1,'F',['pile',i],['h',n],0.12]);seg(i,[t1,tlay,'S',['h',n]]);
 seg(i,[tlay,tlay+0.45,'F',['h',n],['g',KEEP[n][0],KEEP[n][1],yawTo(KEEP[n],C)+PI/2+0.15*(i%3)],0.15]);seg(i,[tlay+0.45,99,'S',['g',KEEP[n][0],KEEP[n][1],yawTo(KEEP[n],C)+PI/2+0.15*(i%3)]]);}
pickSeq(0,'leo',6.3,7.0,7.0,8.6);
pickSeq(1,'duda',9.9,10.9,11.0,13.6);
pickSeq(2,'teo',15.3,16.0,16.0,17.6);
// preta: sai bem devagar com a Bia, voa no espirro, cai, vai para a boca do Pipoca
seg(3,[0,19.8,'S',['pile',3]]);seg(3,[19.8,T.SNEEZE,'F',['pile',3],['h','bia'],0.05,'slow']);
seg(3,[T.SNEEZE,T.SNEEZE+1.1,'F',['h','bia'],['g',SCAT[3][0],SCAT[3][1],SCAT[3][2]],1.6,'spin']);seg(3,[T.SNEEZE+1.1,T.GRAB,'S',['g',SCAT[3][0],SCAT[3][1],SCAT[3][2]]]);
seg(3,[T.GRAB,T.GRAB+0.25,'F',['g',SCAT[3][0],SCAT[3][1],SCAT[3][2]],['m'],0.05]);seg(3,[T.GRAB+0.25,99,'S',['m']]);
for(var k=4;k<13;k++){var dd=0.8+0.05*(k%5);seg(k,[0,T.SNEEZE,'S',['pile',k]]);seg(k,[T.SNEEZE,T.SNEEZE+dd,'F',['pile',k],['g',SCAT[k][0],SCAT[k][1],SCAT[k][2]],1.2+0.15*(k%4),'spin']);
 seg(k,[T.SNEEZE+dd,99,'S',['g',SCAT[k][0],SCAT[k][1],SCAT[k][2]]]);}
var WIG=[5,10.4,11.3];
var _hp=new THREE.Vector3();
function live(a){var k=a[0];
 if(k==='pile'){var q=PILEP[a[1]];var w=(a[1]===WIG[0]&&window._t>=WIG[1]&&window._t<WIG[2])?0.06*Math.sin(window._t*40):0;return {p:V(q.x,q.y+Math.abs(w)*0.5,q.z),ry:q.ry+w,rz:q.rz+w};}
 if(k==='h'){var K=KIDS[a[1]];K.aR.e.children[1].getWorldPosition(_hp);return {p:_hp.clone(),ry:K.root.rotation.y+PI/2,rz:0.35};}
 if(k==='m'){dog.head.updateMatrixWorld(true);return {p:dog.head.localToWorld(V(0,-0.1,0.5)),ry:dog.root.rotation.y+PI/2,rz:0.05};}
 return {p:V(a[1],0.06,a[2]),ry:a[3],rz:0};}
var PCC={};
function ptAt(a,tq,tnow){if(a[0]==='g'||a[0]==='pile')return live(a);var key=a.join()+tq.toFixed(3);if(PCC[key])return {p:PCC[key].p.clone(),ry:PCC[key].ry,rz:PCC[key].rz};var r;
 if(a[0]==='m'){applyDog(tq);dog.root.updateMatrixWorld(true);r=live(a);applyDog(tnow);dog.root.updateMatrixWorld(true);}
 else{var n=a[1];applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);r=live(a);applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);}
 PCC[key]={p:r.p.clone(),ry:r.ry,rz:r.rz};return r;}
function place(i,t){var L=BS[i],s=L[0];for(var j=0;j<L.length;j++)if(t>=L[j][0])s=L[j];var o=STK[i];
 if(s[2]==='F'){var a=ptAt(s[3],s[0],t),b=live(s[4]),u=clamp((t-s[0])/(s[1]-s[0]),0,1);if(s[6]!=='slow'&&s[6]!=='spin')u=ez(u);
  var e=s[6]==='spin'?u:u;var yb=lerp(a.p.y,b.p.y,s[6]==='spin'?u*u:u);
  o.position.set(lerp(a.p.x,b.p.x,e),yb+s[5]*4*u*(1-u)*(s[6]==='spin'?0.7:1),lerp(a.p.z,b.p.z,e));
  var sp=s[6]==='spin'?(1+i%3)*PI*2*u:0;o.rotation.set(s[6]==='spin'?(i%2?1:-1)*PI*2*u:0,lerpAng(a.ry,b.ry,u)+sp,lerp(a.rz,b.rz,u),'YXZ');return;}
 var q=live(s[3]);o.position.copy(q.p);o.rotation.set(0,q.ry,q.rz,'YXZ');}
STK.forEach(function(o){o.rotation.order='YXZ';});
// ----- crianças -----
function bump(t,a,b){return Math.sin(PI*lin(t,a,b));}
var PLAY={ // alcance [t0,t1], levanta [t0,t1], guarda t
 leo:{reach:[[6.0,7.0]],raise:[[7.0,8.5]],lay:[8.6]},
 duda:{reach:[[9.6,10.95]],raise:[[11.0,13.5]],lay:[13.6]},
 teo:{reach:[[15.0,16.0]],raise:[[16.0,17.5]],lay:[17.6]},
 bia:{reach:[[19.4,T.SNEEZE]],raise:[],lay:[]}};
var WHO=[[0,null],[5.6,'leo'],[9.3,'duda'],[14.6,'teo'],[18.0,'bia'],[20.0,'dog'],[23.4,null],[26.4,'dog'],[31.0,null]];
function focusP(t){var f=null;WHO.forEach(function(e){if(t>=e[0])f=e[1];});if(!f)return C;if(f==='dog'){var p=dog.root.position;return [p.x,p.z];}return SEAT[f];}
var WOWW=[[10.4,11.4],[T.SNEEZE,23.4]],LAUGH=[[13.0,14.4],[24.6,26.4]],CHEERW={leo:[[7.5,8.5],[31.0,32.4]],duda:[[29.0,30.3]],teo:[[16.4,17.5],[3.2,4.4]],bia:[[29.0,30.3]]};
function inW(t,L){return (L||[]).some(function(w){return t>=w[0]&&t<w[1];});}
function wrapA(a){return ((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;}
function seatS(n,t){var p=SEAT[n],yaw=yawTo(p,C),f=focusP(t);var hy=(f===SEAT[n])?0:clamp(wrapA(yawTo(p,f)-yaw),-1.0,1.0);
 var s={p:p,yaw:yaw,pose:'sitg',face:'happy',A:{aLx:-0.4,aRx:-0.5,aLz:0.1,aRz:-0.1,eL:-0.6,eR:-0.4,hy:hy,hx:0.15}};var P=PLAY[n];
 var rc=0;P.reach.forEach(function(w){rc=Math.max(rc,S(t,w[0],w[0]+0.5)*(1-S(t,w[1]-0.05,w[1]+0.3)));});
 var up=0;P.raise.forEach(function(w){up=Math.max(up,S(t,w[0],w[0]+0.35)*(1-S(t,w[1]-0.3,w[1])));});
 var lay=0;P.lay.forEach(function(g){lay=Math.max(lay,bump(t,g-0.2,g+0.7));});
 if(rc||up||lay){s.pitch=0.3*rc+0.25*lay;s.A.aRx=-0.5-0.75*rc-2.1*up-0.6*lay;s.A.eR=-0.4+0.3*rc;s.A.hx=0.18*rc;s.face=rc>0.3?'focus':'happy';s.A.hy=0;}
 if(inW(t,WOWW)&&!(n==='bia'&&t<T.SNEEZE)){s.face='wow';s.A.aLx=-1.4;s.A.aRx=-1.4;s.A.aLz=-0.6;s.A.aRz=0.6;s.pitch=-0.1;}
 if(inW(t,LAUGH)){s.face='tongue';s.y=0.04*Math.abs(Math.sin(t*13));s.roll=0.05*Math.sin(t*13);s.A.aLx=s.A.aRx=-1.0;s.A.eL=s.A.eR=-1.2;s.A.hy=0;s.pitch=0;}
 if(inW(t,CHEERW[n])){s.face='happy';s.A.aLx=-2.8;s.A.aLz=-0.3;if(!up){s.A.aRx=-2.8;s.A.aRz=0.3;}s.y=0.05*Math.abs(Math.sin(t*9));}
 if(n==='duda'&&t>=12.3&&t<13.0){s.face='tongue';}
 if(t>=T.YAY){s.face='happy';s.A.aLx=s.A.aRx=-2.8;s.A.aLz=-0.3;s.A.aRz=0.3;s.y=0.05*Math.abs(Math.sin(t*9));s.pitch=0;}
 return s;}
var STY={leo:0,bia:3,teo:2,duda:1};
function build(n){var p=SEAT[n],s0=[p[0]*2.6,-4.8+p[1]*0.3];
 return [hold(0,0.2,s0,yawTo(s0,p),'stand'),mv(0.2,2.6,[s0,p],'walk',{face:'happy'}),turnTo(2.6,T.SIT,p,yawTo(s0,p),yawTo(p,C),'stand',{face:'happy'}),
  cust(T.SIT,T.UP,function(t){return seatS(n,t);}),
  cust(T.UP,T.DANCE,function(t){var u=S(t,T.UP,T.UP+0.6);return {p:p,yaw:lerpAng(yawTo(p,C),0,S(t,T.UP+0.3,T.UP+1.0)),pose:u<0.5?'sitg':'cheer',face:'happy'};}),
  cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:p,yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
  cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:p,yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=build(n);});
// ----- Pipoca -----
var DS=[2.0,1.0],DN=[0.75,0.75],DPK=[0.2,1.32],DF=[0,1.35];
DG=[hold(0,0.3,[4.6,2.6],yawTo([4.6,2.6],DS),'stand'),mv(0.3,2.6,[[4.6,2.6],DS],'drun'),turnTo(2.6,2.9,DS,yawTo([4.6,2.6],DS),yawTo(DS,C),'sit'),
 cust(2.9,20.0,function(t){var s={p:DS,yaw:yawTo(DS,C),pose:'sit',tailF:24};if((t>7.5&&t<8.0)||(t>13.0&&t<13.5)||(t>16.4&&t<16.9))s.pose='bark';return s;}),
 mv(20.0,20.8,[DS,[1.4,1.2],DN],'dwalk',{tailF:30}),turnTo(20.8,21.0,DN,yawTo([1.4,1.2],DN),yawTo(DN,C),'sniff'),
 cust(21.0,T.SNEEZE+0.3,function(t){var y=yawTo(DN,C);if(t<21.6)return {p:DN,yaw:y,pose:'sniff'};
  var a=lin(t,21.6,21.95),b=lin(t,21.95,T.SNEEZE+0.3);return {p:DN,yaw:y,pose:'stand',hx:t<21.95?-0.45*ez(a):lerp(0.55,0,b),pitch:t<21.95?-0.1*a:lerp(0.12,0,b),y:t<21.95?0.05*a:0};}),
 hold(T.SNEEZE+0.3,24.6,DN,yawTo(DN,C),'sit',{tailF:8,tailA:0.3}),hold(24.6,26.0,DN,yawTo(DN,C),'sit',{tailF:30}),
 mv(26.0,26.6,[DN,[0.6,1.25],DPK],'dwalk'),turnTo(26.6,T.GRAB-0.1,DPK,yawTo([0.6,1.25],DPK),-PI/2,'stand'),hold(T.GRAB-0.1,T.GRAB+0.3,DPK,-PI/2,'sniff'),
 mv(T.GRAB+0.3,30.4,[DPK,[-0.9,1.9],[-0.3,2.6],[0.9,2.4],[1.3,1.8],[0.6,1.55],DF],'drun',{tailF:44,tailA:1.2}),turnTo(30.4,30.7,DF,yawTo([0.6,1.55],DF),0,'sit'),
 cust(30.7,T.DANCE,function(t){return {p:DF,yaw:0,pose:t>T.YAY?'party':'sit',tailF:34};}),hold(T.DANCE,END+2,DF,0,'party')];
EXTRA=function(t){for(var i=0;i<STK.length;i++)place(i,t);};
BURST=[[T.YAY,[0,0.3],1.8],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Pega-varetas!',3.2,4.5,kp('teo',2.0,0),1],['Não pode mexer as outras!',4.6,5.9,kp('bia',2.0,0.2),1],['Peguei a azul!',7.6,8.8,kp('leo',2.0,0),1],
 ['Mexeu! Mexeu!',11.0,12.2,kp('bia',2.0,0),1],['Foi o vento!',12.3,13.5,kp('duda',2.0,0),1],['Mais uma pra mim!',16.4,17.6,kp('teo',2.0,0),1],
 ['A preta vale dez!',18.2,19.4,kp('bia',2.0,0),1],['Atchim!',21.7,22.9,dp(1.3,0),1],['O Pipoca espirrou!',23.4,24.6,kp('teo',2.0,0),1],
 ['Ponto do Pipoca!',29.0,30.3,kp('duda',2.0,-0.3),1],['Ele ganhou a preta!',31.0,32.3,kp('leo',2.0,0.2),1],['Você tem a mão firme?',50.5,54.8,kp('bia',2.9,0.4),1]];
var EXP=[[-1.3,1.3],[1.3,1.3],[0,2.0]];
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));var c=frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u)-4,46,0.1,EXP,z||1.5);c.pos[1]+=0.9;c.look[1]+=0.9;return c;};}
var FL=function(){var c=frameLow(ALL,0,20,46,0.06);c.pos[1]-=0.3;c.look[1]-=0.3;return c;};
SH=[[0,5.5,CA(-25,-12,48,44,0,5.5)],[5.5,14.5,CA(-12,6,44,42,5.5,14.5)],[14.5,21.5,CA(6,12,42,46,14.5,21.5)],[21.5,26,CA(12,4,46,44,21.5,26)],
 [26,31.5,CA(4,-4,44,42,26,31.5)],[31.5,T.DANCE,function(t){return mixCam(CA(-4,-4,42,42,0,1)(t),FL(),ez(lin(t,31.5,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[3.2,'ta'],[6.2,'tic'],[7.0,'ding'],[7.5,'bark'],[9.8,'tic'],[10.4,'wobble'],[10.9,'ding'],[13.0,'laugh'],[13.4,'laugh'],[13.0,'bark'],
 [15.2,'tic'],[16.0,'ding'],[16.4,'bark'],[19.6,'tic'],[20.0,'sniff'],[21.6,'inhale'],[T.SNEEZE,'sneeze'],[T.SNEEZE+0.9,'clatter'],[24.6,'laugh'],[25.0,'laugh'],
 [T.GRAB,'gulp'],[T.GRAB+0.4,'run'],[29.0,'ta'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
[8.6,13.6,17.6].forEach(function(t){EV.push([t+0.45,'lay']);});
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
