// ===== Carrinho de Rolimã — vídeo 104 (baião, história; tempos da transcrição) =====
makeBubs([]);
// cenário próprio: uma ladeira (esconde o quintal, guarda luzes, personagens e confete)
(function(){var keep=[dog.root,camera];NM0.forEach(function(n){keep.push(KIDS[n].root);});CONF.forEach(function(m){keep.push(m);});scene.children.forEach(function(o){if(o.isLight||keep.indexOf(o)>=0)return;o.visible=false;});})();
var END=51.6,T={SIT:5.9,GO:7.75,C1:13.9,C2:17.75,TOP:21.95,HOP:26.9,BRK:28.8,PGO:29.75,JMP:43.1,POF:45.35,END:END},NM=NM0;
var HT=8,ZA0=-20,ZB0=20,SLP=HT/(ZB0-ZA0);
function hR(z){function sm(u){return u<=0?0:(u>=1?u-0.5:u*u/2);}var w=5;return HT-SLP*w*(sm((z-ZA0+w/2)/w)-sm((z-ZB0+w/2)/w));}
function pR(z){return Math.atan2(hR(z-0.15)-hR(z+0.15),0.3);}
(function(){function strip(w,z0,z1,c,dy,seg){var g=new THREE.PlaneGeometry(w,z1-z0,1,seg);g.rotateX(-PI/2);var p=g.attributes.position;for(var i=0;i<p.count;i++){var z=p.getZ(i)+(z0+z1)/2;p.setXYZ(i,p.getX(i),hR(z)+dy,z);}g.computeVertexNormals();var m=new THREE.Mesh(g,mat(c,{roughness:0.8}));m.receiveShadow=true;scene.add(m);return m;}
 strip(90,-70,70,0x49b85f,0,280);strip(4.6,-40,46,0xd9b77a,0.04,172);
 var n=0,d=new THREE.Object3D(),im=new THREE.InstancedMesh(studG,mat(0x49b85f),9000);for(var z=-40;z<46;z+=0.75)for(var x=-16;x<=16;x+=0.75){if(Math.abs(x)<2.7)continue;d.position.set(x,hR(z)+0.04,z);d.rotation.set(pR(z),0,0);d.updateMatrix();if(n<9000)im.setMatrixAt(n++,d.matrix);}im.count=n;im.receiveShadow=true;scene.add(im);
 // meio-fio colorido
 var a=new THREE.InstancedMesh(new THREE.BoxGeometry(0.34,0.26,0.96),mat(0xffffff),200),b=new THREE.InstancedMesh(new THREE.BoxGeometry(0.34,0.26,0.96),mat(0xe0484f),200),na=0,nb=0,k=0;for(z=-39.5;z<46;z+=1,k++)[-2.45,2.45].forEach(function(x){d.position.set(x,hR(z)+0.12,z);d.rotation.set(pR(z),0,0);d.updateMatrix();if(k%2)a.setMatrixAt(na++,d.matrix);else b.setMatrixAt(nb++,d.matrix);});a.count=na;b.count=nb;[a,b].forEach(function(m){m.castShadow=true;m.receiveShadow=true;scene.add(m);});
 // árvores, flores, casinhas, nuvens
 [[-7,-30],[8,-27],[-9,-20],[7.5,-14],[-7,-9],[9,-4],[-8.5,1],[7,7],[-7,12],[8.5,16],[-9,22],[8,27],[-8,32],[9,37],[-13,-14],[14,-21],[13,1],[-14,7],[14,12],[-14,27]].forEach(function(q,i){makeTree(q[0],q[1],0.95+0.35*rnd(i)).position.y=hR(q[1])-0.1;});
 for(var i=0;i<46;i++){var sx=i%2?1:-1,fz=-36+i*1.75,fx=sx*(5.0+1.3*rnd(i+5));var s=box(0.07,0.5,0.07,0x2f9e5b);s.position.set(fx,hR(fz)+0.25,fz);scene.add(s);var f=box(0.3,0.3,0.14,[0xff5d8f,0xffd23f,0xffffff,0xc39bff][i%4]);f.position.set(fx,hR(fz)+0.58,fz);scene.add(f);var ff=box(0.12,0.12,0.16,0xffb300);ff.position.set(fx,hR(fz)+0.58,fz+0.01);scene.add(ff);}
 [[0,-44,0xe0484f],[-11,-42,0x4a8cff],[11,-42,0xff9f1c]].forEach(function(q){var h=new THREE.Group();h.position.set(q[0],HT,q[1]);scene.add(h);for(var r=0;r<5;r++){var w=box(5,0.5,2.6,r%2?0xf4f1e8:0xe6e0cf);w.position.y=0.25+r*0.5;h.add(w);}var ro=box(5.6,0.4,3.2,q[2]);ro.position.y=2.7;h.add(ro);var r2=box(4.2,0.4,2.4,q[2]);r2.position.y=3.1;h.add(r2);var dr=box(1,1.6,0.06,0x4a5bd1);dr.position.set(0,0.8,1.32);h.add(dr);[-1.6,1.6].forEach(function(x){var wi=box(0.9,0.8,0.06,0xa9d4f0);wi.position.set(x,1.5,1.32);h.add(wi);});});
 [[-12,24,-66],[10,27,-70],[0,22,-64],[18,21,-60]].forEach(function(c){for(var i=0;i<3;i++){var b=box(6-i*0.9,1.6,2.4,0xffffff);b.position.set(c[0]+i*2.2-2.2,c[1]+(i==1?1.1:0),c[2]);b.castShadow=false;scene.add(b);}});
 // faixa quadriculada de largada
 for(i=0;i<12;i++)for(var j=0;j<2;j++){var q=box(0.37,0.02,0.37,(i+j)%2?0xffffff:0x2b2f3a);q.position.set(-2.03+i*0.37,hR(-21)+0.07,-21+j*0.37);q.castShadow=false;scene.add(q);}
 [-2.9,2.9].forEach(function(x){var p=box(0.12,2.6,0.12,0xffffff);p.position.set(x,HT+1.3,-21);scene.add(p);for(var a=0;a<4;a++)for(var b=0;b<3;b++){var c=box(0.24,0.24,0.04,(a+b)%2?0xffffff:0x2b2f3a);c.position.set(x+(x<0?-1:1)*(0.18+a*0.24),HT+2.45-b*0.24,-21);scene.add(c);}});
})();
// ----- cones e rampinha -----
var CONES=[[0.0,-14.5],[0.0,-9.5],[0.0,-4.5],[0.0,0.5]];
CONES.forEach(function(q){var g=new THREE.Group();g.position.set(q[0],hR(q[1])+0.05,q[1]);g.rotation.x=pR(q[1]);g.scale.setScalar(0.85);scene.add(g);var b=box(0.66,0.08,0.66,0xff7a1a);b.position.y=0.04;g.add(b);var c=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.25,0.8,18),mat(0xff7a1a));c.position.y=0.46;c.castShadow=true;g.add(c);var w=new THREE.Mesh(new THREE.CylinderGeometry(0.135,0.185,0.2,18),mat(0xffffff));w.position.y=0.5;g.add(w);});
var RZ=24.5,RH=0.95;
(function(){var g=new THREE.Group();g.position.set(0,0.05,RZ);scene.add(g);var s=new THREE.Shape();s.moveTo(-2.4,0);s.lineTo(0,RH);s.lineTo(0,0);s.closePath();var m=new THREE.Mesh(new THREE.ExtrudeGeometry(s,{depth:2.2,bevelEnabled:false}),mat(0xffd23f));m.rotation.y=-PI/2;m.position.x=1.1;m.castShadow=true;m.receiveShadow=true;g.add(m);
 [-0.75,0,0.75].forEach(function(x){var a=box(0.2,0.03,1.6,0xff5d8f);a.position.set(x,RH*0.5+0.03,-1.2);a.rotation.x=-Math.atan2(RH,2.4);g.add(a);});})();
