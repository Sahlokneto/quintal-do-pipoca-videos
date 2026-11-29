// ===== Acampamento no Quintal =====
makeBubs([['Acampamento no quintal!',40],['Vamos montar a barraca!',38],['Ficou linda!',64],['Fogueira de brinquedo!',40],['Uuuuh... uma história!',38],
 ['Um lobo gigante?!',48],['Era o Pipoca!',60],['Uma estrela cadente!',40],['Façam um pedido!',46],['Auuuu!',80],['Ele pediu biscoito!',44],
 ['Boa noite, turma!',48],['Zzz...',80],['Bom dia, acampamento!',38],['Próxima vez, vamos acampar na lua!',28]]);
radio.visible=false;
var HEMI=scene.children.filter(function(o){return o.isHemisphereLight;})[0];
var FC=[0,1.4];
// ----- barraca -----
var TENT=new THREE.Group();TENT.position.set(0,0,-2.8);scene.add(TENT);
(function(){var sh=new THREE.Shape();sh.moveTo(-1.35,0);sh.lineTo(1.35,0);sh.lineTo(0,2.05);sh.lineTo(-1.35,0);
 var g=new THREE.ExtrudeGeometry(sh,{depth:2.4,bevelEnabled:false});var m=new THREE.Mesh(g,mat(0xff8a3d,{roughness:0.8}));m.castShadow=true;m.receiveShadow=true;TENT.add(m);
 var ds=new THREE.Shape();ds.moveTo(-0.55,0);ds.lineTo(0.55,0);ds.lineTo(0,1.3);ds.lineTo(-0.55,0);
 var d=new THREE.Mesh(new THREE.ShapeGeometry(ds),new THREE.MeshBasicMaterial({color:col(0x3a2416)}));d.position.set(0,0.02,2.41);TENT.add(d);
 var rg=box(0.12,0.12,2.6,0xffd23f);rg.position.set(0,2.05,1.2);TENT.add(rg);
 [-1.45,1.45].forEach(function(x){[0.1,2.3].forEach(function(z){var p=box(0.1,0.3,0.1,0x8b5a2b);p.position.set(x,0.15,z);TENT.add(p);});});})();
// sombra do "lobo" (na frente da barraca)
function shadowTex(){var c=document.createElement('canvas');c.width=c.height=256;var x=c.getContext('2d');
 x.beginPath();x.moveTo(8,250);x.lineTo(248,250);x.lineTo(128,8);x.closePath();x.clip();x.fillStyle='rgba(20,10,30,0.85)';
 x.beginPath();x.ellipse(128,190,62,52,0,0,6.3);x.fill();                     // cabeça
 x.beginPath();x.moveTo(78,160);x.lineTo(60,60);x.lineTo(112,140);x.fill();    // orelha
 x.beginPath();x.moveTo(178,160);x.lineTo(196,60);x.lineTo(144,140);x.fill();  // orelha
 x.beginPath();x.ellipse(128,232,40,26,0,0,6.3);x.fill();                     // focinho
 x.fillStyle='rgba(255,220,120,0.9)';x.beginPath();x.ellipse(104,180,9,6,0,0,6.3);x.fill();x.beginPath();x.ellipse(152,180,9,6,0,0,6.3);x.fill();
 var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
var SHAD=new THREE.Mesh(new THREE.PlaneGeometry(2.6,2.0),new THREE.MeshBasicMaterial({map:shadowTex(),transparent:true,opacity:0,depthWrite:false}));
SHAD.position.set(0,1.0,-0.38);SHAD.renderOrder=3;scene.add(SHAD);
// ----- fogueira de brinquedo -----
var FIRE=new THREE.Group();FIRE.position.set(FC[0],0,FC[1]);scene.add(FIRE);var FL3=[],FLIGHT=new THREE.PointLight(0xffa040,0,7,1.6);FLIGHT.position.set(0,0.9,0);FIRE.add(FLIGHT);
(function(){for(var i=0;i<8;i++){var a=i/8*2*PI,s=box(0.22,0.18,0.22,0x9aa3ad);s.position.set(Math.sin(a)*0.55,0.09,Math.cos(a)*0.55);FIRE.add(s);}
 [0,PI/2].forEach(function(r){var l=box(0.9,0.14,0.16,0x8b5a2b);l.position.y=0.16;l.rotation.y=r+0.4;FIRE.add(l);});
 [[0,0,0.55,0xff5d2e],[0.12,0.06,0.4,0xffa53d],[-0.12,-0.05,0.38,0xffd23f]].forEach(function(f){var m=new THREE.Mesh(new THREE.ConeGeometry(0.17,f[2],4),new THREE.MeshBasicMaterial({color:col(f[3])}));m.position.set(f[0],0.25+f[2]/2,f[1]);FIRE.add(m);FL3.push([m,f[2]]);});})();
// ----- lanterna -----
var LANT=new THREE.Group();scene.add(LANT);(function(){var b=box(0.16,0.26,0.16,0x2f7de0);LANT.add(b);var t=new THREE.Mesh(new THREE.CylinderGeometry(0.1,0.1,0.08,10),new THREE.MeshBasicMaterial({color:col(0xfff2a8)}));t.position.y=0.17;LANT.add(t);})();
var LLIGHT=new THREE.PointLight(0xfff0b0,0,4,1.5);LANT.add(LLIGHT);LLIGHT.position.y=0.3;
// ----- lua e estrelas -----
var MOON=new THREE.Mesh(new THREE.SphereGeometry(2.2,20,14),new THREE.MeshBasicMaterial({color:col(0xfff6cf),transparent:true,opacity:0,fog:false}));MOON.position.set(-6,9,-38);scene.add(MOON);
var STARS=[];for(var i=0;i<60;i++){var s=new THREE.Mesh(new THREE.BoxGeometry(0.35,0.35,0.35),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,fog:false}));
 s.position.set(-40+rnd(i+1)*80,10+rnd(i+7)*30,-45-rnd(i+3)*10);scene.add(s);STARS.push(s);}
