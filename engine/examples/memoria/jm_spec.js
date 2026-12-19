// ===== Jogo da Memória Gigante — vídeo 106 (MPB de gestos; tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var END=51.1,T={FLING:40.95,DANCE:44.6,WAVE:46.3,END:END},NM=['leo','bia','teo','duda'];
// ----- cartas gigantes: 2 colunas x 3 fileiras -----
var CW=1.42,CD=1.62,CX=0.84,CZ=[-2.35,-0.5,1.35],CY=0.21;
var SC3={c:0xff4f5f,q:0x3f8cff,t:0xffc21f};
function cardTex(k){var c=document.createElement('canvas');c.width=448;c.height=512;var x=c.getContext('2d');
 if(k==='b'){x.fillStyle='#7a5cf0';x.fillRect(0,0,448,512);x.strokeStyle='#ffd23f';x.lineWidth=16;x.strokeRect(22,22,404,468);x.fillStyle='rgba(255,255,255,0.14)';for(var i=0;i<6;i++)for(var j=0;j<7;j++){x.beginPath();x.arc(60+i*66,62+j*66,9,0,6.3);x.fill();}
  x.fillStyle='#fff';x.beginPath();x.ellipse(224,300,72,58,0,0,6.3);x.fill();[[128,216],[190,166],[258,166],[320,216]].forEach(function(p){x.beginPath();x.ellipse(p[0],p[1],29,38,0,0,6.3);x.fill();});}
 else{x.fillStyle='#fffdf5';x.fillRect(0,0,448,512);x.strokeStyle={c:'#ff4f5f',q:'#3f8cff',t:'#ffb300'}[k];x.lineWidth=18;x.strokeRect(22,22,404,468);x.fillStyle={c:'#ff4f5f',q:'#3f8cff',t:'#ffc21f'}[k];
  var fy=262;if(k==='c'){x.beginPath();x.arc(224,256,140,0,6.3);x.fill();}if(k==='q'){x.fillRect(90,122,268,268);}if(k==='t'){x.beginPath();x.moveTo(224,96);x.lineTo(384,384);x.lineTo(64,384);x.closePath();x.fill();fy=300;}
  x.fillStyle='#2b2b3a';[-42,42].forEach(function(d){x.beginPath();x.ellipse(224+d,fy-18,13,20,0,0,6.3);x.fill();});x.lineWidth=11;x.lineCap='round';x.strokeStyle='#2b2b3a';x.beginPath();x.arc(224,fy+12,32,0.15*PI,0.85*PI);x.stroke();}
 var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.anisotropy=8;return t;}
var CT={b:cardTex('b'),c:cardTex('c'),q:cardTex('q'),t:cardTex('t')};
// layout: [forma, coluna, fileira]
var CDS=[['c',-1,2],['t',1,2],['q',-1,1],['c',1,1],['t',-1,0],['q',1,0]].map(function(q){var g=new THREE.Group();scene.add(g);var b=box(CW,0.09,CD,0xffffff);g.add(b);
 function pl(k,s){var m=new THREE.Mesh(new THREE.PlaneGeometry(CW*0.97,CD*0.97),new THREE.MeshStandardMaterial({map:CT[k],roughness:0.7}));m.rotation.order='YXZ';m.rotation.x=-s*PI/2;if(s<0)m.rotation.z=PI;m.position.y=s*0.047;m.receiveShadow=true;g.add(m);}
 pl(q[0],1);pl('b',-1);return {g:g,k:q[0],x:q[1]*CX,z:CZ[q[2]],ev:[],gl:99};});
