// ----- tabuleiro de giz 3x3 -----
var CS=1.1,GC=[0,0.8];
function cell(i,j){return [GC[0]+(i-1)*CS,GC[1]-(j-1)*CS];}
(function(){var ch=0xffffff;
 [-0.55,0.55].forEach(function(x){var l=box(0.1,0.03,3.3,ch);l.position.set(x,0.08,GC[1]);l.castShadow=false;scene.add(l);});
 [-0.55,0.55].forEach(function(dz){var l=box(3.3,0.03,0.1,ch);l.position.set(0,0.08,GC[1]+dz);l.castShadow=false;scene.add(l);});
 for(var i=0;i<7;i++){var d=box(0.32,0.03,0.08,0xfff3a8);d.position.set(-3.0+i*1.0,0.08,-1.55);d.castShadow=false;scene.add(d);}
 // cestinhos atrás da turma
 [[-1.35,-3.2,0xe0484f],[1.35,-3.2,0xffd23f]].forEach(function(b){var g=new THREE.Group();g.position.set(b[0],0,b[1]);scene.add(g);
  var c=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.34,0.5,14,1,true),mat(0xc8935a));c.position.y=0.25;c.material.side=THREE.DoubleSide;g.add(c);
  var r=new THREE.Mesh(new THREE.TorusGeometry(0.42,0.05,6,18),mat(0xa8743f));r.rotation.x=PI/2;r.position.y=0.5;g.add(r);
  var f=box(0.5,0.1,0.5,b[2]);f.position.y=0.45;g.add(f);});})();
// ----- peças -----
function makeX(){var g=new THREE.Group();[PI/4,-PI/4].forEach(function(a){var b=box(0.82,0.12,0.22,0xe0484f);b.rotation.y=a;g.add(b);});scene.add(g);return g;}
function makeO(){var g=new THREE.Group();var o=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.1,10,22),mat(0xffd23f));o.rotation.x=PI/2;o.castShadow=true;g.add(o);scene.add(g);return g;}
var T={M1:6.0,M2:9.4,M3:12.8,LAND3:13.6,GRAB:16.05,DROP:17.8,M4:22.0,M5:25.4,M6:28.8,M7:32.0,M8:34.6,RUN:37.3,M9:38.6,LAND9:39.35,YAY:41.0,GO:43.0,DANCE:44.3,WAVE:55.5,END:60};
var END=T.END,FD=0.75;
var MISS=[-0.35,3.35];
var PC=[
 {k:'X',n:'leo',tg:5.0,tt:T.M1,to:cell(1,1)},
 {k:'O',n:'duda',tg:8.4,tt:T.M2,to:cell(2,0)},
 {k:'X',n:'bia',tg:11.8,tt:T.M3,to:MISS,fd:0.8,dog:true},
 {k:'O',n:'teo',tg:21.0,tt:T.M4,to:cell(2,2)},
 {k:'X',n:'leo',tg:24.4,tt:T.M5,to:cell(2,1)},
 {k:'O',n:'duda',tg:27.8,tt:T.M6,to:cell(0,1)},
 {k:'X',n:'bia',tg:31.0,tt:T.M7,to:cell(1,0)},
 {k:'O',n:'teo',tg:33.6,tt:T.M8,to:cell(1,2)},
 {k:'X',n:'leo',tg:36.4,tt:T.M9,head:true}];
