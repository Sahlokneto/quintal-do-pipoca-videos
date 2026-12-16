// ===== Esconde-Esconde com o Pipoca — vídeo 96 (pizzicato, 104 BPM) =====
makeBubs([['Conta até dez, Pipoca!',44],['1... 2... 3...',66],['...8... 9...',66],['10! AU!',84],['Ah, me achou!',56],['Atchim!',84],['Bu!',96],['Achou!',80],
 ['Cadê a Duda?',60],['Aqui, na sua casinha!',42],['Pipoca, se esconde!',48],['Achamos você!',56],['Esconderijo de campeão!',38]]);
radio.visible=false;
var T={IN:0.3,CNT:3.0,GO:9.6,BUSH:12.2,BOX:14.2,SNZ:17.4,TREE:19.8,LAP:20.6,REV:25.0,BU:25.9,WHERE:27.4,HOUSE:30.0,DUDA:32.0,HIDE:34.0,DH:35.8,FOUND:37.4,ROW:39.0,DANCE:40.4,WAVE:45.6,END:50.1};
var END=T.END,NM=['leo','bia','teo','duda'];
var C=[0,2.4],BU=[-2.6,-0.4],BX=[2.7,-0.2],TR=[0.4,-4.0],DHS=[-3.0,-4.6],VP=[0,3.3];
// ----- cenário -----
var bush=new THREE.Group();bush.position.set(BU[0],0,BU[1]);scene.add(bush);
[[0,0.55,0,2.3,1.1,1.2,0x2f9e5b],[-0.45,1.4,0,1.3,0.8,1.05,0x3fb56c],[0.5,1.45,0.05,1.2,0.9,1.0,0x34a862],[0,1.85,0,0.9,0.4,0.8,0x3fb56c]].forEach(function(b){var m=box(b[3],b[4],b[5],b[6]);m.position.set(b[0],b[1],b[2]);bush.add(m);});
[[-0.7,1.2],[0.3,0.7],[0.8,1.6],[-0.2,1.8]].forEach(function(f,i){var fl=box(0.2,0.2,0.1,[0xff5d8f,0xffd23f,0xffffff,0xc39bff][i]);fl.position.set(f[0],f[1],0.62);bush.add(fl);});
var cbox=new THREE.Group();cbox.position.set(BX[0],0,BX[1]);scene.add(cbox);var CB=0xc8955a;
(function(){var s=1.4,h=2.3;[[0,h/2,s/2,s,h,0.06],[0,h/2,-s/2,s,h,0.06],[s/2,h/2,0,0.06,h,s],[-s/2,h/2,0,0.06,h,s]].forEach(function(w){var m=box(w[3],w[4],w[5],CB);m.position.set(w[0],w[1],w[2]);cbox.add(m);});
 var tp=box(0.5,0.04,0.1,0xb07a42);tp.position.set(0,1.6,0.73);cbox.add(tp);var ar=box(0.08,0.3,0.04,0x6b4a2f);ar.position.set(0.3,1.0,0.73);cbox.add(ar);var ar2=box(0.08,0.3,0.04,0x6b4a2f);ar2.position.set(-0.3,1.0,0.73);cbox.add(ar2);})();
var FLAPS=[];[0,1,2,3].forEach(function(i){var p=new THREE.Group();var a=i*PI/2;p.position.set(Math.sin(a)*0.7,2.3,Math.cos(a)*0.7);p.rotation.y=a;cbox.add(p);var f=box(1.4,0.04,0.7,0xd9a76b);f.position.z=-0.35;p.add(f);FLAPS.push(p);});
(function(){var g=new THREE.Group();g.position.set(TR[0],0,TR[1]);scene.add(g);var tr=box(1.1,4.0,0.95,0x8b5a2b);tr.position.y=2.0;g.add(tr);
 var c1=box(3.2,0.9,3.0,0x2f9e5b);c1.position.y=4.3;g.add(c1);var c2=box(2.5,0.8,2.3,0x3fb56c);c2.position.y=5.1;g.add(c2);var c3=box(1.6,0.7,1.5,0x2f9e5b);c3.position.y=5.8;g.add(c3);
 [[-1.0,4.4,1.52],[0.8,4.2,1.52],[0.2,5.2,1.17]].forEach(function(a){var ap=box(0.25,0.25,0.1,0xe0484f);ap.position.set(a[0],a[1],a[2]);g.add(ap);});})();
