// ----- esconderijos -----
var CR=[-1.1,-0.3],BK=[1.2,-0.5],PT=[-0.3,1.2];
(function(){var g=new THREE.Group();g.position.set(CR[0],0,CR[1]);scene.add(g);
 [[0,0.38],[0,-0.38]].forEach(function(o){for(var k=0;k<3;k++){var s=box(0.84,0.15,0.08,k%2?0xb07a43:0xc8935a);s.position.set(o[0],0.1+k*0.19,o[1]);g.add(s);}});
 [0.38,-0.38].forEach(function(x){for(var k=0;k<3;k++){var s=box(0.08,0.15,0.7,k%2?0xb07a43:0xc8935a);s.position.set(x,0.1+k*0.19,0);g.add(s);}});
 var bt=box(0.7,0.05,0.7,0x8b5a2b);bt.position.y=0.05;g.add(bt);
 var b=new THREE.Group();b.position.set(BK[0],0,BK[1]);scene.add(b);var bb=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.26,0.6,16),mat(0x4a8fe7));bb.position.y=0.3;bb.castShadow=true;b.add(bb);
 var br=new THREE.Mesh(new THREE.TorusGeometry(0.33,0.035,6,18),mat(0xdddddd));br.rotation.x=PI/2;br.position.y=0.6;b.add(br);
 var p=new THREE.Group();p.position.set(PT[0],0,PT[1]);scene.add(p);var pp=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.22,0.5,14),mat(0xd2693c));pp.position.y=0.25;pp.castShadow=true;p.add(pp);
 var st=box(0.06,0.5,0.06,0x2f9e5b);st.position.y=0.7;p.add(st);[[0,0.98,0xff5d8f],[0.16,0.82,0x2f9e5b],[-0.16,0.86,0x2f9e5b]].forEach(function(f){var q=box(f[0]?0.22:0.3,f[0]?0.08:0.3,f[0]?0.12:0.1,f[2]);q.position.set(f[0],f[1],0);p.add(q);});
 var c=box(0.12,0.12,0.12,0xffd23f);c.position.set(0,0.98,0.06);p.add(c);})();
// ----- chicotinho (paninho listrado com nó) -----
var CHI=new THREE.Group();scene.add(CHI);
(function(){for(var i=0;i<5;i++){var s=box(0.16,0.07,0.15,i%2?0xffd23f:0xe0484f);s.position.set(0,0,-i*0.15);CHI.add(s);}
 var k=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),mat(0xe0484f));k.position.set(0,0.02,0.08);CHI.add(k);})();
var T={HIDE:8.1,GO:10.2,SNIFF:19.8,GRAB:21.0,RUN:21.6,LOOPE:28.6,PH:29.4,DROP:30.9,UNC:32.6,REV:38.4,YAY:39.0,PICK:39.7,ROW:40.4,DANCE:42.6,WAVE:55.5,END:60};
var END=T.END;
// ----- poses -----
function P_cover(t){return {pose:'none',A:{aLx:-2.5,aRx:-2.5,aLz:0.55,aRz:-0.55,eL:-1.7,eR:-1.7,hx:0.15},face:'idle'};}
function P_shiver(t){return {pose:'none',roll:0.04*Math.sin(t*45),A:{aLx:-1.3,aRx:-1.3,aLz:0.6,aRz:-0.6,eL:-1.5,eR:-1.5},face:'wow'};}
function P_fan(t){return {pose:'none',A:{aRx:-2.3,aRz:0.25,eR:-1.2+0.5*Math.sin(t*18),aLx:-0.2,aLz:-0.35,eL:-0.8},face:'tongue'};}
function P_bend(t){return {pose:'none',pitch:0.42,A:{aLx:-0.9,aRx:-0.9,aLz:0.2,aRz:-0.2,eL:-0.4,eR:-0.4},face:'focus'};}
function P_shrug(t){return {pose:'none',A:{aLx:-0.6,aRx:-0.6,aLz:-0.7,aRz:0.7,eL:-1.4,eR:-1.4},face:'wow'};}
function P_point(t){return {pose:'none',A:{aRx:-1.6,aRz:0.1,eR:-0.1,aLx:-0.1},face:'wow'};}
function Q(fn,o){return function(t,u){var s=fn(t);if(o)for(var k in o)s[k]=o[k];return s;};}
// track: p0, y0, itens: ['mv',t0,t1,pts,face] ['do',t0,t1,fnOuPose,face,yaw] ['turn',t0,t1,yaw] ['track',t0,t1,pose,face]
function track(p0,y0,list,tEnd){var c=[],p=p0,y=y0,t=0;
 list.forEach(function(e){var t0=e[1],t1=e[2];if(t0>t+0.01)c.push(hold(t,t0,p,y,'stand',{face:'happy'}));
  if(e[0]==='mv'){c.push(mv(t0,t1,[p].concat(e[3]),'walk',{face:e[4]||'happy'}));var q=e[3][e[3].length-1],r=e[3].length>1?e[3][e[3].length-2]:p;y=yawTo(r,q);p=q;}
  else if(e[0]==='turn'){c.push(turnTo(t0,t1,p,y,e[3],'stand',{face:'happy'}));y=e[3];}
  else if(e[0]==='do'){var yy=e[5]!=null?e[5]:y,pp=p,f=e[3];if(typeof f==='string')c.push(hold(t0,t1,pp,yy,f,{face:e[4]||'happy'}));
   else c.push(cust(t0,t1,(function(f,pp,yy){return function(tt,u){var s=f(tt);s.p=pp;s.yaw=yy;return s;};})(f,pp,yy)));y=yy;}
  else if(e[0]==='track'){c.push(cust(t0,t1,(function(pp,pose,face){return function(tt){var d=dogState(tt).p;return {p:pp,yaw:yawTo(pp,d),pose:pose,face:face};};})(p,e[3],e[4])));}
  t=t1;});
 return {c:c,p:p,y:y,t:t};}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,2.7],bia:[-0.65,2.7],teo:[1.95,2.7],duda:[0.65,2.7]};
