// ===== Pula-Pula (cama elástica) com o Pipoca — vídeo 89 =====
makeBubs([['Pula-pula novo!',60],['Eu pulo bem alto!',50],['Eu, baixinho!',56],['Eu vou sentado!',52],['E eu girando!',54],['Todo mundo junto!',48],
 ['Au! Au! Eu também!',46],['Uaaau!',72],['A gente voou!',56],['O Pipoca é o campeão!',40],['Olha a cambalhota!',44],['Rei do pula-pula!',46],['Quem quer pular com a gente?',34]]);
radio.visible=false;
var T={LAUNCH:24.0,OFF:25.6,LAND:27.0,STAND:31.0,YAY:36.0,DANCE:37.0,WAVE:41.5,END:46};
var END=T.END,MH=0.62,TC=[0,0.15],TR=1.75;
var NM=['leo','bia','teo','duda'];
// ----- cama elástica -----
var tramp=new THREE.Group();tramp.position.set(TC[0],0,TC[1]);scene.add(tramp);
(function(){var mt=new THREE.Mesh(new THREE.CylinderGeometry(TR-0.15,TR-0.15,0.04,40),mat(0x2b2f3a,{roughness:0.9}));mt.position.y=MH-0.04;mt.receiveShadow=true;tramp.add(mt);tramp.mat=mt;
 var pad=new THREE.Mesh(new THREE.TorusGeometry(TR,0.16,10,48),mat(0x3b8cff));pad.rotation.x=PI/2;pad.position.y=MH-0.02;pad.castShadow=true;tramp.add(pad);
 var pad2=new THREE.Mesh(new THREE.TorusGeometry(TR,0.165,10,48,PI/4),mat(0xffd23f));pad2.rotation.x=PI/2;pad2.position.y=MH-0.015;tramp.add(pad2);
 var pad3=pad2.clone();pad3.rotation.z=PI;tramp.add(pad3);
 for(var i=0;i<6;i++){var a=i*PI/3+0.3,l=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,MH,10),mat(0x9aa3ad));l.position.set(Math.cos(a)*(TR-0.05),MH/2-0.04,Math.sin(a)*(TR-0.05));l.castShadow=true;tramp.add(l);}
 var st=new THREE.Group();tramp.add(st);st.position.set(0,0,TR+0.35);var s1=box(0.8,0.2,0.45,0xff8a3d);s1.position.y=0.1;st.add(s1);var s2=box(0.8,0.2,0.3,0xff8a3d);s2.position.set(0,0.3,-0.08);st.add(s2);st.visible=false;})();
