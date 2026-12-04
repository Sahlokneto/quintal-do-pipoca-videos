// ===== Boca de Forno =====
makeBubs([['Boca de forno!',58],['Forno!',80],['Tirando um bolo!',48],['Bolo!',80],['Fará tudo que seu mestre mandar?',30],['Faremos todos!',52],
 ['Quem trouxer uma bola vermelha!',30],['Cheguei primeiro!',46],['Quem trouxer uma flor amarela!',30],['Achei a flor!',58],['Quem trouxer... um osso!',36],['Um osso?!',70],
 ['O Pipoca venceu!',46],['Mestre Pipoca!',54],['Viva o mestre!',54],['O que você mandaria buscar?',34]]);
radio.visible=false;
var T={ARR:3.0,R1:11.0,RUN1:12.2,GOT1:13.6,GIVE1:15.8,R2:18.0,RUN2:19.2,GOT2:20.5,GIVE2:22.4,R3:25.0,HUH:26.4,DOG:27.0,DIG:27.9,BONE:29.0,BACK:30.0,WIN:31.0,CROWN:32.2,MP:33.4,YAY:35.6,ROW:37.6,DANCE:40.0,WAVE:55.5,END:60};
var END=T.END;
var M=[0,-2.0],P0={leo:[-1.5,-0.9],teo:[-0.75,-0.5],duda:[1.5,-0.9]},PD=[0.75,-0.5];
var BALL=[-1.1,1.9],FLO=[1.1,1.9],BONE=[1.9,-2.95],BD1=[-0.5,-2.35],FD1=[0.5,-2.35],GPD=[0.45,-1.25];
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
var _a=new THREE.Vector3(),_b=new THREE.Vector3();
function handsMid(n){var k=KIDS[n];k.aL.e.children[1].getWorldPosition(_a);k.aR.e.children[1].getWorldPosition(_b);return _a.clone().add(_b).multiplyScalar(0.5);}
function handR(n){KIDS[n].aR.e.children[1].getWorldPosition(_b);return _b.clone();}
function mouthNow(){return dog.head.localToWorld(V(0,-0.12,0.46));}
// ----- objetos -----
var BALLM=new THREE.Mesh(new THREE.SphereGeometry(0.2,20,14),mat(0xe0484f));BALLM.castShadow=true;scene.add(BALLM);
(function(){var s=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.025,6,24),mat(0xffffff));BALLM.add(s);})();
var FLOW=new THREE.Group();scene.add(FLOW);(function(){var st=box(0.05,0.45,0.05,0x2f9e5b);st.position.y=0.22;FLOW.add(st);
 for(var i=0;i<5;i++){var a=i/5*2*PI,p=box(0.13,0.06,0.13,0xffd23f);p.position.set(Math.cos(a)*0.1,0.47,Math.sin(a)*0.1);FLOW.add(p);}var c=box(0.1,0.08,0.1,0xff8a00);c.position.y=0.48;FLOW.add(c);
 var lf=box(0.15,0.03,0.07,0x2f9e5b);lf.position.set(0.07,0.2,0);lf.rotation.z=0.5;FLOW.add(lf);})();
var BONEM=new THREE.Group();scene.add(BONEM);(function(){var b=box(0.36,0.08,0.08,0xfaf3e0);BONEM.add(b);[-1,1].forEach(function(s){[-1,1].forEach(function(r){var k=new THREE.Mesh(new THREE.SphereGeometry(0.06,10,8),mat(0xfaf3e0));k.position.set(s*0.18,0,r*0.05);BONEM.add(k);});});})();
var MOUND=new THREE.Mesh(new THREE.SphereGeometry(0.4,16,10,0,2*PI,0,PI/2),mat(0x9a6a3a));MOUND.scale.y=0.45;MOUND.position.set(BONE[0],0.05,BONE[1]);scene.add(MOUND);
var CROWN=new THREE.Group();(function(){var r=new THREE.Mesh(new THREE.CylinderGeometry(0.32,0.32,0.14,16,1,true),mat(0xffc83d,{side:THREE.DoubleSide}));CROWN.add(r);
 for(var i=0;i<6;i++){var a=i/6*2*PI,s=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.18,4),mat(0xffc83d));s.position.set(Math.cos(a)*0.3,0.15,Math.sin(a)*0.3);CROWN.add(s);}
 var g=box(0.08,0.08,0.04,0xe0484f);g.position.set(0,0.0,0.32);CROWN.add(g);})();scene.add(CROWN);
