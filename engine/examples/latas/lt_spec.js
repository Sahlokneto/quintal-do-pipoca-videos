// ===== Derruba-Latas com o Pipoca — vídeo 97 (rock infantil, 140 BPM) =====
makeBubs([['Quem derruba mais latas?',40],['Só uma?!',80],['Duas!',90],['Ops! Forte demais!',46],['Valeu, Pipoca!',56],['Ah, ficou uma!',56],['AU!',96],
 ['Derrubou no grito!',48],['Pipoca, campeão das latas!',36]]);
radio.visible=false;
var T={IN:0.3,L:3.6,B:9.0,TE:14.4,FETCH:18.0,PICK:19.6,BACK:22.0,D:24.6,WOB:27.15,BARK:30.0,FALL:30.5,YAY:31.0,ROW:33.0,DANCE:34.4,WAVE:39.6,END:44.1};
var END=T.END,NM=['leo','bia','teo','duda'];
var BN=[0,-2.6],SPOT=[0,1.6],RZ=3.0,SP={leo:[-2.1,RZ],bia:[-0.7,RZ],teo:[0.7,RZ],duda:[2.1,RZ]},DP=[1.75,-1.3];
// ----- banco e latinhas -----
(function(){var g=new THREE.Group();g.position.set(BN[0],0,BN[1]);scene.add(g);var tp=box(2.2,0.12,0.9,0xc98b4f);tp.position.y=0.74;g.add(tp);
 [[-0.95,-0.35],[0.95,-0.35],[-0.95,0.35],[0.95,0.35]].forEach(function(p){var l=box(0.12,0.74,0.12,0x8b5a2b);l.position.set(p[0],0.37,p[1]);g.add(l);});
 var m=box(1.6,0.02,0.14,0xffffff);m.position.set(SPOT[0],0.07,SPOT[1]-0.55);m.castShadow=false;scene.add(m);})();
var CANC=[0xff5d5d,0x3b8cff,0xffd23f,0x3ccf6e,0xff8a3d,0xc39bff];
var CR=[[-0.42,1.06],[0,1.06],[0.42,1.06],[-0.21,1.56],[0.21,1.56],[0,2.06]];
var CANS=CR.map(function(r,i){var g=new THREE.Group();var c=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.5,18),mat(CANC[i],{metalness:0.3,roughness:0.4}));c.castShadow=true;g.add(c);
 [-0.23,0.23].forEach(function(y){var rr=new THREE.Mesh(new THREE.CylinderGeometry(0.205,0.205,0.04,18),mat(0xd5dbe1,{metalness:0.7,roughness:0.25}));rr.position.y=y;g.add(rr);});
 var lb=new THREE.Mesh(new THREE.CylinderGeometry(0.207,0.207,0.16,18),mat(0xffffff));g.add(lb);scene.add(g);return g;});
// [tempo da batida, vx, vy, vz, giro]
var HIT=[];HIT[5]=[6.15,0.3,1.6,-2.2,1];HIT[3]=[11.55,-0.9,1.2,-2.0,-1];HIT[0]=[11.6,-1.1,0.8,-1.6,1];HIT[1]=[27.15,-0.4,1.0,-2.0,-1];HIT[4]=[27.15,0.5,1.4,-2.1,1];HIT[2]=[T.FALL,0.2,0.4,-1.2,1];
function canAt(i,t){var g=CANS[i],r=CR[i],x=BN[0]+r[0],y=r[1],z=BN[1],h=HIT[i];g.rotation.set(0,0,0);
 if(i===2&&t>T.WOB&&t<T.FALL){var k=t-T.WOB,a=0.32*Math.sin(k*11)*Math.exp(-k*0.9)+(t>T.BARK?0.12*Math.sin((t-T.BARK)*14):0);g.rotation.z=a;g.position.set(x+0.1*Math.sin(a),y,z);return;}
 if(!h||t<h[0]){g.position.set(x,y,z);return;}
 var tau=t-h[0],vy=h[2],tl=(vy+Math.sqrt(vy*vy+19.6*(y-0.2)))/9.8,tt=Math.min(tau,tl),rest=Math.max(0,tau-tl);var sl=(1-Math.exp(-rest*3))/3;
 g.position.set(x+h[1]*(tt+sl),y+vy*tt-4.9*tt*tt,z+h[3]*(tt+sl));g.rotation.x=-Math.min(1,tau/tl)*PI/2-rest*2.0*Math.exp(-rest*1.2)*0;g.rotation.y=h[4]*(tau*2.5*Math.exp(-rest*1.5));}
