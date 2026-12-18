// ===== Não Deixa o Balão Cair! — vídeo 103 (valsa, eco; tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var END=52,T={CATCH:34.45,TOSS:43.0,MANY:46.6,END:END},NM=['leo','bia','teo','duda'];
var P0={leo:[-1.95,0.5],bia:[-0.8,-1.3],teo:[0.8,-1.3],duda:[1.95,0.5]},CEN=[0,0.6],DG0=[0,1.45];
var BR=0.46;
function mkBal(c){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.SphereGeometry(BR,26,20),mat(c,{roughness:0.18}));m.scale.set(1,1.14,1);m.castShadow=true;g.add(m);
 var k=new THREE.Mesh(new THREE.ConeGeometry(0.09,0.13,10),mat(c));k.position.y=-BR*1.14-0.03;g.add(k);var h=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.75}));h.position.set(-0.17,0.24,0.36);h.scale.set(1,1.3,0.5);g.add(h);
 var s=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.5,6),mat(0xffffff));s.position.y=-BR*1.14-0.33;g.add(s);scene.add(g);return g;}
var BAL=mkBal(0xff3f6c);
// ----- trajetória: pontos de contato -----
function cp(n){var p=P0[n],d=Math.hypot(CEN[0]-p[0],CEN[1]-p[1]);return [p[0]+(CEN[0]-p[0])/d*0.3,3.0,p[1]+(CEN[1]-p[1])/d*0.3];}
var TOUCH=[['leo',7.3],['bia',9.3],['bia',11.3],['teo',13.0],['duda',14.0],['duda',15.0],['leo',18.4],['bia',20.4],['teo',22.4]];
var HOLD0=24.1,HOLD1=27.5;
function floatArc(a,b,t0,t1,t,h){var u=clamp((t-t0)/(t1-t0),0,1),e=u<0.5?0.5*Math.pow(2*u,0.75):1-0.5*Math.pow(2*(1-u),1.0);var y=lerp(a[1],b[1],u)+h*4*u*(1-u);return [lerp(a[0],b[0],e)+0.12*Math.sin((t-t0)*3)*Math.sin(PI*u),y,lerp(a[2],b[2],e)];}
function palm(t,tnow){return kidAt('pl','duda',t,tnow,handR);}
var FALL=[0,2.0,DG0[1]-0.15];
function balKnown(t){ // aproximação usada para o olhar
 if(t<7.3){var u=clamp(t/7.3,0,1),b=cp('leo');return [lerp(0.7,b[0],u)+0.5*Math.sin(t*1.5)*(1-u),lerp(7.2,b[1],Math.pow(u,0.8)),lerp(0,b[2],u)];}
 for(var i=0;i<TOUCH.length-1;i++){var A=TOUCH[i],B=TOUCH[i+1];if(t<B[1]){var d=B[1]-A[1];return floatArc(cp(A[0]),cp(B[0]),A[1],B[1],t,d>2.5?2.3:(d>1.5?1.5:0.9));}}
 var q=[P0.duda[0]-0.55,2.15,P0.duda[1]+0.45];
 if(t<HOLD0)return floatArc(cp('teo'),q,22.4,HOLD0,t,1.2);
 if(t<HOLD1)return q;
 if(t<29.2){var u=lin(t,HOLD1,29.2);return [lerp(q[0],0.4,u),lerp(q[1],6.6,1-Math.pow(1-u,2)),lerp(q[2],0.2,u)];}
 if(t<T.CATCH){var u=lin(t,29.2,T.CATCH),yy=lerp(6.6,FALL[1],Math.pow(u,1.15));return [lerp(0.4,0,u)+0.75*Math.sin((t-29.2)*2.1)*(1-u)*Math.min(1,u*5),yy,lerp(0.2,FALL[2],u)];}
 if(t<T.TOSS)return [0,2.0,DG0[1]];
 return null;}