var SHOOT=new THREE.Mesh(new THREE.BoxGeometry(2.2,0.12,0.12),new THREE.MeshBasicMaterial({color:0xfff6cf,transparent:true,opacity:0,fog:false}));scene.add(SHOOT);
var T={ARR:3.0,BUILD:5.0,SIT:12.0,FIRE:12.4,STORY:14.4,SNEAK:17.0,SHAD:18.8,POP:20.4,STAR:24.5,WISH:27.0,HOWL:28.6,NIGHT:32.6,SLEEP:35.3,DAWN:37.4,OUT:39.4,DANCE:42.8,WAVE:55.5,END:60,YAY:39.4};
var END=T.END;
// céu: [t, cor, sol, hemisfério]
var SKY=[[0,0xbfe6ff,1.0,0.95],[9.2,0xbfe6ff,1.0,0.95],[11.2,0xff9f6b,0.6,0.65],[13.6,0x1d2550,0.12,0.32],[T.DAWN,0x1d2550,0.12,0.32],[38.4,0xffb38a,0.6,0.65],[39.6,0xbfe6ff,1.0,0.95]];
var _c1=new THREE.Color(),_c2=new THREE.Color();
function sky(t){var a=SKY[0],b=SKY[SKY.length-1];for(var i=1;i<SKY.length;i++){if(t<=SKY[i][0]){a=SKY[i-1];b=SKY[i];break;}}
 var w=ez(lin(t,a[0],b[0]));if(t>SKY[SKY.length-1][0]){a=b;w=1;}
 _c1.copy(col(a[1]));_c2.copy(col(b[1]));_c1.lerp(_c2,w);scene.background.copy(_c1);scene.fog.color.copy(_c1);sun.intensity=lerp(a[2],b[2],w);HEMI.intensity=lerp(a[3],b[3],w);
 var night=S(t,11.5,13.6)*(1-S(t,T.DAWN,38.6));MOON.material.opacity=night;STARS.forEach(function(s,i){s.material.opacity=night*(0.6+0.4*Math.sin(t*3+i));});return night;}
