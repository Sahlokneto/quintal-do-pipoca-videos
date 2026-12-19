// ===== Enfeita a Árvore de Natal! — vídeo 105 (forró, cores; tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var END=56,T={ENR:34.9,UNW:36.7,LIFT:39.5,UP:41.6,STAR:42.9,LIT:43.5,DANCE:44.2,WAVE:51.6,END:END},NM=['leo','bia','teo','duda'];
var TX=0,TZ=-1.5;
// ----- árvore de peças -----
var TW=[2.5,2.08,1.66,1.2,0.74],TY=function(i){return 1.0+i*0.58;};
var tree=new THREE.Group();tree.position.set(TX,0,TZ);scene.add(tree);
(function(){var v=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.5,0.5,24),mat(0xe0484f));v.position.y=0.3;v.castShadow=true;tree.add(v);var tr=box(0.4,0.5,0.4,0x8b5a2b);tr.position.y=0.6;tree.add(tr);
 TW.forEach(function(w,i){var b=box(w,0.55,w,i%2?0x2b8f54:0x1f7f48);b.position.y=TY(i);tree.add(b);var n=Math.max(2,Math.round(w/0.5)),st=new THREE.Group();st.position.y=TY(i)+0.275;studs(st,n,n,0,i%2?0x2b8f54:0x1f7f48,0,0,0.42);tree.add(st);});})();
// ----- bolas coloridas (cada cor, 6 bolas pela árvore) -----
var BC={leo:0x3f8cff,bia:0xff5fa8,teo:0xff9416,duda:0x7be04a};
function ballG(c,r){var g=new THREE.Group();var m=new THREE.Mesh(new THREE.SphereGeometry(r,22,16),mat(c,{roughness:0.12,metalness:0.15}));m.castShadow=true;g.add(m);var k=new THREE.Mesh(new THREE.CylinderGeometry(r*0.28,r*0.28,r*0.3,12),mat(0xffd23f));k.position.y=r*1.08;g.add(k);
 var h=new THREE.Mesh(new THREE.SphereGeometry(r*0.2,8,6),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.8}));h.position.set(-r*0.4,r*0.45,r*0.72);g.add(h);scene.add(g);return g;}
// faces: 0 frente (+z), 1 direita (+x), 3 esquerda (-x)
function tp(i,f,u,dy){var q=TW[i]/2+0.17;var x=f===0?u*TW[i]/2:(f===1?q:-q),z=f===0?q:u*TW[i]/2;return [TX+x,TY(i)-0.1+(dy||0),TZ+z];}
var HNG={leo:[tp(1,0,-0.72),tp(0,0,0.18),tp(3,0,-0.5),tp(2,0,0.68),tp(0,3,0.4),tp(2,3,0.1)],bia:[tp(0,0,-0.75),tp(2,0,-0.15),tp(1,0,0.2),tp(1,3,0.5),tp(3,3,0.2),tp(0,1,0.2)],
 teo:[tp(1,0,0.78),tp(0,0,-0.3),tp(2,0,-0.72),tp(3,0,0.45),tp(2,1,0.4),tp(0,1,0.8)],duda:[tp(0,0,0.68),tp(1,0,-0.28),tp(2,0,0.25),tp(3,1,0.2),tp(1,1,0.4),tp(3,0,0.0)]};
// caixa de enfeites
var BXP=[0,1.75];
(function(){var g=new THREE.Group();g.position.set(BXP[0],0.05,BXP[1]);scene.add(g);[[0,-0.4,1.15,0.07],[0,0.4,1.15,0.07]].forEach(function(q){var b=box(q[2],0.5,q[3],0xe0484f);b.position.set(0,0.25,q[1]);g.add(b);});[-0.55,0.55].forEach(function(x){var b=box(0.07,0.5,0.8,0xe0484f);b.position.set(x,0.25,0);g.add(b);});var r=box(1.2,0.12,0.9,0xffffff);r.position.y=0.06;g.add(r);
 var s=box(0.2,0.51,0.03,0xffd23f);s.position.set(0,0.25,0.45);g.add(s);[[-0.35,0.1,0x3f8cff],[-0.1,-0.15,0xff5fa8],[0.16,0.12,0xff9416],[0.38,-0.1,0x7be04a],[0.05,0.2,0xffd23f],[-0.3,-0.2,0xff9416],[0.35,0.2,0xff5fa8]].forEach(function(q){var m=new THREE.Mesh(new THREE.SphereGeometry(0.17,16,12),mat(q[2],{roughness:0.15}));m.position.set(q[0],0.4,q[1]);g.add(m);});})();
