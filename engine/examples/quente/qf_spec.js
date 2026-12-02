// ===== Quente ou Frio =====
makeBubs([['Vou esconder a bolinha!',46],['Ninguém espia!',62],['Pronto! Procurem!',52],['Frio!',100],['Brrr!',100],['Gelado!',90],['Vazia!',96],
 ['Morno...',90],['Quente!',90],['Pelando!',90],['Pipoca!!',90],['Ele espiou!',66],['Agora o Pipoca esconde!',40],['Tava debaixo dele!',50],['Agora é sua vez de esconder!',36]]);
radio.visible=false;
var T={ARR:2.9,SHOW:3.0,COVER:4.8,LIFT:8.5,DROP:8.75,DOWN:9.1,GO:10.3,DASH:21.0,HIT:22.3,GRAB:23.0,RUNE:25.4,CALL:26.2,C2:27.6,U2:30.6,REV:36.9,YAY:37.0,ROW:40.6,WAVE:55.5,END:60};
var END=T.END;
var CX=[-1.7,-1.4],VS=[-0.2,-2.6],BK=[1.6,-1.6];
var L0=[-1.3,1.4],T0=[-0.1,1.6],B0=[1.1,1.4],DS0=[2.6,0.2],DGU=[2.8,0.3],DP0=[2.0,1.6];
var LV=[-0.8,-1.9],TC=[-1.05,-0.85],BB=[1.5,-0.85],B2=[0.65,0.2],D2=[1.5,0.95],DSIT=[-0.1,0.6],BALL2=[-0.1,0.3];
var FIN={teo:[-2.1,0.8],leo:[-0.75,1.0],bia:[0.75,1.0],duda:[2.1,0.8]},DF=[0,2.1];
var STY={leo:0,bia:3,teo:2,duda:1};
// ----- objetos -----
function mkBox(){var g=new THREE.Group();var b=box(0.72,0.62,0.72,0xc8935a);b.position.y=0.31;g.add(b);var tp=box(0.74,0.04,0.16,0xe8d7a8);tp.position.y=0.63;g.add(tp);
 var f1=box(0.72,0.05,0.3,0xb57f48);f1.position.set(0,0.63,0.36);f1.rotation.x=-0.6;g.add(f1);var f2=f1.clone();f2.position.z=-0.36;f2.rotation.x=0.6;g.add(f2);return g;}
var BOXG=mkBox();BOXG.position.set(CX[0],0,CX[1]);scene.add(BOXG);
var VASE=new THREE.Group();VASE.position.set(VS[0],0,VS[1]);scene.add(VASE);
(function(){var p=new THREE.Mesh(new THREE.CylinderGeometry(0.4,0.3,0.6,16),mat(0xd2693c));p.position.y=0.3;p.castShadow=true;VASE.add(p);
 var r=new THREE.Mesh(new THREE.CylinderGeometry(0.44,0.44,0.1,16),mat(0xb8562c));r.position.y=0.6;VASE.add(r);
 [[0,1.0,0,0.3,0.7],[-0.22,0.85,0.1,0.22,0.5],[0.2,0.9,-0.08,0.24,0.55],[0.05,0.8,0.22,0.2,0.4]].forEach(function(a,i){var l=box(a[3],a[4],a[3],i%2?0x3fb56c:0x2f9e5b);l.position.set(a[0],a[1],a[2]);VASE.add(l);});
 var fl=box(0.16,0.16,0.16,0xff5d8f);fl.position.set(0,1.4,0);VASE.add(fl);})();
var BUCK=new THREE.Group();scene.add(BUCK);
(function(){var c=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.34,0.5,18),mat(0x3f7fe0));c.castShadow=true;BUCK.add(c);
 var rim=new THREE.Mesh(new THREE.CylinderGeometry(0.36,0.36,0.06,18),mat(0x2f62b8));rim.position.y=-0.23;BUCK.add(rim);
 var h=new THREE.Mesh(new THREE.TorusGeometry(0.3,0.025,6,20,PI),mat(0xcfd6dd));h.position.y=-0.2;h.rotation.z=PI;BUCK.add(h);})();
var BALL=new THREE.Group();scene.add(BALL);
(function(){var s=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,12),mat(0xffd23f));s.castShadow=true;BALL.add(s);
 var st=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.03,6,20),mat(0xe0484f));st.rotation.x=1.2;BALL.add(st);})();
