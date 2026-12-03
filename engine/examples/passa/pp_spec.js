// ===== Passa, Passa, Três Vezes =====
makeBubs([['Passa, passa, três vezes!',38],['Pode passar!',62],['Peguei!',80],['Maçã ou banana?',46],['Banana!',80],['Pegamos o Teo!',46],['Maçã!',90],
 ['Agora o Pipoca!',50],['Escapou por baixo!',44],['É baixinho demais!',42],['Agora, puxa!',58],['Valeu, Pipoca!',54],['Chama a família pra brincar!',34]]);
radio.visible=false;
var T={UP:3.2,R1:4.6,C1:12.6,CH1:14.0,R2:18.6,C2:24.4,CH2:25.8,R3:29.0,C3:33.4,ESC:34.4,TUG:39.0,PULL:41.6,WIN:44.0,YAY:44.6,ROW:46.6,DANCE:48.4,WAVE:55.5,END:60};
var END=T.END;
// ----- caminho em volta do arco (comprimento de arco) -----
var LOOP=[[0,-1.2],[0,1.2],[0.8,1.7],[1.9,1.0],[2.3,-0.6],[1.9,-2.0],[0.8,-2.4],[0,-1.2]];
var CUM=[0];for(var i=1;i<LOOP.length;i++)CUM.push(CUM[i-1]+Math.hypot(LOOP[i][0]-LOOP[i-1][0],LOOP[i][1]-LOOP[i-1][1]));var LL=CUM[CUM.length-1];
function loopAt(s){s=((s%LL)+LL)%LL;for(var i=1;i<LOOP.length;i++)if(s<=CUM[i]){var w=(s-CUM[i-1])/(CUM[i]-CUM[i-1]);return L2(LOOP[i-1],LOOP[i],w);}return LOOP[0];}
var SA=1.2; // ponto embaixo do arco
var V0=1.3*LL/(T.C1-T.R1);
// progresso de cada rodada (com início e fim suaves)
function prog(t,t0,t1,D){if(t<=t0)return 0;if(t>=t1)return D;var u=(t-t0)/(t1-t0),a=0.12,e;if(u<a)e=u*u/(2*a*(1-a));else if(u<1-a)e=(u-a/2)/(1-a);else e=1-(1-u)*(1-u)/(2*a*(1-a));return D*e;}
function prog3(t,D){var ta=0.6,v=D/((T.C3-T.R3)-ta/2),tt=t-T.R3;if(tt<=0)return 0;if(tt<ta)return v*tt*tt/(2*ta);if(t<=T.C3)return v*(tt-ta/2);var d=t-T.C3;if(d<0.6)return D+v*d;d=Math.min(d-0.6,0.6);return D+v*0.6+v*(d-d*d/(2*0.6));}
function modL(x){return ((x%LL)+LL)%LL;}
var S0={bia:SA+0.35},D1=V0*(T.C1-T.R1);S0.bia=modL(SA-D1+0.0001);S0.teo=modL(S0.bia-LL/3);S0.dog=modL(S0.bia-2*LL/3);
var D2=modL(SA-(S0.teo+D1));if(D2<LL*0.5)D2+=LL;
var D3=modL(SA-(S0.dog+D1+D2));if(D3<LL*0.4)D3+=LL;
function sOf(n,t){return S0[n]+prog(t,T.R1,T.C1,D1)+prog(t,T.R2,T.C2,D2)+prog3(t,D3);}
function spdOf(n,t){return (sOf(n,t+0.05)-sOf(n,t-0.05))/0.1;}
function walker(n,t){var s=sOf(n,t),p=loopAt(s),q=loopAt(s+0.06),v=spdOf(n,t),y=Math.atan2(q[0]-p[0],q[1]-p[1]);
 var under=1-clamp((Math.abs(p[1])-0.5)/0.6,0,1);under*=1-clamp((Math.abs(p[0])-0.3)/0.3,0,1);
 var st={p:p,yaw:y,pose:v>0.3?'walk':'stand',face:'happy',pitch:0.35*under,y:-0.08*under};
 if(v>0.3){var sw=Math.sin(t*11);st.A={aLx:-0.6*sw-0.4*under,aRx:0.6*sw-0.4*under,eL:-0.4,eR:-0.4,hx:-0.3*under};}
 return st;}
