// ===== Balanço com o Pipoca — vídeo 99 (canção de ninar, 66 BPM) =====
makeBubs([['Vamos no balanço?',44],['Mais alto!',64],['Lá vai!',80],['Que gostoso!',54],['Até o céu!',64],['Agora eu!',64],['Shhh... devagarinho',40],['Zzz...',80],['Ele dormiu!',56],
 ['Sonhe com biscoitos, Pipoca!',34]]);
radio.visible=false;
var HEMI=scene.children.filter(function(o){return o.isHemisphereLight;})[0];
var T={IN:0.3,M1:4.0,A1:4.6,OFF1:13.8,M2:15.4,A2:16.0,OFF2:24.0,DOGON:25.3,A3:26.0,DROWSY:29.5,SLEEP:31.0,ROW:35.0,DANCE:37.0,WAVE:42.0,END:46.5};
var END=T.END,NM=['leo','bia','teo','duda'],RL=3.1,TOPY=3.6,PD=4*60/BPM,OM=2*PI/PD;
// ----- céu -----
var MOON=new THREE.Mesh(new THREE.SphereGeometry(2.2,20,14),new THREE.MeshBasicMaterial({color:col(0xfff6cf),transparent:true,opacity:0,fog:false}));MOON.position.set(-8,12,-38);scene.add(MOON);
var STARS=[];for(var i=0;i<70;i++){var s0=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.35,0.35),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,fog:false}));
 s0.position.set(-45+rnd(i+1)*90,8+rnd(i+7)*30,-45-rnd(i+3)*10);scene.add(s0);STARS.push(s0);}
var SKY=[[0,0xffe2a8],[18,0xffc48a],[28,0xff9a7a],[34,0x9a6ab8],[40,0x4a5aa8]];var _c1=new THREE.Color(),_c2=new THREE.Color();
function sky(t){var i=0;while(i<SKY.length-2&&t>SKY[i+1][0])i++;_c1.copy(col(SKY[i][1]));_c2.copy(col(SKY[i+1][1]));_c1.lerp(_c2,ez(lin(t,SKY[i][0],SKY[i+1][0])));
 scene.background.copy(_c1);if(scene.fog)scene.fog.color.copy(_c1);var w=ez(lin(t,30,40));sun.intensity=lerp(0.95,0.4,ez(lin(t,15,40)));HEMI.intensity=lerp(0.9,0.62,w);
 MOON.material.opacity=w;STARS.forEach(function(s,i){s.material.opacity=w*(0.55+0.45*Math.sin(t*2.2+i));});}
// ----- balanço -----
(function(){var tb=box(4.0,0.16,0.16,0xe0484f);tb.position.set(0,TOPY,0);scene.add(tb);
 [-1.7,1.7].forEach(function(x){[-1,1].forEach(function(z){var l=box(0.14,3.75,0.14,0x3b8cff);l.position.set(x,TOPY/2,z*0.5);l.rotation.x=-z*0.29;scene.add(l);});});})();
var SW=new THREE.Group();SW.position.set(0,TOPY,0);scene.add(SW);
(function(){var se=box(0.8,0.08,0.45,0xffd23f);se.position.y=-RL;SW.add(se);[-0.36,0.36].forEach(function(x){var r=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,RL,6),mat(0x8b5a2b));r.position.set(x,-RL/2,0);SW.add(r);});})();
function AMP(t){if(t<T.A1)return 0;if(t<12.2)return 0.6*ez(lin(t,T.A1,11.0));if(t<T.OFF1)return 0.6*(1-ez(lin(t,12.2,T.OFF1-0.1)));if(t<T.A2)return 0;
 if(t<21.8)return 0.78*ez(lin(t,T.A2,21.0));if(t<T.OFF2)return 0.78*(1-ez(lin(t,21.8,T.OFF2-0.1)));if(t<T.A3)return 0;if(t<T.ROW)return 0.3*ez(lin(t,T.A3,28.0));return lerp(0.3,0.2,ez(lin(t,T.ROW,T.DANCE)));}