var BM=new THREE.Group();dog.head.add(BM);BM.position.set(0,-0.14,0.4);
(function(){var s=new THREE.Mesh(new THREE.SphereGeometry(0.15,16,12),mat(0xffd23f));BM.add(s);var st=new THREE.Mesh(new THREE.TorusGeometry(0.15,0.03,6,20),mat(0xe0484f));st.rotation.x=1.2;BM.add(st);})();
var _hp=new THREE.Vector3();function hand(n,s){var a=s>0?KIDS[n].aR:KIDS[n].aL;a.e.children[1].getWorldPosition(_hp);return _hp.clone();}
function hands(n){return hand(n,1).add(hand(n,-1)).multiplyScalar(0.5);}
// ----- poses -----
var COVER={aLx:-2.5,aRx:-2.5,aLz:0.55,aRz:-0.55,eL:-1.7,eR:-1.7,hx:0.15};
var POINT={aRx:-1.55,eR:-0.05,aRz:0.05,aLx:-0.2,eL:-0.3};
function shiver(t){return {pose:'none',roll:0.05*Math.sin(t*40),y:0.015*Math.abs(Math.sin(t*30)),A:{aLx:-1.3,aRx:-1.3,aLz:0.8,aRz:-0.8,eL:-1.9,eR:-1.9},face:'wow'};}
function fan(t){return {pose:'none',A:{aRx:-2.3,aRz:0.25+0.35*Math.sin(t*16),eR:-1.6,aLx:-0.2,eL:-0.3},face:'tongue',y:0.02*Math.abs(Math.sin(t*8))};}
function peek(k){return {pose:'none',pitch:0.38*k,A:{aLx:0.35*k,aRx:0.35*k,eL:-0.2,eR:-0.2,hx:0.25*k},face:'focus'};}
function bend(k){return {pose:'none',pitch:0.45*k,A:{aLx:-1.1*k,aRx:-1.1*k,aLz:0.25*k,aRz:-0.25*k,eL:-0.3,eR:-0.3},face:'focus'};}
function shrug(){return {pose:'none',A:{aLx:-0.5,aRx:-0.5,aLz:-0.9,aRz:0.9,eL:-0.8,eR:-0.8},face:'wow'};}
// st: p fixo, yaw (número ou alvo [x,z] ou função), extra (obj ou fn(t,u))
function st(t0,t1,p,y,ex){return cust(t0,t1,function(t,u){var yw=typeof y==='number'?y:(typeof y==='function'?y(t):yawTo(p,y));
 var s={p:p,yaw:yw,pose:'stand',face:'happy'};var e=typeof ex==='function'?ex(t,u):ex;if(e)for(var k in e)s[k]=e[k];return s;});}
