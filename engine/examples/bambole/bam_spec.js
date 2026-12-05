// ===== Concurso de Bambolê =====
makeBubs([['Concurso de bambolê!',46],['Quem deixar cair, sai!',44],['Au!',90],['Ahh, caiu!',66],['Olha o turbo!',58],['Ops!',90],['O Pipoca tá girando!',42],['Atchim!',72],
 ['Só sobrou eu e o Pipoca!',38],['Ah, não!',74],['O campeão é o Pipoca!',40],['Que rebolado, Pipoca!',40],['Quanto tempo você gira o bambolê?',30]]);
radio.visible=false;
var T={ARR:3.0,PICK:3.2,S0:7.2,TW:10.4,TF:11.3,TURBO:15.6,FLY:17.3,LAND:18.1,UP:18.4,DSP:18.9,DF0:23.9,BW0:30.0,BF:31.0,WIN:32.6,YAY:33.0,ROW:35.5,DANCE:38.0,WAVE:55.5,END:60};
var END=T.END;
var HP={leo:[-0.85,-1.7],bia:[0.85,-1.7],teo:[-0.95,0.0],duda:[0.95,0.0]},PJ=[2.0,-0.85];
var TS=[-0.5,1.6],LS=[-1.95,-0.85],DS=[0.8,1.65];
var PH={leo:0.0,bia:1.7,teo:3.1,duda:4.4},OM=9.0,HR=0.58,HY=0.85;
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
function dogP(t){return dogState(t).p;}
// ----- bambolês -----
var HC={leo:0xffd23f,bia:0x8f5fff,teo:0x34d399,duda:0xff4f9a},HOOP={};
Object.keys(HC).forEach(function(n){var g=new THREE.Group();g.rotation.order='YXZ';var geo=new THREE.TorusGeometry(HR,0.045,8,44);geo.rotateX(PI/2);
 var m=new THREE.Mesh(geo,mat(HC[n]));m.castShadow=true;g.add(m);
 for(var i=0;i<6;i++){var a=i/6*2*PI,s=new THREE.Mesh(new THREE.TorusGeometry(0.05,0.022,6,10),mat(0xffffff));s.position.set(Math.cos(a)*HR,0,Math.sin(a)*HR);s.rotation.y=-a;g.add(s);}
 scene.add(g);HOOP[n]=g;});
// fase do giro (Léo acelera no turbo)
function phi(n,t){var f=PH[n]+OM*(t-T.S0);if(n==='leo'&&t>T.TURBO){var d=Math.min(t,T.FLY)-T.TURBO;f+=14*d*d/(2*1.7);}return f;}
var FALL={teo:[T.TW,T.TF],duda:[23.7,T.DF0],bia:[T.BW0,T.BF]};
function hoopKid(n,t){var p=HP[n],h=HOOP[n];
 if(t<T.PICK){h.position.set(p[0],0.07,p[1]);h.rotation.set(0,0,0);return;}
 if(t<T.S0){var u=S(t,T.PICK+0.2,T.PICK+0.8);h.position.set(p[0],lerp(0.07,HY,u),p[1]+0.16*u);h.rotation.set(0.04*Math.sin(t*3),0,0);return;}
 var f=phi(n,t),r=0.2,k=0.07,y=HY,F=FALL[n];
 if(F&&t>F[0]){var w=S(t,F[0],F[1]);k=0.07+0.22*w;f=PH[n]+OM*(F[0]-T.S0)+OM*(t-F[0])*(1-0.35*w);
  if(t>F[1]){var v=lin(t,F[1],F[1]+0.4);y=lerp(HY,0.07,v*v);r=lerp(0.2,0.05,v);k=lerp(0.29,0,S(t,F[1]+0.3,F[1]+0.8))*(1+0.0*v);
   if(t>F[1]+0.4){y=0.07+0.06*Math.abs(Math.sin((t-F[1])*14))*Math.exp(-(t-F[1]-0.4)*5);}
   if(t>F[1]+1.2){f=PH[n]+OM*(F[0]-T.S0)+OM*(F[1]-F[0])*0.8;}}}
 var pp=stateOf(n,t).p;h.position.set(pp[0]+r*Math.cos(f),y,pp[1]+r*Math.sin(f));if(F&&t>F[1]+0.5)h.position.set(p[0]+0.05,y,p[1]);
 h.rotation.set(k*Math.sin(f),0,-k*Math.cos(f));}
