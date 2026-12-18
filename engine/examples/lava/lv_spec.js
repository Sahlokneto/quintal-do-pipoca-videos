// ===== O Chão é Lava! — vídeo 101 (swing, acumulativa; tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var T={LAVA:3.06,FAKE:45.2,FLOOR:47.0,BACK:48.2,DANCE:49.4,WAVE:52.4,END:56};
var END=T.END,NM=['leo','bia','teo','duda'],LX={leo:-2.25,bia:-0.75,teo:0.75,duda:2.25};
var ZS=-4.3,ZA=-2.65,ZC=-1.0,ZP=0.65,ZF=1.75,ZT=3.1,YS=0.36,YA=0.34,YC=0.56,YP=0.34,YT=0.2;
// ----- lava (textura que se mexe) -----
var LTX=(function(){var c=document.createElement('canvas');c.width=c.height=512;var x=c.getContext('2d');x.fillStyle='#e8410f';x.fillRect(0,0,512,512);
 for(var i=0;i<46;i++){var px=rnd(i+1)*512,py=rnd(i+77)*512,r=26+rnd(i+31)*44;for(var ox=-512;ox<=512;ox+=512)for(var oy=-512;oy<=512;oy+=512){x.fillStyle=i%3?'#ff7a1a':'#ffb52e';x.beginPath();x.ellipse(px+ox,py+oy,r,r*0.62,rnd(i)*3,0,6.3);x.fill();
   x.fillStyle=i%3?'#ffa02a':'#ffe066';x.beginPath();x.ellipse(px+ox,py+oy,r*0.55,r*0.32,rnd(i)*3,0,6.3);x.fill();}}
 var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(2.2,2.2);return t;})();
var lava=new THREE.Group();lava.position.set(0,0,-0.6);scene.add(lava);
(function(){var r=new THREE.Mesh(new THREE.CircleGeometry(1.03,64),new THREE.MeshBasicMaterial({color:col(0x8a2a0c)}));r.rotation.x=-PI/2;r.position.y=0.15;lava.add(r);
 var m=new THREE.Mesh(new THREE.CircleGeometry(1,64),new THREE.MeshBasicMaterial({map:LTX}));m.rotation.x=-PI/2;m.position.y=0.16;lava.add(m);})();
var BLB=[];[[-3.6,-2.2],[-1.5,-1.8],[0,-1.8],[1.5,-0.2],[3.4,-1.2],[-3.3,0.9],[0,-0.2],[-1.5,-0.1],[3.5,1.2],[1.5,-3.4],[-1.5,1.9],[-3.4,-3.6],[3.4,-3.2],[0,-3.4]].forEach(function(p,i){
 var b=new THREE.Mesh(new THREE.SphereGeometry(0.2,14,10),new THREE.MeshBasicMaterial({color:col(i%2?0xffc23d:0xff8a1f)}));b.position.set(p[0],0.16,p[1]);scene.add(b);BLB.push(b);});
function lavaK(t){return t<30?back(lin(t,T.LAVA,T.LAVA+0.8)):(t<T.BACK-0.1?1-ez(lin(t,T.FAKE,T.FAKE+0.9)):back(lin(t,T.BACK,T.BACK+0.8)));}
function lavaUp(t){var k=lavaK(t);lava.visible=k>0.02;lava.scale.set(4.5*k,1,5.4*k);LTX.offset.set(t*0.025,0.05*Math.sin(t*0.7));
 BLB.forEach(function(b,i){var u=((t*0.55+i*0.37)%1);var s=u<0.8?Math.sin(u/0.8*PI/2):Math.max(0,1-(u-0.8)/0.08);b.visible=k>0.9&&s>0.02;b.scale.set(s,s*1.1,s);});}
