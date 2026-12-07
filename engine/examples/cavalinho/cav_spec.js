// ===== Cavalinho de Pau =====
makeBubs([['Corrida de cavalinho!',38],['Upa, upa!',70],['Au!',90],['Ops!',90],['Primeiro lugar!',52],['Derrubei o cone!',46],
 ['Agora é a nossa vez!',36],['Já!',96],['Cadê a cabeça?!',46],['Devolve, Pipoca!',44],['Ganhei!',72],['Meu cavalinho voltou!',34],
 ['O Pipoca vai na frente!',34],['Cavalgada!',56],['Iirrííí!',64],['Qual cavalinho é o seu?',34]]);
radio.visible=false;
var T={ARR:3.0,GO:6.0,KNOCK:8.8,BWIN:12.0,LARR:13.4,SET:14.5,GO2:18.0,POP:19.6,GRAB:21.6,LOOP:22.6,DWIN:24.8,STOP:26.2,BACK:27.1,ENT:30.8,GAL:32.4,GEND:38.4,YAY:38.7,DANCE:40.0,WAVE:55.5,END:60};
var END=T.END;
// ----- pista: cones + linha de largada -----
var XA=-1.1,XB=1.1,CZ=[1.2,-0.2,-1.6],ZE=-3.0;
function makeCone(){var g=new THREE.Group();g.rotation.order='YXZ';var c=new THREE.Mesh(new THREE.ConeGeometry(0.2,0.55,14),mat(0xff7a1a));c.position.y=0.32;c.castShadow=true;g.add(c);
 var s=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.135,0.09,14),mat(0xffffff));s.position.y=0.36;g.add(s);var b=box(0.42,0.05,0.42,0xff7a1a);b.position.y=0.025;g.add(b);scene.add(g);return g;}
var CONES=[];[XA,XB].forEach(function(x){CZ.concat([ZE]).forEach(function(z){var g=makeCone();g.position.set(x,0.06,z);CONES.push(g);});});
var KC=CONES[2];
(function(){var m=box(4.6,0.03,0.09,0xffffff);m.position.set(0,0.11,2.55);m.castShadow=false;scene.add(m);})();
// ----- cavalinhos de pau -----
var HC={leo:[0x8b5a2b,0x2b1a10,0xe0484f,0xc89a6a],bia:[0xf4f1e8,0xff6fa3,0x7aa7ff,0xffd6e2],teo:[0xffd23f,0xff7a1a,0x2f9e44,0xfff0b0],duda:[0x3a3f4a,0xf4f1e8,0xffd23f,0x6b7280]};
function horseHead(c){var g=new THREE.Group();
 var nk=box(0.4,0.8,0.42,c[0]);nk.position.set(0,0.35,0);g.add(nk);
 var hd=box(0.44,0.42,0.85,c[0]);hd.position.set(0,0.84,0.22);g.add(hd);
 var mz=box(0.4,0.32,0.24,c[3]);mz.position.set(0,0.78,0.74);g.add(mz);
 [-1,1].forEach(function(s){var n=box(0.07,0.07,0.03,0x2b2b3a);n.position.set(s*0.1,0.82,0.865);g.add(n);
  var ew=box(0.03,0.16,0.16,0xffffff);ew.position.set(s*0.225,0.94,0.26);g.add(ew);var ep=box(0.035,0.1,0.08,0x1d1d26);ep.position.set(s*0.235,0.93,0.29);g.add(ep);
  var ear=box(0.12,0.24,0.1,c[0]);ear.position.set(s*0.14,1.15,-0.06);g.add(ear);var ei=box(0.06,0.14,0.02,c[3]);ei.position.set(s*0.14,1.15,-0.005);g.add(ei);});
 for(var y=0.02;y<1.1;y+=0.15){var mn=box(0.16,0.17,0.16,c[1]);mn.position.set(0,y,-0.25);g.add(mn);}
 var fl=box(0.2,0.14,0.16,c[1]);fl.position.set(0,1.1,0.12);g.add(fl);
 var br=box(0.48,0.08,0.08,c[2]);br.position.set(0,0.8,0.55);g.add(br);var br2=box(0.48,0.36,0.06,c[2]);br2.position.set(0,0.82,0.42);br2.scale.set(1,1,1);br2.visible=false;g.add(br2);
 g.rotation.x=0.22;g.traverse(function(o){if(o.isMesh)o.castShadow=true;});return g;}
