// ===== Jokenpô com o Pipoca — vídeo 102 (pop, tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var END=58.5,T={DANCE:53.6,WAVE:56.9,END:END},NM=['leo','bia','teo','duda'];
var FLt=[-1.45,0.1],FRt=[1.45,0.1],BLt=[-1.0,-2.1],BRt=[1.0,-2.1],DG0=[0,0.55],DY=0.5;
// ----- tapete e caixote -----
(function(){[[3.4,0x7a5cf0],[3.15,0xffffff],[2.95,0x8fd3ff],[1.5,0xffffff],[1.35,0xffd23f]].forEach(function(r,i){var m=new THREE.Mesh(new THREE.CylinderGeometry(r[0],r[0],0.03,56),mat(r[1],{roughness:0.9}));m.position.set(0,0.135+i*0.006,-0.7);m.receiveShadow=true;scene.add(m);});
 var c=box(1.05,DY-0.23,1.05,0xe0484f);c.position.set(DG0[0],0.16+(DY-0.23)/2,DG0[1]);scene.add(c);var c2=box(1.12,0.07,1.12,0xffffff);c2.position.set(DG0[0],DY-0.035,DG0[1]);scene.add(c2);})();
// ----- símbolos -----
function sheetTex(){var c=document.createElement('canvas');c.width=256;c.height=320;var x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,320);x.strokeStyle='#8fb8ff';x.lineWidth=5;for(var y=60;y<310;y+=34){x.beginPath();x.moveTo(16,y);x.lineTo(240,y);x.stroke();}x.strokeStyle='#ff7a9a';x.beginPath();x.moveTo(44,0);x.lineTo(44,320);x.stroke();
 x.strokeStyle='#c9d3e6';x.lineWidth=10;x.strokeRect(0,0,256,320);var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
var STEX=sheetTex();
function mkRock(){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.DodecahedronGeometry(0.55,0),mat(0x8d97a5,{roughness:0.9,flatShading:true}));m.scale.set(1.12,0.9,0.95);m.castShadow=true;g.add(m);
 var m2=new THREE.Mesh(new THREE.DodecahedronGeometry(0.24,0),mat(0xaab3bf,{roughness:0.9,flatShading:true}));m2.position.set(-0.42,-0.34,0.28);g.add(m2);scene.add(g);return g;}
function mkPaper(){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.BoxGeometry(0.98,1.24,0.04),new THREE.MeshStandardMaterial({map:STEX,roughness:0.9}));m.castShadow=true;g.add(m);scene.add(g);return g;}
function mkSc(){var g=new THREE.Group();g.B=[];[-1,1].forEach(function(s){var b=new THREE.Group();g.add(b);var bl=box(0.15,0.85,0.05,0xd5dde6);bl.position.set(0,0.42,s*0.03);b.add(bl);
  var tip=box(0.106,0.106,0.05,0xd5dde6);tip.rotation.z=PI/4;tip.position.set(0,0.845,s*0.03);b.add(tip);var h=box(0.12,0.3,0.06,0xe0484f);h.position.set(0,-0.14,s*0.03);b.add(h);
  var r=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.07,10,24),mat(0xe0484f));r.position.set(0,-0.46,s*0.03);r.castShadow=true;b.add(r);g.B.push(b);});
 var p=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,0.16,14),mat(0x2b2f3a));p.rotation.x=PI/2;g.add(p);scene.add(g);return g;}
function scOpen(g,a){g.B[0].rotation.z=a;g.B[1].rotation.z=-a;}
function mkPaw(){var g=new THREE.Group();var a=box(0.8,7,0.6,0xffffff);a.position.y=3.5;g.add(a);var f=box(1.15,0.75,0.8,0xffffff);f.position.y=-0.2;g.add(f);
 function pad(x,y,r,sy){var m=new THREE.Mesh(new THREE.CylinderGeometry(r,r,0.06,20),mat(0xff8fae));m.rotation.x=PI/2;m.scale.z=sy||1;m.position.set(x,y,0.42);g.add(m);}
 pad(0,-0.33,0.23,0.8);pad(-0.36,0.0,0.11);pad(-0.12,0.08,0.11);pad(0.12,0.08,0.11);pad(0.36,0.0,0.11);
 var s=box(0.82,0.45,0.62,0x9a5b2e);s.position.y=1.0;g.add(s);scene.add(g);return g;}
