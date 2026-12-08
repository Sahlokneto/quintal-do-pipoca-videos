var T={SIT:3.0,YAY:31.8,UP:33.0,DANCE:34.5,WAVE:55.5,END:60};
var END=T.END;
var C=[0,0];function at(a,r){return [C[0]+r*Math.cos(a*PI/180),C[1]+r*Math.sin(a*PI/180)];}
var ANG={leo:197,bia:240,teo:300,duda:343},SEAT={},PILE={};
Object.keys(ANG).forEach(function(n){SEAT[n]=at(ANG[n],2.2);PILE[n]=at(ANG[n],1.3);});
function pileP(n,i){var a=ANG[n]*PI/180,px=-Math.sin(a),pz=Math.cos(a),o=(i-2)*0.17,d=(i%2)*0.1;return [PILE[n][0]+px*o-Math.cos(a)*d,PILE[n][1]+pz*o-Math.sin(a)*d];}
// toalha xadrez
(function(){var cv=document.createElement('canvas');cv.width=cv.height=256;var x=cv.getContext('2d');
 for(var i=0;i<8;i++)for(var j=0;j<8;j++){x.fillStyle=((i+j)%2)?'#ffffff':'#ff7b7b';x.fillRect(i*32,j*32,32,32);}
 var tx=new THREE.CanvasTexture(cv);var m=new THREE.Mesh(new THREE.CylinderGeometry(1.25,1.25,0.03,40),new THREE.MeshStandardMaterial({map:tx,roughness:0.9}));m.position.set(C[0],0.11,C[1]);m.receiveShadow=true;scene.add(m);})();
// ----- saquinhos -----
var PCOL=[0xffd23f,0x5aa9ff,0xff6b8a,0x3fbf7f,0xb388ff];
var BAG=PCOL.map(function(c){var g=new THREE.Group();var b=box(0.27,0.17,0.27,c);g.add(b);var k=box(0.06,0.07,0.06,0xffffff);k.position.y=0.09;g.add(k);scene.add(g);return g;});
// segmentos: [t0,t1,'S',spec] parado | [t0,t1,'F',A,B,h] voo de A(t0) até B(vivo)
function G(n,i){var p=pileP(n,i);return ['g',p[0],p[1]];}
var BS=[[],[],[],[],[]];
function seg(i,a){BS[i].push(a);}
// Léo
for(var i=0;i<5;i++)seg(i,[0,6.0,'S',G('leo',i)]);
seg(0,[6.0,6.3,'F',G('leo',0),['h','leo'],0.1]);seg(0,[6.3,6.8,'S',['h','leo']]);
seg(0,[6.8,7.9,'F',['h','leo'],['h','leo'],1.3]);seg(0,[7.9,8.6,'S',['h','leo']]);seg(0,[8.6,9.7,'F',['h','leo'],['h','leo'],1.3]);seg(0,[9.7,11.0,'S',['h','leo']]);
seg(1,[7.2,7.45,'F',G('leo',1),['h','leo'],0.1]);seg(1,[7.45,11.0,'S',['h','leo',1]]);
seg(2,[9.0,9.25,'F',G('leo',2),['h','leo'],0.1]);seg(2,[9.25,11.0,'S',['h','leo',2]]);
// passa para o Teo
[0,1,2,3,4].forEach(function(i){var t0=11.0+i*0.12;seg(i,[t0,t0+0.6,'F',(i<3?['h','leo']:G('leo',i)),G('teo',i),0.8]);seg(i,[t0+0.6,12.2,'S',G('teo',i)]);});
// Teo: joga alto demais, cai na cabeça
seg(0,[12.2,12.5,'F',G('teo',0),['h','teo'],0.1]);seg(0,[12.5,12.9,'S',['h','teo']]);seg(0,[12.9,14.7,'F',['h','teo'],['head','teo'],3.4]);
seg(0,[14.7,17.0,'S',['head','teo']]);seg(0,[17.0,17.3,'F',['head','teo'],['h','teo'],0.1]);seg(0,[17.3,17.4,'S',['h','teo']]);
[1,2,3,4].forEach(function(i){seg(i,[12.2,17.4,'S',G('teo',i)]);});
[0,1,2,3,4].forEach(function(i){var t0=17.4+i*0.12;seg(i,[t0,t0+0.55,'F',(i===0?['h','teo']:G('teo',i)),G('duda',i),0.7]);seg(i,[t0+0.55,18.6,'S',G('duda',i)]);});
// Duda: pega duas de uma vez
seg(0,[18.6,18.9,'F',G('duda',0),['h','duda'],0.1]);seg(0,[18.9,19.4,'S',['h','duda']]);seg(0,[19.4,20.5,'F',['h','duda'],['h','duda'],1.3]);seg(0,[20.5,23.0,'S',['h','duda']]);
seg(1,[19.8,20.05,'F',G('duda',1),['h','duda'],0.1]);seg(1,[20.05,23.0,'S',['h','duda',1]]);
seg(2,[19.8,20.05,'F',G('duda',2),['h','duda'],0.1]);seg(2,[20.05,23.0,'S',['h','duda',2]]);
[3,4].forEach(function(i){seg(i,[18.6,23.0,'S',G('duda',i)]);});
[0,1,2,3,4].forEach(function(i){var t0=23.0+i*0.12;seg(i,[t0,t0+0.55,'F',(i<3?['h','duda']:G('duda',i)),G('bia',i),0.7]);seg(i,[t0+0.55,24.2,'S',G('bia',i)]);});
// Bia: o Pipoca pega no ar
var CATCH=25.75,DROPT=29.2;
seg(0,[24.2,24.5,'F',G('bia',0),['h','bia'],0.1]);seg(0,[24.5,25.2,'S',['h','bia']]);seg(0,[25.2,CATCH,'F',['h','bia'],['m'],1.1]);
seg(0,[CATCH,DROPT,'S',['m']]);seg(0,[DROPT,DROPT+0.35,'F',['m'],G('bia',0),0.05]);seg(0,[DROPT+0.35,99,'S',G('bia',0)]);
[1,2,3,4].forEach(function(i){seg(i,[24.2,99,'S',G('bia',i)]);});
// ----- posição -----
var _hp=new THREE.Vector3();
function live(a){var k=a[0];
 if(k==='h'){KIDS[a[1]].aR.e.children[1].getWorldPosition(_hp);var r=_hp.clone();if(a[2]){r.x+=0.07*(a[2]===1?1:-1);r.y+=0.06;}return r;}
 if(k==='head'){KIDS[a[1]].head.updateMatrixWorld(true);return KIDS[a[1]].head.localToWorld(V(0,1.15,0));}
 if(k==='m'){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.1,0.5));}
 return V(a[1],0.19,a[2]);}
