// ===== Pula Poça (vídeo 86) — música de contagem, tempos da transcrição =====
makeBubs([]);radio.visible=false;
var T={RUN:32.4,JUMP:34.6,SPLASH:35.3,SHAKE:39.6,DANCE:41.0,WAVE:43.5,END:48};
var END=T.END;
var NM=['leo','bia','teo','duda'],LX={leo:-2.25,bia:-0.75,teo:0.75,duda:2.25},Z0=-2.7,ZP=-1.6,Z1=-0.55;
var BIG=[0,1.55],BRX=1.65,BRZ=1.1,WY=0.17;
// ----- poças -----
function lobe(x,z,rx,rz,c,y){var m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.03,40),new THREE.MeshStandardMaterial({color:col(c),roughness:0.08,metalness:0.15}));m.scale.set(rx,1,rz);m.position.set(x,y,z);m.receiveShadow=true;scene.add(m);return m;}
NM.forEach(function(n){lobe(LX[n],ZP,0.66,0.46,0x8a6a45,0.15);lobe(LX[n],ZP,0.56,0.38,0x5fb8f0,0.16);lobe(LX[n]-0.15,ZP-0.1,0.25,0.08,0xbfe8ff,0.17);});
lobe(BIG[0],BIG[1],BRX+0.14,BRZ+0.14,0x8a6a45,0.15);lobe(BIG[0],BIG[1],BRX,BRZ,0x5fb8f0,0.16);lobe(-0.6,1.4,0.6,0.15,0xbfe8ff,0.17);lobe(0.7,2.2,0.5,0.12,0xbfe8ff,0.17);
// ----- chuva -----
var RAIN=[];for(var i=0;i<170;i++){var m=box(0.035,0.4,0.035,0x9fd8ff);m.castShadow=false;m.receiveShadow=false;scene.add(m);RAIN.push([m,-7+((i*37)%140)/10,-7+((i*53)%120)/10,(i*0.61)%1]);}
function rain(t){var keep=1-lin(t,2.0,3.4);RAIN.forEach(function(r,i){var on=t<3.4&&(i/RAIN.length)<keep;r[0].visible=on;if(!on)return;var y=9-((t*11+r[3]*9)%9);r[0].position.set(r[1],y,r[2]);});}
// ----- gotas (splash, sacudida, pingos nas crianças) -----
var DROPS=[],DB=[];for(var i=0;i<90;i++){var m=box(0.09,0.09,0.09,0x8fd3ff);m.castShadow=false;m.visible=false;scene.add(m);DROPS.push(m);}
DB.push([T.SPLASH,[0.3,1.55],1.35]);for(var q=0;q<5;q++)DB.push([T.SHAKE+0.1+q*0.22,null,0.55]);
var DRIP=[];NM.forEach(function(n){for(var k=0;k<3;k++){var m=box(0.07,0.1,0.07,0x8fd3ff);m.castShadow=false;m.visible=false;scene.add(m);DRIP.push([m,n,k]);}});
function drops(t){DROPS.forEach(function(m){m.visible=false;});var per=Math.floor(90/DB.length);
 DB.forEach(function(b,bi){var ct=t-b[0];if(ct<0||ct>1.4)return;var o=b[1]||[dog.root.position.x,dog.root.position.z];
  for(var k=0;k<per;k++){var i=bi*per+k,m=DROPS[i],a=i*2.399+bi,v=(0.9+(i%5)*0.4)*b[2],vy=(3.2+(i%4)*0.55)*b[2];
   var dx=Math.cos(a)*v,dz=Math.sin(a)*v;if(bi===0)dz=-Math.abs(dz)*1.3-0.4; // o splash vai para trás, na direção da turma
   var y=0.3+vy*ct-4.9*ct*ct;if(y<0.12)continue;m.visible=true;m.position.set(o[0]+dx*ct,y,o[1]+dz*ct);m.scale.setScalar(clamp((1.4-ct)/0.3,0.05,1));}});
 DRIP.forEach(function(d){var on=t>T.SPLASH+0.4&&t<39.4;d[0].visible=false;if(!on)return;var hp=KIDS[d[1]].head.getWorldPosition(new THREE.Vector3());
  var ph=((t*1.6+d[2]*0.33+LX[d[1]])%1);d[0].visible=true;d[0].position.set(hp.x+(d[2]-1)*0.28,hp.y+0.3-ph*1.6,hp.z+0.25);});}