// ----- lugares -----
var MAT={leo:[-0.75,-0.55],bia:[0.75,-0.55],teo:[-0.75,0.85],duda:[0.75,0.85]};
var WAIT={leo:[-2.55,-0.6],bia:[2.55,-0.6],teo:[-2.55,1.05],duda:[2.55,1.05]};
var K0={leo:[-2.4,-4.0],bia:[2.4,-4.0],teo:[-3.4,-3.6],duda:[3.4,-3.6]};
var PATH={leo:[WAIT.leo],bia:[WAIT.bia],teo:[[-3.45,-0.6],WAIT.teo],duda:[[3.45,-0.6],WAIT.duda]};
var ROW={leo:[-2.1,2.95],teo:[-0.7,2.95],bia:[0.7,2.95],duda:[2.1,2.95]};
var CLIMB={leo:3.6,bia:8.0,teo:12.0,duda:16.0};
var YC={};NM.forEach(function(n){YC[n]=yawTo(MAT[n],TC);});
// estilo de pulo de cada um (depois de subir)
function ph(t,t0,P){return ((t-t0)%P)/P;}
function style(n,t){var t0=CLIMB[n]+0.6;
 if(n==='leo'){var u=ph(t,t0,0.8),s=Math.sin(PI*u);return {p:MAT.leo,yaw:YC.leo,pose:'none',y:MH+1.15*s,face:s>0.5?'happy':'tongue',A:{aLx:-1.6-1.3*s,aRx:-1.6-1.3*s,aLz:-0.3,aRz:0.3,eL:-0.2,eR:-0.2,lL:-0.7*s,lR:-0.7*s}};}
 if(n==='bia'){var u=ph(t,t0,0.4),s=Math.sin(PI*u);return {p:MAT.bia,yaw:YC.bia,pose:'none',y:MH+0.22*s,face:'happy',A:{aLx:-0.3,aRx:-0.3,aLz:0.25,aRz:-0.25,eL:-1.2,eR:-1.2,lL:-0.2*s,lR:-0.2*s}};}
 if(n==='teo'){var u=ph(t,t0+0.4,0.8),s=Math.sin(PI*u);return {p:MAT.teo,yaw:YC.teo,pose:'sitg',y:MH+0.5*s,face:s>0.4?'tongue':'happy',A:{aLx:-0.9-0.9*s,aRx:-0.9-0.9*s,aLz:-0.4,aRz:0.4}};}
 var u=ph(t,t0,0.8),s=Math.sin(PI*u);return {p:MAT.duda,yaw:YC.duda+2*PI*(t-t0)/1.6,pose:'none',y:MH+0.6*s,face:'happy',A:{aLx:-1.2,aRx:-1.2,aLz:-1.0,aRz:1.0,eL:-0.1,eR:-0.1}};}