// presentes em volta
function gift(x,z,s,c,r){var g=new THREE.Group();g.position.set(x,0.05,z);g.scale.setScalar(s);scene.add(g);var b=box(1,0.8,1,c);b.position.y=0.4;g.add(b);var q=box(0.2,0.81,1.02,r);q.position.y=0.4;g.add(q);var p=box(1.02,0.81,0.2,r);p.position.y=0.4;g.add(p);return g;}
gift(-1.75,-2.9,0.75,0x7a5cf0,0xffd23f);gift(-0.9,-3.3,0.6,0xff5fa8,0xffffff);gift(1.6,-3.2,0.65,0x3f8cff,0xffffff);
var GS=[1.78,-1.5],GH=0.62;gift(GS[0],GS[1],GH/0.8,0xe0484f,0xffd23f);
// ----- estrela -----
var STAR=(function(){var st=new THREE.Shape();for(var j=0;j<10;j++){var r=j%2?0.19:0.44,an=j*PI/5+PI/2;st[j?'lineTo':'moveTo'](Math.cos(an)*r,Math.sin(an)*r);}
 var m=new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:0.13,bevelEnabled:true,bevelSize:0.03,bevelThickness:0.03,bevelSegments:2}),new THREE.MeshStandardMaterial({color:col(0xffd23f),emissive:col(0xffb000),emissiveIntensity:0.2,roughness:0.3}));m.geometry.translate(0,0,-0.065);m.castShadow=true;scene.add(m);return m;})();
var STOP=[TX,TY(4)+0.275+0.42,TZ];
var starL=new THREE.PointLight(0xffd070,0,9);starL.position.set(TX,STOP[1],TZ+1);scene.add(starL);
// ----- pisca-pisca: fio + lampadinhas, do Pipoca para a árvore -----
var NL=46,LAMP=[],LC=[0xff3b5c,0xffd23f,0x4aa3ff,0x5be67a,0xff8fe0],SEG=[];
var HTX=(function(){var c=document.createElement('canvas');c.width=c.height=64;var x=c.getContext('2d'),g=x.createRadialGradient(32,32,2,32,32,32);g.addColorStop(0,'rgba(255,255,255,0.9)');g.addColorStop(0.35,'rgba(255,255,255,0.35)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,64,64);return new THREE.CanvasTexture(c);})();
for(var i=0;i<NL;i++){var m=new THREE.Mesh(new THREE.SphereGeometry(0.085,10,8),new THREE.MeshBasicMaterial({color:col(LC[i%5])}));scene.add(m);LAMP.push(m);var hs=new THREE.Sprite(new THREE.SpriteMaterial({map:HTX,color:col(LC[i%5]),transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));hs.scale.setScalar(0.75);m.add(hs);m.halo=hs;if(i<NL-1){var s=new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.018,1,5),mat(0x1c3b2a));scene.add(s);SEG.push(s);}}
function treeHelix(k){var u=k/(NL-1),lv=u*4.7,i=Math.min(4,Math.floor(lv)),fr=lv-i,a=u*2*PI*5.6+0.6,w=TW[i]/2+0.1,c=Math.cos(a),s=Math.sin(a),q=w/Math.max(Math.abs(c),Math.abs(s));return V(TX+s*q,TY(i)+0.02+0.42*fr,TZ+c*q);}
var _dv=new THREE.Vector3();
function dogHelix(k){var u=k/(NL-1),a=u*2*PI*6,z=-0.42+0.8*u,r=0.33+0.02*Math.sin(k*3);if(k>38){var j=(k-38)/7;return dog.root.localToWorld(_dv.set(0.1+0.25*Math.sin(j*5),0.06+0.5*(1-j)*0.2,-0.5-j*1.1)).clone();}return dog.root.localToWorld(_dv.set(Math.cos(a)*r,0.48+Math.sin(a)*(r-0.04),z)).clone();}
function lights(t){var on=t>=T.ENR-0.4;LAMP.forEach(function(m){m.visible=on;});SEG.forEach(function(m){m.visible=on;});if(!on)return;var P=[];
 for(var k=0;k<NL;k++){var u=ez(lin(t,T.UNW+(NL-k)*0.028,T.UNW+(NL-k)*0.028+0.9)),a=dogHelix(k),b=treeHelix(k),p=a.lerp(b,u);p.y+=1.1*Math.sin(PI*u);P.push(p);LAMP[k].position.copy(p);
  var lit=t<T.UNW?(Math.floor(t*5)+k)%3!==0:(t<T.LIT?false:(t<T.LIT+0.9?(k/NL)<lin(t,T.LIT,T.LIT+0.7):((Math.floor(t*113/60)+k)%3!==0)));
  LAMP[k].material.color.copy(col(LC[k%5]));if(!lit)LAMP[k].material.color.multiplyScalar(0.32);LAMP[k].scale.setScalar(lit?1.4:0.9);LAMP[k].halo.visible=lit;LAMP[k].halo.scale.setScalar(lerp(0.3,0.75,S(t,40,43.5)));LAMP[k].halo.material.opacity=0.35+0.65*S(t,40,43.5);}
 for(k=0;k<NL-1;k++){var d=P[k+1].clone().sub(P[k]),L=d.length();SEG[k].position.copy(P[k]).addScaledVector(d,0.5);SEG[k].scale.y=Math.max(0.01,L);SEG[k].quaternion.setFromUnitVectors(V(0,1,0),d.normalize());SEG[k].visible=on;}}
// ----- gorros -----
function hat(parent,s,x,y,z){var g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);var r=mat(0xe0303f),w=mat(0xffffff,{roughness:0.9});
 var b=new THREE.Mesh(new THREE.CylinderGeometry(0.58,0.58,0.22,20),w);g.add(b);var c=new THREE.Mesh(new THREE.ConeGeometry(0.5,0.85,20),r);c.position.y=0.5;g.add(c);var p=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,10),w);p.position.y=0.96;g.add(p);[b,c,p].forEach(function(m){m.castShadow=true;});g.rotation.z=0.12;return g;}