// ----- tábua, almofadas, caixotes, pneus, tapete -----
(function(){var p=box(6.3,0.16,1.15,0xb07a45);p.position.set(0,YS-0.08,ZS);scene.add(p);[-2.6,2.6,0].forEach(function(x){var l=box(0.4,0.22,0.9,0x8b5a2b);l.position.set(x,0.11,ZS);scene.add(l);});
 var AC={leo:0x7aa7ff,bia:0xffd23f,teo:0xc39bff,duda:0x5bd6a4};
 NM.forEach(function(n){var x=LX[n];
  var a=new THREE.Mesh(new THREE.SphereGeometry(0.62,20,14),mat(AC[n],{roughness:0.8}));a.scale.set(1,0.36,0.82);a.position.set(x,0.13,ZA);a.castShadow=true;a.receiveShadow=true;scene.add(a);
  var ab=new THREE.Mesh(new THREE.SphereGeometry(0.09,10,8),mat(0xffffff));ab.position.set(x,YA,ZA+0.0);ab.scale.y=0.4;scene.add(ab);
  var c=box(0.98,0.5,0.86,0xd09a5c);c.position.set(x,0.25,ZC);scene.add(c);[-0.17,0.0,0.17].forEach(function(y){var s=box(1.02,0.05,0.9,0x9a6a38);s.position.set(x,0.25+y*1.3,ZC);scene.add(s);});
  var t=new THREE.Mesh(new THREE.TorusGeometry(0.4,0.17,12,28),mat(0x2b2f3a,{roughness:0.8}));t.rotation.x=PI/2;t.position.set(x,0.18,ZP);t.castShadow=true;scene.add(t);
  var d=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.24,24),mat(0xe9edf2));d.position.set(x,0.2,ZP);scene.add(d);});
 var tp=box(6.3,0.12,1.5,0xe0484f);tp.position.set(0,0.14,ZT);scene.add(tp);
 [-2.6,-1.3,0,1.3,2.6].forEach(function(x,i){var s=box(0.55,0.02,1.5,i%2?0xffd23f:0xffffff);s.position.set(x,0.21,ZT);s.castShadow=false;scene.add(s);});})();
// ----- altura do apoio de cada criança -----
var HTS={};NM.forEach(function(n){HTS[n]=[[-1,0]];});
function htAt(n,t){var l=HTS[n],v=0;for(var i=0;i<l.length;i++)if(t>=l[i][0])v=l[i][1];return v;}
stateOf=function(n,t){var s=clipAt(TL[n],t);if(!s.abs)s.y=(s.y||0)+htAt(n,t);return s;};
// pulo com estilo
function hop(o,n,t0,d,z,y1,o2){o2=o2||{};o.wait(t0);t0=o.t;var a=o.p,b=[o2.x==null?LX[n]:o2.x,z],y0=htAt(n,t0-0.01),ya=o.y,yb=o2.yaw==null?0:o2.yaw,spin=o2.spin||0;
 o.c.push(cust(t0,t0+d,function(t,u){var s=Math.sin(PI*u);return {abs:1,p:L2(a,b,u),yaw:lerpAng(ya,yb,u)+spin*2*PI*ez(u),pose:'none',y:lerp(y0,y1,u)+(o2.h||0.85)*s,pitch:0.1*s,face:s>0.5?'happy':'focus',
  A:{aLx:-2.6*s-0.2,aRx:-2.6*s-0.2,aLz:-0.35,aRz:0.35,eL:-0.2,eR:-0.2,lL:-0.8*s,lR:(n==='leo'?0.4:-0.8)*s}};}));
 HTS[n].push([t0+d,y1]);o.t=t0+d;o.p=b;o.y=yb;return o;}
