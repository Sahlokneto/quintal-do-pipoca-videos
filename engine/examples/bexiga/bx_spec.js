// ===== Bexiga d'Água — vídeo 110 (maracatu, aprendizado: perto/longe, alto/baixo, seco/molhado) =====
makeBubs([]);radio.visible=false;
var END=52,T={SPL:42.18,WAVE:47.4,END:END},NM=['leo','bia','duda','teo'];
var SG={leo:-1,duda:-1,bia:1,teo:1},ZR={leo:1.15,bia:1.15,duda:-0.95,teo:-0.95};
var PCl={},PF={},PQ={leo:[-1.6,1.15],bia:[1.6,1.15],duda:[-1.45,-1.0],teo:[1.45,-1.0]},PG0={leo:[-2.0,0.9],bia:[2.0,0.9],duda:[-1.75,-0.95],teo:[1.75,-0.95]};
NM.forEach(function(n){PCl[n]=[SG[n]*0.98,ZR[n]];PF[n]=[SG[n]*1.85,ZR[n]];});
var FIN={leo:[-1.8,0.2],duda:[-0.62,-0.25],teo:[0.62,-0.25],bia:[1.8,0.2]},DF=[0,2.1],DS=[0,2.75];
function yP(n){return -SG[n]*1.12;}
// ----- bexigas: [t,tipo,...] h=nas mãos, a=arco mão→mão, p=arco até ponto, hd=na cabeça, x=some -----
var BXS=[
 {c:0xff4f9a,s:[[0,'h','leo'],[5.5,'a',6.1,'leo','bia',0.55],[6.1,'h','bia'],[6.55,'a',7.15,'bia','leo',0.55],[7.15,'h','leo'],[8.95,'a',9.75,'leo','bia',1.15],[9.75,'h','bia'],[10.95,'top',13.2],[13.2,'hd'],[14.95,'x']]},
 {c:0xffd23f,s:[[0,'h','teo'],[5.5,'a',6.1,'teo','duda',0.55],[6.1,'h','duda'],[6.55,'a',7.15,'duda','teo',0.55],[7.15,'h','teo'],[8.95,'a',9.75,'teo','duda',1.15],[9.75,'h','duda'],[15.45,'a',16.1,'duda','bia',1.0],[16.1,'h','bia'],[16.72,'a',17.35,'bia','leo',0.9],[17.35,'h','leo'],[17.95,'a',18.6,'leo','teo',1.0],[18.6,'h','teo'],[19.2,'p',20.1,'teo',[-1.35,0.35,1.5],1.3],[20.1,'x']]},
 {c:0x34d399,s:[[0,'x'],[18.6,'h','duda'],[20.02,'p',20.7,'duda',[1.5,1.5,1.35],0.9],[20.7,'x']]},
 {c:0xff8a1f,s:[[0,'x'],[25.6,'h','leo'],[28.42,'r',30.0,-1.12,1.32],[30.0,'st'],[30.82,'x']]}];
var THR={},CAT={};NM.forEach(function(n){THR[n]=[];CAT[n]=[];});
BXS.forEach(function(b){b.s.forEach(function(q){if(q[1]==='a'){THR[q[3]].push(q[0]);CAT[q[4]].push(q[2]);}if(q[1]==='p')THR[q[3]].push(q[0]);if(q[1]==='top')THR.bia.push(q[0]);});
 var g=new THREE.Group(),m=new THREE.Mesh(new THREE.SphereGeometry(0.27,26,18),new THREE.MeshStandardMaterial({color:col(b.c),roughness:0.12,transparent:true,opacity:0.92}));m.castShadow=true;g.add(m);
 var k=new THREE.Mesh(new THREE.ConeGeometry(0.07,0.12,10),mat(b.c));k.position.y=0.3;k.rotation.x=PI;g.add(k);var hl=new THREE.Mesh(new THREE.SphereGeometry(0.05,10,8),new THREE.MeshBasicMaterial({color:0xffffff}));hl.position.set(-0.11,0.14,0.19);g.add(hl);scene.add(g);b.g=g;});
