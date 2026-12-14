// ===== Caça aos Vaga-lumes com o Pipoca — vídeo 90 (valsa, fim de tarde) =====
makeBubs([['Olha! Um pontinho de luz!',38],['É um vaga-lume!',50],['Devagarinho...',54],['Peguei um!',62],['Eu peguei dois!',54],['Que luz bonita!',52],['Pisca, pisca!',60],
 ['Pipoca, devagar!',50],['Hmm?',80],['Nariz de vaga-lume!',44],['Vamos soltar eles?',46],['Voem, vaga-lumes!',46],['Zzz...',80],['Boa noite, quintal!',46]]);
radio.visible=false;
var HEMI=scene.children.filter(function(o){return o.isHemisphereLight;})[0];
var T={REL:30.0,YAWN:32.6,SLEEP:33.6,YAY:36.2,DANCE:37.0,WAVE:41.5,END:46};
var END=T.END,NM=['leo','bia','teo','duda'];
// ----- céu: fim de tarde -> noite -----
var MOON=new THREE.Mesh(new THREE.SphereGeometry(2.2,20,14),new THREE.MeshBasicMaterial({color:col(0xfff6cf),transparent:true,opacity:0,fog:false}));MOON.position.set(-8,12,-38);scene.add(MOON);
var STARS=[];for(var i=0;i<70;i++){var s=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.35,0.35),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,fog:false}));
 s.position.set(-45+rnd(i+1)*90,8+rnd(i+7)*30,-45-rnd(i+3)*10);scene.add(s);STARS.push(s);}
var SKY=[[0,0xffb38a],[2.3,0x9a6ab8],[4.5,0x3a4a9c]];var _c1=new THREE.Color(),_c2=new THREE.Color();
function sky(t){var w=ez(lin(t,0.5,4.5));if(t<2.3){_c1.copy(col(SKY[0][1]));_c2.copy(col(SKY[1][1]));_c1.lerp(_c2,ez(lin(t,0.5,2.3)));}else{_c1.copy(col(SKY[1][1]));_c2.copy(col(SKY[2][1]));_c1.lerp(_c2,ez(lin(t,2.3,4.5)));}scene.background.copy(_c1);scene.fog.color.copy(_c1);
 sun.intensity=lerp(0.75,0.32,w);HEMI.intensity=lerp(0.8,0.62,w);MOON.material.opacity=w;STARS.forEach(function(s,i){s.material.opacity=w*(0.55+0.45*Math.sin(t*2.2+i));});}
// ----- potinhos -----
var JAR={};NM.forEach(function(n,i){var g=new THREE.Group();scene.add(g);
 var gl=new THREE.Mesh(new THREE.CylinderGeometry(0.15,0.15,0.3,18),new THREE.MeshStandardMaterial({color:col(0xcfefff),transparent:true,opacity:0.35,roughness:0.1}));g.add(gl);
 var lid=new THREE.Mesh(new THREE.CylinderGeometry(0.16,0.16,0.06,18),mat([0xff5d5d,0xff8fbf,0xffa53a,0x5bd6a4][i]));lid.position.y=0.18;g.add(lid);g.lid=lid;
 var glow=new THREE.PointLight(0xe8ff80,0,2.2,1.6);g.add(glow);g.glow=glow;JAR[n]=g;});
// ----- vaga-lumes -----
var NF=16,FF=[];
var GM=new THREE.MeshBasicMaterial({color:col(0xeaff7a),fog:false});
for(var i=0;i<NF;i++){var g=new THREE.Group();var c=new THREE.Mesh(new THREE.SphereGeometry(0.06,10,8),GM);g.add(c);
 var h=new THREE.Mesh(new THREE.SphereGeometry(0.2,12,10),new THREE.MeshBasicMaterial({color:col(0xd8ff5a),transparent:true,opacity:0.3,depthWrite:false,fog:false}));g.add(h);g.halo=h;scene.add(g);
 FF.push({g:g,cx:-3.2+rnd(i+11)*6.4,cz:-0.2+rnd(i+31)*3.4,k:rnd(i+5)});}