// ----- arco -----
var LH=[-0.78,0],DH=[0.78,0];
function archArms(t,tc){ // braços: em cima (arco) e descendo para pegar
 var up=S(t,T.UP,T.UP+0.5),dn=0;[[T.C1,T.CH1+0.6],[T.C2,T.CH2+0.6],[T.C3,T.ESC]].forEach(function(w){dn=Math.max(dn,S(t,w[0]-0.25,w[0])*(1-S(t,w[1],w[1]+0.5)));});
 var ax=lerp(-0.1,-2.25,up),e=lerp(-0.1,-0.05,up),az=lerp(0,-0.45,up);
 ax=lerp(ax,-1.75,dn);e=lerp(e,-1.55,dn);az=lerp(az,-0.15,dn);return {aLx:ax,aRx:ax,eL:e,eR:e,aLz:az,aRz:-az};}
function holder(n,p,yaw){return function(t){var A=archArms(t),c3=S(t,T.C3-0.25,T.C3)*(1-S(t,T.ESC,T.ESC+0.5));
 var s={p:p,yaw:yaw,pose:'none',face:t>=T.C3&&t<T.ESC+1.2?'wow':'happy',A:A,pitch:0.15*c3};
 if(c3>0){s.A.aLx=lerp(A.aLx,-1.2,c3);s.A.aRx=s.A.aLx;s.A.eL=s.A.eR=lerp(A.eL,-0.4,c3);}
 if(t<T.UP)s.pose='stand';return s;};}
// ----- cabo de força final -----
function TX(t){if(t<T.TUG)return 0;var o=0.12*Math.sin((t-T.TUG)*4.2)*S(t,T.TUG,T.TUG+0.6);if(t<T.PULL)return o;
 return lerp(o,-0.7,S(t,T.PULL+1.0,T.WIN))+0.05*Math.sin(t*20)*(1-S(t,T.PULL,T.WIN));}
var TUGP={leo:[-0.78,0],teo:[-1.5,0],duda:[0.78,0],bia:[1.5,0]};
function tugger(n,t){var b=TUGP[n],x=b[0]+TX(t),left=b[0]<0,yaw=left?PI/2:-PI/2,front=(n==='leo'||n==='duda');
 var lean=0.22+0.08*Math.sin(t*6+(left?0:1.5)),win=S(t,T.WIN-0.5,T.WIN);
 var s={p:[x,0],yaw:yaw,pose:'none',pitch:-lean,face:'focus',A:front?{aLx:-1.57,aRx:-1.57,eL:0,eR:0,aLz:-0.25,aRz:0.25}:{aLx:-1.5,aRx:-1.5,eL:-0.9,eR:-0.9,aLz:0.15,aRz:-0.15}};
 s.A.lL=0.25;s.A.lR=-0.15;
 if(!left){var st=S(t,T.PULL+1.0,T.WIN);s.pitch=lerp(-lean,0.35,st);s.face=st>0.3?'wow':'focus';s.A.lL=-0.4*st;}
 else if(win>0){s.pitch=-lean*(1-win);s.pose='none';s.y=GROUND_Y*win;s.sit=win;s.face='happy';s.A={aLx:-0.4-1.6*win,aRx:-0.4-1.6*win,eL:-0.3,eR:-0.3};}
 return s;}
