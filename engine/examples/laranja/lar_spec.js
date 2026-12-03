// ===== Dança da Laranja =====
makeBubs([['Dança da laranja!',48],['Sem usar as mãos!',44],['Tá escorregando!',44],['Ih, caiu!',70],['Pipoca, devolve!',46],['Obrigada, Pipoca!',44],
 ['Agora mais rápido!',44],['Segura, Léo!',58],['Atchim!',80],['Olha o Pipoca!',50],['Conseguimos!',56],['O Pipoca também!',44],['Duas laranjas!',52],['Desafie alguém de casa!',38]]);
radio.visible=false;
var T={IN:4.2,TOUCH:4.8,R1:5.2,LAUGH:12.4,DROP:13.2,GRAB:14.8,GIVE:17.0,BACK:19.4,R2:21.0,SNZ:28.8,LAND:29.8,STOP:33.4,YAY:33.8,ROW:37.6,STACK:39.4,DANCE:40.0,WAVE:55.5,END:60};
var END=T.END;
function trk(K){return function(t){if(t<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(t<K[i][0]){var u=(t-K[i-1][0])/(K[i][0]-K[i-1][0]);return lerp(K[i-1][1],K[i][1],K[i][2]?ez(u):u);}return K[K.length-1][1];};}
// ----- laranjas e caixote -----
function mkOrange(){var g=new THREE.Group();var s=new THREE.Mesh(new THREE.SphereGeometry(0.14,18,14),mat(0xff8c1a));s.castShadow=true;g.add(s);
 var lf=box(0.08,0.03,0.12,0x2f9e5b);lf.position.set(0.03,0.14,0);lf.rotation.z=0.4;g.add(lf);var st=box(0.03,0.05,0.03,0x6b3f26);st.position.set(0,0.15,0);g.add(st);scene.add(g);return g;}
var OA=mkOrange(),OB=mkOrange();
(function(){var g=new THREE.Group();g.position.set(-2.9,0,-2.0);g.rotation.y=0.4;scene.add(g);var b=box(0.9,0.45,0.6,0xc98a4b);b.position.y=0.23;g.add(b);
 for(var i=0;i<5;i++){var o=new THREE.Mesh(new THREE.SphereGeometry(0.14,14,10),mat(0xff8c1a));o.position.set(-0.3+i*0.15,0.5,(i%2)*0.16-0.08);g.add(o);}})();
var _a=new THREE.Vector3(),_b=new THREE.Vector3();
function handsMid(n){var k=KIDS[n];k.aL.e.children[1].getWorldPosition(_a);k.aR.e.children[1].getWorldPosition(_b);return _a.clone().add(_b).multiplyScalar(0.5);}
function brow(n){return KIDS[n].head.localToWorld(V(0,0.42,0.47));}
function browMid(a,b){return brow(a).add(brow(b)).multiplyScalar(0.5);}
function mouthNow(){return dog.head.localToWorld(V(0,-0.1,0.44));}
function headTop(){return dog.head.localToWorld(V(0,0.19,0.05)).add(V(0,0.13,0));}
// ----- pares -----
var CA=[-1.0,-0.9],CB=[1.0,0.3];
var DA=trk([[0,0.62],[T.IN,0.62],[T.TOUCH,0.43,1],[36.8,0.43],[37.4,0.62,1]]);
var DB=trk([[0,0.62],[T.IN,0.62],[T.TOUCH,0.43,1],[T.DROP+0.3,0.43],[T.DROP+0.8,0.62,1],[T.BACK,0.62],[20.0,0.43,1],[T.SNZ+0.2,0.43],[T.SNZ+0.7,0.62,1]]);
function osc(t,t0,t1,amp,per){if(t<t0||t>t1)return 0;var e=S(t,t0,t0+1.2)*(1-S(t,t1-1.2,t1));return amp*e*Math.sin(2*PI*(t-t0)/per);}
function thA(t){return PI/2+osc(t,T.R1,T.STOP,0.7,7.6)+osc(t,T.R2,T.STOP,0.5,3.6);}
function thB(t){return PI/2+osc(t,T.R1,T.DROP,0.6,8.0)+osc(t,T.R2,T.SNZ,0.6,3.8);}
function swing(t,t0,t1,amp,w){if(t<t0||t>t1)return 0;return amp*S(t,t0,t0+0.8)*(1-S(t,t1-0.4,t1))*Math.sin(t*w);}
function swA(t){return swing(t,T.R1,T.STOP,0.07,PI*BPM/60)+swing(t,T.R2,T.STOP,0.04,PI*BPM/60);}
function swB(t){return swing(t,T.R1,T.DROP,0.07,PI*BPM/60)+(t>9.4&&t<T.DROP?0.05*Math.sin(t*9):0)+swing(t,20.0,T.SNZ,0.1,PI*BPM/60);}
var BEHIND={aLx:0.55,aRx:0.55,aLz:0.12,aRz:-0.12,eL:-0.9,eR:-0.9};
function pairKid(c,th,D,sgn,t,sw,face,dancing){var d=[Math.sin(th),Math.cos(th)],p=[c[0]-sgn*D*d[0],c[1]-sgn*D*d[1]];
 var s={p:p,yaw:sgn>0?th:th+PI,pose:'none',roll:sgn*sw,face:face,A:{}};for(var k in BEHIND)s.A[k]=BEHIND[k];
 if(dancing){var w=t*PI*BPM/60;s.A.lL=0.22*Math.max(0,Math.sin(w));s.A.lR=0.22*Math.max(0,-Math.sin(w));s.y=0.03*Math.abs(Math.sin(w));}
 return s;}
var HOLDA={aLx:-1.25,aRx:-1.25,aLz:0.32,aRz:-0.32,eL:-0.45,eR:-0.45};
function walkHold(t0,t1,pts){return mv(t0,t1,pts,'walk',{face:'happy',A:HOLDA});}
var FIN={leo:[-1.95,-1.2],bia:[-0.65,-1.2],teo:[0.65,-1.2],duda:[1.95,-1.2]},STY={leo:0,bia:3,teo:2,duda:1};
function ending(n,from,path){var c=[],pts=[from].concat(path||[]).concat([FIN[n]]);c.push(mv(T.ROW,39.2,pts,'walk',{face:'happy'}));
 c.push(turnTo(39.2,39.5,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));
 if(n==='bia')c.push(cust(39.5,T.DANCE,function(t){return {p:FIN[n],yaw:0.5,pose:'none',face:'happy',A:{aLx:-1.6,aRx:-1.6,aLz:0.2,aRz:-0.2,eL:-0.6,eR:-0.6}};}));
 else c.push(hold(39.5,T.DANCE,FIN[n],0,n==='leo'?'laugh':'clap',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function posAt(c,th,D,sgn){var d=[Math.sin(th),Math.cos(th)];return [c[0]-sgn*D*d[0],c[1]-sgn*D*d[1]];}
// ----- Léo e Bia (par A) -----
function faceA(n,t){if(t>=T.SNZ+0.3&&t<T.STOP)return 'wow';if(t>=T.STOP)return 'happy';return (t>=24.6&&t<26.2)?'focus':'happy';}
var LA0=posAt(CA,PI/2,0.62,1),BA0=posAt(CA,PI/2,0.62,-1);
TL.leo=[hold(0,0.2,[-3.4,-3.2],0,'stand',{face:'happy'}),mv(0.2,2.6,[[-3.4,-3.2],[-1.9,-2.2],LA0],'walk',{face:'happy'}),turnTo(2.6,2.9,LA0,0.6,PI/2,'stand',{face:'happy'}),
 hold(2.9,3.9,LA0,PI/2,'cheer',{face:'happy'}),
 cust(3.9,36.8,function(t){var s=pairKid(CA,thA(t),DA(t),1,t,swA(t),faceA('leo',t),t>T.R1&&t<T.STOP);if(t<T.IN+0.3){s.A={};s.pose='stand';}return s;}),
 cust(36.8,T.ROW,function(t){var s=pairKid(CA,thA(t),DA(t),1,t,0,'happy',false);s.pose='clap';s.A=null;return s;})].concat(ending('leo',posAt(CA,PI/2,0.62,1),[[-1.6,-1.25]]));
TL.bia=[hold(0,0.2,[0.4,-3.8],0,'stand',{face:'happy',A:HOLDA}),walkHold(0.2,2.6,[[0.4,-3.8],[0.2,-2.4],BA0]),turnTo(2.6,2.9,BA0,PI,-PI/2,'hold',{face:'happy',A:HOLDA}),
 hold(2.9,T.IN,BA0,-PI/2,'hold',{face:'happy',A:HOLDA}),
 cust(T.IN,36.8,function(t){var s=pairKid(CA,thA(t),DA(t),-1,t,-swA(t),faceA('bia',t),t>T.R1&&t<T.STOP);if(t<T.TOUCH){var u=S(t,T.IN,T.TOUCH);for(var k in BEHIND)s.A[k]=lerp(HOLDA[k],BEHIND[k],u);}return s;}),
 cust(36.8,T.ROW,function(t){var s=pairKid(CA,thA(t),DA(t),-1,t,0,'happy',false);s.A=HOLDA;s.pose='none';return s;})]
 .concat([mv(T.ROW,39.0,[posAt(CA,PI/2,0.62,-1),[-0.5,-0.85],[-0.45,-0.85]],'walk',{face:'happy',A:HOLDA}),
  cust(39.0,T.STACK+0.4,function(t,u){return {p:[-0.45,-0.85],yaw:lerpAng(PI*0.75,0.6,S(t,39.0,39.3)),pose:'none',face:'happy',A:{aLx:lerp(-1.25,-2.0,S(t,T.STACK-0.2,T.STACK+0.2)),aRx:lerp(-1.25,-2.0,S(t,T.STACK-0.2,T.STACK+0.2)),aLz:0.32,aRz:-0.32,eL:-0.45,eR:-0.45}};}),
  mv(T.STACK+0.4,39.95,[[-0.45,-0.85],FIN.bia],'walk',{face:'happy'})])
 .concat([cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN.bia,yaw:0,pose:'dance',st:STY.bia,face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
  cust(T.WAVE,END+2,function(t){var b=t*BPM/60+0.5;return {p:FIN.bia,yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})]);
// ----- Teo e Duda (par B) -----
var TB0=posAt(CB,PI/2,0.62,1),DB0=posAt(CB,PI/2,0.62,-1);
function faceB(n,t){if(t>=T.LAUGH&&t<T.DROP+1.2)return n==='teo'?'tongue':'wow';if(t>=T.DROP+1.2&&t<T.GIVE)return 'wow';if(t>=T.SNZ&&t<T.SNZ+0.5)return n==='duda'?'focus':'wow';
 if(t>=T.SNZ+0.5&&t<T.STOP)return 'tongue';if(t>9.4&&t<T.DROP)return 'focus';return 'happy';}
var DUDA_GIVE=[1.03,0.5];
TL.teo=[hold(0,0.2,[-2.8,2.8],0,'stand',{face:'happy'}),mv(0.2,2.6,[[-2.8,2.8],[-1.0,1.6],TB0],'walk',{face:'happy'}),turnTo(2.6,2.9,TB0,0.8,PI/2,'stand',{face:'happy'}),
 hold(2.9,3.9,TB0,PI/2,'clap',{face:'happy'}),
 cust(3.9,T.DROP+0.3,function(t){var s=pairKid(CB,thB(t),DB(t),1,t,swB(t),faceB('teo',t),t>T.R1&&t<T.DROP);if(t<T.IN+0.3){s.A={};s.pose='stand';}
  if(t>T.LAUGH){s.pitch=0.1*Math.abs(Math.sin(t*13));}return s;}),
 cust(T.DROP+0.3,T.GIVE,function(t){var s=pairKid(CB,PI/2,DB(t),1,t,0,faceB('teo',t),false);s.A=null;var d=dogState(t).p;s.yaw=lerpAng(PI/2,yawTo(s.p,d),S(t,T.DROP+0.3,T.DROP+0.8));s.pose=t<14.2?'none':'stand';
  if(t>=15.0&&t<16.4){s.pose='none';s.A={aRx:-2.0,aRz:0.2,eR:-0.2,aLx:-0.2};}return s;}),
 cust(T.GIVE,T.R2,function(t){var s=pairKid(CB,PI/2,DB(t),1,t,0,'happy',false);s.pose=t<19.4?'clap':'stand';s.A=t<19.4?null:{};
  if(t>=19.4){s.pose='none';for(var k in BEHIND)s.A[k]=BEHIND[k];}return s;}),
 cust(T.R2,T.SNZ+0.2,function(t){return pairKid(CB,thB(t),DB(t),1,t,swB(t),faceB('teo',t),true);}),
 cust(T.SNZ+0.2,T.ROW,function(t){var s=pairKid(CB,thB(T.SNZ),DB(t),1,t,0,faceB('teo',t),false);s.A=null;var d=dogState(t).p;s.yaw=lerpAng(thB(T.SNZ),yawTo(s.p,d),S(t,T.SNZ+0.4,T.SNZ+1.0));
  s.pose=t<T.STOP?(t>30.2&&t<31.6?'none':'laugh'):'cheer';if(t>30.2&&t<31.6){s.A={aRx:-1.9,aRz:0.1,eR:-0.1,aLx:-0.2};s.face='wow';}return s;})]
 .concat(ending('teo',posAt(CB,thB(T.SNZ),0.62,1),[[0.6,-0.4]]));
TL.duda=[hold(0,0.2,[3.2,2.6],0,'stand',{face:'happy',A:HOLDA}),walkHold(0.2,2.6,[[3.2,2.6],[2.2,1.6],DB0]),turnTo(2.6,2.9,DB0,-0.9,-PI/2,'hold',{face:'happy',A:HOLDA}),
 hold(2.9,T.IN,DB0,-PI/2,'hold',{face:'happy',A:HOLDA}),
 cust(T.IN,T.DROP+0.3,function(t){var s=pairKid(CB,thB(t),DB(t),-1,t,-swB(t),faceB('duda',t),t>T.R1&&t<T.DROP);if(t<T.TOUCH){var u=S(t,T.IN,T.TOUCH);for(var k in BEHIND)s.A[k]=lerp(HOLDA[k],BEHIND[k],u);}return s;}),
 cust(T.DROP+0.3,T.GIVE,function(t){var s=pairKid(CB,PI/2,DB(t),-1,t,0,faceB('duda',t),false);s.A=null;var d=dogState(t).p;s.yaw=lerpAng(-PI/2,yawTo(s.p,d),S(t,T.DROP+0.3,T.DROP+0.8));
  s.pose='none';s.A={aLx:-0.3,aRx:-0.3,aLz:0.5,aRz:-0.5,eL:-1.4,eR:-1.4};return s;}),
 cust(T.GIVE,T.BACK,function(t){var p=posAt(CB,PI/2,0.62,-1),y=t<18.2?PI/2:lerpAng(PI/2,-PI/2,S(t,18.2,18.8)),k=S(t,T.GIVE,17.3)*(1-S(t,17.8,18.2));
  return {p:p,yaw:y,pose:'none',pitch:0.38*k,face:'happy',A:{aLx:lerp(-1.25,-1.0,k),aRx:lerp(-1.25,-1.0,k),aLz:0.32,aRz:-0.32,eL:-0.45,eR:-0.45}};}),
 cust(T.BACK,T.R2,function(t){var s=pairKid(CB,PI/2,DB(t),-1,t,0,'happy',false);var u=S(t,T.BACK,20.0);for(var k in BEHIND)s.A[k]=lerp(HOLDA[k],BEHIND[k],u);return s;}),
 cust(T.R2,T.SNZ+0.2,function(t){var s=pairKid(CB,thB(t),DB(t),-1,t,-swB(t),faceB('duda',t),true);
  if(t>T.SNZ-0.6){var k=S(t,T.SNZ-0.6,T.SNZ-0.1)-S(t,T.SNZ-0.1,T.SNZ+0.1)*1.6;s.pitch=-0.18*k;s.A.hx=-0.3*k;}return s;}),
 cust(T.SNZ+0.2,T.ROW,function(t){var s=pairKid(CB,thB(T.SNZ),DB(t),-1,t,0,faceB('duda',t),false);s.A=null;var d=dogState(t).p;s.yaw=lerpAng(thB(T.SNZ)+PI,yawTo(s.p,d),S(t,T.SNZ+0.4,T.SNZ+1.0));
  s.pose=t<T.STOP?'laugh':'cheer';return s;})]
 .concat(ending('duda',posAt(CB,thB(T.SNZ),0.62,-1),[[1.9,-0.4]]));
// ----- Pipoca -----
var DS=[-1.25,1.55],RL=[1.35,1.75],DGV=[2.45,0.35],DF=[0,-0.3];
DG=[hold(0,0.3,[-4.4,3.0],PI/2,'stand'),mv(0.3,2.4,[[-4.4,3.0],DS],'drun'),turnTo(2.4,2.7,DS,yawTo([-4.4,3.0],DS),0.9,'sit'),
 cust(2.7,T.DROP+0.2,function(t){return {p:DS,yaw:lerpAng(0.9,yawTo(DS,CB),S(t,8,9)),pose:'sit',tailF:20};}),
 hold(T.DROP+0.2,13.5,DS,yawTo(DS,CB),'bark'),
 mv(13.5,T.GRAB,[DS,[-0.6,1.9],RL],'drun'),
 mv(T.GRAB,T.GIVE,[RL,[2.4,1.9],[3.3,1.0],[3.3,-0.4],[2.6,-0.6],DGV],'drun',{tailF:36}),
 turnTo(T.GIVE,17.3,DGV,PI,-PI/2,'stand'),hold(17.3,17.9,DGV,-PI/2,'sit'),
 mv(17.9,T.BACK+0.2,[DGV,[2.3,1.6],[-0.8,2.0],DS],'dwalk'),turnTo(T.BACK+0.2,T.BACK+0.5,DS,-PI/2,0.9,'sit'),
 cust(T.BACK+0.5,T.LAND,function(t){return {p:DS,yaw:lerpAng(0.9,yawTo(DS,CB),S(t,21,22)),pose:'sit',tailF:20};}),
 cust(T.LAND,31.0,function(t){var k=S(t,T.LAND,T.LAND+0.3);return {p:DS,yaw:yawTo(DS,CB),pose:'sit',y:-0.06*k*(1-S(t,30.1,30.4)),tailF:30,hz:0.08*Math.sin(t*7)};}),
 cust(31.0,T.STOP,function(t){var k=S(t,31.0,31.5);return {p:DS,yaw:yawTo(DS,CB),pose:'hind',lift:k,wig:0.6,tailF:36};}),
 cust(T.STOP,35.4,function(t){return {p:DS,yaw:yawTo(DS,CB),pose:'hind',lift:1-S(t,35.0,35.4),wig:0.3,tailF:36};}),
 mv(35.4,38.6,[DS,[-1.2,0.6],DF],'dwalk'),turnTo(38.6,38.9,DF,yawTo([-1.2,0.6],DF),0,'stand'),hold(38.9,T.DANCE,DF,0,'sit',{tailF:30}),
 hold(T.DANCE,END+2,DF,0,'party')];
// ----- posições guardadas (instantes congelados) -----
var SNAP={};
function snapAt(key,tt,fn){if(SNAP[key])return SNAP[key];var t0=window._t;
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,tt),tt);});applyDog(tt);scene.updateMatrixWorld(true);SNAP[key]=fn().clone();
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,t0),t0);});applyDog(t0);scene.updateMatrixWorld(true);return SNAP[key];}
function arc(a,b,u,h){var p=a.clone().lerp(b,u);p.y+=h*4*u*(1-u);return p;}
// ----- laranjas -----
EXTRA=function(t){var pa,pb;
 // A
 if(t<T.IN)pa=handsMid('bia');else if(t<T.TOUCH)pa=handsMid('bia').lerp(browMid('leo','bia'),S(t,T.IN,T.TOUCH));
 else if(t<36.8)pa=browMid('leo','bia');
 else if(t<37.3){var m0=snapAt('a368',36.8,function(){return browMid('leo','bia');});pa=m0.clone().lerp(handsMid('bia'),S(t,36.8,37.3));}
 else if(t<T.STACK-0.2)pa=handsMid('bia');
 else if(t<T.STACK+0.3){var h0=snapAt('hs',T.STACK-0.2,function(){return handsMid('bia');});pa=arc(h0,headTop().add(V(0,0.27,0)),S(t,T.STACK-0.2,T.STACK+0.3),0.5);}
 else pa=headTop().add(V(0,0.27,0));
 // B
 if(t<T.IN)pb=handsMid('duda');else if(t<T.TOUCH)pb=handsMid('duda').lerp(browMid('teo','duda'),S(t,T.IN,T.TOUCH));
 else if(t<T.DROP)pb=browMid('teo','duda');
 else if(t<T.GRAB){var b0=snapAt('drop',T.DROP,function(){return browMid('teo','duda');});var g1=V(b0.x+0.35,0.16,b0.z+0.55),g2=V(RL[0]+Math.sin(PI/4)*0.0,0.16,RL[1]);
  if(t<13.7){var u=lin(t,T.DROP,13.7);pb=b0.clone().lerp(g1,u);pb.y=lerp(b0.y,0.16,u*u);}
  else if(t<14.1){pb=g1.clone();pb.y=0.16+hopAt(t,13.7,0.4,0.35);}
  else{var u2=ez(lin(t,14.1,T.GRAB-0.05));pb=g1.clone().lerp(g2,u2);pb.y=0.16;OB.rotation.z=-u2*8;}}
 else if(t<17.3)pb=mouthNow();
 else if(t<17.8){var m1=snapAt('give',17.3,function(){return mouthNow();});pb=m1.clone().lerp(handsMid('duda'),S(t,17.3,17.8));}
 else if(t<T.BACK)pb=handsMid('duda');
 else if(t<20.0)pb=handsMid('duda').lerp(browMid('teo','duda'),S(t,T.BACK,20.0));
 else if(t<T.SNZ)pb=browMid('teo','duda');
 else if(t<T.LAND){var s0=snapAt('snz',T.SNZ,function(){return browMid('teo','duda');}),ht=snapAt('ht',T.LAND,function(){return headTop();});pb=arc(s0,ht,S(t,T.SNZ,T.LAND),1.6);OB.rotation.z=(t-T.SNZ)*9;}
 else pb=headTop();
 OA.position.copy(pa);OB.position.copy(pb);
 if(t>=T.LAND)OB.rotation.set(0,dog.root.rotation.y,0);if(t>=T.STACK+0.3)OA.rotation.set(0,dog.root.rotation.y+0.5,0);};