function PHI(t){return AMP(t)*Math.sin(OM*(t-T.A1));}
function SEAT(t){var f=PHI(t);return [RL*Math.sin(f),TOPY-RL*Math.cos(f)+0.04];}
var HANG={aLx:-2.75,aRx:-2.75,aLz:-0.1,aRz:0.1,eL:-0.15,eR:-0.15};
function ride(t0,P0,face){return function(t){var u=lin(t,t0,t0+0.45),k=ez(u),s=SEAT(t);
 if(u<1)return {p:L2(P0,[0,s[0]],k),yaw:lerpAng(yawTo(P0,[0,0]),0,k),pose:'sitg',y:s[1]*k+0.3*Math.sin(PI*u),A:HANG,face:'happy'};
 var v=PHI(t)*0;return {p:[0,s[0]],yaw:0,pose:'sitg',y:s[1],A:HANG,face:face?face(t):'happy',pitch:-0.5*PHI(t)};};}
function off(t0,P1){return function(t){var u=lin(t,t0,t0+0.45),k=ez(u),s=SEAT(t);return {p:L2([0,s[0]],P1,k),yaw:0,pose:'stand',y:s[1]*(1-k)+0.25*Math.sin(PI*u),face:'happy'};};}
var PUSHP=[0,-2.3];
function pusher(face){return function(t){var s=SEAT(t),near=clamp(1-(s[0]-(-RL*Math.sin(AMP(t))))/0.5,0,1)*(AMP(t)>0.02?1:0);var pz=Math.min(-2.3,-RL*Math.sin(AMP(t))-0.95);
 return {p:[0,pz],yaw:0,pose:'none',pitch:0.08+0.18*near,A:{aLx:-1.2-0.3*near,aRx:-1.2-0.3*near,aLz:0.15,aRz:-0.15,eL:-0.9+0.8*near,eR:-0.9+0.8*near},face:face?face(t):'happy'};};}