function dpos(){var p=dog.root.position;return [p.x,p.z];}
function seeDog(p){return function(t){return yawTo(p,dogState(t).p);};}
function seeKid(p,n){return function(t){return yawTo(p,stateOf(n,t).p);};}
var LAUGH={pose:'laugh',face:'tongue'},CHEER={pose:'cheer',face:'happy'},WOW={pose:'stand',face:'wow'};
// foco de quem está assistindo na rodada 1
function act1(t){if(t<12.6)return 'leo';if(t<17.0)return 'teo';return 'bia';}
function watcher(p,self){return function(t){var n=act1(t);if(n===self)n='duda';return yawTo(p,stateOf(n,t).p);};}
function rowEnd(n,from,via){var c=[];var pts=[from].concat(via||[]).concat([FIN[n]]);c.push(mv(T.ROW,42.6,pts,'walk',{face:'happy'}));
 c.push(turnTo(42.6,42.9,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));
 c.push(cust(42.9,T.WAVE,function(t){var b=t*BPM/60;var s={p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};
  if(t>=49.0&&t<52.0&&n!=='bia'){s.pose='clap';}return s;}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function arrive(n,from,to){return [hold(0,0.2,from,yawTo(from,to),'stand'),mv(0.2,2.6,[from,to],'run',{face:'happy'}),turnTo(2.6,T.ARR,to,yawTo(from,to),0,'stand',{face:'happy'})];}
// ----- Léo -----
TL.leo=arrive('leo',[-4.5,4.0],L0).concat([st(T.ARR,4.6,L0,DS0),st(4.6,5.8,L0,0,{pose:'none',A:{aRx:-2.6,aRz:0.2,eR:-0.2,aLx:-0.2},face:'focus'}),
 st(5.8,T.GO,L0,0,{pose:'none',A:COVER,face:'idle'}),turnTo(T.GO,10.6,L0,0,yawTo(L0,LV),'stand'),mv(10.6,12.0,[L0,LV],'walk',{face:'happy'}),
 st(12.0,12.7,LV,VS,function(t,u){return peek(Math.sin(PI*u));}),st(12.7,14.2,LV,0.3,function(t){return shiver(t);}),
 st(14.2,T.DASH,LV,watcher(LV,'leo')),st(T.DASH,24.2,LV,seeDog(LV),WOW),st(24.2,T.CALL,LV,seeDog(LV),LAUGH),
 st(T.CALL,T.C2,LV,seeDog(LV),{pose:'none',A:POINT}),st(T.C2,T.U2,LV,0.2,{pose:'none',A:COVER,face:'idle'}),
 st(T.U2,31.0,LV,0.2),st(31.0,32.2,LV,VS,function(t,u){return peek(Math.sin(PI*u));}),st(32.2,T.REV,LV,seeDog(LV),function(t){return t<33.2?shrug():{};}),
 st(T.REV,38.6,LV,seeDog(LV),CHEER),st(38.6,T.ROW,LV,seeDog(LV),LAUGH)]).concat(rowEnd('leo',LV,[[-0.3,-0.8]]));
// ----- Teo -----
TL.teo=arrive('teo',[-1.5,5.2],T0).concat([st(T.ARR,T.COVER,T0,DS0),st(T.COVER,T.GO,T0,0,{pose:'none',A:COVER,face:'idle'}),
 st(T.GO,12.6,T0,seeKid(T0,'leo')),turnTo(12.6,12.9,T0,yawTo(T0,LV),yawTo(T0,TC),'stand'),mv(12.9,14.4,[T0,TC],'walk',{face:'happy'}),
 turnTo(14.4,14.7,TC,yawTo(T0,TC),yawTo(TC,CX),'stand',{face:'focus'}),
 st(14.7,15.2,TC,CX,function(t,u){return bend(S(u,0,1));}),
 st(15.2,15.8,TC,CX,function(t,u){var k=S(u,0,1);return {pose:'none',pitch:0.45*(1-k),A:{aLx:lerp(-1.1,-2.7,k),aRx:lerp(-1.1,-2.7,k),aLz:0.3,aRz:-0.3,eL:-0.2,eR:-0.2},face:'focus'};}),
 st(15.8,16.8,TC,CX,{pose:'none',A:{aLx:-2.7,aRx:-2.7,aLz:0.3,aRz:-0.3,eL:-0.2,eR:-0.2},face:'wow'}),
 st(16.8,17.4,TC,CX,function(t,u){var k=S(u,0,1);return {pose:'none',pitch:0.45*k,A:{aLx:lerp(-2.7,-1.1,k),aRx:lerp(-2.7,-1.1,k),aLz:0.3,aRz:-0.3,eL:-0.2,eR:-0.2},face:'focus'};}),
 st(17.4,18.4,TC,0.4,function(t){return shiver(t);}),st(18.4,T.DASH,TC,seeKid(TC,'bia')),st(T.DASH,24.0,TC,seeDog(TC),WOW),
 st(24.0,25.4,TC,seeDog(TC),{pose:'none',A:POINT,face:'tongue'}),st(25.4,T.C2,TC,seeDog(TC),LAUGH),st(T.C2,T.U2,TC,0.1,{pose:'none',A:COVER,face:'idle'}),
 st(T.U2,32.0,TC,0.1),st(32.0,33.4,TC,CX,function(t,u){return peek(Math.sin(PI*u));}),st(33.4,T.REV,TC,seeDog(TC),function(t){return t<34.4?shrug():{};}),
 st(T.REV,38.4,TC,seeDog(TC),CHEER),st(38.4,T.ROW,TC,seeDog(TC),LAUGH)]).concat(rowEnd('teo',TC,[]));
// ----- Bia -----
var BM1=[1.2,0.6],BM2=[1.35,-0.2];
TL.bia=arrive('bia',[3.2,5.0],B0).concat([st(T.ARR,T.COVER,B0,DS0),st(T.COVER,T.GO,B0,0,{pose:'none',A:COVER,face:'idle'}),
 st(T.GO,16.8,B0,function(t){return yawTo(B0,stateOf(t<12.6?'leo':'teo',t).p);}),turnTo(16.8,17.0,B0,yawTo(B0,TC),PI,'stand'),
 mv(17.0,17.7,[B0,BM1],'walk',{face:'focus'}),st(17.7,18.1,BM1,PI,{face:'focus'}),mv(18.1,18.6,[BM1,BM2],'walk',{face:'focus'}),
 st(18.6,19.9,BM2,PI-0.3,function(t){return fan(t);}),mv(19.9,20.5,[BM2,BB],'walk',{face:'focus'}),st(20.5,21.4,BB,BK,{face:'focus'}),
 st(21.4,T.HIT,BB,BK,function(t,u){return bend(S(u,0,0.6));}),
 st(T.HIT,24.2,BB,seeDog(BB),function(t,u){var k=1-S(t,T.HIT,T.HIT+0.3);var s=bend(k);s.face='wow';if(t>T.HIT+0.3){s.pose='none';s.A={aLx:-0.6,aRx:-0.6,aLz:-0.9,aRz:0.9,eL:-0.8,eR:-0.8};}return s;}),
 st(24.2,T.C2,BB,seeDog(BB),LAUGH),st(T.C2,T.U2,BB,-0.2,{pose:'none',A:COVER,face:'idle'}),st(T.U2,34.2,BB,function(t){return -0.2+0.6*Math.sin((t-T.U2)*1.5);},{face:'focus'}),
 mv(34.2,35.2,[BB,B2],'walk',{face:'focus'}),st(35.2,T.REV,B2,DSIT,function(t){return t>35.6?{pose:'none',A:POINT,face:'focus',pitch:0.1}:{face:'focus'};}),
 st(T.REV,38.6,B2,seeDog(B2),CHEER),st(38.6,T.ROW,B2,seeDog(B2),LAUGH)]).concat(rowEnd('bia',B2,[]));
// ----- Duda -----
var DC1=[-1.6,-0.75],DV1=[-0.2,-1.95],DB1=[1.6,-0.95];
function sneak(t,u){return {face:'tongue'};}
TL.duda=arrive('duda',[4.8,-2.6],DS0).concat([st(T.ARR,T.COVER,DS0,-0.5,function(t){return {pose:'none',face:'happy',A:{aRx:-2.8,aRz:0.15+0.12*Math.sin(t*6),eR:-0.15,aLx:-0.2,eL:-0.3},y:0.05*Math.abs(Math.sin(t*7))};}),
 mv(T.COVER,6.2,[DS0,[1.5,-0.3],[-1.0,-0.6],DC1],'run',{face:'tongue'}),st(6.2,6.7,DC1,PI,function(t,u){return bend(Math.sin(PI*u));}),
 mv(6.7,7.3,[DC1,DV1],'run',{face:'tongue'}),st(7.3,7.8,DV1,PI,function(t,u){return bend(Math.sin(PI*u));}),
 mv(7.8,8.4,[DV1,DB1],'run',{face:'tongue'}),turnTo(8.4,8.5,DB1,yawTo(DV1,DB1),PI,'stand',{face:'focus'}),
 st(8.5,9.3,DB1,PI,function(t,u){var s=bend(1);s.A.aLx=s.A.aRx=-1.3;return s;}),st(9.3,9.5,DB1,PI,function(t,u){return bend(1-u);}),
 mv(9.5,10.1,[DB1,DGU],'walk',{face:'happy'}),turnTo(10.1,10.3,DGU,yawTo(DB1,DGU),-1.2,'stand',{face:'happy'}),
 st(10.3,T.DASH,DGU,function(t){return yawTo(DGU,stateOf(act1(t),t).p);},function(t){var on=[[11.6,12.6],[14.6,15.6],[17.4,18.3],[18.6,19.6],[19.8,20.9]].some(function(w){return t>=w[0]&&t<w[1];});
  return on?{pose:'none',A:POINT,face:t>18.5?'wow':'tongue'}:{face:'happy'};}),
 st(T.DASH,24.2,DGU,seeDog(DGU),WOW),st(24.2,T.C2,DGU,seeDog(DGU),LAUGH),st(T.C2,T.U2,DGU,-0.7,{pose:'none',A:COVER,face:'idle'}),
 st(T.U2,33.0,DGU,-0.9,{face:'focus'}),mv(33.0,33.8,[DGU,D2],'walk',{face:'focus'}),st(33.8,T.REV,D2,DSIT,{face:'focus'}),
 st(T.REV,37.8,D2,seeDog(D2),CHEER),st(37.8,39.2,D2,BALL2,{pose:'none',A:POINT,face:'tongue'}),st(39.2,T.ROW,D2,seeDog(D2),LAUGH)]).concat(rowEnd('duda',D2,[]));
// ----- Pipoca -----
var PD1=[2.0,0.4],PD2=[2.5,-0.8],PH=[2.15,-2.15],PB=[-0.1,0.95],PR=[-0.1,1.3];
DG=[hold(0,0.3,[5.0,3.6],yawTo([5.0,3.6],DP0),'stand'),mv(0.3,2.6,[[5.0,3.6],DP0],'drun'),turnTo(2.6,2.9,DP0,yawTo([5.0,3.6],DP0),-0.6,'sit'),
 cust(2.9,T.COVER,function(t){return {p:DP0,yaw:yawTo(DP0,stateOf('duda',t).p),pose:'sit',tailF:24};}),
 cust(T.COVER,10.2,function(t){var d=stateOf('duda',t).p;return {p:DP0,yaw:clamp(yawTo(DP0,d),-2.9,-0.2),pose:'paw',pw:0.8,tailF:30};}),
 cust(10.2,T.DASH,function(t){return {p:DP0,yaw:yawTo(DP0,stateOf(act1(t),t).p),pose:'sit',tailF:t>19?34:22};}),
 mv(T.DASH,22.1,[DP0,PD1,PD2,[2.65,-1.8],PH],'drun'),turnTo(22.1,22.2,PH,PI,yawTo(PH,BK),'stand'),
 cust(22.2,22.6,function(t,u){var y=yawTo(PH,BK),k=Math.sin(PI*u);return {p:[PH[0]+Math.sin(y)*0.15*k,PH[1]+Math.cos(y)*0.15*k],yaw:y,pose:'stand',hx:0.4*k};}),
 cust(22.6,23.2,function(t,u){return {p:PH,yaw:yawTo(PH,BK),pose:'stand',hx:0.7*Math.sin(PI*u)};}),
 mv(23.2,T.RUNE,[PH,[2.7,-1.4],[2.2,-0.2],[1.7,0.9],[0.6,1.8],[-0.6,1.5],[-0.5,0.9],DSIT],'drun'),turnTo(T.RUNE,25.7,DSIT,PI,0,'stand'),hold(25.7,26.6,DSIT,0,'party'),hold(26.6,T.C2,DSIT,0,'stand'),
 cust(T.C2,28.3,function(t,u){return {p:DSIT,yaw:0,pose:'stand',hx:0.6*Math.sin(PI*u)};}),
 cust(28.3,29.3,function(t,u){return {p:DSIT,yaw:2*PI*ez(u),pose:'dwalk'};}),cust(29.3,29.6,function(t,u){return {p:DSIT,yaw:0,pose:'sit',y:0.08};}),
 cust(29.6,T.REV,function(t){var hot=t>34.0;return {p:DSIT,yaw:0.15*Math.sin(t*1.2),pose:'sit',y:0.08,tailF:hot?42:16,tailA:hot?1.1:0.5,hz:hot?0.12*Math.sin(t*9):0};}),
 mv(T.REV,37.5,[DSIT,PR],'dwalk'),turnTo(37.5,37.7,PR,0,0,'stand'),hold(37.7,38.8,PR,0,'party'),
 turnTo(38.8,39.2,PR,0,PI,'stand'),mv(39.2,39.5,[PR,PB],'dwalk'),cust(39.5,40.1,function(t,u){return {p:PB,yaw:PI,pose:'stand',hx:0.7*Math.sin(PI*u)};}),
 turnTo(40.1,T.ROW,PB,PI,0,'stand'),mv(T.ROW,41.8,[PB,DF],'dwalk'),hold(41.8,END+2,DF,0,'party')];
// ----- objetos no tempo -----
function arcP(a,b,u,h){return V(lerp(a[0],b[0],u),lerp(a[1],b[1],u)+h*4*u*(1-u),lerp(a[2],b[2],u));}
var BKL=[3.2,0.34,-3.1];
EXTRA=function(t){
 // caixa
 if(t>=15.2&&t<17.4){var h=hands('teo');var k=t<15.5?S(t,15.2,15.5):(t>17.1?1-S(t,17.1,17.4):1);
  BOXG.position.set(lerp(CX[0],h.x,k),lerp(0,h.y-0.2,k),lerp(CX[1],h.z,k));}else BOXG.position.set(CX[0],0,CX[1]);
 // balde
 BUCK.rotation.set(0,0,0);
 if(t<T.LIFT||(t>=T.DOWN&&t<T.HIT))BUCK.position.set(BK[0],0.25,BK[1]);
 else if(t<T.DOWN){var u=t<8.75?S(t,8.5,8.75):1-S(t,8.85,T.DOWN);BUCK.position.set(BK[0],0.25+0.45*u,BK[1]);}
 else if(t<22.95){var u2=lin(t,T.HIT,22.95);BUCK.position.copy(arcP([BK[0],0.25,BK[1]],BKL,u2,1.6));BUCK.rotation.set(-u2*5.5,0,u2*2.2);}
 else{BUCK.position.set(BKL[0],BKL[1],BKL[2]);BUCK.rotation.set(-PI/2,0,0.3);}
 // bolinha
 BM.visible=(t>=23.1&&t<28.0)||t>=39.8;BALL.visible=!BM.visible;BALL.rotation.set(0,0,0);
 if(t<T.DROP){var hb=hand('duda',1);if(t>=8.5){var r=S(t,8.5,T.DROP);BALL.position.set(lerp(hb.x,BK[0],r),lerp(hb.y+0.12,0.15,r),lerp(hb.z,BK[1],r));}else BALL.position.set(hb.x,hb.y+(t<T.COVER?0.18:0.05),hb.z);}
 else if(t<28.0)BALL.position.set(BK[0],0.15,BK[1]);
 else{var r2=S(t,28.0,28.25);var mp=V(dog.root.position.x,0.6,dog.root.position.z+0.5);BALL.position.set(lerp(mp.x,BALL2[0],r2),lerp(mp.y,0.15,r2),lerp(mp.z,BALL2[1],r2));}
 if(t>=38.2&&t<39.8){BALL.position.y=0.15+0.08*Math.abs(Math.sin(t*9));BALL.rotation.y=t*4;}
};
BURST=[[T.YAY,[-0.1,0.4],1.6],[T.ROW+2.3,[0,0.8],2.2],[T.ROW+4.6,[0,0.8],2.2]];
BW=[['Vou esconder a bolinha!',3.0,4.5,kp('duda',2.7,-0.3),1],['Ninguém espia!',4.6,5.8,kp('leo',2.7,0.3),1],['Pronto! Procurem!',9.7,10.9,kp('duda',2.7,-0.3),1],
 ['Frio!',11.6,12.6,kp('duda',2.7,0),1],['Brrr!',12.8,14.0,kp('leo',2.6,0),1],['Gelado!',14.6,15.6,kp('duda',2.7,0),1],['Vazia!',15.9,17.0,kp('teo',3.1,-0.3),1],
 ['Morno...',17.4,18.3,kp('duda',2.7,0),1],['Quente!',18.6,19.6,kp('duda',2.7,0),1],['Pelando!',19.8,20.9,kp('duda',2.7,0),1],['Pipoca!!',22.5,23.7,kp('bia',2.6,0),1],
 ['Ele espiou!',24.0,25.4,kp('teo',2.7,0),1],['Agora o Pipoca esconde!',26.2,27.6,kp('leo',2.7,0.3),1],
 ['Frio!',31.2,32.2,dp(1.3),0.9],['Gelado!',32.6,33.6,dp(1.3),0.9],['Quente!',34.0,35.0,dp(1.3),0.9],['Pelando!',35.3,36.4,dp(1.3),0.9],
 ['Tava debaixo dele!',37.8,39.2,kp('duda',2.7,0),1],['Agora é sua vez de esconder!',49.0,52.0,kp('bia',2.9,0),1]];
var OX=[CX,VS,BK,[1.6,-2.2],[-0.2,-3.0]];
function projR(c,pts){_cam.fov=c.fov;_cam.aspect=W/H;_cam.updateProjectionMatrix();_cam.position.set(c.pos[0],c.pos[1],c.pos[2]);_cam.lookAt(c.look[0],c.look[1],c.look[2]);_cam.updateMatrixWorld();
 var r={lo:1e9,hi:-1e9,lx:1e9,hx:-1e9};pts.forEach(function(q){var v=q.clone().project(_cam);r.lo=Math.min(r.lo,v.y);r.hi=Math.max(r.hi,v.y);r.lx=Math.min(r.lx,v.x);r.hx=Math.max(r.hx,v.x);});return r;}
function fit(c,tgt,sv,sh){var pts=[];ALL.forEach(function(n){var p=pos2(n);pts.push(V(p.x,0,p.z),V(p.x,n==='dog'?1.15:2.9,p.z));});
 for(var it=0;it<4;it++){var r=projR(c,pts);var P=V(c.pos[0],c.pos[1],c.pos[2]),Lk=V(c.look[0],c.look[1],c.look[2]);
  var D=P.distanceTo(Lk),tv=Math.tan(c.fov*PI/360),up=V(0,1,0).applyQuaternion(_cam.quaternion),rt=V(1,0,0).applyQuaternion(_cam.quaternion);
  var dy=((r.lo+r.hi)/2-tgt)*D*tv,dx=((r.lx+r.hx)/2)*D*tv*W/H;P.addScaledVector(up,dy);Lk.addScaledVector(up,dy);P.addScaledVector(rt,dx);Lk.addScaledVector(rt,dx);
  var k=clamp(Math.max((r.hi-r.lo)/sv,(r.hx-r.lx)/sh),0.6,1.4);if(it==3)k=1;var d=P.clone().sub(Lk).multiplyScalar(k);P.copy(Lk).add(d);
  c={pos:[P.x,P.y,P.z],look:[Lk.x,Lk.y,Lk.z],fov:c.fov};}
 return c;}
function CK(a0,a1,e0,e1,t0,t1,f){return function(t){var u=ez(lin(t,t0,t1));var c=frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),44,0.06,OX);
 return fit(c,-0.08,1.25*(f||1),1.6);};}
var FLW=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.SHOW,CK(-20,0,44,36,0,T.SHOW,0.8)],[T.SHOW,T.COVER,CK(0,10,36,36,T.SHOW,T.COVER)],[T.COVER,T.GO,CK(-15,15,44,40,T.COVER,T.GO)],
 [T.GO,17.0,CK(15,-20,40,36,T.GO,17.0)],[17.0,T.DASH,CK(-20,-10,36,34,17.0,T.DASH)],[T.DASH,T.CALL,CK(75,70,38,40,T.DASH,T.CALL)],
 [T.CALL,T.U2,CK(70,0,40,46,T.CALL,T.U2)],[T.U2,T.REV,CK(0,-15,46,40,T.U2,T.REV)],[T.REV,T.ROW,CK(-15,0,40,42,T.REV,T.ROW,0.78)],
 [T.ROW,42.9,function(t){return mixCam(CK(0,0,42,42,0,1,0.78)(t),FLW(),ez(lin(t,T.ROW,42.9)));}],[42.9,END+2,FLW]];
EV=[[2.6,'bark'],[3.0,'ta'],[T.COVER,'tiptoe'],[6.2,'hmm'],[7.3,'hmm'],[8.5,'lift'],[T.DOWN,'tok'],[9.7,'ta'],
 [11.6,'cold'],[12.8,'shiver'],[14.6,'cold2'],[15.3,'lift'],[15.9,'boing'],[17.4,'shiver'],[17.4,'warm'],[18.6,'hot'],[19.8,'boil'],
 [T.DASH,'whoosh'],[T.HIT,'bonk'],[22.95,'thud'],[23.0,'chomp'],[24.0,'laugh'],[25.0,'laugh'],[26.2,'ta'],[T.C2,'tiptoe2'],[28.3,'spin'],
 [31.2,'cold'],[32.6,'cold2'],[34.0,'warm'],[35.3,'boil'],[T.REV,'reveal'],[T.YAY,'confetti'],[38.4,'laugh'],[39.5,'chomp'],[T.ROW+2.3,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