function hAt(n,tq,t){return kidAt('b',n,tq,t,handsMid).add(V(0,0.16,0));}
function bexigas(t){BXS.forEach(function(b){var q=b.s[0];b.s.forEach(function(s){if(t>=s[0])q=s;});var g=b.g,u;g.visible=q[1]!=='x';if(!g.visible)return;g.rotation.set(0,0,0);var w=t-q[0],j=0.16*Math.sin(w*24)*Math.exp(-w*4)+0.03*Math.sin(t*9);g.scale.set(1+j,1-j,1+j);
 if(q[1]==='h'){g.position.copy(handsMid(q[2])).add(V(0,0.16,0));if(b.s[0][1]==='x'&&q===b.s[1])g.scale.multiplyScalar(back(lin(w,0,0.3)));}
 else if(q[1]==='a'||q[1]==='p'||q[1]==='top'){u=lin(t,q[0],q[2]);var A=hAt(q[1]==='top'?'bia':q[3],q[0],t),B=q[1]==='a'?hAt(q[4],q[2],t):q[1]==='p'?V(q[4][0],q[4][1],q[4][2]):kidAt('hd','teo',q[2],t,headTop),h=q[1]==='top'?3.4:q[5];g.position.lerpVectors(A,B,u);g.position.y+=h*4*u*(1-u);g.rotation.set(u*4,0,u*5);g.scale.set(1-0.12*Math.cos(u*PI*2),1+0.12*Math.cos(u*PI*2),1);}
 else if(q[1]==='hd'){g.position.copy(headTop('teo'));var z=0.35+0.1*Math.sin(w*15)*Math.exp(-w*1.2)+0.25*S(t,14.6,14.95);g.scale.set(1+z,1-z,1+z);}
 else if(q[1]==='r'){u=lin(t,q[0],q[2]);u=1-Math.pow(1-u,1.6);g.position.set(lerp(q[3],q[4],u),0.4,ZR.leo+0.3);g.rotation.z=-u*2.4/0.27;}
 else if(q[1]==='st'){g.position.set(1.32,0.4,ZR.leo+0.3);var k=S(t,30.62,30.82);g.scale.set(1+0.6*k,1-0.65*k,1+0.6*k);g.position.y=0.4-0.18*k;}});}
function headTop(n){var h=KIDS[n].head;h.updateMatrixWorld(true);return h.localToWorld(V(0,1.36,0));}
// ----- balde de bexiguinhas, mangueira e a bexiga gigante -----
(function(){var g=new THREE.Group();g.position.set(-2.55,0.1,-2.6);scene.add(g);var c=new THREE.Mesh(new THREE.CylinderGeometry(0.62,0.48,0.7,22),mat(0x2f9cff));c.position.y=0.35;c.castShadow=true;g.add(c);
 [[0,0,0xff4f9a],[0.3,0.15,0xffd23f],[-0.3,0.1,0x34d399],[0.05,-0.32,0xa66bff],[0.02,0.34,0xff8a1f]].forEach(function(p){var b=new THREE.Mesh(new THREE.SphereGeometry(0.23,18,14),mat(p[2],{roughness:0.15}));b.position.set(p[0],0.8,p[1]);b.castShadow=true;g.add(b);});})();