// ----- bolinhas de meia -----
var BC={leo:0x7aa7ff,bia:0xff6fa3,teo:0xffa94d,duda:0x5bd6a4};
var BALL={};NM.forEach(function(n){var b=new THREE.Mesh(new THREE.SphereGeometry(0.17,14,10),mat(BC[n],{roughness:0.95}));b.castShadow=true;var s=box(0.2,0.05,0.2,0xffffff);s.position.y=0.15;b.add(s);scene.add(b);BALL[n]=b;});
var REL={leo:5.6,bia:11.0,teo:16.4,duda:26.6};
var TGT={leo:[V(0,2.1,-2.6),0.55,1.0,V(0.3,0.15,-3.7)],bia:[V(-0.35,1.35,-2.6),0.55,1.0,V(-0.5,0.15,-3.6)],teo:[V(0.3,0.17,-6.2),1.2,4.6,null],duda:[V(0.2,1.35,-2.6),0.55,1.0,V(0.4,0.15,-3.6)]};
var BROLL=V(0.6,0.17,-7.0);
function ballAt(n,t){var b=BALL[n],r=REL[n],g=TGT[n];
 if(t<r){b.position.copy(handR(n));return;}
 var p0=kidAt('rel',n,r,t,handR),u=(t-r)/g[1];
 if(u<=1){b.position.copy(p0.clone().lerp(g[0],u));b.position.y+=g[2]*4*u*(1-u);b.rotation.x=-t*12;return;}
 if(n==='teo'){var tr=t-r-g[1];if(t<T.PICK){var k=1-Math.exp(-tr*2.2);b.position.copy(g[0].clone().lerp(BROLL,k));b.position.y=0.17+Math.max(0,0.5*Math.sin(PI*Math.min(1,tr/0.35)))*(tr<0.35?1:0);b.rotation.x=-k*6;return;}
  if(t<T.BACK){dog.root.updateMatrixWorld(true);b.position.copy(dogPt(0,-0.12,0.5));return;}
  b.position.copy(handR(n));return;}
 var u2=Math.min(1,(t-r-g[1])/0.5);b.position.copy(g[0].clone().lerp(g[3],u2));b.position.y=lerp(g[0].y,0.15,u2*u2)+0.25*Math.sin(PI*u2);}
// ----- poses de arremesso -----
function throwP(n,r,strong){return function(t){var u=t-r,s={p:SPOT,yaw:PI,pose:'none',face:'focus',A:{aLx:-0.6,aLz:-0.2,eL:-0.5}};
 if(!strong){if(u<-0.6){s.A.aRx=-0.6;s.A.eR=-0.6;}else if(u<-0.15){var k=ez((u+0.6)/0.45);s.A.aRx=lerp(-0.6,0.9,k);s.A.eR=-0.1;s.pitch=0.1*k;}
  else if(u<0.15){var k2=ez((u+0.15)/0.3);s.A.aRx=lerp(0.9,-1.9,k2);s.A.eR=-0.1;s.pitch=lerp(0.1,0.15,k2);}else{s.A.aRx=-1.6;s.A.eR=-0.2;s.face='wow';}}
 else{if(u<-0.6){s.A.aRx=-0.6;s.A.eR=-0.6;}else if(u<-0.15){var k=ez((u+0.6)/0.45);s.A.aRx=lerp(-0.6,-3.6,k);s.A.eR=-0.6*k;s.pitch=-0.15*k;}
  else if(u<0.15){var k2=ez((u+0.15)/0.3);s.A.aRx=lerp(-3.6,-2.6,k2);s.A.eR=lerp(-0.6,0,k2);s.pitch=-0.15;}else{s.A.aRx=-2.7;s.A.eR=0;s.face='wow';s.y=0.1*Math.max(0,Math.sin(PI*Math.min(1,u/0.4)));}}
 return s;};}
