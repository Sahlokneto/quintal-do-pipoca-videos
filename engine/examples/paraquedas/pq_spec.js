// ===== Paraquedas Colorido — vídeo 107 (hip-hop infantil, contagem; tempos da transcrição) =====
makeBubs([]);radio.visible=false;
var END=52,T={OFF:45.45,IN:46.55,TENT:47.55,END:END},NM=['leo','bia','teo','duda'];
var BT=60/94,PH=5.44,CC0=[0,-0.3];
var P0={leo:[-1.72,0.2],bia:[-0.92,-1.85],teo:[1.72,0.2],duda:[0.92,-1.85]};
var FIN={leo:[-1.72,0.35],bia:[-0.6,-0.1],teo:[0.6,-0.1],duda:[1.72,0.35]},DF=[0,2.65];
var Y0={};NM.forEach(function(n){Y0[n]=yawTo(P0[n],CC0);});
// ----- voos do Pipoca: [t0,t1,altura,giros] -----
var FLY=[[31.45,32.1,0.45,0],[33.1,33.75,0.5,0],[34.86,35.2,0.3,0],[35.2,35.55,0.4,0],[35.55,36.2,0.8,0],[37.2,38.72,2.9,0],[38.76,40.0,0.9,0],[40.06,41.28,0.9,0],[41.34,42.6,1.0,0],[42.78,43.98,1.9,1],[44.04,45.35,2.3,1]];
// ângulo dos braços (altura do pano): 0.35 = no chão, 1.15 = normal, 2.7 = lá em cima
var AMPW=[[4.6,7.2,1],[7.2,10.8,0.5],[11.0,18.6,1.15],[19.2,24.4,1],[24.4,26.8,1.3]];
function amp(t){var a=0.25;AMPW.forEach(function(w){a=Math.max(a,w[2]*S(t,w[0]-0.3,w[0]+0.2)*(1-S(t,w[1]-0.2,w[1]+0.4)));});return a*S(t,2.6,3.2)*(1-S(t,27,27.5));}
function TH(t){var th=lerp(0.42,1.12,ez(lin(t,1.25,2.15)))+0.37*amp(t)*Math.sin(PI*(t-PH)/BT);
 FLY.forEach(function(f){var k=0.3+0.2*f[2];th+=k*S(t,f[0]-0.08,f[0]+0.16)*(1-S(t,f[0]+0.2,f[0]+0.75))-0.5*k*S(t,f[0]-0.4,f[0]-0.15)*(1-S(t,f[0]-0.1,f[0]+0.02));});
 th=lerp(th,2.55,ez(lin(t,T.IN-0.1,T.IN+0.45)));return th;}
function rimH(t){return 1.5-0.77*Math.cos(TH(t));}
function onC(t){return S(t,30.2,30.35)*(1-S(t,T.OFF-0.02,T.OFF+0.2))*(FLY.some(function(f){return t>f[0]+0.12&&t<f[1];})?0.25:1);}
var _dog=(function(){var o=[];for(var i=0;i<=END*24+4;i++){var s=0,w=0;for(var j=-3;j<=3;j++){s+=onC((i+j)/24);w++;}o.push(s/w);}return o;})();
function dogW(t){var i=clamp(t*24,0,_dog.length-2),a=Math.floor(i);return lerp(_dog[a],_dog[a+1],i-a);}
function domeH(t){return -0.16*S(t,1.3,2.2)+0.4*amp(t)*Math.sin(PI*(t-PH)/BT-1.0)-0.3*dogW(t)+0.35*S(t,T.IN,T.IN+0.5);}
function midY(t){return Math.max(0.16,lerp(0.16,rimH(t)+domeH(t),S(t,1.35,2.15)));}
// ----- o pano -----
var NR=14,NA=72,RR=[0xff4f5f,0xffa91f,0xffe04a,0x3ccf6e,0x3f9cff,0xa66bff],PG=new THREE.BufferGeometry();
(function(){var n=NR*NA*6,c=new Float32Array(n*3),k=0;for(var r=0;r<NR;r++)for(var a=0;a<NA;a++){var h=(r<2)?0xffffff:RR[Math.floor(a/(NA/12))%6],q=col(h),d=(r===7)?0.86:1;for(var i=0;i<6;i++){c[k++]=q.r*d;c[k++]=q.g*d;c[k++]=q.b*d;}}
 PG.setAttribute('position',new THREE.BufferAttribute(new Float32Array(n*3),3));PG.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(n*3),3));PG.setAttribute('color',new THREE.BufferAttribute(c,3));})();