function watchAt(p,f,fn){return function(t){var a=yawTo(p,[0,SEAT(t)[0]]);var s={p:p,yaw:a,pose:'stand',face:f||'happy',A:{aRx:-0.3,eR:-0.6}};if(fn)fn(t,s);return s;};}
var WL={teo:[-2.9,-1.2],duda:[2.9,-1.2]},LEOW=[-2.9,-1.2],TR=[-3.1,0.8],ROW={teo:[-2.1,2.5],leo:[-0.7,2.5],bia:[0.7,2.5],duda:[2.1,2.5]},DW=[1.2,-3.45];
function sleepy(t){return t>T.DROWSY;}
// Léo: empurra a Bia
var o=trk([-5.2,1.0],PI);o.go(T.IN,4.0,[[-2.7,2.2],[-2.8,-2.4],PUSHP],0,'walk');
o.c.push(cust(4.0,T.OFF1-0.4,pusher()));o.t=T.OFF1-0.4;o.p=PUSHP;o.y=0;
o.go(T.OFF1-0.4,T.OFF1+1.6,[[-2.9,-2.5],LEOW],yawTo(LEOW,[0,0]),'walk');
o.c.push(cust(o.t,T.ROW+0.5,watchAt(LEOW,'happy',function(t,s){if(t>18.5&&t<21)s.pose='clap';if(t>T.SLEEP){s.face='happy';s.A={aRx:-2.2,eR:-2.0,aLx:-0.2};}})));o.t=T.ROW+0.5;o.p=LEOW;o.y=yawTo(LEOW,[0,0]);
o.go(T.ROW+0.7,T.DANCE-0.2,[[-3.6,-0.2],[-2.0,1.6],ROW.leo],0,'walk');TL.leo=kidEnd(o,'leo',T.DANCE,T.WAVE,END);
// Bia: anda no balanço primeiro
o=trk([5.0,3.6],PI);o.go(T.IN+0.2,T.M1,[[0.6,2.6],[0,1.25]],PI,'walk');
o.c.push(cust(T.M1,T.OFF1,ride(T.M1,[0,1.25],function(t){return t>9&&t<11?'tongue':'happy';})));o.t=T.OFF1;
o.c.push(cust(T.OFF1,T.OFF1+0.45,off(T.OFF1,[0,1.3])));o.t=T.OFF1+0.45;o.p=[0,1.3];o.y=0;
o.go(T.OFF1+0.5,T.OFF1+2.0,[[2.2,2.0],WL.duda],yawTo(WL.duda,[0,0]),'walk');
o.c.push(cust(o.t,T.ROW,watchAt(WL.duda,'happy',function(t,s){if(t>18.5&&t<21)s.pose='clap';if(t>T.A3&&t<29){s.A={aRx:-2.0,eR:-2.3,aLx:-0.2};s.face='happy';}})));o.t=T.ROW;o.p=WL.duda;o.y=yawTo(WL.duda,[0,0]);
o.go(T.ROW,T.DANCE-0.4,[[3.4,0.2],[2.6,1.6],ROW.bia],0,'walk');TL.bia=kidEnd(o,'bia',T.DANCE,T.WAVE,END);
// Teo
o=trk([-5.0,-0.8],PI);o.go(T.IN+0.4,4.0,[WL.teo],0.9,'walk');
o.c.push(cust(4.0,14.3,watchAt(WL.teo,'happy',function(t,s){if(t>9&&t<11)s.pose='clap';})));o.t=14.3;o.p=WL.teo;o.y=0.9;
o.go(14.3,T.M2,[[-2.2,2.1],[0,1.3]],PI,'walk');
o.c.push(cust(T.M2,T.OFF2,ride(T.M2,[0,1.3],function(t){return SEAT(t)[1]>1.6?'wow':'happy';})));o.t=T.OFF2;
o.c.push(cust(T.OFF2,T.OFF2+0.45,off(T.OFF2,[0,1.3])));o.t=T.OFF2+0.45;o.p=[0,1.3];o.y=0;
o.go(T.OFF2+0.45,T.OFF2+1.6,[[-2.2,2.1],TR],yawTo(TR,[0,0]),'walk');
o.c.push(cust(o.t,T.ROW+0.2,watchAt(TR)));o.t=T.ROW+0.2;o.p=TR;o.y=yawTo(TR,[0,0]);
o.go(T.ROW+0.2,T.DANCE-0.5,[ROW.teo],0,'walk');TL.teo=kidEnd(o,'teo',T.DANCE,T.WAVE,END);
// Duda
o=trk([4.8,-2.4],PI);o.go(T.IN+0.1,4.0,[WL.duda],-0.9,'walk');
o.c.push(cust(4.0,12.6,watchAt(WL.duda,'happy',function(t,s){if(t>9&&t<11)s.pose='clap';})));o.t=12.6;o.p=WL.duda;o.y=-0.9;
o.go(12.6,14.6,[[2.8,-2.4],PUSHP],0,'walk');
o.c.push(cust(14.6,T.ROW+0.3,pusher(function(t){return t>T.SLEEP?'happy':(t>20?'tongue':'happy');})));o.t=T.ROW+0.3;o.p=PUSHP;o.y=0;
o.go(T.ROW+0.3,T.DANCE-0.2,[[2.8,-2.3],[3.2,1.4],ROW.duda],0,'walk');TL.duda=kidEnd(o,'duda',T.DANCE,T.WAVE,END);
// final calmo: dança balançando devagar (estilo 1)
NM.forEach(function(n){TL[n]=TL[n].map(function(c){if(c.t0===T.DANCE){return cust(c.t0,c.t1,function(t){var s=c.f(t);s.st=1;return s;});}return c;});});
// ----- Pipoca -----
var d=trk([5.8,2.4],PI,{idle:'sit',walk:'dwalk'});d.go(T.IN+0.6,4.2,[[4.4,1.0],[4.1,-3.3],DW],0,'drun');
d.c.push(cust(4.2,T.OFF2,function(t){var a=yawTo(DW,[0,SEAT(t)[0]]);return {p:DW,yaw:a,pose:'sit',tailF:t>17&&t<22?30:14};}));d.t=T.OFF2;d.p=DW;d.y=PI;
d.go(T.OFF2,T.DOGON,[[4.2,-2.3],[4.2,0.6],[2.4,2.0],[0.3,1.4]],PI,'drun');
d.c.push(cust(T.DOGON,END+2,function(t){var u=lin(t,T.DOGON,T.DOGON+0.45),k=ez(u),s=SEAT(t);var dr=ez(lin(t,T.DROWSY,T.SLEEP));
 var nod=t>T.DROWSY&&t<T.SLEEP?0.25*Math.max(0,Math.sin((t-T.DROWSY)*5)):0;
 return {p:L2([0.3,1.4],[0,s[0]-0.15],k),yaw:lerpAng(PI,0,k),pose:'sit',y:s[1]*k+0.4*Math.sin(PI*u),tailF:lerp(18,3,dr),tailA:lerp(0.6,0.15,dr),hx:0.45*dr+nod,pitch:u<1?0:-0.25-0.4*PHI(t)};}));DG=d.c;
