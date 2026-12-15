// ===== Desenho com Giz com o Pipoca — vídeo 93 (ciranda, 95 BPM) =====
makeBubs([['Giz colorido!',56],['Um solzão!',62],['Uma flor!',70],['Minha casa!',60],['Arco-íris!',62],['Atchim!',80],['Pipoca! As patinhas!',38],
 ['Tive uma ideia!',52],['Fica paradinho!',48],['Um Pipoca de giz!',44],['Desenha com a gente!',40]]);
radio.visible=false;
var T={IN:0.3,KNEEL:3.6,DRAW:4.2,DREND:15.0,SNIFF:15.4,SNEEZE:16.0,PAWS:16.8,LIE:19.8,IDEA:21.0,TRACE:22.6,TREND:27.0,JUMP:27.6,YAY:28.6,ROW:29.8,DANCE:31.2,WAVE:39.4,END:44};
var END=T.END,NM=['leo','bia','teo','duda'];
var DC={leo:[-1.7,-1.7],bia:[1.7,-1.7],teo:[-1.7,1.9],duda:[1.7,1.9]};
var KP={};NM.forEach(function(n){KP[n]=[DC[n][0],DC[n][1]-1.25];});
var KY=-0.32,GY=0.1;
// ----- traços de giz (InstancedMesh revelado aos poucos) -----
var STR=[];var _m4=new THREE.Matrix4();
function stroke(pts,color,t0,t1,sz){var g=new THREE.BoxGeometry(sz||0.09,0.012,sz||0.09),m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:col(color),roughness:0.95}),pts.length);
 pts.forEach(function(p,i){_m4.makeTranslation(p[0],GY+(i%3)*0.001,p[1]);m.setMatrixAt(i,_m4);});m.castShadow=false;m.receiveShadow=true;scene.add(m);STR.push({m:m,n:pts.length,t0:t0,t1:t1});return m;}
function arc(cx,cz,r,a0,a1,step){var o=[],n=Math.max(2,Math.ceil(Math.abs(a1-a0)*r/(step||0.06)));for(var i=0;i<=n;i++){var a=lerp(a0,a1,i/n);o.push([cx+Math.cos(a)*r,cz+Math.sin(a)*r]);}return o;}
function line(a,b,step){var o=[],L=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(L/(step||0.06)));for(var i=0;i<=n;i++)o.push(L2(a,b,i/n));return o;}
function poly(P,step){var o=[];for(var i=1;i<P.length;i++)o=o.concat(line(P[i-1],P[i],step));return o;}
function fill(cx,cz,r){var o=[];for(var x=-r;x<=r;x+=0.08)for(var z=-r;z<=r;z+=0.08)if(x*x+z*z<=r*r)o.push([cx+x,cz+z]);return o;}
// sol do Léo (z cresce para a câmera; desenho "de pé" para quem olha da câmera)
(function(){var c=DC.leo;stroke(arc(c[0],c[1],0.42,0,2*PI),0xffd23f,4.4,7.0);var R=[];for(var k=0;k<8;k++){var a=k*PI/4;R=R.concat(line([c[0]+Math.cos(a)*0.55,c[1]+Math.sin(a)*0.55],[c[0]+Math.cos(a)*0.85,c[1]+Math.sin(a)*0.85]));}
 stroke(R,0xff9f1c,7.0,10.2);stroke(fill(c[0],c[1],0.32),0xffe680,10.2,13.6,0.1);})();
// flor da Bia
(function(){var c=DC.bia,fc=[c[0],c[1]-0.2];var P=[];for(var k=0;k<5;k++){var a=k*2*PI/5-PI/2;P=P.concat(arc(fc[0]+Math.cos(a)*0.3,fc[1]+Math.sin(a)*0.3,0.2,0,2*PI));}
 stroke(line([fc[0],fc[1]+0.3],[fc[0],c[1]+0.8]),0x3ccf6e,4.4,6.0);stroke(P,0xff6fa3,6.0,11.4);stroke(fill(fc[0],fc[1],0.15),0xffd23f,11.4,12.6);
 stroke(arc(fc[0]+0.22,c[1]+0.6,0.14,0,2*PI).concat(arc(fc[0]-0.22,c[1]+0.45,0.14,0,2*PI)),0x3ccf6e,12.6,14.4);})();