PC.forEach(function(p){p.m=p.k==='X'?makeX():makeO();p.m.visible=false;p.fd=p.fd||FD;});
// ----- arremesso -----
function thr(tg,tt,p,yaw){return cust(tg,tt+0.7,function(t){var A,pitch=0,face='focus';
 if(t<tt-0.55){A={aLx:-1.25,aRx:-1.25,aLz:0.32,aRz:-0.32,eL:-0.45,eR:-0.45};}
 else if(t<tt){var u=ez(lin(t,tt-0.55,tt));A={aLx:lerp(-1.25,-2.9,u),aRx:lerp(-1.25,-2.9,u),aLz:lerp(0.32,0.12,u),aRz:lerp(-0.32,-0.12,u),eL:-0.45,eR:-0.45};pitch=-0.12*u;}
 else{var w=ez(lin(t,tt,tt+0.22)),v=ez(lin(t,tt+0.25,tt+0.7));A={aLx:lerp(lerp(-2.9,-1.2,w),-0.1,v),aRx:lerp(lerp(-2.9,-1.2,w),-0.1,v),aLz:0.1,aRz:-0.1,eL:-0.2,eR:-0.2};pitch=lerp(lerp(-0.12,0.2,w),0,v);face='happy';}
 return {p:p,yaw:yaw,pose:'none',pitch:pitch,A:A,face:face};});}
// ----- crianças -----
var KP={leo:[-2.0,-2.4],bia:[-0.7,-2.4],teo:[0.7,-2.4],duda:[2.0,-2.4]};
var K0={leo:[-3.4,-5.6],bia:[-1.1,-5.8],teo:[1.1,-5.8],duda:[3.4,-5.6]};
var STY={leo:0,bia:3,teo:2,duda:1};
var RE={
 leo:[[6.8,8.2,'cheer','happy'],[13.6,15.6,'look','wow'],[18.0,21.0,'laugh','happy'],[26.2,27.6,'cheer','happy'],[39.4,41.0,'look','wow'],[41.0,T.GO,'laugh','tongue']],
 bia:[[6.8,8.0,'clap','happy'],[13.5,15.4,'look','wow'],[16.0,18.0,'clap','happy'],[26.2,27.4,'clap','happy'],[32.8,34.0,'cheer','happy'],[39.4,41.0,'look','wow'],[41.0,T.GO,'laugh','tongue']],
 teo:[[2.9,4.4,'stand','happy'],[10.2,11.4,'clap','happy'],[13.6,15.6,'look','wow'],[18.0,19.5,'look','focus'],[22.8,24.2,'cheer','happy'],[29.6,30.8,'clap','happy'],[35.4,36.6,'cheer','happy'],[39.4,41,'look','wow'],[41,T.GO,'laugh','tongue']],
 duda:[[10.2,11.6,'cheer','happy'],[13.6,15.6,'look','wow'],[22.8,24.0,'clap','happy'],[29.6,30.9,'cheer','happy'],[35.4,36.4,'clap','happy'],[39.4,41.0,'cheer','happy'],[41,T.GO,'laugh','tongue']]};
function build(n){var p=KP[n],c=[hold(0,0.2,K0[n],yawTo(K0[n],p),'stand'),mv(0.2,2.6,[K0[n],p],'walk',{face:'happy'}),turnTo(2.6,2.9,p,yawTo(K0[n],p),0,'stand',{face:'happy'})];
 var ev=[];RE[n].forEach(function(r){ev.push({t0:r[0],t1:r[1],c:hold(r[0],r[1],p,0,r[2],{face:r[3]})});});
 PC.forEach(function(q){if(q.n===n)ev.push({t0:q.tg,t1:q.tt+0.7,c:thr(q.tg,q.tt,p,0)});});
 ev.sort(function(a,b){return a.t0-b.t0;});var t=2.9;
 ev.forEach(function(e){if(e.t0>t+0.01)c.push(hold(t,e.t0,p,0,'stand',{face:'happy'}));c.push(e.c);t=e.t1;});
 if(t<T.GO)c.push(hold(t,T.GO,p,0,'stand',{face:'happy'}));
 c.push(hold(T.GO,T.DANCE,p,0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:p,yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:p,yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 return c;}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=build(n);});
