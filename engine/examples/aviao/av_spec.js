// ===== Avião de Papel =====
makeBubs([['Avião de papel!',58],['Quem acerta o alvo?',42],['Ih, caiu de bico!',48],['Ué, voltou!',64],['Pipoca, é meu!',54],['Acertou o alvo!',52],['O meu é... gigante!',42],
 ['Três, dois, um...',52],['O Pipoca tá voando!',42],['Faz outra volta!',50],['Pouso perfeito!',54],['Até onde voa o seu?',44]]);
radio.visible=false;
var T={L1:6.3,L2:9.7,L3:15.0,DOGT:16.9,BIG:23.6,HOPON:25.6,OFF:28.6,LAND:39.4,YAY:41.4,DANCE:43.2,WAVE:55.5,END:60};
var END=T.END,TG=[0,2.0];
// alvo de giz
[[1.1,0.8,0xff6b6b],[0.8,0.5,0xffffff],[0.5,0.0,0xffd23f]].forEach(function(r,i){var m=new THREE.Mesh(r[1]?new THREE.RingGeometry(r[1],r[0],48):new THREE.CircleGeometry(r[0],48),new THREE.MeshStandardMaterial({color:col(r[2]),roughness:0.9}));m.rotation.x=-PI/2;m.position.set(TG[0],0.155,TG[1]);m.receiveShadow=true;scene.add(m);});
// avião de papel (bico em +z)
function makePlane(c,c2,s){var g=new THREE.Group(),N=[0,0,0.55],A=[-0.42,0.07,-0.45],B=[0.42,0.07,-0.45],CL=[-0.05,0.02,-0.45],CR=[0.05,0.02,-0.45],K=[0,-0.2,-0.42];
 function tri(list,cc){var v=[];list.forEach(function(t){t.forEach(function(p){v.push(p[0],p[1],p[2]);});});var ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.Float32BufferAttribute(v,3));ge.computeVertexNormals();
  var m=new THREE.Mesh(ge,new THREE.MeshStandardMaterial({color:col(cc),roughness:0.8,side:THREE.DoubleSide}));m.castShadow=true;g.add(m);}
 tri([[N,A,CL],[N,CR,B]],c);tri([[N,CL,K],[N,K,CR]],c2);
 g.scale.setScalar(s);scene.add(g);return g;}