var RK=mkRock(),PA=mkPaper(),SC=mkSc(),PWW=mkPaw(),WRAP=(function(){var m=new THREE.Mesh(new THREE.IcosahedronGeometry(0.66,1),mat(0xffffff,{roughness:0.95,flatShading:true}));var p=m.geometry.attributes.position;
 for(var i=0;i<p.count;i++){var h=Math.round(p.getX(i)*50)*3+Math.round(p.getY(i)*50)*7+Math.round(p.getZ(i)*50)*11,k=0.9+0.2*rnd(h);p.setXYZ(i,p.getX(i)*k,p.getY(i)*k,p.getZ(i)*k);}m.geometry.computeVertexNormals();m.castShadow=true;scene.add(m);
 var bw=box(0.2,0.34,0.14,0xff5d8f);bw.position.set(-0.14,0.66,0.1);bw.rotation.z=0.9;m.add(bw);var b2=box(0.2,0.34,0.14,0xff5d8f);b2.position.set(0.14,0.66,0.1);b2.rotation.z=-0.9;m.add(b2);return m;})();
var PH1=new THREE.Group(),PH2=new THREE.Group();(function(){[[PH1,-1],[PH2,1]].forEach(function(q){var m=box(0.49,1.24,0.04,0xffffff);m.position.x=q[1]*0.245;q[0].add(m);[0.35,0.1,-0.15,-0.4].forEach(function(y){var l=box(0.42,0.025,0.05,0x8fb8ff);l.position.set(q[1]*0.245,y,0);q[0].add(l);});scene.add(q[0]);});})();
var BITS=[];for(var i=0;i<70;i++){var m=box(0.13,0.13,0.02,[0xffffff,0xdfeaff,0xffffff][i%3]);m.visible=false;m.castShadow=false;scene.add(m);BITS.push(m);}
var SY=3.3;
function show(g,t,t0,t1,x,y,z,k){k=k||1;var on=t>=t0&&t<t1;g.visible=on;if(!on)return 0;var s=back((t-t0)/0.3)*(1-S(t,t1-0.15,t1))*k;g.scale.setScalar(Math.max(0.01,s));g.position.set(x,y+0.05*Math.sin(t*5+x),z);g.rotation.set(0,0.18*Math.sin(t*3+x),0.07*Math.sin(t*4+x));return s;}
// refrão: pedra, papel, tesoura em fila
var CHO=[[15.0,15.8,16.44,17.95],[19.26,20.08,20.72,21.9],[32.16,32.92,33.58,35.0],[36.44,37.24,37.86,38.95],[47.17,47.93,48.59,50.0],[51.45,52.25,52.87,53.5]];
function symbols(t){[RK,PA,SC,PWW,WRAP,PH1,PH2].forEach(function(g){g.visible=false;});BITS.forEach(function(b){b.visible=false;});scOpen(SC,0.35+0.2*Math.sin(t*8));
 CHO.forEach(function(c){if(t>=c[0]&&t<c[3]){show(RK,t,c[0],c[3],-1.45,SY,-0.6,0.95);show(PA,t,c[1],c[3],0,SY+0.15,-0.6,0.9);show(SC,t,c[2],c[3],1.45,SY,-0.6,1.0);}});
 // 1ª rodada: pedra x papel
 if(t>=8.5&&t<14.95){var u=ez(lin(t,11.5,12.3)),w=S(t,12.3,12.8);
  if(t<12.75)show(RK,t,8.5,99,lerp(-1.45,0,u),SY,0);
  if(t>=10.4&&t<12.8){show(PA,t,10.4,99,lerp(1.45,0,u),SY,lerp(0,0.62,u));PA.scale.x*=1-0.35*w;PA.scale.y*=1-0.3*w;PA.rotation.z+=w*1.2;}
  if(t>=12.65){show(WRAP,t,12.65,14.95,0,SY,0);WRAP.rotation.y=(t-12.65)*1.6;}}
 // 2ª rodada: tesoura x papel
 if(t>=23.2&&t<30.2){var v=ez(lin(t,26.2,26.8)),cut=[27.3,27.8,28.3],c2=0;cut.forEach(function(q){c2=Math.max(c2,1-Math.abs(t-q)/0.2);});
  show(SC,t,23.2,30.1,lerp(-1.45,-0.62,v),SY+0.1,0.15);SC.rotation.z=-PI/2*v+SC.rotation.z*(1-v);scOpen(SC,lerp(0.35+0.2*Math.sin(t*8),0.42*(1-Math.max(0,c2)),v));
  if(t<28.3){show(PA,t,25.3,99,lerp(1.45,0.55,v),SY,0);if(v>0.9)PA.rotation.set(0,0,0);}
  else{var f=t-28.3;[[PH1,-1],[PH2,1]].forEach(function(q){if(f>0.9)return;q[0].visible=true;q[0].scale.setScalar(Math.max(0.01,1-S(f,0.5,0.9)));q[0].position.set(0.55+q[1]*f*0.9,SY+0.9*f-3.2*f*f,0);q[0].rotation.set(f*2,0,-q[1]*f*2.2);});}
  }
 var ft=t-28.3;if(ft>0&&ft<3.2)BITS.forEach(function(b,i){var a=i*2.399,r=0.3+(i%9)*0.22,y=SY+0.4+(i%5)*0.15+Math.max(0,1.6*Math.min(ft,0.35))-1.15*Math.max(0,ft-0.2)-(i%4)*0.12*ft;if(y<0.17)return;b.visible=true;var k=S(ft,0,0.4);b.position.set(0.4+Math.cos(a)*r*k+0.12*Math.sin(t*4+i),y,0.2+Math.sin(a)*r*0.6*k);b.rotation.set(t*3+i,t*2+i,i);});
 // 3ª: a pata!
 [[39.3,39.85,40.6,41.5,42.0],[42.55,42.95,43.8,44.85,45.9]].forEach(function(q,k){if(t<q[0]||t>=q[4])return;var G1=k?RK:SC,G2=PA;
  show(G1,t,q[0],99,-1.45,SY,0);show(G2,t,q[1],99,1.45,SY,0);
  var sl=k?q[3]:q[3];var im=q[2]+0.28; // a patona desce e espalha
  var pu=lin(t,q[2],im),yy=lerp(6.6,SY-0.05,pu*pu)+(t>im?0.18*Math.exp(-(t-im)*6)*Math.sin((t-im)*25):0)+3.6*ez(lin(t,q[4]-0.35,q[4]));
  if(t>=q[2]){PWW.visible=true;PWW.scale.setScalar(1.15);PWW.position.set(0,yy,0.25);PWW.rotation.set(0,0,0.04*Math.sin(t*9));}
  if(t>im){var f=t-im;[[G1,-1],[G2,1]].forEach(function(g){if(f>0.95){g[0].visible=false;return;}g[0].position.x+=g[1]*(f*0.5);g[0].position.y+=3.2*f-5.2*f*f;g[0].rotation.z-=g[1]*f*9;g[0].scale.multiplyScalar(1-0.75*S(f,0.25,0.95));});}});
 }