var pano=new THREE.Mesh(PG,new THREE.MeshStandardMaterial({vertexColors:true,side:THREE.DoubleSide,roughness:0.75}));pano.castShadow=true;pano.receiveShadow=true;pano.frustumCulled=false;scene.add(pano);
var POLE=[-1,1].map(function(s){var m=new THREE.Mesh(new THREE.CylinderGeometry(0.06,0.06,3,12),mat(0xffffff));m.castShadow=true;scene.add(m);return m;});
function tentRim(a){var f=Math.cos(a);return V(2.55*Math.sin(a),lerp(0.12,3.02,S(f,-0.15,0.62)),-0.1+1.75*f);}
function panoUp(t){var an=[],m=ez(lin(t,T.IN+0.35,T.TENT+0.1));
 NM.forEach(function(n){var h=handsMid(n);an.push({a:Math.atan2(h.x-CC0[0],h.z-CC0[1]),r:Math.hypot(h.x-CC0[0],h.z-CC0[1])+0.05,y:h.y});});an.sort(function(p,q){return p.a-q.a;});
 if(t>T.IN+0.3)an=PREV||an;else PREV=an;
 var my=midY(t),rim=[];
 for(var i=0;i<NA;i++){var a=-PI+i*2*PI/NA,j=0;while(j<4&&an[j].a<=a)j++;var A=an[(j+3)%4],B=an[j%4],a0=A.a-(j===0?2*PI:0),a1=B.a+(j===4?2*PI:0),u=(a-a0)/(a1-a0),w=u*u*(3-2*u);
  var r=lerp(A.r,B.r,w)*(1+0.10*Math.sin(PI*u)),y=lerp(A.y,B.y,w)-0.1*Math.sin(PI*u)*(1-m)+0.03*Math.sin(t*5+i*0.9);
  var p=V(CC0[0]+r*Math.sin(a),Math.max(0.15,y),CC0[1]+r*Math.cos(a));if(m>0)p.lerp(tentRim(a).add(V(0,0.04*Math.sin(t*3+i*0.5),0)),m);rim.push(p);}
 var cen=V(CC0[0],my,CC0[1]).lerp(V(0,3.55+0.06*Math.sin(t*2.4),-0.25),m);
 function pt(r,a){var q=r/NR,R=rim[a%NA],e=lerp(q*q,Math.pow(q,2.3),m);return [lerp(cen.x,R.x,m?lerp(q,Math.pow(q,0.8),m):q),lerp(cen.y,R.y,e)+0.025*q*(1-q)*4*Math.sin(t*6+a*0.7+r*0.8),lerp(cen.z,R.z,m?lerp(q,Math.pow(q,0.8),m):q)];}
 var G=[];for(var r=0;r<=NR;r++){G.push([]);for(var b=0;b<NA;b++)G[r].push(pt(r,b));}
 var P=PG.attributes.position.array,Q=PG.attributes.normal.array,k=0;
 function nrm(r,a){var u=G[Math.min(NR,r+1)][a%NA],d=G[Math.max(0,r-1)][a%NA],l=G[Math.max(1,r)][(a+NA-1)%NA],g=G[Math.max(1,r)][(a+1)%NA];var x1=u[0]-d[0],y1=u[1]-d[1],z1=u[2]-d[2],x2=g[0]-l[0],y2=g[1]-l[1],z2=g[2]-l[2];var nx=y1*z2-z1*y2,ny=z1*x2-x1*z2,nz=x1*y2-y1*x2,L=Math.hypot(nx,ny,nz)||1;if(r===0)return [0,1,0];return [nx/L,ny/L,nz/L];}
 for(r=0;r<NR;r++)for(b=0;b<NA;b++){[[r,b],[r+1,b],[r+1,b+1],[r,b],[r+1,b+1],[r,b+1]].forEach(function(v){var p=G[v[0]][v[1]%NA],n=nrm(v[0],v[1]%NA);P[k]=p[0];P[k+1]=p[1];P[k+2]=p[2];Q[k]=n[0];Q[k+1]=n[1];Q[k+2]=n[2];k+=3;});}
 PG.attributes.position.needsUpdate=PG.attributes.normal.needsUpdate=true;
 POLE.forEach(function(p,i){var a=(i?1:-1)*0.93,R=tentRim(a),s=back(lin(t,T.TENT-0.25,T.TENT+0.15));p.visible=s>0.02;p.scale.set(1,Math.max(0.01,s*R.y/3),1);p.position.set(R.x,R.y*s/2,R.z);});}
