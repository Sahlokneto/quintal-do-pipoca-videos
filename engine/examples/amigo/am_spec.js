// ===== Amigo Secreto de Natal =====
makeBubs([['Amigo secreto!',58],['Quem tirou quem?',48],['Meu amigo é a Bia!',44],['Uma bola!',66],['Eu tirei o Teo!',54],['Meias gigantes?!',48],['O meu é a Duda!',50],['Um ursinho!',60],
 ['Léo, é você!',60],['Outra caixa?!',58],['Mais uma?!',64],['E o Pipoca?',62],['Tem mais um presente!',38],['É o Pipoca!',64],['O melhor presente!',44],['Quem é seu amigo secreto?',34]]);
radio.visible=false;
var T={IN:7.0,SHAKE:34.0,POP:37.6,LANDD:38.7,DANCE:42.8,WAVE:55.5,END:60};
var END=T.END;
var TREE=[0,-5.1],BB=[0,-3.1];
var KP={leo:[-1.8,0.9],bia:[-1.35,-1.9],teo:[1.35,-1.9],duda:[1.8,0.9]};
var KY={leo:0.4,bia:0.12,teo:-0.12,duda:-0.4};
var K0={leo:[-4.6,-1.6],bia:[-3.6,-5.0],teo:[3.6,-5.0],duda:[4.6,-1.6]};
// ----- árvore -----
var LIGHTS=[],LC=[0xff3b5c,0xffd23f,0x4a8cff,0xff9a2e,0xb388ff];
(function(){var g=new THREE.Group();g.position.set(TREE[0],0,TREE[1]);scene.add(g);var tr=box(0.5,0.9,0.5,0x8b5a2b);tr.position.y=0.45;g.add(tr);
 for(var i=0;i<5;i++){var w=2.9-i*0.52,b=box(w,0.55,w,i%2?0x2f9e5b:0x249150);b.position.y=1.1+i*0.58;g.add(b);
  for(var k=0;k<8;k++){var a=k*PI/4+i*0.4,c=Math.cos(a),s=Math.sin(a),q=w/2/Math.max(Math.abs(c),Math.abs(s));var l=new THREE.Mesh(new THREE.SphereGeometry(0.11,10,8),new THREE.MeshBasicMaterial({color:col(LC[(k+i)%5])}));l.position.set(c*q,1.02+i*0.58+(k%2)*0.16,s*q);g.add(l);LIGHTS.push({m:l,c:col(LC[(k+i)%5]),k:k+i});}}
 var st=new THREE.Shape();for(var j=0;j<10;j++){var r=j%2?0.2:0.46,an=j*PI/5+PI/2;st[j?'lineTo':'moveTo'](Math.cos(an)*r,Math.sin(an)*r);}
 var sm=new THREE.Mesh(new THREE.ExtrudeGeometry(st,{depth:0.14,bevelEnabled:false}),new THREE.MeshStandardMaterial({color:col(0xffd23f),emissive:col(0xffb000),emissiveIntensity:0.5}));sm.position.set(0,4.25,-0.07);sm.castShadow=true;g.add(sm);})();
// ----- gorros -----
function hat(parent,s,x,y,z){var g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);var r=mat(0xe0303f),w=mat(0xffffff,{roughness:0.9});
 var b=new THREE.Mesh(new THREE.CylinderGeometry(0.56,0.56,0.22,20),w);g.add(b);var c=new THREE.Mesh(new THREE.ConeGeometry(0.5,0.85,20),r);c.position.y=0.5;g.add(c);var p=new THREE.Mesh(new THREE.SphereGeometry(0.17,12,10),w);p.position.y=0.96;g.add(p);[b,c,p].forEach(function(m){m.castShadow=true;});g.rotation.z=0.12;return g;}
