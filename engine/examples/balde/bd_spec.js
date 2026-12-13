// ===== Bola no Balde (vídeo 88) — bluegrass, história cantada, tempos da transcrição =====
makeBubs([]);radio.visible=false;
var T={DRAW0:4.6,DRAW1:6.5,STEAL:21.9,RUNA:23.1,IDEA:24.96,DROPB:25.6,GRAB:26.6,HOLD:29.0,YAY:38.0,DANCE:38.4,WAVE:40.5,END:45};
var END=T.END;
var NM=['leo','bia','teo','duda'],LX={leo:-2.1,bia:-0.7,teo:0.7,duda:2.1},LZ=-2.4,BACK=-3.2,LINEZ=-1.6;
var BK=[0,1.5],D0=[1.35,1.6];
// ----- linha de giz -----
var chalk=box(1,0.02,0.09,0xffffff);chalk.castShadow=false;scene.add(chalk);
var chalkStick=box(0.07,0.07,0.2,0xffffff);scene.add(chalkStick);
// ----- balde -----
var bucket=new THREE.Group();scene.add(bucket);
(function(){var m=new THREE.MeshStandardMaterial({color:col(0x3b8cff),roughness:0.4,side:THREE.DoubleSide});var c=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.26,0.42,24,1,true),m);c.position.y=0.21;c.castShadow=true;bucket.add(c);
 var b=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.26,0.02,24),mat(0x2a6fd6));b.position.y=0.01;bucket.add(b);
 var r=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.035,8,28),mat(0xffd23f));r.rotation.x=PI/2;r.position.y=0.42;bucket.add(r);
 var h=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.02,6,20,PI),mat(0xdddddd));h.position.y=0.42;bucket.add(h);})();
// ----- bolas e arremessos -----
var BCOL=[0xff5d5d,0xffd23f,0x5bd6a4,0xff8fbf,0x7aa7ff,0xffa53a,0xb388ff];
// [criança, t arremesso, t chegada, modo (B=balde no chão, M=erra, C=Pipoca pega na boca, D=balde na boca do Pipoca), altura]
var TH=[['bia',8.45,9.25,'B',1.6],['teo',10.2,11.0,'M',1.5],['leo',12.45,13.26,'B',1.6],['duda',14.55,15.34,'B',1.6],['teo',16.95,18.6,'B',4.2],
 ['bia',18.9,19.6,'B',1.5],['leo',19.3,20.0,'B',1.5],['duda',19.8,20.5,'B',1.5],['teo',21.0,21.9,'C',1.7],
 ['duda',29.1,29.84,'D',1.5],['teo',31.15,31.9,'D',1.5],['leo',33.45,35.4,'D',4.8],['bia',35.45,36.16,'D',1.4],['teo',35.85,36.54,'D',1.4],['duda',36.3,37.04,'D',1.4]];