var PREV=null;
// ----- bolinhas -----
var BC=[0xff4f9a,0xffd23f,0x34d399,0x2f9cff,0xff8a1f],SPT=[[0,0.42],[-0.5,0.05],[0.5,0.02],[-0.28,-0.5],[0.3,-0.48]];
// saída: [t, destino x, z, duração, altura]
var OUT=[[7.56,0.1,3.0,0.95,1.5],[25.22,-3.1,-0.4,0.9,2.0],[25.58,3.1,-0.4,0.9,2.0],[25.92,0.1,-4.0,0.95,2.4],[26.32,-1.2,2.7,0.95,1.6]];
var BLS=BC.map(function(c){var g=new THREE.Group(),b=new THREE.Mesh(new THREE.SphereGeometry(0.2,22,16),mat(c,{roughness:0.3}));b.castShadow=true;g.add(b);var s=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.03,8,28),mat(0xffffff));g.add(s);scene.add(g);return g;});
function ballOn(i,t){var sp=SPT[i],rr=0.12*Math.sin(t*0.9+i*2),x=CC0[0]+sp[0]+rr,z=CC0[1]+sp[1]+0.1*Math.cos(t*1.1+i),q=Math.hypot(x-CC0[0],z-CC0[1])/1.25,base=lerp(midY(t),rimH(t),q*q)+0.21;
 var hh=amp(t)*(0.62+0.16*((i*3)%5)),u=(((t-PH-0.16-i*0.05)/(2*BT))%1+1)%1;return V(x,base+hh*4*u*(1-u),z);}
function ballsUp(t){BLS.forEach(function(g,i){var o=OUT[i],t0=3.05+i*0.11;g.visible=t>t0;if(!g.visible)return;
 if(t<t0+0.6){var u=lin(t,t0,t0+0.6),q=ballOn(i,t0+0.6);g.position.set(q.x,lerp(5.4,q.y,u*u),q.z);}
 else if(t<o[0])g.position.copy(ballOn(i,t));
 else{var a=ballOn(i,o[0]),v=(t-o[0])/o[3];if(v<1){g.position.set(lerp(a.x,o[1],v),lerp(a.y,0.28,v)+o[4]*4*v*(1-v),lerp(a.z,o[2],v));}
  else{var w=(t-o[0]-o[3]),dx=o[1]-a.x,dz=o[2]-a.z,L=Math.hypot(dx,dz),k=(i===0?0.15:1.2)*(1-Math.exp(-w*1.6));g.position.set(o[1]+dx/L*k,0.28+(w<0.45?0.35*4*(w/0.45)*(1-w/0.45):0),o[2]+dz/L*k);}
  if(i===0&&t>9.0){var kk=ez(lin(t,9.3,10.5));g.position.x=lerp(0.1,1.3,kk);g.position.z=lerp(g.position.z,2.6,kk);}
  if(i===4&&t>28){g.visible=true;}}
 g.rotation.set(t*3+i,t*2,0);g.visible=g.visible&&t<29.4;});}
// ----- crianças -----
var LOOKUP=[[6,7.4],[25.1,26.6],[37.2,38.7],[42.8,45.2]];
function kidS(n,i){return function(t){var th=TH(t),b=Math.sin(PI*(t-PH)/BT),up=0;LOOKUP.forEach(function(w){up=Math.max(up,S(t,w[0],w[0]+0.2)*(1-S(t,w[1],w[1]+0.3)));});
 var bend=1-ez(lin(t,1.25,2.1)),f='happy';
 if(t<1.3)f='focus';if((t>7.5&&t<8.3)||(t>26.5&&t<28.4)||(t>30.2&&t<32.4))f='wow';if(t>28.4&&t<30.1)f='search';if(t>34.8&&t<36.1)f='focus';if((t>9.5&&t<10.8)||(t>39&&t<41.2)||(t>15.3&&t<18.5&&i%2))f='tongue';if(t>37.15&&t<38.6)f='wow';
 return {p:P0[n],yaw:Y0[n]+(t>27.4&&t<29.9?0.5*Math.sin((t-27.4)*3.4+i):0),pose:'none',face:f,pitch:0.5*bend,y:0.05*amp(t)*Math.abs(b)+(t>11&&t<18.6?0.05*Math.abs(Math.sin(PI*(t-PH)/BT)):0),roll:(t>11&&t<18.6?0.07:0.02)*b,
  A:{aLx:-th,aRx:-th,aLz:0.16,aRz:-0.16,eL:-0.04,eR:-0.04,hx:-0.32*up-0.1*bend}};};}