var HOSE=(function(){var c=new THREE.CatmullRomCurve3([V(2.0,1.0,-9.1),V(2.0,0.25,-8.4),V(2.6,0.2,-6.8),V(1.2,0.2,-5.6),V(1.7,0.2,-4.4),V(0.4,0.22,-3.7)]);var m=new THREE.Mesh(new THREE.TubeGeometry(c,60,0.07,8),mat(0x1fae5a));m.castShadow=true;scene.add(m);return m;})();
var GG=new THREE.Group();scene.add(GG);(function(){var m=new THREE.Mesh(new THREE.SphereGeometry(1,40,28),new THREE.MeshStandardMaterial({color:col(0x3f9cff),roughness:0.08,transparent:true,opacity:0.88}));m.castShadow=true;GG.add(m);
 [0,1,2,3,4,5].forEach(function(i){var a=i*PI/3;for(var k=-1;k<=1;k++){var s=new THREE.Mesh(new THREE.CircleGeometry(0.15,20),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.85}));var e=k*0.62+(i%2?0.3:0),d=V(Math.cos(e)*Math.sin(a),Math.sin(e),Math.cos(e)*Math.cos(a));s.position.copy(d).multiplyScalar(1.004);s.lookAt(d.clone().multiplyScalar(3));GG.add(s);}});
 var k=new THREE.Mesh(new THREE.ConeGeometry(0.16,0.28,12),mat(0x3f9cff));k.position.y=1.1;k.rotation.x=PI;GG.add(k);})();
var GZ=0.15;
function gig(t){GG.visible=t<T.SPL;if(!GG.visible)return;var r=0.18+0.72*S(t,0,36)+0.06*t/36,z=kf([[37.2,-3.35],[39.1,GZ]],t);r=Math.min(r,0.95);var w=0.02*Math.sin(t*7);
 if(t>40.2)w+=0.09*Math.sin((t-40.2)*16)*Math.exp(-(t-40.2)*2.5);[41.1,41.36,41.66].forEach(function(q){if(t>q)w+=0.1*Math.sin((t-q)*18)*Math.exp(-(t-q)*3);});
 var gr=1+0.12*S(t,41.0,42.15)+0.05*Math.sin(t*40)*S(t,41.6,42.15);GG.position.set(0,0.14+r*(1-w)*gr,z);GG.scale.set(r*(1+w)*gr,r*(1-w)*gr,r*(1+w)*gr);GG.rotation.x=(z+3.35)/r*1.0;}
// ----- água -----
var ND=620,WT=new THREE.InstancedMesh(new THREE.SphereGeometry(0.075,8,6),new THREE.MeshStandardMaterial({color:col(0x58bdff),roughness:0.1,emissive:col(0x1d6fc0),emissiveIntensity:0.35}),ND),_o=new THREE.Object3D();WT.frustumCulled=false;WT.castShadow=false;scene.add(WT);
var SPS=[[14.95,[1.6,2.3,-0.95],70,1.5],[20.1,[-1.35,0.3,1.5],70,1.6],[20.7,[1.5,1.4,1.35],70,1.5],[30.82,[1.32,0.25,1.45],80,1.9],[T.SPL,[0,1.0,GZ],330,3.1]];
var WET={teo:14.95,leo:20.1,bia:20.7,duda:20.75};
var PUD=SPS.map(function(s,i){var m=new THREE.Mesh(new THREE.CylinderGeometry(1,1,0.02,40),new THREE.MeshStandardMaterial({color:col(0x6cc6ff),roughness:0.05,transparent:true,opacity:0.75}));m.receiveShadow=true;m.position.set(s[1][0],0.15+i*0.003,s[1][2]+(i===0?0.25:0));scene.add(m);return m;});
function water(t){var k=0;function put(x,y,z,s){if(k>=ND)return;_o.position.set(x,y,z);_o.scale.setScalar(Math.max(0.001,s));_o.updateMatrix();WT.setMatrixAt(k++,_o.matrix);}
 SPS.forEach(function(s,b){var w=t-s[0];if(w<0||w>1.9)return;for(var i=0;i<s[2];i++){var a=rnd(i+b*31)*2*PI,v=s[3]*(0.35+0.9*rnd(i*3+b)),vy=s[3]*(0.5+1.7*rnd(i*7+b)),y=s[1][1]+vy*w-4.9*w*w;if(y<0.12)continue;put(s[1][0]+Math.cos(a)*v*w,y,s[1][2]+Math.sin(a)*v*w,(0.7+1.3*rnd(i+5))*(s[3]>2?1.05:0.95));}});
 NM.forEach(function(n,j){if(t<WET[n]+0.4)return;var p=KIDS[n].root.position;for(var i=0;i<7;i++){var q=(t*1.15+i/7+j*0.13)%1,a=i*2.4+Math.floor(t*1.15+i/7+j*0.13)*1.7,y=1.9-(i%3)*0.5-2.2*q*q;if(y<0.15)continue;put(p.x+Math.cos(a)*0.45,y,p.z+Math.sin(a)*0.35,0.8);}});
 if(t>44.9&&t<47.4){var d=dog.root.position;for(var i=0;i<110;i++){var per=0.5,q=(t/per+i/110)%1,t0=t-q*per;if(t0<44.95||t0>47.0)continue;var a=i*2.399,f=q*per,v=1.6+1.6*rnd(i),y=0.6+(1.2+2*rnd(i+3))*f-4.9*f*f;if(y>0.12)put(d.x+Math.cos(a)*v*f,y,d.z+Math.sin(a)*v*f*0.8,0.85);}}
 while(k<ND)put(0,-9,0,0.001);WT.instanceMatrix.needsUpdate=true;
 PUD.forEach(function(m,i){var g=back(lin(t,SPS[i][0]+0.05,SPS[i][0]+0.55)),R=[0.55,0.62,0.6,0.75,2.35][i];if(i<4&&t>T.SPL+0.6)g=0;m.visible=g>0.01;m.scale.set(Math.max(0.01,g*R),1,Math.max(0.01,g*R*(i===4?0.95:0.8)));});}