function dogWaist(){var s=dogState(window._t||0);return dog.root.localToWorld(s.pose==='hind'?V(0,0.3,-0.3):V(0,0.42,-0.05));}
// ----- crianças -----
var ST={leo:[-4.2,-3.6],bia:[4.2,-3.6],teo:[-4.2,2.6],duda:[4.2,2.6]};
var FIN={leo:[-1.95,1.4],teo:[-0.65,1.4],bia:[0.65,1.4],duda:[1.95,1.4]},DF=[0,2.65],STY={leo:0,bia:3,teo:2,duda:1};
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
function rowEnd(n,t0,pts){return [mv(t0,t0+1.6,pts,'walk',{face:'happy'}),turnTo(t0+1.6,t0+1.9,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}),hold(t0+1.9,T.DANCE,FIN[n],0,'cheer',{face:'happy'})].concat(tail(n));}
var ARMS={leo:{aLx:-0.3,aRx:-0.3,aLz:-1.25,aRz:1.25,eL:-0.4,eR:-0.4},bia:{aLx:-2.6,aRx:-2.6,aLz:0.2,aRz:-0.2,eL:-1.9,eR:-1.9},
 teo:{aLx:-0.9,aRx:-0.9,aLz:-0.5,aRz:0.5,eL:-1.0,eR:-1.0},duda:{aLx:-2.9,aRx:-2.9,aLz:-0.35,aRz:0.35,eL:-0.1,eR:-0.1}};
var WOWA={aLx:-0.9,aRx:-0.9,aLz:-0.9,aRz:0.9,eL:-1.6,eR:-1.6};
// para onde olham quem já saiu
function star(t){if(t<T.FLY)return [0,-0.8];return dogP(t);}
function spinner(n,tEnd){var p=HP[n];return cust(T.ARR,tEnd,function(t){var s={p:p,yaw:0,pose:'stand',face:'happy'};
 if(t<T.PICK){return s;}
 if(t<T.PICK+1.0){var u=lin(t,T.PICK,T.PICK+1.0);s.pose='none';s.pitch=0.6*Math.sin(PI*u);s.A={aLx:-0.5,aRx:-0.5,aLz:0.35,aRz:-0.35,eL:-0.3,eR:-0.3};return s;}
 if(t<T.S0){s.pose='none';s.A={aLx:-0.7,aRx:-0.7,aLz:0.55,aRz:-0.55,eL:-0.9,eR:-0.9};
  if(n==='bia'&&t>4.0&&t<5.2)s.A={aLx:-0.7,aRx:-2.7,aLz:0.55,aRz:0.3+0.25*Math.sin(t*8),eL:-0.9,eR:-0.3};
  if(n==='teo'&&t>5.4&&t<6.6)s.A={aLx:-0.7,aRx:-1.5,aLz:0.55,aRz:0.1,eL:-0.9,eR:-0.2};
  if(t>6.6)s.face='focus';return s;}
 var f=phi(n,t),F=FALL[n];s.pose='none';s.A=ARMS[n];s.roll=0.07*Math.sin(f);s.pitch=0.05*Math.cos(f);s.p=[p[0]-0.05*Math.cos(f),p[1]-0.05*Math.sin(f)];s.face=(Math.floor(t)%3===0)?'tongue':'happy';
 if(n==='leo'&&t>T.TURBO-0.6){s.face='focus';s.roll=0.12*Math.sin(f);}
 if(F&&t>F[0]){s.face='wow';s.roll=0.12*Math.sin(t*9);s.A={aLx:-0.4-0.6*Math.abs(Math.sin(t*7)),aRx:-0.4-0.6*Math.abs(Math.cos(t*7)),aLz:-1.0,aRz:1.0,eL:-0.6,eR:-0.6};}
 if(n==='duda'&&t>23.6&&t<24.4){var u2=lin(t,23.6,24.4);s.pitch=u2<0.4?-0.25*S(u2,0,0.4):lerp(0.45,0,S(u2,0.45,1));s.face=u2<0.4?'focus':'wow';s.A={aLx:-1.6,aRx:-1.6,aLz:0.4,aRz:-0.4,eL:-1.6,eR:-1.6};s.roll=0;}
 return s;});}
