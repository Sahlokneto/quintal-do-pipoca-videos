// ===== Escravos de Jó (copinhos) =====
makeBubs([['Escravos de Jó!',60],['Passa pra direita!',46],['Ué, cadê os copos?',44],['O Pipoca pegou todos!',40],['Pipoca, é pra passar!',40],
 ['Bateu de frente!',50],['Agora bem rapidinho!',40],['Conseguimos!',70],['Pipoca, rei dos copinhos!',38]]);
radio.visible=false;
var C=[0,0.2],R=1.45,RC=0.92;
// tapete redondo + florzinhas
(function(){var r=new THREE.Mesh(new THREE.CylinderGeometry(2.3,2.3,0.04,40),mat(0xbfe3ff,{roughness:0.9}));r.position.set(C[0],0.12,C[1]);r.receiveShadow=true;scene.add(r);
 var r2=new THREE.Mesh(new THREE.TorusGeometry(2.2,0.05,6,60),mat(0x4a7bd1));r2.rotation.x=PI/2;r2.position.set(C[0],0.15,C[1]);scene.add(r2);
 for(var i=0;i<12;i++){var a=i/12*2*PI+0.13,rr=3.5+0.3*Math.sin(i*1.7),f=new THREE.Group();f.position.set(C[0]+Math.sin(a)*rr,0,C[1]+Math.cos(a)*rr);scene.add(f);
  var st=box(0.06,0.35,0.06,0x2f9e5b);st.position.y=0.17;f.add(st);var fl=box(0.24,0.08,0.24,[0xff5d8f,0xffd23f,0xffffff,0xc39bff][i%4]);fl.position.y=0.38;f.add(fl);}})();
var T={ARR:3.0,SIT:3.4,HANDS:5.0,R1:6.4,RED:17.0,R2:18.6,FIX:27.6,R3:29.0,YAY:35.6,ROW:37.0,DANCE:39.2,WAVE:55.5,END:60};
var END=T.END;
var ANG={dog:0,leo:0.4*PI,bia:0.8*PI,teo:1.2*PI,duda:1.6*PI};
function seat(n){var a=ANG[n],r=(n==='dog')?R+0.1:R;return [C[0]+Math.sin(a)*r,C[1]+Math.cos(a)*r];}
var RC2=0;var ORD=['leo','dog','duda','teo','bia'];   // slot i = ORD[i]; passar = slot+1
function slotA(s){return 0.4*PI-0.4*PI*s;}
function slotP(s,r){var a=slotA(s);r=r||RC;return [C[0]+Math.sin(a)*r,C[1]+Math.cos(a)*r];}
// ----- copinhos -----
var CUPC=[0xff5d5d,0xffd23f,0x5bd6a4,0x7aa7ff,0xc39bff],CUPS=[];
for(var i=0;i<5;i++){var g=new THREE.Group();scene.add(g);var cm=new THREE.Mesh(new THREE.CylinderGeometry(0.17,0.12,0.3,16),mat(CUPC[i]));cm.position.y=0.15;cm.castShadow=true;g.add(cm);
 var rim=new THREE.Mesh(new THREE.TorusGeometry(0.165,0.025,6,18),mat(0xffffff));rim.rotation.x=PI/2;rim.position.y=0.3;g.add(rim);g.scale.setScalar(1.35);CUPS.push(g);}
var CK=[[],[],[],[],[]],SLOT=[0,1,2,3,4],LEV=[0,0,0,0,0],BEATS=[];
function kf(k,t0,t1,s1,o){o=o||{};var last=CK[k].length?CK[k][CK[k].length-1]:{s1:SLOT[k],l1:0,y1:0,tp1:0};
 CK[k].push({t0:t0,t1:t1,s0:last.s1,s1:s1,l0:last.l1,l1:o.l==null?last.l1:o.l,y0:last.y1,y1:o.y==null?0:o.y,arc:o.arc||0,tp0:last.tp1,tp1:o.tp==null?0:o.tp});SLOT[k]=s1;}