// ----- crianças -----
var FIN={leo:[-1.95,1.6],teo:[-0.65,1.6],bia:[0.65,1.6],duda:[1.95,1.6]},DF=[0,2.6],STY={leo:0,bia:3,teo:2,duda:1};
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
function rowEnd(n,t0,pts){return [mv(t0,t0+1.4,pts,'walk',{face:'happy'}),turnTo(t0+1.4,t0+1.65,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}),hold(t0+1.65,T.DANCE,FIN[n],0,'cheer',{face:'happy'})].concat(tail(n));}
var ANSW=[[4.4,5.4],[6.8,7.8],[9.6,10.8]],LAUGHW=[[14.0,15.2],[26.6,27.6]],CHEERW=[[33.4,35.6]];
function wait(n,p){return function(t){var s={p:p,yaw:yawTo(p,M),pose:'stand',face:'happy'};
 if(inW(t,ANSW)){s.pose='cheer';}
 if(t>T.R1&&t<T.RUN1||t>T.R2&&t<T.RUN2){s.face='focus';s.pitch=0.15;s.A={aLx:-0.6,aRx:0.4,eL:-1.2,eR:-0.3};s.pose='none';}
 if(t>T.HUH&&t<T.DOG+0.4){s.pose='none';s.face='wow';s.A={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};}
 if(t>T.DOG+0.4&&t<T.WIN){s.yaw=lerpAng(s.yaw,yawTo(p,dogState(t).p),0.7);}
 if(inW(t,CHEERW)||t>=T.YAY){s.pose='cheer';s.yaw=lerpAng(yawTo(p,M),yawTo(p,GPD),0.6);}
 return s;};}
var ST={leo:[-4.2,1.5],teo:[-2.4,3.8],duda:[4.2,1.2],bia:[0.4,-4.4]};
// Léo
var LB=[-1.1,1.45];
TL.leo=[hold(0,0.2,ST.leo,0,'stand'),mv(0.2,2.6,[ST.leo,P0.leo],'run',{face:'happy'}),cust(2.6,T.RUN1,wait('leo',P0.leo)),
 mv(T.RUN1,T.GOT1-0.2,[P0.leo,[-1.6,0.4],LB],'run',{face:'focus'}),
 cust(T.GOT1-0.2,T.GOT1+0.3,function(t,u){return {p:LB,yaw:yawTo(P0.leo,LB),pose:'none',pitch:0.5*Math.sin(PI*u),face:'happy',A:{aLx:-1.0,aRx:-1.0,aLz:0.3,aRz:-0.3,eL:-0.3,eR:-0.3}};}),
 mv(T.GOT1+0.3,T.GIVE1,[LB,[-1.75,0.3],[-1.4,-1.6],[-0.6,-1.6]],'run',{face:'happy',A:{aLx:-1.25,aRx:-1.25,aLz:0.32,aRz:-0.32,eL:-0.45,eR:-0.45}}),
 cust(T.GIVE1,16.6,function(t,u){return {p:[-0.6,-1.6],yaw:yawTo([-0.6,-1.6],BD1),pose:'none',pitch:0.45*Math.sin(PI*u),face:'happy',A:{aLx:-1.25,aRx:-1.25,aLz:0.32,aRz:-0.32,eL:-0.45,eR:-0.45}};}),
 cust(16.6,17.2,function(t){return {p:[-0.6,-1.6],yaw:yawTo([-0.6,-1.6],[0,0.5]),pose:'cheer',face:'happy'};}),
 mv(17.2,18.0,[[-0.6,-1.6],P0.leo],'walk',{face:'happy'}),cust(18.0,T.ROW,wait('leo',P0.leo))].concat(rowEnd('leo',T.ROW,[P0.leo,[-1.8,0.4],FIN.leo]));