Object.keys(KIDS).forEach(function(n){hat(KIDS[n].head,0.95,0,1.0,0);});
var bow=new THREE.Group();(function(){[-1,1].forEach(function(s){var l=box(0.24,0.2,0.1,0xff2f55);l.position.x=s*0.15;l.rotation.z=s*0.35;bow.add(l);});var k=box(0.11,0.13,0.14,0xffd23f);bow.add(k);bow.position.set(0,0.3,0.05);dog.head.add(bow);})();
// ----- presentes -----
function gift(c,rc,s){var g=new THREE.Group();scene.add(g);var b=box(0.5,0.4,0.5,c);b.position.y=0.2;g.add(b);var r=box(0.1,0.405,0.51,rc);r.position.y=0.2;g.add(r);var r2=box(0.51,0.405,0.1,rc);r2.position.y=0.2;g.add(r2);
 var l=new THREE.Group();l.position.y=0.44;g.add(l);l.add(box(0.56,0.1,0.56,c));var x=box(0.1,0.105,0.57,rc);l.add(x);var x2=box(0.57,0.105,0.1,rc);l.add(x2);
 [-1,1].forEach(function(q){var w=box(0.16,0.12,0.08,rc);w.position.set(q*0.1,0.11,0);w.rotation.z=q*0.4;l.add(w);});g.lid=l;g.scale.setScalar(s||1);g.S=s||1;return g;}
var GF={leo:gift(0x3f9cff,0xffffff),bia:gift(0xff6fae,0xffd23f),teo:gift(0xff9a2e,0x2f7de0),duda:gift(0x34c77f,0xff3b5c,1.15)};
var N1=gift(0xb388ff,0xffd23f,0.72),N2=gift(0xffd23f,0xff3b5c,0.45);
// conteúdos
var IT={};
IT.leo=(function(){var g=new THREE.Group();scene.add(g);var b=new THREE.Mesh(new THREE.SphereGeometry(0.3,20,16),mat(0xff4f5f));b.castShadow=true;g.add(b);var s=new THREE.Mesh(new THREE.TorusGeometry(0.295,0.05,8,24),mat(0xffffff));s.rotation.x=1.1;g.add(s);return g;})();
IT.bia=(function(){var g=new THREE.Group();scene.add(g);[-1,1].forEach(function(s){for(var i=0;i<5;i++){var b=box(0.24,0.13,0.22,i%2?0xffffff:0xe0303f);b.position.set(s*0.18,0.35-i*0.13,0);g.add(b);}var f=box(0.24,0.2,0.46,0xe0303f);f.position.set(s*0.18,-0.28,0.12);g.add(f);});return g;})();
IT.teo=(function(){var g=new THREE.Group();scene.add(g);var B=0xa5713d,L=0xe2b98a;var b=box(0.34,0.34,0.26,B);g.add(b);var bl=box(0.2,0.2,0.02,L);bl.position.z=0.135;g.add(bl);var h=box(0.36,0.3,0.3,B);h.position.y=0.33;g.add(h);var sn=box(0.15,0.11,0.06,L);sn.position.set(0,0.28,0.17);g.add(sn);var no=box(0.06,0.04,0.03,0x222222);no.position.set(0,0.31,0.205);g.add(no);
 [-1,1].forEach(function(s){var e=box(0.12,0.12,0.1,B);e.position.set(s*0.16,0.52,0);g.add(e);var y=box(0.045,0.06,0.02,0x222222);y.position.set(s*0.09,0.39,0.155);g.add(y);var a=box(0.12,0.26,0.14,B);a.position.set(s*0.24,0.02,0.05);a.rotation.z=s*0.5;g.add(a);var l=box(0.13,0.16,0.2,B);l.position.set(s*0.11,-0.24,0.05);g.add(l);});g.scale.setScalar(1.1);return g;})();
IT.duda=(function(){var g=new THREE.Group();scene.add(g);var st=new THREE.Mesh(new THREE.CylinderGeometry(0.03,0.03,0.5,8),mat(0xffffff));st.position.y=-0.2;g.add(st);var d=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.24,0.1,24),mat(0xff5d9e));d.rotation.x=PI/2;d.position.y=0.15;g.add(d);var r=new THREE.Mesh(new THREE.TorusGeometry(0.13,0.035,8,24),mat(0xffffff));r.position.set(0,0.15,0.04);g.add(r);return g;})();
// ----- caixa grande -----
var BG=new THREE.Group();BG.position.set(BB[0],0,BB[1]);scene.add(BG);
(function(){[[0,-0.6,1.3,0.1],[0,0.6,1.3,0.1]].forEach(function(q){var w=box(q[2],1.0,q[3],0xe0303f);w.position.set(0,0.6,q[1]);BG.add(w);});[-1,1].forEach(function(s){var w=box(0.1,1.0,1.1,0xe0303f);w.position.set(s*0.6,0.6,0);BG.add(w);});
 var r=box(0.24,1.01,0.03,0xffd23f);r.position.set(0,0.6,0.66);BG.add(r);var bt=box(1.2,0.04,1.1,0x8a1520);bt.position.y=0.14;BG.add(bt);
 var l=new THREE.Group();BG.add(l);l.position.y=1.17;l.add(box(1.45,0.16,1.45,0xf0424f));var x=box(0.24,0.17,1.47,0xffd23f);l.add(x);var x2=box(1.47,0.17,0.24,0xffd23f);l.add(x2);[-1,1].forEach(function(s){var w=box(0.42,0.26,0.16,0xffd23f);w.position.set(s*0.25,0.22,0);w.rotation.z=s*0.4;l.add(w);});BG.lid=l;})();