var TA=null,TH=null;
Object.keys(KIDS).forEach(function(n){var c=HC[n],g=new THREE.Group();var L=Math.hypot(1.75,2.7);
 var st=new THREE.Mesh(new THREE.CylinderGeometry(0.075,0.075,L+0.2,10),mat(c[2]));st.position.set(0,(0.15+1.9)/2,(-1.3+1.4)/2);st.rotation.x=Math.atan2(2.7,1.75);st.castShadow=true;g.add(st);
 var wh=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.1,14),mat(0x2b2b3a));wh.rotation.z=PI/2;wh.position.set(0,0.16,-1.3);g.add(wh);
 var hh=horseHead(c);hh.position.set(0,1.9,1.4);
 if(n==='teo'){TA=new THREE.Object3D();TA.position.copy(hh.position);TA.rotation.copy(hh.rotation);g.add(TA);TH=hh;scene.add(hh);}else g.add(hh);
 KIDS[n].root.add(g);});
// ----- ajudantes -----
var ARMS={aLx:-0.9,aRx:-0.9,aLz:0.3,aRz:-0.3,eL:-0.5,eR:-0.5};
function A_(o){var a={},k;for(k in ARMS)a[k]=ARMS[k];if(o)for(k in o)a[k]=o[k];return a;}
function STD(face,o){var s={pose:'none',face:face||'happy',A:A_()};if(o)for(var k in o)s[k]=o[k];return s;}
function G(face,hi){return function(t,u){var ph=t*12;var A=A_({lL:0.75*Math.sin(ph),lR:0.75*Math.sin(ph+1.0)});
 if(hi){A.aRx=-2.8;A.aRz=0.25+0.4*Math.sin(t*11);A.eR=-0.3;}return {pose:'none',face:face||'happy',y:0.16*Math.abs(Math.sin(ph)),pitch:0.1,A:A};};}
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
var LW1=[[13.6,14.9]],LW2=[[23.0,24.6]];
function lgw(base,W){return function(t,u){if(inW(t,W))return {pose:'laugh',face:'tongue',A:A_()};return typeof base==='function'?base(t,u):base;};}
var CLAP={pose:'clap',face:'happy',A:null};
function EL(th){return [2.6*Math.sin(th),-0.4+4.2*Math.cos(th)];}
function yawE(th){return Math.atan2(-2.6*Math.cos(th),4.2*Math.sin(th));}
var TH0={dog:-1.65,teo:-1.2,leo:-0.75,duda:-0.3,bia:0.15},DTH=-4.63,YF=64*PI/180;
var FIN={};Object.keys(TH0).forEach(function(n){FIN[n]=EL(TH0[n]+DTH);});
function galE(n,face){return cust(T.GAL,T.GEND,function(t){var u=ez(lin(t,T.GAL,T.GEND)),th=TH0[n]+DTH*u;var s=G(face||'happy',n==='duda'&&t>33.4&&t<34.9)(t);s.p=EL(th);s.yaw=yawE(th);
 var v=6*u*(1-u);s.y*=Math.min(1,v*1.3);return s;});}