// Teo
var TB=[-0.35,1.2],TF=[0.4,1.3];
TL.teo=[hold(0,0.2,ST.teo,0,'stand'),mv(0.2,2.6,[ST.teo,[-1.2,1.0],P0.teo],'run',{face:'happy'}),cust(2.6,T.RUN1,wait('teo',P0.teo)),
 mv(T.RUN1,13.9,[P0.teo,[-0.4,0.6],TB],'run',{face:'focus'}),
 cust(13.9,14.7,function(t){return {p:TB,yaw:yawTo(TB,LB),pose:'laugh',face:'tongue'};}),
 mv(14.7,16.0,[TB,P0.teo],'walk',{face:'happy'}),cust(16.0,T.RUN2+0.2,wait('teo',P0.teo)),
 mv(T.RUN2+0.2,21.0,[P0.teo,[0.0,0.5],TF],'run',{face:'focus'}),
 cust(21.0,21.6,function(t){return {p:TF,yaw:yawTo(TF,FLO),pose:'none',face:'wow',A:{aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6}};}),
 mv(21.6,23.0,[TF,[0.0,0.5],P0.teo],'walk',{face:'happy'}),cust(23.0,T.ROW+0.3,wait('teo',P0.teo))].concat(rowEnd('teo',T.ROW+0.3,[P0.teo,[-0.6,0.6],FIN.teo]));
// Duda
var DB=[0.35,1.25],DFL=[1.1,1.45];
TL.duda=[hold(0,0.2,ST.duda,0,'stand'),mv(0.2,2.6,[ST.duda,P0.duda],'run',{face:'happy'}),cust(2.6,T.RUN1,wait('duda',P0.duda)),
 mv(T.RUN1,14.0,[P0.duda,[1.3,0.6],DB],'run',{face:'focus'}),
 cust(14.0,14.8,function(t){return {p:DB,yaw:yawTo(DB,LB),pose:'laugh',face:'tongue'};}),
 mv(14.8,16.4,[DB,[0.95,0.6],P0.duda],'walk',{face:'happy'}),cust(16.4,T.RUN2,wait('duda',P0.duda)),
 mv(T.RUN2,T.GOT2-0.2,[P0.duda,[1.7,0.3],DFL],'run',{face:'focus'}),
 cust(T.GOT2-0.2,T.GOT2+0.3,function(t,u){return {p:DFL,yaw:yawTo(P0.duda,DFL),pose:'none',pitch:0.5*Math.sin(PI*u),face:'happy',A:{aRx:-1.0,eR:-0.3}};}),
 mv(T.GOT2+0.3,T.GIVE2,[DFL,[1.75,0.3],[1.4,-1.6],[0.6,-1.6]],'run',{face:'happy',A:{aRx:-2.5,eR:-0.2,aRz:0.1}}),
 cust(T.GIVE2,23.2,function(t,u){return {p:[0.6,-1.6],yaw:yawTo([0.6,-1.6],FD1),pose:'none',pitch:0.45*Math.sin(PI*u),face:'happy',A:{aRx:lerp(-2.5,-1.2,u),eR:-0.3}};}),
 cust(23.2,23.8,function(t){return {p:[0.6,-1.6],yaw:yawTo([0.6,-1.6],[0,0.5]),pose:'cheer',face:'happy'};}),
 mv(23.8,24.6,[[0.6,-1.6],P0.duda],'walk',{face:'happy'}),cust(24.6,T.ROW,wait('duda',P0.duda))].concat(rowEnd('duda',T.ROW,[P0.duda,[1.9,0.4],FIN.duda]));
// Bia, a mestre
var CMDW=[[11.0,12.4,BALL],[18.0,19.3,FLO],[25.0,26.3,BONE]];
TL.bia=[hold(0,0.2,ST.bia,0,'stand'),mv(0.2,2.6,[ST.bia,[-0.6,-3.0],M],'walk',{face:'happy'}),turnTo(2.6,3.0,M,yawTo([-0.6,-3.0],M),0,'stand',{face:'happy'}),
 cust(3.0,T.ROW+0.4,function(t){var s={p:M,yaw:0,pose:'stand',face:'happy'};
  if(t>3.2&&t<4.4||t>5.6&&t<6.8||t>8.0&&t<9.6){s.pose='none';s.A={aLx:-0.3,aRx:-2.6,aRz:0.3+0.25*Math.sin(t*8),eR:-0.3};s.y=0.05*Math.abs(Math.sin(t*8));}
  CMDW.forEach(function(w){if(t>=w[0]&&t<w[1]){s.pose='none';s.yaw=lerpAng(0,yawTo(M,w[2]),0.5);s.A={aLx:-0.3,aRx:-1.55,eR:-0.05};s.face='focus';}});
  if(t>T.RUN1&&t<T.GIVE1||t>T.RUN2&&t<T.GIVE2){s.pose='clap';}
  if(t>T.GIVE1&&t<17.4||t>T.GIVE2&&t<24.0){s.pose='cheer';}
  if(t>T.DOG&&t<T.BACK){s.yaw=lerpAng(0,yawTo(M,dogState(t).p),0.8);s.pose='clap';}
  if(t>=T.WIN&&t<T.CROWN){s.pose='cheer';s.yaw=yawTo(M,GPD);}
  if(t>=T.CROWN&&t<33.4){var u=lin(t,T.CROWN,33.2);s.pose='none';s.yaw=yawTo(M,GPD);s.pitch=0.55*Math.sin(PI*u);s.A={aLx:-1.5,aRx:-1.5,aLz:0.3,aRz:-0.3,eL:-0.3,eR:-0.3};}
  if(t>=33.4){s.pose='clap';s.yaw=yawTo(M,GPD);}
  return s;})].concat(rowEnd('bia',T.ROW+0.4,[M,[0.95,-0.4],FIN.bia]));