var dh=new THREE.Group();dh.position.set(DHS[0],0,DHS[1]);scene.add(dh);
(function(){var w=box(1.8,1.5,1.6,0xff9f43);w.position.y=0.75;dh.add(w);var door=box(0.7,0.9,0.05,0x3a2a1a);door.position.set(0,0.45,0.81);dh.add(door);
 [-1,1].forEach(function(s){var r=box(1.25,0.12,1.9,0xe0484f);r.position.set(s*0.48,1.85,0);r.rotation.z=-s*0.72;dh.add(r);});
 var sg=box(0.8,0.25,0.05,0xffffff);sg.position.set(0,1.25,0.82);dh.add(sg);var bo=box(0.24,0.1,0.06,0xd9a066);bo.position.set(0,1.25,0.85);dh.add(bo);})();
var pot=new THREE.Group();pot.position.set(VP[0],0,VP[1]);scene.add(pot);(function(){var v=new THREE.Mesh(new THREE.CylinderGeometry(0.2,0.15,0.3,14),mat(0xd2693e));v.position.y=0.15;pot.add(v);
 var st=box(0.04,0.3,0.04,0x2f9e5b);st.position.y=0.45;pot.add(st);var fl=box(0.22,0.08,0.22,0xff5d8f);fl.position.y=0.62;pot.add(fl);var c=box(0.08,0.09,0.08,0xffd23f);c.position.y=0.67;pot.add(c);})();