var NO=function(t){return {face:'focus',A:{aRx:-1.7,aRz:0.35*Math.sin(t*7),eR:-0.9,aLx:-0.5,eL:-1.0,hy:0.22*Math.sin(t*7)}};}; // dedinho "não pode"
var AIM=function(t){return {face:'focus',y:-0.02,pitch:0.14,A:{aLx:0.7,aRx:0.7,lL:-0.1,lR:-0.1}};};
var WOWP=function(t){return {face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}};}; // mãos no rosto
var WIN=function(t){return {face:'happy',y:0.14*Math.abs(Math.sin(t*7))};};
var K0={leo:[-1.7,-7.6],bia:[-0.6,-8.0],teo:[0.6,-8.0],duda:[1.7,-7.6]};
NM.forEach(function(n,i){var o=trk(K0[n],0);TL[n]=o.c;
 o.go(0.1,2.75,[[LX[n]*0.8,-6.4],[LX[n],-5.35]],0,'run');o.act(2.75,3.15+0.08*i,'none',{face:'wow',A:{aLx:-1.2,aRx:-1.2,aLz:-0.6,aRz:0.6}});
 hop(o,n,3.2+0.1*i,0.6,ZS,YS);
 var DN=function(a,b,st){o.act(a,b,'dance',{st:st});};
 o.act(4.5,5.6,'laugh');o.act(5.7,8.3,'none',NO);
 if(n==='leo'){o.act(8.5,10.54,'none',AIM);hop(o,n,10.54,0.6,ZA,YA);o.act(11.2,12.2,'cheer',WIN);}
 else{o.act(8.5,10.5,'stand',{face:'search',A:{aRx:-1.5,eR:0}});o.act(10.6,11.9,'clap');}
 // Pipoca passeando na lava
 o.act(12.2,14.6,'none',function(t){return ext({},WOWP,t);});
 o.act(14.8,16.3,'none',NO);
 if(n==='bia'){hop(o,n,16.55,0.62,ZA,YA,{spin:1});hop(o,n,17.4,0.65,ZC,YC,{spin:1,h:1.0});o.act(18.1,19.8,'cheer',WIN);}
 else o.act(16.5,19.6,'clap');
 DN(19.9,21.7,(STY[n]+1)%4);o.act(21.8,23.4,'none',NO);
 if(n==='teo'){hop(o,n,23.7,0.55,ZA,YA);hop(o,n,24.5,0.6,ZC,YC,{h:0.95});hop(o,n,25.5,0.65,ZP,YP,{h:0.8});o.act(26.2,27.3,'cheer',WIN);
  o.c.push(cust(27.3,33.0,function(t){var k=S(t,27.4,28.4)*(1-S(t,31.0,31.6)),lean=S(t,28.6,30.6)*(1-S(t,31.0,31.5));
   return {p:[LX.teo,ZP],yaw:0,pose:'none',pitch:0.36*lean,roll:0.2*k*Math.sin(t*5.2),face:t<31.1?'wow':'happy',
    A:t<31.4?{aLx:-1.6+1.3*k*Math.sin(t*11),aRx:-1.6-1.3*k*Math.sin(t*11),aLz:-0.9,aRz:0.9,eL:-0.2,eR:-0.2,lL:-0.75*k*Math.max(0,Math.sin(t*2.6)),lR:0}:{aLx:-0.3,aRx:-2.2,aRz:-0.3,eR:-1.6}};}));o.t=33.0;
  o.act(33.0,34.3,'cheer',WIN);}
 else{o.act(23.6,27.0,'clap');o.act(27.6,31.2,'none',function(t){return ext({},WOWP,t);});o.act(31.4,34.2,'cheer',WIN);}
 o.act(34.5,36.1,'none',NO);
 if(n==='duda'){hop(o,n,36.25,0.5,ZA,YA);hop(o,n,36.9,0.45,ZC,YC,{h:0.8});hop(o,n,37.45,0.45,ZP,YP,{h:0.7});hop(o,n,38.2,0.7,ZT,YT,{h:1.1,spin:1});o.act(38.95,40.6,'cheer',WIN);}
 else{o.act(36.2,39.0,'clap');o.act(39.0,40.6,'cheer',WIN);}
 var LOOKP=yawTo([LX[n],o.p[1]],[0,ZF]);
 o.act(40.8,43.3,'none',function(t){return ext({},WOWP,t);},n==='duda'?yawTo([LX.duda,ZT],[0.2,ZF]):LOOKP*0.6);
 o.act(43.4,45.1,'none',{face:'search',A:{aLx:-0.8,aRx:-0.8,aLz:-0.8,aRz:0.8,eL:-0.9,eR:-0.9,hz:0.2}});
 o.act(45.2,46.9,'laugh',{face:'tongue'},0);
 // todo mundo no chão
 if(n==='leo'){hop(o,n,46.95,0.42,ZC,YC,{h:0.7});hop(o,n,47.42,0.42,ZP,YP,{h:0.6});hop(o,n,47.88,0.5,ZF,0,{h:0.7});}
 if(n==='bia'){hop(o,n,47.2,0.45,ZP,YP,{h:0.6});hop(o,n,47.72,0.55,ZF,0,{h:0.7,spin:1});}
 if(n==='teo')hop(o,n,47.45,0.65,ZF,0,{h:1.1});
 if(n==='duda'){hop(o,n,47.45,0.65,ZF,0,{h:1.0,spin:1});}
 o.act(48.45,T.DANCE-0.35,'cheer',WIN);
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var DH=[0,ZT+0.05],DW=ZF+0.05;
var d=trk(DH,0,{idle:'sit',walk:'dwalk'});
d.act(1.5,2.0,'bark');d.act(5.9,6.4,'bark');
d.go(11.2,12.4,[[-1.6,2.6],[-1.95,DW]],PI/2,'drun');d.go(12.4,14.4,[[1.95,DW]],0,"dwalk",{tailF:30,tailA:1.1});d.go(14.4,15.6,[[2.4,2.7],[-0.75,ZT+0.05]],0,'drun');
d.act(18.6,19.1,'bark');
d.go(29.4,30.5,[[-0.1,ZF],[0.75,ZF+0.06]],PI,'drun',{tailF:40});
d.c.push(cust(30.5,32.0,function(t){var k=ez(lin(t,30.5,30.9))*(1-ez(lin(t,31.6,32.0)));return {p:[0.75,ZF+0.06-0.12*k],yaw:PI,pose:'hind',lift:k*0.95,wig:0.3,tailF:40};}));d.t=32.0;d.p=[0.75,ZF+0.06];d.y=PI;
d.turn(32.0,0);d.act(32.3,33.0,'bark');d.go(33.1,34.3,[[-0.4,2.5],[-0.75,ZT+0.05]],0,'dwalk');
d.go(40.3,41.3,[[-0.4,2.4],[0,ZF]],PI/2,'dwalk');
// deita de barriga para cima e rola
d.c.push(cust(41.3,44.5,function(t){var k=ez(lin(t,41.4,41.9)),r=t<43.3?PI*k:PI+2*PI*(ez(lin(t,43.3,43.85))-ez(lin(t,43.85,44.4)));var w=Math.abs(Math.sin(r/2));
 var x=-1.3*(ez(lin(t,43.3,43.85))-ez(lin(t,43.85,44.4)));
 return {p:[x,ZF],yaw:PI/2*0.0+PI/2,pose:'stand',roll:r,y:0.16+0.86*w*w,legs:t>41.9?[0.5*Math.sin(t*9),-0.5*Math.sin(t*9),-0.5*Math.sin(t*9+1),0.5*Math.sin(t*9+1)]:[0,0,0,0],tailF:26,tailA:0.9,hx:t>41.9&&t<43.3?-0.2:0};}));d.t=44.5;d.p=[0,ZF];d.y=PI/2;
d.c.push(cust(44.5,45.0,function(t,u){return {p:[0,ZF],yaw:lerpAng(PI/2,0,u),pose:'stand',roll:PI*(1-ez(u)),y:0.16*(1-u)+0.86*Math.pow(Math.cos(PI/2*ez(u)),2)};}));d.t=45.0;d.y=0;
d.act(45.0,46.6,'sit',{tailF:34});d.go(46.7,47.5,[[0,2.4],DH],0,'drun');d.act(47.6,END+2,'party');DG=d.c;
dogState=function(t){var s=clipAt(DG,t);var z=s.p[1],k=S(z,ZT-0.95,ZT-0.6);s.y=(s.y||0)+0.2*k;return s;};
EXTRA=function(t){lavaUp(t);};
BURST=[[T.BACK+0.3,[0,0.4],2.6],[T.DANCE+2.2,[0,0.4],2.6],[39.0,[2.25,ZT],2.4]];
// ----- câmeras (topo ~20% livre para os textos) -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.4),V(p[0]+0.6,0,p[1]+0.4),V(p[0]-0.6,0,p[1]+0.4),V(p[0]+0.6,0,p[1]-0.4),V(p[0]-0.45,h||2.9,p[1]),V(p[0]+0.45,h||2.9,p[1])];}
function ROWP(z,h){var r=[];NM.forEach(function(n){r=r.concat(PK([LX[n],z],h));});return r;}
var PB=ROWP(ZS,3.3).concat([V(-1.7,0,ZT+0.6),V(1.7,0,ZT+0.6)]),PIN=ROWP(ZS,3.0).concat(ROWP(-6.6,2.4));
var PALL=PB.concat(PK([LX.leo,ZC],2.9),PK([LX.duda,ZC],2.9)),PEN=ROWP(ZF,2.8).concat([V(-0.6,0,ZT+0.7),V(0.6,1.5,ZT+0.3)]);
var PFR=PK([LX.teo,ZP],3.2).concat(PK([LX.duda,ZS],3.0),PK([LX.leo,ZA],3.0),PK([LX.bia,ZC],3.2),PK([LX.leo,ZS+0.2],2),PK([0,ZF],1.2),PK([0,ZT],1.2));
var PDU=PFR.concat(PK([LX.duda,ZT],3.0),PK([LX.duda+0.25,ZT],3.0),PK([-1.6,ZF],1),PK([LX.leo-0.25,ZA],3));
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.04});};}
var FL=function(){return fit(PEN,0,24,44,{l:0.05,t:0.36,b:0.04,low:1});};
SH=[[0,2.9,CA(14,4,36,34,0,2.9,PIN.concat(PK([0,ZT],1.2)))],[2.9,5.6,CA(-18,-8,42,36,2.9,5.6,PALL,{l:0.03,t:0.3,b:0.03})],[5.6,11.3,CA(16,4,36,32,5.6,11.3,PALL,{l:0.03,t:0.26,b:0.03})],[11.3,14.7,CA(-12,12,28,28,11.3,14.7,PALL)],
 [14.7,19.6,CA(-20,-8,38,32,14.7,19.6,PALL)],[19.6,23.5,CA(0,14,32,36,19.6,23.5,PALL)],[23.5,27.2,CA(22,12,38,32,23.5,27.2,PALL)],[27.2,34.4,CA(-18,-30,26,30,27.2,34.4,PFR)],
 [34.4,40.4,CA(20,-8,40,34,34.4,40.4,PDU)],[40.4,45.1,CA(-14,10,30,28,40.4,45.1,PDU)],[45.1,47.0,CA(0,0,30,28,45.1,47.0,PDU)],
 [47.0,48.9,function(t){return mixCam(CA(0,0,28,28,0,1,PDU)(t),FL(),ez(lin(t,47.1,48.3)));}],[48.9,END+2,FL]];
EV=[];
