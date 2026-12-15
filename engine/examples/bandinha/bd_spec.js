// ===== Bandinha de Panelas com o Pipoca — vídeo 94 (hip-hop infantil, 96 BPM) =====
makeBubs([['Vamos fazer uma banda?',36],['Tum! Tum! Panela!',44],['Tchis! Tampa!',58],['Bum-bum! Balde!',50],['Chic-chic! Garrafa!',42],['Auuuuu!',72],
 ['Ele quer tocar também!',36],['Rabo-baterista!',48],['TCHAN!',90],['Que banda!',62],['Batuca com a gente!',42]]);
radio.visible=false;
var B=60/BPM,B0=3.75;
var T={IN:0.3,LEO:B0,BIA:B0+8*B,TEO:B0+16*B,DUDA:B0+24*B,HOWL:B0+32*B,WANT:B0+36*B,TAIL:B0+38*B,STOP:B0+46*B,TCHAN:B0+47*B,ROW:34.4,DANCE:35.6,WAVE:41.1,END:45.6};
var END=T.END,NM=['leo','bia','teo','duda'];
var SP={leo:[-2.2,-0.3],bia:[-0.75,-0.9],teo:[0.75,-0.9],duda:[2.1,-0.3]};
var YW={leo:0.25,bia:0.1,teo:-0.1,duda:-0.25};
function fwd(n,d){return [SP[n][0]+Math.sin(YW[n])*d,SP[n][1]+Math.cos(YW[n])*d];}
// ----- instrumentos -----
function stool(x,z,h,c){var g=new THREE.Group();g.position.set(x,0,z);scene.add(g);var s=box(0.6,0.08,0.6,c||0xc98b4f);s.position.y=h;g.add(s);
 [[-0.24,-0.24],[0.24,-0.24],[-0.24,0.24],[0.24,0.24]].forEach(function(p){var l=box(0.08,h,0.08,0x8b5a2b);l.position.set(p[0],h/2,p[1]);g.add(l);});return g;}
var PP=fwd('leo',0.75);var st1=stool(PP[0],PP[1],0.5);
var pot=new THREE.Mesh(new THREE.CylinderGeometry(0.3,0.27,0.34,24),mat(0xb8c2cc,{metalness:0.6,roughness:0.3}));pot.position.set(PP[0],0.75,PP[1]);pot.castShadow=true;scene.add(pot);
[-1,1].forEach(function(s){var h=box(0.12,0.05,0.06,0x333333);h.position.set(PP[0]+s*0.35,0.86,PP[1]);scene.add(h);});
var BK=fwd('teo',0.62);var bucket=new THREE.Mesh(new THREE.CylinderGeometry(0.26,0.32,0.5,24),mat(0x3b8cff));bucket.position.set(BK[0],0.25,BK[1]);bucket.castShadow=true;scene.add(bucket);
var bk2=new THREE.Mesh(new THREE.CylinderGeometry(0.33,0.33,0.05,24),mat(0x2a6fd6));bk2.position.set(BK[0],0.03,BK[1]);scene.add(bk2);
// colher do Léo, tampas da Bia, garrafa da Duda
var spoon=new THREE.Group();(function(){var h=box(0.06,0.06,0.55,0xd9a066);h.position.z=0.22;spoon.add(h);var c=box(0.14,0.05,0.18,0xd9a066);c.position.z=0.52;spoon.add(c);})();spoon.position.set(0,-0.72,0.05);KIDS.leo.aR.e.add(spoon);
var LIDS=[];[KIDS.bia.aL.e,KIDS.bia.aR.e].forEach(function(e,i){var g=new THREE.Group();var d=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.34,0.04,24),mat(0xd5dbe1,{metalness:0.7,roughness:0.25}));g.add(d);
 var k=box(0.1,0.08,0.1,0x333333);k.position.y=(i?-1:1)*0.05;g.add(k);g.rotation.z=PI/2;g.position.set((i?-1:1)*0.2,-0.72,0);e.add(g);LIDS.push(g);});
var bottle=new THREE.Group();(function(){var b=new THREE.Mesh(new THREE.CylinderGeometry(0.13,0.13,0.45,16),mat(0x8fe3c0,{transparent:true,opacity:0.75}));bottle.add(b);
 var r=new THREE.Mesh(new THREE.CylinderGeometry(0.12,0.12,0.15,16),mat(0xfff6dd));r.position.y=-0.13;bottle.add(r);var c=box(0.12,0.1,0.12,0xff5d5d);c.position.y=0.28;bottle.add(c);})();