function out(n,p,t0,t1,extra){return cust(t0,t1,function(t){var s={p:p,yaw:yawTo(p,star(t)),pose:'clap',face:'happy'};
 if(t>T.FLY&&t<T.LAND+0.5){s.pose='none';s.face='wow';s.A=WOWA;}
 if(t>T.DSP&&t<T.DSP+1.6){s.pose='laugh';s.face='tongue';}
 if(t>27.8&&t<T.BF){s.pose='none';s.face='focus';s.A={aLx:-1.4,aRx:-1.4,aLz:0.5,aRz:-0.5,eL:-1.7,eR:-1.7};}
 if(t>=T.YAY){s.pose='cheer';}if(extra)extra(s,t);return s;});}
// Teo
TL.teo=[hold(0,0.2,ST.teo,0,'stand'),mv(0.2,2.7,[ST.teo,HP.teo],'run',{face:'happy'}),turnTo(2.7,T.ARR,HP.teo,yawTo(ST.teo,HP.teo),0,'stand',{face:'happy'}),
 spinner('teo',T.TF+0.3),cust(T.TF+0.3,13.0,function(t){return {p:HP.teo,yaw:0,pose:'laugh',face:'tongue'};}),
 mv(13.0,14.3,[HP.teo,[-0.75,0.8],TS],'walk',{face:'happy'}),
 out('teo',TS,14.3,T.ROW,function(s,t){if(t>=T.WIN&&t<34.0){s.pose='none';s.A={aLx:-0.2,aRx:-2.8,aRz:0.25,eR:-0.1};}})].concat(rowEnd('teo',T.ROW,[TS,FIN.teo]));
// Léo
TL.leo=[hold(0,0.2,ST.leo,0,'stand'),mv(0.2,2.7,[ST.leo,HP.leo],'run',{face:'happy'}),turnTo(2.7,T.ARR,HP.leo,yawTo(ST.leo,HP.leo),0,'stand',{face:'happy'}),
 spinner('leo',T.FLY),
 cust(T.FLY,19.4,function(t){var s={p:HP.leo,yaw:lerpAng(0,yawTo(HP.leo,PJ),S(t,T.FLY,T.FLY+0.4)),pose:'none',face:'wow',A:{aLx:-2.0,aRx:-2.0,aLz:-0.4,aRz:0.4,eL:-1.2,eR:-1.2}};
  if(t>T.DSP){s.pose='laugh';s.face='tongue';}return s;}),
 mv(19.4,20.6,[HP.leo,[-1.6,-1.4],LS],'walk',{face:'happy'}),
 out('leo',LS,20.6,T.ROW,function(s,t){if(t>=34.4&&t<35.6){s.pose='laugh';s.face='tongue';}})].concat(rowEnd('leo',T.ROW,[LS,[-2.0,0.3],FIN.leo]));