function ending(n,r,path){var c=r.c;if(r.t<T.ROW)c.push(hold(r.t,T.ROW,r.p,r.y,'cheer',{face:'happy'}));
 var pts=[r.p].concat(path||[]).concat([FIN[n]]);c.push(mv(T.ROW,42.0,pts,'walk',{face:'happy'}));
 c.push(turnTo(42.0,42.3,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));c.push(hold(42.3,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
var L0=[-1.8,2.5],B0=[-0.6,2.6],T0=[0.6,2.6],D0=[1.8,2.5];
var LS=[-2.0,0.5],BS=[-0.5,1.95],TS=[2.0,-1.9],TB=[2.0,-0.6],DH=[-0.35,-0.3],DB=[0,-2.2];
// Léo
(function(){var r=track([-3.2,5.2],PI,[['mv',0.2,2.6,[L0]],['turn',2.6,2.9,0],['do',3.8,4.6,P_cover],['do',4.6,5.8,'stand','focus'],['do',5.8,T.GO,P_cover],
 ['do',T.GO,15.8,'stand','happy'],['mv',15.8,17.6,[LS]],['turn',17.6,17.9,yawTo(LS,CR)],['do',17.9,19.9,P_fan],
 ['track',19.9,28.4,'laugh','tongue'],['turn',28.4,28.8,0],['do',28.8,30.0,'cheer','happy'],['do',30.0,T.UNC,P_cover],['turn',T.UNC,33.4,yawTo(LS,CR)],
 ['do',33.4,35.4,P_bend],['do',35.4,36.6,P_shrug],['turn',36.6,37.0,0.6],['do',37.0,38.4,'look','focus'],['do',38.4,T.YAY,P_point,null,0.7],['do',T.YAY,T.ROW,'laugh','tongue',0.4]]);
 TL.leo=ending('leo',r,[]);})();
// Bia
(function(){var r=track([-1.0,5.6],PI,[['mv',0.2,2.6,[B0]],['turn',2.6,2.9,0],['do',3.8,T.GO,P_cover],['do',T.GO,13.0,'stand','happy'],
 ['mv',13.0,14.2,[BS]],['turn',14.2,14.5,yawTo(BS,PT)],['do',14.5,16.4,P_bend],['do',16.4,17.6,'stand','happy'],['do',17.6,19.9,'look','focus'],
 ['track',19.9,28.4,'laugh','tongue'],['turn',28.4,28.8,0],['do',28.8,30.0,'stand','happy'],['do',30.0,T.UNC,P_cover],['do',T.UNC,34.2,P_shrug],['do',34.2,38.4,'look','focus'],
 ['turn',38.4,38.8,1.0],['do',38.8,T.ROW,'laugh','tongue']]);
 TL.bia=ending('bia',r,[]);})();
// Teo
(function(){var r=track([1.0,5.6],PI,[['mv',0.2,2.6,[T0]],['turn',2.6,2.9,0],['do',3.8,T.GO,P_cover],['do',T.GO,11.0,'stand','happy'],
 ['mv',11.0,12.8,[[2.0,1.6],TS]],['turn',12.8,13.0,0],['do',13.0,15.0,P_shiver],['do',15.0,19.9,'stand','happy'],
 ['track',19.9,28.4,'laugh','tongue'],['turn',28.4,28.8,0],['do',28.8,30.0,'stand','happy'],['do',30.0,T.UNC,P_cover],['mv',33.0,34.4,[TB]],['turn',34.4,34.6,-PI/2],
 ['do',34.6,35.8,P_bend],['do',35.8,37.0,P_shrug],['turn',37.0,37.4,-0.5],['do',37.4,38.4,'look','focus'],['do',38.4,T.ROW,'laugh','tongue',-0.4]]);
 TL.teo=ending('teo',r,[[2.3,1.4]]);})();
// Duda
(function(){var r=track([3.3,5.2],PI,[['mv',0.2,2.6,[D0]],['turn',2.6,2.9,0],['do',2.9,5.5,'cheer','happy'],['mv',5.5,7.4,[[1.9,0.6],[0.2,-0.2],DH]],['turn',7.4,7.6,-PI/2],
 ['do',7.6,8.6,P_bend],['mv',8.6,10.0,[[0.1,-1.2],DB]],['turn',10.0,10.2,0],['do',10.2,11.4,'cheer','happy'],['do',11.4,20.6,'stand','focus'],['do',20.6,22.0,'cheer','happy'],
 ['track',22.0,28.4,'laugh','tongue'],['turn',28.4,28.8,0],['do',28.8,30.0,'stand','happy'],['do',30.0,T.UNC,P_cover],['do',T.UNC,36.8,'stand','focus'],
 ['turn',36.8,37.0,0.4],['do',37.0,38.4,P_point,null,0.4],['do',38.4,T.ROW,'laugh','tongue',0.3]]);
 TL.duda=ending('duda',r,[[0.4,-1.0],[0.75,0.4]]);})();
// ----- Pipoca -----
var DS0=[2.8,1.2],DW=[0.9,0.9],DCR=[-1.1,0.75],PH=[1.1,1.4],DRV=[1.05,2.15],DF=[0,3.25];
var OC=[0,0.1],ORX=3.8,ORZ=3.5;function ov(a){a=a*PI/180;return [OC[0]+ORX*Math.cos(a),OC[1]+ORZ*Math.sin(a)];}
var LOOP=[DCR,[-1.5,1.6]];for(var a=125;a<=450;a+=12)LOOP.push(ov(a));LOOP.push(ov(450));
DG=[hold(0,0.3,[5.4,3.0],yawTo([5.4,3.0],DS0),'stand'),mv(0.3,2.4,[[5.4,3.0],DS0],'drun'),turnTo(2.4,2.7,DS0,yawTo([5.4,3.0],DS0),-PI/2-0.3,'sit'),
 hold(2.7,7.0,DS0,-PI/2-0.3,'sit',{tailF:24}),mv(7.0,8.1,[DS0,DW],'dwalk'),turnTo(8.1,8.4,DW,yawTo(DS0,DW),yawTo(DW,CR),'sit'),hold(8.4,9.4,DW,yawTo(DW,CR),'sit',{tailF:40,tailA:1.3}),turnTo(9.4,9.8,DW,yawTo(DW,CR),0.2,'sit'),
 hold(9.8,13.0,DW,0.2,'sit',{tailF:30}),hold(13.0,13.5,DW,0.2,'bark'),hold(13.5,T.SNIFF,DW,0.2,'sit',{tailF:30}),
 mv(T.SNIFF,20.6,[DW,[0,0.45],DCR],'sniff'),turnTo(20.6,20.8,DCR,yawTo([0,0.45],DCR),PI,'stand'),
 cust(20.8,T.RUN,function(t,u){return {p:DCR,yaw:PI,pose:'stand',hx:0.55*Math.sin(PI*u),tailF:40,tailA:1.2};}),
 mv(T.RUN,T.LOOPE,LOOP,'drun',{tailF:40}),mv(T.LOOPE,T.PH,[ov(450),[0.9,2.4],PH],'dwalk'),
 cust(T.PH,T.DROP,function(t,u){return {p:PH,yaw:PI+u*3*PI,pose:'dwalk'};}),cust(T.DROP,31.3,function(t,u){return {p:PH,yaw:0,pose:'sit'};}),
 hold(31.3,35.6,PH,0,'sit',{tailF:12,tailA:0.3}),hold(35.6,36.1,PH,0,'bark'),hold(36.1,T.REV,PH,0,'sit',{tailF:12,tailA:0.3}),
 mv(T.REV,38.9,[PH,DRV],'dwalk'),hold(38.9,39.2,DRV,0,'stand',{tailF:40,tailA:1.2}),turnTo(39.2,39.5,DRV,0,PI,'stand'),
 cust(39.5,40.0,function(t,u){return {p:DRV,yaw:PI,pose:'stand',hx:0.55*Math.sin(PI*u)};}),
 mv(40.0,41.4,[DRV,[0.6,3.1],DF],'dwalk'),turnTo(41.4,41.7,DF,yawTo([0.6,3.1],DF),0,'stand'),hold(41.7,END+2,DF,0,'party')];
// ----- posição do chicotinho -----
var _hp=new THREE.Vector3();function handR(n){KIDS[n].aR.e.children[1].getWorldPosition(_hp);return _hp.clone();}
function mouthLive(){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.12,0.45));}
var IN=V(CR[0],0.32,CR[1]);
EXTRA=function(t){var m=CHI;m.visible=true;
 if(t<7.9){var h=handR('duda');m.position.copy(h);m.position.y-=0.1;m.rotation.set(-PI/2+0.1*Math.sin(t*5),0,0);return;}
 if(t<T.HIDE+0.3){var h=handR('duda'),u=lin(t,7.9,T.HIDE+0.3);m.position.copy(h.lerp(IN,u));m.rotation.set(-PI/2*(1-u),0,0);return;}
 if(t<21.15){m.position.copy(IN);m.rotation.set(0,0.4,0);return;}
 if(t<T.DROP||(t>=39.75)){var mo=mouthLive();m.position.copy(mo);m.rotation.set(0.9,dog.root.rotation.y+PI,0);return;}
 if(t<31.2){var mo=mouthLive(),u=lin(t,T.DROP,31.2);m.position.set(lerp(mo.x,PH[0]-0.05,u),lerp(mo.y,0.1,u),lerp(mo.z,PH[1]-0.1,u));m.rotation.set(0,PI/2*u,0);return;}
 m.position.set(PH[0]-0.05,0.1,PH[1]-0.1);m.rotation.set(0,PI/2,0);};
BURST=[[T.YAY,[1.1,1.6],1.4],[T.DANCE,[0,2.8],2.2],[T.DANCE+3,[0,2.8],2.2]];
BW=[['Eu escondo o chicotinho!',3.0,4.4,kp('duda',2.2,0),1],['Não vale espiar!',4.6,5.8,kp('leo',2.2,0),1],['Pode procurar!',10.2,11.4,kp('duda',2.2,0),1],
 ['Tá frio!',12.6,13.6,kp('duda',2.2,0),1],['Brrr!',13.8,14.8,kp('teo',2.2,0),1],['Tá morno...',15.0,16.2,kp('duda',2.2,0),1],['Tá quente!',17.8,19.0,kp('duda',2.2,0),1],
 ['Tá pegando fogo!',20.8,22.0,kp('duda',2.2,0),1],['O Pipoca achou!',22.2,23.4,kp('teo',2.2,0),1],['Volta aqui, Pipoca!',24.0,25.4,kp('bia',2.2,0),1],
 ['Agora o Pipoca esconde!',28.8,30.0,kp('leo',2.2,0),1],['Cadê o chicotinho?',32.8,34.0,kp('bia',2.2,0.9),1],['Aqui não!',35.2,36.2,kp('leo',2.2,0),1],
 ['Nem aqui!',35.8,36.8,kp('teo',2.2,0),1],['Olha embaixo dele!',37.0,38.2,kp('duda',2.2,0),1],['Tava embaixo do Pipoca!',38.9,40.4,kp('bia',2.2,0),1],
 ['Esse cachorro é esperto!',50.0,54.0,kp('leo',2.9,0.3),1]];
var EXP=[[CR[0],CR[1]],[BK[0],BK[1]],[PT[0],PT[1]]];
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.12,EXP,z||1.0);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,T.GO,CA(-20,-5,48,44,0,T.GO)],[T.GO,T.RUN,CA(-5,10,44,42,T.GO,T.RUN)],[T.RUN,T.PH,CA(10,0,42,46,T.RUN,T.PH)],[T.PH,T.YAY,CA(0,-10,46,42,T.PH,T.YAY)],
 [T.YAY,T.DANCE,function(t){return mixCam(CA(-10,0,42,40,T.YAY,T.ROW)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.4,'bark'],[3.0,'ta'],[8.4,'hide'],[13.0,'bark'],[12.6,'cold'],[15.0,'warm'],[17.8,'hot'],[20.8,'fire'],[21.0,'gulp'],[22.2,'bark'],[22.6,'laugh'],[25.0,'laugh'],
 [T.DROP,'hide'],[35.6,'bark'],[35.2,'boop'],[35.8,'boop'],[T.REV,'reveal'],[T.YAY,'confetti'],[39.2,'laugh'],[39.6,'laugh'],[T.DANCE,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