BURST=[[T.YAY,[-0.6,-1.3],2.0],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Dança da laranja!',2.8,4.0,kp('leo',2.2,0),1],['Sem usar as mãos!',4.9,6.1,kp('duda',2.2,0),1],['Tá escorregando!',9.4,10.6,kp('teo',2.2,0),1],
 ['Ih, caiu!',13.6,14.7,kp('duda',2.2,0),1],['Pipoca, devolve!',15.2,16.4,kp('teo',2.2,0),1],['Obrigada, Pipoca!',17.4,18.6,kp('duda',2.2,0),1],
 ['Agora mais rápido!',20.0,21.2,kp('leo',2.2,0),1],['Segura, Léo!',24.8,26.0,kp('bia',2.2,0),1],['Atchim!',T.SNZ-0.1,T.SNZ+1.0,kp('duda',2.2,0),1],
 ['Olha o Pipoca!',30.4,31.6,kp('teo',2.2,0),1],['Conseguimos!',33.6,34.8,kp('bia',2.2,0),1],['O Pipoca também!',35.2,36.4,kp('teo',2.2,0),1],
 ['Duas laranjas!',40.2,41.4,kp('leo',2.2,0),1],['Desafie alguém de casa!',50.0,54.0,kp('duda',2.9,-0.4),1]];