// ----- posições -----
var SEAT={leo:[-1.5,2.25],bia:[-1.5,0.65],teo:[1.5,0.65],duda:[1.5,2.25]},DSEAT=[2.65,1.6];
var BLD={leo:[-1.95,-0.7],bia:[-1.95,-2.5],teo:[1.95,-2.5],duda:[1.95,-0.7]};
var FX={leo:-1.95,bia:-0.65,teo:0.65,duda:1.95},FIN={},DF=[0,4.2];['leo','bia','teo','duda'].forEach(function(n){FIN[n]=[FX[n],3.1];});
var STY={leo:0,bia:3,teo:2,duda:1};
var STARTP={leo:[-4.2,2.5],bia:[-4.0,-3.8],teo:[4.0,-3.8],duda:[4.2,2.5]};
var INTO={bia:33.6,teo:34.0,leo:34.4,duda:34.8},OUTT={leo:39.8,teo:40.1,bia:40.4,duda:40.7};
var INSIDE=[0,-1.5],DOOR=[0,0.05];
function sitAt(n,t){var p=SEAT[n],yaw=yawTo(p,FC),s={p:p,yaw:yaw,pose:'sitg',face:'happy',A:{aLx:-0.5,aRx:-0.5,eL:-0.6,eR:-0.6}};
 // olhando a história do Teo
 if(t>T.STORY&&t<16.6&&n!=='teo'){s.yaw=lerpAng(yaw,yawTo(p,SEAT.teo),0.6);s.face='wow';}
 if(t>T.SHAD&&t<T.POP+0.4&&n!=='teo'||(n==='teo'&&t>T.SHAD&&t<T.POP+0.4)){s.yaw=lerpAng(yaw,yawTo(p,[0,-0.4]),0.85);s.face='wow';s.pitch=-0.18;s.A={aLx:-1.9,aRx:-1.9,aLz:-0.3,aRz:0.3,eL:-1.2,eR:-1.2};}
 if(t>=T.POP+0.4&&t<T.POP+1.1){s.yaw=lerpAng(yaw,yawTo(p,[2.0,-0.3]),0.8);s.face='wow';}
 if(t>21.4&&t<23.6){s.face='tongue';s.roll=0.06*Math.sin(t*13);s.A={aLx:-1.0,aRx:-1.0,eL:-1.1,eR:-1.1};}
 if(t>T.STAR&&t<26.6){s.A.hx=-0.55;s.face='wow';if(n==='leo'){s.A.aRx=-2.8;s.A.aRz=0.2;}}
 if(t>T.WISH+0.2&&t<28.8){s.face='hide';s.A={aLx:-1.3,aRx:-1.3,aLz:0.32,aRz:-0.32,eL:-0.9,eR:-0.9};}
 if(t>T.HOWL&&t<30.2){s.yaw=lerpAng(yaw,yawTo(p,DSEAT),0.8);s.face='wow';}
 if(t>30.4&&t<32.4){s.face='tongue';s.roll=0.06*Math.sin(t*13);s.A={aLx:-1.0,aRx:-1.0,eL:-1.1,eR:-1.1};}
 if(t>T.NIGHT&&t<33.0){s.A={aLx:-2.9,aRx:-2.9,aLz:-0.2,aRz:0.2};s.face='hide';}
 return s;}
function teoSit(t){var s=sitAt('teo',t);
 if(t>T.STORY-0.3&&t<16.9){var k=S(t,T.STORY-0.3,T.STORY+0.2)*(1-S(t,16.5,16.9));s.A={aLx:-0.5,aRx:lerp(-0.5,-1.15,k),aRz:lerp(0,-0.35,k),eR:lerp(-0.6,-1.9,k),eL:-0.6};s.face=k>0.5?'wow':'happy';s.yaw=lerpAng(yawTo(SEAT.teo,FC),yawTo(SEAT.teo,[-1.5,1.45]),k);}
 return s;}