// ----- guarda-chuvinha do Pipoca -----
var UMB=new THREE.Group();scene.add(UMB);(function(){for(var i=0;i<8;i++){var c=new THREE.Mesh(new THREE.ConeGeometry(0.47,0.26,4,1,true,i*PI/4,PI/4),new THREE.MeshStandardMaterial({color:col([0xff4f5f,0xffd23f,0x34d399,0x3f9cff][i%4]),side:THREE.DoubleSide,roughness:0.6}));c.position.y=0.42;c.castShadow=true;UMB.add(c);}
 var s=new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.025,0.4,8),mat(0xffffff));s.position.y=0.22;UMB.add(s);var b=new THREE.Mesh(new THREE.TorusGeometry(0.2,0.035,8,24),mat(0xff4f9a));b.rotation.x=PI/2;b.position.y=0.03;UMB.add(b);})();
function umb(t){dog.head.updateMatrixWorld(true);if(t<T.SPL){dog.head.getWorldPosition(UMB.position);dog.head.getWorldQuaternion(UMB.quaternion);UMB.position.add(V(0,0.19,0).applyQuaternion(UMB.quaternion));}
 else{var u=lin(t,T.SPL,T.SPL+2.1),k=0.55*Math.sin(u*9)*(1-u);UMB.position.set(lerp(0.7,-1.5,u),lerp(1.2,0.5,u)+2.6*4*u*(1-u)*(1-0.35*u),lerp(1.4,1.75,u));UMB.rotation.set(0.3*Math.sin(u*7)*(1-u)+u*0.0,u*9,k+u*2.6);UMB.position.y=Math.max(0.5,UMB.position.y);}}
