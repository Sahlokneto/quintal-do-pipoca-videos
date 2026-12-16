// paleta: Azul noite
mkBg('#14285a','#0b1a3a','#03060f','159,216,255');RAYC='rgba(159,216,255,0.03)';var CHT='rgba(4,10,30,',CLOTH='#6a2a8a',GWC='rgba(159,216,255,A)';
function mesa(X,Y,w,cl){var l=X-w/2;x.fillStyle='rgba(0,0,0,.3)';x.fillRect(l-8,Y+12,w+16,FLOOR-Y);x.fillStyle=lg(l,l+w,'#b8ac90','#f4ecda','#b8ac90');x.fillRect(l,Y,w,FLOOR-Y-20);
 x.fillStyle='#fffdf6';x.fillRect(l-6,Y-6,w+12,14);x.fillStyle=cl||CLOTH;x.fillRect(l-6,Y+8,w+12,60);x.fillStyle='#d9a441';x.fillRect(l-6,Y+66,w+12,5);for(var i=0;i<Math.floor(w/26);i++){var fx=l+6+i*26;x.beginPath();x.moveTo(fx-6,Y+71);x.lineTo(fx+6,Y+71);x.lineTo(fx,Y+84);x.fill();}
 x.strokeStyle='#ffe08a';x.lineWidth=4;x.beginPath();x.moveTo(X,Y+20);x.lineTo(X,Y+56);x.moveTo(X-14,Y+32);x.lineTo(X+14,Y+32);x.stroke();}
// patena com hóstia grande (base em X,Y)
function patH(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,60,.3);x.fillStyle=lg(-60,60,'#9a6a14','#ffe9a0','#8a5a0a');x.beginPath();x.ellipse(0,-8,60,13,0,0,7);x.fill();x.fillStyle='#b8862a';x.fillRect(-14,-8,28,8);
 x.fillStyle='#fffdf4';x.beginPath();x.ellipse(0,-16,40,10,0,0,7);x.fill();x.fillStyle='#efe6cc';x.fillRect(-40,-16,80,4);x.strokeStyle='rgba(200,170,110,.7)';x.lineWidth=1.5;x.beginPath();x.ellipse(0,-17,30,6,0,0,7);x.stroke();x.restore();}
function gifts(X,Y,s){cup(X+70*s,Y,s);patH(X-75*s,Y,s);}
// mão com a palma para baixo, dedos apontando para frente (vista de frente)
function hpalm(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#d9a27a';x.strokeStyle='rgba(90,50,30,.55)';x.lineWidth=2;
 x.beginPath();x.moveTo(-26,-8);x.quadraticCurveTo(0,-16,26,-8);x.lineTo(28,14);x.quadraticCurveTo(0,20,-28,14);x.closePath();x.fill();x.stroke();
 for(var k=0;k<4;k++){var fx=-19+k*12.6;x.beginPath();x.ellipse(fx,20,6,10,0,0,7);x.fill();x.stroke();}x.restore();}
// padre atrás do altar com as mãos estendidas (u: 0 juntas no peito, 1 estendidas); ch = casula
function priestE(X,Y,s,u,ch){fig(X,Y,s,{c:'#f6f0e0',c2:'#c8bca0',hair:'#4a3020',arms:'none'});x.save();x.translate(X,Y);x.scale(s,s);
 x.fillStyle=ch||'#7a3aa8';x.beginPath();x.moveTo(-30,-114);x.quadraticCurveTo(0,-124,30,-114);x.lineTo(44,-20);x.quadraticCurveTo(0,-8,-44,-20);x.closePath();x.fill();x.fillStyle='#ffd56b';x.fillRect(-5,-118,10,96);x.fillRect(-24,-96,48,9);x.restore();
 [-1,1].forEach(function(sd){var sx=X+sd*26*s,sy=Y-108*s,hx=X+sd*lerp(12,38,u)*s,hy=Y-lerp(86,100,u)*s;x.lineCap='round';x.strokeStyle='#c8bca0';x.lineWidth=17*s;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+sd*20*s,hy-10*s,hx,hy);x.stroke();x.strokeStyle='#f6f0e0';x.lineWidth=12*s;x.beginPath();x.moveTo(sx,sy);x.quadraticCurveTo(sx+sd*20*s,hy-10*s,hx,hy);x.stroke();
  hpalm(hx,hy+8*s,.62*s*lerp(.8,1,u));});}