function kidTL(n){var s0=STARTP[n],b=BLD[n],p=SEAT[n],yB=yawTo(b,[0,b[1]]),yS=yawTo(p,FC);
 var viaS=(n==='leo'||n==='bia')?[-2.0,0.2]:[2.0,0.2];
 var L=[hold(0,0.2,s0,yawTo(s0,b),'stand'),mv(0.2,2.8,[s0,b],'run',{face:'happy'}),turnTo(2.8,3.2,b,yawTo(s0,b),yB,'stand',{face:'happy'}),
  hold(3.2,T.BUILD,b,yB,'cheer',{face:'happy'}),
  cust(T.BUILD,7.6,function(t){var w=Math.max(0,Math.sin(t*12+(n==='bia'||n==='duda'?1.5:0)));return {p:b,yaw:yB,pose:'none',pitch:0.15,face:'focus',A:{aRx:lerp(-2.4,-0.9,w),aLx:-0.9,aLz:0.25,aRz:-0.1,eR:-0.3}};}),
  hold(7.6,9.6,b,yB,'cheer',{face:'happy'})];
 var st=(n==='leo'||n==='duda')?9.6:10.0;
 L.push(hold(9.6,st,b,yB,'stand',{face:'happy'}));L.push(mv(st,st+1.6,(n==='leo'||n==='duda')?[b,p]:[b,viaS,p],'walk',{face:'happy'}));
 var ts=st+1.6;L.push(turnTo(ts,T.SIT,p,yawTo((n==='leo'||n==='duda')?b:viaS,p),yS,'stand',{face:'happy'}));
 L.push(cust(T.SIT,T.SIT+0.4,function(t,u){var k=ez(u);return {p:p,yaw:yS,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'happy',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-0.5*k,aRx:-0.5*k}};}));
 L.push(cust(T.SIT+0.4,33.0,function(t){return n==='teo'?teoSit(t):sitAt(n,t);}));
 L.push(cust(33.0,33.5,function(t,u){var k=1-ez(u);return {p:p,yaw:yS,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'hide',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-2.6,aRx:-2.6}};}));
 var ti=INTO[n],path=(n==='leo')?[p,[-0.75,0.55],DOOR,INSIDE]:(n==='duda')?[p,[0.75,0.55],DOOR,INSIDE]:[p,DOOR,INSIDE];
 L.push(hold(33.5,ti,p,yS,'stand',{face:'hide'}));L.push(mv(ti,ti+1.2,path,'walk',{face:'hide'}));L.push(hold(ti+1.2,OUTT[n],INSIDE,PI,'stand',{face:'hide'}));
 var to=OUTT[n],side=(n==='leo'||n==='bia')?-1:1,op=[INSIDE,DOOR,[1.1*side,0.6],FIN[n]];
 L.push(mv(to,to+1.8,op,'walk',{face:'happy'}));L.push(turnTo(to+1.8,to+2.1,FIN[n],yawTo([1.1*side,0.6],FIN[n]),0,'stand',{face:'happy'}));L.push(hold(to+2.1,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 L.push(cust(T.DANCE,T.WAVE,function(t){var bb=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(bb/4)%2)?'tongue':'happy'};}));
 L.push(cust(T.WAVE,END+2,function(t){var bb=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:bb,face:(Math.floor(bb/4)%2)?'tongue':'happy'};}));
 return L;}
