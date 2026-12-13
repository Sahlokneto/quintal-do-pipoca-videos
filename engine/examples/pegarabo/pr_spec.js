// ===== Pega-Rabo (vídeo 87) — forró de eco, tempos da transcrição =====
makeBubs([]);radio.visible=false;
var T={TUCK:5.0,RUN:12.3,CB:25.0,CL:28.0,STOP:30.3,SPIN:34.6,DIZZY:38.3,ROW:40.0,DANCE:41.0,WAVE:45.4,END:50};
var END=T.END;
var NM=['leo','bia','teo','duda'],CX=0,CZ=-0.3,RX=2.3,RZ=2.9,OM=1.0;
function EP(th,r){r=r||0;return [CX+(RX+r)*Math.cos(th),CZ+(RZ+r)*Math.sin(th)];}
function EY(th){return Math.atan2(RX*Math.sin(th),-RZ*Math.cos(th));} // direção de corrida (theta diminuindo)
var TH0={duda:200*PI/180,teo:235*PI/180,leo:305*PI/180,bia:340*PI/180};
function run(t){var d=Math.max(0,t-T.RUN);return OM*(d<0.6?d*d/1.2:d-0.3);}
function thK(n,t){return TH0[n]-run(t);}
var DOG0=[0,1.1];
// ----- fitinhas (rabinhos) -----
var RC={leo:0xffd23f,bia:0xa06bff,teo:0xff3b3b,duda:0x3b7bff},RB={};
NM.forEach(function(n){var g=new THREE.Group();g.rotation.order='YXZ';var r=box(0.16,0.75,0.05,RC[n]);r.position.y=-0.37;g.add(r);var k=box(0.2,0.08,0.08,RC[n]);g.add(k);scene.add(g);RB[n]=g;});
var CATCH={bia:T.CB,leo:T.CL},DROP=31.0;
var GR={bia:[-0.35,0.95,0.6],leo:[0.3,1.05,-0.5]}; // onde caem no chão [x,z,yaw]
function ribbons(t){NM.forEach(function(n){var g=RB[n],k=KIDS[n],s=stateOf(n,t);
 var w=k.root.localToWorld(V(0,1.3,-0.42)),yaw=k.root.rotation.y,sw=0.25+0.12*Math.sin(t*9+TH0[n]);
 var running=s.pose==='run';if(running)sw=1.05+0.2*Math.sin(t*14);if(s.wig)sw=0.35+0.45*Math.abs(Math.sin(t*PI*2));
 if(t<T.TUCK-0.6){var h=handR(n);g.position.copy(h);g.rotation.set(0.15*Math.sin(t*5),yaw,0);return;}
 if(t<T.TUCK){var h2=handR(n),u=ez(lin(t,T.TUCK-0.6,T.TUCK));g.position.copy(h2.lerp(w,u));g.rotation.set(0.2,yaw,0);return;}
 var c=CATCH[n];
 if(!c||t<c){g.position.copy(w);g.rotation.set(sw,yaw,s.wig?0.5*Math.sin(t*PI*2):0);return;}
 if(t<DROP){var m=dogPt(n==='bia'?-0.08:0.08,-0.12,0.42),u2=ez(lin(t,c,c+0.15));g.position.copy(w.lerp(m,u2));g.rotation.set(0.3+0.25*Math.sin(t*12),dog.root.rotation.y+(n==='bia'?0.4:-0.4),0);return;}
 var G=GR[n],u3=lin(t,DROP,DROP+0.35),m2=dogPt(0,-0.12,0.42);g.position.set(lerp(m2.x,G[0],u3),lerp(m2.y,0.1,u3),lerp(m2.z,G[1],u3));g.rotation.set(lerp(0.3,PI/2,u3),G[2],0);});}
