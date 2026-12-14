// ===== Escorrega na Lona com o Pipoca — vídeo 91 (MPB acústica, verão) =====
makeBubs([['Que calor!',70],['Liga o esguicho!',50],['Uhuu! Sentadinho!',42],['De barriga!',60],['Trenzinho!',60],['Piuí!',80],['Lá vem o Pipoca!',48],['De costas?!',62],
 ['Foi parar na piscininha!',38],['Todo mundo molhado!',44],['Verão no quintal é assim!',36]]);
radio.visible=false;
var T={SPR:2.0,PRUN:23.0,PBACK:24.6,PFLY:26.4,SPLASH:27.1,SHAKE:30.4,ROW:33.8,YAY:35.8,DANCE:36.6,WAVE:41.5,END:46};
var END=T.END,NM=['leo','bia','teo','duda'];
var Z0=-3.3,Z1=2.0,LW=1.5,PC=[0,3.35];
// ----- lona -----
(function(){var l=box(LW,0.03,Z1-Z0+0.6,0x36b4ff,{roughness:0.08,metalness:0.1});l.position.set(0,0.15,(Z0+Z1)/2-0.1);l.castShadow=false;scene.add(l);
 for(var i=0;i<3;i++){var s=box(0.06,0.032,Z1-Z0+0.6,0xffffff,{roughness:0.1});s.position.set(-0.55+i*0.55,0.155,(Z0+Z1)/2-0.1);s.castShadow=false;scene.add(s);}
 [Z0-0.35].forEach(function(z){var b=box(LW+0.1,0.08,0.12,0xffd23f);b.position.set(0,0.17,z);scene.add(b);});})();
// ----- piscininha -----
(function(){var g=new THREE.Group();g.position.set(PC[0],0,PC[1]);scene.add(g);
 [[0.18,0xff8fbf],[0.42,0xffffff]].forEach(function(r){var m=new THREE.Mesh(new THREE.TorusGeometry(1.05,0.14,10,40),mat(r[1]));m.rotation.x=PI/2;m.position.y=r[0];m.castShadow=true;g.add(m);});
 var f=new THREE.Mesh(new THREE.CylinderGeometry(1.02,1.02,0.06,40),mat(0xff8fbf));f.position.y=0.06;g.add(f);
 var w=new THREE.Mesh(new THREE.CylinderGeometry(0.99,0.99,0.04,40),mat(0x6fd3ff,{transparent:true,opacity:0.85}));w.position.y=0.36;g.add(w);})();
// ----- esguicho -----
var SPP=[1.55,-1.2];var spr=new THREE.Group();spr.position.set(SPP[0],0,SPP[1]);scene.add(spr);
(function(){var b=new THREE.Mesh(new THREE.CylinderGeometry(0.22,0.28,0.12,16),mat(0xffd23f));b.position.y=0.06;spr.add(b);var p=new THREE.Mesh(new THREE.CylinderGeometry(0.05,0.05,0.35,8),mat(0x3ccf6e));p.position.y=0.25;spr.add(p);
 var a=box(0.5,0.06,0.06,0x3ccf6e);a.position.y=0.42;spr.add(a);spr.arm=a;})();
var hose=new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.04,4.0,8),mat(0x3ccf6e));hose.rotation.z=PI/2;hose.position.set(SPP[0]+2.0,0.04,SPP[1]);scene.add(hose);
var WD=[];for(var i=0;i<70;i++){var m=box(0.06,0.06,0.06,0x9fe0ff);m.castShadow=false;m.visible=false;scene.add(m);WD.push(m);}
function water(t){var on=t>T.SPR&&t<T.ROW;spr.arm.rotation.y=on?t*3:0;WD.forEach(function(m,i){m.visible=false;if(!on)return;var ph=((t*1.1+i/WD.length)%1),age=ph*1.1;
 var a=-PI*0.5+1.1*Math.sin((t-age)*1.3+i*0.07)+PI;var v=2.2,vy=3.0;var x=SPP[0]+Math.sin(a)*v*age,z=SPP[1]+Math.cos(a)*v*age,y=0.45+vy*age-4.9*age*age;if(y<0.05)return;m.visible=true;m.position.set(x,y,z);});}