function watch(p,y){return function(t){return {p:p,yaw:y,pose:'stand',face:'happy',A:{aRx:-0.5,eR:-0.9}};};}
var ROW={leo:[-2.2,1.0],bia:[-0.75,1.0],teo:[0.75,1.0],duda:[2.2,1.0]},DF=[0,2.4];
var TURN={leo:[T.L,8.2,9.6],bia:[T.B,13.4,14.8],teo:[T.TE,23.6,25.0],duda:[T.D,29.4,30.8]};
var REACT={leo:[6.6,8.2,'laugh'],bia:[11.9,13.4,'cheer'],teo:[16.8,18.6,'wow'],duda:[27.8,29.4,'wow']};
NM.forEach(function(n){var o=trk([SP[n][0],RZ+1.4],PI);o.go(T.IN+0.1*NM.indexOf(n),3.0,[SP[n]],PI,'run');var tr=TURN[n],r=REL[n],re=REACT[n];
 o.wait(tr[0]);o.go(tr[0],tr[0]+1.4,[[SP[n][0]*0.4,2.3],SPOT],PI,'walk');
 o.c.push(cust(tr[0]+1.4,re[0],throwP(n,r,n==='teo')));
 if(n==='teo'){o.c.push(cust(re[0],re[1],function(t){return {p:SPOT,yaw:PI,pose:'none',face:'wow',A:{aLx:-2.0,aRx:-2.0,aLz:-0.4,aRz:0.4,eL:-1.4,eR:-1.4}};}));
  o.c.push(cust(re[1],T.BACK,function(t){return {p:SPOT,yaw:PI,pose:'stand',face:t>T.PICK?'happy':'focus'};}));
  o.c.push(cust(T.BACK,tr[1],function(t){return {p:SPOT,yaw:PI,pose:'none',face:'happy',A:{aRx:-1.3,eR:-0.4,aLx:-1.3,eL:-0.4},y:0.05*Math.abs(Math.sin(t*8))};}));}
 else if(n==='duda'){o.c.push(cust(re[0],tr[1],function(t){return {p:SPOT,yaw:PI,pose:'none',face:'wow',A:{aLx:-1.4,aRx:-1.4,aLz:-0.6,aRz:0.6,eL:-1.3,eR:-1.3}};}));}
 else o.c.push(cust(re[0],tr[1],function(t){return {p:SPOT,yaw:PI,pose:re[2],face:'tongue'};}));
 o.t=tr[1];o.p=SPOT;o.y=PI;o.go(tr[1],tr[2],[[SP[n][0]*0.4+(n==='duda'?0.5:0),2.3],SP[n]],PI,'walk');
 o.c.push(cust(tr[2],T.YAY,function(t){var s=watch(SP[n],PI)(t);if(t>T.WOB+0.2&&t<T.BARK)s.face='wow';if(t>T.FALL&&t<T.YAY){s.pose='none';s.face='wow';}return s;}));o.t=T.YAY;o.p=SP[n];o.y=PI;
 o.c.push(cust(T.YAY,T.ROW,function(t){return {p:SP[n],yaw:PI,pose:'cheer',face:'happy'};}));o.t=T.ROW;
 TL[n]=null;o.go(T.ROW,T.DANCE-0.3,[ROW[n]],0,'run');TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);
 // antes da vez: espera na fila olhando
 TL[n].splice(1,0);});
// espera antes da vez (substitui o 'stand' padrão por assistir)
// ----- Pipoca -----
var BP0=[0.85,-6.35],BK=[0,0.75];
var d=trk([3.6,0.8],PI,{idle:'sit',walk:'drun'});
d.go(T.IN+0.6,3.0,[[2.4,-0.4],DP],-2.4,'drun');
d.c.push(cust(3.0,T.FETCH,function(t){var a=yawTo(DP,BN)+0.4;var hop=0;for(var k in HIT){var h=HIT[k][0];if(t>h&&t<h+0.6)hop=Math.sin(PI*(t-h)/0.6);}
 return {p:DP,yaw:(t>16.4&&t<T.FETCH)?lerpAng(a,PI,ez(lin(t,16.4,17.0))):a,pose:'sit',y:0.25*hop,tailF:24};}));d.t=T.FETCH;d.p=DP;d.y=PI;
