// ===== Estoura-Balão =====
makeBubs([['Estoura-balão!',62],['Proteja o seu balão!',46],['Au!',90],['Meu balão!',66],['Ah, não!',74],['Estourou os dois!',50],['O Pipoca ainda tem balão!',38],
 ['Ele sentou no balão!',44],['Mais balões, por favor!',40],['Como você protegeria o seu balão?',30]]);
radio.visible=false;
var T={ARR:3.0,R1:6.8,POPB:10.95,POPT:15.3,CIR:18.4,BUMP:21.8,POP2:22.2,APP:25.2,SITD:29.0,POPD:29.35,YAY:32.0,ROW:35.0,DANCE:38.0,WAVE:55.5,END:60};
var END=T.END;
var C=[0,-0.8],L0=[-1.1,-1.6],B0=[1.1,-1.6],T0=[-1.1,0.2],D0=[1.1,0.2],DJ=[1.9,1.2];
var B1=[1.35,-2.45],LS=[1.05,-3.25],L1=[-0.1,-2.2],T1=[0.15,0.05],D1=[1.55,0.55],DS=[-0.55,0.45],OB=[2.1,-2.0],OT=[-1.7,1.3];
var CC=[-0.3,-0.9],CR=0.75,CW=2.0;
var SL=[1.0,0.45],SD=[0.85,1.95],SB=[2.35,0.2];
var POPT={bia:T.POPB,teo:T.POPT,leo:T.POP2,duda:T.POP2,dog:T.POPD};
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
function cirP(th){return [CC[0]+CR*Math.sin(th),CC[1]+CR*Math.cos(th)];}
function thD(t){return CW*(clamp(t,19.2,21.4)-19.2);}
var DSIT=cirP(thD(21.4)),LSIT=cirP(thD(21.4)+PI);
// ----- balões -----
var BC={leo:0x2f7de0,bia:0xff6fa3,teo:0xff9f1c,duda:0x34d399,dog:0xe0484f},BAL={};
Object.keys(BC).forEach(function(n){var g=new THREE.Group();var b=new THREE.Mesh(new THREE.SphereGeometry(0.2,18,14),mat(BC[n],{roughness:0.25}));b.scale.y=1.2;b.position.y=0.24;b.castShadow=true;g.add(b);
 var k=new THREE.Mesh(new THREE.ConeGeometry(0.05,0.07,8),mat(BC[n]));k.position.y=0.02;k.rotation.x=PI;g.add(k);
 var hl=new THREE.Mesh(new THREE.SphereGeometry(0.05,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.7}));hl.position.set(-0.08,0.33,0.13);g.add(hl);
 var s=new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,1,4),mat(0xffffff));s.castShadow=false;scene.add(s);g.str=s;scene.add(g);BAL[n]=g;});
// estouro: estrela "POP!" + pedacinhos
function popTex(){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d');x.fillStyle='#ffd23f';x.strokeStyle='#2b2b3a';x.lineWidth=8;x.beginPath();
 for(var i=0;i<24;i++){var a=i/24*2*PI,r=i%2?70:122;x.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r);}x.closePath();x.fill();x.stroke();
 x.fillStyle='#e0484f';x.font='900 64px system-ui, sans-serif';x.textAlign='center';x.textBaseline='middle';x.lineWidth=6;x.strokeStyle='#fff';x.strokeText('POP!',128,132);x.fillText('POP!',128,132);
 var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
var PT=popTex(),POPM={},SHARDS={};
Object.keys(BC).forEach(function(n){var m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({map:PT,transparent:true,depthTest:false}));m.renderOrder=9;m.visible=false;scene.add(m);POPM[n]=m;
 SHARDS[n]=[];for(var i=0;i<10;i++){var s=box(0.07,0.07,0.02,BC[n]);s.castShadow=false;s.visible=false;scene.add(s);SHARDS[n].push(s);}});