var BALL=TH.map(function(x,i){var m=new THREE.Mesh(new THREE.SphereGeometry(0.16,16,12),mat(BCOL[i%7]));m.castShadow=true;scene.add(m);return m;});
var MISS=[1.05,0.75],RUNB=[0.5,0.45]; // onde a bola errada para / onde o Pipoca larga a bola roubada
function bucketTop(){return bucket.position.clone().add(V(0,0.4,0));}
function mouth(){return dogPt(0,-0.12,0.44);}
function balls(t){TH.forEach(function(b,i){var m=BALL[i],n=b[0],t0=b[1],t1=b[2],md=b[3];m.visible=false;m.scale.setScalar(1);
 if(t<t0-0.8)return;
 if(t<t0){m.visible=true;m.position.copy(handR(n));m.scale.setScalar(Math.max(0.01,back(lin(t,t0-0.8,t0-0.5))));return;}
 var s=kidAt('h',n,t0,t,handR),tgt=md==='B'?V(BK[0],0.45,BK[1]):md==='M'?V(MISS[0],0.16,MISS[1]):md==='C'?V(0.7,1.05,0.75):V(0,0.6,0.3);
 if(t<t1){var u=lin(t,t0,t1),p=s.clone().lerp(tgt,u);p.y+=b[4]*4*u*(1-u);
  if(md==='D'||md==='C'){var live=md==='D'?bucketTop():mouth(),w=S(u,0.55,1);p.lerp(live,w);}
  m.visible=true;m.position.copy(p);return;}
 if(md==='B'||md==='D'){if(t<t1+0.12){m.visible=true;m.position.copy(md==='B'?V(BK[0],0.35,BK[1]):bucketTop().add(V(0,-0.1,0)));}return;}
 if(md==='M'){var u2=lin(t,t1,t1+0.9);m.visible=true;m.position.set(lerp(MISS[0],1.75,ez(u2)),0.16+0.4*Math.abs(Math.sin(PI*2*u2))*(1-u2),lerp(MISS[1],0.95,ez(u2)));return;}
 if(md==='C'){m.visible=true;if(t<T.DROPB){m.position.copy(mouth());return;}var u3=lin(t,T.DROPB,T.DROPB+0.6),mo=kidAtDog(T.DROPB);m.position.set(lerp(mo.x,RUNB[0],u3),Math.max(0.16,lerp(mo.y,0.16,u3)+0.3*Math.sin(PI*u3)),lerp(mo.z,RUNB[1],u3));}});}
var _MD={};function kidAtDog(tq){if(!_MD[tq]){var now=window._t;applyDog(tq);dog.root.updateMatrixWorld(true);_MD[tq]=mouth();applyDog(now);dog.root.updateMatrixWorld(true);}return _MD[tq].clone();}
// ----- crianças -----
function throwC(n,t0){return [t0-0.5,t0+0.35,function(t){var u=lin(t,t0-0.5,t0+0.35),a=u<0.58?lerp(-0.4,0.9,ez(u/0.58)):lerp(0.9,-2.3,ez(Math.min(1,(u-0.58)/0.2)));
 return {face:'focus',pitch:-0.08+0.18*(u>0.58?1:0),A:{aRx:a,eR:-0.3,aLx:-0.9,aLz:0.2}};}];}
var CROUCH=function(t){return {face:'focus',pitch:0.45,y:-0.22,A:{aRx:-0.6,eR:-0.4,aLx:0.3,lL:-0.7,lR:-0.7}};};
var HEADS=function(t){return {face:'wow',A:{aLx:-2.9,aRx:-2.9,aLz:0.5,aRz:-0.5,eL:-2.0,eR:-2.0}};};
var IDEA=function(t){return {face:'wow',y:0.12*bump(t,24.96,25.5),A:{aRx:-2.9,aRz:0.15,eR:-0.1,aLx:-0.3}};};
var EVT={};NM.forEach(function(n){EVT[n]=[];});
TH.forEach(function(b){var c=throwC(b[0],b[1]);EVT[b[0]].push([c[0],c[1],c[2]]);
 var react=b[3]==='M'?HEADS:(b[3]==='C'?HEADS:null);
 if(react)EVT[b[0]].push([b[2]+0.15,b[2]+1.2,react,'none']);else EVT[b[0]].push([b[2]+0.1,Math.min(b[2]+1.1,b[2]+1.1),null,'cheer']);});