NM.forEach(function(n){hat(KIDS[n].head,0.95,0,1.0,0);});
// ----- crianças -----
var P0={leo:[-2.05,0.2],bia:[-1.4,1.75],teo:[1.4,1.75],duda:[2.05,0.2]};
var K0={leo:[-2.5,-2.3],bia:[-2.7,-4.4],teo:[2.7,-4.4],duda:[2.5,-2.3]};
var HS={leo:[-1.0,0.28],bia:[-0.95,0.42],teo:[0.95,0.28],duda:[0.9,0.42]}; // onde fica para pendurar
var VB={leo:[5.15,6.95],bia:[8.6,11.35],teo:[24.5,27.2],duda:[28.25,30.45]}; // [bola sai da caixa, pendura]
var HUP={aLx:-2.5,aRx:-2.5,aLz:0.3,aRz:-0.3,eL:-0.25,eR:-0.25},HCH={aLx:-1.35,aRx:-1.35,aLz:0.32,aRz:-0.32,eL:-0.5,eR:-0.5};
function yb(n){return P0[n][0]<0?0.5:-0.5;}
var LOOKT=function(n){return yawTo(P0[n],[TX,TZ]);};
var BOB=function(t){return {y:0.07*Math.abs(Math.sin(t*BPM/60*PI))};};
NM.forEach(function(n,i){var o=trk(K0[n],yawTo(K0[n],P0[n])),sx=P0[n][0]<0?-1:1;TL[n]=o.c;
 o.go(0.05,n==='leo'||n==='duda'?1.2:2.2,n==='leo'||n==='duda'?[P0[n]]:[[sx*3.0,-1.6],[sx*3.0,0.5],P0[n]],yb(n),'run');o.act(2.25,4.3,i%2?'clap':'cheer');
 var v=VB[n],th=v[1];
 var ev=[];
 // reações: olhar a vez dos outros
 NM.forEach(function(m){if(m===n)return;var q=VB[m];ev.push([q[0]+0.1,q[1]-0.2,'stand',function(t){return {face:'happy',y:0.05*Math.abs(Math.sin(t*6+i))};},yawTo(P0[n],P0[m])*0.55]);ev.push([q[1]+0.05,q[1]+1.1,(i%2)?'clap':'cheer',{face:'happy'},yb(n)]);});
 ev.push([v[0]-0.1,v[0]+0.75,'none',function(t){var k=S(t,v[0]+0.1,v[0]+0.5);return {face:'happy',A:{aLx:lerp(-1.1,-1.35,k),aRx:lerp(-1.1,-1.35,k),aLz:0.32,aRz:-0.32,eL:-0.5,eR:-0.5}};},yawTo(P0[n],BXP)*0.6,'get']);
 ev.sort(function(a,b){return a[0]-b[0];});
 function dan(a,b){for(var t=a,k=0;t<b-0.2;t+=2.1,k++)o.act(t,Math.min(b,t+2.1),'dance',{st:(STY[n]+k)%4,face:k%2?'tongue':'happy'},k===0?0:null);}
 var done14=false;
 ev.forEach(function(e){if(!done14&&e[0]>13){dan(13.9,22.0);o.act(22.1,23.9,'cheer',BOB,0);done14=true;}
  if(e[0]<o.t-0.6)return;o.act(Math.max(o.t,e[0]),e[1],e[2],e[3],e[4]);
  if(e[5]==='get'){var dur=n==='leo'?0.55:0.8,h=HS[n],yh=yawTo(h,[HNG[n][0][0],HNG[n][0][2]]);
   o.act(o.t,th-0.3-dur-0.15,'none',function(t){return {face:'tongue',y:0.1*Math.abs(Math.sin(t*9)),A:HUP};},0);
   o.go(o.t,th-0.3,[h],yh,'walk',{face:'happy',A:HCH});
   o.act(th-0.3,th+0.45,'none',function(t){var k=S(t,th-0.3,th),q=1-S(t,th+0.1,th+0.45);return {face:t<th?'focus':'happy',A:{aLx:lerp(-1.35,n==='leo'||n==='teo'?-1.85:-1.45,k)*q-0.2*(1-q),aRx:lerp(-1.35,n==='leo'||n==='teo'?-1.85:-1.45,k)*q-0.2*(1-q),aLz:0.3*q,aRz:-0.3*q,eL:-0.25,eR:-0.25}};});
   o.go(th+0.5,th+1.15,[P0[n]],yb(n),'walk');o.act(th+1.2,th+(n==='duda'?1.9:1.7),'cheer',BOB);}});
 // cadê as luzinhas?
 o.act(32.7,34.8,'none',function(t){var q=Math.sin((t-32.7)*3.2+i*1.3);return {face:'search',yaw:0.75*q,A:{aRx:-1.95,aRz:-0.3,eR:-1.7,aLx:-0.6,aLz:-0.5,eL:-0.9}};},0);
 var DD=yawTo(P0[n],[0.1,2.55]);
 o.act(34.95,36.6,'none',function(t){var k=S(t,35.9,36.2);return {face:t<35.9?'wow':'tongue',y:0.04*k*Math.abs(Math.sin(t*12)),A:{aLx:lerp(-1.5,-1.0,k),aRx:lerp(-1.5,-1.0,k),aLz:0.25,aRz:-0.25,eL:lerp(-1.75,-1.1,k),eR:lerp(-1.75,-1.1,k)}};},Math.abs(DD)>1.6?(DD>0?1.45:-1.45):DD);
 var UPT=function(t){return {face:'wow',A:{hx:-0.4,aLx:-0.6,aRx:-0.6,eL:-0.9,eR:-0.9}};},PNT=function(t){return {face:'happy',A:{hx:-0.4,aRx:-2.5,aRz:0.1,eR:-0.1+0.1*Math.sin(t*8),aLx:-0.5,eL:-0.9}};};
 if(n==='duda'){ // sobe no presente e ergue o Pipoca
  o.act(37.0,37.9,'none',PNT,LOOKT(n));
  o.go(38.0,38.6,[[2.55,-0.45]],-PI,'walk');o.c.push(cust(38.6,39.1,function(t,u){return {p:L2([2.55,-0.45],GS,ez(u)),yaw:lerpAng(-PI,-PI/2,u),pose:'none',y:lerp(0,GH+0.05,ez(Math.min(1,u*1.3)))+0.45*Math.sin(PI*u),face:'focus',A:{aLx:-1.2,aRx:-1.2,lL:-0.6*Math.sin(PI*u)}};}));o.t=39.1;o.p=GS;o.y=-PI/2;
  o.c.push(cust(39.1,43.9,function(t){var k=ez(lin(t,T.LIFT,T.UP)),q=ez(lin(t,43.3,43.85));var a=lerp(lerp(-0.75,-2.95,k),-0.75,q),w=(t>T.UP&&t<43.2)?0.02*Math.sin(t*16):0;return {p:GS,yaw:-PI/2,pose:'none',y:GH+0.05,roll:w,face:t<T.STAR?'focus':'happy',A:{aLx:a,aRx:a,aLz:0.22,aRz:-0.22,eL:-0.12,eR:-0.12,hx:-0.15*k}};}));o.t=43.9;
  o.c.push(cust(43.9,44.4,function(t,u){var e=[2.05,-0.2];return {p:L2(GS,e,ez(u)),yaw:lerpAng(-PI/2,0,u),pose:'none',y:lerp(GH+0.05,0,ez(u))+0.4*Math.sin(PI*u),face:'happy',A:{aLx:-2.4*Math.sin(PI*u),aRx:-2.4*Math.sin(PI*u)}};}));o.t=44.4;o.p=[2.05,-0.2];o.y=0;o.go(44.4,45.0,[P0.duda],0,'walk');}
 else{o.act(37.0,39.2,'none',n==='teo'?UPT:PNT,LOOKT(n)*0.985);o.act(39.3,42.9,'none',function(t){var b=t*8;return {face:(t<41.5)?'wow':'happy',y:0.05*Math.abs(Math.sin(b*0.5)),A:{hx:-0.35,aLx:-1.3,aRx:-1.3,aLz:lerp(-0.1,0.28,Math.abs(Math.sin(b*0.5))),aRz:-lerp(-0.1,0.28,Math.abs(Math.sin(b*0.5))),eL:-0.8,eR:-0.8}};});
  o.act(42.95,44.1,'cheer',{face:'happy'});}
 dan(Math.max(o.t,T.DANCE),T.WAVE);
 o.turn(o.t,0);o.c.push(cust(o.t,END+2,function(t){return {p:P0[n],yaw:0,pose:'wave',b:t*BPM/60+(i%2)*0.5,face:(Math.floor(t)%3)?'happy':'tongue'};}));});