function md(s){return ((Math.round(s)%5)+5)%5;}
// uma rodada: 15 batidas. hoard = Pipoca segura nos "guerreiros"; clash = zá final errado do Pipoca
function round(t0,b,opt){var seq=['P','P','P','P','U','D','H','H','P','P','P','P','Z','Y','Z'];
 seq.forEach(function(ty,i){var ts=t0+b*i,te=ts+b*0.8;BEATS.push([ts,ty,b,opt.hoard&&i>=8&&i<12?1:0]);
  for(var k=0;k<5;k++){var s=SLOT[k];
   if(ty==='U')kf(k,ts,te,s,{y:0.55,l:LEV[k]});
   else if(ty==='D')kf(k,ts,te,s,{y:0,l:LEV[k]});
   else if(ty==='H')kf(k,ts,te,s,{l:LEV[k]});
   else {var d=(ty==='Y')?-1:1;
    if(opt.hoard&&i>=8&&md(s)===1){kf(k,ts,te,s,{l:LEV[k]});continue;}
    if(opt.hoard&&i>=12){kf(k,ts,te,s,{l:LEV[k]});continue;}
    if(opt.hoard&&i>=8&&md(s+d)===1){var n=0;for(var j=0;j<5;j++)if(j!==k&&md(SLOT[j])===1)n++;LEV[k]=n;kf(k,ts,te,s+d,{l:n,arc:0.3+0.25*n});continue;}
    if(opt.clash&&i===14&&(md(s)===0||md(s)===1)){var mid=md(s)===0?s+0.38:s-0.38;kf(k,ts,ts+b*0.45,mid);kf(k,ts+b*0.45,ts+b*1.3,mid,{tp:md(s)===0?1:-1});continue;}
    kf(k,ts,te,s+d);}}});
 return t0+b*14;}
var F1=round(T.R1,0.55,{hoard:1});
// copos voltam pulando da torre para os lugares
(function(){var ord=[0,1,2,3,4].sort(function(a,b){return LEV[a]-LEV[b];});ord.forEach(function(k,j){var s=SLOT[k];kf(k,T.RED+j*0.18,T.RED+0.5+j*0.18,s+j,{l:0,arc:0.9});LEV[k]=0;});})();
var F2=round(T.R2,0.45,{clash:1});
// arruma os copos tombados nos lugares vazios
(function(){var occ={},st=[];for(var k=0;k<5;k++){var s=SLOT[k];if(Math.abs(s-Math.round(s))<0.01&&!occ[md(s)])occ[md(s)]=1;else st.push(k);}
 st.forEach(function(k){var s=SLOT[k],e=Math.ceil(s);while(occ[md(e)])e++;occ[md(e)]=1;kf(k,T.FIX-0.7,T.FIX-0.7,s,{tp:0});kf(k,T.FIX-0.7,T.FIX+0.1,e,{arc:0.5});});})();
var F3=round(T.R3,0.38,{});
function cupAt(k,t){var L=CK[k],c=null;for(var i=0;i<L.length;i++){if(t>=L[i].t0)c=L[i];else break;}
 if(!c)return {s:k,l:0,y:0,tp:0,arc:0};var u=ez(lin(t,c.t0,c.t1));if(c.t1<=c.t0)u=1;
 return {s:lerp(c.s0,c.s1,u),l:lerp(c.l0,c.l1,u),y:lerp(c.y0,c.y1,u)+c.arc*Math.sin(PI*u),tp:lerp(c.tp0,c.tp1,ez(lin(t,c.t0+(c.t1-c.t0)*0.0,c.t1))),moving:t<c.t1&&c.s1!==c.s0};}
function cups(t){for(var k=0;k<5;k++){var c=cupAt(k,t),p=slotP(c.s);var g=CUPS[k];g.position.set(p[0],0.14+c.l*0.36+c.y,p[1]);
 var a=slotA(c.s);g.rotation.set(0,a,0);g.rotateX(0);g.rotation.z=0;
 if(c.tp){g.rotation.set(0,0,0);var ax=V(Math.cos(a),0,-Math.sin(a));g.quaternion.setFromAxisAngle(V(Math.sin(a),0,Math.cos(a)),c.tp*1.45);g.position.y=0.14+0.19*Math.abs(c.tp);}}}