// gramado/tapete claro embaixo das cartas
(function(){var m=box(3.9,0.06,6.2,0xfff0c4,{roughness:0.95});m.position.set(0,0.135,-0.5);scene.add(m);var m2=box(4.15,0.05,6.45,0xff8fb0,{roughness:0.95});m2.position.set(0,0.12,-0.5);scene.add(m2);})();
// viradas: carta começa virada para cima (mostra), todas viram em 2,9..3,9
CDS.forEach(function(c,i){c.ev.push([2.7+i*0.16,0.5]);});
function flipAt(i,t){CDS[i].ev.push([t,0.62]);}
var F1=5.35,F2=9.95,F3=21.35,F4=26.0,F5=30.75;
flipAt(0,F1);flipAt(3,F2);flipAt(2,F3);flipAt(5,F4);flipAt(4,F5);flipAt(1,T.FLING);
var PAIR=[[0,10.55],[3,10.55],[2,26.65],[5,26.65],[4,41.75],[1,41.75]];
function cards(t){CDS.forEach(function(c,i){var a=0,y=0;c.ev.forEach(function(e,j){var u=lin(t,e[0],e[0]+e[1]);if(u>0){a+=PI*ez(u);y+=Math.sin(PI*u)*(i===1&&j===1?1.5:1.05);}});
 var up=0;PAIR.forEach(function(p){if(p[0]===i){up=Math.max(0,Math.sin(PI*lin(t,p[1],p[1]+0.5)))*0.5;}});
 var s=t<0.9?back(lin(t,0.1+i*0.11,0.45+i*0.11)):1;c.g.visible=s>0.01;c.g.scale.setScalar(Math.max(0.01,s));
 c.g.position.set(c.x,CY+y+up,c.z);c.g.rotation.set(0,0,(c.x<0?-1:1)*a);});}
// ----- formas 3D flutuantes -----
function mkShape(k){var g=new THREE.Group(),s=new THREE.Shape(),h=new THREE.Path(),i;
 if(k==='c'){s.absarc(0,0,0.62,0,2*PI,false);h.absarc(0,0,0.4,0,2*PI,true);}
 if(k==='q'){s.moveTo(-0.58,-0.58);s.lineTo(0.58,-0.58);s.lineTo(0.58,0.58);s.lineTo(-0.58,0.58);s.closePath();h.moveTo(-0.36,-0.36);h.lineTo(-0.36,0.36);h.lineTo(0.36,0.36);h.lineTo(0.36,-0.36);h.closePath();}
 if(k==='t'){s.moveTo(-0.72,-0.52);s.lineTo(0.72,-0.52);s.lineTo(0,0.74);s.closePath();h.moveTo(-0.34,-0.3);h.lineTo(0,0.3);h.lineTo(0.34,-0.3);h.closePath();}
 s.holes.push(h);var m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:0.2,bevelEnabled:true,bevelSize:0.04,bevelThickness:0.04,bevelSegments:3,curveSegments:36}),mat(SC3[k],{roughness:0.25}));m.position.z=-0.1;m.castShadow=true;g.add(m);scene.add(g);return g;}
var SHP={c:mkShape('c'),q:mkShape('q'),t:mkShape('t')};
var SHW=[['c',6.3,9.4,0],['q',22.3,27.6,0],['t',31.6,34.5,0],['c',16.3,20.2,-1.5],['q',17.12,20.2,0],['t',17.84,20.2,1.5],['t',41.8,44.0,0]];
function shapes(t){['c','q','t'].forEach(function(k){SHP[k].visible=false;});SHW.forEach(function(w){if(t<w[1]||t>=w[2])return;var g=SHP[w[0]],s=back(lin(t,w[1],w[1]+0.35))*(1-S(t,w[2]-0.2,w[2]));g.visible=true;g.scale.setScalar(Math.max(0.01,s*(w[2]-w[1]>3.5||w[1]===22.3||w[1]===6.3||w[1]===31.6||w[1]===41.8?1.25:1.05)));
 g.position.set(w[3],3.75+0.08*Math.sin(t*4+w[3]),-2.9);g.rotation.set(0.0,0.5*Math.sin(t*2.4+w[3]),0.05*Math.sin(t*5));});}