['leo','bia','teo','duda'].forEach(function(n){TL[n]=kidTL(n);});
// ----- Pipoca -----
var LP0=[2.0,1.1];   // lanterna no chão (depois que o Teo larga)
var DG0=[0.4,5.2],CIR=[];for(var i=0;i<=16;i++){var a=i/16*2*PI;CIR.push([Math.sin(a)*1.0,0.9+Math.cos(a)*0.6]);}
var GRAB=[2.5,1.45],BEH=[[3.0,0.2],[2.7,-3.4],[0.5,-3.55]],POPP=[2.05,-0.25],LDROP=[2.3,0.05];
DG=[hold(0,0.3,DG0,PI,'stand'),mv(0.3,2.6,[DG0,[1.0,0.9]],'drun'),mv(2.6,7.6,CIR.concat(CIR.slice(1)),'drun'),mv(7.6,8.6,[[0,1.5],[1.4,1.2],DSEAT],'dwalk'),
 turnTo(8.6,9.0,DSEAT,PI/2,yawTo(DSEAT,FC),'sit'),hold(9.0,T.SNEAK,DSEAT,yawTo(DSEAT,FC),'sit',{tailF:24}),
 mv(T.SNEAK,17.5,[DSEAT,GRAB],'dwalk'),hold(17.5,17.8,GRAB,yawTo(DSEAT,GRAB),'sniff'),mv(17.8,18.7,[GRAB].concat(BEH),'drun'),
 hold(18.7,T.POP,BEH[2],PI/2,'stand',{tailF:30}),mv(T.POP,21.3,[BEH[2],[2.05,-3.3],POPP],'drun'),turnTo(21.3,21.5,POPP,0,0.3,'stand'),
 cust(21.5,23.6,function(t){return {p:POPP,yaw:0.3,pose:'party'};}),mv(23.6,24.3,[POPP,DSEAT],'dwalk'),turnTo(24.3,24.5,DSEAT,0,yawTo(DSEAT,FC),'sit'),
 hold(24.5,T.HOWL,DSEAT,yawTo(DSEAT,FC),'sit',{hx:-0.4}),cust(T.HOWL,30.2,function(t,u){return {p:DSEAT,yaw:yawTo(DSEAT,FC)+0.5,pose:'hind',lift:Math.sin(PI*u)*0.9,hx:-0.4,still:0};}),
 hold(30.2,35.2,DSEAT,yawTo(DSEAT,FC),'sit',{tailF:24}),mv(35.2,36.2,[DSEAT,[0.5,0.3],DOOR,INSIDE],'dwalk'),hold(36.2,T.OUT,INSIDE,PI,'stand'),
 mv(T.OUT,40.6,[INSIDE,DOOR,[1.1,0.6],[1.3,3.9],DF],'drun'),turnTo(40.6,40.8,DF,-PI/2,0,'stand'),hold(40.8,END+2,DF,0,'party')];
// lanterna: no chão perto do Teo -> mão do Teo -> chão -> boca do Pipoca -> chão
var _hp=new THREE.Vector3();
function lantern(t,night){var k=KIDS.teo;LLIGHT.intensity=night*1.4;LANT.rotation.set(0,0,0);
 if(t<T.STORY-0.2||(t>=16.9&&t<17.5)){LANT.position.set(LP0[0],0.13,LP0[1]);}
 else if(t<16.9){k.aR.e.children[1].getWorldPosition(_hp);LANT.position.copy(_hp);LANT.position.y+=0.05;}
 else if(t<23.6){dog.root.updateMatrixWorld(true);_hp.set(0,-0.15,0.5);dog.head.localToWorld(_hp);LANT.position.copy(_hp);LANT.rotation.y=dog.root.rotation.y;}
 else LANT.position.set(LDROP[0],0.13,LDROP[1]);}
var _cf=new THREE.Vector3(),_cu=new THREE.Vector3(),_cr=new THREE.Vector3();
EXTRA=function(t){var night=sky(t);
 TENT.scale.set(1,Math.max(0.02,back(lin(t,T.BUILD+0.3,7.3))),1);
 var on=S(t,T.FIRE,T.FIRE+0.3)*(1-S(t,T.DAWN,T.DAWN+0.4));FL3.forEach(function(f,i){var s=0.85+0.25*Math.sin(t*(11+i*3)+i);f[0].scale.set(1,Math.max(0.001,on*s),1);f[0].visible=on>0.01;});
 FLIGHT.intensity=on*(2.2+0.4*Math.sin(t*13));
 lantern(t,Math.max(night,0.25));
 SHAD.material.opacity=S(t,T.SHAD,T.SHAD+0.4)*(1-S(t,T.POP-0.3,T.POP));var g=0.6+0.4*S(t,T.SHAD,T.SHAD+1.2);SHAD.scale.set(g,g,1);SHAD.position.y=1.0*g;
 // estrela cadente na frente da câmera
 SHOOT.material.opacity=0;if(t>24.8&&t<26.4){var u=lin(t,24.8,26.4);camera.getWorldDirection(_cf);_cr.set(1,0,0).applyQuaternion(camera.quaternion);_cu.set(0,1,0).applyQuaternion(camera.quaternion);
  SHOOT.position.copy(camera.position).addScaledVector(_cf,30).addScaledVector(_cr,lerp(9,-9,u)).addScaledVector(_cu,lerp(13,10,u));SHOOT.quaternion.copy(camera.quaternion);SHOOT.rotateZ(-0.17);SHOOT.material.opacity=Math.sin(PI*u);}
 // dentro da barraca ninguém aparece
 Object.keys(KIDS).forEach(function(n){var p=KIDS[n].root.position;KIDS[n].root.visible=!(t>33&&t<42&&p.z<-0.45);});
 dog.root.visible=!(t>33&&t<42&&dog.root.position.z<-0.45);};