// ----- montinho de folhas -----
var PZ=32.2,LEAF=[];
(function(){var LC=[0xff9f1c,0xe8572a,0xffd23f,0xc94f2c,0xf2b134,0x9acb3c];var m=new THREE.Mesh(new THREE.SphereGeometry(1,28,16),mat(0xd9772b,{roughness:0.95}));m.scale.set(1.75,0.95,1.5);m.position.set(0,0,PZ);m.castShadow=true;scene.add(m);
 LC.forEach(function(c,ci){var im=new THREE.InstancedMesh(new THREE.BoxGeometry(0.3,0.05,0.22),mat(c,{roughness:0.9}),110),d=new THREE.Object3D();for(var i=0;i<110;i++){var a=rnd(i*7+ci*131)*2*PI,e=Math.acos(rnd(i*3+ci*57)),r=1+0.05*rnd(i);d.position.set(1.75*r*Math.sin(e)*Math.cos(a),0.95*r*Math.cos(e)+0.02,PZ+1.5*r*Math.sin(e)*Math.sin(a));d.rotation.set(rnd(i+ci)*3,rnd(i+9)*6,rnd(i+17)*3);d.updateMatrix();im.setMatrixAt(i,d.matrix);}im.castShadow=true;scene.add(im);});
 for(var i=0;i<130;i++){var b=box(0.28,0.05,0.2,LC[i%6]);b.visible=false;scene.add(b);LEAF.push(b);}})();