// pomba de luz (símbolo do Espírito Santo), parada
function dove(X,Y,s,a){if(a<=0)return;glow(X,Y,110*s,'rgba(255,250,220,A)',.7*a);x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(s,s);x.fillStyle='#ffffff';
 x.beginPath();x.ellipse(0,0,16,26,0,0,7);x.fill();x.beginPath();x.arc(0,-26,10,0,7);x.fill();x.fillStyle='#ffc060';x.beginPath();x.moveTo(-3,-34);x.lineTo(3,-34);x.lineTo(0,-42);x.fill();
 x.fillStyle='#f4f8ff';[-1,1].forEach(function(sd){x.beginPath();x.moveTo(sd*10,-8);x.quadraticCurveTo(sd*60,-40,sd*84,-20);x.quadraticCurveTo(sd*60,-10,sd*70,4);x.quadraticCurveTo(sd*40,0,sd*12,10);x.closePath();x.fill();});
 x.beginPath();x.moveTo(-8,20);x.lineTo(0,44);x.lineTo(8,20);x.fill();x.restore();
 x.save();x.globalAlpha*=a*.35;x.strokeStyle='#fff8d0';x.lineWidth=3;for(var k=-3;k<=3;k++){x.beginPath();x.moveTo(X+k*6,Y+40*s);x.lineTo(X+k*26,Y+200*s);x.stroke();}x.restore();}
function scene0(dvA,lbl){church(.1,{noAltar:1});glow(360,560,320,'rgba(159,216,255,A)',.3);
 priestE(360,800,1.75,1);mesa(360,780,600);gifts(360,780,.85);bigCandle(110,760,1.0,1,1);bigCandle(610,760,1.0,1,2);
 dove(360,400,.8,dvA);faithful([[100,FLOOR+200,1.0,'#5a1a2a','#e0d0d8'],[620,FLOOR+200,1.0,'#2a3a5a']]);}
function sc1(t,lt){scene0(1);lab('as mãos sobre as oferendas',360,330+0*0,0,'#9fd8ff');lab('as mãos sobre o pão e o vinho',360,640,fadeIn(lt,'L1','palmas')*(1-fadeIn(lt,'L1','nome')),'#9fd8ff');}
function sc2(t,lt){church(.3,{noAltar:1});var e=fadeIn(lt,'L2','epiclese'),c=fadeIn(lt,'L2','chamar'),d=fadeIn(lt,'L2','espirito');
 priestE(360,800,1.75,1);mesa(360,780,600);gifts(360,780,.85);dove(360,410,.75,d);
 if(e>0){x.save();x.globalAlpha*=e*(1-d);scroll(360,470,420,110,1);txt('ἐπίκλησις',360,492,'64px HB','#1a3a7a');x.restore();}
 lab('“chamar sobre”',360,620,c*(1-d),'#9fd8ff');lab('o Espírito Santo sobre as oferendas',360,620,d,'#ffd166');}
function sc3(t,lt){church(.35,{noAltar:1});var p=fadeIn(lt,'L3','poder'),cs=fadeIn(lt,'L3','corpo');
 mesa(360,780,620);gifts(360,780,1.55);glow(360,640,200,'rgba(255,250,220,A)',.5*cs);glow(360,600,260,'rgba(159,216,255,A)',.4*p);
 bandText('IGMR nº 79',360,390,250,'#ffd166','700 28px P');
 lab('Corpo e Sangue de Cristo',360,480,cs,'#ffd166');}
function sc4(t,lt){church(.3,{noAltar:1});var c=fadeIn(lt,'L4','catecismo'),cr=ez(lin(lt,LW('L4','sinal')-.3,LW('L4','sinal')+1.2));
 priestE(360,800,1.75,1-cr*.6);mesa(360,780,600);gifts(360,780,.85);
 if(cr>0){glow(360,560,120,'rgba(255,230,160,A)',.5*cr);crossDraw(360,560,60,cr,'#ffd166');}
 if(c>0){x.save();x.globalAlpha*=c*(1-cr);book(360,500,230,120,1);txt('Catecismo',360,486,'700 26px L','#3a1a0a');txt('nº 1353',360,520,'700 24px P','#1a3a7a');x.restore();}
 lab('o sinal da cruz',360,660,cr,'#ffd166');}
function sc5(t,lt){church(.2,{noAltar:1});hangCross(360,470,.9);var sn=fadeIn(lt,'L5','sineta'),tk=LW('L5','toca'),ring=clamp(lin(lt,tk-.2,tk+.1)*(1-lin(lt,tk+1.6,tk+2.4)),0,1),ang=ring*Math.sin(lt*14)*.35;
 priestE(360,760,1.3,1);mesa(360,720,460);gifts(360,720,.75);bigCandle(150,720,.9,1,1);
 server(470,FLOOR+90,1.25,ang,ring);faithful([[110,FLOOR+200,1.0,'#5a1a2a','#e0d0d8'],[250,FLOOR+210,1.0,'#2a3a5a']]);
 lab('a sineta',470,640,sn*(1-ring),'#9fd8ff');lab('o momento mais santo!',360,640,fadeIn(lt,'L5','santo'),'#ffd166');}