// Duda
TL.duda=[hold(0,0.2,ST.duda,0,'stand'),mv(0.2,2.7,[ST.duda,HP.duda],'run',{face:'happy'}),turnTo(2.7,T.ARR,HP.duda,yawTo(ST.duda,HP.duda),0,'stand',{face:'happy'}),
 spinner('duda',T.DF0+0.5),cust(T.DF0+0.5,25.4,function(t){return {p:HP.duda,yaw:0,pose:'laugh',face:'tongue'};}),
 mv(25.4,26.6,[HP.duda,[0.9,0.8],DS],'walk',{face:'happy'}),
 out('duda',DS,26.6,T.ROW)].concat(rowEnd('duda',T.ROW,[DS,[1.4,1.6],FIN.duda]));
// Bia
TL.bia=[hold(0,0.2,ST.bia,0,'stand'),mv(0.2,2.7,[ST.bia,HP.bia],'run',{face:'happy'}),turnTo(2.7,T.ARR,HP.bia,yawTo(ST.bia,HP.bia),0,'stand',{face:'happy'}),
 spinner('bia',T.BF+0.5),
 cust(T.BF+0.5,T.ROW,function(t){var s={p:HP.bia,yaw:lerpAng(0,yawTo(HP.bia,PJ),0.5),pose:'none',face:'wow',A:{aLx:-2.6,aRx:-2.6,aLz:0.2,aRz:-0.2,eL:-1.9,eR:-1.9},roll:0.1*Math.sin(t*6)};
  if(t>=T.WIN){s.pose=t<34.2?'cheer':'clap';s.face='happy';s.roll=0;}return s;})].concat(rowEnd('bia',T.ROW,[HP.bia,[0.2,-0.4],FIN.bia]));
// ----- Pipoca -----
DG=[hold(0,0.3,[5,0.5],-2.0,'stand'),mv(0.3,2.8,[[5,0.5],PJ],'drun'),turnTo(2.8,3.1,PJ,-1.8,-PI/2-0.25,'sit'),
 cust(3.1,T.UP,function(t){var s={p:PJ,yaw:-PI/2-0.25,pose:'sit',tailF:24};
  if(t>6.8&&t<7.5)s.pose='bark';if(t>T.TF&&t<12.4){s.hz=0.3*Math.sin(t*6);}
  if(t>T.LAND-0.4&&t<T.LAND+0.3){s.y=0.25*Math.sin(PI*lin(t,T.LAND-0.4,T.LAND+0.3));s.hx=-0.3;}return s;}),
 cust(T.UP,T.ROW,function(t){var s={p:PJ,yaw:-PI/2-0.25,pose:'hind',lift:S(t,T.UP,T.UP+0.4),wig:t>T.DSP?1:0,tailF:40,tailA:1.1};
  if(t>T.YAY&&t<T.YAY+0.6){s.y=0.3*Math.sin(PI*lin(t,T.YAY,T.YAY+0.6));}return s;}),
 mv(T.ROW,37.2,[PJ,[2.6,0.4],[2.5,2.6],DF],'drun',{tailF:40}),turnTo(37.2,37.5,DF,-PI/2,0,'stand'),
 cust(37.5,END+2,function(t){return {p:DF,yaw:0,pose:'hind',lift:S(t,37.5,37.9),wig:t>T.DANCE?1:0.3,tailF:34,tailA:1.1};})];
// fase do bambolê do Pipoca
function dphi(t){return 2.0+11*(t-T.DSP);}
// ----- objetos por quadro -----
var SNAPS={};
function snapAt(key,tt,fn){if(SNAPS[key])return SNAPS[key];var t0=window._t;
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,tt),tt);});applyDog(tt);scene.updateMatrixWorld(true);SNAPS[key]=fn().clone();
 Object.keys(KIDS).forEach(function(n){applyKid(KIDS[n],stateOf(n,t0),t0);});applyDog(t0);scene.updateMatrixWorld(true);return SNAPS[key];}