// ----- carrinho -----
var CART=new THREE.Group();CART.rotation.order='YXZ';scene.add(CART);var WHL=[],SH0=0.46,LEV,FAX;
(function(){for(var i=0;i<4;i++){var p=box(0.27,0.09,2.35,i%2?0xd79a55:0xc98a45);p.position.set(-0.42+i*0.28,0.36,0);CART.add(p);}
 var bk=box(1.12,0.5,0.09,0xe0484f);bk.position.set(0,0.63,-1.1);bk.rotation.x=-0.15;CART.add(bk);var st=box(1.0,0.06,0.5,0x4a8cff);st.position.set(0,0.43,-0.75);CART.add(st);
 FAX=new THREE.Group();FAX.position.set(0,0.24,0.85);CART.add(FAX);var f=box(1.7,0.14,0.2,0x8b5a2b);FAX.add(f);var r=box(1.5,0.14,0.2,0x8b5a2b);r.position.set(0,0.24,-0.85);CART.add(r);
 [[FAX,-0.86,0,0],[FAX,0.86,0,0],[CART,-0.78,0.24,-0.85],[CART,0.78,0.24,-0.85]].forEach(function(q){var g=new THREE.Group();g.position.set(q[1],q[0]===FAX?-0.03:0.21,q[3]);q[0].add(g);var o=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.2,0.13,22),mat(0xb9c3cf,{metalness:0.5,roughness:0.25}));o.rotation.z=PI/2;o.castShadow=true;g.add(o);var h=new THREE.Mesh(new THREE.CylinderGeometry(0.09,0.09,0.16,14),mat(0x4b5563));h.rotation.z=PI/2;g.add(h);for(var k=0;k<5;k++){var b=new THREE.Mesh(new THREE.SphereGeometry(0.035,8,6),mat(0xffffff));b.position.set(q[1]<0?-0.07:0.07,0.14*Math.sin(k*1.257),0.14*Math.cos(k*1.257));g.add(b);}WHL.push(g);});
 var nb=box(0.6,0.34,0.05,0xffffff);nb.position.set(0,0.5,1.2);CART.add(nb);var pw=new THREE.Mesh(new THREE.CylinderGeometry(0.07,0.07,0.04,14),mat(0x7a5cf0));pw.rotation.x=PI/2;pw.position.set(0,0.46,1.23);CART.add(pw);[-0.1,0,0.1].forEach(function(x){var q=new THREE.Mesh(new THREE.CylinderGeometry(0.035,0.035,0.04,10),mat(0x7a5cf0));q.rotation.x=PI/2;q.position.set(x,0.57-Math.abs(x)*0.3,1.23);CART.add(q);});
 // freio (alavanca) à direita
 LEV=new THREE.Group();LEV.position.set(0.66,0.4,0.15);CART.add(LEV);var l=box(0.08,0.62,0.08,0x2b2f3a);l.position.y=0.31;LEV.add(l);var kn=new THREE.Mesh(new THREE.SphereGeometry(0.11,14,10),mat(0xff3b5c));kn.position.y=0.66;LEV.add(kn);
 // buzina à esquerda
 var hg=new THREE.Group();hg.position.set(-0.62,0.46,0.55);CART.add(hg);var c=new THREE.Mesh(new THREE.ConeGeometry(0.14,0.3,16,1,true),mat(0xffd23f,{side:2}));c.rotation.x=-PI/2;c.position.z=0.16;hg.add(c);var bb=new THREE.Mesh(new THREE.SphereGeometry(0.1,12,10),mat(0x222222));bb.position.z=-0.06;hg.add(bb);CART.horn=hg;})();
// ----- capacetes -----
function helm(parent,s,x,y,z,c){var g=new THREE.Group();g.position.set(x,y,z);g.scale.setScalar(s);parent.add(g);var m=new THREE.Mesh(new THREE.SphereGeometry(0.68,24,14,0,2*PI,0,PI/2),mat(c,{roughness:0.2}));m.scale.set(1,0.8,1.04);m.castShadow=true;g.add(m);var r=new THREE.Mesh(new THREE.CylinderGeometry(0.7,0.7,0.1,24),mat(0xffffff));g.add(r);var b=box(0.18,0.1,1.1,0xffffff);b.position.y=0.53;g.add(b);var v=box(0.8,0.06,0.3,c);v.position.set(0,0,0.72);g.add(v);return g;}
helm(KIDS.leo.head,1,0,0.78,0,0x2f7de0);helm(KIDS.bia.head,1,0,0.78,0,0xff4f9a);helm(KIDS.teo.head,1,0,0.78,0,0xff8a1c);helm(KIDS.duda.head,1,0,0.78,0,0x1fb87a);
var DH=helm(dog.head,0.42,0,0.17,-0.02,0xe0303f);
// ----- movimento do carrinho -----
// cada descida: [t0,t1,z0,z1,função x(z)]
function slalom(z){var k=S(z,-19,-15)*(1-S(z,2,5));return 1.3*k*Math.sin((z+14.5)/5*PI+PI/2);}
function zRun(t,t0,t1,z0,z1,acc){var u=lin(t,t0,t1);return z0+(z1-z0)*(acc?lerp(u*u*(2-u)/1,u,0.35):u);}
var ZTOP=-22.6;
function ride(t){
 if(t<T.GO-0.95)return [ZTOP,0];
 if(t<T.C1){var u=lin(t,T.GO-0.95,T.C1);return [ZTOP+lerp(0,36,Math.pow(u,1.55)),1];}
 if(t<T.C2)return [-17+(t-T.C1)*5.2,1];
 if(t<T.TOP)return [-13+(t-T.C2)*5.6,1];
 if(t<T.PGO)return [ZTOP,0];
 var z1=ZTOP+lerp(0,RZ-ZTOP,Math.pow(lin(t,T.PGO,T.JMP),1.22));if(t<T.JMP)return [z1,1];
 if(t<T.POF)return [lerp(RZ,PZ-1.3,lin(t,T.JMP,T.POF-0.55)),2];
 return [PZ-1.3,0];}