// orelhas/olhos: fecha os olhos do Pipoca dormindo (achata os olhos)
var DEYES=[];dog.head.traverse(function(m){if(m.isMesh&&m.geometry&&m.geometry.parameters&&m.material&&m.material.color&&m.material.color.getHex()<0x222222&&m.geometry.parameters.width<0.2)DEYES.push(m);});
var ZZ=[];for(var i=0;i<3;i++){var z=new THREE.Mesh(new THREE.PlaneGeometry(0.32,0.32),new THREE.MeshBasicMaterial({map:bubTex('z',90),transparent:true,depthTest:false}));z.visible=false;z.renderOrder=11;scene.add(z);ZZ.push(z);}
EXTRA=function(t){sky(t);SW.rotation.x=-PHI(t);var sl=t>T.SLEEP?1:0;DEYES.forEach(function(e){e.scale.y=sl?0.2:1;});};
BURST=[];
BW=[['Vamos no balanço?',0.9,3.4,kp('bia',2.8),1],['Mais alto!',7.2,8.8,kp('bia',2.3),1],['Lá vai!',9.4,10.8,kp('leo',2.8),1],['Que gostoso!',T.OFF1+0.6,T.OFF1+2.0,kp('bia',2.8),1],
 ['Até o céu!',18.4,20.2,kp('teo',2.3),1],['Agora eu!',T.OFF2+0.3,T.OFF2+1.4,dp(1.4),1],['Shhh... devagarinho',26.0,27.8,kp('bia',2.8),1],['Zzz...',T.SLEEP,33.0,dp(1.5),1],['Ele dormiu!',33.2,34.8,kp('duda',2.8),1],
 ['Sonhe com biscoitos, Pipoca!',T.DANCE+0.6,T.DANCE+3.4,kp('leo',2.8),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.4),V(p[0]+0.6,0,p[1]+0.4),V(p[0]-0.6,0,p[1]+0.4),V(p[0]+0.6,0,p[1]-0.4),V(p[0],h||2.9,p[1])];}
var PSW=[V(-1.9,0,-1.1),V(1.9,0,1.1),V(-2.0,3.75,0),V(2.0,3.75,0),V(0,0.5,2.2),V(0,0.5,-2.2)];
var PA=[].concat(PSW,PK([-2.2,2.1]),PK(WL.teo),PK(WL.duda),PK(PUSHP),PK(DW,1.3));
var PS=[].concat(PSW,PK(PUSHP),PK(WL.teo),PK(WL.duda),[V(0,2.4,2.3),V(0,2.4,-2.3)]);
var PD2=[].concat(PSW,PK(PUSHP),PK(DW,1.3),PK([4.2,0.6],1.3),PK([2.4,2.0],1.3),PK([0.3,1.4],1.3));
var PR=[].concat(PK(ROW.teo),PK(ROW.leo),PK(ROW.bia),PK(ROW.duda),[V(0,0.4,1.0),V(0,1.9,1.0),V(0,0.4,-0.6)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.05,t:0.08,b:0.06});};}
var FL=function(){return fit(PR,0,22,44,{l:0.06,t:0.36,b:0.05,low:1});};
SH=[[0,T.A1,CA(25,40,28,22,0,T.A1,PA)],[T.A1,T.OFF1,CA(42,30,18,18,T.A1,T.OFF1,PS)],[T.OFF1,T.A2,CA(35,30,22,22,T.OFF1,T.A2,PA)],[T.A2,T.OFF2,CA(-40,-30,16,20,T.A2,T.OFF2,PS)],
 [T.OFF2,T.A3+0.5,CA(20,30,22,20,T.OFF2,T.A3+0.5,PD2)],[T.A3+0.5,T.ROW,CA(35,25,16,14,T.A3+0.5,T.ROW,PS)],
 [T.ROW,T.DANCE-0.3,CA(15,0,24,22,T.ROW,T.DANCE,PR.concat(PK(PUSHP),PK(LEOW),PK(WL.duda),PK(TR)))],[T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,22,22,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[];