// ----- crianças -----
function arms(n,t){var th=1.15;THR[n].forEach(function(q){var big=(n==='bia'&&q===10.95)?1.5:1;th+=-0.5*big*win(t,q-0.4,q,0.18)+1.0*big*S(t,q-0.1,q+0.07)*(1-S(t,q+0.2,q+0.6));});CAT[n].forEach(function(q){th+=0.2*win(t,q-0.4,q+0.02,0.15)-0.42*S(t,q,q+0.12)*(1-S(t,q+0.14,q+0.5));});return th;}
function HOLD(n,f,ex){return function(t){var th=arms(n,t),b=Math.abs(Math.sin(PI*t*BPM/60));return ext({face:f||'happy',y:0.05*b,A:{aLx:-th,aRx:-th,aLz:0.34,aRz:-0.34,eL:-0.22,eR:-0.22,hx:0.05}},ex,t);};}
function LOOKUP(n){return function(t){var u=lin(t,10.95,13.2),th=arms(n,t);var hold=n==='bia'?0:1;return {face:'wow',yaw:n==='teo'?yP(n):yP(n)*0.7,A:{aLx:-lerp(1.0,th,n==='duda'?1:0),aRx:n==='duda'?-th:-2.1,aLz:n==='duda'?0.34:0.1,aRz:n==='duda'?-0.34:0.2,eL:-0.5,eR:-0.25,hx:-0.45*Math.sin(PI*Math.min(1,u*1.02))}};};}
var LAU=function(t){return {face:'tongue',y:0.06*Math.abs(Math.sin(t*12)),roll:0.05*Math.sin(t*12),pitch:0.1,A:{aLx:-0.95,aRx:-0.95,aLz:0.2,aRz:-0.2,eL:-1.2,eR:-1.2}};};
var WOWP={face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}};
var STOMP=function(o){return function(t){var b=t*BPM/60+o,k=Math.max(0,Math.sin(b*PI)),q=Math.max(0,-Math.sin(b*PI));return {face:'happy',y:0.04*k,roll:0.08*(k-q),A:{lL:-1.0*k,lR:-1.0*q,aLx:-0.6-0.9*q,aRx:-0.6-0.9*k,aLz:-0.5,aRz:0.5,eL:-0.8,eR:-0.8}};};};
var RAIN=function(o){return function(t){var b=t*BPM/60*PI+o;return {face:Math.sin(t*1.7+o)>0?'happy':'tongue',yaw:0.35*Math.sin(b/2),y:0.12*Math.abs(Math.sin(b)),A:{aLx:-2.6,aRx:-2.6,aLz:-0.45+0.25*Math.sin(b),aRz:0.45+0.25*Math.sin(b),eL:-0.2,eR:-0.2,hx:-0.2}};};};
var DUCK=function(i){return function(t){var k=S(t,40.95,41.5);return {face:t<41.6?'wow':'hide',pitch:0.12*k,y:-0.02,yaw:null,A:{aLx:-lerp(1.4,2.35,k),aRx:-lerp(1.4,2.35,k),aLz:0.3,aRz:-0.3,eL:-lerp(1.6,1.3,k),eR:-lerp(1.6,1.3,k),hx:0.2*k}};};};
NM.forEach(function(n,i){var o=trk(PCl[n],yP(n)),Y=yP(n);TL[n]=o.c;
 o.act(0,7.42,'none',function(t){return ext({roll:t<5?0.06*Math.sin(PI*t*BPM/60):0,face:(t>2.6&&t<4.6&&SG[n]<0)?'tongue':'happy'},HOLD(n)(t));});
 // um passo pra trás
 o.c.push(cust(7.42,8.5,function(t,u){var s=HOLD(n)(t),ph=u*PI*4;s.p=L2(PCl[n],PF[n],ez(u));s.yaw=Y;s.pose='none';s.A.lL=0.5*Math.sin(ph);s.A.lR=-s.A.lL;return s;}));o.t=8.5;o.p=PF[n];
 o.act(8.5,10.95,'none',HOLD(n,'focus'));o.act(10.95,13.2,'none',LOOKUP(n));
 if(n==='teo'){o.act(13.2,14.95,'none',function(t){var w=t-13.2;return {face:t<14?'wow':'hide',yaw:Y*0.35,y:-0.05*Math.exp(-w*4)*Math.cos(w*16),roll:0.09*Math.sin(w*7),A:{aLx:-0.3,aRx:-0.3,aLz:-0.75-0.2*Math.sin(w*7),aRz:0.75-0.2*Math.sin(w*7),eL:-0.2,eR:-0.2}};});o.act(14.95,15.6,'none',{face:'hide',yaw:Y*0.35,A:{aLx:-0.4,aRx:-0.4,aLz:-0.7,aRz:0.7,eL:-0.5,eR:-0.5}});}
 else o.act(13.2,15.15,'none',function(t){if(n==='duda')return HOLD(n,'tongue')(t);return ext({yaw:yawTo(PF[n],PF.teo)*(n==='bia'?0.75:0.8)},LAU,t);});
 o.go(15.62,16.05,[PQ[n]],yawTo(PQ[n],[0,0.1])*0.8,'walk',function(t){return {face:'happy',A:HOLD(n)(t).A};});
 var yq=o.y;o.act(16.05,n==='bia'?20.7:n==='leo'?20.1:20.05,'none',function(t){return ext({yaw:yq+0.12*Math.sin(t*2+i)},HOLD(n,t>19.1?'wow':'happy'),t);});
 if(n==='duda')o.act(20.05,20.7,'none',HOLD(n,'tongue'));
 o.act(o.t,21.4,'none',n==='leo'||n==='bia'?function(t){return {face:t<o.t0?'wow':'hide',yaw:yq*0.6,A:{aLx:-0.5,aRx:-0.5,aLz:-0.8,aRz:0.8,eL:-0.4,eR:-0.4}};}:LAU);
 o.act(21.45,24.95,'none',RAIN(i),0);o.act(24.95,25.4,'none',LAU);
 var Q={leo:[-1.75,ZR.leo],bia:[1.6,ZR.leo],duda:[-1.45,-1.0],teo:[1.45,-1.0]}[n];
 o.go(25.42,26.0,[Q],n==='leo'?1.25:n==='bia'?-1.0:yawTo(Q,[0,1.4])*0.5,'walk',function(t){return n==='leo'?{face:'happy',A:HOLD(n)(t).A}:{face:'happy'};});
 if(n==='leo'){o.act(26.0,27.4,'none',HOLD(n,'happy'));
  o.act(27.4,29.3,'none',function(t){var k=S(t,27.4,28.0)*(1-S(t,28.7,29.3)),h=S(t,28.3,28.5);return {face:'focus',pitch:0.62*k,y:-0.06*k,A:{aLx:-1.15+0.35*k-0.7*h*k,aRx:-1.15+0.35*k-0.7*h*k,aLz:0.34,aRz:-0.34,eL:-0.2,eR:-0.2,hx:-0.3*k,lL:-0.62*k,lR:-0.62*k}};});o.act(29.3,30.8,'none',WOWP);}
 else if(n==='bia'){o.act(26.0,29.7,'none',function(t){return ext({roll:0.05*Math.sin(t*6)},WOWP,t);});
  o.act(29.7,31.3,'none',function(t){var k=S(t,29.8,30.25)*(1-S(t,30.62,30.82));return {face:t<30.8?'focus':'wow',yaw:-0.75,roll:-0.12*k,y:(t>30.8?0.18*Math.sin(PI*lin(t,30.82,31.2)):0),A:{lR:-1.25*k,lL:0,aLx:-0.5,aRx:-0.5,aLz:-0.9*k-0.3,aRz:0.9*k+0.3,eL:-0.3,eR:-0.3,hx:0.2}};});}
 else o.act(26.0,30.8,'none',function(t){return ext({yaw:yawTo(Q,[kf([[28.4,-1.1],[30,1.3]],t),1.5])*0.55},t<30?{face:'happy',y:0.05*Math.abs(Math.sin(t*5)),A:{aLx:-1.1,aRx:-1.1,aLz:0.25,aRz:-0.25,eL:-1.1,eR:-1.1}}:WOWP,t);});
 o.act(n==='bia'?31.3:30.85,31.8,'none',LAU);o.act(31.85,34.3,'none',STOMP(i%2),0);
 o.go(34.32,35.0,[PG0[n]],yawTo(PG0[n],DS)*0.6,'walk');
 o.act(35.0,37.2,'none',function(t){return {face:t<36?'search':'tongue',A:{aLx:-0.4,aRx:-1.45,aRz:-0.15,eR:-0.1,eL:-1.4,aLz:0.4}};});
 var yg=yawTo(PG0[n],[0,GZ+0.6]);o.act(37.25,40.95,'none',WOWP,yg*0.8);o.act(40.95,T.SPL,'none',function(t){var s=DUCK(i)(t);s.yaw=yg*0.8;return s;});
 var bk=[PG0[n][0]*1.08,PG0[n][1]-0.15];
 o.c.push(cust(T.SPL,43.2,function(t,u){var j=lin(t,T.SPL,T.SPL+0.5);return {p:L2(PG0[n],bk,ez(j)),yaw:yg*lerp(0.8,0.4,u),pose:'none',y:0.3*4*j*(1-j),face:u<0.6?'wow':'hide',A:{aLx:-1.1,aRx:-1.1,aLz:-1.0,aRz:1.0,eL:-0.3,eR:-0.3,hx:-0.15}};}));o.t=43.2;o.p=bk;o.y=yg*0.4;
 o.go(43.25,44.3,[FIN[n]],0,'walk');
 o.act(44.6,47.0,'none',function(t){return t>45&&t<46.2?ext({yaw:-0.25*SG[n]},WOWP,t):LAU(t);});
 o.wait(T.WAVE);waveEnd(o,n,i,T.WAVE,END,FIN[n]);});