// ----- Pipoca -----
var DS=[2.6,0.5],DG1=[0.45,3.3],DG2=[-1.1,3.0],DL=[-1.1,-0.25],DF=[0,-1.35];
DG=[hold(0,0.3,[5.2,-1.6],yawTo([5.2,-1.6],DS),'stand'),mv(0.3,2.5,[[5.2,-1.6],DS],'drun'),turnTo(2.5,2.8,DS,yawTo([5.2,-1.6],DS),-PI/2,'sit'),
 hold(2.8,6.9,DS,-PI/2,'sit',{tailF:24}),hold(6.9,7.5,DS,-PI/2,'bark'),hold(7.5,13.6,DS,-PI/2,'sit',{tailF:24}),hold(13.6,14.0,DS,-PI/2,'bark'),
 mv(14.0,15.6,[DS,[2.4,2.9],DG1],'drun'),turnTo(15.6,15.8,DG1,yawTo([2.4,2.9],DG1),-PI/2,'stand'),
 cust(15.8,16.3,function(t,u){return {p:DG1,yaw:-PI/2,pose:'stand',hx:0.55*Math.sin(PI*u)};}),
 mv(16.3,17.4,[DG1,[-0.5,3.35],DG2],'dwalk',{tailF:30}),turnTo(17.4,17.7,DG2,yawTo([-0.5,3.35],DG2),PI,'stand'),
 cust(17.7,18.2,function(t,u){return {p:DG2,yaw:PI,pose:'stand',hx:0.5*Math.sin(PI*u)};}),hold(18.2,18.5,DG2,PI,'stand',{tailF:34,tailA:1.1}),
 mv(18.5,20.2,[DG2,[1.4,3.25],[2.7,1.9],DS],'drun'),turnTo(20.2,20.5,DS,yawTo([2.7,1.9],DS),-PI/2,'sit'),hold(20.5,21.0,DS,-PI/2,'bark'),
 hold(21.0,22.8,DS,-PI/2,'sit',{tailF:24}),hold(22.8,23.3,DS,-PI/2,'bark'),hold(23.3,T.RUN,DS,-PI/2,'sit',{tailF:24}),
 mv(T.RUN,38.9,[DS,[2.2,-1.3],[-0.2,-1.4],[-1.1,-0.95],DL],'drun'),hold(38.9,T.GO,DL,0,'sit',{tailF:30,tailA:1.0}),
 mv(T.GO,44.0,[DL,[-0.6,-1.1],DF],'dwalk'),turnTo(44.0,44.3,DF,yawTo([-0.6,-1.1],DF),0,'stand'),hold(44.3,END+2,DF,0,'party')];
// ----- posições das peças -----
var _hp=new THREE.Vector3();function hand(n,s){var a=s>0?KIDS[n].aR:KIDS[n].aL;a.e.children[1].getWorldPosition(_hp);return _hp.clone();}
function hands(n){return hand(n,1).add(hand(n,-1)).multiplyScalar(0.5);}
var HC={},MC={};
function handsAt(n,tq,tnow){var key=n+tq.toFixed(3);if(HC[key])return HC[key].clone();applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);var h=hands(n);HC[key]=h.clone();applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);return h;}
function mouthLive(){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.12,0.45));}
function mouthAt(tq,tnow){var key=tq.toFixed(3);if(MC[key])return MC[key].clone();applyDog(tq);dog.root.updateMatrixWorld(true);var m=mouthLive();MC[key]=m.clone();applyDog(tnow);dog.root.updateMatrixWorld(true);return m;}
var Y0=0.13;
EXTRA=function(t){PC.forEach(function(q){var m=q.m;if(t<q.tg){m.visible=false;return;}m.visible=true;m.scale.setScalar(Math.max(0.001,back(lin(t,q.tg,q.tg+0.3))));
 if(t<q.tt){var h=hands(q.n);m.position.copy(h);m.position.y+=0.05;m.rotation.set(0,0,0);return;}
 var p0=handsAt(q.n,q.tt,t),u=lin(t,q.tt,q.tt+q.fd),tg;
 if(q.head){dog.head.updateMatrixWorld(true);tg=dog.head.localToWorld(V(0,0.3,0.02));}else tg=V(q.to[0],Y0,q.to[1]);
 if(u<1){m.position.set(lerp(p0.x,tg.x,u),lerp(p0.y,tg.y,u)+1.7*4*u*(1-u),lerp(p0.z,tg.z,u));m.rotation.set(Math.sin(PI*u)*1.1,u*PI*2,0);return;}
 if(q.head){m.position.copy(tg);m.rotation.set(dog.root.rotation.x-0.25,dog.root.rotation.y,0.3);return;}
 if(q.dog){var c=cell(0,0);
  if(t<T.GRAB){m.position.set(q.to[0],Y0,q.to[1]);m.rotation.set(0,0,0);return;}
  if(t<T.DROP){var mo=mouthLive();m.position.copy(mo);m.rotation.set(0.2,dog.root.rotation.y,0);return;}
  var mo2=mouthAt(T.DROP,t),w=lin(t,T.DROP,T.DROP+0.3);m.position.set(lerp(mo2.x,c[0],w),lerp(mo2.y,Y0,w*w),lerp(mo2.z,c[1],w));m.rotation.set(0.2*(1-w),lerp(PI,0,0),0);return;}
 m.position.copy(tg);m.rotation.set(0,0,0);});};
