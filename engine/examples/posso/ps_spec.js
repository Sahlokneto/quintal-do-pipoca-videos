// ===== Mamãe, Posso Ir? com o Pipoca — vídeo 95 (marchinha, 130 BPM) =====
makeBubs([['Eu sou a mamãe!',56],['Mamãe, posso ir?',54],['Pode! 3 passos de formiga!',40],['Tic, tic, tic!',60],['Que passinho!',56],
 ['Dois passos de elefante!',40],['TUM! TUM!',80],['Minha vez! Posso ir?',44],['Um pulo de canguru!',44],['Boing!',84],['Au, au?',70],
 ['1 passinho de cachorro!',42],['Isso não é um passinho!',38],['O Pipoca ganhou!',52],['Mamãe, posso dançar?',42],['PODE!',96],['Dança, turma!',56]]);
radio.visible=false;
var T={IN:0.3,R1:4.0,R1C:5.6,R1S:8.0,R2:11.6,R2C:13.0,R2S:15.0,R3:19.0,R3C:20.6,R3S:22.2,R4:24.4,R4C:26.0,R4S:28.0,RUN:29.0,LICK:30.4,NO:30.8,WIN:32.6,ASK:34.6,PODE:36.2,ROW:37.2,DANCE:38.8,WAVE:44.0,END:48.5};
var END=T.END,NM=['leo','bia','teo','duda'];
var LZ=2.6,SP={leo:[-2.1,LZ],duda:[-0.7,LZ],teo:[0.7,LZ]},BP=[0,-3.2],DL=[2.0,LZ];
// linha de largada de giz + círculo da mamãe
(function(){var l=box(5.6,0.02,0.14,0xffffff);l.position.set(0,0.07,LZ+0.55);l.castShadow=false;scene.add(l);
 var r=new THREE.Mesh(new THREE.RingGeometry(0.75,0.88,32),new THREE.MeshBasicMaterial({color:0xffffff}));r.rotation.x=-PI/2;r.position.set(BP[0],0.07,BP[1]);scene.add(r);
 // florzinhas de enfeite nas laterais
 for(var i=0;i<8;i++){var f=new THREE.Group();f.position.set((i%2?-1:1)*(3.6+0.3*Math.sin(i*1.7)),0,-3.4+i*0.95);scene.add(f);
  var st=box(0.06,0.35,0.06,0x2f9e5b);st.position.y=0.17;f.add(st);var fl=box(0.24,0.08,0.24,[0xff5d8f,0xffd23f,0xffffff,0xc39bff][i%4]);fl.position.y=0.38;f.add(fl);}})();
// ----- passos -----
// estilo: 'ant' (formiguinha), 'ele' (elefante), 'roo' (canguru)
function steps(t0,dur,k,p0,dz,sty){return cust(t0,t0+k*dur,function(t){var u=(t-t0)/dur,i=Math.min(Math.floor(u),k-1),f=clamp(u-i,0,1),lift=Math.sin(PI*f),alt=i%2;
 var z=p0[1]-dz*(i+ez(f)),s={p:[p0[0],z],yaw:PI,pose:'none',face:'focus'};
 if(sty==='ant'){s.A={lL:alt?0:-0.45*lift,lR:alt?-0.45*lift:0,aLx:-1.1,aRx:-1.1,eL:-1.7,eR:-1.7,aLz:0.1,aRz:-0.1};s.pitch=0.12;s.y=0.03*lift;s.face='tongue';}
 if(sty==='ele'){s.A={lL:alt?0:-1.05*lift,lR:alt?-1.05*lift:0,aRx:-1.0+0.35*Math.sin(t*5),eR:-0.15,aLx:-0.15,aLz:-0.3};s.pitch=0.22;s.y=0.14*lift;s.roll=(alt?1:-1)*0.12*lift;s.face=f>0.85?'wow':'happy';}
 if(sty==='roo'){s.A={lL:-0.55*lift,lR:-0.55*lift,aLx:-1.45,aRx:-1.45,eL:-1.5,eR:-1.5};s.y=1.35*lift;s.pitch=0.15*Math.sin(2*PI*f);s.face=lift>0.5?'wow':'happy';}
 return s;});}