var WOW=function(t){return {face:'wow',A:{aLx:-2.8,aRx:-2.8,aLz:-0.5,aRz:0.5}};};
NM.forEach(function(n){var o=trk(K0[n],yawTo(K0[n],PATH[n][0]));o.go(0.2,2.9,PATH[n],yawTo(WAIT[n],TC),'run');
 var c=CLIMB[n];
 if(n==='bia')o.act(0.9,2.9,'none',{face:'happy'});
 // espera vendo os outros
 if(n!=='leo'){o.act(Math.max(o.t,4.4),c-0.3,'clap',{face:'happy'});}
 o.turn(c-0.3,yawTo(WAIT[n],MAT[n]));
 // sobe com um pulo
 var A=WAIT[n],B=MAT[n],sit=n==='teo';
 o.c.push(cust(c,c+0.6,function(t,u){var s=Math.sin(PI*u);return {p:L2(A,B,ez(u)),yaw:lerpAng(yawTo(A,B),YC[n],u),pose:(sit&&u>0.6)?'sitg':'none',y:(sit&&u>0.6)?MH+0.9*s:MH*u+0.9*s,face:'happy',A:{aLx:-2.4,aRx:-2.4,aLz:-0.3,aRz:0.3,lL:-0.6*s,lR:-0.6*s}};}));
 o.c.push(cust(c+0.6,T.LAUNCH,function(t){return style(n,t);}));
 // o Pipoca cai no meio: todo mundo voa
 var P0=MAT[n],R=ROW[n];
 o.c.push(cust(T.LAUNCH,25.2,function(t,u){var s=Math.sin(PI*u);return ext({p:P0,yaw:YC[n],pose:'none',y:MH+2.6*s,roll:0.3*Math.sin(u*PI*2)},WOW,t);}));
 o.c.push(cust(25.2,T.OFF,function(t,u){return {p:P0,yaw:lerpAng(YC[n],0,u),pose:'none',y:MH-0.08*Math.sin(PI*u),face:'wow',A:{aLx:-1.0,aRx:-1.0,aLz:-0.6,aRz:0.6}};}));
 o.c.push(cust(T.OFF,T.LAND,function(t,u){var s=Math.sin(PI*u);return {p:L2(P0,R,u),yaw:0,pose:'sitg',y:lerp(MH,0,u)+2.6*s,pitch:-0.25*s,face:'wow',A:{aLx:-2.7,aRx:-2.7,aLz:-0.5,aRz:0.5}};}));
 o.t=T.LAND;o.p=R;o.y=0;
 o.c.push(cust(T.LAND,T.STAND,function(t){var l=t>27.6;return {p:R,yaw:0,pose:'sitg',face:l?'tongue':'wow',y:l?0.03*Math.abs(Math.sin(t*13)):0,A:l?{aLx:-0.8,aRx:-0.8,eL:-1.3,eR:-1.3}:{}};}));
 o.t=T.STAND;o.y=0;
 o.act(T.STAND,33.1,'none',{face:'wow',A:{hx:-0.35,aLx:-0.5,aRx:-0.5,aLz:-0.4,aRz:0.4}});o.act(33.1,T.YAY,'clap');o.act(T.YAY,T.DANCE-0.3,'cheer');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var D0=[0,3.15],DJ=[0,2.35];
var d=trk(D0,PI,{idle:'sit',walk:'drun'});
[4.25,8.65,12.65,16.65].forEach(function(b){d.act(b,b+0.6,'bark');});
d.act(19.4,21.2,'hind',{wig:1});d.act(21.3,22.5,'bark');
d.go(22.5,23.3,[DJ],PI,'drun',{tailF:40,tailA:1.2});
d.c.push(cust(23.3,T.LAUNCH,function(t,u){var s=Math.sin(PI*u);return {p:L2(DJ,TC,u),yaw:PI,pose:'stand',y:MH*u+1.3*s,pitch:-0.4+0.8*u,legs:[-1.0,-1.0,0.9,0.9],tailA:1.2};}));
// pulando na cama: períodos de 1,2 s; cambalhotas entre 30,6 e 32,4
var FL0=29.2;
d.c.push(cust(T.LAUNCH,T.YAY,function(t){var P=t<FL0?0.8:(t<32.8?1.2:0.6),t0=t<FL0?T.LAUNCH:(t<32.8?FL0:32.8),u=ph(t,t0,P),k=Math.floor((t-t0)/P),s=Math.sin(PI*u);
 var H=t<25.2?0.35:(t<FL0?1.3:(t<32.8?2.2:0.5)),flip=(t>=FL0&&t<32.8&&k>=1)?2*PI*ez(lin(u,0.15,0.85)):0;
 return {p:TC,yaw:PI+(t>26.5?lerpAng(0,PI,ez(lin(t,26.5,27.2))):0),pose:'stand',y:MH+H*s+(flip?0.4*Math.sin(PI*u):0),pitch:-flip,legs:s>0.3?[-0.9,-0.9,0.9,0.9]:[0,0,0,0],tailF:36,tailA:1.2};}));
d.c.push(cust(T.YAY,END+2,function(t){var u=((t-T.YAY)%0.8)/0.8,s=Math.sin(PI*u);return {p:TC,yaw:0,pose:'party',y:MH+0.45*s};}));DG=d.c;
// a lona afunda quando alguém cai
function matDip(t){var on=0;var dd=Math.abs(dog.root.position.y-MH)<0.1&&t>T.LAUNCH?1:0;tramp.mat.position.y=MH-0.04-0.1*dd;}
EXTRA=function(t){matDip(t);};
BURST=[[T.YAY,[0,1.8],1.4],[T.DANCE+0.5,[0,2.4],2.2],[T.DANCE+2.6,[0,2.4],2.2]];
function mp(n,h){return function(){var p=KIDS[n].root.position;return [p.x,h,p.z];};}
BW=[['Pula-pula novo!',0.9,2.5,kp('bia',2.6),1],['Eu pulo bem alto!',4.7,6.3,mp('leo',MH+3.5),1],['Eu, baixinho!',8.8,10.3,mp('bia',MH+2.7),1],['Eu vou sentado!',12.8,14.3,mp('teo',MH+2.4),1],
 ['E eu girando!',16.8,18.3,mp('duda',MH+3.1),1],['Todo mundo junto!',19.4,20.9,mp('leo',MH+3.6),1],['Au! Au! Eu também!',21.0,22.5,dp(1.5),1],['Uaaau!',24.1,25.3,mp('duda',MH+5.2),1],
 ['A gente voou!',27.4,28.7,kp('bia',2.0),1],['O Pipoca é o campeão!',29.0,30.4,kp('teo',2.7),1],['Olha a cambalhota!',30.8,32.3,kp('duda',2.6),1],['Rei do pula-pula!',33.3,34.9,kp('leo',2.6),1],
 ['Quem quer pular com a gente?',37.3,39.6,kp('bia',2.7),1]];
// ----- câmeras -----
var RIM=[];for(var i=0;i<8;i++){var a=i*PI/4;RIM.push(V(TC[0]+Math.cos(a)*(TR+0.2),0,TC[1]+Math.sin(a)*(TR+0.2)));}
function colK(p,h){return [V(p[0]-0.6,0,p[1]),V(p[0]+0.6,0,p[1]),V(p[0],h,p[1])];}
var PW=RIM.slice();NM.forEach(function(n){PW=PW.concat(colK(WAIT[n],2.8),colK(MAT[n],MH+2.8));});PW.push(V(0,0,3.6),V(0,1.2,3.15));
var PA=PW.concat([V(-2.4,2.8,-4.0),V(2.4,2.8,-4.0),V(-3.4,0,-3.6),V(3.4,0,-3.6),V(-3.9,0,-0.6),V(3.9,0,-0.6),V(-3.9,2.8,-0.6)]);
var PH=PW.concat([V(-0.75,MH+4.1,-0.55)]);
var PL=RIM.slice();NM.forEach(function(n){PL=PL.concat(colK(MAT[n],MH+5.6),colK(ROW[n],2.8));});
var PR=RIM.slice();NM.forEach(function(n){PR=PR.concat(colK(ROW[n],2.8));});PR.push(V(0,MH+3.6,TC[1]),V(-2.7,0,3.6),V(2.7,0,3.6));
function CA(a0,a1,e0,e1,t0,t1,P,tp){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.03,t:tp||0.08,b:0.05});};}
var FL=function(){return fit(PR,0,22,44,{l:0.08,t:0.36,b:0.04,low:1});};
SH=[[0,3.6,CA(20,6,40,34,0,3.6,PA)],[3.6,8.0,CA(-30,-18,28,26,3.6,8.0,PH)],[8.0,12.0,CA(28,18,34,30,8.0,12.0,PH)],[12.0,16.0,CA(-14,-4,40,36,12.0,16.0,PH)],
 [16.0,19.4,CA(20,30,26,24,16.0,19.4,PH)],[19.4,22.4,CA(-150,-160,40,38,19.4,22.4,PH)],[22.4,24.0,CA(10,4,30,30,22.4,24.0,PH)],[24.0,27.2,CA(6,0,20,22,24.0,27.2,PL)],
 [27.2,33.0,CA(-20,-8,36,32,27.2,33.0,PR.concat([V(0,MH+4.6,TC[1])]))],[33.0,T.DANCE-0.6,CA(14,6,30,24,33.0,36.4,PR)],
 [T.DANCE-0.6,T.DANCE+0.2,function(t){return mixCam(CA(6,6,22,22,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.6,T.DANCE+0.2)));}],[T.DANCE+0.2,END+2,FL]];
EV=[[0.9,'ta'],[4.2,'boing'],[8.6,'boing'],[12.6,'boing'],[16.6,'boing'],[21.0,'bark'],[21.4,'bark'],[23.3,'whoosh'],[T.LAUNCH,'big'],[T.OFF,'whoosh'],[T.LAND,'thud'],[27.4,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
for(var k=0;k<4;k++)EV.push([FL0+1.2*(k+1)-0.6,'boing']);