// ----- poses -----
function sitBehind(p,y){return function(t){return {p:p,yaw:y,pose:'sitg',face:'hide',A:{aLx:-0.9,aRx:-0.9,eL:-1.4,eR:-1.4}};};}
function cover(p,y){return function(t){return {p:p,yaw:y,pose:'none',face:'hide',A:{aLx:-2.2,aRx:-2.2,aLz:0.25,aRz:-0.25,eL:-1.5,eR:-1.5}};};}
function stand(p,y,pose,face){return function(t){return {p:p,yaw:y,pose:pose||'stand',face:face||'happy'};};}
var G0={leo:[-1.6,1.3],duda:[-0.6,0.5],teo:[0.6,0.5],bia:[1.6,1.3]};
var FA={leo:[-1.4,1.9],teo:[3.0,2.0],bia:[0.2,1.3],duda:[-2.6,1.6]};
var ROW={leo:[-2.2,1.4],bia:[-0.75,1.4],teo:[0.75,1.4],duda:[2.2,1.4]},DF=[0,2.75];
// ----- Léo: moita -----
var LB=[-2.55,-1.95];
var o=trk(G0.leo,yawTo(G0.leo,C));o.wait(T.CNT+0.2);
o.go(T.CNT+0.2,5.4,[[-4.0,0.6],[-3.9,-1.9],LB],0,'run');
o.c.push(cust(5.4,5.9,function(t,u){var k=ez(u);return {p:LB,yaw:0,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'hide',A:{lL:-k*PI/2,lR:-k*PI/2}};}));
o.c.push(cust(5.9,T.BUSH+0.2,sitBehind(LB,0)));
o.c.push(cust(T.BUSH+0.2,T.BUSH+0.7,function(t,u){var k=1-ez(u);return {p:LB,yaw:0,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'wow',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-2.6,aRx:-2.6}};}));
o.c.push(cust(T.BUSH+0.7,T.BOX,stand(LB,0,'laugh','tongue')));o.t=T.BOX;o.p=LB;o.y=0;
o.go(T.BOX,T.BOX+2.2,[[-4.0,-1.6],[-4.0,0.9],FA.leo],0.3,'walk');o.wait(T.HIDE);
o.c.push(cust(T.HIDE,T.DH,function(t){var s=t<T.HIDE+1.0?{p:FA.leo,yaw:0.3,pose:'none',face:'happy',A:{aRx:-2.7,aRz:0.2,eR:-0.2}}:cover(FA.leo,0.3)(t);return s;}));
o.c.push(cust(T.DH,T.FOUND,cover(FA.leo,0.3)));o.c.push(cust(T.FOUND,T.ROW,stand(FA.leo,0.3,'laugh','tongue')));o.t=T.ROW;
o.go(T.ROW,T.DANCE-0.3,[ROW.leo],0,'run');TL.leo=kidEnd(o,'leo',T.DANCE,T.WAVE,END);
// ----- Teo: caixa -----
var TB=[2.7,-1.75],TIN=[BX[0],BX[1]];
o=trk(G0.teo,yawTo(G0.teo,C));o.wait(T.CNT+0.3);
o.go(T.CNT+0.3,5.6,[[1.5,-1.5],TB],PI,'run');
o.c.push(cust(5.6,6.5,function(t,u){var k=ez(u);return {p:L2(TB,TIN,k),yaw:PI,pose:'none',y:2.6*Math.sin(PI*u)-0.95*k,face:'wow',A:{aLx:-2.6,aRx:-2.6,lL:-0.4,lR:-0.4}};}));
o.c.push(cust(6.5,T.SNZ,function(t){return {p:TIN,yaw:0,pose:'none',y:-0.95,face:'hide'};}));
o.c.push(cust(T.SNZ,T.SNZ+1.6,function(t,u){var k=ez(Math.min(1,u*4));return {p:TIN,yaw:0,pose:'none',y:lerp(-0.95,0.55,k),face:u<0.5?'wow':'tongue',A:{aLx:-2.8,aRx:-2.8,aLz:-0.3,aRz:0.3},pitch:u<0.3?-0.2:0};}));
var TO=[3.7,1.2];
o.c.push(cust(T.SNZ+1.6,T.TREE,function(t,u){var k=ez(u);return {p:L2(TIN,TO,k),yaw:0.6,pose:'none',y:0.55+1.6*Math.sin(PI*u)-0.55*k,face:'happy',A:{aLx:-2.4,aRx:-2.4,lL:-0.4,lR:-0.4}};}));o.t=T.TREE;o.p=TO;o.y=0.6;
o.go(T.TREE,T.TREE+1.2,[FA.teo],-0.3,'walk');o.wait(T.HIDE);
o.c.push(cust(T.HIDE,T.FOUND,cover(FA.teo,-0.3)));o.c.push(cust(T.FOUND,T.ROW,stand(FA.teo,-0.3,'laugh','tongue')));o.t=T.ROW;
o.go(T.ROW,T.DANCE-0.3,[ROW.teo],0,'run');TL.teo=kidEnd(o,'teo',T.DANCE,T.WAVE,END);
// ----- Bia: árvore (volta em círculo) -----
var RB=1.05,RD=1.5;
function dogAng(t){if(t<T.LAP)return 0;if(t<T.REV)return 2*PI*(t-T.LAP)/(T.REV-T.LAP);return 2*PI-2.0*(t-T.REV)/(T.BU-T.REV)*0.55;}
function biaAng(t){if(t<T.LAP)return PI;if(t<T.BU)return PI+2*PI*(Math.min(t,T.BU)-T.LAP)/(T.REV-T.LAP);return biaAng(T.BU-1e-4);}
function onC(r,a){return [TR[0]+r*Math.sin(a),TR[1]+r*Math.cos(a)];}
var BH=onC(RB,PI);
o=trk(G0.bia,yawTo(G0.bia,C));o.wait(T.CNT+0.1);
o.go(T.CNT+0.1,5.8,[[1.9,-2.0],[1.9,-5.4],BH],0,'run');
o.c.push(cust(5.8,T.LAP,function(t){return {p:BH,yaw:0,pose:'none',face:t>T.TREE?'wow':'hide',A:{aLx:-0.3,aRx:-0.3}};}));
o.c.push(cust(T.LAP,T.BU,function(t){var a=biaAng(t);return {p:onC(RB,a),yaw:a+PI/2,pose:'run',face:'wow'};}));
var BUA=biaAng(T.BU-1e-3),BUP=onC(RB,BUA);
o.c.push(cust(T.BU,T.WHERE,function(t){var yy=yawTo(BUP,onC(RD,dogAng(T.BU)));return {p:BUP,yaw:yy,pose:t<T.BU+0.8?'none':'laugh',face:t<T.BU+0.8?'wow':'tongue',A:t<T.BU+0.8?{aLx:-2.0,aRx:-2.0,aLz:-0.5,aRz:0.5}:null};}));o.t=T.WHERE;o.p=BUP;o.y=0;
o.go(T.WHERE,T.WHERE+2.4,[[1.9,-2.2],FA.bia],-0.2,'walk');o.wait(T.HIDE);
o.c.push(cust(T.HIDE,T.FOUND,cover(FA.bia,-0.2)));o.c.push(cust(T.FOUND,T.ROW,stand(FA.bia,-0.2,'cheer','happy')));o.t=T.ROW;
o.go(T.ROW,T.DANCE-0.3,[[0.2,1.0],ROW.bia],0,'run');TL.bia=kidEnd(o,'bia',T.DANCE,T.WAVE,END);
// ----- Duda: atrás da casinha -----
var DD=[-3.0,-6.0],DD2=[-1.55,-5.3];
o=trk(G0.duda,yawTo(G0.duda,C));o.wait(T.CNT+0.2);
o.go(T.CNT+0.2,6.0,[[-1.2,-1.6],[-4.6,-3.4],[-4.6,-5.8],DD],0,'run');
o.c.push(cust(6.0,6.5,function(t,u){var k=ez(u);return {p:DD,yaw:0,pose:'none',y:lerp(0,GROUND_Y,k),sit:k,face:'hide',A:{lL:-k*PI/2,lR:-k*PI/2}};}));
o.c.push(cust(6.5,T.DUDA,sitBehind(DD,0)));
o.c.push(cust(T.DUDA,T.DUDA+0.5,function(t,u){var k=1-ez(u);return {p:DD,yaw:0,pose:'none',y:lerp(0,GROUND_Y,k)+0.3*Math.sin(PI*u),sit:k,face:'happy',A:{lL:-k*PI/2,lR:-k*PI/2,aLx:-2.8,aRx:-2.8,aLz:-0.3,aRz:0.3}};}));
o.c.push(cust(T.DUDA+0.5,T.DUDA+1.3,function(t,u){var k=ez(u);return {p:L2(DD,DD2,k),yaw:lerpAng(0,PI/2,k),pose:'walk',face:'happy'};}));
o.c.push(cust(T.DUDA+1.3,T.HIDE,function(t){return {p:DD2,yaw:-0.6,pose:'cheer',face:'happy'};}));o.t=T.HIDE;o.p=DD2;o.y=-0.6;
o.go(T.HIDE,T.HIDE+2.6,[[-1.4,-2.2],[-1.0,0.0],FA.duda],0.2,'run');
o.c.push(cust(o.t,T.FOUND,cover(FA.duda,0.2)));o.c.push(cust(T.FOUND,T.ROW,stand(FA.duda,0.2,'laugh','tongue')));o.t=T.ROW;o.p=FA.duda;o.y=0.2;
o.go(T.ROW,T.DANCE-0.3,[[-1.0,0.6],[1.0,0.6],ROW.duda],0,'run');TL.duda=kidEnd(o,'duda',T.DANCE,T.WAVE,END);
// ----- Pipoca -----
function eyes(t){var b=Math.sin(t*3);return {p:C,yaw:0,pose:'none',legs:[-2.3,-2.3,-0.9,-0.9],pitch:-0.75,y:0.22,hx:0.55,hz:0.12*b,tailF:14,tailA:0.6};}
var d=trk(C,0,{idle:'sit',walk:'drun'});d.act(0,T.CNT,'sit',{tailF:24});
d.c.push(cust(T.CNT,8.6,eyes));
d.c.push(cust(8.6,T.GO,function(t){return {p:C,yaw:0,pose:'bark'};}));d.t=T.GO;d.p=C;d.y=0;
var BF=[-2.6,0.8];
d.go(T.GO,11.6,[[-1.0,1.4],BF],PI,'sniff');
d.c.push(cust(11.6,T.BUSH,function(t){return {p:BF,yaw:PI,pose:'sniff',tailF:30};}));
d.c.push(cust(T.BUSH,T.BOX,function(t){return {p:BF,yaw:PI,pose:t<T.BUSH+1.0?'bark':'hind',wig:1,lift:t<T.BUSH+1.0?0:1};}));d.t=T.BOX;d.p=BF;d.y=PI;
var XF=[2.7,1.05];
d.go(T.BOX,16.0,[[0,0.9],[1.6,0.9],XF],PI,'sniff');
d.c.push(cust(16.0,T.SNZ,function(t){return {p:XF,yaw:PI,pose:'sniff',hx:0.1+0.2*Math.sin(t*9)};}));
d.c.push(cust(T.SNZ,T.SNZ+1.2,function(t,u){return {p:[XF[0],XF[1]+0.5*ez(Math.min(1,u*3))],yaw:PI,pose:'hind',lift:Math.sin(PI*u),y:0.4*Math.sin(PI*Math.min(1,u*2))};}));
var XF2=[XF[0],XF[1]+0.5];d.c.push(cust(T.SNZ+1.2,T.TREE,function(t){return {p:XF2,yaw:PI,pose:'sit',tailF:30};}));d.t=T.TREE;d.p=XF2;d.y=PI;
var DT0=onC(RD,0);
d.go(T.TREE,T.LAP,[[1.3,-1.0],DT0],PI/2,'sniff');
d.c.push(cust(T.LAP,T.BU,function(t){var a=dogAng(t),dir=t<T.REV?1:-1;return {p:onC(RD,a),yaw:a+dir*PI/2,pose:'drun',tailF:40};}));
var DBU=onC(RD,dogAng(T.BU));
d.c.push(cust(T.BU,T.WHERE,function(t){return {p:DBU,yaw:yawTo(DBU,BUP),pose:t<T.BU+1.0?'hind':'party',lift:1,wig:1};}));d.t=T.WHERE;d.p=DBU;d.y=0;
var MID=[0,-1.5];d.go(T.WHERE,T.WHERE+1.0,[MID],0,'dwalk');
d.c.push(cust(T.WHERE+1.0,T.HOUSE,function(t){var u=lin(t,T.WHERE+1.0,T.HOUSE);return {p:MID,yaw:0.9*Math.sin(u*PI*2),pose:'stand',hy:0,hx:-0.1,tailF:6,tailA:0.3};}));d.t=T.HOUSE;d.p=MID;d.y=0;
var DOOR=[DHS[0],DHS[1]+1.35];
d.go(T.HOUSE,T.HOUSE+1.4,[[-1.5,-2.4],DOOR],0,'dwalk');
d.c.push(cust(T.HOUSE+1.4,T.DUDA,function(t,u){return {p:DOOR,yaw:lerpAng(0,PI,ez(Math.min(1,u*2))),pose:'sit',tailF:6,tailA:0.3};}));
d.c.push(cust(T.DUDA,T.HIDE,function(t,u){return {p:DOOR,yaw:PI,pose:t<T.DUDA+1.2?'hind':'party',lift:1,wig:1};}));d.t=T.HIDE;d.p=DOOR;d.y=PI;
var DHID=[0,2.75];
d.go(T.HIDE+0.6,T.DH,[[-1.6,-1.8],[-0.9,1.0],[-0.6,2.5],DHID],0,'drun');
d.c.push(cust(T.DH,T.FOUND+1.2,function(t){return {p:DHID,yaw:0.15*Math.sin(t*2),pose:'none',legs:[-0.3,-0.3,0.3,0.3],y:-0.12,hx:0.3,tailF:30,tailA:1.0};}));
d.c.push(cust(T.FOUND+1.2,T.DANCE-0.2,function(t){return {p:DHID,yaw:0,pose:'sit',tailF:30};}));d.t=T.DANCE-0.2;d.p=DHID;
d.act(T.DANCE-0.2,END+2,'party');DG=d.c;
EXTRA=function(t){var w=t>16.0&&t<T.SNZ?0.06*Math.sin(t*30):0;cbox.rotation.z=w;cbox.position.y=t>T.SNZ&&t<T.SNZ+0.3?0.15*Math.sin(PI*(t-T.SNZ)/0.3):0;
 var op=t<5.6?1:(t<6.3?1-ez(lin(t,5.6,6.3)):(t<6.6?0:(t<7.2?ez(lin(t,6.6,7.2)):(t<T.SNZ?1:1-ez(lin(t,T.SNZ,T.SNZ+0.2))))));
 FLAPS.forEach(function(f,i){f.rotation.x=lerp(-2.2,-PI/2+0.06*(i%2),op)*1;});
 var bw=t>T.BUSH-1.0&&t<T.BUSH+0.4?0.05*Math.sin(t*25):0;bush.rotation.z=bw;};