// donos: [vaga-lume, criança, tempo da captura]
var CATCH={0:['leo',12.2],1:['bia',14.2],2:['bia',15.2],3:['teo',17.0],4:['duda',18.2]};
var NOSE=5,NOSE_T=24.4,NOSE_OFF=30.9;
function wander(f,i,t){return V(f.cx+1.0*Math.sin(0.42*t+i*1.3),1.25+0.45*Math.sin(0.8*t+i*1.7),f.cz+0.8*Math.sin(0.35*t+i*2.1));}
function jarPos(n){return handR(n).add(V(0,-0.12,0));}
function skyPos(i,t){var a=i*2.399+t*0.25,r=1.5+0.6*rnd(i+3);return V(Math.cos(a)*r,4.5+0.8*rnd(i+9)+0.6*(t-T.REL),0.8+Math.sin(a)*r);}
var _rel={};
function flies(t){var start=S(t,3.0,5.0);
 FF.forEach(function(f,i){var p=wander(f,i,t),c=CATCH[i],inJar=false;
  if(c){var tc=c[1];if(t>tc-1.6&&t<tc){var hp=jarPos(c[0]).add(V(0,0.3,0));p.lerp(hp,ez(lin(t,tc-1.6,tc)));}
   else if(t>=tc){p=jarPos(c[0]);p.y+=0.02*Math.sin(t*5+i);inJar=true;}}
  if(i===NOSE){if(t>21.0&&t<22.6){p=dogPt(0,0.3,0.9).add(V(0.35*Math.sin(t*3),0.5+0.2*Math.sin(t*4),0));}
   if(t>=22.6&&t<NOSE_T){var np=dogPt(0,0.02,0.52);p=V(1.6,1.6,2.0).lerp(np,ez(lin(t,22.6,NOSE_T)));if(t<23.2)p=wander(f,i,t).lerp(np,ez(lin(t,22.6,NOSE_T)));}
   else if(t>=NOSE_T&&t<NOSE_OFF)p=dogPt(0,0.02,0.52);}
  // soltos: sobem para o céu
  if(t>=T.REL){var tr=c?T.REL+0.3+0.15*i:(i===NOSE?NOSE_OFF:T.REL+0.2*(i%5));if(t>tr){var from=c?jarPos(c[0]):(i===NOSE?dogPt(0,0.02,0.52):wander(f,i,tr));
    var key=i+'';if(!_rel[key])_rel[key]=from.clone();if(t-tr<0.05)_rel[key]=from.clone();var u=ez(lin(t,tr,tr+3.2));p=_rel[key].clone().lerp(skyPos(i,t),u);inJar=false;}}
  f.g.position.copy(p);var bl=0.55+0.45*Math.sin(t*(3+f.k*3)+i*2);f.g.visible=start>0.01;f.g.scale.setScalar(Math.max(0.001,start*(0.75+0.35*bl)));f.g.halo.material.opacity=0.12+0.3*bl;f.inJar=inJar;});
 NM.forEach(function(n){var cnt=0;FF.forEach(function(f){if(f.inJar&&CATCH[FF.indexOf(f)]&&CATCH[FF.indexOf(f)][0]===n)cnt++;});var j=JAR[n];j.position.copy(jarPos(n));j.rotation.set(0,KIDS[n].root.rotation.y,0);
  j.glow.intensity=cnt*0.9*(0.8+0.2*Math.sin(t*4));
  var lu=ez(lin(t,T.REL-0.2,T.REL+0.4));j.lid.position.set(0.2*lu,0.18+0.12*lu,0);j.lid.rotation.z=-1.6*lu;});}