var LASTB={};
// ----- crianças -----
var ST={leo:[-4.2,-3.6],bia:[4.2,-3.6],teo:[-4.2,2.8],duda:[4.2,2.8]};
var FIN={teo:[-1.95,2.9],duda:[-0.65,2.9],leo:[0.65,2.9],bia:[1.95,2.9]},DF=[0,3.85],STY={leo:0,bia:3,teo:2,duda:1};
function arrive(n,p,y1){return [hold(0,0.2,ST[n],yawTo(ST[n],p),'stand'),mv(0.2,2.7,[ST[n],p],'run',{face:'happy'}),turnTo(2.7,T.ARR,p,yawTo(ST[n],p),y1,'stand',{face:'happy'})];}
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
function rowEnd(n,t0,pts){return [mv(t0,t0+1.6,pts,'walk',{face:'happy'}),turnTo(t0+1.6,t0+1.9,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}),hold(t0+1.9,T.DANCE,FIN[n],0,'cheer',{face:'happy'})].concat(tail(n));}
var GUARD={aLx:-0.5,aRx:-0.5,aLz:-0.7,aRz:0.7,eL:-0.6,eR:-0.6};
function stomp(p,tgt,t0,t1,face){return cust(t0,t1,function(t,u){var k=Math.sin(PI*u);return {p:p,yaw:yawTo(p,tgt),pose:'none',face:face||'focus',pitch:0.12*k,y:0.06*k,
 A:{aLx:-0.6,aRx:-0.6,aLz:-0.9,aRz:0.9,eL:-0.4,eR:-0.4,lR:-1.15*Math.sin(PI*Math.min(1,u*1.3)),lL:0.1*k}};});}
function stand(p,tgt,t0,t1,fn){return cust(t0,t1,function(t,u){var q=typeof tgt==='function'?tgt(t):tgt;var s={p:p,yaw:yawTo(p,q),pose:'none',face:'focus',A:GUARD,y:0.03*Math.abs(Math.sin(t*6))};if(fn)fn(s,t,u);return s;});}
function sitOut(p,tgt,t0,t1,fn){return cust(t0,t1,function(t,u){var q=typeof tgt==='function'?tgt(t):tgt;var s={p:p,yaw:yawTo(p,q),pose:'sitg',face:'happy'};if(fn)fn(s,t,u);return s;});}
function dogP(t){return dogState(t).p;}
var LAUGHW=[[9.8,10.6],[30.0,32.0]];
// Léo
TL.leo=arrive('leo',L0,0).concat([stand(L0,C,T.ARR,T.R1,function(s,t){if(t>4.6&&t<5.8){s.yaw=0;s.face='happy';s.A={aLx:-0.3,aRx:-2.7,aRz:0.3+0.25*Math.sin(t*8),eR:-0.3};}}),
 mv(T.R1,8.3,[L0,[0.3,-1.85]],'run',{face:'focus'}),stomp([0.3,-1.85],[1.0,-1.75],8.3,8.9),
 cust(8.9,9.3,function(t){return {p:[0.3,-1.85],yaw:yawTo([0.3,-1.85],B1),pose:'none',face:'wow',A:{aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6}};}),
 mv(9.3,10.5,[[0.3,-1.85],[0.55,-3.0],LS],'walk',{face:'focus',A:{aLx:-1.3,aRx:-1.3,aLz:0.3,aRz:-0.3,eL:-1.6,eR:-1.6},y:0.05}),
 stomp(LS,[1.38,-2.8],10.5,11.2),
 cust(11.2,12.4,function(t){return {p:LS,yaw:yawTo(LS,B1),pose:'cheer',face:'happy'};}),
 mv(12.4,13.6,[LS,[0.2,-2.95],L1],'walk',{face:'happy'}),
 stand(L1,function(t){return t<16.5?T1:DS;},13.6,T.CIR,function(s,t){if(t>15.3&&t<16.4){s.pose='laugh';s.face='tongue';s.A=null;}}),
 mv(T.CIR,19.2,[L1,cirP(PI)],'walk',{face:'focus'}),
 cust(19.2,21.5,function(t){var p=cirP(thD(t)+PI);return {p:p,yaw:yawTo(p,CC),pose:'walk',face:'focus',A:GUARD};}),
 cust(21.5,22.6,function(t){var u=lin(t,21.5,21.8),v=lin(t,21.8,22.25),dir=[CC[0]-LSIT[0],CC[1]-LSIT[1]],k=0.28*S(u,0,1)*(1-S(v,0,1));var p=[LSIT[0]+dir[0]/CR*k,LSIT[1]+dir[1]/CR*k];
  var s={p:p,yaw:yawTo(LSIT,CC),pose:'none',face:t<21.8?'focus':'wow',pitch:0.45*S(u,0,1)*(1-S(v,0,0.4)),A:{aLx:-1.5,aRx:-1.5,aLz:0.2,aRz:-0.2,eL:-0.3,eR:-0.3}};
  if(t>=21.8){s.pose='sitg';s.y=0.55*(1-S(v,0,1));s.pitch=0;}return s;}),
 sitOut(LSIT,CC,22.6,T.APP,function(s,t){s.face=t<23.4?'wow':'tongue';if(t>23.6)s.yaw=yawTo(LSIT,DJ);if(t<23.6){s.pose='sitg';}s.roll=t<23.4?0.1*Math.sin(t*8):0;}),
 mv(T.APP,26.6,[LSIT,SL],'walk',{face:'focus',A:{aLx:-1.3,aRx:-1.3,aLz:0.3,aRz:-0.3,eL:-1.6,eR:-1.6}}),
 stand(SL,DJ,26.6,26.8),stomp(SL,[1.45,0.75],26.8,27.4),
 stand(SL,DJ,27.4,T.ROW,function(s,t){if(t>T.POPD&&t<30.0){s.face='wow';s.A={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};}if(t>=30.0&&t<T.YAY){s.pose='laugh';s.face='tongue';s.A=null;}if(t>=T.YAY){s.pose=t<34?'cheer':'clap';s.face='happy';s.A=null;}})
 ]).concat(rowEnd('leo',T.ROW,[SL,[0.75,1.6],FIN.leo]));