var PL={leo:makePlane(0x7ab4ff,0x2f7de0,1),bia:makePlane(0xff9cc4,0xff4f90,1),teo:makePlane(0xffc46b,0xff9f1c,1)};
var DPL=makePlane(0x7ff0c0,0x34d399,1),BIGS=2.7,BIG=makePlane(0xffffff,0x34d399,BIGS),BIGY=0.2*BIGS+0.13;
// listras no avião gigante
// posições
var KP={leo:[-1.6,-1.0],bia:[-0.74,-2.7],teo:[0.74,-2.7],duda:[1.6,-1.0]};
var KY={leo:0.35,bia:0.1,teo:-0.1,duda:-0.35};
var K0={leo:[-4.4,-4.2],bia:[-1.6,-6.2],teo:[1.6,-6.2],duda:[4.4,-4.2]};
var CARRY={aRx:-1.35,eR:-0.35,aRz:-0.05};
function carryEx(face){return {face:face||'happy',A:CARRY};}
function throwEx(t0){return function(t){var u=ez(lin(t,t0-0.8,t0-0.2)),v=ez(lin(t,t0-0.2,t0+0.05)),w=ez(lin(t,t0+0.4,t0+0.8));return {face:'focus',pitch:-0.12*u*(1-v)+0.12*v*(1-w),A:{aRx:lerp(lerp(lerp(-1.35,-2.6,u),-1.3,v),-0.2,w),eR:lerp(-0.35,lerp(-1.1,-0.05,v),u),aLx:-0.4}};};}
var TH={leo:T.L1,bia:T.L2,teo:T.L3,duda:T.BIG-0.2};
function lookDog(n){return function(t){var p=dog.root.position,k=KP[n],a=yawTo(k,[p.x,p.z])-KY[n];a=((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;return {face:(Math.floor(t)%3)?'happy':'wow',y:0.08*Math.abs(Math.sin(t*6)),A:{hy:clamp(a,-1.1,1.1),hx:-0.4,aLx:-2.5+0.2*Math.sin(t*8),aRx:-2.5-0.2*Math.sin(t*8),aLz:-0.35,aRz:0.35}};};}
var LOOKP={};// para onde olham durante os lançamentos (avião)
function lookPl(nm,n){return function(t){var p=PL[nm].position,k=KP[n],a=yawTo(k,[p.x,p.z])-KY[n];a=((a+PI)%(2*PI)+2*PI)%(2*PI)-PI;var A={hy:clamp(a,-0.9,0.9),hx:p.y>1.8?-0.25:0.1,aLx:-0.4,aRx:-0.4};if(t<TH[n]&&n!==nm){A.aRx=-1.35;A.eR=-0.35;}return {A:A};};}
['leo','bia','teo','duda'].forEach(function(n){var o=trk(K0[n],yawTo(K0[n],KP[n]),{ex:function(t){return t<TH[n]?{A:CARRY}:null;}});
 o.go(0.1,2.7,[KP[n]],KY[n],'walk',carryEx());
 if(n==='duda')o.act(3.0,4.2,'cheer',{A:{aRx:-2.7,aLx:-2.7}});
 var LL={leo:'L1',bia:'L2',teo:'L3'};
 ['leo','bia','teo'].forEach(function(m){var t0=TH[m];if(m===n)o.act(t0-0.9,t0+0.8,'none',throwEx(t0));else o.act(t0-0.2,t0+{leo:1.2,bia:2.6,teo:1.9}[m],'none',lookPl(m,n));
  if(m===n&&m!=='leo')o.act(t0+0.8,t0+{bia:2.2,teo:1.8}[m],'none',m==='bia'?function(t){var s=lookPl('bia','bia')(t);s.face='wow';return s;}:lookPl(m,n));
  if(m==='leo'){if(n==='leo')o.act(7.6,9.0,'none',{face:'wow',A:{aLx:-0.9,aRx:-0.9,aLz:-0.7,aRz:0.7,eL:-1.3,eR:-1.3}});else o.act(7.7,9.0,'laugh',function(t){return {face:'tongue',A:{aRx:-1.35,eR:-0.35}};});}
  if(m==='bia'){if(n==='bia')o.act(12.2,14.2,'none',function(t){return {face:'wow',A:{aLx:-0.9,aRx:-0.9,aLz:-0.6,aRz:0.6,eL:-1.4,eR:-1.4,hz:0.1*Math.sin(t*4)}};});else o.act(12.9,14.1,'laugh',n==='leo'?{face:'tongue'}:{face:'tongue',A:{aRx:-1.35,eR:-0.35}});}
 });
 if(n==='teo')o.act(17.0,18.6,'none',function(t){return {face:'wow',A:{aRx:-1.6,eR:-0.1,aLx:-0.5}};});
 else o.act(17.2,20.0,'laugh',n==='duda'?{face:'tongue',A:{aRx:-1.35,eR:-0.35}}:{face:'tongue'});
 o.act(20.3,21.9,'cheer',n==='duda'?{A:{aRx:-2.7}}:null);
 if(n==='duda')o.act(T.BIG-1.1,T.BIG+0.6,'none',throwEx(T.BIG-0.2));
 else o.act(T.BIG,25.2,'none',{face:'wow',A:{aLx:-2.2,aRx:-2.2,aLz:-0.5,aRz:0.5}});
 o.act(26.8,28.4,'clap');
 o.act(T.OFF,T.LAND-0.3,'none',lookDog(n));
 o.act(T.LAND,T.DANCE-0.4,'cheer');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var DS=[1.5,0.75];
var d=trk([5.0,2.6],yawTo([5,2.6],DS),{idle:'sit',walk:'drun'});
d.go(0.4,2.6,[DS],-0.6);d.act(5.4,6.0,'bark');d.act(7.0,7.8,'stand',{hz:0.3});d.act(12.4,13.0,'bark');
d.act(T.L3+0.3,T.DOGT,'sit',{hx:-0.35});d.act(T.DOGT,17.3,'stand',{hx:0.15,tailF:40});
d.go(17.3,20.2,[[1.5,2.6],[0,3.2],[-1.4,2.6],[-1.5,1.2],[-0.5,0.5],[0.3,1.0],TG],0,'drun',{tailF:44,tailA:1.2});
d.act(20.2,22.4,'sit',{tailF:44,tailA:1.2});d.go(22.6,23.4,[[0.9,1.6],DS],-0.9,'dwalk');d.act(T.BIG,24.6,'stand',{hx:-0.2,tailF:40});d.act(24.6,T.HOPON,'bark');d.turn(T.HOPON,yawTo(DS,TG));
d.act(T.HOPON+0.25,T.HOPON+0.95,'stand',function(t,u){var e=ez(u);return {p:L2(DS,TG,e),yaw:lerpAng(yawTo(DS,TG),0,e),y:lerp(0,BIGY,e)+0.7*4*u*(1-u)*0.6,legs:[-0.6,-0.6,0.6,0.6]};});d.p=TG;d.y=0;
d.act(T.HOPON+0.95,T.OFF,'sit',{y:BIGY,tailF:40});
// voo: sobe de frente, 2 voltas elípticas por cima, pousa
var FC=[0,-0.35],RX_=1.75,RZ_=2.1,FH=3.25;
function flightP(t){var t1=T.OFF+1.6,t2=T.LAND-1.8;
 function ell(a){return V(FC[0]+RX_*Math.sin(a),FH+0.25*Math.sin(a*2),FC[1]+RZ_*Math.cos(a));}
 if(t<=T.OFF)return V(TG[0],BIGY,TG[1]);if(t>=T.LAND)return V(TG[0],BIGY,TG[1]);
 var w=2*PI*2/(t2-t1);
 var a=(t-t1)*w; // a=0 na frente
 if(t<t1){var u=lin(t,T.OFF,t1),e=u*u;var q=ell((u-1)*0.0);return V(lerp(TG[0],q.x,e),lerp(BIGY,FH,ez(u)),lerp(TG[1],q.z,e));}
 if(t>t2){var u2=lin(t,t2,T.LAND),q2=ell(0);return V(lerp(q2.x,TG[0],u2),lerp(FH,BIGY,ez(u2)),lerp(q2.z,TG[1],u2));}
 return ell(a);}
function flightYaw(t){var t1=T.OFF+1.6,t2=T.LAND-1.8;var tc=clamp(t,t1,t2),w=2*PI*2/(t2-t1),a=(tc-t1)*w;var y=Math.atan2(RX_*Math.cos(a),-RZ_*Math.sin(a));
 if(t<t1)return lerpAng(0,PI/2,ez(lin(t,T.OFF+0.4,t1)));if(t>t2)return lerpAng(PI/2,0,ez(lin(t,t2,T.LAND-0.3)));return y;}
d.act(T.OFF,T.LAND,'sit',function(t){var p=flightP(t),t1=T.OFF+1.6,t2=T.LAND-1.8;var k=ez(lin(t,T.OFF+0.5,t1))*(1-ez(lin(t,t2,T.LAND-0.4)));return {p:[p.x,p.z],y:p.y+(t>T.OFF?0.06*Math.sin(t*5)*k:0),yaw:flightYaw(t),roll:-0.22*k,pitch:-0.25,tailF:40,tailA:1.2,hx:0.15};});
d.act(T.LAND,T.YAY,'bark',{y:BIGY});d.act(T.YAY,END+2,'party',function(t){return {y:BIGY+0.1+0.35*Math.abs(Math.sin(PI*t*BPM/60))};});DG=d.c;
// ----- voos dos aviõezinhos -----
var CV={};
function curveOf(n,t){if(CV[n])return CV[n];var h=kidAt('r',n,TH[n],t,handR);var P;
 if(n==='leo')P=[h,V(-1.4,2.2,-0.3),V(-1.15,2.0,0.3),V(-1.3,0.55,0.45)];
 if(n==='bia')P=[h,V(-0.6,1.9,-0.6),V(-0.55,1.8,0.9),V(-0.4,2.5,1.7),V(-0.2,3.2,1.2),V(-0.2,3.1,0.2),V(-0.45,2.8,-0.9),V(-0.74,2.42,-2.7)];
 if(n==='teo'){applyDog(T.DOGT);dog.root.updateMatrixWorld(true);var m=dogPt(0,0.42,0.05).clone();applyDog(t);dog.root.updateMatrixWorld(true);P=[h,V(0.7,2.3,-0.6),V(0.1,2.7,0.8),V(-0.9,2.5,1.4),V(-0.6,2.1,2.2),V(0.7,1.9,2.0),m];}
 return CV[n]=new THREE.CatmullRomCurve3(P);}
var FD={leo:1.0,bia:2.4,teo:T.DOGT-T.L3};
function heldAt(g,n){var h=handR(n);var y=KIDS[n].root.rotation.y;g.position.set(h.x+Math.sin(y)*0.1,h.y+0.16,h.z+Math.cos(y)*0.1);g.rotation.set(-0.15,y,0);}
var _lk=new THREE.Vector3();
EXTRA=function(t){
 ['leo','bia','teo'].forEach(function(n){var g=PL[n],t0=TH[n];g.scale.setScalar(1);g.rotation.order='YXZ';
  if(t<t0){heldAt(g,n);return;}
  var u=lin(t,t0,t0+FD[n]);
  if(u<1){var c=curveOf(n,t),e=n==='leo'?u*u*0.6+u*0.4:u;var p=c.getPoint(e),q=c.getPoint(Math.min(1,e+0.02)),r=c.getPoint(Math.max(0,e-0.02));g.position.copy(p);_lk.copy(p).add(q).sub(r);g.lookAt(_lk);return;}
  if(n==='leo'){g.position.set(-1.3,0.5,0.45);g.rotation.set(1.35+0.12*Math.sin((t-t0)*25)*Math.exp(-(t-t0-FD.leo)*3),0.2,0);return;}
  if(n==='bia'){KIDS.bia.head.updateMatrixWorld(true);var b=KIDS.bia.head.localToWorld(V(0,1.22,0));g.position.copy(b);g.rotation.set(0,KIDS.bia.root.rotation.y+KIDS.bia.head.rotation.y,0);return;}
  // teo: na cabeça do Pipoca; cai no alvo quando ele sai e some com o "puf" do gigante? fica de lado
  if(t<22.5){var m=dogPt(0,0.42,0.05);g.position.copy(m);g.rotation.set(-0.05,dog.root.rotation.y,0.1*Math.sin(t*12));return;}
  var v=ez(lin(t,22.5,23.0));g.position.set(lerp(0,-1.6,v),lerp(1.2,0.37,v),lerp(2.2,2.4,v));g.rotation.set(0,0.5*v,0);});
 // Duda
 var t0=TH.duda;DPL.rotation.order='YXZ';
 if(t<t0)heldAt(DPL,'duda');else{var h=kidAt('r','duda',t0,t,handR),u=lin(t,t0,t0+0.6);DPL.position.set(lerp(h.x,TG[0],u),lerp(h.y,1.0,u)+0.8*4*u*(1-u),lerp(h.z,TG[1],u));DPL.rotation.set(0,u*9,0);}
 var big=t>=T.BIG+0.4;DPL.visible=!big;BIG.visible=big;
 if(big){var s=back(lin(t,T.BIG+0.4,T.BIG+0.9))*BIGS;BIG.scale.setScalar(Math.max(0.001,s));BIG.rotation.order='YXZ';
  if(t<T.OFF||t>=T.LAND){BIG.position.set(TG[0],BIGY-0.03,TG[1]);BIG.rotation.set(0,0,0);}
  else{BIG.position.set(dog.root.position.x,dog.root.position.y-0.03,dog.root.position.z);BIG.rotation.set(0,dog.root.rotation.y,dog.root.rotation.z);}}};
BURST=[[T.BIG+0.4,TG,0.6],[T.YAY,[0,0],2.2],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Avião de papel!',3.0,4.2,kp('duda',2.4),1],['Quem acerta o alvo?',4.4,5.8,kp('teo',2.4),1],['Ih, caiu de bico!',7.5,8.9,kp('leo',2.4),1],['Ué, voltou!',12.7,14.1,kp('bia',2.7),1],
 ['Pipoca, é meu!',17.1,18.5,kp('teo',2.4),1],['Acertou o alvo!',20.4,21.8,kp('leo',2.4),1],['O meu é... gigante!',22.0,23.3,kp('duda',2.4),1],['Três, dois, um...',26.9,28.4,kp('bia',2.7),1],
 ['O Pipoca tá voando!',31.0,32.6,kp('leo',2.4),1],['Faz outra volta!',36.6,38.0,kp('teo',2.4),1],['Pouso perfeito!',39.8,41.2,kp('duda',2.4),1],['Até onde voa o seu?',50.0,54.8,kp('teo',2.7),1]];
var PTS=[];['leo','bia','teo','duda'].forEach(function(n){PTS=PTS.concat(ptsKid(KP[n]));});var PTG=PTS.concat([V(-1.9,0,2.9),V(1.2,0,3.3)]);PTS=PTS.concat([V(-1.6,0,3.3),V(1.6,0,3.3)]);
var PTF=PTG.concat([V(-2.6,4.2,-0.4),V(2.6,4.2,-0.4),V(0,4.2,-2.4),V(0,3.6,2.2)]);
function CA(a0,a1,e0,e1,t0,t1,P){return function(t){var u=ez(lin(t,t0,t1));return fit(P||PTS,lerp(a0,a1,u),lerp(e0,e1,u)+6,44,{l:0.03,t:0.08,b:0.06});};}
var FL=function(){return fit(PTG,0,22,44,{l:0.03,t:0.36,b:0.06,low:1});};
var GZ=function(t){return t<T.BIG?PTS:PTG;};
SH=[[0,6,CA(16,6,36,38,0,6)],[6,14.6,CA(6,-12,38,36,6,14.6)],[14.6,22,CA(-12,8,40,42,14.6,22)],[22,T.OFF-0.2,CA(8,0,40,36,22,28)],
 [T.OFF-0.2,T.OFF+1,function(t){return mixCam(CA(0,0,36,36,0,1)(t),CA(0,0,30,30,0,1,PTF)(t),ez(lin(t,T.OFF-0.2,T.OFF+1)));}],
 [T.OFF+1,T.LAND-1.2,CA(0,12,30,30,T.OFF+1,T.LAND-1.2,PTF)],[T.LAND-1.2,T.LAND+0.4,function(t){return mixCam(CA(12,12,30,30,0,1,PTF)(t),CA(6,6,36,36,0,1,PTG)(t),ez(lin(t,T.LAND-1.2,T.LAND+0.4)));}],
 [T.LAND+0.4,T.DANCE-1.2,CA(6,6,36,36,0,1,PTG)],[T.DANCE-1.2,T.DANCE,function(t){return mixCam(CA(6,6,36,36,0,1,PTG)(t),FL(),ez(lin(t,T.DANCE-1.2,T.DANCE)));}],[T.DANCE,END+2,FL]];
EV=[[2.6,'bark'],[3.0,'ta'],[5.4,'bark'],[T.L1,'woosh'],[T.L1+1,'thud'],[7.6,'oops'],[7.9,'laugh'],[T.L2,'woosh'],[T.L2+1.0,'loop'],[T.L2+2.4,'plop'],[12.4,'bark'],[13.0,'laugh'],[T.L3,'woosh'],[T.L3+1.0,'woosh'],[T.DOGT,'plop'],[17.3,'run'],[18,'laugh'],[20.3,'ta'],[T.BIG,'woosh'],[T.BIG+0.4,'magic'],[24.6,'bark'],[T.HOPON+0.25,'boing'],[26.9,'tk'],[27.4,'tk'],[27.9,'tk'],[T.OFF,'fly'],[33,'woosh'],[33.2,'bark'],[36.4,'woosh'],[37.2,'bark'],[T.LAND,'thud'],[T.LAND+0.2,'ta'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