// ----- trocas: quem dá, quem recebe, instantes -----
var EX=[['leo','bia',6.6],['bia','teo',12.4],['teo','duda',18.2],['duda','leo',24.0]];
// para cada troca com início t: t pega do chão (0..0.6) e fala (0.5..1.9); anda 1.9-2.7; dá em 2.9; abre em 3.6; mostra até 5.5 (Léo até 8)
var GP={leo:[-1.6,-0.5],bia:[0.0,-1.6],teo:[1.6,-0.4],duda:[-0.45,1.2]};
var SPOT={};Object.keys(KP).forEach(function(n){var y=KY[n];SPOT[n]=[KP[n][0]+Math.sin(y)*0.85+(n==='leo'?0:0),KP[n][1]+Math.cos(y)*0.85];});
SPOT.leo=[-1.6,1.8];SPOT.duda=[1.6,1.8];SPOT.bia=[-0.75,-0.95];SPOT.teo=[0.8,-0.95];
var RSP={};Object.keys(SPOT).forEach(function(n){RSP[n]=SPOT[n].slice();});RSP.bia=[-1.3,-0.9];RSP.teo=[1.3,-0.9];RSP.duda=[1.0,1.95];RSP.leo=[-1.0,1.95];
var HO=function(x){return {aLx:-1.25,aRx:-1.25,aLz:0.3,aRz:-0.3,eL:-0.45,eR:-0.45,hx:x||0};};
function tEnd(e){return e[2]+(e[0]==='duda'?8.0:5.3);}
function lookAtKid(n,m){var a=yawTo(KP[n],KP[m])-KY[n];a=((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;return clamp(a,-1,1);}
['leo','bia','teo','duda'].forEach(function(n){var o=trk(K0[n],yawTo(K0[n],KP[n]));
 o.go(0.1,2.6,[KP[n]],KY[n],'walk',{face:'happy',A:HO()});
 o.act(2.6,3.3,'none',function(t,u){var b=Math.sin(PI*u);return {pitch:0.35*b,A:u<0.6?{aLx:-1.25+0.5*b,aRx:-1.25+0.5*b,aLz:0.3,aRz:-0.3,eL:-0.3,eR:-0.3}:null};});
 if(n==='bia')o.act(3.4,4.3,'clap');if(n==='duda')o.act(4.4,5.6,'none',{A:{aLx:-0.8,aRx:-0.8,aLz:-0.6,aRz:0.6,eL:-1.4,eR:-1.4}});
 EX.forEach(function(e){var t=e[2],g=e[0],r=e[1],te=tEnd(e);
  if(n===g){var f=yawTo(GP[g],KP[r]);
   o.act(t,t+0.6,'none',function(t,u){var b=Math.sin(PI*u);return {pitch:0.35*b,A:{aLx:-0.75-0.5*u,aRx:-0.75-0.5*u,aLz:0.3,aRz:-0.3,eL:-0.4,eR:-0.4}};});
   o.act(t+0.6,t+1.8,'none',function(t){return {A:HO(),y:0.07*Math.abs(Math.sin(t*9))};});
   o.go(t+1.8,t+2.8,[GP[g]],f,'walk',{face:'happy',A:HO()});
   o.act(t+2.8,t+3.5,'none',function(t,u){var b=Math.sin(PI*Math.min(u*1.2,1));return {A:{aLx:-1.25-0.25*b,aRx:-1.25-0.25*b,aLz:0.3,aRz:-0.3,eL:-0.45+0.4*b,eR:-0.45+0.4*b}};});
   o.go(t+3.5,t+4.5,[KP[g]],KY[g],'walk');o.act(t+4.5,te-0.15,'clap');}
  else if(n===r){o.act(t+1.0,t+1.8,'none',{face:'wow',A:{aLx:-2.0,aRx:-2.0,aLz:-0.4,aRz:0.4}});
   o.turn(t+2.2,yawTo(KP[r],GP[g]));
   o.act(t+2.7,t+3.4,'none',{A:HO()});o.turn(t+3.4,KY[r]);
   o.act(t+3.65,te-0.6,'none',function(tt){var x=tt-t-3.6;var face='wow';if(r==='bia'||r==='duda')face=x>0.8?'happy':'wow';if(r==='teo')face=x>0.5&&x<1.5?'search':'wow';if(r==='leo')face=x>3.4?'happy':'wow';return {face:face,A:HO(-0.25)};});
   o.act(te-0.6,te,'none',function(tt,u){var b=Math.sin(PI*u);return {pitch:0.35*b,A:u<0.6?{aLx:-1.25+0.5*b,aRx:-1.25+0.5*b,aLz:0.3,aRz:-0.3,eL:-0.3,eR:-0.3}:null};});}
  else{o.act(t+1.2,t+3.4,'none',{A:{hy:lookAtKid(n,r),aLx:-0.3,aRx:-0.3}});
   if(r==='teo')o.act(t+4.2,te-0.1,'laugh',{face:'tongue'});else if(r==='leo')o.act(t+4.6,te-0.2,'laugh',{face:'tongue'});else o.act(t+3.9,te-0.1,'clap');}
 });
 o.act(32.2,33.9,'none',function(t){return {face:'search',A:{hy:0.8*Math.sin((t-32.2)*4),aLx:-0.6,aRx:-0.6,aLz:-0.6,aRz:0.6,eL:-1.4,eR:-1.4}};});
 var yb=yawTo(KP[n],BB),y3=(n==='leo')?1.75:(n==='duda')?-1.75:(n==='bia')?1.55:-1.55;
 o.act(34.05,36.0,'none',{face:'wow',A:{hy:n==='leo'||n==='bia'?0.5:-0.5,aLx:-1.2,aRx:-1.2,aLz:-0.5,aRz:0.5}},y3);
 o.act(36.0,T.POP,'none',function(t){return {face:'focus',A:{hy:n==='leo'||n==='bia'?0.5:-0.5,aLx:-1.2,aRx:-1.2,aLz:0.35,aRz:-0.35,eL:-1.2,eR:-1.2}};});
 o.turn(T.POP+0.5,KY[n]);o.act(T.POP+0.75,T.DANCE-0.4,'cheer');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var DS=[0.3,1.3],DF=[0,1.2];
var d=trk([4.8,2.8],yawTo([4.8,2.8],DS),{idle:'sit',walk:'drun'});
d.go(0.4,2.5,[DS],-0.4);d.act(2.9,3.5,'bark');d.go(4.9,6.4,[[0.2,0.2],[0,-1.0]],PI,'dwalk',{tailF:30,tailA:1.2});
d.act(6.4,T.IN,'stand',function(t,u){return {p:[0,lerp(-1.0,BB[1],u)],yaw:PI,y:1.35*4*u*(1-u)*0.9+0.2*u,legs:[-0.7,-0.7,0.7,0.7],pitch:lerp(-0.5,0.3,u)};});
d.p=BB;d.y=0;var PEEK=[[14.6,16.6],[21.4,22.6],[26.3,27.9]];
function pk(t){var m=0;PEEK.forEach(function(w){m=Math.max(m,ez(lin(t,w[0],w[0]+0.35))*(1-ez(lin(t,w[1]-0.35,w[1]))));});return m;}
d.act(T.IN,T.POP,'sit',function(t){return {y:-0.05+0.5*pk(t),yaw:0.4*Math.sin(t*3)*pk(t),pitch:0,hx:0};});
d.act(T.POP,T.LANDD,'stand',function(t,u){return {p:[0,lerp(BB[1],DF[1],u)],yaw:0,y:0.2*(1-u)+2.0*4*u*(1-u)*0.95,legs:[-0.8,-0.8,0.8,0.8],tailF:40};});
d.p=DF;d.act(T.LANDD,40.0,'party');d.act(40.0,T.DANCE,'sit',{tailF:44,tailA:1.2});d.act(T.DANCE,END+2,'party');DG=d.c;
// ----- objetos -----
function lidIn(t){ // abertura da caixa grande (0 fechada) antes do POP
 var a=0;if(t<T.IN+0.6)a=1-ez(lin(t,T.IN+0.1,T.IN+0.5));if(t<6.1)a=ez(lin(t,5.7,6.1));return a;}
function holdPos(n,o){var h=handsMid(n),y=KIDS[n].root.rotation.y;o.position.set(h.x+Math.sin(y)*0.12,h.y-0.12,h.z+Math.cos(y)*0.12);o.rotation.set(0,y,0);}
function mixPos(o,a,u,hop){o.position.set(lerp(a.x,o.position.x,u),lerp(a.y,o.position.y,u)+(hop||0)*4*u*(1-u),lerp(a.z,o.position.z,u));}
function popLid(g,t,t0,side){var l=g.lid;if(t<t0){l.position.set(0,0.44,0);l.rotation.set(0,0,0);l.visible=true;l.scale.setScalar(1);return;}var u=lin(t,t0,t0+0.8);l.position.set(side*1.1*u,0.44+3.2*u*(1-u)+0.5*u,-0.3*u);l.rotation.set(u*5,0,-side*u*7);l.scale.setScalar(Math.max(0.001,1-u*u));l.visible=u<1;}
EXTRA=function(t){
 LIGHTS.forEach(function(L){var b=0.55+0.45*(Math.floor(t*2.2+L.k)%2);L.m.material.color.copy(L.c).multiplyScalar(b+0.15);});
 dog.root.visible=!(t>T.IN+0.5&&t<T.POP&&pk(t)<0.01);bow.visible=t>=T.POP;
 // caixa grande
 var l=BG.lid,a=lidIn(t),p=pk(t),sh=0;if((t>T.SHAKE&&t<T.SHAKE+0.9)||(t>35.3&&t<36.2)||(t>36.6&&t<T.POP))sh=1;
 BG.rotation.z=sh*0.07*Math.sin(t*45);BG.position.y=sh*0.06*Math.abs(Math.sin(t*30));
 if(t<T.POP){l.position.set(-0.75*a,1.17+0.35*p+0.15*Math.sin(PI*Math.min(1,a)),-0.1*a-0.5*p);l.rotation.set(-0.6*p,0,a*0.9);}
 else{var u=lin(t,T.POP,T.POP+0.9);l.position.set(-1.5*u*0.2,lerp(1.17,0.12+0.5,u)+2.2*4*u*(1-u)*0.6,-1.25*u);l.rotation.set(-u*(2*PI+1.2),0,0);}
 // trocas
 EX.forEach(function(e){var g=e[0],r=e[1],t0=e[2],te=tEnd(e),o=GF[g],it=IT[g];it.visible=false;o.visible=true;
  var gs=V(SPOT[g][0],0.12,SPOT[g][1]);
  if(t<2.9){holdPos(g,o);popLid(o,t,99,1);return;}
  if(t<3.4){var h0=o.position;holdPos(g,o);var hp=o.position.clone();var u=ez(lin(t,2.9,3.3));o.position.copy(hp.lerp(gs,u));popLid(o,t,99,1);return;}
  if(t<t0+0.25){o.position.copy(gs);o.rotation.set(0,KY[g],0);popLid(o,t,99,1);return;}
  if(t<t0+0.6){holdPos(g,o);mixPos(o,gs,ez(lin(t,t0+0.25,t0+0.6)));return;}
  var tg=t0+2.95,to=t0+3.75;
  if(t<tg){holdPos(g,o);return;}
  if(t<tg+0.4){holdPos(g,o);var A=o.position.clone();holdPos(r,o);mixPos(o,A,ez(lin(t,tg,tg+0.4)),0.1);return;}
  var rs=V(RSP[r][0],0.12,RSP[r][1]);
  if(t<te-0.4)holdPos(r,o);else{holdPos(r,o);var q=o.position.clone();o.position.copy(q.lerp(rs,ez(lin(t,te-0.4,te))));}
  popLid(o,t,to,r==='leo'||r==='bia'?-1:1);
  if(t>=to){it.visible=true;var u2=back(lin(t,to,to+0.45));var y0=o.position.y+0.2*o.S;it.rotation.set(0,KY[r]+0.15*Math.sin(t*3),0);
   if(g!=='duda'){it.position.set(o.position.x,y0+lerp(0,0.62,u2)+0.03*Math.sin(t*5),o.position.z);it.scale.setScalar(Math.max(0.01,u2)*(g==='teo'?1.1:1));}}
  // Léo: caixa dentro de caixa
  if(g==='duda'){var o1=to+1.2,o2=to+2.4;N1.visible=t>=to;N2.visible=t>=o1;it.visible=t>=o2;
   if(t>=to){var v=back(lin(t,to,to+0.4));N1.position.set(o.position.x,o.position.y+lerp(0.05,0.5,v),o.position.z);N1.rotation.set(0,o.rotation.y,0);popLid(N1,t,o1,-1);}
   if(t>=o1){var v2=back(lin(t,o1,o1+0.4));N2.position.set(o.position.x,N1.position.y+lerp(0.05,0.36,v2),o.position.z);N2.rotation.set(0,o.rotation.y,0);popLid(N2,t,o2,1);}
   if(t>=o2){var v3=back(lin(t,o2,o2+0.4));it.position.set(o.position.x,N2.position.y+lerp(0.1,0.62,v3),o.position.z);it.scale.setScalar(Math.max(0.01,v3));}}
 });
 if(t<EX[3][2]+3.7){N1.visible=N2.visible=false;}};
BURST=[[T.POP,[0,-2.3],1.2],[T.LANDD,[0,0.5],2.0],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Amigo secreto!',3.0,4.2,kp('bia',2.8),1],['Quem tirou quem?',4.4,5.7,kp('duda',2.8),1],['Meu amigo é a Bia!',7.1,8.5,kp('leo',2.8),1],['Uma bola!',10.7,11.8,kp('bia',3.0),1],
 ['Eu tirei o Teo!',12.9,14.2,kp('bia',2.8),1],['Meias gigantes?!',16.5,17.7,kp('teo',3.0),1],['O meu é a Duda!',18.7,20.0,kp('teo',2.8),1],['Um ursinho!',22.7,23.8,kp('duda',3.0),1],
 ['Léo, é você!',24.5,25.8,kp('duda',2.8),1],['Outra caixa?!',28.0,28.9,kp('leo',3.0),1],['Mais uma?!',29.1,30.0,kp('leo',3.1),1],['E o Pipoca?',32.3,33.8,kp('leo',2.8),1],['Tem mais um presente!',34.6,36.0,kp('teo',2.8),1],
 ['É o Pipoca!',38.6,40.0,kp('bia',2.8),1],['O melhor presente!',40.4,41.9,kp('duda',2.8),1],['Quem é seu amigo secreto?',50.0,54.8,kp('bia',3.0),1]];
var PTS=[];['leo','bia','teo','duda'].forEach(function(n){PTS=PTS.concat(ptsKid(KP[n]));});PTS.push(V(0,4.4,TREE[1]),V(-1.7,0,2.3),V(1.7,0,2.3));
var PTE=[];['leo','bia','teo','duda'].forEach(function(n){PTE=PTE.concat(ptsKid(KP[n]));});PTE.push(V(0,0,2.2));
function CA(a0,a1,e0,e1,t0,t1,P){return function(t){var u=ez(lin(t,t0,t1));return fit(P||PTS,lerp(a0,a1,u),lerp(e0,e1,u)+9,44,{l:0.03,t:0.08,b:0.06});};}
var FL=function(){return fit(PTE,0,24,44,{l:0.03,t:0.37,b:0.07,low:1});};
SH=[[0,6.6,CA(-16,0,32,30,0,6.6)],[6.6,18,CA(0,12,30,32,6.6,18)],[18,24,CA(12,-4,32,30,18,24)],[24,32,CA(-4,-14,30,32,24,32)],[32,T.POP,CA(-14,0,32,36,32,36)],[T.POP,T.DANCE-1.2,CA(0,0,36,34,T.POP,T.DANCE-1.2)],
 [T.DANCE-1.2,T.DANCE,function(t){return mixCam(CA(0,0,34,34,0,1)(t),FL(),ez(lin(t,T.DANCE-1.2,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.9,'bark'],[3.0,'ta'],[6.4,'boing'],[T.IN,'thud'],[14.6,'squeak'],[21.4,'squeak'],[26.3,'squeak'],[16.6,'laugh'],[28.8,'laugh'],[30.2,'laugh'],[32.3,'oops'],[T.SHAKE,'rattle'],[35.3,'rattle'],[36.6,'rattle'],[36.4,'drum'],[T.POP,'confetti'],[T.LANDD,'bark'],[T.DANCE,'confetti']];
EX.forEach(function(e){EV.push([e[2]+3.0,'ding'],[e[2]+3.75,'open']);});EV.push([24+3.75+1.2,'open'],[24+3.75+2.4,'open'],[24+3.75+2.7,'ta']);