bottle.position.set(0,-0.8,0.1);KIDS.duda.aR.e.add(bottle);
// frigideira do Pipoca
var DP=[0,2.75],FP=[0.36,2.15];var st2=stool(FP[0],FP[1],0.42,0xff8a3d);st2.scale.set(0.7,1,0.7);
var pan=new THREE.Group();pan.position.set(FP[0],0.72,FP[1]);scene.add(pan);(function(){var d=new THREE.Mesh(new THREE.CylinderGeometry(0.24,0.2,0.08,20),mat(0x2a2f36,{metalness:0.4}));d.rotation.z=PI/2;pan.add(d);
 var h=box(0.04,0.04,0.36,0x8b5a2b);h.position.set(0,-0.18,0);h.rotation.x=0;pan.add(h);h.position.set(0,0,-0.0);h.rotation.set(0,0,0);h.position.y=-0.32;h.scale.set(1,1,0.6);})();
// notas musicais flutuando
var NOTES=[];var NC=[0xff6fa3,0x7aa7ff,0xffd23f,0x3ccf6e];for(var i=0;i<16;i++){var g=new THREE.Group();var h=new THREE.Mesh(new THREE.SphereGeometry(0.1,10,8),mat(NC[i%4]));h.scale.set(1.3,1,1);g.add(h);
 var s=box(0.03,0.3,0.03,NC[i%4]);s.position.set(0.11,0.15,0);g.add(s);var f=box(0.13,0.04,0.03,NC[i%4]);f.position.set(0.16,0.29,0);g.add(f);g.visible=false;scene.add(g);NOTES.push(g);}
function notes(t){var src=[[SP.leo,T.LEO],[SP.bia,T.BIA],[SP.teo,T.TEO],[SP.duda,T.DUDA]];NOTES.forEach(function(g,i){g.visible=false;var s=src[i%4];if(t<s[1]||t>T.STOP)return;
 var ph=((t-s[1])/2.4+i*0.37)%1;g.visible=true;g.position.set(s[0][0]+0.5*Math.sin(ph*6+i),1.9+ph*1.6,s[0][1]);g.scale.setScalar(Math.sin(PI*ph)*1.1+0.01);g.quaternion.copy(camera.quaternion);});}
// ----- batidas -----
function bt(t){return (t-B0)/B;}
function hitEnv(x){var f=x-Math.floor(x);return Math.exp(-f*7);}  // 1 na batida, cai rápido
var ROW={leo:[-2.2,2.6],bia:[-1.0,2.85],teo:[1.0,2.85],duda:[2.2,2.6]};
var K0={leo:[-3.0,-5.5],bia:[-1.0,-6.2],teo:[1.0,-6.2],duda:[3.0,-5.5]};
var PATH={leo:[[-2.9,0.5],ROW.leo],bia:[[-1.15,0.3],ROW.bia],teo:[[1.4,-0.3],ROW.teo],duda:[ROW.duda]};
function play(n,t){var b=bt(t),e,s={p:SP[n],yaw:YW[n],pose:'none',face:'focus'};
 if(n==='leo'){e=hitEnv(b/2);s.pitch=0.08;s.A={aRx:lerp(-1.55,-0.82,e),aRz:-0.05,eR:-0.25,aLx:-0.4,aLz:0.15};s.y=0.04*e;}
 if(n==='bia'){e=hitEnv((b-1)/2);s.A={aLx:-1.35,aRx:-1.35,aLz:lerp(-0.55,0.12,e),aRz:lerp(0.55,-0.12,e),eL:-0.5,eR:-0.5};s.y=0.06*e;}
 if(n==='teo'){var l=Math.floor(b*2)%2,f=hitEnv(b*2);s.y=-0.32;s.pitch=0.3;s.A={lL:0.05,lR:0.05,aLx:l?-1.35:lerp(-1.35,-0.7,f),aRx:l?lerp(-1.35,-0.7,f):-1.35,eL:-0.3,eR:-0.3,aLz:0.15,aRz:-0.15};}
 if(n==='duda'){var w=Math.sin(b*PI*4);s.A={aRx:-2.1,aRz:0.25,eR:-1.0+0.45*w,aLx:-0.3,aLz:-0.2};s.y=0.05*Math.abs(Math.sin(b*PI));s.roll=0.04*Math.sin(b*PI);}
 if(Math.floor(b/4)%2)s.face=(n==='teo'||n==='bia')?'tongue':'happy';return s;}