function cartF(t){var r=ride(t),z=r[0],x=0,y=hR(z)+0.05,pt=pR(z),yw=0,run=(t<T.C1&&t>=T.GO-0.95)||(t>=T.PGO&&t<T.JMP),mid=(t>=T.C1&&t<T.TOP);
 if(run){x=slalom(z);yw=Math.atan2(slalom(z+0.2)-slalom(z-0.2),0.4)*0.85;}
 if(mid){var sg=t<T.C2?1:-1;x=sg*1.3+0.1*Math.sin(t*2.6);yw=0.1*Math.cos(t*2.6);}
 var ro=r[1]===1?0.02*Math.sin(t*31):0;if(r[1]===1)y+=0.018*Math.abs(Math.sin(t*23));
 if(t>=T.PGO&&t<T.JMP&&z>RZ-2.4){y+=RH*(z-(RZ-2.4))/2.4;pt=-Math.atan2(RH,2.4)*S(z,RZ-2.6,RZ-1.6);}
 if(t>=T.JMP&&t<T.POF){var tl=T.POF-0.55,u=lin(t,T.JMP,tl);y=0.05+RH*(1-u)+1.9*4*u*(1-u);pt=lerp(-0.38,0.3,u)*(1-S(t,tl,tl+0.15));ro=0;if(t>tl)y=0.05;}
 return {x:x,y:y,z:z,yaw:yw,pitch:pt,roll:ro};}