// ----- crianças -----
var P={leo:[-1.9,0.0],bia:[-0.65,-0.75],teo:[0.65,-0.75],duda:[1.9,0.0]};
var K0={leo:[-2.4,-3.8],bia:[-0.8,-4.3],teo:[0.8,-4.3],duda:[2.4,-3.8]};
var REACH=function(t,u){var a=lerp(-0.6,-2.3,ez(lin(u,0,0.4)))+lerp(0,1.0,ez(lin(u,0.7,1)));return {face:'focus',pitch:0.08,A:{aRx:a,eR:-0.2,aLx:-0.9,aLz:0.3,eL:-0.6}};};
var ADMIRE=function(t){return {face:'happy',A:{aRx:-1.5,eR:-1.2,aLx:-0.3,hx:0.15}};};
var POINT=function(t){return {face:'wow',A:{aLx:-1.9,eL:-0.1,aRx:-0.6,eR:-0.6}};};
var TIPTOE=function(t){return {face:'focus',y:0.04*Math.abs(Math.sin(t*4)),A:{aRx:-0.9,eR:-0.8,aLx:-0.6,eL:-0.8}};};
var CAT={leo:[12.2],bia:[14.2,15.2],teo:[17.0],duda:[18.2]};
NM.forEach(function(n){var o=trk(K0[n],0);o.go(0.3,3.2,[P[n]],0,'walk');
 if(n==='bia')o.act(4.4,6.3,'none',POINT);if(n==='teo')o.act(6.3,7.9,'none',POINT);
 o.act(8.2,9.6,'look',{face:'search'});
 var C=[P[n][0],P[n][1]+0.75];
 CAT[n].forEach(function(tc,k){if(k===0){o.go(tc-1.9,tc-1.0,[C],0,'walk',{face:'focus'});}o.act(tc-1.0,tc+0.3,'none',REACH);o.act(tc+0.3,tc+0.9,'none',ADMIRE);});
 o.go(Math.max(o.t,CAT[n][CAT[n].length-1]+0.9),Math.max(o.t,CAT[n][CAT[n].length-1]+0.9)+0.9,[P[n]],0,'walk');
 if(o.t<19.2)o.act(o.t,19.2,'none',ADMIRE);
 o.act(19.4,20.7,'none',ADMIRE);
 o.act(20.8,24.2,'none',{face:'wow',A:{aRx:-1.3,eR:-1.0,aLx:-1.2,aLz:0.3,eL:-1.2}});
 o.act(24.6,27.8,'laugh',{face:'tongue',A:{aRx:-1.3,eR:-1.2}});
 o.act(27.9,T.REL-0.2,'none',ADMIRE);
 o.act(T.REL-0.2,T.REL+1.8,'none',function(t,u){var a=lerp(-1.4,-2.8,ez(lin(t,T.REL,T.REL+0.6)));return {face:'happy',A:{aRx:a,eR:-0.1,aLx:a+0.2,aLz:-0.3,eL:-0.2}};});
 o.act(T.REL+1.8,T.YAWN,'look',{face:'wow',A:{hx:-0.45,aRx:-0.5,aLx:-0.5}});
 o.act(T.YAWN,T.YAY,'none',{face:'happy',A:{aRx:-0.4,aLx:-0.4,hx:0.2}});
 o.act(T.YAY,T.DANCE-0.3,'clap');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var D0=[2.95,2.2],DJ=[0.95,2.5];
var d=trk(D0,yawTo(D0,[0,0]),{idle:'sit',walk:'dwalk'});
d.act(4.6,5.3,'bark');d.act(12.4,13.0,'stand',{tailF:30,tailA:1.1});d.act(15.4,16.0,'stand',{tailF:30,tailA:1.1});
d.go(20.0,20.9,[DJ],0.2,'drun',{tailF:40,tailA:1.2});
function hop(t0){d.c.push(cust(t0,t0+0.7,function(t,u){var s=Math.sin(PI*u);return {p:DJ,yaw:0.2+0.4*Math.sin(t*5),pose:'hind',y:0.6*s,hx:0.6,tailF:40};}));d.t=t0+0.7;}
d.wait(21.0);hop(21.0);d.wait(21.9);hop(21.9);
d.act(22.6,NOSE_T,'sit',{hx:0.0,tailF:10,tailA:0.3});
d.act(NOSE_T,27.8,'sit',function(t){return {hx:0.45+0.05*Math.sin(t*7),hz:0.12*Math.sin(t*1.5),tailF:14,tailA:0.5};});
d.act(27.8,T.REL+0.8,'sit',{hx:0.35,tailF:18});
d.act(T.REL+0.8,T.REL+1.4,'sit',function(t){return {hz:0.4*Math.sin(t*30),hx:0.1};});
d.act(T.REL+1.4,T.YAWN,'sit',{hx:-0.3,tailF:12});
d.act(T.YAWN,T.SLEEP,'sit',function(t,u){return {hx:-0.5*Math.sin(PI*u),pitch:-0.25-0.1*Math.sin(PI*u)};});
d.c.push(cust(T.SLEEP,END+2,function(t){var u=ez(lin(t,T.SLEEP,T.SLEEP+0.8));return {p:DJ,yaw:0.2,pose:'stand',y:-0.22*u,legs:[-1.45*u,-1.45*u,1.45*u,1.45*u],hx:0.55*u,tailF:3,tailA:0.25,roll:0.02*Math.sin(t*2)};}));DG=d.c;
EXTRA=function(t){sky(t);flies(t);};
BURST=[[T.YAY,[0,0.9],1.4],[T.DANCE+1.5,[0,-0.4],2.2]];
BW=[['Olha! Um pontinho de luz!',4.5,6.2,kp('bia',2.5),1],['É um vaga-lume!',6.4,7.9,kp('teo',2.5),1],['Devagarinho...',9.6,11.0,kp('leo',2.5),1],['Peguei um!',12.5,13.9,kp('leo',2.5),1],
 ['Eu peguei dois!',15.4,16.8,kp('bia',2.5),1],['Que luz bonita!',17.3,18.6,kp('teo',2.5),1],['Pisca, pisca!',18.8,20.1,kp('duda',2.5),1],['Pipoca, devagar!',20.9,22.3,kp('duda',2.5),1],
 ['Hmm?',24.6,25.8,dp(1.5),1],['Nariz de vaga-lume!',25.9,27.4,kp('leo',2.5),1],['Vamos soltar eles?',28.0,29.6,kp('bia',2.5),1],['Voem, vaga-lumes!',30.3,31.8,kp('teo',2.5),1],
 ['Zzz...',34.6,36.0,dp(1.5,1.0),1],['Boa noite, quintal!',37.3,39.6,kp('duda',2.6),1]];
// ----- câmeras -----
var PTS=[];NM.forEach(function(n){PTS=PTS.concat(ptsKid(P[n]),ptsKid([P[n][0],P[n][1]+0.75]));});PTS.push(V(3.4,0,2.2),V(2.9,1.2,2.2),V(0.95,0,3.0),V(-1.5,0,3.2));
var PA=PTS.concat([V(-2.4,0,-3.8),V(2.4,0,-3.8),V(0,2.8,-4.3)]);
var PSKY=PTS.concat([V(0,5.6,0.8)]);
var PD=[V(0.95,0,2.5),V(0.95,1.4,2.5),V(0.0,0,1.9),V(2.0,0,3.1),V(1.6,2.0,2.2)];
function CA(a0,a1,e0,e1,t0,t1,Pp,tp){return function(t){var u=ez(lin(t,t0,t1));return fit(Pp||PTS,lerp(a0,a1,u),lerp(e0,e1,u),44,{l:0.03,t:tp||0.08,b:0.06});};}
var FL=function(){return fit(PTS,0,18,44,{l:0.03,t:0.36,b:0.04,low:1});};
SH=[[0,4.2,CA(10,0,30,22,0,4.2,PA,0.2)],[4.2,9.6,CA(-16,-6,20,18,4.2,9.6,PSKY)],[9.6,14.0,CA(-34,-24,24,22,9.6,14.0)],[14.0,17.5,CA(22,30,24,22,14.0,17.5)],[17.5,20.0,CA(8,-4,30,28,17.5,20.0)],
 [20.0,23.0,CA(40,32,20,20,20.0,23.0,PTS.concat([V(0.95,2.6,2.5)]))],[23.0,27.6,CA(24,14,20,20,23.0,27.6,PTS.concat([V(0.95,2.0,2.5)]))],[27.6,30.0,CA(-8,0,24,22,27.6,30.0)],[30.0,34.0,CA(0,-6,12,10,30.0,34.0,PSKY.concat([V(0,7.5,0.8)]))],
 [34.0,T.DANCE-0.4,CA(28,10,22,18,34.0,36.6,PTS,0.1)],[T.DANCE-0.4,END+2,FL]];
EV=[[4.6,'bark'],[12.2,'ding'],[14.2,'ding'],[15.2,'ding'],[17.0,'ding'],[18.2,'ding'],[21.0,'boing'],[21.9,'boing'],[NOSE_T,'ding2'],[25.0,'laugh'],[T.REL,'harp'],[T.YAWN,'yawn'],[T.YAY,'confetti']];