NM.forEach(function(n,i){var c=[cust(-1,T.IN,kidS(n,i))];
 c.push(cust(T.IN,T.TENT,function(t){var u=ez(lin(t,T.IN+0.25,T.TENT-0.05)),s=kidS(n,i)(t);s.p=L2(P0[n],FIN[n],u);s.yaw=lerpAng(Y0[n],0,u);var ph=t*15;s.A.lL=Math.sin(ph)*0.6*Math.sin(PI*u);s.A.lR=-s.A.lL;s.face='tongue';return s;}));
 c.push(cust(T.TENT,END+2,function(t){var b=t*BPM/60+(i%2)*0.5;return {p:FIN[n],yaw:0,pose:'wave',b:b,face:(Math.floor(t*1.1+i*0.5)%3)?'happy':'tongue'};}));TL[n]=c;});
// ----- Pipoca -----
var cape=(function(){var g=new THREE.Group();g.position.set(0,0.69,0.22);var a=box(0.46,0.03,0.36,0xe0303f);a.position.z=-0.18;g.add(a);var e=new THREE.Group();e.position.z=-0.36;g.add(e);var b=box(0.54,0.03,0.36,0xe0303f);b.position.z=-0.18;e.add(b);g.e=e;dog.root.add(g);return g;})();
function onY(t){return midY(t)+0.02;}
var d=trk([0.9,2.7],0,{idle:'sit',walk:'dwalk'});
d.act(1.9,2.5,'bark');d.act(3.1,3.9,'party');d.turn(5.3,PI);d.act(5.6,7.3,'sit',{hx:-0.4,tailF:34});
d.go(7.6,8.45,[[-0.55,2.9]],1.5,'drun');
d.c.push(cust(8.8,9.3,function(t,u){return {p:[lerp(-0.55,-0.52,u),2.9],yaw:1.5+0.1*u,pose:'sniff'};}));d.t=9.3;d.p=[-0.52,2.9];d.y=1.6;
d.c.push(cust(9.3,10.5,function(t,u){return {p:[lerp(0.1,1.3,ez(u))-0.62,lerp(2.9,2.6,u)],yaw:1.65,pose:'sniff',tailF:40};}));d.t=10.5;d.p=[0.68,2.6];
d.go(10.6,11.2,[DF],0,'dwalk');d.act(11.3,18.5,'party');d.act(19.3,21.4,'sit',{tailF:34});d.turn(21.6,PI);d.act(21.9,25.0,'sit',{hx:-0.4,tailF:34});
d.act(25.1,26.5,'bark',{},PI);d.turn(26.7,0);d.act(27.4,28.3,'sit',{hz:0.35});d.act(28.35,29.2,'sit',{hz:-0.35});
// corre e pula no pano
d.turn(29.25,PI);d.c.push(cust(29.5,30.28,function(t,u){var j=lin(t,29.72,30.28);return {p:[0,lerp(2.65,CC0[1],ez(u))],yaw:PI,pose:'drun',legs:j>0?[-0.9,-0.9,0.9,0.9]:null,y:j>0?lerp(0,onY(30.28),j)+1.35*4*j*(1-j):0,tailF:40};}));d.t=30.28;
d.c.push(cust(30.28,T.OFF,function(t){var s={p:CC0,yaw:lerpAng(PI,0,ez(lin(t,30.6,31.2))),pose:'sit',y:onY(t),tailF:34,hz:0.15*Math.sin(t*4)};
 if(t<31.3||(t>32.9&&t<34.3))s.pose='bark';
 FLY.forEach(function(f){if(t>=f[0]&&t<f[1]){var u=(t-f[0])/(f[1]-f[0]),k=Math.sin(PI*u);s.y=lerp(onY(f[0]),onY(f[1]),u)+f[2]*4*u*(1-u);s.hz=0;
  if(f[2]>1.5&&!f[3]){s.pose='stand';s.legs=[-1.35*k,-1.35*k,1.35*k,1.35*k];s.yaw=0.95*Math.sin(PI*2*u);s.roll=0.18*Math.sin(PI*2*u);s.pitch=-0.25*k;}
  else if(f[3]){s.pose='stand';s.yaw=2*PI*ez(u);s.legs=[-1.1*k,-1.1*k,1.1*k,1.1*k];s.pitch=-0.2*k;}
  else{s.pose='stand';s.legs=[-0.7*k,-0.7*k,0.7*k,0.7*k];}}});return s;}));