function entE(n,from,t0,t1){var e=EL(TH0[n]);return [mv(t0,t1,[from,e],'walk',{face:'happy',A:A_()}),turnTo(t1,T.GAL,e,yawTo(from,e),yawE(TH0[n]),'none',STD('happy'))];}
var STY={leo:0,bia:3,teo:2,duda:1};
function tailK(n){var p=FIN[n];return [turnTo(T.GEND,T.GEND+0.5,p,yawE(TH0[n]+DTH),YF,'none',STD('happy')),
 cust(T.GEND+0.5,T.DANCE,function(t){return t<T.YAY?{p:p,yaw:YF,pose:'none',face:'happy',A:A_()}:{p:p,yaw:YF,pose:'cheer',face:'happy'};}),
 cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:p,yaw:YF,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:p,yaw:YF,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
var SA=[XA,3.0],SB=[XB,3.0],WT=[-2.8,2.2],WD=[2.8,2.2],DL=[-1.9,4.0],DB=[2.0,4.1];
var PA=[[-1.1,3.0],[-1.8,1.2],[-0.4,-0.2],[-1.8,-1.6],[-1.85,-3.0],[-1.1,-3.75],[-0.35,-3.0],[-0.35,3.0]];
var PB=[[1.1,3.0],[0.4,1.2],[1.8,-0.2],[0.4,-1.6],[0.35,-3.0],[1.1,-3.75],[1.85,-3.0],[1.85,3.0]];
function arrive(from,to,yaw,o){return [hold(0,0.2,from,yawTo(from,to),'none',STD('happy')),mv(0.2,2.6,[from,to],'none',G('happy')),turnTo(2.6,T.ARR,to,yawTo(from,to),yaw,'none',o||STD('happy'))];}
var READY={pose:'none',face:'focus',pitch:0.15,A:A_()};
// LÉO
var LK=[-1.55,-1.6],LKY=yawTo([-0.4,-0.2],LK);
TL.leo=arrive([-4.2,3.9],SA,PI).concat([hold(T.ARR,4.8,SA,PI,'none',STD('happy')),
 hold(4.8,T.GO,SA,PI,'none',function(t){return {face:'focus',pitch:0.1,y:0.12*Math.abs(Math.sin(t*9)),A:A_()};}),
 mv(T.GO,T.KNOCK,[SA,[-1.8,1.2],[-0.4,-0.2],LK],'none',G('focus')),
 cust(T.KNOCK,9.6,function(t,u){return {p:LK,yaw:LKY,pose:'none',face:'wow',roll:0.28*Math.sin((t-T.KNOCK)*14)*(1-u),A:A_()};}),
 mv(9.6,T.LARR,[LK,[-1.85,-3.0],[-1.1,-3.75],[-0.35,-3.0],[-0.35,3.0]],'none',G('focus')),
 turnTo(T.LARR,13.7,[-0.35,3.0],0,PI,'none',STD('happy')),
 hold(13.7,14.9,[-0.35,3.0],PI,'laugh',{face:'tongue',A:A_()}),
 mv(14.9,15.9,[[-0.35,3.0],DL],'walk',{face:'happy',A:A_()}),turnTo(15.9,16.2,DL,yawTo([-0.35,3.0],DL),PI,'none',STD('happy')),
 hold(16.2,T.ENT,DL,PI,'none',lgw(function(t){if(t>17.5&&t<18.4)return {pose:'none',face:'focus',A:A_({aRx:-2.8,aRz:0.2,eR:-0.2})};
  if(t>T.GO2&&t<26.5)return CLAP;return STD('happy');},LW2))],
 entE('leo',DL,T.ENT,32.0),[galE('leo')],tailK('leo'));
// BIA
TL.bia=arrive([4.2,3.9],SB,PI).concat([hold(T.ARR,4.8,SB,PI,'none',function(t){if(t>3.2&&t<4.6)return {pose:'none',face:'happy',A:A_({aRx:-2.8,aRz:0.3+0.3*Math.sin(t*10),eR:-0.2})};return STD('happy');}),
 hold(4.8,T.GO,SB,PI,'none',READY),mv(T.GO,T.BWIN,PB,'none',G('focus')),
 turnTo(T.BWIN,12.3,PB[7],0,PI,'none',STD('happy')),hold(12.3,13.6,PB[7],PI,'cheer',{face:'happy'}),
 hold(13.6,T.SET,PB[7],PI,'laugh',{face:'tongue',A:A_()}),
 mv(T.SET,15.3,[PB[7],DB],'walk',{face:'happy',A:A_()}),turnTo(15.3,15.6,DB,yawTo(PB[7],DB),PI,'none',STD('happy')),
 hold(15.6,T.ENT,DB,PI,'none',lgw(function(t){if(t>T.GO2&&t<25.0)return CLAP;if(t>29.2&&t<30.6)return {pose:'none',face:'happy',A:A_({aRx:-1.7,eR:-0.1,aRz:0})};return STD('happy');},LW2))],
 entE('bia',DB,T.ENT,32.0),[galE('bia')],tailK('bia'));
// TEO
var TP=[-1.45,0.85],TPY=yawTo([-1.8,1.2],TP),TE=[-2.15,0.4],LC=[-3.0,0.4],LR=0.85;
function lp(a){return [LC[0]+LR*Math.cos(a),LC[1]+LR*Math.sin(a)];}
function aD(t){return 11.0*(t-T.LOOP)/(T.STOP-T.LOOP);}
var TB=[-2.85,0.55],DS=lp(11.0),TBY=yawTo(TB,DS);
TL.teo=arrive([-4.6,0.6],WT,PI*0.85).concat([hold(T.ARR,15.3,WT,PI*0.85,'none',lgw(function(t){if(t>T.GO&&t<13.4)return CLAP;return STD('happy');},LW1)),
 mv(15.3,16.6,[WT,SA],'walk',{face:'happy',A:A_()}),turnTo(16.6,16.9,SA,yawTo(WT,SA),PI,'none',STD('happy')),hold(16.9,T.GO2,SA,PI,'none',READY),
 mv(T.GO2,T.POP,[SA,[-1.8,1.2],TP],'none',G('focus')),
 cust(T.POP,22.55,function(t){var s={p:TP,yaw:lerpAng(TPY,yawTo(TP,[-0.1,-0.5]),S(t,20.3,20.7)),pose:'none',face:'wow',A:A_({aLx:-0.3,aLz:-0.4})};
  if(t<20.2)s.y=hopAt(t,T.POP,0.4,0.15);if(t>21.6)s.yaw=lerpAng(s.yaw,yawTo(TP,TE),S(t,21.6,22.2));if(t>21.6)s.face='focus';return s;}),
 mv(22.55,23.12,[TP,TE],'none',G('focus')),
 cust(23.12,T.STOP,function(t){var a=aD(t)-1.6,s=G('focus',t>23.4&&t<24.8)(t);s.p=lp(a);s.yaw=Math.atan2(-Math.sin(a),Math.cos(a));return s;}),
 mv(T.STOP,26.9,[lp(9.4),TB],'walk',{face:'focus',A:A_()}),turnTo(26.9,27.0,TB,yawTo(lp(9.4),TB),TBY,'none',STD('focus')),
 cust(27.0,T.ENT,function(t){var k=Math.sin(PI*lin(t,27.0,27.7));var s={p:TB,yaw:TBY,pose:'none',face:'happy',pitch:0.35*k,A:A_({aLx:-0.9-0.5*k,aRx:-0.9-0.5*k})};
  if(t>27.7&&t<29.0){s.y=hopAt(t,27.8,0.45,0.2)+hopAt(t,28.4,0.45,0.2);s.A=A_({aRx:-2.8,aRz:0.3,eR:-0.2});}return s;})],
 entE('teo',TB,T.ENT,31.8),[galE('teo')],tailK('teo'));
// DUDA
TL.duda=arrive([4.6,0.6],WD,-PI*0.85).concat([hold(T.ARR,15.3,WD,-PI*0.85,'none',lgw(function(t){if(t>T.GO&&t<13.4)return CLAP;if(t>15.0)return {pose:'none',face:'happy',A:A_({aRx:-2.6,aRz:0.3,eR:-0.2})};return STD('happy');},LW1)),
 mv(15.3,16.6,[WD,SB],'walk',{face:'happy',A:A_()}),turnTo(16.6,16.9,SB,yawTo(WD,SB),PI,'none',STD('happy')),hold(16.9,T.GO2,SB,PI,'none',READY),
 mv(T.GO2,T.DWIN,PB,'none',G('focus')),turnTo(T.DWIN,25.1,PB[7],0,PI,'none',STD('happy')),
 hold(25.1,T.ENT,PB[7],PI,'none',function(t){if(t<26.4)return {pose:'cheer',face:'happy',y:hopAt(t,25.2,0.45,0.25)+hopAt(t,25.8,0.45,0.25)};if(t>26.4&&t<27.5)return {pose:'laugh',face:'tongue',A:A_()};return STD('happy');})],
 entE('duda',PB[7],T.ENT,32.0),[galE('duda')],tailK('duda'));
// ----- Pipoca -----
var JD=[0,3.7],GD=[-0.1,0.0];
DG=[hold(0,0.3,[0.3,6.2],PI,'stand'),mv(0.3,2.4,[[0.3,6.2],JD],'drun'),turnTo(2.4,2.7,JD,PI,PI,'sit'),
 hold(2.7,5.9,JD,PI,'sit',{tailF:24}),hold(5.9,6.6,JD,PI,'bark'),
 hold(6.6,T.BWIN,JD,PI,'sit',function(t){return {tailF:30,hz:0.25*Math.sin(t*3)};}),
 cust(T.BWIN,T.SET,function(t){var s={p:JD,yaw:PI,pose:'sit',tailF:34};if(t<12.8)s.pose='bark';if(t>13.6&&t<14.9){s.pose='hind';s.lift=S(t,13.6,13.9);s.wig=1;s.tailF=40;}return s;}),
 hold(T.SET,17.6,JD,PI,'sit',{tailF:24}),hold(17.6,18.3,JD,PI,'bark'),hold(18.3,20.4,JD,PI,'sit',function(t){return {tailF:30,hx:t>19.7?-0.2:0};}),
 mv(20.4,21.5,[JD,[0,0.6],GD],'drun',{tailF:40}),hold(21.5,21.75,GD,PI,'sniff'),
 mv(21.75,T.LOOP,[GD,[-1.1,-0.65],TE],'drun',{tailF:40,tailA:1.2}),
 cust(T.LOOP,T.STOP,function(t){var a=aD(t);return {p:lp(a),yaw:Math.atan2(-Math.sin(a),Math.cos(a)),pose:'drun',tailF:44,tailA:1.2};}),
 turnTo(T.STOP,26.6,DS,Math.atan2(-Math.sin(11.0),Math.cos(11.0)),yawTo(DS,TB),'stand'),
 hold(26.6,T.ENT,DS,yawTo(DS,TB),'stand',function(t){if(t>27.6&&t<29.2)return {pose:'hind',lift:S(t,27.6,27.9),wig:1,tailF:40};if(t>=29.2)return {pose:'sit',tailF:30};return {tailF:30};}),
 mv(T.ENT,31.4,[DS,EL(TH0.dog)],'dwalk'),turnTo(31.4,T.GAL,EL(TH0.dog),yawTo(DS,EL(TH0.dog)),yawE(TH0.dog),'stand'),
 cust(T.GAL,T.GEND,function(t){var u=ez(lin(t,T.GAL,T.GEND)),th=TH0.dog+DTH*u;return {p:EL(th),yaw:yawE(th),pose:u>0.02&&u<0.98?'drun':'stand',tailF:44,tailA:1.2};}),
 turnTo(T.GEND,T.GEND+0.5,FIN.dog,yawE(TH0.dog+DTH),YF,'stand'),hold(T.GEND+0.5,T.YAY,FIN.dog,YF,'sit'),hold(T.YAY,END+2,FIN.dog,YF,'party')];
// ----- cabeça do cavalinho do Teo (solta) -----
var _p=V(0,0,0),_q=new THREE.Quaternion(),_s=V(1,1,1);
function setAll(tq){Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,tq),tq);});applyDog(tq);scene.updateMatrixWorld(true);}
function ancW(){TA.updateMatrixWorld(true);TA.matrixWorld.decompose(_p,_q,_s);return {p:_p.clone(),q:_q.clone(),s:_s.x};}
function mouthW(){dog.head.updateMatrixWorld(true);var y=dog.root.rotation.y;var p=dog.head.localToWorld(V(0,-0.14,0.42));p.add(V(Math.cos(y),0,-Math.sin(y)).multiplyScalar(0.3));
 return {p:p,q:new THREE.Quaternion().setFromEuler(new THREE.Euler(0,y,PI/2,'YXZ')),s:KS};}