// ----- crianças -----
function gaze(n,t){var b=balKnown(t)||[0,5.5,0.3],p=P0[n],dy=b[1]-2.0,r=Math.hypot(b[0]-p[0],b[2]-p[1]);var yw=yawTo(p,[b[0],b[2]]);if(r<0.5)yw=yawTo(p,CEN);
 var y0=yawTo(p,[0,2.2]);var dd=((yw-y0+PI)%(2*PI)+2*PI)%(2*PI)-PI;return {yaw:y0+clamp(dd,-0.6,0.6),hx:-clamp(Math.atan2(dy,Math.max(0.8,r))*0.6,-0.1,0.62)};}
function base(n,t){var g=gaze(n,t),b=t*BPM/60/3*PI,k=0;var s={p:P0[n],yaw:g.yaw,pose:'none',face:'happy',roll:0.06*Math.sin(b),y:0.03*Math.abs(Math.sin(b)),A:{hx:g.hx,aLx:-0.7,aRx:-0.7,aLz:-0.25+0.1*Math.sin(b),aRz:0.25+0.1*Math.sin(b),eL:-0.9,eR:-0.9}};
 TOUCH.forEach(function(q){if(q[0]!==n)return;var r=1-Math.abs(t-q[1])/0.55;if(r>0)k=Math.max(k,ez(Math.min(1,r*1.6)));});
 if(k>0){s.A.aLx=lerp(s.A.aLx,-2.95,k);s.A.aRx=lerp(s.A.aRx,-2.95,k);s.A.aLz=lerp(s.A.aLz,0.22,k);s.A.aRz=lerp(s.A.aRz,-0.22,k);s.A.eL=s.A.eR=lerp(-0.9,-0.1,k);s.y+=0.2*k;s.face='wow';}
 return s;}
function palmPose(t){var s=base('duda',t),b=t*BPM/60/3*PI,k=ez(lin(t,23.2,23.9))*(1-ez(lin(t,27.8,28.3))),up=ez(lin(t,27.2,27.5));s.yaw=lerpAng(s.yaw,-0.35,k);s.A.aRx=lerp(s.A.aRx,-1.75-1.0*up,k);s.A.eR=lerp(s.A.eR,-0.1,k);s.A.aRz=lerp(s.A.aRz,-0.15,k);s.A.hx=lerp(s.A.hx,-0.1,k);s.A.hy=-0.2*k;s.roll*=1-k;s.y+=0.05*k*Math.abs(Math.sin(b));s.face=t>24?'tongue':s.face;return s;}
function scared(n){return function(t){var s=base(n,t),k=S(t,31.2,31.8);s.face=t>30.2?'wow':'happy';s.A.aLx=lerp(s.A.aLx,-2.2,k)+0.25*k*Math.sin(t*12);s.A.aRx=lerp(s.A.aRx,-2.2,k)-0.25*k*Math.sin(t*12);s.A.aLz=lerp(s.A.aLz,0.1,k);s.A.aRz=lerp(s.A.aRz,-0.1,k);s.A.eL=s.A.eR=lerp(-0.9,-0.5,k);
  s.p=L2(P0[n],[P0[n][0]*0.88,P0[n][1]+0.1],k);return s;};}