BURST=[[T.FOUND,[0,2.6],1.6],[T.DANCE+0.5,[0,1.6],2.2],[T.DANCE+3.0,[0,1.6],2.2]];
BW=[['Conta até dez, Pipoca!',0.9,T.CNT,kp('duda',2.7),1],['1... 2... 3...',T.CNT+0.4,6.0,dp(1.5),1],['...8... 9...',6.2,8.4,dp(1.5),1],['10! AU!',8.6,T.GO+0.6,dp(1.5),1],
 ['Ah, me achou!',T.BUSH+0.6,T.BOX+0.4,kp('leo',2.7),1],['Atchim!',T.SNZ+0.1,T.SNZ+1.6,kp('teo',2.6),1],['Bu!',T.BU-0.1,T.BU+0.9,dp(1.8),1],['Achou!',T.BU+0.9,T.WHERE,kp('bia',2.7),1],
 ['Cadê a Duda?',T.WHERE+0.3,T.HOUSE,kp('teo',2.7),1],['Aqui, na sua casinha!',T.DUDA+0.3,T.HIDE,kp('duda',2.7),1],['Pipoca, se esconde!',T.HIDE,T.DH,kp('leo',2.7),1],
 ['Achamos você!',T.FOUND,T.ROW,kp('bia',2.7),1],['Esconderijo de campeão!',T.DANCE+0.6,T.DANCE+3.2,kp('leo',2.7),1]];