BURST=[[T.YAY,[-1.1,-0.3],1.6],[T.DANCE,[0,-2.0],2.2],[T.DANCE+3,[0,-2.0],2.2]];
BW=[['Jogo da velha gigante!',3.0,4.4,kp('bia',2.2,0),1],['Tem que acertar a casinha!',4.5,5.9,kp('teo',2.2,0),1],['No meio!',6.9,8.2,kp('leo',2.2,0),1],
 ['Cantinho!',10.3,11.5,kp('duda',2.2,0),1],['Ih, passou!',13.8,15.0,kp('bia',2.2,0),1],['Valeu ou não valeu?',18.2,19.5,kp('teo',2.2,0),1],
 ['Valeu! Juiz Pipoca!',19.6,21.0,kp('leo',2.2,0),1],['Bloqueei!',22.9,24.0,kp('teo',2.2,0),1],['Fechei também!',26.3,27.5,kp('leo',2.2,0),1],
 ['Essa eu vi!',29.7,30.9,kp('duda',2.2,0),1],['Agora vai!',31.0,32.0,kp('bia',2.2,0),1],['Nada disso!',35.5,36.6,kp('teo',2.2,0),1],
 ['Última casinha!',36.7,37.9,kp('leo',2.2,0),1],['Deu velha!',39.5,40.8,kp('duda',2.2,0),1],['O Pipoca é a velha!',41.0,42.6,kp('bia',2.2,0),1],
 ['Próxima eu acerto!',50.0,54.0,kp('bia',2.9,0.3),1]];
var EXP=[[-1.65,-0.85],[1.65,-0.85],[-1.65,2.45],[1.65,2.45]];
function CA(a0,a1,e0,e1,t0,t1,z){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.12,EXP,z||1.25);};}
var FL=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,5,CA(-25,-8,50,44,0,5)],[5,12,CA(-8,8,44,42,5,12)],[12,21,CA(8,-12,42,46,12,21)],[21,36,CA(-12,10,46,42,21,36)],[36,T.YAY,CA(10,0,42,40,36,T.YAY)],
 [T.YAY,T.DANCE,function(t){return mixCam(CA(0,0,40,40,0,1)(t),FL(),ez(lin(t,T.YAY+0.5,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.5,'bark'],[3.0,'ta'],[6.9,'bark'],[13.6,'bark'],[13.8,'oops'],[T.GRAB,'gulp'],[T.DROP+0.3,'plop'],[20.5,'bark'],[22.8,'bark'],[18.0,'laugh'],
 [T.RUN,'run'],[39.5,'ta'],[41.0,'laugh'],[41.4,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
PC.forEach(function(q){EV.push([q.tt-0.05,'throw']);if(!q.dog&&!q.head)EV.push([q.tt+q.fd,'plop']);});
EV.push([T.LAND3,'thud']);EV.push([T.LAND9,'bonk']);[T.M4,T.M5,T.M6,T.M8].forEach(function(m){EV.push([m+FD+0.1,'block']);});
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