function arc3(a,b,u,h){var p=a.clone().lerp(b,u);p.y+=h*4*u*(1-u);return p;}
EXTRA=function(t){
 hoopKid('teo',t);hoopKid('duda',t);hoopKid('bia',t);
 var L=HOOP.leo;
 if(t<T.FLY)hoopKid('leo',t);
 else if(t<T.LAND){var f=phi('leo',T.FLY),p=HP.leo,a=V(p[0]+0.2*Math.cos(f),HY,p[1]+0.2*Math.sin(f)),b=snapAt('land',T.LAND,function(){return dogWaist();});var u=lin(t,T.FLY,T.LAND);
  L.position.copy(arc3(a,b,u,1.9));L.rotation.set(0.5*Math.sin(u*PI*2),u*6,0.3*Math.sin(u*PI));}
 else{var w=dogWaist(),r=0.2,f2=t<T.DSP?2.0:dphi(t),k=0.08;if(t<T.DSP){r=0.12;k=0.05*Math.exp(-(t-T.LAND)*3)*Math.sin(t*20);}
  var ds=dogState(t);if(ds.pose==='drun'){r=0.1;f2=t*3;}
  L.position.set(w.x+r*Math.cos(f2),w.y+(t<T.LAND+0.25?0.15*(1-lin(t,T.LAND,T.LAND+0.25)):0),w.z+r*Math.sin(f2));L.rotation.set(k*Math.sin(f2),0,-k*Math.cos(f2));}
};
BURST=[[T.YAY,[PJ[0]-0.3,PJ[1]],1.6],[T.DANCE,[0,2.0],2.2],[T.DANCE+3,[0,2.0],2.2]];
BW=[['Concurso de bambolê!',4.0,5.2,kp('bia',2.2,0),1.1],['Quem deixar cair, sai!',5.4,6.6,kp('teo',2.2,0),1.1],['Au!',6.8,7.5,dp(1.3,0),0.8],
 ['Ahh, caiu!',11.6,12.8,kp('teo',2.2,0),1],['Olha o turbo!',15.0,16.2,kp('leo',2.2,0),1],['Ops!',17.6,18.6,kp('leo',2.2,0),0.9],['O Pipoca tá girando!',19.6,21.0,kp('duda',2.2,0),1.1],
 ['Atchim!',23.6,24.5,kp('duda',2.2,0),1],['Só sobrou eu e o Pipoca!',26.5,28.0,kp('bia',2.2,0),1.2],['Ah, não!',31.6,32.6,kp('bia',2.2,0),1],
 ['O campeão é o Pipoca!',32.7,34.0,kp('teo',2.2,0),1.1],['Que rebolado, Pipoca!',34.4,35.6,kp('leo',2.2,0),1.1],['Quanto tempo você gira o bambolê?',49.5,53.5,kp('duda',2.9,-0.4),1.35]];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
var EXF=[[-2.1,-2.4],[2.3,-2.4],[-2.1,1.7],[2.3,1.7]];
function GC(t){var a=0,dp_=dogP(t),EX=EXF.concat([[dp_[0]+0.9,dp_[1]],[dp_[0]+0.9,dp_[1]-0.8]]);var w=0.6+0.2*S(t,27.0,28.5)*(1-S(t,T.BF+1.0,T.BF+2.0));
 return mixCam(frameC(ALL,a,44,46,0.03,EX),frameC(ALL,a,44,46,0.03,EX,1.45),w);}
var FLW=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.ROW,GC],[T.ROW,T.DANCE,function(t){return mixCam(GC(t),FLW(),ez(lin(t,T.ROW,T.ROW+2.0)));}],[T.DANCE,END+2,FLW]];
EV=[[2.8,'bark'],[T.PICK+0.2,'pop'],[4.0,'ta'],[6.8,'whistle'],[T.S0,'spin'],[T.TW,'wobble'],[T.TF+0.4,'thud'],[11.6,'laugh'],[T.TURBO,'turbo'],[T.FLY,'boing'],[T.LAND,'pop'],[T.DSP,'spin'],
 [23.6,'sneeze'],[T.DF0+0.4,'thud'],[T.BW0,'wobble'],[T.BF+0.4,'thud'],[T.WIN,'ta'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