// ----- crianças -----
var P0={leo:[-2.08,0.75],bia:[-2.08,-1.5],teo:[2.08,0.75],duda:[2.08,-1.5]};
var K0={leo:[-2.2,-2.6],bia:[-1.5,-5.0],teo:[2.2,-2.6],duda:[1.5,-5.0]};
var ARMS={leo:[],bia:[],teo:[],duda:[]}; // [forma,t0,t1]
NM.forEach(function(n){ARMS[n]=[['c',7.0,9.4],['q',23.0,25.4],['t',32.2,34.5],['c',16.28,17.1],['q',17.12,17.82],['t',17.84,18.6],['c',T.DANCE+0.2,45.6],['q',45.68,46.35]];});
function gy(n){return P0[n][0]<0?0.62:-0.62;} // meio de lado, meio para a câmera
function cy(n,i){return yawTo(P0[n],[CDS[i].x,CDS[i].z]);}
var GEST=function(t){var b=t*BPM/60*PI;return {face:'happy',roll:0.07*Math.sin(b),y:0.07*Math.abs(Math.sin(b))};};
var THINK=function(t){return {face:'search',A:{aRx:-1.9,aRz:-0.35,eR:-1.75,aLx:-0.75,aLz:0.5,eL:-1.1,hz:0.14*Math.sin(t*2.5)}};};
var WIN=function(t){return {face:'happy',y:0.16*Math.abs(Math.sin(t*7))};};
var LOOKD=function(t){return {face:'focus',A:{hx:0.3,aLx:-0.5,aRx:-0.5,eL:-0.8,eR:-0.8}};};
// vira a carta: agacha um passo mais perto e joga os braços para cima
function flipper(o,n,t0,ci){var p=P0[n],c=[CDS[ci].x,CDS[ci].z],d=Math.hypot(c[0]-p[0],c[1]-p[1]);var q=[p[0]+(c[0]-p[0])*0,p[1]+(c[1]-p[1])*0.55];
 var y=yawTo(q,c);o.go(t0-0.95,t0-0.35,[q],y,'walk');
 o.act(t0-0.35,t0+0.55,'none',function(t,u){var dn=S(t,t0-0.35,t0-0.08)*(1-S(t,t0,t0+0.25)),up=S(t,t0,t0+0.22);return {face:t<t0?'focus':'happy',pitch:0.55*dn,y:0.14*Math.sin(PI*lin(t,t0,t0+0.4)),A:{aLx:lerp(-0.8*dn-0.1,-2.7,up),aRx:lerp(-0.8*dn-0.1,-2.7,up),aLz:0.15,aRz:-0.15,eL:-0.2,eR:-0.2,hx:-0.2*up}};});
 o.go(t0+0.6,t0+1.15,[p],gy(n),'walk');}
NM.forEach(function(n,i){var o=trk(K0[n],yawTo(K0[n],P0[n]));TL[n]=o.c;var d4=function(a,b,st){o.act(a,b,'dance',{st:st});};
 o.go(0.05,1.5,[P0[n]],gy(n),'run');o.act(1.55,2.65,(i%2)?'clap':'cheer');o.act(2.7,4.1,'none',LOOKD,gy(n)*1.8);
 if(n==='leo')flipper(o,n,F1,0);else o.act(4.3,6.2,'none',i===3?THINK:LOOKD);
 o.act(6.55,9.4,'none',GEST,gy(n)*0.5);
 if(n==='leo')0;if(n==='teo')flipper(o,n,F2,3);else o.act(9.45,10.45,'none',LOOKD,gy(n)*1.6);
 o.act(11.1,11.6,'cheer',WIN);
 d4(11.7,14.0,STY[n]);o.act(14.0,15.5,'none',function(t){var k=Math.abs(Math.sin((t-14)*PI*1.75));return {face:'happy',A:{aRx:-2.55,aRz:-0.32,eR:-1.5,aLx:-0.9,eL:-1.2,hz:0.12*Math.sin(t*6)},y:0.05*k};});
 o.act(15.5,16.2,'clap');o.act(16.2,18.6,'none',GEST,gy(n)*0.5);d4(18.65,20.3,(STY[n]+1)%4);
 if(n==='bia')flipper(o,n,F3,2);else o.act(20.5,22.2,'none',n==='leo'?THINK:LOOKD,gy(n));
 o.act(22.6,25.35,'none',GEST,gy(n)*0.5);
 if(n==='duda')flipper(o,n,F4,5);else o.act(25.4,26.5,'none',LOOKD,gy(n)*1.6);
 o.act(27.2,28.0,'cheer',WIN);o.act(28.05,29.6,n==='duda'||n==='leo'?'clap':'dance',{st:1});
 if(n==='bia')flipper(o,n,F5,4);else o.act(29.7,31.4,'none',n==='teo'?THINK:LOOKD,gy(n));
 o.act(31.95,34.5,'none',GEST,gy(n)*0.5);
 // cadê o par?
 o.act(34.55,36.9,'none',function(t){var q=Math.sin((t-34.55)*3.4+i);return {face:'search',yaw:gy(n)*0.8+0.8*q,A:{aRx:-1.95,aRz:-0.3,eR:-1.7,aLx:-0.6,aLz:-0.5,eL:-0.9,hx:0.1}};},gy(n)*0.8);
 var DY=cy(n,1);
 o.act(37.0,39.5,'none',function(t){var k=S(t,38.2,38.5);return {face:t<38.2?'wow':'tongue',y:0.04*k*Math.abs(Math.sin(t*12)),A:{aLx:lerp(-1.5,-1.0,k),aRx:lerp(-1.5,-1.0,k),aLz:0.25,aRz:-0.25,eL:lerp(-1.75,-1.1,k),eR:lerp(-1.75,-1.1,k)}};},DY);
 if(n==='teo')flipper(o,n,T.FLING,1);else o.act(40.0,42.1,'none',function(t){return {face:'wow',A:{hx:-0.25*S(t,41,41.3),aLx:-1.2,aRx:-1.2,aLz:-0.5,aRz:0.5,eL:-0.8,eR:-0.8}};});
 o.act(42.2,43.9,'cheer',WIN,gy(n)*0.5);
 o.act(43.95,T.WAVE,'none',GEST,0);
 o.c.push(cust(o.t,END+2,function(t){return {p:P0[n],yaw:0,pose:'wave',b:t*BPM/60+(i%2)*0.5,face:(Math.floor(t)%3)?'happy':'tongue'};}));});