// Bia
TL.bia=arrive('bia',B0,0).concat([stand(B0,C,T.ARR,7.8,function(s,t){if(t>T.R1)s.yaw=yawTo(B0,stateOf('leo',t).p);}),
 mv(7.8,8.5,[B0,B1],'run',{face:'wow'}),
 cust(8.5,11.2,function(t){var s={p:B1,yaw:lerpAng(yawTo(B0,B1),0.4,S(t,8.5,9.2)),pose:'none',face:'happy',A:GUARD};if(t>9.6&&t<10.9){s.pose='laugh';s.face='tongue';s.A=null;}if(t>=10.9){s.face='wow';s.pose='none';s.A={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};}return s;}),
 cust(11.2,12.6,function(t){return {p:B1,yaw:lerpAng(0.4,yawTo(B1,LS),S(t,11.2,11.6)),pose:'none',face:'happy',A:{aLx:-2.6,aRx:-2.6,aLz:0.2,aRz:-0.2,eL:-1.9,eR:-1.9},roll:0.08*Math.sin(t*6)};}),
 mv(12.6,13.6,[B1,OB],'walk',{face:'happy'}),
 sitOut(OB,function(t){return t<18?T1:(t<T.APP?CC:DJ);},13.6,T.APP,function(s,t){if(t>T.POPT&&t<16.6||t>22.3&&t<23.5){s.face='tongue';}}),
 mv(T.APP,26.4,[OB,[2.4,-0.8],SB],'walk',{face:'focus',A:{aLx:-1.3,aRx:-1.3,aLz:0.3,aRz:-0.3,eL:-1.6,eR:-1.6}}),
 stand(SB,DJ,26.4,27.4),stomp(SB,[2.05,0.85],27.4,28.0),
 stand(SB,DJ,28.0,T.ROW,function(s,t){if(t>T.POPD&&t<30.0){s.face='wow';s.A={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};}if(t>=30.0&&t<T.YAY){s.pose='laugh';s.face='tongue';s.A=null;}if(t>=T.YAY){s.pose=t<34?'cheer':'laugh';s.face='happy';s.A=null;}})
 ]).concat(rowEnd('bia',T.ROW,[SB,[2.3,1.9],FIN.bia]));