// ----- crianças sentadas -----
var REST={aLx:-0.6,aRx:-0.6,aLz:-0.12,aRz:0.12,eL:-0.6,eR:-0.6};
var LAUGHW=[[14.8,16.3],[25.2,27.0]];
function inW(t,L){return L.some(function(w){return t>=w[0]&&t<w[1];});}
function kidSit(n,t){var p=seat(n),yaw=yawTo(p,C),k=S(t,T.HANDS,5.6);
 var s={p:p,yaw:yaw,pose:'sitg',face:'happy',A:{aLx:lerp(-0.4,REST.aLx,k),aRx:lerp(-0.4,REST.aRx,k),aLz:lerp(0,REST.aLz,k),aRz:lerp(0,REST.aRz,k),eL:REST.eL,eR:REST.eR}};
 if(t<T.HANDS)return s;
 BEATS.forEach(function(e){var ts=e[0],ty=e[1],b=e[2];if(t<ts-0.05||t>ts+b)return;var u=lin(t,ts,ts+b*0.85),w=Math.sin(PI*u);
  if(ty==='P'||ty==='Z'||ty==='Y'){var d=(ty==='Y')?-1:1;if(e[3]&&n!=='dog'){}
   s.A.aLx=REST.aLx-0.25*w;s.A.aRx=REST.aRx-0.25*w;s.A.aLz=REST.aLz-0.35*d*w;s.A.aRz=REST.aRz-0.35*d*w;s.roll=0.05*d*w;s.face='focus';}
  if(ty==='U'){s.A.aLx=s.A.aRx=lerp(REST.aLx,-1.5,w);s.face='happy';}
  if(ty==='H'){s.y=0.02*w;s.A.aLx=s.A.aRx=REST.aLx-0.15*w;}});
 if(t>F1-0.4&&t<F1+0.9&&n==='leo')s.face='wow';
 if(t>12.6&&t<14.9&&n!=='leo'){s.face='wow';}
 if(inW(t,LAUGHW)){s.face='tongue';s.roll=0.06*Math.sin(t*13);s.y=0.03*Math.abs(Math.sin(t*13));}
 if(t>16.3&&t<18.0&&n==='bia'){s.face='focus';s.A.aRx=-1.6;s.A.aRz=0.5+0.3*Math.sin(t*9);}
 if(n==='leo'&&t>F2&&t<F2+1.2)s.face='wow';
 if(t>F3+0.4&&t<T.YAY){s.A={aLx:-2.6,aRx:-2.6,aLz:-0.4,aRz:0.4};s.face='happy';}
 return s;}
var STY={leo:0,bia:3,teo:2,duda:1};
var FX=[-1.95,-0.65,0.65,1.95],FIN={},DF=[0,4.3];
(function(){var ns=['leo','bia','teo','duda'].map(function(n){return [n,seat(n)];});ns.sort(function(a,b){return a[1][0]-b[1][0];});ns.forEach(function(e,i){FIN[e[0]]=[FX[i],3.3];});})();
function tail(n){return [cust(T.DANCE,T.WAVE,function(t){var b=t*BPM/60;return {p:FIN[n],yaw:0,pose:'dance',st:STY[n],face:(Math.floor(b/4)%2)?'tongue':'happy'};}),
 cust(T.WAVE,END+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};})];}
