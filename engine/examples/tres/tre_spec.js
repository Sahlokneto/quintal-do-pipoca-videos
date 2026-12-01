// ----- pista: largada e chegada de giz, cones -----
var ZS=-2.15,ZF=2.4;
(function(){var a=box(5.2,0.03,0.16,0xffffff);a.position.set(0,0.11,ZS);a.castShadow=false;scene.add(a);
 for(var i=0;i<13;i++){var q=box(0.4,0.03,0.2,i%2?0x2b2b3a:0xffffff);q.position.set(-2.4+i*0.4,0.11,ZF);q.castShadow=false;scene.add(q);}
 [-2.75,2.75].forEach(function(x){[ZS,ZF].forEach(function(z){var c=new THREE.Mesh(new THREE.ConeGeometry(0.18,0.45,12),mat(0xff8c1a));c.position.set(x,0.3,z);c.castShadow=true;scene.add(c);
  var b=box(0.42,0.06,0.42,0xff8c1a);b.position.set(x,0.1,z);scene.add(b);});});})();
// fitas vermelhas (amarram os tornozelos)
var RIB=[];for(var i=0;i<2;i++){var g=new THREE.Group();var r=box(0.62,0.1,0.34,0xe0484f);g.add(r);var k=box(0.14,0.14,0.14,0xff6b8a);k.position.set(0,0.06,0.18);g.add(k);g.visible=false;scene.add(g);RIB.push(g);}
var T={GO:8.2,FALL:11.6,UP:14.4,HOP:16.0,AFIN:20.6,PIPS:18.0,BSTOP:18.2,BGO:20.8,BFIN:22.6,DHOP:27.6,DFIN:31.6,YAY:32.4,UNT:34.4,ROW:35.6,DANCE:38.0,WAVE:55.5,END:60};
var END=T.END;
// ----- poses -----
function P_bend(t){return {pose:'none',pitch:0.5,A:{aLx:-1.0,aRx:-1.0,aLz:0.2,aRz:-0.2,eL:-0.4,eR:-0.4,hx:0.1},face:'focus'};}
function P_point(t){return {pose:'none',A:{aRx:-1.7,aRz:0.1,eR:-0.1,aLx:-0.1},face:'happy'};}
function legsW(t,ph,amp){var q=t*10+ph;return {lL:Math.sin(q)*amp,lR:-Math.sin(q)*amp,y:Math.abs(Math.sin(q))*0.05};}
// dupla andando: o lado de dentro de cada um anda junto (fase oposta)
function walkP(t,p,ph,face,extra){var w=legsW(t,ph,0.5);var s={p:p,yaw:0,pose:'none',y:w.y,pitch:0.06,face:face||'focus',
 A:{lL:w.lL,lR:w.lR,aLx:-Math.sin(t*10+ph)*0.4,aRx:Math.sin(t*10+ph)*0.4,eL:-0.5,eR:-0.5}};if(extra)for(var k in extra)s[k]=extra[k];return s;}