var _cm=new THREE.Object3D();_cm.rotation.order='YXZ';
function loc(c,a,b,d){_cm.position.set(c.x,c.y,c.z);_cm.rotation.set(c.pitch,c.yaw,c.roll);_cm.updateMatrixWorld(true);return _cm.localToWorld(V(a,b,d));}
// criança sentada no carrinho: d = posição no comprimento
function seated(d,face,A,o){return function(t){var c=cartF(t),q=loc(c,0,SH0-0.55,d);return ext({p:[q.x,q.z],y:q.y-GROUND_Y,abs:1,yaw:c.yaw,pitch:c.pitch,roll:c.roll+(c.yaw*-0.25),pose:'sitg',face:typeof face==='function'?face(t):face,A:typeof A==='function'?A(t):A},o,t);};}
var STEER=function(t){var c=cartF(t);return {aLx:-1.15+0.25*c.yaw,aRx:-1.15-0.25*c.yaw,aLz:0.15,aRz:-0.15,eL:-0.25,eR:-0.25};};
var UPA=function(t){return {aLx:-2.8,aRx:-2.8,aLz:-0.3+0.15*Math.sin(t*9),aRz:0.3+0.15*Math.sin(t*9+1),eL:-0.15,eR:-0.15};};
var YAY=function(t){return {face:'happy',y:0.16*Math.abs(Math.sin(t*7))};};
// altura automática do chão
stateOf=function(n,t){var s=clipAt(TL[n],t);if(!s.abs)s.y=(s.y||0)+hR(s.p[1])+0.04;return s;};
var SP={leo:[-1.75,-24.4],bia:[-1.7,-22.4],teo:[1.75,-22.4],duda:[1.75,-24.4]};
NM.forEach(function(n,i){var o=trk(n==='bia'?[-0.45,ZTOP-2.0]:SP[n],n==='bia'?0:yawTo(SP[n],[0,ZTOP+2.5])*0.5,{});TL[n]=o.c;var y0=yawTo(SP[n],[0,ZTOP+2.5])*0.45;
 if(n==='leo'){ // mostra o carrinho, senta e desce
  o.act(0,2.5,'cheer',YAY,y0);o.act(2.55,4.5,'dance',{st:0});
  o.go(4.6,5.6,[[-1.3,-22.9],[-1.15,ZTOP-0.35]],PI/2,'walk');
  o.c.push(cust(5.6,6.2,function(t,u){var s=seated(-0.42,'happy',STEER)(t),p=[-1.15,ZTOP-0.35],k=ez(u);return {p:L2(p,s.p,k),abs:1,y:lerp(HT+0.04,s.y+GROUND_Y,k)+0.45*Math.sin(PI*u),yaw:lerpAng(PI/2,0,k),pose:'none',face:'happy',A:{aLx:-1.1,aRx:-1.1,lL:-PI/2*k,lR:-PI/2*k}};}));
  o.c.push(cust(6.2,T.C1,seated(-0.42,function(t){return t<8.8?'wow':(t>12.2&&t<13.2?'focus':'happy');},function(t){var a=STEER(t);if(t>11.9&&t<13.1){var h=Math.abs(Math.sin((t-12.0)*PI*1.8));a.aLx=-0.75+0.15*h;a.aLz=0.05;a.eL=-0.1;}return a;})));o.t=T.C1;}
 if(n==='bia'){o.act(0,2.5,'cheer',YAY);o.act(2.55,4.4,'dance',{st:3});o.act(4.5,6.2,'clap');
  // empurrão
  o.c.push(cust(o.t,6.8,function(t,u){return {p:L2([-0.45,ZTOP-2.0],[0,ZTOP-1.72],ez(u)),yaw:0,pose:'walk',face:'focus',A:{aLx:lerp(-0.4,-1.4,u),aRx:lerp(-0.4,-1.4,u),aLz:0.1,aRz:-0.1,eL:-0.1,eR:-0.1}};}));
  o.c.push(cust(6.8,8.05,function(t){var c=cartF(t);return {p:[c.x,c.z-1.72],yaw:0,pose:'run',pitch:0.22,face:'focus',A:{aLx:-1.5,aRx:-1.5,aLz:0.1,aRz:-0.1,eL:-0.1,eR:-0.1}};}));
  o.c.push(cust(8.05,T.C1,function(t){var z=cartF(8.05).z-1.72+1.6*(1-Math.exp(-(t-8.05)*1.6));return {p:[0,z],yaw:0,pose:t<8.6?'run':'cheer',face:'happy'};}));o.t=T.C1;}
 if(n==='teo'||n==='duda'){o.act(0,2.5,'cheer',YAY,y0);o.act(2.55,4.4,'dance',{st:STY[n]});o.act(4.5,6.6,'clap');o.act(6.7,T.C1,'cheer',YAY);}
 // refrão 1: Bia + Duda; depois Teo + Léo
 if(n==='bia')o.c.push(cust(T.C1,T.C2,seated(0.28,function(t){return Math.floor(t*1.2)%2?'tongue':'happy';},UPA)));
 if(n==='duda')o.c.push(cust(T.C1,T.C2,seated(-0.68,'happy',UPA)));
 if(n==='teo'||n==='leo')o.c.push(cust(T.C1,T.C2,function(t){return {p:[n==='leo'?-4.4:4.4,-3+i*0.4],yaw:n==='leo'?0.6:-0.6,pose:'cheer',face:'happy'};}));
 if(n==='teo')o.c.push(cust(T.C2,T.TOP,seated(0.28,function(t){return t<19.9?'wow':'tongue';},UPA)));
 if(n==='leo')o.c.push(cust(T.C2,T.TOP,seated(-0.68,'happy',UPA)));
 if(n==='bia'||n==='duda')o.c.push(cust(T.C2,T.TOP,function(t){return {p:[n==='bia'?-4.4:4.4,4+i*0.4],yaw:n==='bia'?0.6:-0.6,pose:'cheer',face:'happy'};}));
 // no alto de novo: roda de conversa/dança, o Pipoca apronta
 var Q={leo:[-1.75,-25.0],bia:[-0.6,-26.2],teo:[0.7,-26.2],duda:[1.8,-25.0]}[n],yq=yawTo(Q,[0,-25.0]);
 o.t=T.TOP;o.p=Q;o.y=0;
 o.act(T.TOP,24.2,'dance',{st:STY[n]});o.act(24.3,26.8,'laugh',{},yq*0.75);o.act(26.85,28.7,'clap',{},yq*0.6);
 o.act(28.8,30.3,'none',{face:'wow',A:{aLx:-1.5,aRx:-1.5,aLz:0.25,aRz:-0.25,eL:-1.75,eR:-1.75}},yawTo(Q,[0,ZTOP])*0.9);
 // correria atrás dele
 var L={leo:[-1.5,0],bia:[-0.55,1.1],teo:[0.6,0.35],duda:[1.55,-0.6]}[n];
 o.c.push(cust(30.35,T.C2*0+45.0,function(t){var s=Math.max(0,t-30.4),z0=Q[1],z=z0+Math.min(s*s*1.6,2.6*(s-0.8)+1.0>0?1e9:0);z=z0+(s<0.9?1.45*s*s:1.17+2.62*(s-0.9));var g=lerp(Q[0],L[0],S(t,30.4,31.6));var zz=z+L[1]*S(t,30.4,32);
   // desvia dos cones e da rampa
   var x=g;CONES.concat([[0,23.4],[0,24.2]]).forEach(function(c,ci){var w=ci>3?2.6:1.5,k=Math.max(0,1-Math.abs(zz-c[1])/w);if(Math.abs(g)<1.3)x=lerp(x,(g<0?-1:1)*(ci>3?1.55:0.8),ez(Math.min(1,k*1.8)));});
   var fin={leo:[-2.55,32.2],bia:[-1.55,30.25],teo:[1.55,30.25],duda:[2.55,32.2]}[n];
   return {p:[x,zz],yaw:0,pose:'run',face:t<37.4?'wow':'happy',A:{aLx:-1.5+0.5*Math.sin(t*9),aRx:-2.0+0.4*Math.sin(t*9+1),aLz:-0.1,aRz:0.1,eL:-0.2,eR:-0.2}};}));
 // chegam no montinho e se jogam em volta
 var F={leo:[-2.35,32.0],bia:[-1.2,30.15],teo:[1.2,30.15],duda:[2.35,32.0]}[n],G0={leo:[-2.7,27.0],bia:[-1.75,25.6],teo:[1.75,25.6],duda:[2.7,27.0]}[n];
 o.c.push(cust(45.0,46.4,function(t){var u=lin(t,45.0,46.35),q=L2(G0,F,u);return {p:q,yaw:lerpAng(yawTo(G0,F),0,S(t,46.1,46.4)),pose:u<1?'run':'stand',face:'wow'};}));
 o.c.push(cust(46.4,48.3,function(t){return {p:F,yaw:yawTo(F,[0,33.6])*0.45*(1-S(t,47.8,48.3)),pose:(i%2)?'clap':'cheer',face:(i%2)?'happy':'tongue',y:0.06*Math.abs(Math.sin(t*7+i))};}));
 o.c.push(cust(48.3,END+2,function(t){return {p:F,yaw:0,pose:'wave',b:t*BPM/60+(i%2)*0.5,face:(Math.floor(t)%3)?'happy':'tongue'};}));});