var STARTS={leo:[4.4,2.6],bia:[3.6,-3.6],teo:[-3.6,-3.6],duda:[-4.4,2.6]};
['leo','bia','teo','duda'].forEach(function(n){var s0=STARTS[n],p=seat(n),y=yawTo(p,C);
 var outP=[C[0]+Math.sin(ANG[n])*(R+0.9),C[1]+Math.cos(ANG[n])*(R+0.9)];
 var via=(n==='bia')?[[0.45,0.2],[0.5,1.6]]:(n==='teo')?[[-0.45,0.2],[-0.5,1.6]]:[outP];
 TL[n]=[hold(0,0.2,s0,yawTo(s0,p),'stand'),mv(0.2,2.7,[s0,p],'run',{face:'happy'}),turnTo(2.7,T.ARR,p,yawTo(s0,p),y,'stand',{face:'happy'}),
  cust(T.ARR,T.SIT,function(t,u){var k=ez(u);return {p:p,yaw:y,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'happy',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-0.4*k,aRx:-0.4*k}};}),
  cust(T.SIT,T.YAY,function(t){return kidSit(n,t);}),
  cust(T.YAY,36.2,function(t,u){var k=1-ez(u);return {p:p,yaw:y,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'happy',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-2.6,aRx:-2.6,aLz:-0.4,aRz:0.4}};}),
  hold(36.2,T.ROW,p,y,'cheer',{face:'happy'}),
  mv(T.ROW+(n==='leo'||n==='duda'?0:0.3),38.6,[p].concat(via,[FIN[n]]),'walk',{face:'happy'}),turnTo(38.6,38.9,FIN[n],yawTo(via[via.length-1],FIN[n]),0,'stand',{face:'happy'}),
  hold(38.9,T.DANCE,FIN[n],0,'cheer',{face:'happy'})].concat(tail(n));});
// ----- Pipoca -----
var DS=seat('dog'),d0=[0.8,5.0];
function dogSit(t){var s={p:DS,yaw:PI,pose:'sit',tailF:24,hz:0.1*Math.sin(t*3)};if(t<T.HANDS)return s;
 BEATS.forEach(function(e){var ts=e[0],ty=e[1],b=e[2];if(t<ts||t>ts+b)return;var w=Math.sin(PI*lin(t,ts,ts+b*0.85));
  if(ty==='P'||ty==='Z'||ty==='Y'){s.pose='paw';s.pw=w;s.yaw=PI+(ty==='Y'?0.4:-0.4)*w;if(e[3]){s.yaw=PI;s.pw=w*0.7;s.tailF=40;}}
  if(ty==='U'){s.pose='hind';s.lift=w*0.8;}});
 // orgulhoso da torre
 if(t>F1+0.3&&t<T.RED){s.pose='sit';s.yaw=PI+0.25*Math.sin(t*3);s.tailF=40;s.tailA=1.2;s.hx=-0.2;if(t>16.4)s.hz=0.25*Math.sin(t*6);}
 if(t>T.RED&&t<T.RED+1.2){s.pose='sit';s.hx=-0.45*Math.sin(PI*lin(t,T.RED,T.RED+1.2));}
 // zá para o lado errado
 if(t>F2&&t<F2+0.6){s.pose='paw';s.pw=1;s.yaw=PI+0.55;}
 if(t>F2+0.6&&t<F2+2.2){s.pose='sit';s.hx=0.1;s.hz=0.3*Math.sin(t*8);s.yaw=PI+0.3;}
 if(t>=F3+0.25){s.pose='hind';s.wig=1;s.lift=S(t,F3+0.25,F3+0.6);s.yaw=PI;s.tailF=36;s.tailA=1.2;}
 return s;}
DG=[hold(0,0.4,d0,yawTo(d0,DS),'stand'),mv(0.4,2.8,[d0,DS],'drun'),turnTo(2.8,3.1,DS,yawTo(d0,DS),PI,'sit'),
 cust(3.1,T.YAY,dogSit),hold(T.YAY,36.4,DS,PI,'party'),mv(36.4,37.4,[DS,[0.4,2.6],DF],'drun'),turnTo(37.4,37.6,DF,yawTo([0.4,2.6],DF),0,'stand'),hold(37.6,END+2,DF,0,'party')];
// ----- estrelinha da batida -----
function starTex(){var c=document.createElement('canvas');c.width=c.height=128;var x=c.getContext('2d');x.fillStyle='#ffd23f';x.strokeStyle='#ff8a00';x.lineWidth=6;x.beginPath();
 for(var i=0;i<10;i++){var r=i%2?24:58,a=i*PI/5-PI/2;x.lineTo(64+r*Math.cos(a),64+r*Math.sin(a));}x.closePath();x.fill();x.stroke();var t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return t;}