var FIN={teo:[-1.95,-1.2],leo:[-0.65,-1.2],duda:[0.65,-1.2],bia:[1.95,-1.2]},STY={leo:0,bia:3,teo:2,duda:1};
function ending(n,from,path){var c=[],pts=[from].concat(path||[]).concat([FIN[n]]);c.push(mv(T.ROW,48.0,pts,'walk',{face:'happy'}));
 c.push(turnTo(48.0,48.3,FIN[n],yawTo(pts[pts.length-2],FIN[n]),0,'stand',{face:'happy'}));c.push(hold(48.3,T.DANCE,FIN[n],0,'cheer',{face:'happy'}));
 c.push(cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 c.push(cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return c;}
function after(t0,t1,p,yaw,pose,o){return hold(t0,t1,p,yaw,pose,o);}
function sitWin(n){var b=TUGP[n];return [b[0]-0.7,0];}
function tugEnd(n){return cust(T.WIN,T.ROW,function(t){var s=tugger(n,Math.min(t,T.WIN));var left=TUGP[n][0]<0;
  if(left){s.pose='sitg';s.face='happy';s.A={aLx:-2.6,aRx:-2.6,aLz:-0.3,aRz:0.3,eL:-0.2,eR:-0.2};s.y=0.03*Math.abs(Math.sin(t*9));if(t>T.ROW-0.6){var u=S(t,T.ROW-0.6,T.ROW);s.sit=1-u;s.pose='none';s.y=GROUND_Y*(1-u);s.A={};}}
  else{var u=S(t,T.WIN,T.WIN+0.6);s.pitch=lerp(0.35,0,u);s.pose=u>0.9?'cheer':'none';s.face='happy';s.A=u>0.9?null:{aLx:-1.0,aRx:-1.0};}return s;});}
// ----- Léo e Duda (arco) -----
TL.leo=[hold(0,0.2,[-3.2,-2.6],0,'stand',{face:'happy'}),mv(0.2,2.6,[[-3.2,-2.6],[-1.6,-0.8],LH],'walk',{face:'happy'}),turnTo(2.6,2.9,LH,0.9,PI/2,'stand',{face:'happy'}),
 cust(2.9,T.CH2+1.4,holder('leo',LH,PI/2)),
 cust(T.CH2+1.4,T.TUG-0.4,holder('leo',LH,PI/2)),
 cust(T.TUG-0.4,T.WIN,function(t){var s=tugger('leo',t);var u=S(t,T.TUG-0.4,T.TUG);s.pitch*=u;return s;}),tugEnd('leo')]
 .concat(ending('leo',[TUGP.leo[0]-0.7,0],[]));
TL.duda=[hold(0,0.2,[3.2,-2.4],0,'stand',{face:'happy'}),mv(0.2,2.6,[[3.2,-2.4],[1.7,-0.9],DH],'walk',{face:'happy'}),turnTo(2.6,2.9,DH,-0.9,-PI/2,'stand',{face:'happy'}),
 cust(2.9,T.TUG-0.4,holder('duda',DH,-PI/2)),
 cust(T.TUG-0.4,T.WIN,function(t){var s=tugger('duda',t);var u=S(t,T.TUG-0.4,T.TUG);s.pitch*=u;return s;}),tugEnd('duda')]
 .concat(ending('duda',[TUGP.duda[0]-0.7,0],[]));
// ----- Bia (pega na 1ª, escolhe banana -> atrás da Duda) -----
var BBK=[1.5,0];
function chooser(t0,dir,back,name){return [
 cust(t0,t0+1.4,function(t){var s=walker(name,t0);s.pose='none';s.pitch=0.3*(1-S(t,t0,t0+0.4));s.face='wow';s.A={aLx:-0.3,aRx:-0.3,aLz:0.3,aRz:-0.3};return s;}),
 cust(t0+1.4,t0+2.6,function(t){var p=walker(name,t0).p;return {p:p,yaw:lerpAng(walker(name,t0).yaw,dir>0?PI/2:-PI/2,S(t,t0+1.4,t0+1.8)),pose:'none',face:'focus',A:{aLx:-0.5,aRx:-2.0,aRz:0.2,eR:-1.8}};}),
 cust(t0+2.6,t0+3.4,function(t){var p=walker(name,t0).p;return {p:p,yaw:dir>0?PI/2:-PI/2,pose:'cheer',face:'happy'};}),
 mv(t0+3.4,t0+5.6,[walker(name,t0).p,[0,-0.95],[back[0],-0.95],back],'walk',{face:'happy'})];}
TL.bia=[hold(0,0.2,[1.4,4.0],0,'stand',{face:'happy'}),mv(0.2,2.6,[[1.4,4.0],[2.6,2.4],loopAt(S0.bia)],'walk',{face:'happy'}),
 cust(2.6,T.C1,function(t){var s=walker('bia',t);if(t<T.R1){s.yaw=lerpAng(yawTo([2.6,2.4],loopAt(S0.bia)),s.yaw,S(t,2.6,3.0));s.pose=t<T.R1&&t>2.8&&t<4.0?'cheer':'stand';}return s;})]
 .concat(chooser(T.C1,1,BBK,'bia'))
 .concat([turnTo(T.C1+5.6,T.C1+6.0,BBK,0,-PI/2,'stand',{face:'happy'}),
 cust(T.C1+6.0,T.TUG-0.4,function(t){var s={p:BBK,yaw:-PI/2,pose:'clap',face:'happy'};if(t>=T.C3-0.3&&t<T.ESC+2.6){s.pose='laugh';s.face='tongue';}return s;}),
 cust(T.TUG-0.4,T.WIN,function(t){var s=tugger('bia',t);var u=S(t,T.TUG-0.4,T.TUG);s.pitch*=u;return s;}),tugEnd('bia')])
 .concat(ending('bia',[TUGP.bia[0]-0.7,0],[]));
// ----- Teo (pega na 2ª, escolhe maçã -> atrás do Léo) -----
var TBK=[-1.5,0];
TL.teo=[hold(0,0.2,[3.6,1.2],0,'stand',{face:'happy'}),mv(0.2,2.6,[[3.6,1.2],loopAt(S0.teo)],'walk',{face:'happy'}),
 cust(2.6,T.C1,function(t){var s=walker('teo',t);if(t<T.R1){s.pose='stand';}return s;}),
 cust(T.C1,T.R2,function(t){var s=walker('teo',T.C1);s.pose=t>T.CH1+1.2&&t<T.CH1+2.4?'laugh':'stand';var b=stateOf('bia',t).p;s.yaw=lerpAng(s.yaw,yawTo(s.p,b),S(t,T.C1+0.2,T.C1+0.7));return s;}),
 cust(T.R2,T.C2,function(t){var s=walker('teo',t);if(t<T.R2+0.4){var b=walker('teo',T.C1);s.yaw=lerpAng(yawTo(b.p,stateOf('bia',T.R2).p),s.yaw,S(t,T.R2,T.R2+0.4));}return s;})]
 .concat(chooser(T.C2,-1,TBK,'teo'))
 .concat([turnTo(T.C2+5.6,T.C2+6.0,TBK,0,PI/2,'stand',{face:'happy'}),
 cust(T.C2+6.0,T.TUG-0.4,function(t){var s={p:TBK,yaw:PI/2,pose:'clap',face:'happy'};if(t>=T.C3-0.3&&t<T.ESC+2.6){s.pose='laugh';s.face='tongue';}if(t>=35.6&&t<37.0){s.pose='none';s.A={aRx:-2.0,aRz:0.2,eR:-0.2};s.face='wow';}return s;}),
 cust(T.TUG-0.4,T.WIN,function(t){var s=tugger('teo',t);var u=S(t,T.TUG-0.4,T.TUG);s.pitch*=u;if(t>T.PULL)s.face='wow';return s;}),tugEnd('teo')])
 .concat(ending('teo',[TUGP.teo[0]-0.7,0],[]));
// ----- Pipoca -----
var DSIT=[-0.5,2.6],DGB=[TUGP.teo[0]-0.75,0];
function dogWalker(t){var s=sOf('dog',t),p=loopAt(s),q=loopAt(s+0.06),v=spdOf('dog',t);return {p:p,yaw:Math.atan2(q[0]-p[0],q[1]-p[1]),pose:v>1.6?'drun':(v>0.25?'dwalk':'stand'),tailF:30};}
DG=[hold(0,0.3,[-2.6,4.2],PI/2,'stand'),mv(0.3,2.6,[[-2.6,4.2],[1.0,3.0],loopAt(S0.dog)],'dwalk'),
 cust(2.6,T.C1,function(t){var s=dogWalker(t);if(t<T.R1){s.pose=t<3.4?'bark':'sit';}return s;}),
 cust(T.C1,T.R2,function(t){var s=dogWalker(T.C1);s.pose='bark';if(t>T.C1+0.8)s.pose='sit';return s;}),
 cust(T.R2,T.C2,dogWalker),cust(T.C2,T.R3,function(t){var s=dogWalker(T.C2);s.pose=t<T.C2+0.8?'bark':'sit';return s;}),
 cust(T.R3,T.ESC+0.6,function(t){var s=dogWalker(t);if(t>T.C3-0.6&&t<T.ESC){s.pose='drun';}return s;}),
 cust(T.ESC+0.6,T.ESC+1.2,function(t){var s=dogWalker(T.ESC+0.6);s.pose='stand';return s;}),
 cust(T.ESC+1.2,37.0,function(t){var s=dogWalker(T.ESC+0.6);s.yaw=lerpAng(s.yaw,PI,S(t,T.ESC+1.2,T.ESC+1.6));s.pose='hind';s.wig=1;s.lift=S(t,T.ESC+1.2,T.ESC+1.6)*(1-S(t,36.4,37.0));s.tailF=36;return s;}),
 cust(37.0,T.PULL,function(t){var a=dogWalker(T.ESC+0.6).p;if(t<38.6){var u=ez(lin(t,37.0,38.6));var pts=[a,[-1.0,2.0],[-2.6,1.0],[DGB[0]-0.3,0.4],DGB];var m=mv(0,1,pts,'drun');var r=m.f(u,u);return r;}
  return {p:DGB,yaw:PI/2,pose:t<T.TUG+0.6?'stand':'bark',tailF:30};}),
 cust(T.PULL,T.WIN,function(t){var x=DGB[0]+TX(t);return {p:[x,0],yaw:PI/2,pose:'none',pitch:-0.15,hx:-0.1,legs:[0.4+0.2*Math.sin(t*14),0.4-0.2*Math.sin(t*14),0.5,0.5],tailF:40,tailA:1.0};}),
 cust(T.WIN,T.ROW,function(t){var x=DGB[0]+TX(T.WIN)-0.4*S(t,T.WIN,T.WIN+0.3);return {p:[x,0],yaw:PI/2,pose:t<T.WIN+0.6?'stand':'party',tailF:40};}),
 mv(T.ROW,48.2,[[DGB[0]-1.1,0],[-2.4,0.9],[-0.8,0.7],[0,-0.3]],'dwalk'),turnTo(48.2,48.4,[0,-0.3],yawTo([-0.8,0.7],[0,-0.3]),0,'sit'),hold(48.4,T.DANCE,[0,-0.3],0,'sit'),hold(T.DANCE,END+2,[0,-0.3],0,'party')];
BURST=[[T.YAY,[-2.0,0],1.6],[T.DANCE,[0,-0.6],2.2],[T.DANCE+3,[0,-0.6],2.2]];
BW=[['Passa, passa, três vezes!',2.8,4.0,kp('bia',2.2,0),1],['Pode passar!',4.2,5.2,kp('duda',2.2,0),1],['Peguei!',T.C1+0.1,T.C1+1.1,kp('leo',2.2,0),1],
 ['Maçã ou banana?',T.C1+1.3,T.C1+2.5,kp('duda',2.2,0),1],['Banana!',T.C1+2.6,T.C1+3.6,kp('bia',2.2,0),1],['Pegamos o Teo!',T.C2+0.1,T.C2+1.2,kp('duda',2.2,0),1],
 ['Maçã!',T.C2+2.6,T.C2+3.6,kp('teo',2.2,0),1],['Agora o Pipoca!',T.R3+0.2,T.R3+1.4,kp('leo',2.2,0),1],['Escapou por baixo!',T.ESC,T.ESC+1.2,kp('duda',2.2,0),1],
 ['É baixinho demais!',35.8,37.0,kp('teo',2.2,0),1],['Agora, puxa!',T.TUG-0.6,T.TUG+0.6,kp('bia',2.2,0),1],['Valeu, Pipoca!',T.YAY+0.2,T.YAY+1.4,kp('teo',1.3,0.3),1],
 ['Chama a família pra brincar!',50.0,54.0,kp('bia',2.9,0.2),1]];
var EXS=[[-1.0,0],[1.0,0]];
function CK(a0,a1,e0,e1,t0,t1,z,names){return function(t){var u=ez(lin(t,t0,t1));return frameC(names||ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,0.1,EXS,z);};}
var FLW=function(){return frameLow(ALL,0,20,50,0.06);};
SH=[[0,T.R1,CK(-10,10,42,38,0,T.R1,1.1)],[T.R1,T.C1,CK(10,22,38,34,T.R1,T.C1,1.15)],[T.C1,T.R2,CK(22,8,34,32,T.C1,T.R2,1.25)],[T.R2,T.C2,CK(8,20,36,34,T.R2,T.C2,1.15)],
 [T.C2,T.R3,CK(20,5,34,32,T.C2,T.R3,1.25)],[T.R3,T.TUG-1,CK(5,15,36,34,T.R3,T.ESC,1.15)],[T.TUG-1,T.ROW,CK(-30,-40,34,32,T.TUG-1,T.ROW,1.05)],
 [T.ROW,T.DANCE,function(t){return mixCam(CK(-40,0,32,36,T.ROW,T.DANCE)(t),FLW(),ez(lin(t,T.ROW,T.DANCE)));}],[T.DANCE,END+2,FLW]];
EV=[[2.6,'bark'],[2.8,'ta'],[T.UP,'up'],[T.R1,'go'],[T.C1-0.2,'catch'],[T.C1+1.3,'ask'],[T.C1+2.6,'ding'],[T.R2,'go'],[T.C2-0.2,'catch'],[T.C2+1.3,'ask'],[T.C2+2.6,'ding'],
 [T.R3,'go'],[T.C3-0.2,'catch'],[T.C3+0.3,'whoosh'],[T.ESC+0.8,'bark'],[T.ESC+1.0,'laugh'],[36.0,'laugh'],[T.TUG,'ta'],[T.PULL,'bark'],[T.PULL+0.6,'grr'],[T.WIN,'thud'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