// ----- Pipoca -----
var DN=[0,2.72],DN2=[0.55,2.6];
var d=trk([0,-5.4],0,{idle:'sit',walk:'dwalk'});
d.go(1.0,2.8,[[-1.9,-4.2],[-3.0,-1.4],[-3.0,2.2],[-0.6,2.95],DN],0,'drun');d.act(2.9,3.5,'bark');
// cutuca a caixa e a bola pula para quem vai pendurar
function nudge(t0){d.turn(t0-0.8,PI);d.act(t0-0.5,t0+0.1,'stand',function(t,u){return {pitch:-0.25*Math.sin(PI*u),hx:0.45*Math.sin(PI*u),tailF:40};});d.turn(t0+0.35,0);}
nudge(VB.leo[0]);d.act(7.0,7.8,'bark');nudge(VB.bia[0]);d.act(11.4,12.2,'bark');d.act(13.9,22.2,'party');nudge(VB.teo[0]);d.act(27.1,27.35,'stand');nudge(VB.duda[0]);
// some atrás da árvore (procurando as luzinhas) e volta enrolado
d.go(29.4,32.2,[[2.75,2.75],[2.95,0.2],[2.9,-2.6],[0.9,-3.95]],-PI/2,'drun');
d.go(33.6,35.3,[[-1.6,-4.1],[-2.95,-2.4],[-2.95,1.5],[-2.5,2.75],[0,2.95],[0,2.75]],0,'drun',{face:'happy',tailF:40});
d.c.push(cust(35.3,T.UNW,function(t){return {p:[0,2.75],yaw:0.5*Math.sin(t*9),pose:'stand',roll:0.12*Math.sin(t*13),hz:0.25*Math.sin(t*9),tailF:50,tailA:1.2};}));
d.c.push(cust(T.UNW,38.3,function(t,u){return {p:[0,2.75],yaw:-PI*2*4*ez(u),pose:'stand',y:0.12*Math.abs(Math.sin(u*PI*6)),legs:[-0.3,-0.3,0.3,0.3],tailF:40};}));d.t=38.3;d.p=[0,2.75];d.y=0;
d.c.push(cust(38.3,38.6,function(t){return {p:[0,2.75],yaw:0,pose:'stand',roll:0.15*Math.sin(t*14),hz:0.3*Math.sin(t*12)};}));d.t=38.6;
d.go(38.6,39.4,[[1.5,2.9],[2.95,1.6],[2.95,0.1]],-PI/2,'drun',{tailF:40});
var DL=[1.02,-1.5],DLY=2.28+GH;
d.c.push(cust(39.4,T.UP,function(t){var a=[2.95,0.1],j=ez(lin(t,39.4,39.85)),k=ez(lin(t,39.85,T.UP)),m=[1.15,-0.45];var p=j<1?L2(a,[1.95,-0.6],j):L2([1.95,-0.6],DL,k);var y=j<1?lerp(0,1.35,j)+0.45*Math.sin(PI*j):lerp(1.35,DLY,k);return {p:p,y:y,yaw:lerpAng(-PI/2-0.6,-PI/2,k),pose:'stand',legs:[0.3*Math.sin(t*9),-0.3*Math.sin(t*9),-0.3*Math.sin(t*9),0.3*Math.sin(t*9)],tailF:30};}));
d.c.push(cust(T.UP,43.3,function(t){var f=0.12*S(t,T.STAR-0.5,T.STAR)*(1-S(t,T.STAR,43.2));return {p:[DL[0]-f,DL[1]],y:DLY+0.02*Math.sin(t*16),yaw:-PI/2,pose:'stand',pitch:-0.1*f/0.12,legs:[0.35*Math.sin(t*11),-0.35*Math.sin(t*11),-0.35*Math.sin(t*11),0.35*Math.sin(t*11)],tailF:40,tailA:1.1};}));
d.c.push(cust(43.3,44.35,function(t,u){return {p:[lerp(DL[0],0.55,u),lerp(DL[1],2.75,ez(u))],y:DLY*(1-u*u)+0.5*Math.sin(PI*u),yaw:lerpAng(-PI/2,0,u),pose:'stand',legs:[-0.8,-0.8,0.8,0.8],tailF:40};}));d.t=44.35;d.p=[0.55,2.75];d.y=0;
d.go(44.4,44.9,[DN],0,'dwalk');d.act(44.9,END+2,'party');DG=d.c;
// estrela na boca / no chão perto da caixa antes
function mouth(){return dogPt(0,-0.02,0.62);}
var _mc={};function mouthAt(tq,tnow){if(!_mc[tq]){applyDog(tq);dog.root.updateMatrixWorld(true);_mc[tq]=mouth();applyDog(tnow);dog.root.updateMatrixWorld(true);}return _mc[tq].clone();}
// ----- bolas: caixa -> mãos -> árvore + clones pipocando -----
var BALLS={};NM.forEach(function(n){BALLS[n]=HNG[n].map(function(p,i){return ballG(BC[n],i?0.2:0.24);});});
function balls(t){NM.forEach(function(n){var v=VB[n],G=BALLS[n],h=HNG[n];G.forEach(function(g,i){
  if(i===0){if(t<v[0]){g.visible=false;return;}g.visible=true;var hp;
   if(t<v[0]+0.55){var u=lin(t,v[0],v[0]+0.55);hp=kidAt('bl',n,v[0]+0.55,t,handsMid);g.position.set(lerp(BXP[0],hp.x,u),lerp(0.5,hp.y+0.05,u)+1.5*4*u*(1-u),lerp(BXP[1],hp.z,u));g.scale.setScalar(0.6+0.6*u);return;}
   g.scale.setScalar(1.2);
   if(t<v[1]){hp=handsMid(n);g.position.copy(hp);g.position.y+=0.06;return;}
   hp=kidAt('bh',n,v[1]-0.01,t,handsMid);var u2=ez(lin(t,v[1],v[1]+0.22));g.position.set(lerp(hp.x,h[0][0],u2),lerp(hp.y+0.06,h[0][1],u2),lerp(hp.z,h[0][2],u2));g.rotation.z=0.25*Math.sin((t-v[1])*9)*Math.exp(-(t-v[1])*1.6);return;}
  var t0=v[1]+0.3+i*0.13,s=back(lin(t,t0,t0+0.3));g.visible=t>t0;g.scale.setScalar(Math.max(0.01,s));g.position.set(h[i][0],h[i][1],h[i][2]);g.rotation.z=0.06*Math.sin(t*3+i);
  if(t>T.DANCE)g.scale.multiplyScalar(1+0.1*Math.max(0,Math.sin(t*BPM/60*PI*2+i)));});});}