// casa do Teo
(function(){var c=DC.teo,x0=c[0]-0.55,x1=c[0]+0.55,zb=c[1]+0.6,zt=c[1]-0.15;
 stroke(poly([[x0,zt],[x0,zb],[x1,zb],[x1,zt],[x0,zt]]),0xffffff,4.4,8.0);stroke(poly([[x0-0.12,zt],[c[0],c[1]-0.85],[x1+0.12,zt]]),0xff5d5d,8.0,10.4);
 stroke(poly([[c[0]-0.15,zb],[c[0]-0.15,zb-0.4],[c[0]+0.15,zb-0.4],[c[0]+0.15,zb]]),0x7aa7ff,10.4,12.2);stroke(poly([[x0+0.12,zt+0.12],[x0+0.32,zt+0.12],[x0+0.32,zt+0.3],[x0+0.12,zt+0.3],[x0+0.12,zt+0.12]]),0x7aa7ff,12.2,14.0);})();
// arco-íris da Duda
(function(){var c=DC.duda;[[0.75,0xff5d5d],[0.62,0xff9f1c],[0.49,0xffd23f],[0.36,0x3ccf6e],[0.23,0x7aa7ff]].forEach(function(r,i){stroke(arc(c[0],c[1]+0.4,r[0],PI,2*PI),r[1],4.4+i*2.0,6.3+i*2.0);});})();
// patinhas coloridas
var PAWC=[0xff6fa3,0x7aa7ff,0xffd23f,0x3ccf6e,0xff9f1c];
var PPATH=[[0.4,-0.6],[1.1,-1.2],[1.7,-1.5],[1.4,-0.2],[0,0.5],[-1.3,1.4],[-1.7,1.6],[-0.8,0.4],[0,0.15]];
// caixa de giz
var gbox=new THREE.Group();gbox.position.set(0,0,-0.5);scene.add(gbox);
(function(){var b=box(0.6,0.22,0.4,0x8f5bd6);b.position.y=0.11;gbox.add(b);[0xff6fa3,0x7aa7ff,0xffd23f,0x3ccf6e,0xffffff].forEach(function(c,i){var s=box(0.07,0.2,0.07,c);s.position.set(-0.2+i*0.1,0.27,0);gbox.add(s);});})();
// giz na mão de cada um
var CHK={},CHC={leo:0xffd23f,bia:0xff6fa3,teo:0xffffff,duda:0x7aa7ff};
NM.forEach(function(n){var s=box(0.12,0.35,0.12,CHC[n]);s.position.set(0,-0.8,0.12);KIDS[n].aR.e.add(s);s.visible=false;CHK[n]=s;});
// pó do espirro
var DUST=[];for(var i=0;i<60;i++){var m=box(0.08,0.08,0.08,PAWC[i%5]);m.castShadow=false;m.visible=false;scene.add(m);DUST.push(m);}
function dust(t){var ct=t-T.SNEEZE;DUST.forEach(function(m,i){m.visible=false;if(ct<0||ct>1.4)return;var a=i*2.399,v=0.5+(i%5)*0.25,vy=1.6+(i%4)*0.5;var y=0.5+vy*ct-3*ct*ct;if(y<0.1)return;
 m.visible=true;m.position.set(Math.cos(a)*v*ct,y,-0.5+Math.sin(a)*v*ct);m.scale.setScalar(clamp((1.4-ct)/0.4,0.05,1));});}
// ----- crianças -----
var K0={leo:[-3.4,-4.4],bia:[3.4,-4.4],teo:[-4.2,0.6],duda:[4.2,0.6]};
var ROW={leo:[-2.1,2.6],bia:[-0.8,2.7],teo:[0.8,2.7],duda:[2.1,2.6]};
var RING={leo:[-1.6,-0.5],bia:[1.6,-0.5],teo:[-1.6,0.9],duda:[1.6,0.9]};
function kneel(p,yaw,t,drawing,face){var s=drawing?Math.sin(t*7):0,c=drawing?Math.cos(t*5):0;
 return {p:p,yaw:yaw,pose:'none',y:KY,pitch:drawing?0.42:0.15,face:face||(drawing?'focus':'happy'),A:{lL:0.05,lR:0.05,aLx:-0.5,aRx:drawing?-0.95+0.15*s:-0.5,aRz:drawing?-0.1+0.2*c:-0.15,aLz:0.15,eL:-0.6,eR:drawing?-0.3:-0.6}};}