// ----- Pipoca -----
var BP=[1.55,-2.4],YB=yawTo(BP,BONE);
DG=[hold(0,0.3,[3.6,3.4],0,'stand'),mv(0.3,2.8,[[3.6,3.4],[1.6,0.6],PD],'drun'),turnTo(2.8,3.1,PD,yawTo([1.6,0.6],PD),yawTo(PD,M),'sit'),
 cust(3.1,T.DOG,function(t){var y0=yawTo(PD,M),s={p:PD,yaw:y0,pose:'sit',tailF:24};
  if(inW(t,ANSW))s.pose='bark';
  if(t>T.RUN1&&t<16.0){s.pose='drun';s.yaw=y0+(t-T.RUN1)*7;s.tailF=40;}
  if(t>=16.0&&t<17.4){var w=1-S(t,16.8,17.4);s.pose='stand';s.yaw=y0+(16.0-T.RUN1)*7+0.5*Math.sin(t*3)*w;s.roll=0.25*Math.sin(t*6)*w;s.hz=0.3*Math.sin(t*4)*w;}
  if(t>=17.4&&t<17.8)s.yaw=lerpAng(y0+(16.0-T.RUN1)*7,y0,lin(t,17.4,17.8));
  if(t>=19.4&&t<T.HUH+0.4){var k=S(t,19.4,19.9)*(1-S(t,T.HUH,T.HUH+0.4));s.pose='none';s.legs=[-1.4*k,-1.4*k,1.4*k-0.9*(1-k),1.4*k-0.9*(1-k)];s.y=-0.18*k+0.05*(1-k);s.pitch=-0.25*(1-k);s.hx=0.3*k;s.tailA=0.1;}
  if(t>=T.HUH+0.4){s.pose='stand';s.hz=0.25*Math.sin(t*6);}
  return s;}),
 mv(T.DOG,T.DIG,[PD,[1.0,-1.55],BP],'drun',{tailF:40}),
 cust(T.DIG,T.BONE,function(t){return {p:BP,yaw:YB,pose:'none',pitch:0.35,hx:0.35,legs:[0.6*Math.sin(t*28),-0.6*Math.sin(t*28),0,0],tailF:44,tailA:1.2};}),
 mv(T.BONE,T.BACK,[BP,[1.0,-1.5],GPD],'drun',{tailF:40}),
 turnTo(T.BACK,30.3,GPD,yawTo([1.0,-1.5],GPD),yawTo(GPD,M),'sit'),
 cust(30.3,T.ROW,function(t){var s={p:GPD,yaw:yawTo(GPD,M),pose:'sit',tailF:34};if(t>T.CROWN+1.0){s.yaw=lerpAng(yawTo(GPD,M),0,S(t,33.2,33.8));}
  if(t>=33.8){s.pose='hind';s.lift=1;s.wig=1;s.tailF=40;}return s;}),
 mv(T.ROW,T.ROW+0.8,[GPD,[0.2,0.5],DF],'drun'),turnTo(T.ROW+0.8,T.ROW+1.0,DF,PI,0,'stand'),
 cust(T.ROW+1.0,END+2,function(t){return {p:DF,yaw:0,pose:t<T.DANCE?'sit':'party',tailF:34,tailA:1.1};})];