// ----- câmeras -----
function PK(p,h){return [V(p[0]-0.65,0,p[1]-0.45),V(p[0]+0.65,0,p[1]+0.45),V(p[0]-0.65,0,p[1]+0.45),V(p[0]+0.65,0,p[1]-0.45),V(p[0],h||2.9,p[1])];}
var PG=[].concat(PK(G0.leo),PK(G0.duda),PK(G0.teo),PK(G0.bia),PK(C,1.4));
var PH=[].concat(PK(C,1.4),PK(BU,2.1),PK(BX,2.4),PK(TR,3.0),PK(DHS,2.5),PK(DD),PK(LB));
var PBU=[].concat(PK(BU,2.1),PK(LB),PK(BF,1.4),PK([-1.0,1.4],1.2));
var PBX=[].concat(PK(BX,2.9),PK(XF2,1.6),PK(TO),PK(XF,1.2));
var PTR=[];for(var i=0;i<8;i++){var q=onC(RD+0.5,i*PI/4);PTR.push(V(q[0],0,q[1]),V(q[0],2.9,q[1]));}
var PW=[].concat(PK(FA.leo),PK(FA.teo),PK(FA.bia),PK(MID,1.2),PK(DHS,2.3));
var PDH=[].concat(PK(DHS,2.5),PK(DD),PK(DD2),PK(DOOR,1.6),PK([-1.5,-2.4],1.2));
var PF=[].concat(PK(FA.leo),PK(FA.teo),PK(FA.bia),PK(FA.duda),PK(VP,1.0),PK(DHID,1.3));
var PR=[].concat(PK(ROW.leo),PK(ROW.duda),PK(ROW.teo),PK(ROW.bia),[V(-0.5,0,DF[1]+0.7),V(0.5,1.2,DF[1])]);
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.06,t:0.12,b:0.07});};}
var FL=function(){return fit(PR,0,26,44,{l:0.06,t:0.36,b:0.05,low:1});};
SH=[[0,T.CNT,CA(10,0,34,30,0,T.CNT,PG)],[T.CNT,6.4,CA(-10,-4,44,46,T.CNT,6.4,PH)],[6.4,T.GO,CA(4,10,46,44,6.4,T.GO,PH)],
 [T.GO,T.BOX,CA(-20,-30,24,22,T.GO,T.BOX,PBU)],[T.BOX,T.TREE,CA(20,28,40,38,T.BOX,T.TREE,PBX)],[T.TREE,T.LAP,CA(5,10,24,22,T.TREE,T.LAP,PTR)],
 [T.LAP,T.WHERE,CA(10,-5,22,24,T.LAP,T.WHERE,PTR)],[T.WHERE,T.HOUSE,CA(0,-10,36,34,T.WHERE,T.HOUSE,PW)],[T.HOUSE,T.HIDE,CA(-30,-38,40,38,T.HOUSE,T.HIDE,PDH)],
 [T.HIDE,T.ROW,CA(0,0,34,28,T.HIDE,T.ROW,PF)],[T.ROW,T.DANCE-0.3,CA(0,0,28,26,T.ROW,T.DANCE,PR)],[T.DANCE-0.3,T.DANCE+0.4,function(t){return mixCam(CA(0,0,26,26,0,1,PR)(t),FL(),ez(lin(t,T.DANCE-0.3,T.DANCE+0.4)));}],[T.DANCE+0.4,END+2,FL]];
EV=[[8.6,'bark'],[T.BUSH,'bark'],[T.SNZ,'sneeze'],[T.BU,'boo'],[T.DUDA,'boo'],[T.FOUND,'tchan'],[T.FOUND+0.2,'confetti'],[T.DANCE,'confetti']];