NM.forEach(function(n){var o=trk(K0[n],yawTo(K0[n],KP[n]));o.go(T.IN,T.KNEEL-0.5,[KP[n]],0,'run');
 o.act(T.KNEEL-0.5,T.KNEEL,n==='bia'?'cheer':'clap');
 o.c.push(cust(T.KNEEL,T.DRAW,function(t,u){var k=ez(u);return {p:KP[n],yaw:0,pose:'none',y:KY*k,pitch:0.15*k,A:{lL:0.05,lR:0.05,aLx:-0.5*k,aRx:-0.5*k},face:'happy'};}));
 var say={leo:6.0,bia:8.4,teo:10.8,duda:13.2}[n];
 o.c.push(cust(T.DRAW,T.SNIFF,function(t){var talk=t>say&&t<say+1.3;return kneel(KP[n],0,t,!talk&&t<T.DREND,talk?'tongue':null);}));
 o.c.push(cust(T.SNIFF,T.PAWS+0.3,function(t){return kneel(KP[n],0,t,false,t>T.SNEEZE?'wow':'search');}));
 o.c.push(cust(T.PAWS+0.3,T.LIE+0.4,function(t){var d=dog.root.position,y=Math.atan2(d.x-KP[n][0],d.z-KP[n][1]);return ext(kneel(KP[n],clamp(y,-1.2,1.2),t,false,'wow'),{A:{lL:0.05,lR:0.05,aLx:-2.2,aRx:-2.2,aLz:-0.4,aRz:0.4,eL:-0.3,eR:-0.3}});}));
 o.c.push(cust(T.LIE+0.4,T.IDEA+0.6,function(t){return kneel(KP[n],0,t,false,n==='teo'&&t>T.IDEA?'tongue':'happy');}));
 o.c.push(cust(T.IDEA+0.6,T.IDEA+1.0,function(t,u){var k=1-ez(u);return {p:KP[n],yaw:0,pose:'none',y:KY*k,pitch:0.15*k,A:{lL:0.05,lR:0.05},face:'happy'};}));
 o.t=T.IDEA+1.0;o.p=KP[n];o.y=0;
 var R=RING[n],yR=R[0]<0?PI/2:-PI/2;o.go(T.IDEA+1.0,T.TRACE-0.1,[R],yR,'walk');
 o.c.push(cust(T.TRACE-0.1,T.TRACE+0.3,function(t,u){var k=ez(u);return {p:R,yaw:yR,pose:'none',y:KY*k,pitch:0.15*k,A:{lL:0.05,lR:0.05},face:'happy'};}));
 o.c.push(cust(T.TRACE+0.3,T.JUMP,function(t){var k=kneel(R,yR,t,t<T.TREND,t<T.TREND?null:'tongue');k.pitch*=0.75;return k;}));
 o.c.push(cust(T.JUMP,T.JUMP+0.4,function(t,u){var k=1-ez(u);return {p:R,yaw:yR,pose:'none',y:KY*k,pitch:0.15*k,A:{lL:0.05,lR:0.05},face:'wow'};}));
 o.t=T.JUMP+0.4;o.p=R;o.y=yR;o.act(T.JUMP+0.4,T.YAY,'none',{face:'wow',A:{aLx:-2.4,aRx:-2.4,aLz:-0.5,aRz:0.5}});o.act(T.YAY,T.ROW-0.2,'cheer');
 o.go(T.ROW-0.2,T.DANCE-0.4,[ROW[n]],0,'walk');
 TL[n]=kidEnd(o,n,T.DANCE,T.WAVE,END);});
