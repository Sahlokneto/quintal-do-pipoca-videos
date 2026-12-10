// ===== Dominó Gigante =====
makeBubs([['Dominó gigante!',56],['Um atrás do outro!',44],['Cuidado com o rabo!',42],['Pipocaaa!',70],['Foi o rabo!',66],['Monta de novo!',52],['No fim tem surpresa!',40],
 ['Três, dois, um...',52],['Ué, parou?',66],['Faltou uma peça!',48],['O rabo! O rabo!',52],['O rabo salvou!',56],['Viva o rabinho!',54],['Você já fez um dominó?',38]]);
radio.visible=false;
var T={TOSS:5.8,TAIL:14.0,REB:20.0,BOX:23.4,PUSH:27.4,TAIL2:35.6,YAY:38.2,DANCE:43,WAVE:55.5,END:60};
var END=T.END,N_=18,TH=0.85,TWD=0.5,TD=0.13,SP=0.37,GAP=1.02;
function PX(z){return Math.sin(1.1*(z+3.2));}
var DP=[]; // [x,z,yaw]
(function(){var s=0,z=-3.2,i=0,tgt=0,dz=0.002;while(i<N_){if(s>=tgt-1e-6){var sl=1.1*Math.cos(1.1*(z+3.2));DP.push([PX(z),z,Math.atan2(sl,1)]);i++;tgt+=(i===10?GAP:SP);}
 var d=Math.hypot(PX(z+dz)-PX(z),dz);s+=d;z+=dz;}})();
function fw(i,d){return [DP[i][0]+Math.sin(DP[i][2])*d,DP[i][1]+Math.cos(DP[i][2])*d];}
var DCOL=[0xff5d5d,0xff9a2e,0xffd166,0x3ccf6e,0x4a8cff,0xb388ff,0xff6fae];
var TILE=[];
(function(){var dg=new THREE.CylinderGeometry(0.055,0.055,0.02,12),dm=mat(0xffffff);
 for(var i=0;i<N_;i++){var g=new THREE.Group(),pv=new THREE.Group();g.add(pv);var b=box(TWD,TH,TD,DCOL[i%7]);b.position.set(0,TH/2,-TD/2);pv.add(b);
  var ln=box(TWD*0.8,0.025,0.01,0xffffff);ln.position.set(0,TH/2,0.004);pv.add(ln);var l3=ln.clone();l3.position.z=-TD-0.004;pv.add(l3);
  [[1,2,3][i%3],[3,1,2][(i>>1)%3]].forEach(function(k,h){var ps=k===1?[[0,0]]:k===2?[[-0.12,-0.1],[0.12,0.1]]:[[-0.13,-0.12],[0,0],[0.13,0.12]];
   ps.forEach(function(q){[0.006,-TD-0.006].forEach(function(z){var d=new THREE.Mesh(dg,dm);d.rotation.x=PI/2;d.position.set(q[0],TH*(h?0.75:0.25)+q[1],z);pv.add(d);});});});
  g.rotation.y=DP[i][2];g.pv=pv;scene.add(g);TILE.push(g);}})();
// ----- caixa surpresa, botão, osso -----
var BTNP=fw(17,0.62),BOXP=fw(17,1.5);
var btn=new THREE.Group();btn.position.set(BTNP[0],0,BTNP[1]);scene.add(btn);
(function(){var b=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.34,0.1,24),mat(0x555c66));b.position.y=0.13;btn.add(b);var r=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.22,0.12,24),mat(0xff2f3f));r.position.y=0.22;btn.add(r);btn.r=r;})();
var bx=new THREE.Group();bx.position.set(BOXP[0],0,BOXP[1]);bx.rotation.y=DP[17][2]*0.4;scene.add(bx);
(function(){var b=box(0.85,0.7,0.85,0x8f5fff);b.position.y=0.42;bx.add(b);var r=box(0.16,0.71,0.87,0xffd23f);r.position.y=0.42;bx.add(r);var r2=box(0.87,0.71,0.16,0xffd23f);r2.position.y=0.42;bx.add(r2);
 var l=new THREE.Group();l.position.y=0.84;bx.add(l);var lb=box(0.95,0.14,0.95,0xb388ff);l.add(lb);var k=box(0.3,0.2,0.3,0xffd23f);k.position.y=0.16;l.add(k);bx.lid=l;})();
