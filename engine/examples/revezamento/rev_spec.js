// ===== Corrida de Revezamento =====
makeBubs([['Corrida de revezamento!',38],['Preparar...',64],['Au!',90],['Ai! Tropecei!',56],['Valeu, Pipoca!',58],['O Pipoca chegou primeiro!',36],
 ['Revanche! Pipoca no meu time!',32],['Já!',96],['Corre, Pipoca!',58],['Ganhamos!',72],['Ele parou pra cheirar a flor!',34],['Valeu, parceiro!',54],['Você correria com o Pipoca?',34]]);
radio.visible=false;
var T={ARR:3.0,GO:6.0,TRIP:7.4,H1:8.9,R1:9.2,DOGWIN:12.4,SET:15.4,GO2:20.0,H2T:23.0,H2B:23.4,SNIFF:24.2,LWIN:27.4,YAY:33.0,ROW:35.0,DANCE:37.5,WAVE:55.5,END:60};
var END=T.END;
var XB=-0.7,XO=0.7,ZS=-2.6,ZF=-2.9,ZX=1.9,ZA=1.3;
// raias de giz + florzinha
(function(){function ln(x,z,w,d){var m=box(w,0.03,d,0xffffff);m.position.set(x,0.11,z);m.castShadow=false;scene.add(m);}
 ln(0,-0.5,0.07,5.0);ln(-1.4,-0.5,0.07,5.0);ln(1.4,-0.5,0.07,5.0);ln(0,-2.8,2.9,0.1);ln(0,1.6,2.9,0.1);
 [[-0.7,0xff6b8a],[0.7,0xffd166]].forEach(function(a){var m=box(1.2,0.031,0.25,a[1]);m.position.set(a[0],0.11,-3.0);m.castShadow=false;});
 var f=new THREE.Group();var st=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.5,6),mat(0x2f9e44));st.position.y=0.35;f.add(st);
 for(var i=0;i<6;i++){var a=i/6*2*PI,p=new THREE.Mesh(new THREE.SphereGeometry(0.09,10,8),mat(0xff5d8f));p.position.set(Math.cos(a)*0.11,0.62,Math.sin(a)*0.11);p.scale.y=0.5;f.add(p);}
 var c=new THREE.Mesh(new THREE.SphereGeometry(0.07,10,8),mat(0xffd23f));c.position.y=0.64;f.add(c);f.position.set(1.65,0,-0.35);scene.add(f);window.FLOWER=f;})();
var FLW=[1.65,-0.35];
var STY={leo:0,bia:3,teo:2,duda:1};
var LAUGHW=[[14.0,15.3],[29.0,30.6]];
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
function lg(o){return function(t,u){if(inW(t,LAUGHW))return {pose:'laugh',face:'tongue',A:null};return (typeof o==='function')?o(t,u):o;};}
var READY={pose:'none',face:'focus',pitch:0.3,A:{aLx:0.5,aRx:-0.9,eL:-0.6,eR:-0.6,lL:-0.4,lR:0.2}};
var GIVE={pose:'none',face:'happy',A:{aRx:-1.5,eR:-0.2,aLx:-0.3}};
var CARRY={A:{aRx:-0.9,eR:-0.7,aRz:-0.1}};
var FIN={bia:[-1.95,-0.6],leo:[-0.65,-0.6],teo:[0.65,-0.6],duda:[1.95,-0.6]},DF=[0,0.4];
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
function goFin(n,from,t0,via){var e=FIN[n],pts=[from].concat(via||[],[e]),pr=pts[pts.length-2];
 return [mv(t0,t0+1.4,pts,'walk',{face:'happy'}),turnTo(t0+1.4,t0+1.7,e,yawTo(pr,e),0,'stand',{face:'happy'}),hold(t0+1.7,T.DANCE,e,0,'cheer',{face:'happy'})];}