// ----- Pipoca -----
var D0=[0.15,0.75];
var d=trk([0.1,-5.0],0,{idle:'sit',walk:'dwalk'});
d.go(1.0,3.0,[[0.8,-1.2],D0],PI,'drun');d.act(3.0,4.6,'bark');d.act(4.6,T.SNIFF-1.2,'sit');
d.go(T.SNIFF-1.2,T.SNIFF,[[0.35,-0.15]],PI*0.85,'dwalk');
d.act(T.SNIFF,T.SNEEZE,'sniff');
d.c.push(cust(T.SNEEZE,T.PAWS,function(t,u){return {p:[0.35,-0.15],yaw:PI*0.85,pose:'stand',hx:-0.5*bump(t,T.SNEEZE,T.SNEEZE+0.35),y:0.1*bump(t,T.SNEEZE,T.SNEEZE+0.3),tailF:30,tailA:1.0};}));
d.t=T.PAWS;d.p=[0.35,-0.15];d.y=PI*0.85;
d.go(T.PAWS,T.LIE-0.4,PPATH,0,'dwalk',{tailF:30,tailA:1.0});
var LIEP=[0,0.15];
d.c.push(cust(T.LIE-0.4,T.LIE,function(t,u){var k=ez(u);return {p:LIEP,yaw:0,pose:'stand',y:-0.22*k,legs:[-1.4*k,-1.4*k,1.4*k,1.4*k],tailA:0.5};}));
d.c.push(cust(T.LIE,T.JUMP,function(t){return {p:LIEP,yaw:0,pose:'stand',y:-0.22,legs:[-1.4,-1.4,1.4,1.4],hx:-0.1+0.05*Math.sin(t*2),tailA:t>T.TREND?0.8:0.25,tailF:t>T.TREND?30:8};}));
var JP=[0,-1.3];
d.c.push(cust(T.JUMP,T.JUMP+0.6,function(t,u){return {p:L2(LIEP,JP,ez(u)),yaw:PI,pose:'stand',y:-0.22*(1-u)+0.9*Math.sin(PI*u),legs:[-0.8,-0.8,0.8,0.8],tailF:30,tailA:1.2};}));
d.c.push(cust(T.JUMP+0.6,T.YAY+0.2,function(t,u){return {p:JP,yaw:lerpAng(PI,0,ez(u)),pose:'stand',tailF:30,tailA:1.1};}));
d.t=T.YAY+0.2;d.p=JP;d.y=0;d.act(T.YAY+0.2,T.ROW,'hind',{wig:1});d.go(T.ROW,T.DANCE-0.4,[[0,3.55]],0,'dwalk');d.act(T.DANCE-0.4,END+2,'party');DG=d.c;
// patinhas: aparecem por onde o Pipoca passou entre PAWS e LIE
var PAWS=[];(function(){var L=[0];for(var i=1;i<PPATH.length;i++)L.push(L[i-1]+Math.hypot(PPATH[i][0]-PPATH[i-1][0],PPATH[i][1]-PPATH[i-1][1]));var tot=L[L.length-1],np=Math.floor(tot/0.32);
 for(var k=1;k<np;k++){var dd=k*tot/np,i=1;while(L[i]<dd)i++;var w=(dd-L[i-1])/(L[i]-L[i-1]),p=L2(PPATH[i-1],PPATH[i],w),a=Math.atan2(PPATH[i][0]-PPATH[i-1][0],PPATH[i][1]-PPATH[i-1][1]),sd=(k%2?1:-1)*0.12;
  var g=new THREE.Group();g.position.set(p[0]+Math.cos(a)*sd,GY+0.004,p[1]-Math.sin(a)*sd);g.rotation.y=a;var c=PAWC[k%5];
  var pad=box(0.15,0.012,0.13,c);g.add(pad);[-0.07,0,0.07].forEach(function(x){var q=box(0.055,0.012,0.055,c);q.position.set(x,0,0.11);g.add(q);});g.castShadow=false;g.visible=false;scene.add(g);
  PAWS.push({g:g,t:lerp(T.PAWS+0.2,T.LIE-0.5,dd/tot)});}})();
// contorno do Pipoca deitado (visto de cima)
(function(){var S=[{e:[0,0,0.32,0.55]},{e:[0,0.62,0.27,0.27]},{e:[0,-0.75,0.08,0.25]},{r:[-0.16,0.95,0.13,0.4]},{r:[0.16,0.95,0.13,0.4]},{r:[-0.16,-0.75,0.13,0.4]},{r:[0.16,-0.75,0.13,0.4]},{e:[-0.3,0.6,0.12,0.18]},{e:[0.3,0.6,0.12,0.18]}];
 function inside(x,z){return S.some(function(s){if(s.e){var q=s.e,a=(x-q[0])/q[2],b=(z-q[1])/q[3];return a*a+b*b<=1;}var r=s.r;return Math.abs(x-r[0])<=r[2]/2+0.02&&Math.abs(z-r[1])<=r[3]/2+0.02;});}
 var P=[];for(var k=0;k<=150;k++){var a=k/150*2*PI,r=2.0;while(r>0&&!inside(Math.sin(a)*r,Math.cos(a)*r))r-=0.01;r+=0.12;P.push([LIEP[0]+Math.sin(a)*r,LIEP[1]+Math.cos(a)*r]);}
 var Q=[];for(var i=1;i<P.length;i++)Q=Q.concat(line(P[i-1],P[i],0.05));stroke(Q,0xffffff,T.TRACE+0.4,T.TREND);
 // carinha sorrindo dentro do contorno da cabeça
 stroke(arc(LIEP[0],LIEP[1]+0.62,0.13,0.3,PI-0.3,0.04),0xff6fa3,T.JUMP+0.5,T.JUMP+1.1);
 stroke([[LIEP[0]-0.1,LIEP[1]+0.55],[LIEP[0]+0.1,LIEP[1]+0.55]],0x7aa7ff,T.JUMP+0.5,T.JUMP+0.6,0.1);})();