var EXS=[[-1.8,-1.3],[1.8,0.6],[-1.0,-1.6],[1.0,1.0]];
function CK(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXS,z);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,T.R1,CK(-15,10,42,36,0,T.R1,1.3)],[T.R1,T.DROP,CK(10,25,36,32,T.R1,T.DROP,1.4)],[T.DROP,T.R2,CK(25,15,32,40,T.DROP,15,1.1)],[T.R2,T.SNZ,CK(15,-10,40,32,T.R2,T.SNZ,1.4)],
 [T.SNZ,T.STOP,CK(-10,-20,32,38,T.SNZ,30.5,1.4)],[T.STOP,T.ROW,CK(-20,0,38,36,T.STOP,T.ROW,1.35)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(0,0,36,36,T.ROW,T.DANCE)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.4,'bark'],[2.8,'ta'],[T.TOUCH,'plop'],[9.4,'wobble'],[T.LAUGH,'laugh'],[T.DROP,'stop'],[13.7,'boing'],[13.5,'bark'],[T.GRAB,'plop'],[14.9,'run'],[17.5,'plop'],[17.9,'bark'],
 [20.0,'plop'],[T.SNZ,'sneeze'],[T.LAND,'boing'],[29.9,'laugh'],[31.0,'trill'],[31.2,'bark'],[T.STOP,'stop'],[T.YAY,'confetti'],[35.0,'laugh'],[T.STACK+0.3,'boing'],[T.STACK+0.5,'bark'],[T.DANCE,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