var HCA={};function at(fn,key,tq,tnow){if(!HCA[key]){setAll(tq);HCA[key]=fn();setAll(tnow);}return HCA[key];}
var GPW={p:V(-0.1,0.16,-0.95),q:new THREE.Quaternion().setFromEuler(new THREE.Euler(0,0.5,PI/2,'YXZ')),s:KS};
function putH(o){TH.position.copy(o.p);TH.quaternion.copy(o.q);TH.scale.setScalar(o.s);}
function flyH(a,b,u,h,spin){var p=a.p.clone().lerp(b.p,u);p.y+=h*4*u*(1-u);var q=a.q.clone().slerp(b.q,u);
 if(spin){q.multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(spin*Math.sin(PI*u),0,0)));}putH({p:p,q:q,s:KS});}
function headAt(t){if(t<T.POP){putH(ancW());return;}
 if(t<T.POP+0.6){flyH(at(ancW,'a',T.POP,t),GPW,lin(t,T.POP,T.POP+0.6),1.0,3.0);return;}
 if(t<T.GRAB){putH(GPW);return;}
 if(t<T.GRAB+0.15){flyH(GPW,mouthW(),lin(t,T.GRAB,T.GRAB+0.15),0.1,0);return;}
 if(t<T.BACK){putH(mouthW());return;}
 if(t<T.BACK+0.45){flyH(at(mouthW,'m',T.BACK,t),at(ancW,'b',T.BACK+0.45,t),lin(t,T.BACK,T.BACK+0.45),0.4,0);return;}
 putH(ancW());}