// ----- céu: dia -> entardecer -> noite para as luzes brilharem -----
var SK=[col(0xbfe6ff),new THREE.Color(0xffb596),new THREE.Color(0x343a86)],hemi=null,sunL=null;scene.children.forEach(function(o){if(o.isHemisphereLight)hemi=o;if(o.isDirectionalLight)sunL=o;});
var STRS=[];for(var i=0;i<60;i++){var m=new THREE.Mesh(new THREE.SphereGeometry(0.1+0.08*rnd(i),6,5),new THREE.MeshBasicMaterial({color:0xfff3c4,fog:false,transparent:true}));var a=(-34+68*rnd(i+9))*PI/180;m.position.set(48*Math.sin(a),6+24*rnd(i+31),-48*Math.cos(a));scene.add(m);STRS.push(m);}
function sky(t){var a=S(t,31,37),b=S(t,39.5,43.3);var c=SK[0].clone().lerp(SK[1],a).lerp(SK[2],b);scene.background.copy(c);scene.fog.color.copy(c);hemi.intensity=0.95-0.08*a-0.2*b;sunL.intensity=1.0-0.15*a-0.35*b;sunL.color.setRGB(1,1-0.12*a-0.02*b,1-0.3*a+0.25*b);
 STRS.forEach(function(m,i){m.visible=b>0.1;m.material.opacity=b*(0.6+0.4*Math.sin(t*3+i));});starL.intensity=t>T.LIT?1.5*S(t,T.LIT,T.LIT+0.4)*(0.9+0.1*Math.sin(t*6)):0;}