var PCC={};
function ptAt(a,tq,tnow){if(a[0]==='g')return live(a);var key=a.join()+tq.toFixed(3);if(PCC[key])return PCC[key].clone();var r;
 if(a[0]==='m'){applyDog(tq);dog.root.updateMatrixWorld(true);r=live(a);applyDog(tnow);dog.root.updateMatrixWorld(true);}
 else{var n=a[1];applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);r=live(a);applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);}
 PCC[key]=r.clone();return r;}
function place(i,t){var L=BS[i],s=L[0];for(var j=0;j<L.length;j++)if(t>=L[j][0])s=L[j];var o=BAG[i];
 if(s[2]==='F'){var a=ptAt(s[3],s[0],t),b=live(s[4]),u=clamp((t-s[0])/(s[1]-s[0]),0,1);
  o.position.set(lerp(a.x,b.x,u),lerp(a.y,b.y,u)+s[5]*4*u*(1-u),lerp(a.z,b.z,u));o.rotation.set(t*7,t*3,0);return;}
 o.position.copy(live(s[3]));if(s[3][0]==='g')o.rotation.set(0,i*1.3,0);else if(s[3][0]==='head')o.rotation.set(KIDS.teo.root.rotation.x,KIDS.teo.root.rotation.y,0.2);else o.rotation.set(0,i,0);}
// ----- crianças -----
function bump(t,a,b){return Math.sin(PI*lin(t,a,b));}
var PLAY={ // [pega(t0,t1)], [arremessos(t0,t1)]
 leo:{pick:[[6.0,6.3],[7.2,7.45],[9.0,9.25]],toss:[[6.8,7.9],[8.6,9.7]],give:[11.0]},
 teo:{pick:[[12.2,12.5],[17.0,17.3]],toss:[[12.9,14.7]],give:[17.4]},
 duda:{pick:[[18.6,18.9],[19.8,20.05]],toss:[[19.4,20.5]],give:[23.0]},
 bia:{pick:[[24.2,24.5]],toss:[[25.2,25.75]],give:[]}};