var P1={};NM.forEach(function(n){P1[n]=[P0[n][0]*0.88,P0[n][1]+0.1];});
NM.forEach(function(n,i){var c=TL[n]=[];
 c.push(cust(0,5.6,function(t){var s=base(n,t);s.face=t<2.6?'wow':'happy';var q=S(t,3.4,3.8)*(1-S(t,5.1,5.6));s.A.aLx=lerp(s.A.aLx,-2.6,q);s.A.aRx=lerp(s.A.aRx,-2.6,q);s.A.eL=s.A.eR=lerp(-0.9,-0.2,q);s.y+=0.12*q*Math.abs(Math.sin(t*6+i));return s;}));
 c.push(cust(5.6,HOLD1+0.8,function(t){if(n==='duda'&&t>23.2)return palmPose(t);var s=base(n,t);
  if(t>24.6&&n!=='duda'){s.pose='clap';s.A={hx:-0.05};}
  // refrão: braços balançando no ar
  var q=S(t,15.8,16.6)*(1-S(t,23,24)),tk=0;TOUCH.forEach(function(v){if(v[0]===n)tk=Math.max(tk,1-Math.abs(t-v[1])/0.6);});q*=1-clamp(tk*1.5,0,1);var b=t*BPM/60/3*PI;
  if(q>0){s.A.aLx=lerp(s.A.aLx,-2.7,q);s.A.aRx=lerp(s.A.aRx,-2.7,q);s.A.aLz=lerp(s.A.aLz,0.45*Math.sin(b)-0.1,q);s.A.aRz=lerp(s.A.aRz,0.45*Math.sin(b)+0.1,q);s.A.eL=s.A.eR=lerp(-0.9,-0.2,q);s.roll+=0.08*q*Math.sin(b);}
  return s;}));
 c.push(cust(HOLD1+0.8,T.CATCH,function(t){if(n==='duda'&&t<28.4)return palmPose(t);return scared(n)(t);}));
 c.push(cust(T.CATCH,36.5,function(t){var k=lin(t,T.CATCH,T.CATCH+0.4);return {p:P1[n],yaw:yawTo(P1[n],[0,2.6]),pose:'cheer',face:t<35?'wow':'happy',y:0.12*Math.abs(Math.sin(t*8+i))*k};}));
 c.push(cust(36.5,T.TOSS,function(t){var dp=clipAt(DG,t).p;return {p:P1[n],yaw:yawTo(P1[n],[dp[0],dp[1]+0.9]),pose:(Math.floor((t-36.5)/2)+i)%2?'clap':'dance',st:1,face:(Math.floor(t)%3)?'happy':'tongue',A:{hx:0.1}};}));
 c.push(cust(T.TOSS,47.4,function(t){var b=t*BPM/60/3*PI,k=S(t,T.TOSS,T.TOSS+0.5);return {p:P1[n],yaw:lerpAng(yawTo(P1[n],[0,2.6]),yawTo(P1[n],[0,6]),k),pose:'none',face:t>46.4?'wow':'happy',roll:0.12*Math.sin(b),y:0.06*Math.abs(Math.sin(b)),A:{hx:-0.35*k,aLx:-2.7,aRx:-2.7,aLz:0.45*Math.sin(b)-0.1,aRz:0.45*Math.sin(b)+0.1,eL:-0.2,eR:-0.2}};}));
 c.push(cust(47.4,END+2,function(t){return {p:P1[n],yaw:lerpAng(yawTo(P1[n],[0,6]),0,lin(t,47.4,47.8)),pose:'wave',b:t*BPM/60/1.5+(i%2)*0.5,face:(Math.floor(t)%3)?'happy':'tongue'};}));});
// ----- Pipoca: tenta pegar o balão e não alcança -----
var d=trk(DG0,0,{idle:'sit'});
function look(a,b){d.c.push(cust(d.t,b,function(t){var q=balKnown(t);var yw=clamp(yawTo(DG0,[q[0],q[2]+3.6])*1.0,-0.9,0.9);return {p:DG0,yaw:yw,pose:'sit',hx:-0.35,tailF:24,tailA:0.9};}));d.t=b;}
function leap(t0){look(0,t0);d.c.push(cust(t0,t0+0.75,function(t,u){var s=Math.sin(PI*u);return {p:DG0,yaw:0.0,pose:'stand',y:1.0*s,pitch:-0.5*s,legs:[-1.2*s,-1.2*s,0.8*s,0.8*s],hx:-0.3,tailA:1.2,tailF:40};}));d.t=t0+0.75;}
[2.9,4.6,7.9,9.8,11.9,14.4,17.0,19.4,21.4,28.9].forEach(leap);look(0,32.9);
d.c.push(cust(32.9,33.9,function(t,u){return {p:DG0,yaw:0,pose:'sit',hx:-0.5,y:0.02*Math.sin(t*40),hz:0.2*Math.sin(t*20),tailF:50,tailA:1.2};}));
d.c.push(cust(33.9,36.6,function(t){return {p:DG0,yaw:0,pose:'hind',lift:0.8*back(lin(t,33.9,34.4)),hx:0.75,wig:0.25,tailF:40,tailA:1.1};}));
// desfile em roda equilibrando o balão
function loopP(u){var a=2*PI*u;return [0.6*Math.sin(a),0.85+0.6*Math.cos(a)];}
d.c.push(cust(36.6,41.2,function(t){var u=ez(lin(t,36.6,41.2))*0.5+lin(t,36.6,41.2)*0.5,p=loopP(u),q=loopP(u+0.01),k=S(t,36.6,37.1)*(1-S(t,40.8,41.2));var yw=lerpAng(0,yawTo(p,q),k);
 return {p:p,yaw:yw,pose:'hind',lift:0.8,hx:0.75,wig:0.55,tailF:40,tailA:1.1};}));