EXTRA=function(t){sky(t);balls(t);lights(t);
 // estrela: aparece na caixa, vai para a boca do Pipoca e para o topo
 var vis=t>36.9;STAR.visible=vis;if(vis){var sc=0.75;
  if(t<38.6){var s=back(lin(t,36.95,37.35));STAR.position.set(0,1.15+0.12*Math.sin(t*4),BXP[1]);STAR.rotation.set(0,t*2.5,0);STAR.scale.setScalar(Math.max(0.01,s*sc));}
  else if(t<39.0){var u=lin(t,38.6,39.0),q=mouthAt(39.0,t);STAR.position.set(lerp(0,q.x,u),lerp(1.15,q.y,u)+0.6*Math.sin(PI*u),lerp(BXP[1],q.z,u));STAR.rotation.set(0,u*6,0);STAR.scale.setScalar(sc);}
  else if(t<T.STAR){var m=mouth();STAR.position.copy(m);STAR.position.y+=0.1;STAR.rotation.set(0,dog.root.rotation.y+PI/2*S(t,41,42),0);STAR.scale.setScalar(sc);}
  else{var q2=mouthAt(T.STAR-0.01,t),u3=ez(lin(t,T.STAR,T.STAR+0.35));STAR.position.set(lerp(q2.x,STOP[0],u3),lerp(q2.y+0.1,STOP[1],u3)+0.3*Math.sin(PI*u3),lerp(q2.z,STOP[2],u3));STAR.rotation.set(0,(1-u3)*0+(t>T.LIT?0.25*Math.sin(t*2):0),0);STAR.scale.setScalar(lerp(sc,1.05,u3)*(t>T.LIT?1+0.08*Math.sin(t*BPM/60*PI*2):1));}}
 STAR.material.emissiveIntensity=t>T.LIT?1.0:0.2;};