// Teo
var TLOOK=[1.2,-2.8];
TL.teo=arrive('teo',T0,PI/2).concat([stand(T0,D0,T.ARR,7.2),
 mv(7.2,8.7,[T0,T1],'walk',{face:'focus'}),stand(T1,D0,8.7,9.2),stomp(T1,[0.85,0.05],9.2,9.75),
 cust(9.75,10.8,function(t){return {p:T1,yaw:yawTo(T1,D0),pose:'none',face:'wow',roll:0.2*Math.sin(t*9),A:{aLx:-0.4,aRx:-0.4,aLz:-1.3,aRz:1.3,eL:-0.2,eR:-0.2,lR:-0.6}};}),
 stand(T1,function(t){return t<11.6?D1:TLOOK;},10.8,T.POPT,function(s,t){if(t>11.0){s.face='happy';s.pose='none';}if(t>10.9&&t<12.4){s.pose='laugh';s.A=null;}}),
 cust(T.POPT,17.0,function(t){return {p:T1,yaw:lerpAng(yawTo(T1,TLOOK),yawTo(T1,DS),S(t,T.POPT,T.POPT+0.4)),pose:'none',face:'wow',A:{aLx:-2.6,aRx:-2.6,aLz:0.2,aRz:-0.2,eL:-1.9,eR:-1.9}};}),
 mv(17.0,18.4,[T1,[-0.6,-0.5],[-1.5,0.0],OT],'walk',{face:'happy'}),
 sitOut(OT,function(t){return t<T.APP?CC:DJ;},18.4,T.APP+0.6,function(s,t){if(t>22.3&&t<23.4)s.face='tongue';if(t>23.6&&t<24.9){s.pose='none';s.y=GROUND_Y;s.sit=1;s.A={aLx:-0.4,aRx:-2.0,aRz:-0.3,eR:-0.2,lL:-PI/2,lR:-PI/2};s.yaw=yawTo(OT,DJ);}}),
 stand(OT,DJ,T.APP+0.6,T.ROW,function(s,t){s.pose='clap';s.face='happy';s.A=null;if(t>T.POPD&&t<30.0){s.pose='none';s.face='wow';s.A={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};}
  if(t>=30.0&&t<31.2){s.pose='none';s.face='happy';s.A={aLx:-0.3,aRx:-2.0,aRz:-0.3,eR:-0.2};}if(t>=31.2&&t<T.YAY){s.pose='laugh';s.face='tongue';}if(t>=T.YAY){s.pose='cheer';}})
 ]).concat(rowEnd('teo',T.ROW,[OT,FIN.teo]));
// Duda
TL.duda=arrive('duda',D0,-PI/2).concat([stand(D0,C,T.ARR,9.2,function(s,t){if(t>3.1&&t<4.4){s.yaw=0;s.face='happy';s.pose='cheer';s.A=null;}if(t>7.2)s.yaw=yawTo(D0,stateOf('teo',t).p);}),
 mv(9.2,9.7,[D0,D1],'run',{face:'wow'}),
 stand(D1,T1,9.7,13.6,function(s,t){if(t>10.0&&t<11.0){s.pose='laugh';s.face='tongue';s.A=null;}}),
 mv(13.6,15.0,[D1,[0.7,1.2],[-0.2,1.1],DS],'run',{face:'focus'}),stomp(DS,[0.03,0.38],15.0,15.55,'happy'),
 cust(15.55,16.8,function(t){return {p:DS,yaw:yawTo(DS,T1),pose:'cheer',face:'happy'};}),
 stand(DS,function(t){return t<17.2?T1:L1;},16.8,T.CIR),
 mv(T.CIR,19.2,[DS,cirP(0)],'walk',{face:'focus'}),
 cust(19.2,21.5,function(t){var p=cirP(thD(t));return {p:p,yaw:yawTo(p,CC),pose:'walk',face:'focus',A:GUARD};}),
 cust(21.5,22.6,function(t){var u=lin(t,21.5,21.8),v=lin(t,21.8,22.25),dir=[CC[0]-DSIT[0],CC[1]-DSIT[1]],k=0.28*S(u,0,1)*(1-S(v,0,1));var p=[DSIT[0]+dir[0]/CR*k,DSIT[1]+dir[1]/CR*k];
  var s={p:p,yaw:yawTo(DSIT,CC),pose:'none',face:t<21.8?'focus':'wow',pitch:0.45*S(u,0,1)*(1-S(v,0,0.4)),A:{aLx:-1.5,aRx:-1.5,aLz:0.2,aRz:-0.2,eL:-0.3,eR:-0.3}};
  if(t>=21.8){s.pose='sitg';s.y=0.55*(1-S(v,0,1));s.pitch=0;}return s;}),
 sitOut(DSIT,CC,22.6,T.APP,function(s,t){s.face=t<23.4?'wow':'tongue';if(t>23.6)s.yaw=yawTo(DSIT,DJ);s.roll=t<23.4?0.1*Math.sin(t*8+1):0;}),
 mv(T.APP,27.0,[DSIT,[-0.2,1.3],SD],'walk',{face:'focus',A:{aLx:-1.3,aRx:-1.3,aLz:0.3,aRz:-0.3,eL:-1.6,eR:-1.6}}),
 stand(SD,DJ,27.0,28.0),stomp(SD,[1.45,1.55],28.0,28.6),
 stand(SD,DJ,28.6,T.ROW,function(s,t){if(t>T.POPD&&t<30.0){s.face='wow';s.A={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};}if(t>=30.0&&t<T.YAY){s.pose='laugh';s.face='tongue';s.A=null;}
  if(t>=T.YAY){s.pose='cheer';s.face='happy';s.A=null;}if(t>=32.6&&t<33.8){s.pose='none';s.yaw=lerpAng(yawTo(SD,DJ),0,0.6);s.A={aLx:-2.7,aRx:-2.7,aLz:-0.3,aRz:0.3,eL:-0.2,eR:-0.2};}})
 ]).concat(rowEnd('duda',T.ROW,[SD,[-0.3,2.3],FIN.duda]));