// ----- crianças -----
var ROW={leo:[-0.75,-1.25],bia:[0.75,-1.25],teo:[-2.2,-0.95],duda:[2.2,-0.95]};
var HALF={leo:[-1.9,0.05],teo:[-1.05,-1.55],duda:[1.05,-1.55],bia:[1.9,0.05]};
var CEN=[0,0.25];
var GRAB=function(t){return {face:'focus',pitch:0.25,A:{aLx:-1.5,aRx:-1.5,aLz:0.15,aRz:-0.15,eL:-0.2,eR:-0.2},y:0.04*Math.abs(Math.sin(t*8))};};
var SCARE=function(t){return {face:'wow',y:0.03*Math.abs(Math.sin(t*20)),A:{aLx:-2.6,aRx:-2.6,aLz:-0.45,aRz:0.45,eL:-0.6,eR:-0.6}};};
var HEADS=function(t){return {face:'wow',A:{aLx:-2.9,aRx:-2.9,aLz:0.5,aRz:-0.5,eL:-2.0,eR:-2.0}};};
function chaseClip(n,t0,t1){return cust(t0,t1,function(t){var th=thK(n,t),p=EP(th),hop=(n==='bia'?0.45*(bump(t,17.25,17.75)+bump(t,19.25,19.75)):0);
 return {p:p,yaw:EY(th),pose:'run',y:hop,face:(t>16.1&&t<24)?'tongue':'happy'};});}