var bone=new THREE.Group();scene.add(bone);(function(){var m=mat(0xfff6dc);var b=box(0.62,0.12,0.12,0xfff6dc);bone.add(b);[[-1,-1],[-1,1],[1,-1],[1,1]].forEach(function(q){var s=new THREE.Mesh(new THREE.SphereGeometry(0.11,12,10),m);s.position.set(q[0]*0.33,q[1]*0.08,0);s.castShadow=true;bone.add(s);});})();
// ----- posições -----
var KP={leo:fw(0,-1.15),bia:[-1.5,-1.7],duda:[1.35,-3.7],teo:[1.95,-0.2]};
var KY={leo:DP[0][2]*0.7,bia:0.35,duda:-0.35,teo:-0.5};
var K0={leo:[-3.0,-6.6],bia:[-4.6,-4.0],duda:[3.4,-6.4],teo:[4.8,-0.6]};
var SIDE=['bia','teo','leo','duda'];
function tp(i){return T.TOSS+i*0.3;}function rp(i){return T.REB+(i-10)*0.34;}
var tossPose=function(t,u){var a=lerp(-0.5,-2.6,ez(lin(u,0,0.5)))+lerp(0,2.0,ez(lin(u,0.55,1)));return {A:{aLx:a,aRx:a,aLz:0.3,aRz:-0.3,eL:-0.2,eR:-0.2},y:0.1*Math.sin(PI*u)};};
var WOWP=function(t){return {face:'wow',A:{aLx:-2.4,aRx:-2.4,aLz:-0.5,aRz:0.5}};};
var look=function(a){return {A:{hy:a,hx:0.15,aLx:-0.4,aRx:-0.4}};};
['leo','bia','teo','duda'].forEach(function(n){var o=trk(K0[n],yawTo(K0[n],KP[n]));o.go(0.1,2.7,[KP[n]],KY[n]);
 if(n==='bia')o.act(3.0,4.2,'cheer');if(n==='duda')o.act(4.4,5.6,'clap');
 for(var i=0;i<N_;i++)if(SIDE[i%4]===n)o.act(tp(i)-0.3,tp(i)+0.3,'none',tossPose);
 if(n==='teo')o.act(12.2,13.6,'none',function(t){return {face:'search',A:{aRx:-1.5,aLx:-0.3,eR:-0.1}};});
 o.act(14.1,16.0,'none',WOWP);
 if(n==='bia')o.act(16.0,17.3,'none',{face:'search',A:{aLx:-0.6,aRx:-0.6,aLz:-0.5,aRz:0.5,eL:-1.6,eR:-1.6}});
 o.act(17.4,19.0,'laugh',{face:'tongue'});
 for(var j=10;j<N_;j++)if(SIDE[j%4]===n)o.act(rp(j)-0.3,rp(j)+0.3,'none',tossPose);
 if(n==='teo')o.act(23.5,25.0,'cheer');
 if(n==='leo'){o.act(26.5,28.1,'none',function(t){var u=ez(lin(t,26.6,27.2)),v=ez(lin(t,T.PUSH-0.15,T.PUSH+0.1)),w=ez(lin(t,27.7,28.1));var a=lerp(lerp(lerp(-0.2,-0.9,u),-1.5,v),-0.2,w);return {face:'focus',pitch:(0.12*u+0.16*v)*(1-w),A:{aRx:a,aLx:-0.2,eR:-0.05-0.6*u*(1-v)}};},DP[0][2]);}
 else o.act(25.8,27.4,'clap');
 o.act(28.2,29.8,'cheer',{y:0});
 o.act(29.9,32.8,'none',{face:'wow',A:{aLx:-1.0,aRx:-1.0,aLz:-0.7,aRz:0.7,eL:-1.2,eR:-1.2}});
 if(n==='duda')o.act(34.2,35.5,'none',function(t){return {face:'happy',y:0.1*Math.abs(Math.sin(t*9)),A:{aLx:-1.5,aRx:-1.5,aLz:0.1,aRz:-0.1}};});
 else o.act(34.4,35.5,'none',{face:'focus',A:{aLx:-1.2,aRx:-1.2,aLz:0.4,aRz:-0.4,eL:-1.3,eR:-1.3}});
 o.act(35.8,38.1,'clap');o.act(T.YAY,T.DANCE-0.4,'cheer');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca: fica no vão, do lado direito, de costas para a fila -----
var G10=fw(10,-0.22),Y10=DP[10][2],perp=[Math.cos(Y10),-Math.sin(Y10)];
// lado da frente (z positivo) da fila
if(perp[1]<0)perp=[-perp[0],-perp[1]];
var DT=[G10[0]+perp[0]*0.95,G10[1]+perp[1]*0.95],DYW=Math.atan2(perp[0],perp[1]);
var DS=[1.35,1.75],DE=[1.45,1.7];
var WAG=function(t){return {tailF:30,tailA:1.2,roll:0.12*Math.sin(t*30)};};
var HIT=function(t0){return function(t){var b=bump(t,t0-0.25,t0+0.3);return {tailF:18,tailA:1.3,roll:0.2*Math.sin(t*22)*b,hx:-0.1};};};
var d=trk([5.0,2.4],yawTo([5,2.4],DS),{idle:'sit',walk:'drun'});
d.go(0.4,2.6,[DS],-0.5);d.act(5.0,5.6,'bark');d.go(11.6,12.8,[[1.0,1.3],DT],DYW,'dwalk',{tailF:30,tailA:1.2});d.act(12.8,13.7,'stand',WAG);d.act(13.7,14.5,'stand',HIT(T.TAIL));
d.act(14.5,17.4,'sit',{tailF:8,tailA:0.2,hx:0.25});d.act(17.4,18.6,'bark');d.go(18.8,19.7,[DE],-0.5,'dwalk');
d.act(25.8,27.2,'stand',WAG);d.act(28.3,29.8,'bark');d.act(29.9,32.8,'sit',{hz:0.35,tailF:6});
d.go(32.8,34.2,[[1.0,1.3],DT],DYW,'dwalk',{tailF:30,tailA:1.2});d.act(34.2,35.3,'stand',WAG);d.act(35.3,36.2,'stand',HIT(T.TAIL2));d.act(36.2,36.9,'bark');
d.go(36.9,37.8,[DE],0.2,'drun');d.act(37.8,39.2,'stand',{hx:-0.4,tailF:40});d.act(39.2,T.DANCE,'sit',{tailF:44,tailA:1.2});d.act(T.DANCE,END+2,'party');DG=d.c;
// ----- dominós -----
var D1=0.17,D2=0.22;
var FIN=function(i){return (i===9||i===17)?(i===17?1.42:1.57):1.22;};
function fallTimes(i){ // [inicio] das quedas e quando volta
 return i>=10?[[T.TAIL+D1*(i-10),rp(i)],[T.TAIL2+D2*(i-10),999]]:[[T.PUSH+D2*i,999]];}
function theta(i,t){var th=0;fallTimes(i).forEach(function(f){if(t>=f[0]&&t<f[1]){var u=lin(t,f[0],f[0]+D2*3.2);var fi=FIN(i);if(i===17&&f[1]<999)fi=1.57;var k=u<0.3?0.35*Math.pow(u/0.3,1.4):0.35+0.65*Math.pow((u-0.3)/0.7,1.6);th=fi*k;if(u>=1)th=fi-0.06*Math.abs(Math.sin((t-f[0])*14))*Math.exp(-(t-f[0]-D2*3.2)*6);}});return th;}
var BTNT=T.TAIL2+D2*7+D2*3.0;T.YAY=BTNT+0.25;
EXTRA=function(t){
 TILE.forEach(function(g,i){var P=DP[i],t0=tp(i),y=TD/2;
  if(t<t0){g.visible=false;return;}g.visible=true;g.scale.setScalar(1);g.rotation.set(0,P[2],0);
  var off=TD/2;function put(x,yy,z){g.position.set(x+Math.sin(P[2])*off,yy,z+Math.cos(P[2])*off);}
  if(t<t0+0.55){var h=kidAt('h',SIDE[i%4],t0,t,handsMid),u=(t-t0)/0.55;put(lerp(h.x,P[0],u),lerp(h.y,0.1,u)+1.0*4*u*(1-u)*0.8,lerp(h.z,P[1],u));g.rotation.x=0;g.pv.rotation.x=0;g.rotation.y=P[2]+(1-u)*5;g.scale.setScalar(0.4+0.6*u);return;}
  put(P[0],0.1,P[1]);
  if(i>=10){var r0=rp(i);if(t>=r0&&t<r0+0.5){var v=(t-r0)/0.5;put(P[0],0.1+1.0*4*v*(1-v),P[1]);g.pv.rotation.x=FIN(i)*(1-v)-2*PI*v*0;g.rotation.y=P[2]+2*PI*v;return;}}
  g.pv.rotation.x=theta(i,t);});
 var on=t>=T.BOX;btn.visible=bx.visible=on;bone.visible=false;
 if(on){var s=Math.max(0.001,back(lin(t,T.BOX,T.BOX+0.5)));btn.scale.setScalar(s);bx.scale.setScalar(s);btn.r.position.y=t>=BTNT?0.16:0.22;
  var sh=(t>BTNT&&t<T.YAY)?0.06*Math.sin(t*60):0;bx.rotation.z=sh;
  var l=bx.lid;if(t>=T.YAY){var q=lin(t,T.YAY,T.YAY+0.9);l.position.set(-0.9*q,0.84+2.0*4*q*(1-q)*0.5-0.68*q,-0.2*q);l.rotation.set(0,q*2,-q*(PI+0.0));}
  else{l.position.set(0,0.84,0);l.rotation.set(0,0,0);}
  if(t>=T.YAY){bone.visible=true;var b0=V(BOXP[0],0.7,BOXP[1]),tc=39.2,u2=lin(t,T.YAY,tc),m=dogPt(0,-0.1,0.46);
   if(u2<1){bone.position.set(lerp(b0.x,m.x,u2),lerp(b0.y,m.y,u2)+2.0*4*u2*(1-u2)*0.8,lerp(b0.z,m.z,u2));bone.rotation.set(0,t*9,t*7);}
   else{bone.position.copy(m);bone.rotation.set(0,dog.root.rotation.y,0);}}}};
BURST=[[T.YAY,[BOXP[0],BOXP[1]],0.9],[T.YAY+0.6,[0,0],2.2],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Dominó gigante!',3.0,4.2,kp('bia',2.4),1],['Um atrás do outro!',4.4,5.7,kp('duda',2.4),1],['Cuidado com o rabo!',12.3,13.7,kp('teo',2.4),1],['Pipocaaa!',16.0,17.2,kp('bia',2.4),1],
 ['Foi o rabo!',17.4,18.6,kp('leo',2.4),1],['Monta de novo!',18.7,19.9,kp('duda',2.4),1],['No fim tem surpresa!',23.6,25.2,kp('teo',2.4),1],['Três, dois, um...',25.7,27.2,kp('leo',2.4),1],
 ['Ué, parou?',30.0,31.2,kp('teo',2.4),1],['Faltou uma peça!',31.3,32.7,kp('bia',2.4),1],['O rabo! O rabo!',34.2,35.5,kp('duda',2.4),1],
 ['O rabo salvou!',39.6,41.0,kp('leo',2.4),1],['Viva o rabinho!',41.2,42.6,kp('bia',2.4),1],['Você já fez um dominó?',50.0,54.8,kp('leo',2.7),1]];
var PTS=[];['leo','bia','teo','duda'].forEach(function(n){PTS=PTS.concat(ptsKid(KP[n]));});PTS.push(V(DE[0]+0.5,0,DE[1]+0.5),V(-1.3,0,2.4),V(0.6,0,3.0));
var PTB=PTS.concat([V(BOXP[0]-0.4,0,BOXP[1]+0.5),V(BOXP[0]+0.4,0,BOXP[1]+0.5)]);
function CA(a0,a1,e0,e1,t0,t1,P){return function(t){var u=ez(lin(t,t0,t1));return fit(P||PTS,lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.03,t:0.07,b:0.07});};}
var FL=function(){return fit(PTB,0,24,44,{l:0.03,t:0.36,b:0.05,low:1});};
SH=[[0,5.5,CA(-14,-4,48,46,0,5.5)],[5.5,14,CA(-4,10,46,44,5.5,14)],[14,23.4,CA(10,-4,44,46,14,23.4)],[23.4,30,CA(-6,-14,44,40,23.4,30,PTB)],[30,36,CA(-14,8,40,40,30,36,PTB)],[36,T.DANCE-1.2,CA(8,0,40,38,36,40,PTB)],
 [T.DANCE-1.2,T.DANCE,function(t){return mixCam(CA(0,0,38,38,0,1,PTB)(t),FL(),ez(lin(t,T.DANCE-1.2,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[3.0,'ta'],[5.0,'bark'],[T.TAIL,'swish'],[16.0,'oops'],[17.4,'laugh'],[18.0,'laugh'],[17.4,'bark'],[T.BOX,'boing'],[25.7,'tk'],[26.3,'tk'],[26.9,'tk'],[T.PUSH,'ding'],[29.9,'oops'],[34.3,'drum'],[T.TAIL2,'swish'],[36.3,'bark'],[BTNT,'press'],[T.YAY,'confetti'],[39.2,'gulp'],[39.6,'laugh'],[T.DANCE,'confetti']];
for(var i=0;i<N_;i++){EV.push([tp(i)+0.55,'place',i]);if(i>=10){EV.push([rp(i)+0.5,'place',i]);}fallTimes(i).forEach(function(f){EV.push([f[0]+0.12,'clack',i]);});}