BURST=[[VB.leo[1]+0.1,[TX,TZ+1],2.0],[VB.bia[1]+0.1,[TX,TZ+1],2.0],[VB.teo[1]+0.1,[TX,TZ+1],2.0],[VB.duda[1]+0.1,[TX,TZ+1],2.0],[T.LIT,[TX,TZ],4.2],[53.4,[0,1.5],2.8]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.65,0,p[1]-0.4),V(p[0]+0.65,0,p[1]+0.4),V(p[0]-0.65,0,p[1]+0.4),V(p[0]+0.65,0,p[1]-0.4),V(p[0]-0.5,h||3.0,p[1]),V(p[0]+0.5,h||3.0,p[1])];}
var PA=[];NM.forEach(function(n){PA=PA.concat(PK(P0[n]));});PA=PA.concat(PK(DN,1.2),[V(-0.5,4.5,TZ),V(0.5,4.5,TZ)]);
var PLF=PK(P0.leo).concat(PK(P0.bia),PK(HS.leo),[V(1.3,0.6,TZ+1),V(0,4.3,TZ),V(0.6,0,BXP[1]+0.5)]),PRT=PK(P0.duda).concat(PK(P0.teo),PK(HS.teo),[V(-1.3,0.6,TZ+1),V(0,4.3,TZ),V(-0.6,0,BXP[1]+0.5)]);
var PDG=PK([0,2.75],1.7).concat(PK(P0.bia),PK(P0.teo)),PST=PK(GS,3.6).concat([V(-1.2,0.4,TZ),V(0,4.9,TZ),V(2.4,0.0,-0.8),V(1.2,3.9,TZ)]),PUP=PA.concat([V(1.2,4.9,TZ),V(2.9,0,0.4)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.04,low:1});};}
var FL=function(){return fit(PA,0,13,44,{l:0.04,t:0.36,b:0.04,low:1});};
var PCL=[V(-0.55,2.35,TZ+0.5),V(-0.5,4.95,TZ),V(2.35,2.35,TZ+0.3),V(2.3,3.7,TZ),V(1.9,3.9,TZ)];
SH=[[0,4.8,function(t){return mixCam(CA(-18,-4,26,18,0,4.8,PA.concat([V(-3.4,0,-1.6),V(3.4,0,-1.6)]))(t),CA(-18,-4,26,18,0,4.8,PA)(t),ez(lin(t,1.6,3.0)));}],[4.8,8.4,CA(-16,-6,18,16,4.8,8.4,PA)],[8.4,13.6,CA(14,2,22,16,8.4,13.6,PA)],[13.6,17.6,CA(-12,8,12,12,13.6,17.6,PA)],[17.6,22.2,CA(20,-6,30,16,17.6,22.2,PA)],[22.2,24.2,CA(0,4,14,14,22.2,24.2,PA)],
 [24.2,28.1,CA(14,4,18,16,24.2,28.1,PA)],[28.1,32.4,CA(-14,-2,24,16,28.1,32.4,PA)],[32.4,34.9,CA(0,-6,16,18,32.4,34.9,PA.concat(PK([-2.7,0.5],1.2),PK([2.7,0.5],1.2)))],[34.9,37.0,CA(-8,5,20,14,34.9,37.0,PA)],[37.0,39.2,CA(-6,8,16,14,37,39.2,PUP)],
 [39.2,41.2,CA(8,14,16,18,39.2,41.2,PUP)],[41.2,43.3,CA(8,-4,27,24,41.2,43.3,PCL,{l:0.05,t:0.24,b:0.02})],[43.3,47.8,CA(-10,8,12,14,43.3,47.8,PA)],[47.8,50.6,CA(16,0,22,14,47.8,50.6,PA)],[50.6,51.6,function(t){return mixCam(CA(0,0,14,14,0,1,PA)(t),FL(),ez(lin(t,50.6,51.6)));}],[51.6,END+2,FL]];
EV=[];