// ----- Pipoca -----
var d=trk(DS,0,{idle:'sit',walk:'dwalk'});
d.act(0.3,2.4,'party');d.act(2.5,5.2,'sit',{tailF:34});d.act(5.2,10.9,'sit',function(t){return {yaw:PI-1.0*Math.cos(PI*lin(t,5.5,6.1))*(1-S(t,6.5,6.6))*1+0,hx:-0.15};},0);
d.act(10.95,13.2,'sit',function(t){return {yaw:PI*0.72,hx:-0.5*Math.sin(PI*lin(t,10.95,13.2))};});d.act(13.3,14.9,'bark',{},PI*0.72);d.act(15.2,19.9,'party',{},0);
d.act(20.1,21.3,'bark');d.act(21.45,24.9,'party');d.act(25.4,27.4,'sit');d.act(27.5,30.8,'sit',function(t){return {yaw:lerp(-2.2,2.2,ez(lin(t,28.4,30)))*-1+0,hx:0.1};});d.turn(30.9,0);d.act(31.2,34.2,'sit',{tailF:30});
// sequinho, todo prosa... não, não, não
d.go(34.3,34.75,[[0,4.3]],0,'drun');d.act(34.76,36.0,'party',{tailF:40});d.act(36.0,36.95,'sit',function(t){var k=Math.sin((t-36.0)*PI*2/0.32);return {yaw:0.38*k,hz:0.16*k};});
d.act(36.95,37.05,'sit');
// atrás da bexiga gigante, empurrando
d.c.push(cust(37.05,39.1,function(t){var z=kf([[37.2,-3.35],[39.1,GZ]],t);return {p:[0,z-1.55],yaw:0,pose:'drun',legs:null,hx:0.1,tailF:40};}));d.t=39.1;d.p=[0,GZ-1.55];d.y=0;
d.go(39.12,39.95,[[-1.1,-1.35],[-1.15,-0.2],[-1.1,1.4],[-0.35,1.75]],yawTo([-0.35,1.75],[0,GZ]),'drun');
var KP=[-0.35,1.75],KY2=yawTo(KP,[0,GZ]);
d.c.push(cust(39.95,40.95,function(t){var k=win(t,40.05,40.6,0.2);return {p:L2(KP,[-0.27,1.5],k),yaw:KY2,pose:'stand',hx:-0.25*k,pitch:-0.12*k,tailF:40};}));d.t=40.95;
d.act(40.95,T.SPL,'sit',function(t){return {hx:-0.35,tailF:44,y:0.05};});
d.c.push(cust(T.SPL,43.2,function(t,u){return {p:L2(KP,DF,ez(lin(u,0,0.5))),yaw:lerpAng(KY2,2*PI,ez(lin(u,0,0.5))),pose:'stand',y:0.95*4*lin(u,0,0.5)*(1-lin(u,0,0.5)),legs:[-0.9,-0.9,0.9,0.9].map(function(q){return q*(1-lin(u,0.4,0.55));}),tailA:0.1};}));d.t=43.2;d.p=DF;d.y=0;
d.act(43.2,44.9,'sit',function(t){return {hx:0.25,tailA:0.1,hz:0.12*Math.sin(t*3)};});
d.act(44.9,47.1,'stand',function(t){var k=win(t,44.95,47.05,0.25);return {roll:0.38*k*Math.sin(t*44),hz:-0.3*k*Math.sin(t*44+0.8),tailF:46,tailA:1.0};});
d.act(47.15,END+2,'hind',{lift:0.85,wig:0.6,tailF:34,hx:0.65});DG=d.c;
liftAll(0.1);
EXTRA=function(t){gig(t);bexigas(t);water(t);umb(t);};
BURST=[[T.SPL+0.05,[0,GZ],1.6],[47.5,[0,0.6],1.8]];
// ----- câmeras -----
var PA=PKs(PF).concat(PK(DS,1.4)),PCL=PKs(PCl).concat(PK(DS,1.4)),PSK=PA.concat([V(0,5.4,0)]),PGG=PKs(PG0).concat(PK(DS,1.2),[V(0,2.4,GZ)]),PFN=PKs(FIN).concat(PK(DF,1.3),[V(-2.75,1.6,0.3),V(2.75,1.6,0.3)]);
var FL=function(){return fit(PFN,0,18,44,{l:0.03,t:0.40,b:0.05,low:1});};
var PDG=PKs(PG0,2.35).concat(PK([0,4.3],1.4));
SH=[[0,2.6,CA(-14,-4,20,24,0,2.6,PCL,{l:0.03,t:0.33,b:0.06,low:1})],[2.6,5.0,CA(20,10,24,24,2.6,5,PCL)],[5.0,7.4,CA(-10,-4,26,28,5,7.4,PCL,{l:0.03,t:0.26,b:0.06,low:1})],[7.4,10.05,CA(0,8,34,36,7.4,10,PA)],[10.05,13.25,CA(-8,2,12,14,10.05,13.25,PSK)],[13.25,15.05,CA(-14,-10,26,24,13.25,15.05,PA)],
 [15.05,17.6,CA(10,-10,38,40,15.05,17.6,PA)],[17.6,20.0,CA(-12,4,44,40,17.6,20,PA)],[20.0,21.4,CA(12,8,26,28,20,21.4,PA)],[21.4,25.3,CA(-16,14,24,28,21.4,25.3,PA)],[25.3,27.4,CA(6,0,32,30,25.3,27.4,PA)],[27.4,30.0,CA(-6,6,22,22,27.4,30,PA)],[30.0,31.8,CA(12,16,24,24,30,31.8,PA)],[31.8,34.3,CA(0,-10,40,34,31.8,34.3,PA)],
 [34.3,36.95,CA(-5,4,9,9,34.3,36.95,PDG,{l:0.03,t:0.3,b:0.07,low:1})],[36.95,39.95,CA(-6,4,30,26,36.95,39.95,PGG)],[39.95,41.0,CA(-14,-10,24,24,39.95,41,PGG)],[41.0,42.15,CA(-8,0,20,16,41,42.15,PGG)],[42.15,43.3,CA(0,0,24,26,42.15,43.3,PGG.concat([V(0,3.6,0),V(-2.9,0.3,0.9),V(2.9,0.3,0.9)]))],[43.3,44.9,CA(8,0,28,24,43.3,44.9,PFN)],[44.9,47.0,CA(-10,-4,18,18,44.9,47,PFN,{l:0.03,t:0.3,b:0.05,low:1})],[47.0,48.0,function(t){return mixCam(CA(-4,-4,18,18,0,1,PFN,{l:0.03,t:0.3,b:0.05,low:1})(t),FL(),ez(lin(t,47,47.7)));}],[48.0,END+2,FL]];
EV=[];