// ----- Pipoca -----
DG=[hold(0,0.3,[5,2.5],-2.0,'stand'),mv(0.3,2.8,[[5,2.5],DJ],'drun'),turnTo(2.8,3.1,DJ,-1.8,yawTo(DJ,C),'sit'),
 cust(3.1,T.SITD,function(t){var s={p:DJ,yaw:yawTo(DJ,C),pose:'sit',tailF:24,tailA:0.8};
  if(t>6.0&&t<6.8)s.pose='bark';if(t>T.POPB&&t<11.6||t>T.POPT&&t<15.9||t>T.POP2&&t<22.9){s.pose='party';}
  if(t>T.APP){s.pose='stand';s.tailF=30;s.tailA=1.3;s.yaw=yawTo(DJ,C)+0.35*Math.sin(t*2.5);s.hz=0.2*Math.sin(t*3);}
  return s;}),
 cust(T.SITD,T.POPD,function(t,u){return {p:DJ,yaw:yawTo(DJ,C),pose:'sit',y:0.12*(1-u),tailF:30,tailA:0.6};}),
 cust(T.POPD,31.2,function(t){var u=lin(t,T.POPD,29.95);var s={p:DJ,yaw:yawTo(DJ,C),pose:'stand',y:0.75*Math.sin(PI*u),legs:u<1?[-0.9,-0.9,0.9,0.9]:null,tailF:40,tailA:1.1};
  if(t>29.95){s.pose='drun';s.yaw=yawTo(DJ,C)+(t-29.95)*6.5;}if(t>30.95){s.pose='sit';s.yaw=yawTo(DJ,C)+1.0*6.5;}return s;}),
 cust(31.2,T.ROW,function(t){var y0=yawTo(DJ,C)+6.5;return {p:DJ,yaw:lerpAng(y0,0,S(t,31.2,31.6)),pose:t>T.YAY&&t<34?'hind':'sit',lift:1,wig:1,tailF:34};}),
 mv(T.ROW,35.9,[DJ,[1.4,3.2],DF],'drun'),turnTo(35.9,36.1,DF,-PI/2,0,'stand'),
 cust(36.1,END+2,function(t){return {p:DF,yaw:0,pose:t<T.DANCE?'sit':'party',tailF:34,tailA:1.1};})];
// ----- balões por quadro -----
var _v=new THREE.Vector3(),_w=new THREE.Vector3(),UPV=new THREE.Vector3(0,1,0);
function placeString(g,a,b){var s=g.str,d=_w.copy(b).sub(a),L=d.length();s.position.copy(a).addScaledVector(d,0.5);s.scale.set(1,L,1);s.quaternion.setFromUnitVectors(UPV,d.normalize());}
function popFx(n,t,p){var m=POPM[n],u=(t-POPT[n])/0.45;if(u<0||u>1||!p){m.visible=false;SHARDS[n].forEach(function(s){s.visible=false;});return;}
 m.visible=true;m.position.set(p.x,p.y+0.15,p.z);m.quaternion.copy(camera.quaternion);m.scale.setScalar(Math.max(0.001,0.6+1.0*back(u*2.5)*(1-S(u,0.6,1))));
 SHARDS[n].forEach(function(s,i){var a=i*2.399,v=1.8+(i%3)*0.5,tt=u*0.45;s.visible=true;s.position.set(p.x+Math.cos(a)*v*tt,Math.max(0.05,p.y+(1.5+(i%4)*0.6)*tt-4.9*tt*tt),p.z+Math.sin(a)*v*tt);s.rotation.set(tt*20+i,tt*15,0);});}