// ----- terra voando -----
var DIRT=[];for(var i=0;i<30;i++){var m=box(0.08,0.08,0.08,0x8a5a2b);m.castShadow=false;m.visible=false;scene.add(m);DIRT.push(m);}
function dirt(t){DIRT.forEach(function(m,i){var ph=((t-T.DIG)*1.6+i/30)%1;if(t<T.DIG||t>T.BONE+0.2){m.visible=false;return;}var a=YB+PI+(i%7-3)*0.25,v=1.4+(i%4)*0.3;
 m.visible=true;var tt=ph*0.7;m.position.set(BP[0]+Math.sin(a)*v*tt,0.2+3.2*tt-4.9*tt*tt,BP[1]+Math.cos(a)*v*tt);if(m.position.y<0.05)m.position.y=0.05;});}
// ----- objetos por quadro -----
var SNAP={};
function snapAt(key,tt,fn){if(SNAP[key])return SNAP[key];var t0=window._t;
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,tt),tt);});applyDog(tt);scene.updateMatrixWorld(true);SNAP[key]=fn().clone();
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,t0),t0);});applyDog(t0);scene.updateMatrixWorld(true);return SNAP[key];}
function arc3(a,b,u,h){var p=a.clone().lerp(b,u);p.y+=h*4*u*(1-u);return p;}
EXTRA=function(t){
 // bola
 if(t<T.GOT1){BALLM.position.set(BALL[0],0.22,BALL[1]);}
 else if(t<T.GIVE1+0.4){var hm=handsMid('leo');hm.y-=0.05;BALLM.position.copy(t<T.GOT1+0.2?V(BALL[0],0.22,BALL[1]).lerp(hm,S(t,T.GOT1,T.GOT1+0.2)):hm);}
 else{var g0=snapAt('ball',T.GIVE1+0.4,function(){var h=handsMid('leo');h.y-=0.05;return h;});BALLM.position.copy(t<T.GIVE1+0.8?arc3(g0,V(BD1[0],0.22,BD1[1]),S(t,T.GIVE1+0.4,T.GIVE1+0.8),0.2):V(BD1[0],0.22,BD1[1]));}
 BALLM.rotation.set(t*2,0,0);
 // flor
 if(t<T.GOT2){FLOW.position.set(FLO[0],0.05,FLO[1]);FLOW.rotation.set(0,0,0.1*Math.sin(t*2));}
 else if(t<T.GIVE2+0.5){var hr=handR('duda');FLOW.position.copy(t<T.GOT2+0.2?V(FLO[0],0.05,FLO[1]).lerp(hr,S(t,T.GOT2,T.GOT2+0.2)):hr.add(V(0,-0.25,0)));FLOW.rotation.set(0,0,0);}
 else{var f0=snapAt('flo',T.GIVE2+0.5,function(){return handR('duda').add(V(0,-0.25,0));});FLOW.position.copy(t<T.GIVE2+0.8?f0.clone().lerp(V(FD1[0],0.05,FD1[1]),S(t,T.GIVE2+0.5,T.GIVE2+0.8)):V(FD1[0],0.05,FD1[1]));FLOW.rotation.set(0,0,0.15);}
 // osso
 if(t<T.BONE-0.3){BONEM.position.set(BONE[0],0.12,BONE[1]);BONEM.visible=t>T.DIG+0.5;BONEM.rotation.set(0,0.6,0.3);}
 else if(t<30.4){BONEM.visible=true;BONEM.position.copy(t<T.BONE?V(BONE[0],0.12,BONE[1]).lerp(mouthNow(),S(t,T.BONE-0.3,T.BONE)):mouthNow());BONEM.rotation.set(0,dog.root.rotation.y+PI/2,0);}
 else{var b0=snapAt('bone',30.4,function(){return mouthNow();}),bg=V(GPD[0]-0.05,0.07,GPD[1]-0.62);BONEM.position.copy(t<30.7?b0.clone().lerp(bg,S(t,30.4,30.7)):bg);BONEM.rotation.set(0,PI/2+0.3,0);}
 MOUND.scale.y=0.45*(1-0.5*S(t,T.DIG,T.BONE));
 // coroa
 var hb=KIDS.bia.head.localToWorld(V(0,1.12,0)),hd=dog.head.localToWorld(V(0,0.27,0));
 if(t<T.CROWN+0.2){CROWN.position.copy(hb);CROWN.quaternion.copy(KIDS.bia.head.getWorldQuaternion(new THREE.Quaternion()));CROWN.scale.setScalar(0.6);}
 else if(t<33.0){var u=S(t,T.CROWN+0.2,33.0);CROWN.position.copy(arc3(hb,hd,u,0.5));CROWN.scale.setScalar(lerp(0.6,0.75,u));CROWN.rotation.set(0,u*2*PI,0);}
 else{CROWN.position.copy(hd);CROWN.quaternion.copy(dog.head.getWorldQuaternion(new THREE.Quaternion()));CROWN.scale.setScalar(0.75);}
 dirt(t);};