d.c.push(cust(41.2,T.TOSS-0.35,function(t){return {p:DG0,yaw:0,pose:'hind',lift:0.8,hx:0.75,wig:0.3,tailF:44,tailA:1.2};}));
d.c.push(cust(T.TOSS-0.35,T.TOSS+0.5,function(t){var k=Math.sin(PI*lin(t,T.TOSS-0.35,T.TOSS+0.45));return {p:DG0,yaw:0,pose:'hind',lift:0.8,hx:0.75-0.6*k,y:0.35*Math.max(0,Math.sin(PI*lin(t,T.TOSS-0.1,T.TOSS+0.5))),tailF:40};}));
d.c.push(cust(T.TOSS+0.5,END+2,function(t){var b=Math.abs(Math.sin(t*BPM/60/3*PI));return {p:DG0,yaw:0.25*Math.sin(t*2),pose:t<47.4?'sit':'party',hx:t<47.4?-0.45:0,y:t<47.4?0.1*b:0,tailF:34,tailA:1.1};}));DG=d.c;
// ----- balões -----
function nose(){var q=dogPt(0,0.0,0.3);q.y+=0.06;return q;}
var _nc={};function noseAt(tq,tnow){if(!_nc[tq]){applyDog(tq);dog.root.updateMatrixWorld(true);_nc[tq]=nose();applyDog(tnow);dog.root.updateMatrixWorld(true);}return _nc[tq].clone();}
var OFFN=BR*1.14+0.06,OFFD=BR*1.14*0.78+0.12;
function balPos(t){if(t>=HOLD0&&t<HOLD1){var h=handR('duda');return [h.x,h.y+OFFN+0.1,h.z];}
 if(t>=22.4&&t<HOLD0){var h0=palm(HOLD0,t);return floatArc(cp('teo'),[h0.x,h0.y+OFFN+0.1,h0.z],22.4,HOLD0,t,1.2);}
 if(t>=HOLD1&&t<29.2){var h1=palm(HOLD1,t),u=lin(t,HOLD1,29.2);return [lerp(h1.x,0.4,u),lerp(h1.y+OFFN+0.1,6.6,1-Math.pow(1-u,2)),lerp(h1.z,0.2,u)];}
 if(t>=29.2&&t<T.CATCH){var b=balKnown(t),nz=noseAt(T.CATCH,t),u=lin(t,29.2,T.CATCH);return [b[0]+nz.x*u,b[1]+(nz.y+OFFD-FALL[1])*u,b[2]+(nz.z-FALL[2])*u];}
 if(t>=T.CATCH&&t<T.TOSS){var n=nose();return [n.x+0.03*Math.sin(t*7),n.y+OFFD,n.z];}
 if(t>=T.TOSS){var n0=noseAt(T.TOSS,t),u=t-T.TOSS;return [n0.x+0.5*Math.sin(u*0.9),n0.y+OFFD+1.15*u+0.6*(1-Math.exp(-3*u)),n0.z-0.45*u];}
 return balKnown(t);}