var WHO=[[0,null],[5.6,'leo'],[11.6,'teo'],[17.8,'duda'],[23.4,'bia'],[25.4,'dog'],[29.6,null]];
function focusP(t){var f=null;WHO.forEach(function(e){if(t>=e[0])f=e[1];});if(!f)return C;if(f==='dog'){var p=dog.root.position;return [p.x,p.z];}return SEAT[f];}
var LAUGH=[[15.0,16.6]],UPL=[[13.3,14.7]],WOWW=[[25.8,27.6]],CHEERW={leo:[[8.0,8.8],[10.0,10.8]],duda:[[20.6,21.8]],bia:[[29.6,30.8]],teo:[[26.3,27.4]]};
function inW(t,L){return (L||[]).some(function(w){return t>=w[0]&&t<w[1];});}
function wrapA(a){return ((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;}
function seatS(n,t){var p=SEAT[n],yaw=yawTo(p,C),f=focusP(t);var hy=(f===SEAT[n])?0:clamp(wrapA(yawTo(p,f)-yaw),-1.0,1.0);
 var s={p:p,yaw:yaw,pose:'sitg',face:'happy',A:{aLx:-0.4,aRx:-0.5,aLz:0.1,aRz:-0.1,eL:-0.6,eR:-0.4,hy:hy,hx:0.15}};var P=PLAY[n];
 var pk=0;P.pick.forEach(function(w){pk=Math.max(pk,bump(t,w[0]-0.15,w[1]+0.1));});
 var up=0,cat=0;P.toss.forEach(function(w){up=Math.max(up,bump(t,w[0]-0.3,w[0]+0.12));cat=Math.max(cat,bump(t,w[1]-0.35,w[1]+0.25));});
 var gv=0;P.give.forEach(function(g){gv=Math.max(gv,bump(t,g-0.2,g+0.7));});
 if(pk||up||cat||gv){s.pitch=0.4*pk+0.15*gv;s.A.aRx=-0.5-0.5*pk-1.6*up-1.0*cat-0.9*gv;s.A.eR=-0.4+0.3*pk;s.A.hx=0.35*pk;s.face='focus';s.A.hy=0;}
 if(inW(t,UPL)){s.A.hx=-0.55;s.face='wow';}
 if(n==='teo'&&t>=14.6&&t<15.0){s.face='wow';s.pitch=0.25*bump(t,14.6,15.0);}
 if(inW(t,LAUGH)){s.face='tongue';s.y=0.04*Math.abs(Math.sin(t*13));s.roll=0.05*Math.sin(t*13);s.A.aLx=s.A.aRx=-1.0;s.A.eL=s.A.eR=-1.2;s.A.hy=0;
  if(n==='teo'){s.face='tongue';s.A.aRx=-2.6;s.A.eR=-1.7;}}
 if(inW(t,WOWW)){s.face='wow';s.A.aLx=-1.4;s.A.aRx=-1.4;s.A.aLz=-0.6;s.A.aRz=0.6;}
 if(inW(t,CHEERW[n])){s.face='happy';s.A.aLx=s.A.aRx=-2.8;s.A.aLz=-0.3;s.A.aRz=0.3;s.y=0.05*Math.abs(Math.sin(t*9));}
 if(t>=T.YAY){s.face='happy';s.A.aLx=s.A.aRx=-2.8;s.A.aLz=-0.3;s.A.aRz=0.3;s.y=0.05*Math.abs(Math.sin(t*9));}
 if(n==='bia'&&t>=27.6&&t<29.0){s.face='focus';s.A.aRx=-1.6;s.A.eR=-0.1;s.A.hy=clamp(wrapA(yawTo(p,[dog.root.position.x,dog.root.position.z])-yaw),-1.0,1.0);}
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
var DS=[1.9,1.0],DJ=[-0.4,-0.65],DF=[0,0.55];
var JA=[0.6,0.3];
DG=[hold(0,0.3,[4.6,2.6],yawTo([4.6,2.6],DS),'stand'),mv(0.3,2.6,[[4.6,2.6],DS],'drun'),turnTo(2.6,2.9,DS,yawTo([4.6,2.6],DS),yawTo(DS,C),'sit'),
 cust(2.9,24.6,function(t){var s={p:DS,yaw:yawTo(DS,C),pose:'sit',tailF:24};if((t>5.6&&t<6.1)||(t>14.75&&t<15.3)||(t>20.6&&t<21.1))s.pose='bark';
  if(t>12.9&&t<14.7)s.hx=-0.5;return s;}),
 mv(24.6,25.45,[DS,JA,DJ],'drun',{tailF:40}),
 cust(25.45,26.25,function(t){var u=lin(t,25.45,26.25);return {p:DJ,yaw:yawTo(JA,DJ),pose:'hind',lift:Math.sin(PI*u),y:0.55*Math.sin(PI*u),tailF:40,tailA:1.2};}),
 mv(26.25,28.9,[DJ,[0.8,0.6],[1.4,1.6],[0,2.2],[-1.5,1.6],[-1.6,0.4],[-1.15,-0.35]],'drun',{tailF:44,tailA:1.2}),
 turnTo(28.9,29.1,[-1.15,-0.35],yawTo([-1.4,0.4],[-1.15,-0.35]),yawTo([-1.15,-0.35],SEAT.bia),'stand'),
 cust(29.1,29.7,function(t){return {p:[-1.15,-0.35],yaw:yawTo([-1.15,-0.35],SEAT.bia),pose:'stand',hx:0.45*bump(t,29.1,29.6),tailF:40};}),
 mv(29.7,30.6,[[-1.15,-0.35],[-0.5,0.4],DF],'dwalk',{tailF:34}),turnTo(30.6,30.9,DF,yawTo([-0.5,0.4],DF),0,'sit'),
 cust(30.9,T.DANCE,function(t){return {p:DF,yaw:0,pose:t>T.YAY?'party':'sit',tailF:30};}),hold(T.DANCE,END+2,DF,0,'party')];
EXTRA=function(t){for(var i=0;i<5;i++)place(i,t);};
BURST=[[T.YAY,[0,0],1.8],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Cinco Marias!',3.2,4.5,kp('bia',2.0,0),1],['Joga uma pra cima e pega outra!',4.6,5.9,kp('duda',2.0,-0.3),1],['Peguei uma!',8.0,9.0,kp('leo',2.0,0),1],
 ['E mais uma!',9.9,10.9,kp('leo',2.0,0),1],['Ai, minha cabeça!',14.9,16.2,kp('teo',2.3,0),1],['Duas de uma vez!',20.7,22.0,kp('duda',2.0,0),1],
 ['Agora é minha vez!',23.6,24.8,kp('bia',2.0,0),1],['O Pipoca pegou no ar!',26.2,27.6,kp('teo',2.0,0),1],['Ei, devolve!',27.8,28.9,kp('bia',2.0,0),1],
 ['Pipoca, campeão das Marias!',30.0,31.6,kp('duda',2.0,-0.3),1],['Quantas você consegue pegar?',50.0,54.0,kp('duda',2.9,-0.4),1]];
var EXP=[[-1.3,1.3],[1.3,1.3],[0,2.0]];
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));var c=frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u)-4,46,0.1,EXP,z||1.5);c.pos[1]+=0.9;c.look[1]+=0.9;return c;};}
var FL=function(){var c=frameLow(ALL,0,20,46,0.06);c.pos[1]-=0.3;c.look[1]-=0.3;return c;};
SH=[[0,5.5,CA(-25,-10,48,44,0,5.5)],[5.5,11.5,CA(-10,-4,44,42,5.5,11.5)],[11.5,17.5,CA(-4,8,42,38,11.5,17.5)],[17.5,23.5,CA(8,12,38,42,17.5,23.5)],
 [23.5,31.5,CA(12,0,42,44,23.5,31.5)],[31.5,T.DANCE,function(t){return mixCam(CA(0,0,44,44,0,1)(t),FL(),ez(lin(t,31.5,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[3.2,'ta'],[5.6,'bark'],[14.7,'bonk'],[14.75,'bark'],[15.0,'laugh'],[15.4,'laugh'],[20.6,'bark'],[20.6,'ta'],[24.6,'run'],[CATCH,'gulp'],[26.3,'laugh'],
 [DROPT+0.35,'plop'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
Object.keys(PLAY).forEach(function(n){PLAY[n].pick.forEach(function(w){EV.push([w[1],'tic']);});PLAY[n].toss.forEach(function(w){EV.push([w[0],'throw']);if(n!=='teo'&&n!=='bia')EV.push([w[1],'catch']);});PLAY[n].give.forEach(function(g){EV.push([g+0.3,'pass']);});});
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