BURST=[[T.YAY,[0.3,-1.0],1.8],[T.DANCE,[0,1.8],2.2],[T.DANCE+3,[0,1.8],2.2]];
BW=[['Boca de forno!',3.2,4.4,kp('bia',2.2,0),1],['Forno!',4.4,5.4,kp('teo',2.2,0),1],['Tirando um bolo!',5.6,6.8,kp('bia',2.2,0),1],['Bolo!',6.8,7.8,kp('duda',2.2,0),1],
 ['Fará tudo que seu mestre mandar?',8.0,9.6,kp('bia',2.2,0),1.3],['Faremos todos!',9.6,10.8,kp('leo',2.2,0),1],['Quem trouxer uma bola vermelha!',11.0,12.4,kp('bia',2.2,0),1.3],
 ['Cheguei primeiro!',15.9,17.1,kp('leo',2.2,0),1],['Quem trouxer uma flor amarela!',18.0,19.3,kp('bia',2.2,0),1.3],['Achei a flor!',22.6,23.8,kp('duda',2.2,0),1],
 ['Quem trouxer... um osso!',25.0,26.3,kp('bia',2.2,0),1.3],['Um osso?!',26.4,27.4,kp('teo',2.2,0),1],['O Pipoca venceu!',31.0,32.2,kp('bia',2.2,0),1],
 ['Mestre Pipoca!',33.4,34.6,kp('duda',2.2,0),1],['Viva o mestre!',35.8,37.0,kp('leo',2.2,0),1],['O que você mandaria buscar?',50.0,54.0,kp('duda',2.9,-0.4),1.35]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
function OC(a,e,D,lk){var q=a*PI/180,w=e*PI/180;return {pos:[lk[0]+D*Math.sin(q)*Math.cos(w),lk[1]+D*Math.sin(w),lk[2]+D*Math.cos(q)*Math.cos(w)],look:lk,fov:46};}
var LK=[0,1.4,-2.2];
function CK(a0,a1,e0,e1,t0,t1,D0,D1){return function(t){var u=ez(lin(t,t0,t1));return OC(lerp(a0,a1,u),lerp(e0,e1,u),lerp(D0,D1||D0,u),LK);};}
var FLW=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ARR,CK(-15,-5,58,48,0,T.ARR,15,12.8)],[T.ARR,T.R1,CK(-5,5,48,44,T.ARR,T.R1,12.8,12.2)],[T.R1,T.R2,CK(2,-2,46,48,T.R1,T.R2,14.0)],
 [T.R2,T.R3,CK(-2,2,48,46,T.R2,T.R3,14.0)],[T.R3,T.ROW,function(t){var u=ez(lin(t,T.R3,T.R3+1.5)),v=ez(lin(t,T.R3,T.ROW));return OC(lerp(2,4,v),46,lerp(14.0,12.4,u),[0.2,lerp(1.4,2.1,u),lerp(-2.2,-2.9,u)]);}],
 [T.ROW,T.DANCE,function(t){return mixCam(OC(4,46,12.4,[0.2,2.1,-2.9]),FLW(),ez(lin(t,T.ROW,T.ROW+1.0)));}],[T.DANCE,END+2,FLW]];
EV=[[2.8,'bark'],[3.2,'chant'],[4.4,'answer'],[5.6,'chant'],[6.8,'answer'],[8.0,'chant'],[9.6,'answer'],[T.R1,'cmd'],[T.RUN1,'whoosh'],[T.GOT1,'pop'],[14.0,'laugh'],[16.0,'dizzy'],[T.GIVE1+0.6,'boing'],
 [T.R2,'cmd'],[T.RUN2,'whoosh'],[T.GOT2,'pop'],[19.6,'snore'],[21.4,'snore'],[23.2,'snore'],[T.R3,'cmd'],[T.HUH,'huh'],[T.DOG,'whoosh'],[T.DIG,'dig'],[T.BONE,'pop'],[T.BACK,'bark'],
 [T.WIN,'ta'],[T.CROWN+0.2,'sparkle'],[33.0,'boing'],[33.4,'bark'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