var MB=[],MC=[0xff9f1c,0x7aa7ff,0x5bd6a4,0xffd23f,0xc39bff,0xff5d8f,0x4fc3f7];
for(var i=0;i<34;i++){var g=mkBal(MC[i%7]);g.visible=false;g.children[0].castShadow=false;MB.push(g);}
EXTRA=function(t){var b=balPos(t);BAL.position.set(b[0],b[1],b[2]);BAL.rotation.set(0,t*0.5,0.14*Math.sin(t*2.6));
 var sq=0;TOUCH.forEach(function(q){sq=Math.max(sq,1-Math.abs(t-q[1]-0.05)/0.14);});sq=Math.max(sq,1-Math.abs(t-T.CATCH-0.05)/0.2,0);var bk=1-0.22*S(t,32.5,T.CATCH)*(1-S(t,T.TOSS,T.TOSS+1.5));BAL.scale.set((1+0.16*sq)*bk,(1-0.2*sq)*bk,(1+0.16*sq)*bk);
 MB.forEach(function(g,i){var t0=T.MANY-0.5+rnd(i+3)*3.4,u=t-t0;if(u<0){g.visible=false;return;}var a=rnd(i+40),x=-4.6+9.2*((i*0.618)%1),z=-2.6-4.2*a;g.visible=true;g.scale.setScalar(1.0+0.5*a);g.position.set(x+0.25*Math.sin(t*1.3+i),-0.4+1.5*u,z);g.rotation.z=0.12*Math.sin(t*2+i);});};
BURST=[[T.CATCH+0.1,[0,1.2],2.4],[47.2,[0,0.6],2.6]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.65,0,p[1]-0.4),V(p[0]+0.65,0,p[1]+0.4),V(p[0]-0.65,0,p[1]+0.4),V(p[0]+0.65,0,p[1]-0.4),V(p[0]-0.45,h||2.7,p[1]),V(p[0]+0.45,h||2.7,p[1])];}
var PKI=PK(P0.leo).concat(PK(P0.bia),PK(P0.teo),PK(P0.duda),PK(DG0,1.2)),PUP=PKI.concat([V(-1.8,5.0,0.3),V(1.8,5.0,0.3)]),PHI=PKI.concat([V(0,7.2,0.2)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.19,b:0.07,low:1});};}
var MH={l:0.03,t:0.16,b:0.07,low:1};
function MIXF(A,B,a,b){return function(t){return mixCam(A(t),B(t),ez(lin(t,a,b)));};}
var FL=function(){return fit(PKI,0,16,44,{l:0.04,t:0.37,b:0.06,low:1});};
SH=[[0,5.8,MIXF(CA(-14,-6,8,10,0,5.8,PHI,MH),CA(-14,-4,16,16,0,5.8,PUP),1.6,5.0)],[5.8,10.4,CA(-20,-6,18,14,5.8,10.4,PUP)],[10.4,15.9,CA(8,20,14,18,10.4,15.9,PUP)],[15.9,20.4,CA(0,-16,28,20,15.9,20.4,PUP)],[20.4,24.0,CA(16,4,16,14,20.4,24.0,PUP)],
 [24.0,27.3,CA(-12,-20,20,18,24.0,27.3,PKI.concat([V(1.4,3.4,0.9),V(3.0,3.4,0.9),V(3.0,2,0.9)]))],[27.3,34.2,MIXF(CA(0,0,8,8,0,1,PHI,MH),CA(0,10,14,16,30.5,34.2,PUP),30.2,33.4)],[34.2,36.6,CA(-8,-2,9,7,34.2,36.6,PKI.concat([V(0,2.9,1.3)]))],
 [36.6,39.4,CA(16,8,14,10,36.6,39.4,PKI)],[39.4,43.0,CA(-16,-4,10,8,39.4,43.0,PKI)],[43.0,46.2,CA(0,0,14,14,43,46,PUP)],[46.2,47.3,MIXF(CA(0,0,14,14,0,1,PUP),FL,46.2,47.3)],[47.3,END+2,FL]];
EV=[];