var STAR=new THREE.Mesh(new THREE.PlaneGeometry(0.9,0.9),new THREE.MeshBasicMaterial({map:starTex(),transparent:true,depthTest:false}));STAR.renderOrder=9;scene.add(STAR);
var CL=F2+0.45*0.45;
EXTRA=function(t){cups(t);STAR.visible=false;
 if(t>=CL&&t<CL+0.45){var u=(t-CL)/0.45,p=slotP(0.5);STAR.visible=true;STAR.position.set(p[0],0.6,p[1]);STAR.quaternion.copy(camera.quaternion);STAR.rotateZ(u*2);STAR.scale.setScalar(Math.max(0.001,back(u*2)*(1-u)*1.4));}
 if(t>=F1-0.1&&t<F1+0.5){}};
BURST=[[T.YAY,C,1.4],[T.DANCE,[0,3.3],2.2],[T.DANCE+3,[0,3.3],2.2]];
BW=[['Escravos de Jó!',3.4,4.9,kp('teo',2.2,0),1],['Passa pra direita!',4.9,6.3,kp('bia',2.2,0),1],['Ué, cadê os copos?',12.5,14.4,kp('leo',2.2,0),1],
 ['O Pipoca pegou todos!',14.9,16.3,kp('teo',2.2,0),1],['Pipoca, é pra passar!',16.4,17.9,kp('bia',2.2,0),1],['Bateu de frente!',25.3,26.9,kp('duda',2.2,0),1],
 ['Agora bem rapidinho!',27.0,28.6,kp('leo',2.2,0),1],['Conseguimos!',34.8,36.2,kp('teo',2.2,0),1],['Pipoca, rei dos copinhos!',50.5,54.5,kp('duda',2.9,-0.4),1]];
function CLZ(c,k){return {pos:[lerp(c.look[0],c.pos[0],k),lerp(c.look[1],c.pos[1],k)-0.35*(1-k)*3,lerp(c.look[2],c.pos[2],k)],look:[c.look[0],c.look[1]-0.35*(1-k)*3,c.look[2]],fov:c.fov};}
function ORB(a0,a1,e0,e1,t0,t1,m){return function(t){var u=ez(lin(t,t0,t1)),c=frameC(ALL,lerp(a0,a1,u),lerp(e0,e1,u),46,m||0.18,[],1.15);return t>T.SIT-0.4&&t<T.YAY+0.4?CLZ(c,0.87):c;};}
var FL=function(){return frameLow(ALL,0,18,50,0.06);};
SH=[[0,T.SIT,ORB(30,10,52,44,0,T.SIT)],
 [T.SIT,T.R1,ORB(10,-10,44,42,T.SIT,T.R1)],
 [T.R1,10.8,ORB(-10,25,44,44,T.R1,10.8)],
 [10.8,F1+0.6,ORB(165,185,46,48,10.8,F1+0.6)],
 [F1+0.6,T.R2,ORB(185,200,48,44,F1+0.6,T.R2)],
 [T.R2,23.0,ORB(30,-15,44,44,T.R2,23.0)],
 [23.0,T.FIX,ORB(160,175,46,44,23.0,T.FIX)],
 [T.FIX,T.YAY,ORB(200,150,44,46,T.FIX,T.YAY)],
 [T.YAY,T.ROW,ORB(30,10,46,46,T.YAY,T.ROW)],
 [T.ROW,T.DANCE,function(t){return mixCam(frameC(ALL,10,46,46,0.18,[],1.15),FL(),ez(lin(t,T.ROW,T.DANCE)));}],
 [T.DANCE,END+2,FL]];
EV=[[2.8,'bark'],[T.SIT,'ta'],[T.HANDS,'chime'],[12.6,'huh'],[14.9,'laugh'],[15.3,'bark'],[T.RED,'hops'],[F2+0.2,'ploc'],[25.3,'laugh'],[27.0,'ta'],[F3,'ta'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
BEATS.forEach(function(e){if(e[1]==='U')EV.push([e[0],'up']);else if(e[1]==='D')EV.push([e[0],'down']);else if(e[1]!=='H'&&!(e[3]))EV.push([e[0],'tap']);else if(e[3])EV.push([e[0],'stack']);});
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