d.go(T.FETCH,T.PICK,[[1.95,-3.6],BP0],yawTo(BP0,[BROLL.x,BROLL.z]),'drun');
d.c.push(cust(T.PICK,T.PICK+0.4,function(t){return {p:BP0,yaw:yawTo(BP0,[BROLL.x,BROLL.z]),pose:'sniff',hx:0.4};}));d.t=T.PICK+0.4;d.p=BP0;d.y=yawTo(BP0,[BROLL.x,BROLL.z]);
d.go(T.PICK+0.4,T.BACK,[[1.95,-3.6],[1.75,-0.4],BK],0,'drun');
d.c.push(cust(T.BACK,23.2,function(t){return {p:BK,yaw:PI,pose:'hind',lift:Math.min(1,(t-T.BACK)/0.3),wig:1};}));d.t=23.2;d.p=BK;d.y=PI;
d.go(23.2,24.6,[[1.4,0.0],DP],-2.4,'dwalk');
d.c.push(cust(24.6,29.6,function(t){var hop=t>T.WOB&&t<T.WOB+0.6?Math.sin(PI*(t-T.WOB)/0.6):0;return {p:DP,yaw:yawTo(DP,BN)+0.4,pose:'sit',y:0.25*hop,tailF:24};}));
var DB=[1.1,-1.55];
d.c.push(cust(29.6,T.BARK,function(t,u){var k=ez(u);return {p:L2(DP,DB,k),yaw:lerpAng(yawTo(DP,BN)+0.4,yawTo(DB,[0.42,-2.6]),k),pose:'dwalk'};}));
d.c.push(cust(T.BARK,T.YAY,function(t){return {p:DB,yaw:yawTo(DB,[0.42,-2.6]),pose:'bark'};}));
d.c.push(cust(T.YAY,T.ROW+0.4,function(t){return {p:DB,yaw:0,pose:'hind',wig:1};}));d.t=T.ROW+0.4;d.p=DB;d.y=0;
d.go(T.ROW+0.4,T.DANCE-0.2,[[0.6,-0.2],[0.2,1.6],DF],0,'drun');d.act(T.DANCE-0.2,END+2,'party');DG=d.c;
EXTRA=function(t){for(var i=0;i<6;i++)canAt(i,t);NM.forEach(function(n){ballAt(n,t);});};
BURST=[[T.FALL+0.1,[0.4,-2.6],1.6],[T.DANCE+0.5,[0,1.4],2.2],[T.DANCE+3.0,[0,1.4],2.2]];
BW=[['Quem derruba mais latas?',0.9,3.4,kp('bia',2.8),1],['Só uma?!',6.6,8.2,kp('leo',2.8),1],['Duas!',11.9,13.4,kp('bia',2.8),1],['Ops! Forte demais!',16.9,18.6,kp('teo',2.8),1],
 ['Valeu, Pipoca!',T.BACK+0.2,23.8,kp('teo',2.8),1],['Ah, ficou uma!',27.8,29.6,kp('duda',2.8),1],['AU!',T.BARK,T.YAY,dp(1.4),1],['Derrubou no grito!',31.2,T.ROW,kp('bia',2.8),1],
 ['Pipoca, campeão das latas!',T.DANCE+0.6,T.DANCE+3.2,kp('teo',2.8),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.65,0,p[1]-0.45),V(p[0]+0.65,0,p[1]+0.45),V(p[0]-0.65,0,p[1]+0.45),V(p[0]+0.65,0,p[1]-0.45),V(p[0],h||2.9,p[1])];}
var PBN=[V(-1.1,0,-3.1),V(1.1,0,-3.1),V(-1.1,0,-2.1),V(1.1,0,-2.1),V(0,2.4,-2.6)];
var PALL=[].concat(PK(SP.leo),PK(SP.bia),PK(SP.teo),PK(SP.duda),PK(SPOT),PBN,PK(DP,1.3));
var PTEO=[].concat(PK(SPOT),PBN,[V(0.3,4.0,-3.0),V(BROLL.x-0.5,0,BROLL.z-0.5),V(BROLL.x+0.5,0,BROLL.z+0.5)],PK(DP,1.3));
var PF=[].concat(PK(SPOT),PBN,PK(BP0,1.3),[V(BROLL.x,0,BROLL.z-0.6)],PK(DP,1.3),PK(BK,1.6));
var PB=[].concat(PK(SP.leo),PK(SP.duda),PBN,PK(DB,1.6),PK(DP,1.3),[V(0,0,-4.2),V(0.8,0,-4.0)]);
var PR=[].concat(PK(ROW.leo),PK(ROW.duda),PK(ROW.teo),PK(ROW.bia),[V(-0.5,0,DF[1]+0.6),V(0.5,1.2,DF[1])]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.06,t:0.12,b:0.07});};}
var FL=function(){return fit(PR,0,26,44,{l:0.06,t:0.36,b:0.05,low:1});};
SH=[[0,T.L,CA(170,180,34,30,0,T.L,PALL)],[T.L,T.B,CA(195,180,30,26,T.L,T.B,PALL)],[T.B,T.TE,CA(165,180,28,30,T.B,T.TE,PALL)],
 [T.TE,T.FETCH,CA(180,172,56,58,T.TE,T.FETCH,PTEO)],[T.FETCH,T.D,CA(168,178,60,56,T.FETCH,T.D,PF)],[T.D,T.WOB+0.6,CA(185,180,28,26,T.D,T.WOB,PALL)],
 [T.WOB+0.6,T.YAY,CA(160,170,32,28,T.WOB+0.6,T.YAY,PB,{l:0.1,t:0.15,b:0.1})],[T.YAY,T.ROW,CA(180,190,30,32,T.YAY,T.ROW,PALL)],
 [T.ROW,T.DANCE-0.3,CA(0,0,30,26,T.ROW,T.DANCE,PR)],[T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,26,26,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[];