function run(t0,t1,a,b,o){return mv(t0,t1,[a,b],'run',ext({face:'focus'},o));}
var ST={leo:[-3.4,-4.6],teo:[3.4,-4.6],bia:[-3.6,3.6],duda:[3.6,3.6]};
function arrive(n,p,yaw,o){var s=ST[n];return [hold(0,0.2,s,yawTo(s,p),'stand',o),mv(0.2,2.6,[s,p],'run',ext({face:'happy'},o)),turnTo(2.6,T.ARR,p,yawTo(s,p),yaw,'stand',ext({face:'happy'},o))];}
var LS=[XB,ZS],LA=[XB,ZA],LX=[XB,ZX],LF=[XB,ZF],OS=[XO,ZS],OA=[XO,ZA],OX=[XO,ZX],OF=[XO,ZF],BSIDE=[-1.5,1.1],TSIDE=[0.1,1.0];
// LÉO
TL.leo=arrive('leo',LS,0,CARRY).concat([hold(T.ARR,4.8,LS,0,'stand',ext({face:'happy'},CARRY)),hold(4.8,T.GO,LS,0,'none',ext({},READY)),
 run(T.GO,T.H1-0.1,LS,LA,CARRY),hold(T.H1-0.1,T.H1+0.1,LA,0,'none',GIVE),mv(T.H1+0.1,T.H1+0.7,[LA,BSIDE],'walk',{face:'happy'}),
 turnTo(T.H1+0.7,T.H1+1.0,BSIDE,yawTo(LA,BSIDE),PI,'stand',{face:'happy'}),hold(T.H1+1.0,T.SET,BSIDE,PI,'clap',lg({pose:'clap',face:'happy'})),
 mv(T.SET,16.6,[BSIDE,LX],'walk',{face:'happy'}),turnTo(16.6,16.9,LX,yawTo(BSIDE,LX),PI,'stand',{face:'happy'}),hold(16.9,19.0,LX,PI,'stand',{face:'happy'}),
 hold(19.0,T.H2B-0.4,LX,PI,'none',{face:'focus',pose:'none',A:{aRx:-0.6,aLx:-0.3}}),hold(T.H2B-0.4,T.H2B+0.15,LX,PI,'none',{face:'focus',A:{aRx:-1.4,eR:-0.2}}),
 run(T.H2B+0.15,T.LWIN,LX,LF,CARRY),cust(T.LWIN,T.ROW,function(t){var s={p:LF,yaw:PI,pose:'cheer',face:'happy'};if(t>28.8){s.yaw=lerpAng(PI,yawTo(LF,[0.7,-2.9]),S(t,28.8,29.2));s.pose='stand';}
  if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';}if(t>=T.YAY)s.pose='cheer';return s;})],goFin('leo',LF,T.ROW),tail('leo'));
// BIA
TL.bia=arrive('bia',LX,PI).concat([hold(T.ARR,T.H1-0.1,LX,PI,'stand',function(t){if(t>3.2&&t<4.6)return {pose:'cheer',face:'happy'};if(t>T.GO)return {pose:'clap',face:'focus'};return {face:'happy'};}),
 hold(T.H1-0.1,T.R1,LX,PI,'none',{face:'focus',A:{aRx:-1.4,eR:-0.2}}),run(T.R1,13.2,LX,LF,CARRY),
 cust(13.2,T.SET,function(t){var s={p:LF,yaw:PI,pose:'none',face:'wow',A:{aLx:-1.6,aRx:-1.6,aLz:-0.6,aRz:0.6}};if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';s.A=null;}return s;}),
 mv(T.SET,16.0,[LF,LS],'walk',{face:'happy'}),turnTo(16.0,16.4,LS,PI,0,'stand',ext({face:'happy'},CARRY)),hold(16.4,19.0,LS,0,'stand',ext({face:'happy'},CARRY)),hold(19.0,T.GO2,LS,0,'none',READY),
 run(T.GO2,T.H2B-0.1,LS,LA,CARRY),hold(T.H2B-0.1,T.H2B+0.1,LA,0,'none',GIVE),mv(T.H2B+0.1,T.H2B+0.7,[LA,BSIDE],'walk',{face:'happy'}),
 cust(T.H2B+0.7,T.ROW,function(t){var s={p:BSIDE,yaw:lerpAng(0,PI,S(t,T.H2B+0.7,T.H2B+1.1)),pose:'clap',face:'happy'};
  if(t>T.LWIN&&t<28.8){s.pose='cheer';}if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';}if(t>=T.YAY)s.pose='cheer';return s;})],goFin('bia',BSIDE,T.ROW),tail('bia'));
// TEO
var TF=[0.9,-0.55],TOUT=[2.3,-1.2];
TL.teo=arrive('teo',OS,0,CARRY).concat([hold(T.ARR,4.8,OS,0,'stand',ext({face:'happy'},CARRY)),hold(4.8,T.GO,OS,0,'none',READY),
 run(T.GO,T.TRIP,OS,[XO+0.1,-0.95],CARRY),
 cust(T.TRIP,9.8,function(t){var u=S(t,T.TRIP,7.8),g=S(t,9.3,9.8);var p=L2([XO+0.1,-0.95],TF,S(t,T.TRIP,7.8));
  var s={p:p,yaw:0.1,pose:'none',pitch:1.42*u*(1-g),y:0.22*u*(1-g)+0.1*Math.sin(PI*lin(t,T.TRIP,7.6)),face:t<7.7?'wow':(t<9.3?'tongue':'happy'),
   A:{aLx:-2.6*u,aRx:-2.6*u,aLz:-0.6*u,aRz:0.6*u+0.2*Math.sin(t*8)*u,eL:-0.2,eR:-0.2,lL:0.3*Math.sin(t*9)*u,lR:-0.3*Math.sin(t*9)*u}};return s;}),
 mv(9.8,10.6,[TF,TOUT],'walk',{face:'tongue'}),turnTo(10.6,10.9,TOUT,yawTo(TF,TOUT),PI+0.3,'stand',{face:'happy'}),hold(10.9,T.SET,TOUT,PI+0.3,'clap',lg({pose:'clap',face:'happy'})),
 mv(T.SET,17.2,[TOUT,[1.6,-1.9],OS],'walk',{face:'happy'}),turnTo(17.2,17.4,OS,yawTo([1.6,-1.9],OS),yawTo(OS,[2.4,-3.0]),'stand',{face:'happy'}),
 hold(17.4,17.95,OS,yawTo(OS,[2.4,-3.0]),'hold',{face:'focus'}),turnTo(17.95,18.4,OS,yawTo(OS,[2.4,-3.0]),0,'stand',ext({face:'happy'},CARRY)),hold(18.4,19.0,OS,0,'stand',ext({face:'happy'},CARRY)),
 hold(19.0,T.GO2,OS,0,'none',READY),run(T.GO2,T.H2T-0.1,OS,OA,CARRY),hold(T.H2T-0.1,T.H2T+0.15,OA,0,'none',{face:'happy',A:{aRx:-1.1,eR:-0.5,aLx:-0.3}}),
 mv(T.H2T+0.15,T.H2T+0.7,[OA,TSIDE],'walk',{face:'happy'}),
 cust(T.H2T+0.7,30.6,function(t){var s={p:TSIDE,yaw:lerpAng(yawTo(OA,TSIDE),PI,S(t,T.H2T+0.7,T.H2T+1.0)),pose:'cheer',face:'happy'};
  if(t>24.6&&t<27.4){s.pose='none';s.face='wow';s.A={aLx:-0.5-0.9*Math.abs(Math.sin(t*6)),aRx:-0.5-0.9*Math.abs(Math.cos(t*6)),aLz:-0.6,aRz:0.6,eL:-0.6,eR:-0.6};s.y=hopAt(t,24.8,0.4,0.15)+hopAt(t,25.4,0.4,0.15);}
  if(t>=27.4&&t<29.0){s.pose='none';s.face='wow';s.A={aLx:-2.4,aRx:-2.4,aLz:0.3,aRz:-0.3,eL:-1.9,eR:-1.9};}if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';s.A=null;}return s;}),
 run(30.6,31.8,TSIDE,[0.7,-2.15],{face:'happy'}),turnTo(31.8,32.0,[0.7,-2.15],PI,PI,'stand',{face:'happy'}),
 cust(32.0,T.ROW,function(t){return {p:[0.7,-2.15],yaw:PI,pose:t<T.YAY?'clap':'cheer',face:'happy'};})],goFin('teo',[0.7,-2.15],T.ROW,[[0.3,-1.5]]),tail('teo'));
// DUDA
var JUD=[2.4,-3.0];
TL.duda=arrive('duda',OX,PI).concat([hold(T.ARR,T.TRIP,OX,PI,'stand',function(t){if(t>4.8&&t<5.8)return {pose:'none',face:'focus',A:{aRx:-2.6,aRz:0.2,eR:-0.3}};if(t>T.GO)return {pose:'clap',face:'focus'};return {face:'happy'};}),
 hold(T.TRIP,9.2,OX,PI,'none',{face:'wow',A:{aLx:-1.6,aRx:-1.6,aLz:-0.6,aRz:0.6}}),
 cust(9.2,10.0,function(t){var k=Math.sin(PI*lin(t,9.2,9.9));return {p:OX,yaw:PI,pose:'none',pitch:0.35*k,face:'happy',A:{aRx:-1.3*k-0.2,eR:-0.3,aLx:-0.3}};}),
 run(10.0,13.6,OX,OF,CARRY),
 cust(13.6,T.SET,function(t){var s={p:OF,yaw:PI,pose:'clap',face:'happy'};if(inW(t,LAUGHW)){s.pose='laugh';s.face='tongue';}return s;}),
 mv(T.SET,16.6,[OF,JUD],'walk',ext({face:'happy'},CARRY)),turnTo(16.6,17.0,JUD,yawTo(OF,JUD),yawTo(JUD,OS),'stand',ext({face:'happy'},CARRY)),
 cust(17.0,17.8,function(t){var a=S(t,17.0,17.3),b=S(t,17.3,17.4),c=S(t,17.4,17.8);return {p:JUD,yaw:yawTo(JUD,OS),pose:'none',face:'focus',A:{aRx:lerp(lerp(-0.6,0.6,a),-1.8,b)*(1-c)-0.4*c,eR:-0.3}};}),
 hold(17.8,T.SET+4.0,JUD,yawTo(JUD,OS),'stand',{face:'happy'}),
 cust(19.4,T.ROW,function(t){var s={p:JUD,yaw:lerpAng(yawTo(JUD,OS),PI*0.8,S(t,20.4,21.0)),pose:'stand',face:'happy'};
  if(t<20.4){s.pose='none';s.A={aRx:-2.8,aRz:0.25,eR:-0.1};s.face='focus';}
  else if(t<T.LWIN)s.pose='clap';if(t>28.8&&t<30.4){s.pose='none';s.face='happy';s.A={aRx:-1.7,eR:-0.1,aLx:-0.2};s.yaw=yawTo(JUD,[0.7,-2.9]);}
  if(inW(t,LAUGHW)&&t>30.4){s.pose='laugh';s.face='tongue';}if(t>=T.YAY)s.pose='cheer';return s;})],goFin('duda',JUD,T.ROW),tail('duda'));
// ----- Pipoca -----
var DJ=[1.9,-2.6],DGR=[1.5,0.45],DDU=[0.8,1.25],DSD=[1.6,1.0],DW1=[1.4,-3.4],DSN=[0.85,-0.3];
DG=[hold(0,0.4,[4.0,-1.5],-2.0,'stand'),mv(0.4,2.6,[[4.0,-1.5],DJ],'drun'),turnTo(2.6,2.9,DJ,yawTo([4.0,-1.5],DJ),-PI/2,'sit'),
 hold(2.9,T.GO-0.1,DJ,-PI/2,'sit',{tailF:24}),hold(T.GO-0.1,6.7,DJ,-PI/2,'bark'),hold(6.7,7.5,DJ,-PI/2+0.3,'sit',{tailF:30}),
 mv(7.5,8.45,[DJ,[2.2,-0.3],DGR],'drun',{tailF:40}),turnTo(8.45,8.5,DGR,0,0,'sniff'),hold(8.5,8.7,DGR,0,'sniff'),
 mv(8.7,9.3,[DGR,DDU],'drun'),turnTo(9.3,9.4,DDU,yawTo(DGR,DDU),0,'stand'),cust(9.4,9.6,function(t){return {p:DDU,yaw:0,pose:'stand',hx:-0.3};}),
 mv(9.6,10.0,[DDU,DSD],'dwalk'),turnTo(10.0,10.1,DSD,yawTo(DDU,DSD),PI,'stand'),
 mv(10.1,12.8,[DSD,[1.4,0.2],[1.4,-2.9],DW1],'drun',{tailF:40,tailA:1.2}),
 cust(12.8,17.3,function(t){var s={p:DW1,yaw:lerpAng(PI,0.3,S(t,12.8,13.2)),pose:'hind',lift:S(t,12.8,13.1),wig:1,tailF:40,tailA:1.2};if(t>14.0&&t<14.6)s.pose='bark';if(t>15.3){s.pose='sit';}return s;}),
 mv(17.3,19.0,[DW1,[2.0,-1.8],[2.0,0.6],OX],'drun',{tailF:34}),turnTo(19.0,19.3,OX,yawTo([2.0,0.6],OX),PI,'sit'),
 hold(19.3,22.4,OX,PI,'sit',function(t){return {tailF:30,y:hopAt(t,20.1,0.3,0.1)};}),hold(22.4,T.H2T+0.1,OX,PI,'stand',{tailF:40,hx:-0.2}),
 mv(T.H2T+0.1,T.SNIFF,[OX,[0.75,0.6],DSN],'drun',{tailF:40}),turnTo(T.SNIFF,T.SNIFF+0.3,DSN,PI,yawTo(DSN,FLW),'sniff'),
 hold(T.SNIFF+0.3,27.0,DSN,yawTo(DSN,FLW),'sniff',function(t){return {tailF:30,hz:t>25?0.25*Math.sin(t*4):0};}),
 mv(27.0,28.3,[DSN,[0.75,-1.6],OF],'drun',{tailF:40}),turnTo(28.3,28.6,OF,PI,0,'sit'),
 cust(28.6,35.6,function(t){var s={p:OF,yaw:0,pose:'sit',tailF:30};if(t>29.0&&t<30.6){s.hz=0.3*Math.sin(t*5);}if(t>31.6){s.pose='hind';s.lift=S(t,31.6,32.0);s.wig=1;s.tailF=40;}if(t>=T.YAY){s.pose='party';}return s;}),
 mv(35.6,36.9,[OF,[0.05,-2.0],DF],'dwalk',{tailF:30}),turnTo(36.9,37.2,DF,0,0,'sit'),hold(37.2,T.DANCE,DF,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DF,0,'party')];
// ----- bastões -----
function baton(c){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.55,12),mat(c));m.castShadow=true;g.add(m);
 [-0.25,0.25].forEach(function(y){var r=new THREE.Mesh(new THREE.CylinderGeometry(0.068,0.068,0.06,12),mat(0xffffff));r.position.y=y;g.add(r);});scene.add(g);return g;}
var BB=baton(0x2f7de0),BO=baton(0xff9f1c);
var GB=[1.5,1.0];
var SB=[[0,T.H1,['h','leo']],[T.H1,T.H2B,['h','bia']],[T.H2B,999,['h','leo']]];
var SO=[[0,T.TRIP+0.05,['h','teo']],[T.TRIP+0.05,8.05,'F',['h','teo'],['g',GB[0],GB[1]],0.7],[8.05,8.6,['g',GB[0],GB[1]]],[8.6,8.7,'F',['g',GB[0],GB[1]],['m'],0.05],[8.7,9.55,['m']],
 [9.55,17.4,['h','duda']],[17.4,17.95,'F',['h','duda'],['2','teo'],0.9],[17.95,18.2,['2','teo']],[18.2,T.H2T,['h','teo']],[T.H2T,999,['m']]];
var _hp=new THREE.Vector3(),_hq=new THREE.Vector3();
function live(a){var k=a[0];
 if(k==='h'){KIDS[a[1]].aR.e.children[1].getWorldPosition(_hp);return _hp.clone().add(V(0,-0.03,0));}
 if(k==='2'){KIDS[a[1]].aR.e.children[1].getWorldPosition(_hp);KIDS[a[1]].aL.e.children[1].getWorldPosition(_hq);return _hp.clone().add(_hq).multiplyScalar(0.5);}
 if(k==='m'){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(0,-0.1,0.55));}
 return V(a[1],0.12,a[2]);}
var PC={};
function ptAt(a,tq,tnow){if(a[0]==='g')return live(a);var key=a.join()+tq.toFixed(3);if(PC[key])return PC[key].clone();var r;
 if(a[0]==='m'){applyDog(tq);dog.root.updateMatrixWorld(true);r=live(a);applyDog(tnow);dog.root.updateMatrixWorld(true);}
 else{var n=a[1];applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);r=live(a);applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);}
 PC[key]=r.clone();return r;}
function place(obj,L,t){var s=L[0];for(var i=0;i<L.length;i++)if(t>=L[i][0])s=L[i];
 if(s[2]==='F'){var a=ptAt(s[3],s[0],t),b=ptAt(s[4],s[1],t),u=clamp((t-s[0])/(s[1]-s[0]),0,1);var top=Math.max(a.y,b.y)+s[5],m=a.clone().lerp(b,0.5);m.y=2*top-(a.y+b.y)/2;var v=1-u;
  obj.position.copy(a.clone().multiplyScalar(v*v).add(m.multiplyScalar(2*v*u)).add(b.clone().multiplyScalar(u*u)));obj.rotation.set(t*9,0,t*4);return;}
 var k=s[2][0];obj.position.copy(live(s[2]));
 if(k==='g'){obj.rotation.set(0,0.6,PI/2);}
 else if(k==='m'){obj.rotation.set(0,dog.root.rotation.y+PI/2,PI/2);}
 else{var y=KIDS[s[2][1]].root.rotation.y;obj.rotation.set(0.5,y,0,'YXZ');}}
EXTRA=function(t){place(BB,SB,t);place(BO,SO,t);};
BURST=[[T.YAY,[0.4,-2.4],1.8],[T.DANCE,[0,0.2],2.2],[T.DANCE+3,[0,0.2],2.2]];
BW=[['Corrida de revezamento!',3.2,4.6,kp('bia',2.9,0),1.1],['Preparar...',4.8,5.8,kp('duda',2.9,0),1],['Au!',5.95,6.6,dp(1.3,0),0.8],
 ['Ai! Tropecei!',8.0,9.2,kp('teo',1.6,0),1],['Valeu, Pipoca!',9.6,10.8,kp('duda',2.9,0),1],['O Pipoca chegou primeiro!',13.8,15.2,kp('leo',2.9,0),1.1],
 ['Revanche! Pipoca no meu time!',15.4,17.0,kp('teo',2.9,0),1.2],['Já!',19.7,20.4,kp('duda',2.9,0),0.8],['Corre, Pipoca!',24.8,26.0,kp('teo',0.6,0.5,1.5),1],
 ['Ganhamos!',27.5,28.7,kp('bia',2.9,0),1],['Ele parou pra cheirar a flor!',28.8,30.4,kp('duda',2.9,0),1.2],['Valeu, parceiro!',32.0,33.2,kp('teo',2.9,0),1],
 ['Você correria com o Pipoca?',50.5,54.5,kp('teo',2.9,0.4),1.3]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
var EXL=[[0,-3.3],[0,2.2],[-1.6,-0.5],[1.7,-0.5]];
function PANC(a0,a1,e0,e1,t0,t1,zm){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXL,zm);};}
var FL=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ARR,PANC(40,20,62,58,0,T.ARR)],[T.ARR,T.SET,PANC(20,-12,58,56,T.ARR,T.SET)],[T.SET,T.GO2,PANC(-12,15,56,66,T.SET,T.GO2)],[T.GO2,30.6,PANC(15,5,66,68,T.GO2,30.6)],
 [30.6,T.ROW+0.3,PANC(5,0,68,50,30.6,T.ROW+0.3)],[T.ROW+0.3,T.DANCE,function(t){return mixCam(frameC(ALL,0,50,46,0.12,[]),FL(),ez(lin(t,T.ROW+0.3,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[4.8,'tick'],[T.GO,'whistle'],[T.GO,'bark'],[T.TRIP,'whoosh'],[7.75,'thud'],[8.0,'laugh'],[8.6,'pop'],[T.H1,'pop'],[9.55,'pop'],[12.4,'ta'],[14.0,'laugh'],
 [17.4,'whoosh'],[19.7,'whistle'],[T.H2T,'pop'],[T.H2B,'pop'],[T.SNIFF+0.3,'sniff'],[T.LWIN,'ta'],[29.0,'laugh'],[32.0,'bark'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