function coneAt(t){var u=S(t,T.KNOCK,T.KNOCK+0.35),b=t>T.KNOCK+0.35?0.18*Math.sin((t-T.KNOCK-0.35)*16)*Math.exp(-(t-T.KNOCK-0.35)*5):0;
 KC.rotation.set(PI/2*u-Math.abs(b),-2.356,0);KC.position.y=0.06+0.2*u;}
EXTRA=function(t){coneAt(t);headAt(t);};
BURST=[[T.YAY,[1.3,1.3],1.8],[T.DANCE,[1.3,1.3],2.2],[T.DANCE+3,[1.3,1.3],2.2]];
BW=[['Corrida de cavalinho!',3.2,4.6,kp('bia',2.9,0),1.1],['Upa, upa!',4.8,5.9,kp('leo',2.9,0),1],['Au!',5.95,6.6,dp(1.3,0),0.8],
 ['Ops!',9.0,10.2,kp('leo',2.9,0),0.9],['Primeiro lugar!',12.3,13.5,kp('bia',2.9,0),1],['Derrubei o cone!',13.7,14.9,kp('leo',2.9,0),1.1],
 ['Agora é a nossa vez!',15.0,16.4,kp('duda',2.9,0),1.1],['Já!',17.6,18.3,kp('leo',2.9,0),0.8],['Cadê a cabeça?!',20.0,21.5,kp('teo',2.9,0),1.1],
 ['Devolve, Pipoca!',23.4,24.8,kp('teo',2.9,0),1.1],['Ganhei!',25.1,26.3,kp('duda',2.9,0),1],['Meu cavalinho voltou!',27.8,29.1,kp('teo',2.9,0),1.1],
 ['O Pipoca vai na frente!',29.3,30.6,kp('bia',2.9,0),1.1],['Cavalgada!',30.7,31.9,kp('leo',2.9,0),1],['Iirrííí!',33.5,34.8,kp('duda',2.9,0),1],
 ['Qual cavalinho é o seu?',50.5,54.5,kp('bia',2.9,0),1.3]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
// ----- câmera -----
var EXL=[[0,-3.9],[0,3.3],[-1.9,0],[1.9,0]],EXC=EXL.concat([[-3.9,0.4],[-2.1,0.4]]),ELX=[[0,-4.7],[0,3.9],[-2.7,-0.4],[2.7,-0.4]];
function PANC(a0,a1,e0,e1,t0,t1,ex,zm){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.08,ex||EXL,zm);};}
var CL=function(){return frameC(ALL,228,48,46,0.1,[]);};
var WE=function(){return frameC(ALL,195,56,46,0.12,ELX);};
var FL=function(){return frameLow(ALL,64,18,50,0.06);};
SH=[[0,T.ARR,PANC(205,185,56,52,0,T.ARR)],[T.ARR,T.LARR,PANC(185,170,52,56,T.ARR,T.LARR)],[T.LARR,T.GO2,PANC(170,190,56,55,T.LARR,T.GO2)],
 [T.GO2,26.4,PANC(190,212,55,58,T.GO2,26.4,EXC)],[26.4,26.9,function(t){return mixCam(PANC(212,212,58,58,0,1,EXC)(t),CL(),ez(lin(t,26.4,26.9)));}],[26.9,29.3,CL],
 [29.3,T.GAL,function(t){return mixCam(CL(),WE(),ez(lin(t,29.3,T.GAL)));}],[T.GAL,T.GEND,WE],
 [T.GEND,T.DANCE,function(t){return mixCam(WE(),FL(),ez(lin(t,T.GEND,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.4,'bark'],[4.8,'tick'],[T.GO,'whistle'],[T.GO,'bark'],[T.KNOCK,'thud'],[9.0,'boing'],[T.BWIN,'ta'],[12.0,'bark'],[13.7,'laugh'],[T.LARR,'pop'],
 [17.6,'whistle'],[17.6,'bark'],[T.POP,'boing'],[T.POP+0.6,'thud'],[20.0,'neigh'],[T.GRAB,'pop'],[23.0,'laugh'],[T.DWIN,'ta'],[T.BACK+0.45,'pop'],[27.8,'bark'],
 [30.7,'neigh'],[33.5,'neigh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
T.GALW=[[0.2,2.6],[T.GO,T.LARR],[T.GO2,T.DWIN],[22.3,T.STOP],[T.GAL,T.GEND]];