d.c.push(cust(T.OFF,T.OFF+0.8,function(t,u){return {p:[0,lerp(CC0[1],DF[1],u)],yaw:0,pose:'stand',legs:[-0.9,-0.9,0.9,0.9],y:lerp(onY(T.OFF),0,u)+0.9*4*u*(1-u)};}));d.t=T.OFF+0.8;d.p=DF;d.y=0;
d.go(46.7,47.6,[[0.0,2.0]],0,'dwalk');d.act(47.65,END+2,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.65});DG=d.c;
EXTRA=function(t){panoUp(t);ballsUp(t);var k=back(lin(t,36.25,36.6))*(1-S(t,T.IN+4.9,T.IN+5));cape.visible=k>0.02;cape.scale.setScalar(Math.max(0.01,k));var fl=FLY.some(function(f){return t>f[0]&&t<f[1]&&f[2]>0.8;});cape.rotation.x=fl?0.12+0.1*Math.sin(t*16):-0.2;cape.e.rotation.x=(fl?0.15:-0.45)+0.25*Math.sin(t*16+1)*(fl?1:0.15);
 if(dogState(t).pose==='hind')cape.rotation.x=-0.5;};
BURST=[[38.72,[0,1.0],1.2],[T.TENT+0.15,[0,1.6],2.4],[26.6,[0,-0.3],1.8]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.35),V(p[0]+0.6,0,p[1]+0.35),V(p[0]-0.6,0,p[1]+0.35),V(p[0]+0.6,0,p[1]-0.35),V(p[0]-0.5,h||2.5,p[1]),V(p[0]+0.5,h||2.5,p[1])];}
var PB=[];NM.forEach(function(n){PB=PB.concat(PK(P0[n]));});var PA=PB.concat(PK(DF,1.1),PK([1.0,2.7],0.5)),PC=PB.concat([V(0,3.0,-0.3)]),PV=PB.concat([V(-0.6,4.9,-0.3),V(0.6,4.9,-0.3)]),PV2=PA.concat([V(0,4.3,-0.3)]);
var PF=PK(FIN.leo,2.5).concat(PK(FIN.duda,2.5),PK([0,2.1],1.2),[V(-2.5,0.2,0.6),V(2.5,0.2,0.6)]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.05,low:1});};}
var FL=function(){return fit(PF,0,11,44,{l:0.03,t:0.40,b:0.05,low:1});};
SH=[[0,3.0,CA(-22,-6,46,40,0,3,PA)],[3.0,5.4,CA(14,6,30,34,3,5.4,PV2)],[5.4,8.2,CA(-12,-4,38,40,5.4,8.2,PA)],[8.2,11.2,CA(16,10,34,34,8.2,11.2,PA)],[11.2,15.2,CA(-25,15,52,50,11.2,15.2,PA)],[15.2,19.1,CA(0,-10,24,26,15.2,19.1,PA)],
 [19.1,22.0,CA(20,8,42,38,19.1,22,PA)],[22.0,25.1,CA(-18,-10,32,34,22,25.1,PA)],[25.1,27.3,CA(0,0,50,50,25.1,27.3,PA)],[27.3,29.4,CA(10,-8,36,34,27.3,29.4,PA)],[29.4,32.7,CA(-14,-4,30,30,29.4,32.7,PA)],[32.7,34.7,CA(12,6,36,34,32.7,34.7,PC)],
 [34.7,37.1,CA(0,0,28,24,34.7,37.1,PC)],[37.1,38.75,CA(-12,10,6,6,37.1,38.75,PV)],[38.75,42.65,CA(24,-10,42,38,38.75,42.65,PC)],[42.65,45.5,CA(-12,12,8,9,42.65,45.5,PV)],[45.5,46.6,CA(8,4,30,26,45.5,46.6,PA)],
 [46.6,48.2,function(t){return mixCam(CA(4,4,26,26,0,1,PA)(t),FL(),ez(lin(t,46.7,47.6)));}],[48.2,END+2,FL]];
EV=[];