// ----- Pipoca -----
var d=trk([0.2,ZTOP+2.2],0,{idle:'sit',walk:'dwalk'});
d.act(0,2.4,'party');d.act(2.5,4.4,'bark');d.act(4.5,6.6,'sit',{tailF:34});d.act(6.6,6.8,'stand');
d.c.push(cust(6.8,11.0,function(t){return {p:[lerp(1.75,3.2,S(t,7.3,8.1)),cartF(6.8).z+1.6+Math.min(4.5,(t-6.8)*3.4)],yaw:0.1,pose:t<8.1?'drun':'bark'};}));
// no meio da pista: "deixa eu passar!"
var ZD=8.6;
d.c.push(cust(11.0,12.7,function(t){return {p:[0.0,ZD],yaw:lerpAng(0.2,PI,S(t,12.15,12.35)),pose:'sit',hx:t>12.35?-0.2:0,tailF:t>12.35?50:18,y:t>12.35?0.06*Math.abs(Math.sin(t*14)):0};}));
d.c.push(cust(12.7,13.25,function(t,u){return {p:[lerp(0,-2.0,u)*1.0,ZD+0.3*u],yaw:lerpAng(PI,-PI/2,ez(u)),pose:'stand',y:1.5*4*u*(1-u),legs:[-1,-1,1,1],tailF:50};}));
d.c.push(cust(13.25,T.C1,function(t){return {p:[-2.0,ZD+0.3],yaw:lerpAng(-PI/2,0.5,S(t,13.25,13.5)),pose:'bark'};}));
d.c.push(cust(T.C1,T.C2,function(t){var c=cartF(t);return {p:[-1.25,c.z+0.7],yaw:0,pose:'drun',tailF:40};}));
d.c.push(cust(T.C2,T.TOP,function(t){var c=cartF(t);return {p:[1.25,c.z+0.7],yaw:0,pose:'drun',tailF:40};}));
// apronta: sobe no carrinho e solta o freio
d.t=T.TOP;d.p=[1.75,-22.2];d.y=0;
d.act(T.TOP,23.9,'sit',{tailF:26});
d.c.push(cust(23.9,25.3,function(t){var h=Math.sin((t-23.9)*4.5);return {p:[1.75,-22.2],yaw:0.9*h,pose:'stand',tailF:34,hx:-0.05};}));d.t=25.3;
d.go(25.4,26.6,[[1.75,-23.4],[1.35,ZTOP-0.75]],-PI/2,'sniff',{tailF:12,tailA:0.3});d.turn(26.65,-PI/2);
function onCart(dz,o){return function(t){var c=cartF(t),q=loc(c,0,SH0+0.03,dz);return ext({p:[q.x,q.z],abs:1,y:q.y,yaw:c.yaw,pitch:c.pitch,roll:c.roll-c.yaw*0.25,pose:'none',tailF:40,tailA:1.1},o,t);};}
d.c.push(cust(T.HOP,27.45,function(t,u){var s=onCart(-0.25)(t),a=[1.35,ZTOP-0.75];return {p:L2(a,s.p,u),abs:1,y:lerp(HT+0.04,s.y,u)+0.75*4*u*(1-u),yaw:lerpAng(-PI/2,0,u),pose:'stand',legs:[-0.7,-0.7,0.7,0.7],tailF:40};}));
d.c.push(cust(27.45,28.45,onCart(-0.25,function(t){return {hx:-0.1,tailF:44};})));
d.c.push(cust(28.45,T.PGO,onCart(-0.25,function(t){var k=S(t,28.5,28.8)*(1-S(t,29.35,29.6));return {yaw:0.75*k,hx:0.15*k,legs:[0,-1.5*k,0,0]};})));
d.c.push(cust(T.PGO,T.JMP,onCart(-0.25,function(t){var a=t<32.1;return {hx:a?0.0:-0.2+0.1*Math.sin(t*10),legs:[-0.35,-0.35,0.35,0.35],hzz:1,tailF:a?60:36,hz:a?0.15*Math.sin(t*22):0.12*Math.sin(t*5)};})));
d.c.push(cust(T.JMP,T.POF,function(t){var u=lin(t,T.JMP,T.POF),c=cartF(T.JMP),q=loc(c,0,SH0+0.03,-0.25);var z=lerp(q.z,PZ+0.35,u),y=lerp(q.y,0.4,u)+2.6*4*u*(1-u);return {p:[0,z],abs:1,y:y,yaw:0,pitch:2*PI*ez(lin(u,0.15,0.9)),pose:'stand',legs:[-1.0+0.4*Math.sin(t*20),-1.0-0.4*Math.sin(t*20),1.0,1.0],tailF:50};}));
// some nas folhas e aparece a cabecinha
d.c.push(cust(T.POF,46.25,function(t){return {p:[0,PZ+0.75],abs:1,y:-0.9,yaw:0,pose:'stand'};}));
d.c.push(cust(46.25,END+2,function(t){var k=back(lin(t,46.25,46.65)),b=Math.abs(Math.sin(t*BPM/60*PI));return {p:[0,PZ+0.85],abs:1,y:lerp(-0.9,0.62,k)+0.1*b*(t>47?1:0),yaw:0.15*Math.sin(t*3),pitch:-0.15,pose:'stand',hx:(t>48.35&&t<49.3&&(t*3)%1<0.4)?-0.4:0,hz:t<47.3&&t>46.6?0.4*Math.sin(t*24):0.1*Math.sin(t*4),tailF:40};}));DG=d.c;
dogState=function(t){var s=clipAt(DG,t);if(!s.abs)s.y=(s.y||0)+hR(s.p[1])+0.04;return s;};
// folhinha na cabeça do Pipoca
var LFH=(function(){var b=box(0.3,0.04,0.2,0xffd23f);b.position.set(0.05,0.47,0.0);b.rotation.set(0.2,0.5,0.25);dog.head.add(b);return b;})();
var sunR=null;scene.children.forEach(function(o){if(o.isDirectionalLight)sunR=o;});scene.add(sunR.target);
// riscos de vento
var WND=[];for(var i=0;i<16;i++){var m=new THREE.Mesh(new THREE.BoxGeometry(0.035,0.035,1.5),new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0.7}));scene.add(m);WND.push(m);}
EXTRA=function(t){var c=cartF(t);CART.position.set(c.x,c.y,c.z);CART.rotation.set(c.pitch,c.yaw,c.roll);WHL.forEach(function(w){w.rotation.x=c.z/0.2;});FAX.rotation.y=clamp(c.yaw*0.8,-0.4,0.4);
 LEV.rotation.x=t<T.BRK||t>=T.POF?-0.45:lerp(-0.45,0.7,back(lin(t,T.BRK,T.BRK+0.25)));if(t<T.TOP)LEV.rotation.x=t>6.5?0.7:-0.45;
 var hk=(t>11.95&&t<13.2)?Math.abs(Math.sin((t-12.0)*PI*1.8)):0;CART.horn.scale.setScalar(1+0.5*hk);
 var fz=t<T.POF?c.z:PZ;if(t<T.GO)fz=ZTOP;sunR.target.position.set(0,hR(fz),fz);sunR.position.set(9,hR(fz)+22,fz+14);
 LFH.visible=t>46.2;
 var mv1=(t>9&&t<T.TOP)||(t>31&&t<T.JMP+1.2);WND.forEach(function(m,i){m.visible=mv1;if(!mv1)return;var u=((t*2.2+i*0.618)%1),sx=i%2?1:-1;m.position.set(c.x*0.5+sx*(0.95+0.9*rnd(i+3)),c.y+0.5+2.2*rnd(i+11),c.z+3.2-7*u);m.rotation.x=c.pitch;m.material.opacity=0.75*Math.sin(PI*u);m.scale.z=0.6+0.8*rnd(i);});
 LEAF.forEach(function(b,i){var f=t-T.POF;if(f<-0.02||f>3.2){b.visible=false;return;}var a=i*2.399,v=0.8+(i%7)*0.42,vy=3.4+(i%9)*0.55,tt=Math.max(0,f),y;y=0.8+vy*tt-3.4*tt*tt;if(tt>0.6)y=Math.max(y,0.8+vy*0.6-3.4*0.36-(tt-0.6)*1.25);b.visible=y>0.05;var ro=Math.min(1,tt*1.6);b.position.set(Math.cos(a)*v*ro*1.5+0.15*Math.sin(t*4+i),y,PZ+0.2+Math.sin(a)*v*ro*1.1);b.rotation.set(t*3+i,t*2+i,i);});};