function armPose(t){NM.forEach(function(n){var k=KIDS[n];k.aL.e.rotation.z=k.aR.e.rotation.z=0;ARMS[n].forEach(function(a){var w=S(t,a[1]-0.12,a[1]+0.28)*(1-S(t,a[2]-0.05,a[2]+0.25));if(a[2]-a[1]<1.2)w=S(t,a[1]-0.1,a[1]+0.18)*(1-S(t,a[2]-0.1,a[2]+0.15));if(w<=0)return;
  var P={c:[-2.2,-1.75],q:[-PI/2,-PI/2],t:[-PI,-0.5]}[a[0]];var sw=0.06*Math.sin(t*BPM/60*PI);
  [[k.aL,1],[k.aR,-1]].forEach(function(q){var r=q[0];r.s.rotation.x=lerp(r.s.rotation.x,0.0,w);r.s.rotation.z=lerp(r.s.rotation.z,q[1]*P[0]+sw,w);r.e.rotation.x=lerp(r.e.rotation.x,0,w);r.e.rotation.z=q[1]*P[1]*w;});});});}
// ----- Pipoca -----
var SIT=[CDS[1].x,CDS[1].z],DF=[0,2.95],YC=0.16;
var d=trk([0,-4.6],0,{idle:'sit',walk:'dwalk'});
d.go(0.4,2.0,[[0,-3.6],[0,2.2],DF],0,'drun');d.act(2.1,2.7,'bark');
d.act(5.9,6.6,'bark');d.act(7.1,9.3,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.6});d.act(10.6,11.4,'party');d.act(11.8,13.9,'party');
d.act(16.2,18.5,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.6});d.act(23.1,25.3,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.6});d.act(26.7,27.4,'party');
// vai cheirar a última carta e senta em cima
d.go(27.7,29.0,[[0.5,2.6],[SIT[0],SIT[1]+0.25],[SIT[0],SIT[1]-0.1]],0.0,'sniff');
d.c.push(cust(d.t,T.FLING,function(t){var no=t>38.2&&t<39.6,in2=t>34.5&&t<36.9;return {p:[SIT[0],SIT[1]-0.1],yaw:-0.15,pose:'sit',tailF:no?8:26,tailA:1.0,hz:in2?0.25*Math.sin(t*3):0,hx:-0.05,hyaw:no?0.55*Math.sin(t*11):0};}));
d.c.push(cust(T.FLING,T.FLING+1.05,function(t,u){return {p:[lerp(SIT[0],0,u),lerp(SIT[1]-0.1,DF[1],u)],yaw:-0.15+0.15*u,pose:'stand',pitch:-2*PI*ez(u),y:2.5*4*u*(1-u)+0.45*Math.sin(PI*u),legs:[-0.8,-0.8,0.8,0.8],tailF:40};}));d.t=T.FLING+1.05;d.p=DF;d.y=0;
d.act(42.05,43.9,'bark');d.act(43.95,47.0,'party');d.act(47.0,END+2,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.65});DG=d.c;
dogState=function(t){var s=clipAt(DG,t);if(s.p[1]<2.6&&t<T.FLING)s.y=(s.y||0)+0.13*S(2.6-s.p[1],0,0.4);return s;};
// medalha do Pipoca
var MED=(function(){var g=new THREE.Group();var r=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.05,28),mat(0xffd23f,{roughness:0.2,metalness:0.3}));r.rotation.x=PI/2;g.add(r);var st=new THREE.Shape();for(var j=0;j<10;j++){var q=j%2?0.06:0.14,an=j*PI/5+PI/2;st[j?'lineTo':'moveTo'](Math.cos(an)*q,Math.sin(an)*q);}var sm=new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:0.03,bevelEnabled:false}),mat(0xff5d8f));sm.position.z=0.025;g.add(sm);
 [-1,1].forEach(function(s){var l=box(0.07,0.3,0.03,0xe0303f);l.position.set(s*0.09,0.28,-0.02);l.rotation.z=-s*0.45;g.add(l);});g.position.set(0,0.42,0.5);dog.root.add(g);return g;})();