// ----- linhas do tempo da corrida -----
var XL2=-2.3,XT2=-1.5,XB2=1.5,XD2=2.3,XL=-1.5,XT=-0.7,XB=0.7,XD=1.5,Z0=-2.4,ZA1=-0.85,ZE=2.9,ZB1=1.2;
function zA(t){if(t<T.FALL)return lerp(Z0,ZA1,lin(t,T.GO,T.FALL));if(t<T.HOP)return ZA1;return lerp(ZA1,ZE,lin(t,T.HOP,T.AFIN));}
function zB(t){if(t<T.BSTOP)return lerp(Z0,ZB1,lin(t,T.GO,T.BSTOP));if(t<T.BGO)return ZB1;return lerp(ZB1,ZE,lin(t,T.BGO,T.BFIN));}
function raceA(x,ph,isTeo){return function(t){var p=[x,zA(t)];
 if(t<11.0)return walkP(t,p,ph,'focus');
 if(t<T.FALL){var dr=isTeo?(t-11.0)*6:0;return walkP(t,p,ph+dr,'wow',{roll:0.16*Math.sin((t-11)*22)});}
 if(t<12.1){var u=S(t,T.FALL,12.1);return {p:p,yaw:0,pose:'none',pitch:1.4*u,y:0.12*u,face:'wow',A:{aLx:-2.6*u,aRx:-2.6*u,aLz:0.3,aRz:-0.3,eL:-0.2,eR:-0.2}};}
 if(t<T.UP)return {p:p,yaw:0,pose:'none',pitch:1.4,y:0.12,roll:0.03*Math.sin(t*14),face:t<12.5?'wow':'tongue',A:{aLx:-2.6,aRx:-2.6,aLz:0.5,aRz:-0.5,eL:-0.6,eR:-0.6,hx:-0.5}};
 if(t<15.0){var u=1-S(t,T.UP,15.0);return {p:p,yaw:0,pose:'none',pitch:1.4*u,y:0.12*u,face:'happy',A:{aLx:-2.6*u,aRx:-2.6*u}};}
 if(t<T.HOP)return isTeo?{p:p,yaw:0,pose:'cheer',face:'happy'}:{p:p,yaw:0,pose:'stand',face:'happy'};
 if(t<T.AFIN){var q=(t-T.HOP)*PI*2.6,h=Math.abs(Math.sin(q));return {p:p,yaw:0,pose:'none',y:h*0.28,pitch:0.08,face:'happy',A:{lL:-0.35*h,lR:-0.35*h,aLx:-0.6-0.6*h,aRx:-0.6-0.6*h,aLz:0.2,aRz:-0.2,eL:-0.6,eR:-0.6}};}
 return {p:p,yaw:0,pose:'cheer',face:'happy'};};}
function raceB(x,ph){return function(t){var p=[x,zB(t)];
 if(t<T.BSTOP)return walkP(t,p,ph,'focus');
 if(t<T.BGO){var d=dogState(t).p;return {p:p,yaw:clamp(yawTo(p,d),-1.2,1.2),pose:'none',roll:0.05*Math.sin(t*9),face:'wow',A:{aLx:-1.3,aRx:-1.3,aLz:0.6,aRz:-0.6,eL:-1.4,eR:-1.4}};}
 if(t<T.BFIN)return walkP(t,p,ph,'tongue');
 return {p:p,yaw:0,pose:'laugh',face:'tongue'};};}