function ask(p,y){return function(t){return {p:p,yaw:y,pose:'none',face:'happy',A:{aRx:-2.7,aRz:0.15+0.1*Math.sin(t*8),eR:-0.2,aLx:-0.15},y:0.04*Math.abs(Math.sin(t*6))};};}
function waitP(p,y,face){return function(t){return {p:p,yaw:y,pose:'stand',face:face||'happy'};};}
function laughP(p,y){return function(t){return {p:p,yaw:y,pose:'laugh',face:'tongue'};};}
// posições depois dos passos
var LEO2=[-2.1,LZ-3*0.27],DUD2=[-0.7,LZ-2*0.95],TEO2=[0.7,LZ-1.45];
var ROW={leo:[-2.2,-0.6],duda:[-0.75,-0.6],teo:[0.75,-0.6],bia:[2.2,-0.6]},DF=[0,0.9];
// ----- Léo -----
var o=trk([-3.4,4.2],0);o.go(T.IN,3.2,[[-2.8,3.6],SP.leo],PI,'run');o.wait(T.R1);
o.c.push(cust(T.R1,T.R1C,ask(SP.leo,PI)));o.t=T.R1C;o.wait(T.R1S);
o.c.push(steps(T.R1S,0.85,3,SP.leo,0.27,'ant'));o.t=T.R1S+2.55;o.p=LEO2;o.y=PI;
o.c.push(cust(o.t,T.R2C,waitP(LEO2,PI,'happy')));o.t=T.R2C;
o.c.push(cust(T.R2C,T.R3,function(t){var s=waitP(LEO2,PI,'wow')(t);if(t>T.R2S&&t<T.R2S+3.4){var k=(t-T.R2S)%1.7;s.y=k>1.5?0.12*Math.sin(PI*(k-1.5)/0.2):0;}return s;}));o.t=T.R3;
o.c.push(cust(T.R3,T.R4,waitP(LEO2,PI,'happy')));o.t=T.R4;
o.c.push(cust(T.R4,T.NO,function(t){return waitP(LEO2,PI,t>T.RUN?'wow':'happy')(t);}));o.t=T.NO;
o.c.push(cust(T.NO,T.ASK,laughP(LEO2,PI)));o.t=T.ASK;
o.c.push(cust(T.ASK,T.PODE,ask(LEO2,PI)));o.t=T.PODE;
o.c.push(cust(T.PODE,T.ROW,function(t){return {p:LEO2,yaw:PI,pose:'cheer',face:'happy'};}));o.t=T.ROW;
o.go(T.ROW,T.DANCE-0.3,[ROW.leo],0,'run');TL.leo=kidEnd(o,'leo',T.DANCE,T.WAVE,END);
// ----- Duda -----
o=trk([-1.2,4.9],0);o.go(T.IN+0.3,3.4,[[-0.9,4.0],SP.duda],PI,'run');o.wait(T.R1S);
o.c.push(cust(T.R1S,T.R2,function(t){return {p:SP.duda,yaw:PI,pose:t>T.R1S+1.2?'laugh':'stand',face:t>T.R1S+1.2?'tongue':'happy'};}));o.t=T.R2;
o.c.push(cust(T.R2,T.R2C,ask(SP.duda,PI)));o.t=T.R2C;o.wait(T.R2S);
o.c.push(steps(T.R2S,1.7,2,SP.duda,0.95,'ele'));o.t=T.R2S+3.4;o.p=DUD2;o.y=PI;
o.c.push(cust(o.t,T.R3,function(t){return {p:DUD2,yaw:PI,pose:'cheer',face:'happy'};}));o.t=T.R3;
o.c.push(cust(T.R3,T.NO,function(t){return waitP(DUD2,PI,t>T.RUN?'wow':'happy')(t);}));o.t=T.NO;
o.c.push(cust(T.NO,T.WIN,function(t){return {p:DUD2,yaw:PI,pose:'none',face:'wow',A:{aLx:-1.6,aRx:-1.6,aLz:-0.5,aRz:0.5,eL:-0.4,eR:-0.4}};}));o.t=T.WIN;
o.c.push(cust(T.WIN,T.ROW,laughP(DUD2,PI)));o.t=T.ROW;
o.go(T.ROW,T.DANCE-0.3,[ROW.duda],0,'run');TL.duda=kidEnd(o,'duda',T.DANCE,T.WAVE,END);
// ----- Teo -----
o=trk([1.6,4.9],0);o.go(T.IN+0.15,3.3,[[1.0,4.0],SP.teo],PI,'run');o.wait(T.R1S);
o.c.push(cust(T.R1S,T.R3,function(t){var l=t>T.R1S+1.0&&t<T.R2;return {p:SP.teo,yaw:PI,pose:l?'laugh':'stand',face:l?'tongue':(t>T.R2S&&t<T.R2S+3.4?'wow':'happy')};}));o.t=T.R3;
o.c.push(cust(T.R3,T.R3C,ask(SP.teo,PI)));o.t=T.R3C;o.wait(T.R3S);
o.c.push(steps(T.R3S,1.4,1,SP.teo,1.45,'roo'));o.t=T.R3S+1.4;o.p=TEO2;o.y=PI;
o.c.push(cust(o.t,T.R4,function(t){return {p:TEO2,yaw:PI,pose:'cheer',face:'happy'};}));o.t=T.R4;
o.c.push(cust(T.R4,T.NO,function(t){return waitP(TEO2,PI,t>T.RUN?'wow':'happy')(t);}));o.t=T.NO;
o.c.push(cust(T.NO,T.ROW,laughP(TEO2,PI)));o.t=T.ROW;
o.go(T.ROW,T.DANCE-0.3,[ROW.teo],0,'run');TL.teo=kidEnd(o,'teo',T.DANCE,T.WAVE,END);
// ----- Bia (mamãe) -----
function point(n){return function(t){var s=n?SP[n]:DL;var y=yawTo(BP,n==='dog'||!n?DL:SP[n]);return {p:BP,yaw:y,pose:'none',face:'happy',A:{aRx:-1.55,eR:-0.05,aRz:-0.05,aLx:-0.1},y:0.03*Math.abs(Math.sin(t*7))};};}
o=trk([1.6,-4.4],0);o.go(T.IN,3.0,[[0.8,-3.9],BP],0,'walk');
o.c.push(cust(3.0,T.R1C,function(t){return {p:BP,yaw:0,pose:t<3.6?'cheer':'stand',face:'happy'};}));o.t=T.R1C;
o.c.push(cust(T.R1C,T.R1C+2.2,point('leo')));o.t=T.R1C+2.2;
o.c.push(cust(o.t,T.R2C,function(t){return {p:BP,yaw:0,pose:t>T.R1S+0.6?'clap':'stand',face:'happy'};}));o.t=T.R2C;
o.c.push(cust(T.R2C,T.R2C+2.0,point('duda')));o.t=T.R2C+2.0;
o.c.push(cust(o.t,T.R3C,function(t){var s={p:BP,yaw:0,pose:'stand',face:'happy'};if(t>T.R2S&&t<T.R2S+3.4){s.face='wow';var k=(t-T.R2S)%1.7;s.y=k>1.5?0.12*Math.sin(PI*(k-1.5)/0.2):0;}return s;}));o.t=T.R3C;
o.c.push(cust(T.R3C,T.R3C+1.8,point('teo')));o.t=T.R3C+1.8;
o.c.push(cust(o.t,T.R4C,function(t){return {p:BP,yaw:0,pose:t>T.R3S+1.3?'clap':'stand',face:'happy'};}));o.t=T.R4C;
o.c.push(cust(T.R4C,T.R4C+2.0,function(t){var s=point(null)(t);s.face='focus';s.A.hz=0.15;return s;}));o.t=T.R4C+2.0;
o.c.push(cust(o.t,T.LICK,function(t){return {p:BP,yaw:0,pose:'none',face:t>T.RUN+0.6?'wow':'happy',A:{aLx:-1.5,aRx:-1.5,aLz:-0.4,aRz:0.4,eL:-0.6,eR:-0.6}};}));o.t=T.LICK;
var BS=[0,-3.45];
o.c.push(cust(T.LICK,T.LICK+0.5,function(t,u){var k=ez(u);return {p:L2(BP,BS,k),yaw:0,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,pitch:-0.25*Math.sin(PI*u),face:'wow',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-1.8*k,aRx:-1.8*k}};}));
o.c.push(cust(T.LICK+0.5,T.ASK+0.6,function(t){return {p:BS,yaw:0,pose:'sitg',face:'tongue',roll:0.06*Math.sin(t*13),A:{aLx:-1.6,aRx:-1.6,aLz:-0.3,aRz:0.3,eL:-0.9,eR:-0.9}};}));
o.c.push(cust(T.ASK+0.6,T.PODE,function(t,u){var k=1-ez(u);return {p:BS,yaw:0,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'happy',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-2.6,aRx:-2.6,aLz:-0.4,aRz:0.4}};}));
o.c.push(cust(T.PODE,T.ROW,function(t){return {p:BS,yaw:0,pose:'cheer',face:'happy'};}));o.t=T.ROW;o.p=BS;o.y=0;
o.go(T.ROW,T.DANCE-0.3,[[1.5,-2.1],ROW.bia],0,'run');TL.bia=kidEnd(o,'bia',T.DANCE,T.WAVE,END);
// ----- Pipoca -----
var DS=[0.05,-2.2];
var d=trk([3.4,3.0],0,{idle:'sit',walk:'drun'});
d.go(0.9,3.6,[[3.1,3.6],[2.6,4.4]],0,'drun');
d.c.push(cust(3.6,T.R4,function(t){return {p:[2.6,4.4],yaw:0.3*Math.sin(t*0.8),pose:'sit',tailF:20};}));d.t=T.R4;d.p=[2.6,4.4];d.y=0;
d.go(T.R4,T.R4+0.9,[DL],PI,'dwalk');
d.c.push(cust(T.R4+0.9,T.R4S,function(t){var b=t>T.R4+1.0&&t<T.R4C;return {p:DL,yaw:PI,pose:b?'bark':'sit',tailF:24};}));d.t=T.R4S;
d.c.push(cust(T.R4S,T.R4S+0.6,function(t,u){return {p:[DL[0],LZ-0.3*ez(u)],yaw:PI,pose:'dwalk',tailF:30};}));
var DL2=[DL[0],LZ-0.3];
d.c.push(cust(T.R4S+0.6,T.RUN,function(t){return {p:DL2,yaw:PI,pose:'stand',tailF:34,tailA:0.9,hx:-0.1};}));d.t=T.RUN;d.p=DL2;d.y=PI;
d.c.push(mv(T.RUN,T.LICK,[DL2,[1.5,0.2],[0.6,-1.4],DS],'drun',{tailF:40}));d.t=T.LICK;d.p=DS;
var DB=[1.05,-3.1];d.c.push(cust(T.LICK,T.NO+0.9,function(t,u){var k=Math.min(1,(t-T.LICK)/0.4);return {p:DS,yaw:PI,pose:'hind',lift:k,wig:1,tailF:40};}));
d.c.push(cust(T.NO+0.9,T.NO+1.7,function(t,u){var k=ez(u);return {p:L2(DS,DB,k),yaw:lerpAng(PI,2.5,k),pose:'dwalk',tailF:30};}));
d.c.push(cust(T.NO+1.7,T.ROW+0.5,function(t){return {p:DB,yaw:2.5,pose:t>T.WIN&&t<T.WIN+1.2?'bark':'sit',tailF:30};}));d.t=T.ROW+0.5;d.p=DB;d.y=2.5;
d.go(T.ROW+0.5,T.DANCE-0.2,[[0.3,-1.6],[0,DF[1]]],0,'drun');d.act(T.DANCE-0.2,END+2,'party');DG=d.c;
BURST=[[T.PODE,[0,0.5],1.8],[T.DANCE+0.5,[0,1.0],2.2],[T.DANCE+3.0,[0,1.0],2.2]];
BW=[['Eu sou a mamãe!',1.2,3.7,kp('bia',2.7),1],
 ['Mamãe, posso ir?',T.R1+0.1,T.R1C,kp('leo',2.8),1],['Pode! 3 passos de formiga!',T.R1C,T.R1S,kp('bia',2.8),1],['Tic, tic, tic!',T.R1S+0.3,T.R1S+2.4,kp('leo',2.6),1],['Que passinho!',T.R1S+2.6,T.R2,kp('teo',2.7),1],
 ['Mamãe, posso ir?',T.R2+0.1,T.R2C,kp('duda',2.8),1],['Dois passos de elefante!',T.R2C,T.R2S,kp('bia',2.8),1],['TUM! TUM!',T.R2S+1.2,T.R2S+3.4,kp('duda',2.5),1],
 ['Minha vez! Posso ir?',T.R3+0.1,T.R3C,kp('teo',2.8),1],['Um pulo de canguru!',T.R3C,T.R3S,kp('bia',2.8),1],['Boing!',T.R3S+0.4,T.R3S+1.8,kp('teo',2.6),1],
 ['Au, au?',T.R4+1.0,T.R4C,dp(1.5),1],['1 passinho de cachorro!',T.R4C,T.R4S,kp('bia',2.8),1],
 ['Isso não é um passinho!',T.NO,T.WIN,kp('duda',2.8),1],['O Pipoca ganhou!',T.WIN,T.ASK,kp('bia',1.9),1],['Mamãe, posso dançar?',T.ASK,T.PODE,kp('leo',2.8),1],['PODE!',T.PODE,T.ROW,kp('bia',2.8),1],
 ['Dança, turma!',T.DANCE+0.6,T.DANCE+3.0,kp('duda',2.8),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.65,0,p[1]-0.45),V(p[0]+0.65,0,p[1]+0.45),V(p[0]-0.65,0,p[1]+0.45),V(p[0]+0.65,0,p[1]-0.45),V(p[0],h||2.9,p[1])];}