EXTRA=function(t){
 Object.keys(KIDS).forEach(function(n){var g=BAL[n],k=KIDS[n];
  if(t>=POPT[n]){g.visible=false;g.str.visible=false;popFx(n,t,LASTB[n]);return;}
  k.legR.children[1].getWorldPosition(_v);var y=k.root.rotation.y,bob=Math.sin(t*3+n.length);
  var bp=V(_v.x-Math.sin(y)*0.38+0.03*bob,0.16+0.04*bob,_v.z-Math.cos(y)*0.38);
  // sentando em cima do balão: achata e vai para baixo do bumbum
  if((n==='leo'||n==='duda')&&t>21.85){var r=k.root.position;bp=V(r.x,0.12,r.z).lerp(bp,0.3);g.scale.set(1.25,0.7,1.25);}else g.scale.set(1,1,1);
  g.visible=true;g.str.visible=true;g.position.copy(bp);g.rotation.set(0.15*bob,0,0.1*bob);placeString(g,V(_v.x,_v.y,_v.z),V(bp.x,bp.y+0.02,bp.z));LASTB[n]=bp.clone().add(V(0,0.2,0));popFx(n,t,null);});
 // Pipoca: balão no rabo
 var g=BAL.dog;if(t>=POPT.dog){g.visible=false;g.str.visible=false;popFx('dog',t,LASTB.dog);}
 else{var tip=dog.tail.localToWorld(V(0,0.26,-0.3)),ds=dogState(t),yy=dog.root.rotation.y;
  var sw=Math.sin(t*(ds.tailF||20))*(ds.tailA==null?0.7:ds.tailA);
  var bp2=V(tip.x-Math.sin(yy)*0.25+Math.cos(yy)*sw*0.35,tip.y+0.3,tip.z-Math.cos(yy)*0.25-Math.sin(yy)*sw*0.35);
  if(t>T.SITD){var u=S(t,T.SITD,T.POPD);var under=dog.root.localToWorld(V(0,0.12,-0.25));bp2.lerp(under,u);g.scale.set(1+0.3*u,1-0.4*u,1+0.3*u);}else g.scale.set(1,1,1);
  g.visible=true;g.str.visible=true;g.position.copy(bp2);placeString(g,tip,V(bp2.x,bp2.y+0.02,bp2.z));LASTB.dog=bp2.clone().add(V(0,0.2,0));popFx('dog',t,null);}
};
BURST=[[T.YAY,[DJ[0]-0.4,DJ[1]],1.6],[T.DANCE,[0,2.4],2.2],[T.DANCE+3,[0,2.4],2.2]];
BW=[['Estoura-balão!',3.2,4.4,kp('duda',2.2,0),1],['Proteja o seu balão!',4.6,5.8,kp('leo',2.2,0),1.1],['Au!',6.0,6.8,dp(1.3,0),0.8],
 ['Meu balão!',11.2,12.4,kp('bia',2.2,0),1],['Ah, não!',15.7,16.9,kp('teo',2.2,0),1],['Estourou os dois!',22.4,23.5,kp('bia',1.6,0),1.1],['O Pipoca ainda tem balão!',23.6,24.9,kp('teo',1.6,0),1.25],
 ['Ele sentou no balão!',30.0,31.2,kp('teo',2.2,0),1.1],['Mais balões, por favor!',32.6,33.8,kp('duda',2.2,0),1.15],['Como você protegeria o seu balão?',49.5,53.5,kp('leo',2.9,-0.4),1.35]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
var EXF=[[-1.9,-3.4],[2.1,-3.4],[-1.9,1.5],[2.45,1.5]];
function GC(t){var w=0.55;return mixCam(frameC(ALL,0,46,46,0.03,EXF),frameC(ALL,0,46,46,0.03,EXF,1.45),w);}
var FLW=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ROW,GC],[T.ROW,T.DANCE,function(t){return mixCam(GC(t),FLW(),ez(lin(t,T.ROW,T.ROW+2.0)));}],[T.DANCE,END+2,FLW]];
EV=[[2.8,'bark'],[3.2,'ta'],[6.0,'whistle'],[T.R1,'whoosh'],[8.6,'stomp'],[9.5,'stomp'],[9.75,'wobble'],[9.3,'tiptoe'],[10.85,'stomp'],[T.POPB,'pop'],[13.6,'whoosh'],[15.2,'stomp'],[T.POPT,'pop'],
 [21.8,'bonk'],[T.POP2,'pop2'],[24.0,'huh'],[T.APP,'tiptoe'],[27.1,'stomp'],[27.7,'stomp'],[28.3,'stomp'],[T.POPD,'pop'],[T.POPD+0.05,'boing'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