BURST=[[T.FIRE,FC,0.6],[40.9,[0,2.8],1.6],[T.DANCE,[0,3.1],2.2],[T.DANCE+3,[0,3.1],2.2]];
function tp(){return [0,2.2,-1.5];}
BW=[['Acampamento no quintal!',3.2,4.7,kp('duda',2.2,0),1],['Vamos montar a barraca!',4.8,6.3,kp('leo',2.2,0),1],['Ficou linda!',8.3,9.6,kp('bia',2.2,0),1],
 ['Fogueira de brinquedo!',12.6,14.0,kp('duda',1.8,0),1],['Uuuuh... uma história!',14.5,16.4,kp('teo',1.8,0),1],['Um lobo gigante?!',19.0,20.4,kp('bia',1.8,0),1],
 ['Era o Pipoca!',21.5,23.0,kp('duda',1.8,0),1],['Uma estrela cadente!',24.5,26.0,kp('leo',1.8,0),1],['Façam um pedido!',27.0,28.4,kp('bia',1.8,0),1],
 ['Auuuu!',28.7,30.1,dp(1.4,0),1],['Ele pediu biscoito!',30.4,31.9,kp('teo',1.8,0),1],['Boa noite, turma!',32.6,34.0,kp('duda',2.2,0),1],
 ['Zzz...',36.0,37.4,tp,1],['Bom dia, acampamento!',40.0,41.5,kp('leo',2.2,0),1],['Próxima vez, vamos acampar na lua!',50.5,54.5,kp('teo',2.9,0),1]];
var TX=[[-1.4,-2.8],[1.4,-2.8],[0,-0.4]];
function CA(a0,a1,e0,e1,t0,t1,z,names){return function(t){var u=ez(lin(t,t0,t1));return frameC(names||ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.12,TX,z||1.1);};}
function SKYC(c,dy){return {pos:c.pos,look:[c.look[0],c.look[1]+dy,c.look[2]],fov:c.fov};}
var FLW=function(){return frameLow(ALL,0,16,50,0.06);};
SH=[[0,T.BUILD,CA(25,15,34,28,0,T.BUILD)],[T.BUILD,9.4,CA(15,-5,28,24,T.BUILD,9.4)],[9.4,T.STORY,function(t){return SKYC(CA(-5,5,24,18,9.4,T.STORY)(t),0.9*S(t,11,13));}],
 [T.STORY,T.SNEAK,function(t){return SKYC(CA(-10,-18,18,18,T.STORY,T.SNEAK,1.25)(t),0.9);}],[T.SNEAK,T.STAR,function(t){return SKYC(CA(5,0,18,16,T.SNEAK,T.STAR)(t),0.9);}],
 [T.STAR,27.0,function(t){var c=CA(15,10,18,16,T.STAR,27.0)(t);return SKYC(c,1.6*S(t,T.STAR,25.0)*(1-S(t,26.4,27.0)));}],
 [27.0,T.NIGHT,function(t){return SKYC(CA(10,-10,18,18,27.0,T.NIGHT)(t),0.9);}],[T.NIGHT,T.OUT,function(t){return SKYC(CA(-10,0,18,16,T.NIGHT,T.OUT)(t),0.9*(1-S(t,37.5,39.4)));}],
 [T.OUT,T.DANCE,function(t){return mixCam(CA(0,0,18,18,0,1)(t),FLW(),ez(lin(t,41.0,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.6,'bark'],[3.2,'ta'],[T.BUILD,'build'],[8.3,'ta'],[T.FIRE,'plim'],[T.STORY,'spooky'],[T.SNEAK+0.6,'sneak'],[T.SHAD,'spooky2'],[T.POP,'bark'],[21.5,'laugh'],
 [24.8,'shoot'],[T.WISH,'wish'],[T.HOWL,'howl'],[30.4,'laugh'],[T.NIGHT,'yawn'],[36.0,'snore'],[T.DAWN,'rooster'],[40.9,'confetti'],[T.DANCE,'confetti']];
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