EXTRA=function(t){STR.forEach(function(s){s.m.count=Math.floor(s.n*clamp((t-s.t0)/(s.t1-s.t0),0,1));s.m.visible=s.m.count>0;});
 PAWS.forEach(function(p){p.g.visible=t>=p.t;});dust(t);
 NM.forEach(function(n){CHK[n].visible=(t>T.KNEEL&&t<T.SNIFF)||(t>T.TRACE&&t<T.JUMP);});
 gbox.rotation.z=t>T.SNEEZE?-ez(lin(t,T.SNEEZE,T.SNEEZE+0.3))*0.0:0;};
BURST=[[T.YAY,[0,-1.6],1.4],[T.DANCE+0.6,[0,1.8],2.2],[T.DANCE+3.0,[0,1.8],2.2]];
BW=[['Giz colorido!',2.0,3.4,kp('bia',2.6),1],['Um solzão!',6.0,7.3,kp('leo',2.2),1],['Uma flor!',8.4,9.7,kp('bia',2.2),1],['Minha casa!',10.8,12.1,kp('teo',2.2),1],
 ['Arco-íris!',13.2,14.5,kp('duda',2.2),1],['Atchim!',T.SNEEZE,T.SNEEZE+1.0,dp(1.5),1],['Pipoca! As patinhas!',T.PAWS+0.8,T.PAWS+2.4,kp('bia',2.2),1],
 ['Tive uma ideia!',T.IDEA,T.IDEA+1.4,kp('teo',2.2),1],['Fica paradinho!',T.TRACE+0.6,T.TRACE+2.0,kp('duda',2.2),1],['Um Pipoca de giz!',T.JUMP+0.9,T.YAY+1.2,kp('leo',2.6),1],
 ['Desenha com a gente!',T.DANCE+0.8,T.DANCE+3.2,kp('bia',2.7),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]),V(p[0]+0.6,0,p[1]),V(p[0],h||2.0,p[1])];}
var PDR=[];NM.forEach(function(n){PDR=PDR.concat(PK(KP[n]));PDR.push(V(DC[n][0]-0.85,0,DC[n][1]+0.85),V(DC[n][0]+0.85,0,DC[n][1]+0.85));});
function one(n){var c=DC[n];return [V(c[0]-1.3,0,c[1]-1.7),V(c[0]+1.3,0,c[1]-1.7),V(c[0]-1.2,0,c[1]+0.9),V(c[0]+1.2,0,c[1]+0.9),V(c[0],2.4,c[1]-1.25)];}
var PIN=PDR.concat([V(-3.4,0,-4.4),V(3.4,2.8,-4.4),V(-4.2,0,0.6),V(4.2,0,0.6)]);
var PRING=[];NM.forEach(function(n){PRING=PRING.concat(PK(RING[n]));});PRING=PRING.concat([V(-0.6,0,-1.1),V(0.6,0,1.6),V(0,0,-1.6)]);
var PR=[];NM.forEach(function(n){PR=PR.concat(PK(ROW[n],2.8));});PR=PR.concat([V(-0.5,0,3.75),V(0.5,1.2,3.55),V(-1.2,0,-0.4),V(1.2,0,1.0)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.04,t:0.08,b:0.05});};}
var FL=function(){return fit(PR,0,38,44,{l:0.06,t:0.36,b:0.06,low:1});};
SH=[[0,4.4,CA(10,0,46,52,0,4.4,PIN)],[4.4,5.9,CA(0,0,52,56,4.4,5.9,PDR)],
 [5.9,8.3,CA(-14,-8,48,44,5.9,8.3,one('leo'))],[8.3,10.7,CA(14,8,48,44,8.3,10.7,one('bia'))],[10.7,15.2,CA(-12,12,42,46,10.7,15.2,PDR)],
 [15.2,T.LIE+0.6,CA(0,0,48,52,15.2,T.LIE,PDR)],[T.LIE+0.6,T.TRACE,CA(-8,0,50,52,T.LIE+0.6,T.TRACE,PDR)],
 [T.TRACE,T.JUMP+0.3,CA(-6,6,62,64,T.TRACE,T.JUMP,PRING)],[T.JUMP+0.3,T.ROW,CA(6,0,64,58,T.JUMP+0.3,T.ROW,PRING)],
 [T.ROW,T.DANCE-0.3,CA(0,0,60,40,T.ROW,T.DANCE,PR)],
 [T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,40,40,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[[3.0,'bark'],[T.DRAW,'chalk'],[T.SNIFF,'sniff'],[T.SNEEZE,'sneeze'],[T.PAWS,'steps'],[T.LIE,'flop'],[T.IDEA,'ding'],[T.TRACE+0.4,'chalk2'],[T.JUMP,'boing'],[T.YAY,'confetti'],[T.DANCE,'confetti']];