// ----- crianças -----
function YF(p){return yawTo(p,[p[0]*-0.6,p[1]+1.5]);} // meio de lado, meio para a câmera
function toC(p){return p[0]<0?1.05:-1.05;}
function pump(ts){return function(t){var k=0;ts.forEach(function(q){k=Math.max(k,1-Math.abs(t-q)/0.26);});k=ez(Math.max(0,k));return {face:k>0.3?'happy':'focus',y:0.05*k,A:{aLx:-1.25,aLz:0.35,eL:-0.35,aRx:lerp(-2.1,-1.05,k),aRz:-0.28,eR:lerp(-0.9,-0.35,k)}};};}
function throwP(r){return function(t){var k=back(lin(t,r-0.12,r+0.2)),q=t<r-0.12?0.5+0.5*Math.sin((t-r)*12):0;return {face:t<r?'focus':'happy',pitch:0.1*k,A:{aLx:-1.0,aLz:0.3,eL:-0.6,aRx:t<r-0.12?-2.0+0.4*q:lerp(-2.0,-1.5,k),aRz:-0.1,eR:lerp(-0.9,-0.05,k)}};};}
var LOOKU=function(t){return {face:'wow',A:{hx:-0.3,aLx:-0.6,aRx:-0.6,aLz:-0.4,aRz:0.4,eL:-0.8,eR:-0.8}};};
var PAW=function(t){var k=Math.sin(t*2*PI*BPM/120);return {face:'tongue',y:0.07*Math.abs(k),roll:0.06*k,A:{aLx:-1.5+0.3*Math.max(0,k),aRx:-1.5+0.3*Math.max(0,-k),aLz:0.1,aRz:-0.1,eL:-1.5-0.5*Math.max(0,k),eR:-1.5-0.5*Math.max(0,-k)}};}; // mãozinhas de patinha
var WON=function(t){return {face:'happy',y:0.16*Math.abs(Math.sin(t*8))};};
var SAD=function(t){return {face:'search',A:{aLx:-0.7,aRx:-0.7,aLz:-0.7,aRz:0.7,eL:-1.0,eR:-1.0,hz:0.2}};};
var P0={leo:FLt,bia:FRt,teo:BLt,duda:BRt};
NM.forEach(function(n){var fr=n==='leo'||n==='bia',p=P0[n],o=trk(p,fr?toC(p):0);TL[n]=o.c;
 o.act(0,3.0,'none',pump([0.2,1.2,2.25]));o.act(3.0,4.3,'none',throwP(3.25));
 o.act(4.3,7.0,'dance',{st:STY[n]},0);
 if(fr){var r=n==='leo'?8.45:10.35;o.turn(7.05,toC(p));
  if(n==='bia')o.act(7.4,9.4,'none',pump([7.9,8.5]));
  o.act(n==='leo'?7.4:9.6,r+0.9,'none',throwP(r));o.act(r+0.9,13.6,'none',LOOKU);
  if(n==='bia')o.act(13.7,15.0,'cheer',WON,-0.4);else o.act(13.7,15.0,'none',SAD);}
 else{o.act(7.4,11.4,'clap');o.act(11.5,13.6,'none',LOOKU);o.act(13.7,15.0,'cheer',WON);}
 function cho(c,um,w){o.act(c[0]-0.05,c[2]+0.65,'dance',{st:w},0);if(um)o.act(um[0]-0.1,um[2]+0.5,'none',pump(um));}
 cho(CHO[0],[17.3,17.8,18.45],(STY[n]+1)%4);
 // troca: Léo e Bia vão para trás por fora, Teo e Duda vêm por dentro
 var sg=p[0]<0?-1:1;
 if(fr){o.go(19.2,21.6,[[sg*2.35,-0.5],[sg*2.2,-1.8],[sg*1.0,-2.1]],0,'run');o.act(21.7,26.4,'clap');}
 else{o.go(19.2,21.6,[[sg*0.95,-1.0],[sg*1.45,0.1]],toC([sg,0]),'run');}
 if(n==='teo'||n==='duda'){var r2=n==='teo'?23.2:25.3;if(n==='duda')o.act(21.8,24.2,'none',pump([22.6,23.2]));o.act(n==='teo'?21.9:24.4,r2+0.8,'none',throwP(r2));o.act(r2+0.8,28.8,'none',LOOKU);
  if(n==='teo')o.act(28.9,30.2,'cheer',WON,0.4);else o.act(28.9,30.2,'none',SAD);}
 else{o.act(26.5,28.8,'none',LOOKU);o.act(28.9,30.2,'cheer',WON);}
 o.act(30.3,32.0,'dance',{st:(STY[n]+2)%4},0);cho(CHO[2],null,STY[n]);
 // final: Bia volta para a frente, Duda vai para trás
 if(n==='bia')o.go(34.3,36.6,[[0.95,-1.0],FRt],toC(FRt),'run');
 else if(n==='duda')o.go(34.3,36.6,[[2.35,-0.5],[2.2,-1.8],BRt],0,'run');
 else o.act(34.3,36.0,'none',pump([34.5,35.0,35.6]));
 o.act(36.7,38.7,'dance',{st:(STY[n]+1)%4},0);
 if(n==='teo'||n==='bia'){var f=n==='teo'?toC(FLt):toC(FRt),a=n==='teo'?39.25:39.8,b=n==='teo'?42.5:42.9;o.turn(38.75,f);o.act(a-0.35,40.6,'none',throwP(a));
  o.act(40.7,42.1,'none',function(t){return ext({pitch:-0.14},LOOKU,t);});o.act(b-0.35,43.8,'none',throwP(b));o.act(43.9,45.3,'none',function(t){return ext({pitch:-0.14},LOOKU,t);});}
 else{o.act(38.9,40.6,'clap');o.act(40.7,42.1,'none',LOOKU);o.act(42.2,43.8,'clap');o.act(43.9,45.3,'none',LOOKU);}
 o.act(45.4,47.1,'laugh',{face:'tongue'},0);
 o.act(47.1,49.3,'none',PAW);o.act(49.3,51.0,'none',pump([49.5,50.0,50.6]));o.act(51.1,53.5,'none',PAW);
 o.act(53.55,55.3,'dance',{st:STY[n]});o.act(55.35,56.2,'none',PAW);
 o.act(56.2,56.9,'cheer',WON);o.wait(56.9);
 o.c.push(cust(56.9,END+2,function(t){return {p:o.p,yaw:0,pose:'wave',b:t*BPM/60,face:'happy'};}));
 TL[n]=o.c;});