// olhar o Pipoca (gira o corpo para ele)
function watchDog(p,pose,face){return function(t){var d=dogState(t).p;return {p:p,yaw:yawTo(p,d),pose:pose,face:face};};}
var STY={leo:0,bia:3,teo:2,duda:1};
var FIN={leo:[-1.95,3.3],teo:[-0.65,3.3],bia:[0.65,3.3],duda:[1.95,3.3]};
function ending(n,p,y0,path){var c=[];var pts=[p].concat(path||[]).concat([FIN[n]]);c.push(mv(T.ROW,37.4,pts,'walk',{face:'happy'}));
 c.push(turnTo(37.4,37.7,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));c.push(hold(37.7,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function setup(n,from,x,talk){var p=[x,Z0];var c=[hold(0,0.2,from,yawTo(from,p),'stand',{face:'happy'}),mv(0.2,2.6,[from,p],'walk',{face:'happy'}),turnTo(2.6,2.9,p,yawTo(from,p),0,'stand',{face:'happy'})];
 talk.forEach(function(e){c.push(e);});return c;}
// Léo
TL.leo=setup('leo',[-4.3,-1.6],XL,[hold(2.9,5.0,[XL,Z0],0,'stand',{face:'happy'}),cust(5.0,6.2,function(t){var s=P_bend(t);s.p=[XL,Z0];s.yaw=0;return s;}),
 hold(6.2,T.GO,[XL,Z0],0,'cheer',{face:'happy'})]).concat([cust(T.GO,22.4,raceA(XL,0,false)),hold(22.4,24.2,[XL,ZE],0,'laugh',{face:'tongue'}),mv(24.2,25.0,[[XL,ZE],[XL2,ZE]],'walk',{face:'happy'}),
 cust(25.0,31.6,watchDog([XL2,ZE],'stand','happy')),cust(31.6,T.UNT,watchDog([XL2,ZE],'cheer','happy')),cust(T.UNT,T.ROW,function(t){var s=P_bend(t);s.p=[XL2,ZE];s.yaw=0;s.face='happy';return s;})]).concat(ending('leo',[XL2,ZE],0,[]));
// Teo
TL.teo=setup('teo',[-3.6,-3.0],XT,[hold(2.9,4.4,[XT,Z0],0,'stand',{face:'happy'}),cust(4.4,5.0,function(t){var s=P_point(t);s.p=[XT,Z0];s.yaw=0;return s;}),
 cust(5.0,6.2,function(t){var s=P_bend(t);s.p=[XT,Z0];s.yaw=0;return s;}),hold(6.2,T.GO,[XT,Z0],0,'stand',{face:'focus'})]).concat([cust(T.GO,22.4,raceA(XT,PI,true)),
 hold(22.4,24.2,[XT,ZE],0,'laugh',{face:'tongue'}),mv(24.2,25.0,[[XT,ZE],[XT2,ZE]],'walk',{face:'happy'}),cust(25.1,26.2,function(t){var s=P_point(t);s.p=[XT2,ZE];s.yaw=0.5;s.face='wow';return s;}),
 cust(26.2,31.6,watchDog([XT2,ZE],'stand','happy')),cust(31.6,T.UNT,watchDog([XT2,ZE],'clap','happy')),cust(T.UNT,T.ROW,function(t){var s=P_bend(t);s.p=[XT2,ZE];s.yaw=0;s.face='happy';return s;})]).concat(ending('teo',[XT2,ZE],0,[]));
// Bia
TL.bia=setup('bia',[3.6,-3.0],XB,[hold(2.9,3.0,[XB,Z0],0,'stand',{face:'happy'}),hold(3.0,4.2,[XB,Z0],0,'cheer',{face:'happy'}),hold(4.2,5.0,[XB,Z0],0,'stand',{face:'happy'}),
 cust(5.0,6.2,function(t){var s=P_bend(t);s.p=[XB,Z0];s.yaw=0;return s;}),hold(6.2,T.GO,[XB,Z0],0,'stand',{face:'focus'})]).concat([cust(T.GO,T.BFIN+1.0,raceB(XB,PI)),
 hold(T.BFIN+1.0,24.2,[XB,ZE],0,'laugh',{face:'tongue'}),mv(24.2,25.0,[[XB,ZE],[XB2,ZE]],'walk',{face:'happy'}),hold(25.0,26.3,[XB2,ZE],-0.4,'laugh',{face:'tongue'}),cust(26.3,27.5,function(t){var s=P_point(t);s.p=[XB2,ZE];s.yaw=-0.5;return s;}),
 cust(27.5,31.6,watchDog([XB2,ZE],'stand','happy')),cust(31.6,T.UNT,watchDog([XB2,ZE],'cheer','happy')),cust(T.UNT,T.ROW,function(t){var s=P_bend(t);s.p=[XB2,ZE];s.yaw=0;s.face='happy';return s;})]).concat(ending('bia',[XB2,ZE],0,[]));
// Duda
TL.duda=setup('duda',[4.3,-1.6],XD,[hold(2.9,5.0,[XD,Z0],0,'stand',{face:'happy'}),cust(5.0,6.2,function(t){var s=P_bend(t);s.p=[XD,Z0];s.yaw=0;return s;}),
 hold(6.2,T.GO,[XD,Z0],0,'stand',{face:'focus'})]).concat([cust(T.GO,T.BFIN+0.2,raceB(XD,0)),cust(T.BFIN+0.2,24.2,function(t){var s=P_point(t);s.p=[XD,ZE];s.yaw=-0.5;s.face='tongue';return s;}),
 mv(24.2,25.0,[[XD,ZE],[XD2,ZE]],'walk',{face:'happy'}),cust(25.0,31.6,watchDog([XD2,ZE],'stand','happy')),cust(31.6,T.UNT,watchDog([XD2,ZE],'cheer','happy')),
 cust(T.UNT,T.ROW,function(t){var s=P_bend(t);s.p=[XD2,ZE];s.yaw=0;s.face='happy';return s;})]).concat(ending('duda',[XD2,ZE],0,[]));
// ----- Pipoca -----
var DJ=[0,3.4],DST=[0,-2.6],DF=[0,4.2],CC0=[1.1,ZB1],CR=1.05;
function circ(a){return [CC0[0]+CR*Math.sin(a),CC0[1]+CR*Math.cos(a)];}
var LOOP=[];for(var a=0;a<=4*PI+0.01;a+=PI/10)LOOP.push(circ(a));
function hop3(t,p,yaw){var q=t*16;return {p:p,yaw:yaw,pose:'none',y:Math.abs(Math.sin(q*0.5))*0.16,pitch:-0.08,legs:[-1.3,Math.sin(q)*0.5,-Math.sin(q)*0.5,Math.sin(q)*0.5],tailF:40,tailA:1.2};}
DG=[hold(0,0.3,[4.6,3.6],-PI/2,'stand'),mv(0.3,2.4,[[4.6,3.6],DJ],'drun'),turnTo(2.4,2.7,DJ,-PI/2,PI,'sit'),hold(2.7,7.6,DJ,PI,'sit',{tailF:24}),
 hold(7.6,8.2,DJ,PI,'bark'),hold(8.2,T.PIPS,DJ,PI,'sit',{tailF:30}),mv(T.PIPS,18.4,[DJ,[0.6,2.8],circ(0)],'drun'),mv(18.4,20.4,LOOP,'drun',{tailF:40}),
 mv(20.4,21.0,[circ(4*PI),[0.4,2.9],DJ],'drun'),turnTo(21.0,21.3,DJ,yawTo([0.4,2.9],DJ),PI,'sit'),hold(21.3,23.8,DJ,PI,'sit',{tailF:30}),
 mv(23.8,26.2,[DJ,[0,2.4],DST],'dwalk'),turnTo(26.2,26.6,DST,PI,0,'stand'),hold(26.6,27.0,DST,0,'sit',{tailF:30}),
 cust(27.0,T.DHOP,function(t,u){return {p:DST,yaw:0,pose:'paw',pw:S(t,27.0,27.4)};}),
 cust(T.DHOP,T.DFIN,function(t,u){var p=[0,lerp(DST[1],2.55,u)];return hop3(t,p,0);}),
 cust(T.DFIN,33.4,function(t,u){return {p:[0,2.55],yaw:0,pose:'hind',wig:1,lift:1,tailF:36};}),
 mv(33.4,35.0,[[0,2.55],[0,3.4],DF],'dwalk'),turnTo(35.0,35.3,DF,0,0,'stand'),hold(35.3,T.DANCE,DF,0,'sit',{tailF:30}),hold(T.DANCE,END+2,DF,0,'party')];
// ----- fitas -----
EXTRA=function(t){[['leo','teo'],['bia','duda']].forEach(function(pr,i){var g=RIB[i];if(t<5.8||t>=T.UNT+0.6){g.visible=false;return;}
 var a=KIDS[pr[0]].root.position,b=KIDS[pr[1]].root.position;g.visible=true;g.scale.setScalar(Math.max(0.001,back(lin(t,5.8,6.1))*(1-S(t,T.UNT+0.3,T.UNT+0.6))));
 g.position.set((a.x+b.x)/2,(a.y+b.y)/2+0.12,(a.z+b.z)/2+0.04);g.rotation.set(0,0,0);});};
BURST=[[T.AFIN,[-1.1,3.0],1.4],[T.YAY,[0,2.8],1.6],[T.DANCE,[0,3.6],2.2],[T.DANCE+3,[0,3.6],2.2]];
BW=[['Au!',7.6,8.3,dp(1.3,0),0.8],['Corrida de três pernas!',3.0,4.2,kp('bia',2.2,0),1],['Amarra o pé!',4.4,5.4,kp('teo',2.2,0),1],['Um, dois... um, dois!',6.4,7.6,kp('leo',2.2,0.3),1],
 ['Era o outro pé!',12.6,13.9,kp('leo',1.2,0.4),1],['Vamos pulando!',15.0,16.0,kp('teo',2.2,0),1],['Pipoca, sai daí!',18.5,19.8,kp('bia',2.2,0),1],
 ['Chegamos!',20.8,21.9,kp('teo',2.2,0),1],['Foi culpa do Pipoca!',22.8,24.2,kp('duda',2.2,0),1],['E o Pipoca?',25.1,26.2,kp('teo',2.2,0),1],
 ['Ele tem quatro pernas!',26.3,27.5,kp('bia',2.2,0),1],['Pulou de três pernas!',31.8,33.0,kp('leo',2.2,0),1],['Pipoca campeão!',33.1,34.3,kp('duda',2.2,0),1],
 ['Amanhã eu faço dupla com o Pipoca!',50.0,54.0,kp('leo',2.9,0.3),1]];
var EXP=[[-2.75,ZS],[2.75,ZS],[-2.75,ZF],[2.75,ZF]];
function CA(a0,a1,e0,e1,t0,t1,z,ex){return function(t){var u=ez(lin(t,t0,t1));return frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,ex||EXP,z||1.0);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
function DOGC(t){var d=dogState(t).p;return {pos:[d[0],3.6,d[1]+6.2],look:[d[0],0.7,d[1]-0.3],fov:46};}
var KD=['leo','bia','teo','duda'],SL=[[-2.75,ZS],[2.75,ZS]];
function CK(a0,a1,e0,e1,t0,t1,z,nm,ex){return function(t){var u=ez(lin(t,t0,t1));return frameC(nm||KD,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,ex||[],z||1.3);};}
SH=[[0,7.3,CK(-15,0,46,40,0,7.3,1.3,KD,SL)],[7.3,8.7,CK(172,180,30,28,7.3,8.7,1.0,ALL)],[8.7,17.6,CK(0,6,42,40,8.7,17.6,1.3)],[17.6,24.2,CK(6,0,42,40,17.6,24.2,1.2,ALL)],
 [24.2,27.5,CK(0,-8,40,38,24.2,27.5,1.1,ALL)],[27.5,29.7,DOGC],[29.7,T.YAY,CK(-8,-8,38,38,24.2,T.YAY,1.1,ALL)],[T.YAY,T.ROW,CK(-8,-3,38,42,T.YAY,T.ROW,1.1,ALL)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(-3,0,42,40,T.ROW,T.DANCE,1.1,ALL)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.4,'bark'],[3.0,'ta'],[5.8,'tie'],[6.4,'tick'],[7.0,'tick'],[7.6,'bark'],[T.GO,'go'],[T.FALL+0.4,'fall'],[12.8,'laugh'],[13.4,'laugh'],[T.HOP,'hops'],
 [18.0,'bark'],[18.4,'whoosh'],[T.AFIN,'confetti'],[23.0,'laugh'],[26.6,'boop'],[27.2,'bark'],[T.DHOP,'hops3'],[T.YAY,'confetti'],[33.0,'laugh'],[T.UNT,'tie'],[T.DANCE,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