NM.forEach(function(n){var p0=EP(TH0[n]),o=trk(p0,yawTo(p0,DOG0)),yF=yawTo(p0,DOG0);
 o.act(0,3.9,'dance',{st:1,face:'happy'});
 o.turn(4.0,yF+PI);o.act(4.25,5.3,'none',function(t,u){return {face:'happy',A:{aLx:0.55,aRx:0.55,eL:-0.9,eR:-0.9}};});
 o.act(5.3,7.3,'stand',function(t){return {face:'tongue',A:{hy:0.6*Math.sin(t*3)}};});
 o.act(7.35,8.95,'none',function(t){var b=Math.sin(t*PI*2);return {face:'happy',wig:1,roll:0.16*b,y:0.06*Math.abs(b),A:{aLx:-0.3,aRx:-0.3,aLz:-0.4,aRz:0.4}};});
 o.turn(9.1,yF);o.act(9.35,12.2,'none',SCARE);
 var tEnd=CATCH[n]||T.STOP;o.wait(T.RUN);o.c.push(chaseClip(n,T.RUN,tEnd+0.05));o.t=tEnd+0.05;var pe=EP(thK(n,tEnd));o.p=pe;o.y=EY(thK(n,tEnd));
 if(CATCH[n]){var c=CATCH[n],th=thK(n,c),out=EP(th,1.2);var pin=EP(th),y0=EY(th);o.c.push(cust(c+0.05,c+0.55,function(t,u){return {p:L2(pin,out,1-(1-u)*(1-u)),yaw:y0,pose:'run',y:0.35*Math.sin(PI*u),face:'wow'};}));o.t=c+0.55;o.p=out;o.y=y0;o.turn(c+0.6,yawTo(out,EP(th)));o.act(c+0.9,c+2.2,'none',HEADS);o.act(c+2.2,T.STOP+0.4,'laugh',{face:'tongue'});}
 o.go(T.STOP+0.4,31.6,[HALF[n]],yawTo(HALF[n],CEN),'run');
 o.act(32.2,34.3,'none',GRAB);o.act(34.6,38.3,n==='leo'||n==='duda'?'laugh':'clap',{face:'tongue'});o.act(38.4,39.9,'dance',{st:0});
 o.go(39.9,T.DANCE-0.1,[ROW[n]],0,'run');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
function gapF(t){var K=[[13.0,1.4],[17.15,0.5],[17.7,0.5],[18.4,0.95],[19.15,0.5],[19.7,0.5],[20.6,0.95],[23.2,0.85],[T.CB,0.34]];
 if(t<=T.CB){for(var i=1;i<K.length;i++)if(t<=K[i][0]){var u=ez(lin(t,K[i-1][0],K[i][0]));return {ref:'bia',g:lerp(K[i-1][1],K[i][1],u)};}return {ref:'bia',g:K[0][1]};}
 var g0=thK('bia',T.CB)+0.34-thK('leo',T.CB);
 if(t<=T.CL)return {ref:'leo',g:lerp(g0,0.34,ez(lin(t,T.CB,T.CL)))};
 var g1=thK('leo',T.CL)+0.34-thK('teo',T.CL);return {ref:'teo',g:lerp(g1,1.1,ez(lin(t,T.CL,T.CL+1.5)))};}
function thD(t){var r=gapF(t);return thK(r.ref,t)+r.g;}
var LUNGE=function(t){return 0.5*(bump(t,17.1,17.6)+bump(t,19.1,19.6)+bump(t,24.7,25.1)+bump(t,27.7,28.1));};
var d=trk(DOG0,PI,{idle:'sit'});
d.act(7.35,8.95,'sit',function(t){return {hz:0.35*Math.sin(t*PI*2),tailF:30};});
d.c.push(mv(9.3,11.7,[DOG0,[0,0.55]],'sniff',{tailF:30,tailA:1.0}));d.t=11.7;d.p=[0,0.55];d.y=PI;
d.act(11.7,12.3,'bark');
d.c.push(cust(12.3,T.STOP,function(t){var th=thD(Math.max(t,13.0)),P=EP(th),lg=LUNGE(t);
 if(t<13.0){var u=ez(lin(t,12.3,13.0));return {p:L2([0,0.55],P,u),yaw:yawTo([0,0.55],P),pose:'drun',tailF:30};}
 return {p:P,yaw:EY(th),pose:'drun',y:0.3*lg,hx:-0.35*lg,tailF:30,tailA:1.0};}));
var pS=EP(thD(T.STOP));d.t=T.STOP;d.p=pS;d.y=EY(thD(T.STOP));
d.go(T.STOP,DROP,[CEN],0,'drun');d.act(DROP,34.5,'stand',function(t){return {hy:0.5*Math.sin(t*2.5),tailF:26,tailA:1.0};});
d.c.push(cust(T.SPIN,T.DIZZY,function(t){var k=t-T.SPIN,sp=k<0.5?k*k*11:(k-0.25)*11;return {p:CEN,yaw:-sp,pose:'drun',tailF:40,tailA:1.3};}));
d.c.push(cust(T.DIZZY,39.6,function(t){return {p:CEN,yaw:0,pose:'sit',roll:0.25*Math.sin(t*5),hz:0.3*Math.sin(t*4+1),tailF:6,tailA:0.3};}));
d.c.push(cust(39.6,END+2,function(t){return {p:CEN,yaw:0,pose:'party'};}));DG=d.c;
EXTRA=function(t){ribbons(t);};
BURST=[[T.DANCE,[0,-0.6],2.4],[T.DANCE+2.4,[0,-0.6],2.4]];
// ----- câmeras -----
function ptsP(P){var a=[];P.forEach(function(p){a=a.concat(ptsKid(p));});return a;}
var PFORM=ptsP(NM.map(function(n){return EP(TH0[n]);})).concat([V(0,0,1.6),V(-0.5,0,1.1),V(0.5,0,1.1)]);
var PRING=[];for(var i=0;i<12;i++){var q=EP(i*PI/6,0.6);PRING.push(V(q[0],0,q[1]),V(q[0],2.4,q[1]));}
var PRING2=[];for(var i=0;i<12;i++){var q=EP(i*PI/6,1.35);PRING2.push(V(q[0],0,q[1]),V(q[0],2.4,q[1]));}
var PCIR=ptsP(NM.map(function(n){return HALF[n];})).concat([V(0,0,0.9),V(-0.6,0,0.25),V(0.6,0,0.25)]);
var PFIN=ptsP(NM.map(function(n){return ROW[n];})).concat([V(0,0,0.9),V(-0.6,0,0.25),V(0.6,0,0.25)]);
function CA(P,a0,a1,e0,e1,t0,t1,tp){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.03,t:tp||0.2,b:0.05});};}
var FL=function(){return fit(PFIN,0,24,44,{l:0.03,t:0.36,b:0.05,low:1});};
SH=[[0,4.0,CA(PFORM,-10,0,34,30,0,4)],[4.0,9.2,CA(PFORM,0,12,24,26,4,9.2)],[9.2,12.3,CA(PFORM,28,18,36,34,9.2,12.3)],
 [12.3,18.2,CA(PRING,-15,5,46,42,12.3,18.2,0.12)],[18.2,24.2,CA(PRING,5,25,42,40,18.2,24.2,0.12)],[24.2,31.3,CA(PRING2,25,-5,40,40,24.2,30.4,0.1)],[31.3,32.3,function(t){return mixCam(CA(PRING2,-5,-5,40,40,0,1,0.1)(t),CA(PCIR,-8,-8,34,34,0,1)(t),ez(lin(t,31.3,32.3)));}],
 [32.3,34.5,CA(PCIR,-8,8,34,34,32.3,34.5)],[34.5,38.5,CA(PCIR,8,-6,44,40,34.5,38.5)],[38.5,T.ROW+0.3,CA(PCIR,-6,0,40,34,38.5,40.3)],
 [T.ROW+0.3,T.DANCE,function(t){return mixCam(CA(PCIR,0,0,34,34,0,1)(t),FL(),ez(lin(t,T.ROW+0.3,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[];