// ----- gotas (splash e sacudida) -----
var DROPS=[];for(var i=0;i<80;i++){var m=box(0.09,0.09,0.09,0x8fd3ff);m.castShadow=false;m.visible=false;scene.add(m);DROPS.push(m);}
var DB=[[T.SPLASH,1.3]];for(var q=0;q<4;q++)DB.push([T.SHAKE+0.1+q*0.25,0.6]);
function drops(t){DROPS.forEach(function(m){m.visible=false;});var per=Math.floor(80/DB.length);
 DB.forEach(function(b,bi){var ct=t-b[0];if(ct<0||ct>1.4)return;var o=[dog.root.position.x,dog.root.position.z];
  for(var k=0;k<per;k++){var i=bi*per+k,m=DROPS[i],a=i*2.399+bi,v=(0.9+(i%5)*0.45)*b[1],vy=(3.0+(i%4)*0.6)*b[1];
   var y=0.4+vy*ct-4.9*ct*ct;if(y<0.1)continue;m.visible=true;m.position.set(o[0]+Math.cos(a)*v*ct,y,o[1]+Math.sin(a)*v*ct);m.scale.setScalar(clamp((1.4-ct)/0.3,0.05,1));}});}
// ----- crianças -----
var Q0={leo:[-1.6,-4.1],bia:[-0.55,-5.0],teo:[0.55,-5.0],duda:[1.6,-4.1]};
var K0={leo:[-2.4,-6.5],bia:[-0.8,-7.0],teo:[0.8,-7.0],duda:[2.4,-6.5]};
var SIDE={leo:[-2.0,1.6],bia:[2.0,1.6],teo:[-2.0,0.2],duda:[2.0,0.2]};
var ROW={leo:[-2.1,1.85],teo:[-0.7,1.85],bia:[0.7,1.85],duda:[2.1,1.85]};
var FAN=function(t){return {face:'tongue',A:{aRx:-2.0,eR:-1.7,aRz:0.2*Math.sin(t*14),aLx:-0.2}};};
var WOW=function(t){return {face:'wow',A:{aLx:-2.4,aRx:-2.4,aLz:-0.5,aRz:0.5}};};
var WET=function(t){return {face:'wow',pitch:-0.15,A:{aLx:-1.5,aRx:-1.5,aLz:-0.6,aRz:0.6,eL:-1.6,eR:-1.6}};};
function slideSit(o,t0,t1,za,zb,arms){var x=o.p[0];o.c.push(cust(t0,t1,function(t,u){var w=1-Math.pow(1-u,2.2);return {p:[x,lerp(za,zb,w)],yaw:0,pose:'sitg',y:0.18,face:u<0.85?'happy':'tongue',roll:0.06*Math.sin(t*9)*(1-u),A:arms(t,u)};}));o.t=t1;o.p=[x,zb];o.y=0;}
var UP=function(){return {aLx:-2.7,aRx:-2.7,aLz:-0.4,aRz:0.4,eL:-0.1,eR:-0.1};};
NM.forEach(function(n){var o=trk(K0[n],0);o.go(0.1,1.9,[Q0[n]],0,'walk');
 if(n==='teo')o.act(0.3,2.0,'none',FAN);
 if(n!=='duda'&&n!=='teo')o.act(2.0,3.6,'none',FAN);
 if(n==='duda')o.act(2.0,3.4,'none',function(t){return {face:'happy',A:{aRx:-1.6,eR:0,aLx:-0.3}};});
 if(n==='leo'){o.go(4.0,5.1,[[0,-3.75]],0,'run');o.c.push(cust(5.1,5.5,function(t,u){return {p:[0,lerp(-3.75,Z0,u)],yaw:0,pose:u>0.5?'sitg':'none',y:u>0.5?0.18+0.3*(1-u):0.4*Math.sin(PI*u),face:'happy',A:UP()};}));o.t=5.5;o.p=[0,Z0];
  slideSit(o,5.5,7.6,Z0,1.5,UP);o.act(7.6,8.1,'sitg',{y:0.18,face:'tongue',A:UP()});o.go(8.2,9.6,[[-1.0,1.8],SIDE.leo],0,'walk');}
 else o.act(4.0,7.6,'clap');
 if(n==='bia'){o.go(9.9,10.9,[[0,-4.05]],0,'run');var BELLY=function(t,u){return {face:'happy',pitch:1.42,A:{aLx:-3.0,aRx:-3.0,aLz:-0.15,aRz:0.15,eL:0,eR:0,lL:0.1,lR:-0.1}};};
  o.c.push(cust(10.9,11.4,function(t,u){return ext({p:[0,lerp(-4.05,Z0,u)],yaw:0,pose:'none',y:0.44+0.35*Math.sin(PI*u)},function(){var b=BELLY();b.pitch=1.42*ez(u);return b;},t,u);}));
  o.c.push(cust(11.4,13.5,function(t,u){var w=1-Math.pow(1-u,2.2);return ext({p:[0,lerp(Z0,1.35,w)],yaw:0,pose:'none',y:0.44},BELLY,t,u);}));o.t=13.5;o.p=[0,1.35];
  o.c.push(cust(13.5,13.9,function(t,u){return {p:[0,1.35],yaw:0,pose:'none',y:0.44*(1-u),pitch:1.42*(1-ez(u)),face:'tongue'};}));o.t=13.9;
  o.go(14.0,15.3,[[1.0,1.8],SIDE.bia],0,'walk');}
 else if(n!=='leo')o.act(9.8,13.6,'clap');else o.act(10.0,13.6,'cheer');
 if(n==='teo'||n==='duda'){var zs=n==='duda'?-3.5:-4.25;o.go(15.8,17.0,[[n==='duda'?0.35:-0.35,zs+0.35],[0,zs]],0,'walk');
  var HOLD=n==='teo'?function(){return {aLx:-1.45,aRx:-1.45,aLz:0.25,aRz:-0.25,eL:-0.25,eR:-0.25};}:UP;
  o.act(17.0,17.6,'sitg',{y:0.18,face:'happy',A:HOLD()});slideSit(o,17.6,19.9,zs,n==='duda'?1.4:0.55,HOLD);
  o.act(19.9,20.3,'sitg',{y:0.18,face:'tongue',A:UP()});o.go(20.4,21.9,[SIDE[n]],0,'walk');}
 else if(n==='leo')o.act(16.0,20.0,'clap');else o.act(16.0,20.0,'cheer');
 // o Pipoca vem
 o.turn(22.6,n==='leo'||n==='teo'?PI*0.85:-PI*0.85);o.act(23.0,24.5,'look',{face:'search'});o.act(24.6,26.3,'none',WOW);o.turn(26.3,0);
 o.act(T.SPLASH,29.0,'none',WET);o.act(29.0,T.SHAKE,'laugh',{face:'tongue'});o.act(T.SHAKE,31.5,'none',WET);o.act(31.5,33.6,'laugh',{face:'tongue'});
 o.go(T.ROW,35.4,[ROW[n]],0,'walk');o.act(T.YAY,T.DANCE-0.2,'cheer');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var D0=[2.7,-2.9];
var d=trk(D0,yawTo(D0,[0,-1]),{idle:'sit',walk:'drun'});
d.act(5.6,6.2,'bark');d.act(11.6,12.2,'bark');d.act(18.0,18.6,'bark');
d.act(19.0,21.5,'party');d.act(21.6,22.6,'bark');
d.go(T.PRUN,24.0,[[1.4,-4.6],[0,-4.6]],0,'drun',{tailF:40,tailA:1.2});
d.c.push(mv(24.0,T.PBACK,[[0,-4.6],[0,-3.0]],'drun',{tailF:40}));
d.c.push(cust(T.PBACK,T.PFLY,function(t,u){var z=lerp(-3.0,Z1+0.15,u*u*0.4+u*0.6),r=PI*ez(lin(u,0,0.18));return {p:[0,z],yaw:0.3*Math.sin(t*4)*u,pose:'stand',y:0.14+0.55*Math.sin(r)+0.85*ez(lin(u,0,0.18)),roll:r,legs:[Math.sin(t*20)*0.5,-Math.sin(t*20)*0.5,Math.sin(t*20)*0.5,-Math.sin(t*20)*0.5],tailF:30,tailA:1.1};}));
d.c.push(cust(T.PFLY,T.SPLASH,function(t,u){var s=Math.sin(PI*u);return {p:[0,lerp(Z1+0.15,PC[1],u)],yaw:0,pose:'stand',y:lerp(0.99,0.18,ez(u))+1.3*s,roll:PI+PI*ez(u),legs:[-0.8,-0.8,0.8,0.8],tailA:1.2};}));
d.c.push(cust(T.SPLASH,T.SHAKE,function(t){var u=lin(t,T.SPLASH,T.SPLASH+0.5);return {p:PC,yaw:lerpAng(0,PI,ez(lin(t,28.0,28.6))),pose:'stand',y:0.18+0.15*Math.sin(PI*u)*(1-u),tailF:30,tailA:1.0,hx:-0.1};}));
d.c.push(cust(T.SHAKE,31.6,function(t){return {p:PC,yaw:PI,pose:'stand',y:0.18,roll:0.45*Math.sin(t*38)*bump(t,T.SHAKE,31.6),hz:0.3*Math.sin(t*38+1),tailF:40,tailA:1.2};}));
d.c.push(cust(31.6,END+2,function(t){var dn=t>T.DANCE;return {p:PC,yaw:lerpAng(PI,0,ez(lin(t,35.2,35.8))),pose:dn?'party':'stand',y:0.18,tailF:34,tailA:1.1};}));DG=d.c;
EXTRA=function(t){water(t);drops(t);};
BURST=[[T.YAY,[0,1.0],1.6],[T.DANCE+0.6,[0,0.4],2.2],[T.DANCE+2.8,[0,0.4],2.2]];
BW=[['Que calor!',0.6,2.0,kp('teo',2.6),1],['Liga o esguicho!',2.1,3.5,kp('duda',2.6),1],['Uhuu! Sentadinho!',6.2,7.6,kp('leo',2.2),1],['De barriga!',11.7,13.2,kp('bia',1.6),1],
 ['Trenzinho!',17.1,18.4,kp('teo',2.2),1],['Piuí!',18.6,19.8,kp('duda',2.2),1],['Lá vem o Pipoca!',23.1,24.5,kp('leo',2.6),1],['De costas?!',24.9,26.3,kp('teo',2.4,-0.6),1],
 ['Foi parar na piscininha!',28.0,29.6,kp('teo',2.6),1],['Todo mundo molhado!',31.6,33.1,kp('duda',2.6),1],['Verão no quintal é assim!',37.1,39.5,kp('bia',2.7),1]];
// ----- câmeras -----
var PL=[V(-0.9,0,Z0-0.5),V(0.9,0,Z0-0.5),V(-0.9,0,Z1),V(0.9,0,Z1)];
var PQ=[];NM.forEach(function(n){PQ=PQ.concat(ptsKid(Q0[n]));});
var PS=[];NM.forEach(function(n){PS=PS.concat(ptsKid(SIDE[n]));});
var PP=[V(-1.2,0,PC[1]+1.2),V(1.2,0,PC[1]+1.2),V(0,1.2,PC[1])];
var PD=[V(2.2,0,-2.9),V(3.1,1.2,-2.9),V(1.4,0,-4.9),V(1.6,1.5,-1.2)];
var PALL=PL.concat(PQ,PS,PP,PD);
function CA(a0,a1,e0,e1,t0,t1,P,tp){return function(t){var u=ez(lin(t,t0,t1));return fit(P||PALL,lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.03,t:tp||0.08,b:0.05});};}
var PR=[];NM.forEach(function(n){PR=PR.concat(ptsKid(ROW[n]));});PR=PR.concat(PP);
var FL=function(){return fit(PR,0,24,44,{l:0.07,t:0.36,b:0.04,low:1});};
var PA0=PALL.concat([V(-2.4,0,-6.5),V(2.4,2.8,-6.5),V(0,0,-7.0)]);
SH=[[0,3.8,CA(20,8,40,36,0,3.8,PA0)],[3.8,9.6,CA(-12,-4,38,34,3.8,9.6)],[9.6,15.3,CA(16,8,40,36,9.6,15.3)],[15.3,22.2,CA(-8,-16,42,38,15.3,22.2)],
 [22.2,26.4,CA(6,0,56,50,22.2,26.4)],[26.4,30.2,CA(8,0,34,30,26.4,30.2)],[30.2,33.8,CA(-20,-10,32,30,30.2,33.8,PS.concat(PP))],[33.8,T.DANCE-0.4,CA(-10,0,30,26,33.8,36.2,PR.concat(PS))],
 [T.DANCE-0.4,T.DANCE+0.3,function(t){return mixCam(CA(0,0,26,26,0,1,PR.concat(PS))(t),FL(),ez(lin(t,T.DANCE-0.4,T.DANCE+0.3)));}],[T.DANCE+0.3,END+2,FL]];
EV=[[T.SPR,'spray'],[5.5,'whoosh'],[11.4,'whoosh'],[17.6,'whoosh'],[18.6,'toot'],[5.6,'bark'],[11.6,'bark'],[18.0,'bark'],[21.6,'bark'],[T.PBACK,'whoosh'],[T.PFLY,'boing'],[T.SPLASH,'splash'],[28.0,'laugh'],[T.SHAKE,'shake'],[31.5,'laugh'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