var JOIN={leo:T.LEO,bia:T.BIA,teo:T.TEO,duda:T.DUDA};
function idleI(n,t){var s={p:SP[n],yaw:YW[n],pose:'none',face:'happy',y:0.05*Math.abs(Math.sin(PI*bt(t)))};
 if(n==='teo'){s.y=-0.32;s.pitch=0.15;s.A={lL:0.05,lR:0.05,aLx:-0.6,aRx:-0.6,eL:-0.6,eR:-0.6};}
 else if(n==='bia')s.A={aLx:-1.2,aRx:-1.2,aLz:-0.55,aRz:0.55,eL:-0.5,eR:-0.5};
 else if(n==='leo')s.A={aRx:-1.5,eR:-0.3,aLx:-0.2};
 else s.A={aRx:-1.3,eR:-1.0,aLx:-0.2};
 s.roll=0.05*Math.sin(PI*bt(t));return s;}
NM.forEach(function(n){var o=trk(K0[n],0);o.go(T.IN,3.2,[SP[n]],YW[n],'run');var j=JOIN[n];
 if(n==='teo')o.c.push(cust(3.2,3.6,function(t,u){var k=ez(u);return {p:SP.teo,yaw:YW.teo,pose:'none',y:-0.32*k,pitch:0.15*k,A:{lL:0.05,lR:0.05},face:'happy'};}));
 o.c.push(cust(n==='teo'?3.6:3.2,j,function(t){var s=idleI(n,t);if(n!=='leo'&&t>T.LEO+0.3)s.face=(Math.floor(bt(t))%4<2)?'happy':'tongue';return s;}));
 o.c.push(cust(j,T.STOP,function(t){var s=play(n,t);if(t>T.HOWL&&t<T.WANT)s.face='tongue';if(t>T.HOWL&&t<T.WANT&&n==='duda')s.face='wow';return s;}));
 o.c.push(cust(T.STOP,T.TCHAN,function(t,u){var s=idleI(n,t);s.face='focus';return s;}));
 o.c.push(cust(T.TCHAN,T.ROW,function(t,u){var s={p:SP[n],yaw:YW[n],pose:n==='teo'?'none':'cheer',face:'happy'};if(n==='teo'){s.y=-0.32*(1-ez(lin(t,T.TCHAN,T.TCHAN+0.4)));s.A={aLx:-2.9,aRx:-2.9,aLz:-0.3,aRz:0.3,lL:0.05,lR:0.05};}return s;}));
 o.t=T.ROW;o.p=SP[n];o.y=YW[n];
 o.go(T.ROW,T.DANCE-0.3,PATH[n],0,'run');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var D1=[0,0.75];
var d=trk([0.2,-5.0],0,{idle:'sit',walk:'drun'});
d.go(0.6,3.3,[[0.4,-2.0],[0.15,0.2],D1],0,'drun');
d.c.push(cust(3.3,T.HOWL,function(t){var b=bt(t);return {p:D1,yaw:0.25*Math.sin(t*0.9),pose:'sit',hx:t>T.LEO?0.12*hitEnv(b):0,tailF:t>T.LEO?BPM/60*PI*2:20,tailA:0.8};}));
d.c.push(cust(T.HOWL,T.WANT,function(t){var u=lin(t,T.HOWL,T.HOWL+0.3);return {p:D1,yaw:0,pose:'sit',hx:-0.85*ez(u)+0.05*Math.sin(t*20),tailF:20,tailA:0.6};}));
d.c.push(cust(T.WANT,T.WANT+0.5,function(t){return {p:D1,yaw:0,pose:'bark'};}));
d.t=T.WANT+0.5;d.p=D1;d.y=0;d.go(T.WANT+0.5,T.TAIL-0.1,[[-0.45,1.6],[-0.3,3.2],DP],0,'drun');
// rabo-baterista: abana forte, bate na frigideira nos tempos
d.c.push(cust(T.TAIL-0.1,T.STOP,function(t){var b=bt(t),w=Math.sin(PI*b);return {p:DP,yaw:0,pose:'stand',hx:-0.15+0.08*Math.abs(w),y:0.04*Math.abs(w),tailF:0,tailA:0,_tail:1.05*w};}));
d.c.push(cust(T.STOP,T.TCHAN,function(t){return {p:DP,yaw:0,pose:'stand',_tail:0};}));
d.c.push(cust(T.TCHAN,T.ROW+0.4,function(t){return {p:DP,yaw:0,pose:'hind',wig:1};}));
d.t=T.ROW+0.4;d.p=DP;d.y=0;d.go(T.ROW+0.4,T.DANCE-0.3,[[-0.1,3.5]],0,'dwalk');d.act(T.DANCE-0.3,END+2,'party');DG=d.c;
EXTRA=function(t){var s=dogState(t);if(s._tail!=null){dog.tail.rotation.y=s._tail;}
 var hit=t>T.TAIL&&t<T.STOP?hitEnv(bt(t)):0;pan.rotation.y=0.25*hit;pan.position.x=FP[0]+0.03*hit;
 pot.position.y=0.75-0.02*(t>T.LEO&&t<T.STOP?hitEnv(bt(t)/2):0);bucket.scale.y=1-0.04*(t>T.TEO&&t<T.STOP?hitEnv(bt(t)*2):0);
 LIDS.forEach(function(l){l.visible=t<T.ROW+0.2;});bottle.visible=t<T.ROW+0.2;spoon.visible=t<T.ROW+0.2;notes(t);};
BURST=[[T.TCHAN,[0,0.6],1.8],[T.DANCE+0.6,[0,1.6],2.2],[T.DANCE+3.0,[0,1.6],2.2]];
BW=[['Vamos fazer uma banda?',1.0,2.8,kp('teo',2.7),1],['Tum! Tum! Panela!',T.LEO+0.4,T.LEO+2.2,kp('leo',2.7),1],['Tchis! Tampa!',T.BIA+0.4,T.BIA+2.2,kp('bia',2.7),1],
 ['Bum-bum! Balde!',T.TEO+0.4,T.TEO+2.2,kp('teo',2.3),1],['Chic-chic! Garrafa!',T.DUDA+0.4,T.DUDA+2.2,kp('duda',2.7),1],['Auuuuu!',T.HOWL+0.2,T.WANT-0.2,dp(1.5),1],
 ['Ele quer tocar também!',T.WANT,T.TAIL+0.3,kp('bia',2.7),1],['Rabo-baterista!',T.TAIL+1.6,T.TAIL+3.4,kp('teo',2.4),1],['TCHAN!',T.TCHAN,T.TCHAN+1.0,kp('leo',3.0,0.5),1],
 ['Que banda!',T.TCHAN+1.0,T.ROW+0.3,kp('duda',3.0),1],['Batuca com a gente!',T.DANCE+0.8,T.DANCE+3.4,kp('bia',2.7),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.65,0,p[1]),V(p[0]+0.65,0,p[1]),V(p[0],h||2.8,p[1])];}
var PALL=[];NM.forEach(function(n){PALL=PALL.concat(PK(SP[n]));});PALL=PALL.concat([V(-0.4,0,D1[1]+0.4),V(0.4,1.2,D1[1]),V(-0.5,0,DP[1]+0.5),V(0.5,0,DP[1]+0.5),V(PP[0]-0.4,0,PP[1]+0.4)]);
var PIN=PALL.concat([V(-3,0,-5.5),V(3,2.8,-5.5)]);
var PR=[];NM.forEach(function(n){PR=PR.concat(PK(ROW[n]));});PR=PR.concat([V(-0.5,0,3.8),V(0.5,1.2,3.5),V(-1.0,0,-0.9),V(1.0,0,-0.9)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.04,t:0.12,b:0.05});};}
var FL=function(){return fit(PR,0,26,44,{l:0.06,t:0.36,b:0.05,low:1});};
SH=[[0,3.3,CA(0,0,40,30,0,3.3,PIN)],[3.3,T.BIA,CA(-28,-18,24,22,3.3,T.BIA,PALL)],[T.BIA,T.TEO,CA(-10,0,22,26,T.BIA,T.TEO,PALL)],[T.TEO,T.DUDA,CA(12,22,30,34,T.TEO,T.DUDA,PALL)],
 [T.DUDA,T.HOWL,CA(28,18,24,20,T.DUDA,T.HOWL,PALL)],[T.HOWL,T.TAIL,CA(0,0,16,20,T.HOWL,T.TAIL,PALL)],[T.TAIL,T.STOP,CA(32,24,26,30,T.TAIL,T.STOP,PALL)],[T.STOP,T.ROW,CA(-10,0,28,30,T.STOP,T.ROW,PALL)],
 [T.ROW,T.DANCE-0.3,CA(0,0,30,26,T.ROW,T.DANCE,PR)],[T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,26,26,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[[T.WANT,'bark'],[T.TCHAN,'tchan'],[T.TCHAN+0.2,'confetti'],[T.DANCE,'confetti']];