function font3(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,70,.35);x.fillStyle=lg(-60,60,'#8a8a90','#e8e8f0','#8a8a90');x.beginPath();x.moveTo(-26,0);x.lineTo(26,0);x.lineTo(18,-80);x.lineTo(-18,-80);x.fill();
 x.beginPath();x.moveTo(-70,-80);x.lineTo(70,-80);x.lineTo(60,-130);x.lineTo(-60,-130);x.closePath();x.fill();x.fillStyle='#6ac8f0';x.beginPath();x.ellipse(0,-130,58,12,0,0,7);x.fill();x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.ellipse(-18,-132,18,3,0,0,7);x.fill();x.restore();}
function sc6(t,lt){church(.35,{noAltar:1});var b=fadeIn(lt,'L6','batismo'),n=fadeIn(lt,'L6','noivos'),bs=fadeIn(lt,'L6','solene');
 // painel 1: água do batismo
 x.save();x.globalAlpha*=.35+.65*b;font3(140,780,1.0);hpalm(120,610,.9);hpalm(165,610,.9);glow(140,630,70,'rgba(159,216,255,A)',.6*b);x.restore();
 // painel 2: noivos
 x.save();x.globalAlpha*=.35+.65*n;fig(320,FLOOR+10,.95,{c:'#2a2a3a',c2:'#0c0c14',hair:'#2a1a10',pose:'kneel',arms:'pray'});fig(410,FLOOR+10,.95,{c:'#fffdf6',c2:'#d8d0c0',head:'veil',vc:'#ffffff',pose:'kneel',arms:'pray'});hpalm(340,660,.9);hpalm(390,660,.9);glow(365,690,70,'rgba(255,230,160,A)',.6*n);x.restore();
 // painel 3: bênção final
 x.save();x.globalAlpha*=.35+.65*bs;faithful([[540,FLOOR+20,.8,'#5a1a2a','#e0d0d8'],[630,FLOOR+20,.8,'#2a4a6a']]);hpalm(560,650,.9);hpalm(610,650,.9);glow(585,700,80,'rgba(255,230,160,A)',.6*bs);x.restore();
 lab('água do batismo',140,500,b,'#9fd8ff');lab('bênção dos noivos',365,440,n,'#ffd166');lab('bênção solene',585,500,bs,'#9fd8ff');}
function iconWall(){x.fillStyle=lg(0,W,'#8a5a14','#e8c060','#8a5a14');x.fillRect(0,300,W,FLOOR-300);x.fillStyle='rgba(60,30,0,.25)';x.fillRect(0,300,W,FLOOR-300);
 for(var i=0;i<5;i++){var X0=36+i*136;x.fillStyle='#3a2a10';x.beginPath();x.moveTo(X0,620);x.lineTo(X0,380);x.quadraticCurveTo(X0+56,320,X0+112,380);x.lineTo(X0+112,620);x.fill();
  x.fillStyle=['#1a3a8a','#8a1a2a','#1a6a4a','#8a1a2a','#1a3a8a'][i];x.beginPath();x.moveTo(X0+8,612);x.lineTo(X0+8,384);x.quadraticCurveTo(X0+56,332,X0+104,384);x.lineTo(X0+104,612);x.fill();
  glow(X0+56,470,50,'rgba(255,220,120,A)',.6);x.strokeStyle='#ffd56b';x.lineWidth=6;x.beginPath();x.moveTo(X0+56,430);x.lineTo(X0+56,530);x.moveTo(X0+30,460);x.lineTo(X0+82,460);x.moveTo(X0+38,500);x.lineTo(X0+74,492);x.stroke();}
 x.fillStyle='#ffd56b';x.fillRect(0,624,W,10);x.fillRect(0,300,W,10);tiles(FLOOR-40,'#c8c0a8','#5a6a8a');}
function sc7(t,lt){iconWall();var o=fadeIn(lt,'L7','oriente'),e=fadeIn(lt,'L7','envia'),dp=fadeIn(lt,'L7','depois');
 mesa(360,780,560,'#8a1a2a');gifts(360,780,1.3);dove(360,540,.6,e);
 bigCandle(110,780,1.0,1,1);bigCandle(610,780,1.0,1,2);
 lab('Igrejas do Oriente',360,700,o*(1-e),'#ffd166');lab('depois das palavras de Jesus',360,700,dp,'#9fd8ff');}
function sc8(t,lt){church(0,{noAltar:1});glow(360,560,360,'rgba(159,216,255,A)',.4);
 priestE(360,770,1.45,1);mesa(360,750,560);gifts(360,750,.75);bigCandle(110,720,1.0,1,1);bigCandle(610,720,1.0,1,2);dove(360,420,.55,1);
 faithful([[90,FLOOR+190,1.0,'#6a3a2a','#e8e0f0'],[250,FLOOR+200,1.0,'#2a4a6a'],[470,FLOOR+200,1.0,'#5a3a5a',null,'#6a4a2a'],[630,FLOOR+190,1.0,'#4a5a3a','#d8e8c0']]);}