var LS0={leo:[2.9,-1.6],bia:[LX.bia,BACK],teo:[LX.teo,BACK],duda:[LX.duda,BACK]};
NM.forEach(function(n){var o=trk(LS0[n],n==='leo'?-PI/2:0);
 o.act(0.3,4.2,'dance',{st:n==='leo'?1:(n==='bia'?3:0)});
 if(n==='leo'){o.turn(4.3,-PI/2);o.wait(T.DRAW0);o.c.push(cust(T.DRAW0,T.DRAW1,function(t,u){var x=lerp(2.75,-2.75,u);return ext({p:[x,LINEZ+0.45],yaw:-PI/2,pose:'walk'},CROUCH,t,u);}));
  o.t=T.DRAW1;o.p=[-2.75,LINEZ+0.45];o.y=-PI/2;o.go(6.6,7.5,[[LX.leo,LZ]],0,'walk');}
 else o.act(4.5,6.5,'clap'),o.go(6.6,7.5,[[LX[n],LZ]],0,'walk');
 // eventos por tempo (arremessos, comemorações) + reações gerais
 var ev=EVT[n].slice();
 if(n!=='teo')ev.push([11.1,11.85,null,'laugh']);
 ev.push([22.0,23.0,null,'none',HEADS]);ev.push([23.1,24.8,null,'laugh']);
 if(n==='bia')ev.push([24.96,26.4,IDEA,'none']);else ev.push([25.2,26.4,null,'look']);
 ev.push([38.0,38.4,null,'cheer']);
 ev.sort(function(a,b){return a[0]-b[0];});
 ev.forEach(function(e){if(e[0]<o.t+0.02)return;var f=e[2]||e[4];var pose=e[3]||'none';if(!f&&pose==='none')pose='stand';
  o.act(e[0],e[1],pose,f||{face:pose==='laugh'?'tongue':'happy'});});
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var DZ=0.35;
var DK=[[T.HOLD,0],[29.55,1.3],[30.4,1.3],[31.5,0.5],[32.3,0.5],[34.4,-1.15],[35.95,-1.15],[36.05,-0.5],[36.3,-0.5],[36.45,0.3],[36.75,0.3],[36.95,1.0],[37.5,1.0],[38.2,0]];
function dkx(t){for(var i=1;i<DK.length;i++)if(t<=DK[i][0]){return lerp(DK[i-1][1],DK[i][1],ez(lin(t,DK[i-1][0],DK[i][0])));}return DK[DK.length-1][1];}
var d=trk(D0,-2.6,{idle:'sit'});
[9.35,13.4,15.45,18.7,20.6].forEach(function(b){d.act(b,b+0.6,'bark');});
d.act(11.0,12.0,'sit',{hz:0.4,tailF:8});
var J0=D0,J1=[0.95,1.15];
d.wait(21.2);d.c.push(cust(21.2,T.STEAL+0.35,function(t,u){var s=Math.sin(PI*u);return {p:L2(J0,J1,ez(u)),yaw:lerpAng(-2.6,PI*0.85,u),pose:'hind',y:0.55*s,tailF:30};}));d.t=T.STEAL+0.35;d.p=J1;d.y=PI*0.85;
d.act(T.STEAL+0.35,T.RUNA,'stand',{tailF:34,tailA:1.2});
d.c.push(mv(T.RUNA,24.9,[J1,[2.2,2.1],[3.1,0.6],[2.3,-0.6],[1.0,0.35]],'drun',{tailF:40,tailA:1.2}));d.t=24.9;d.p=[1.0,0.35];d.y=yawTo([2.3,-0.6],[1.0,0.35]);
d.turn(25.0,PI);d.act(25.2,25.9,'stand',{hx:0.25});
d.go(25.9,26.5,[[1.0,2.25],[0.0,2.25]],PI,'dwalk');d.act(26.5,27.1,'stand',{hx:0.35});
d.go(27.1,T.HOLD,[[0,DZ]],PI,'dwalk');
d.c.push(cust(T.HOLD,T.YAY,function(t){var x=dkx(t),mov=Math.abs(dkx(t+0.05)-dkx(t-0.05))>0.02,hi=bump(t,34.95,35.9);
 return {p:[x,DZ],yaw:PI,pose:hi>0.01?'hind':(mov?'dwalk':'stand'),lift:hi,tailF:30,tailA:1.0};}));
d.c.push(cust(T.YAY,END+2,function(t){return {p:[0,DZ],yaw:PI+lerpAng(0,PI,ez(lin(t,38.0,38.6))),pose:'party'};}));DG=d.c;
// balde: no chão até o Pipoca pegar; depois preso na boca
function bucketSet(t){if(t<T.GRAB){bucket.position.set(BK[0],0.05,BK[1]);bucket.rotation.set(0,0,0);return;}
 var m=mouth(),hang=m.clone().add(V(0,-0.52,0));if(t<T.GRAB+0.4){var u=ez(lin(t,T.GRAB,T.GRAB+0.4));bucket.position.copy(V(BK[0],0.05,BK[1]).lerp(hang,u));}else bucket.position.copy(hang);
 bucket.rotation.set(0.12*Math.sin(t*6),dog.root.rotation.y,0.1*Math.sin(t*5));}
function chalkSet(t){var x0=t<T.DRAW0?2.75:lerp(2.75,-2.75,lin(t,T.DRAW0,T.DRAW1));chalk.visible=t>T.DRAW0;var w=Math.max(0.01,2.8-x0);chalk.scale.x=w;chalk.position.set((x0+2.8)/2,0.07,LINEZ);
 chalkStick.visible=t<T.DRAW1+0.9;if(t<T.DRAW1+0.9){var h=handR('leo');chalkStick.position.copy(h);chalkStick.rotation.set(0.5,0,0);}}
EXTRA=function(t){chalkSet(t);bucketSet(t);balls(t);};
BURST=[[T.YAY,[0,DZ-0.4],1.2],[T.DANCE+0.6,[0,-1.2],2.4],[T.DANCE+2.6,[0,-1.2],2.4]];
// ----- câmeras -----
var PTS=[];NM.forEach(function(n){PTS=PTS.concat(ptsKid([LX[n],LZ]));});PTS=PTS.concat(ptsKid([LX.leo,BACK]),ptsKid([LX.duda,BACK]),[V(0,0,2.2),V(1.8,0,2.2),V(-1.9,0,0.35),V(-1.9,1.3,0.6),V(3.4,0,-1.6),V(3.4,2.6,-1.6),V(-0.6,0,1.0),V(1.6,0,0.9)]);
var PRUN=PTS.concat([V(3.5,0,0.6),V(2.4,0,2.6),V(3.3,1,0.6)]);
var PHI=PTS.concat([V(0.7,4.4,-0.4),V(-1.0,5.0,-1.0)]);
function CA(a0,a1,e0,e1,t0,t1,P,tp){return function(t){var u=ez(lin(t,t0,t1));return fit(P||PTS,lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.03,t:tp||0.2,b:0.05});};}
var FL=function(){return fit(PTS,0,24,44,{l:0.03,t:0.36,b:0.04,low:1});};
SH=[[0,4.4,CA(22,8,36,30,0,4.4)],[4.4,8.3,CA(-32,-22,30,28,4.4,8.3)],[8.3,13.2,CA(140,150,44,42,8.3,13.2)],[13.2,16.8,CA(18,30,32,30,13.2,16.8)],
 [16.8,19.3,CA(36,42,24,22,16.8,19.3,PHI,0.08)],[19.3,21.0,CA(150,146,42,42,19.3,21.0)],[21.0,25.0,CA(28,18,30,30,21.0,25.0,PRUN)],[25.0,29.0,CA(-22,-12,30,30,25.0,29.0)],
 [29.0,33.3,CA(-128,-136,42,40,29.0,33.3)],[33.3,36.0,CA(30,24,22,22,33.3,36.0,PHI,0.08)],[36.0,T.DANCE-0.4,CA(12,6,28,26,36.0,38.0)],
 [T.DANCE-0.4,T.DANCE+0.4,function(t){return mixCam(CA(6,6,26,26,0,1)(t),FL(),ez(lin(t,T.DANCE-0.4,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[];