EXTRA=function(t){cards(t);shapes(t);armPose(t);var ds=dogState(t);dog.head.rotation.y=ds.hyaw||0;var m=back(lin(t,46.9,47.3));MED.visible=m>0.01;MED.scale.setScalar(Math.max(0.01,m*1.25));};
BURST=[[10.6,[0,0.2],2.2],[26.7,[0,-0.5],2.2],[41.8,[0,0.6],2.6],[46.95,[0,2.2],2.2]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.75,0,p[1]-0.4),V(p[0]+0.75,0,p[1]+0.4),V(p[0]-0.75,0,p[1]+0.4),V(p[0]+0.75,0,p[1]-0.4),V(p[0]-0.6,h||2.75,p[1]),V(p[0]+0.6,h||2.75,p[1])];}
var PA=[];NM.forEach(function(n){PA=PA.concat(PK(P0[n]));});PA=PA.concat(PK(DF,1.3),[V(-1.6,0,CZ[0]-0.9),V(1.6,0,CZ[0]-0.9)]);
var PS=PA.concat([V(-0.8,4.6,-2.9),V(0.8,4.6,-2.9)]);
var PDG=PK([SIT[0]-0.1,SIT[1]],1.9).concat(PK(P0.teo,2.75),[V(-0.5,0,CZ[2]+0.9)]);
var PL2=PK(P0.leo,2.9).concat(PK(P0.bia,2.9),[V(-2.5,4.5,-2.9),V(-0.9,4.5,-2.9)]),PR2=PK(P0.teo,2.9).concat(PK(P0.duda,2.9),[V(2.5,4.5,-2.9),V(0.9,4.5,-2.9)]),M2={l:0.05,t:0.2,b:0.05,low:1};
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.04,low:1});};}
var FL=function(){return fit(PA,0,30,44,{l:0.04,t:0.37,b:0.04,low:1});};
SH=[[0,4.3,CA(-16,0,56,44,0,4.3,PA)],[4.3,7.0,CA(-26,-16,36,32,4.3,7,PS)],[7.0,9.4,CA(-14,-4,20,24,7,9.4,PS)],[9.4,11.6,CA(20,10,44,38,9.4,11.6,PS)],[11.6,16.1,CA(-12,10,48,40,11.6,16.1,PA)],[16.1,20.5,CA(0,0,20,24,16.1,20.5,PS)],
 [20.5,23.0,CA(-30,-20,40,34,20.5,23,PS)],[23.0,25.4,CA(-8,0,22,22,23,25.4,PS)],[25.4,29.6,CA(24,8,46,40,25.4,29.6,PS)],[29.6,32.1,CA(-22,-12,42,34,29.6,32.1,PS)],[32.1,34.5,CA(14,4,20,24,32.1,34.5,PS)],[34.5,36.9,CA(-14,10,50,42,34.5,36.9,PA)],
 [36.9,39.7,CA(-14,-4,16,14,36.9,39.7,PDG,{l:0.04,t:0.26,b:0.07,low:1})],[39.7,43.9,CA(14,0,26,24,39.7,43.9,PS)],[43.9,46.2,function(t){return mixCam(CA(0,0,24,24,0,1,PS)(t),FL(),ez(lin(t,44.6,46.2)));}],[46.2,END+2,FL]];
EV=[];