// ----- crianças -----
var K0={leo:[-3.0,-6.4],bia:[-1.2,-6.9],teo:[1.2,-6.9],duda:[3.0,-6.4]};
var JT={leo:7.0,bia:11.7,teo:26.1,duda:28.5};
function jumpC(n,t0){var a=[LX[n],Z0+0.55],b=[LX[n],Z1];return cust(t0,t0+0.7,function(t,u){var s=Math.sin(PI*u);return {p:L2(a,b,u),yaw:0,pose:'none',y:1.15*s,pitch:0.12,face:'happy',
 A:{aLx:-2.6,aRx:-2.6,aLz:-0.3,aRz:0.3,eL:-0.2,eR:-0.2,lL:-1.0*s,lR:0.45*s}};});}
var ONE=function(t){return {face:'focus',roll:0.07*Math.sin(t*3.1),A:{lL:-1.35,lR:0,aLx:-1.5,aRx:-1.5,aLz:-0.5,aRz:0.5,eL:0,eR:0}};};
var POINT=function(t){return {face:'tongue',A:{aRx:-1.7,eR:0,aLx:-0.2},y:0.05*Math.abs(Math.sin(t*6))};};
var WET=function(t){return {face:'wow',pitch:-0.2,A:{aLx:-1.6,aRx:-1.6,aLz:-0.5,aRz:0.5,eL:-1.6,eR:-1.6}};};
NM.forEach(function(n){var o=trk(K0[n],0);o.go(0.9+(n==='leo'||n==='duda'?0:0.3),4.4,[[LX[n],Z0]],0,'run');
 var j=JT[n];
 function jump(){o.wait(j-0.75);var a=[LX[n],Z0],b=[LX[n],Z0+0.55];o.c.push(mv(j-0.75,j,[a,b],'run',{face:'focus'}));o.c.push(jumpC(n,j));o.t=j+0.7;o.p=[LX[n],Z1];o.y=0;
  o.act(j+0.7,j+2.2,'cheer');}
 if(n==='leo'||n==='bia')jump();
 if(n==='teo'||n==='duda')o.act(4.9,7.6,'clap'),o.act(9.6,12.6,'clap');
 if(n==='leo')o.act(10.6,12.6,'clap');
 o.act(14.6,16.7,'dance',{st:2});o.act(16.8,18.9,'none',ONE);o.act(19.4,21.4,'dance',{st:0});o.act(21.6,23.7,'none',POINT);
 if(n==='teo'||n==='duda')jump();else o.act(24.3,29.2,'clap');
 o.act(29.3,32.6,'look',{face:'search'});o.act(33.1,34.6,'cheer');o.act(34.6,T.SPLASH,'none',{face:'wow'});
 o.act(T.SPLASH,37.0,'none',WET);o.act(37.0,39.5,'look',{face:'wow'});o.act(39.6,T.DANCE-0.3,'laugh',{face:'tongue'});
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var D0=[3.7,-1.9],DJ0=[3.05,1.55],DJ1=[0.3,1.55];
var d=trk(D0,-PI/2,{idle:'sit',walk:'drun'});
[7.25,11.95,26.4,28.75].forEach(function(b){d.act(b,b+0.7,'bark');});
d.act(14.6,16.7,'party');d.act(16.8,18.9,'hind',{wig:1});d.act(19.4,23.7,'party');
d.turn(29.3,-PI*0.75);d.act(29.5,32.3,'sit',{hx:0.2});
d.go(T.RUN,T.JUMP,[[3.65,0.3],DJ0],-PI/2,'drun',{tailF:40,tailA:1.1});
d.c.push(cust(T.JUMP,T.SPLASH,function(t,u){var s=Math.sin(PI*u);return {p:L2(DJ0,DJ1,u),yaw:-PI/2,pose:'stand',y:1.05*s-0.12*u,pitch:-0.5+1.0*u,legs:[-1.0,-1.0,0.9,0.9],tailA:1.2};}));d.t=T.SPLASH;d.p=DJ1;d.y=-PI/2;
d.c.push(cust(T.SPLASH,T.SHAKE,function(t){var u=lin(t,T.SPLASH,T.SPLASH+0.5);return {p:DJ1,yaw:lerpAng(-PI/2,0,ez(lin(t,36.4,37.2))),pose:'stand',y:-0.12+0.15*Math.sin(PI*u)*(1-u),hx:0.1,tailF:30,tailA:1.0};}));
d.c.push(cust(T.SHAKE,40.9,function(t){return {p:DJ1,yaw:0,pose:'stand',y:-0.1,roll:0.45*Math.sin(t*38)*bump(t,T.SHAKE,40.9),hz:0.3*Math.sin(t*38+1),tailF:40,tailA:1.2};}));
d.c.push(cust(40.9,END+2,function(t){return {p:DJ1,yaw:0,pose:'party',y:-0.1};}));DG=d.c;
EXTRA=function(t){rain(t);drops(t);};
BURST=[[T.DANCE,[0,0.2],2.4],[T.DANCE+2.5,[0,0.2],2.4]];
// ----- câmeras (topo ~20% livre para os números grandes) -----
var PTS=[];NM.forEach(function(n){PTS=PTS.concat(ptsKid([LX[n],Z0]),ptsKid([LX[n],Z1]));});var DGP=[V(4.4,0,-1.9),V(3.7,1.1,-2.5),V(3.7,0,-1.3),V(3.0,0,-1.9)];var PTA=PTS.concat(DGP,[V(-1.0,0,0.6),V(1.0,0,0.6)]);PTS=PTS.concat(DGP);PTS.push(V(-1.75,0,2.7),V(1.75,0,2.7),V(3.95,0,-1.9),V(3.9,0,0.3));
var PTB=[];NM.forEach(function(n){PTB=PTB.concat(ptsKid([LX[n],Z1]));});PTB=PTB.concat(DGP,[V(-1.75,0,2.7),V(1.75,0,2.7)]);
function CA(a0,a1,e0,e1,t0,t1,P){return function(t){var u=ez(lin(t,t0,t1));return fit(P||(t<29.3?PTA:PTS),lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.03,t:0.2,b:0.05});};}
var FL=function(){return fit(PTS,0,26,44,{l:0.03,t:0.36,b:0.04,low:1});};
SH=[[0,4.6,CA(25,0,52,40,0,4.6)],[4.6,9.4,CA(-28,-20,34,32,4.6,9.4)],[9.4,14.5,CA(-18,-6,36,34,9.4,14.5)],[14.5,19.4,CA(8,34,40,36,14.5,19.4)],
 [19.4,23.9,CA(34,12,34,30,19.4,23.9)],[23.9,27.4,CA(22,30,32,30,23.9,27.4)],[27.4,29.3,CA(42,48,30,30,27.4,29.3)],[29.3,32.9,CA(168,176,44,40,29.3,32.9,PTB)],
 [32.9,35.3,CA(62,56,26,26,32.9,35.3)],[35.3,40.2,CA(14,0,32,30,35.3,40.2)],[40.2,T.DANCE,function(t){return mixCam(CA(0,0,30,30,0,1)(t),FL(),ez(lin(t,40.2,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[];