// confete na altura certa
BURST=[[48.5,[0,PZ],2.6]];
// ----- câmeras -----
function PK3(x,y,z,h,w){w=w||0.65;h=h||2.9;return [V(x-w,y,z-0.5),V(x+w,y,z+0.5),V(x-w,y,z+0.5),V(x+w,y,z-0.5),V(x-0.5,y+h,z),V(x+0.5,y+h,z)];}
function ringP(){var P=[];NM.forEach(function(n){P=P.concat(PK3(SP[n][0],HT,SP[n][1],2.9));});return P.concat(PK3(0.2,HT,ZTOP+2.3,1.3));}
var PTOP=ringP(),PQ=PK3(-1.75,HT,-25,2.9).concat(PK3(1.8,HT,-25,2.9),PK3(0,HT,-26.2,2.9),PK3(0,HT,ZTOP+1.0,1.0,1.0),PK3(1.8,HT,-22.2,1.2,0.5)),PQ2=PK3(-1.75,HT,-25,2.9).concat(PK3(1.8,HT,-25,2.9),PK3(0,HT,ZTOP+1.0,1.0,1.0)),PDC=PK3(0,HT,ZTOP,1.75,1.0).concat(PK3(0,HT,ZTOP+1.1,0.8,0.8));
function cartP(t,h,xs){var c=cartF(t),q=c.x*(t>=T.C1&&t<T.TOP?1:0.5);return PK3(q,c.y,c.z-0.6,h||3.0,1.25).concat(PK3(q,c.y,c.z+1.1,1.0,1.0),xs||[]);}
var MM={l:0.05,t:0.21,b:0.07,low:1};
function CC2(a0,a1,e0,e1,t0,t1,h,m,ex){return function(t){var u=ez(lin(t,t0,t1));var f=fit(cartP(t,h,ex?ex(t):null),lerp(a0,a1,u),lerp(e0,e1,u),46,m||MM);return f;};}
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.05,low:1});};}
var side=function(x){return function(t){var c=cartF(t);return PK3(x,c.y-0.1,c.z+1.2,1.2,0.5);};};
var chase=function(t){var P=[];NM.forEach(function(n){var s=clipAt(TL[n],t);P=P.concat(PK3(s.p[0],hR(s.p[1]),s.p[1],2.9));});return P;};
var PEND=PK3(-2.35,0,32,3.0).concat(PK3(2.35,0,32,3.0),PK3(0,0,PZ+1.2,1.8,1.6),PK3(-1.2,0,30.15,3.0),PK3(1.2,0,30.15,3.0));
var FL=function(){return fit(PEND,0,17,44,{l:0.04,t:0.37,b:0.05,low:1});};
var dgP=function(t,h,w){var q=dogState(t);return PK3(q.p[0],q.y,q.p[1],h||1.2,w||0.5);};
SH=[[0,5.2,CA(-20,10,20,16,0,5.2,PTOP)],[5.2,6.7,CA(-14,-6,15,13,5.2,6.7,PTOP)],[6.7,8.3,function(t){var c=cartF(t);return fit(PK3(0,c.y,c.z+0.4,2.6,1.0).concat(PK3(0,hR(c.z-1.9),c.z-1.9,2.9,0.8),dgP(t),PK3(-1.8,HT,Math.max(c.z-1.5,-24),2.5)),lerp(10,2,lin(t,6.7,8.3)),13,46,MM);}],
 [8.3,11.4,CC2(-24,-10,14,12,8.3,11.4,2.9)],[11.4,T.C1,function(t){var P=cartP(t,2.9);P=P.concat(PK3(-1.0,hR(ZD),ZD,1.3,1.4));return fit(P,lerp(16,6,lin(t,11.4,13.9)),20,46,MM);}],
 [T.C1,T.C2,CC2(22,8,10,13,T.C1,T.C2,3.0,null,side(-1.3))],[T.C2,T.TOP,CC2(-26,-8,12,10,T.C2,T.TOP,3.0,null,side(1.3))],
 [T.TOP,24.4,CA(-12,0,20,18,T.TOP,24.4,PQ)],[24.4,27.2,CA(22,14,18,16,24.4,27.2,PQ)],[27.2,T.PGO,CA(12,4,11,9,27.2,T.PGO,PQ2,{l:0.03,t:0.22,b:0.07,low:1})],
 [T.PGO,32.0,function(t){var P=cartP(t,1.6);NM.forEach(function(n){var s=clipAt(TL[n],t);P=P.concat(PK3(s.p[0],hR(s.p[1]),s.p[1],2.9));});return fit(P,lerp(-12,-18,lin(t,T.PGO,32)),20,46,MM);}],
 [32.0,35.1,function(t){return fit(chase(t),lerp(10,-6,lin(t,32,35.1)),14,46,MM);}],[35.1,37.9,CC2(-5,5,-4,-5,35.1,37.9,1.75)],
 [37.9,41.7,CC2(5,-5,-5,-4,37.9,41.7,1.75)],[41.7,T.POF,function(t){var c=cartF(t),k=S(t,42.0,43.1),P=PK3(c.x*0.4,c.y,c.z,1.6,1.1).concat(dgP(t,1.2,0.6)),z=Math.max(c.z+1.2,lerp(c.z+1.4,PZ+0.9,k));P=P.concat(PK3(0,hR(z),z,lerp(0.5,1.2,k),lerp(0.8,1.6,k)));if(t>43.3)P.push(V(0,3.6*S(t,43.3,44),30));return fit(P,lerp(-12,-33,S(t,41.7,43.4)),lerp(12,14,S(t,42,44)),46,{l:0.06,t:0.2,b:0.1});}],
 [T.POF,END+2,function(t){return mixCam(fit(PEND.concat([V(-3.2,0,31),V(3.2,0,31)]),-12,16,44,{l:0.04,t:0.27,b:0.05,low:1}),FL(),ez(lin(t,45.4,47.1)));}]];
EV=[];