var PALL=[].concat(PK(SP.leo),PK(SP.duda),PK(SP.teo),PK(BP),PK(LEO2),PK(DUD2),[V(DL[0]-0.4,0,DL[1]+0.5),V(DL[0]+0.5,1.2,DL[1])]);
var PIN=PALL.concat([V(-4.2,0,4.2),V(-4.2,2.9,4.2),V(1.6,0,5.4),V(3.4,0,3.0),V(2.6,0,4.9)]);
var PJ=PALL.concat([V(0.7,4.4,LZ-0.7)]);
var PR=[].concat(PK(ROW.leo),PK(ROW.duda),PK(ROW.teo),PK(ROW.bia),[V(-0.5,0,DF[1]+0.5),V(0.5,1.2,DF[1])]);
var PL=[].concat(PK(BS,2.0),[V(DS[0]-0.5,0,DS[1]+0.6),V(DS[0]+0.5,2.4,DS[1]),V(DS[0]-0.5,2.4,DS[1]+0.6),V(-1.2,0,-3.6),V(1.2,0,-3.6)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.06,t:0.12,b:0.07});};}
function shake(f){return function(t){var c=f(t);if(t>T.R2S&&t<T.R2S+3.6){var k=(t-T.R2S)%1.7;if(k>1.5){var a=0.08*Math.sin(PI*(k-1.5)/0.2)*Math.sin(t*90);c={pos:[c.pos[0]+a,c.pos[1]+a,c.pos[2]],look:c.look,fov:c.fov};}}return c;};}
var FL=function(){return fit(PR,0,26,44,{l:0.06,t:0.36,b:0.05,low:1});};
SH=[[0,T.R1,CA(15,0,34,30,0,T.R1,PIN)],[T.R1,T.R1S,CA(195,182,38,40,T.R1,T.R1S,PALL)],[T.R1S,T.R2,CA(212,200,42,40,T.R1S,T.R2,PALL)],
 [T.R2,T.R2S,CA(160,152,38,38,T.R2,T.R2S,PALL)],[T.R2S,T.R3,shake(CA(150,140,40,44,T.R2S,T.R3,PALL))],
 [T.R3,T.R3S,CA(200,190,34,32,T.R3,T.R3S,PJ)],[T.R3S,T.R4,CA(225,215,24,26,T.R3S,T.R4,PJ)],
 [T.R4,T.RUN,CA(170,180,40,42,T.R4,T.RUN,PALL)],[T.RUN,T.NO,CA(180,168,42,38,T.RUN,T.NO,PALL)],[T.NO,T.WIN,CA(200,195,38,38,T.NO,T.WIN,PALL)],
 [T.WIN,T.ASK,CA(160,160,36,38,T.WIN,T.ASK,PALL)],[T.ASK,T.ROW,CA(190,180,40,40,T.ASK,T.ROW,PALL)],
 [T.ROW,T.DANCE-0.3,CA(0,0,30,26,T.ROW,T.DANCE,PR)],[T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,26,26,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[[T.RUN,'whoosh'],[T.LICK,'bark'],[T.PODE,'tchan'],[T.PODE+0.2,'confetti'],[T.DANCE,'confetti']];