// ----- Pipoca juiz no caixote -----
var d=trk(DG0,0,{idle:'sit'});
function DP(a,b,ps,ex){d.act(a,b,ps,ex);}
DP(0,3.0,'sit',{tailF:20});DP(3.2,4.2,'bark');DP(4.3,7.0,'party',function(t){return {y:0.12*Math.abs(Math.sin(t*6)),pose:'stand'};});
DP(8.5,9.2,'sit',{hx:-0.3,hz:-0.25});DP(10.4,11.2,'sit',{hx:-0.3,hz:0.25});DP(11.5,13.6,'sit',{hx:-0.45});DP(13.8,14.8,'bark');
DP(15.0,17.1,'paw',function(t){return {pw:0.6+0.4*Math.sin(t*7)};});DP(19.2,21.6,'paw',function(t){return {pw:0.6+0.4*Math.sin(t*7)};});
DP(23.3,24.2,'sit',{hx:-0.3,hz:-0.25});DP(25.4,28.8,'sit',{hx:-0.45});DP(28.9,30.0,'bark');DP(30.3,32.0,'hind',{wig:0.6,y:-0.1});DP(32.1,35.8,'paw',function(t){return {pw:0.6+0.4*Math.sin(t*7)};});
DP(39.0,40.4,'sit',{hx:-0.25});DP(40.5,42.1,'paw',function(t){return {pw:1.25*back(lin(t,40.5,40.75)),tailF:40};});DP(42.2,43.7,'sit',{hx:-0.2});DP(43.75,45.4,'paw',function(t){return {pw:1.25*back(lin(t,43.75,44.0)),tailF:40};});
DP(45.5,47.1,'hind',{wig:0.6,y:-0.1});DP(47.1,55.3,'paw',function(t){return {pw:0.7+0.4*Math.sin(t*2*PI*BPM/120),tailF:34,y:0.06*Math.abs(Math.sin(t*PI*BPM/60))};});DP(55.4,56.3,'paw',{pw:1.3});DP(56.3,END+2,'hind',{wig:0.6,y:-0.1});DG=d.c;
dogState=function(t){var s=clipAt(DG,t);s.y=(s.y||0)+DY;return s;};
EXTRA=function(t){symbols(t);};
BURST=[[3.3,[0,0],2.8],[13.8,[1.45,0],2.6],[29.0,[-1.45,0],2.6],[56.3,[0,0],2.6]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.4),V(p[0]+0.6,0,p[1]+0.4),V(p[0]-0.6,0,p[1]+0.4),V(p[0]+0.6,0,p[1]-0.4),V(p[0]-0.45,h||2.7,p[1]),V(p[0]+0.45,h||2.7,p[1])];}
var PKI=PK(FLt).concat(PK(FRt),PK(BLt),PK(BRt),[V(-0.5,0.1,1.2),V(0.5,0.1,1.2)]),PSY=PKI.concat([V(-2.05,4.0,0),V(2.05,4.0,0)]),PSW=PSY.concat(PK([-2.35,-0.6]),PK([2.35,-0.6]));
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),42,m||{l:0.03,t:0.19,b:0.08,low:1});};}
var FL=function(){return fit(PKI,0,22,42,{l:0.05,t:0.37,b:0.06,low:1});};
SH=[[0,4.3,CA(-10,0,34,24,0,4.3,PKI)],[4.3,7.2,CA(12,-4,30,24,4.3,7.2,PKI)],[7.2,11.4,CA(-18,-6,18,16,7.2,11.4,PSY)],[11.4,15.0,CA(6,16,14,16,11.4,15.0,PSY)],
 [15.0,19.0,CA(0,-8,20,24,15.0,19.0,PSY)],[19.0,22.2,CA(-14,10,38,32,19.0,22.2,PSW)],[22.2,26.1,CA(9,2,18,16,22.2,26.1,PSY)],[26.1,30.2,CA(-4,-14,14,16,26.1,30.2,PSY)],
 [30.2,34.1,CA(12,0,26,20,30.2,34.1,PSY)],[34.1,38.8,CA(14,-8,38,24,34.1,38.8,PSW)],[38.8,42.1,CA(-12,-4,16,14,38.8,42.1,PSY)],[42.1,45.4,CA(12,4,16,14,42.1,45.4,PSY)],
 [45.4,49.2,CA(-20,-4,26,20,45.4,49.2,PSY)],[49.2,51.2,CA(16,10,30,26,49.2,51.2,PKI)],[51.2,53.4,CA(8,0,22,22,51.2,53.4,PSY)],[53.4,54.1,function(t){return mixCam(CA(0,0,22,22,0,1,PSY)(t),FL(),ez(lin(t,53.4,54.1)));}],[54.1,END+2,FL]];
EV=[];
