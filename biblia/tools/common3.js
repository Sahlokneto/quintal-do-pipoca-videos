function boi(X,Y,s,flip,t){x.save();x.translate(X,Y);x.scale(flip?-s:s,s);shadow(10,0,120);
 var d='#5a3420';x.fillStyle=d;[-70,-42,48,76].forEach(function(l){x.fillRect(l-9,-62,18,62);});
 var g=x.createLinearGradient(0,-145,0,-50);g.addColorStop(0,'#b07a4e');g.addColorStop(1,'#6a3e22');x.fillStyle=g;x.beginPath();x.ellipse(0,-98,104,50,0,0,7);x.fill();
 x.strokeStyle=d;x.lineWidth=6;x.lineCap='round';x.beginPath();x.moveTo(-100,-112);x.quadraticCurveTo(-122,-82+0*6,-112,-52);x.stroke();
 x.save();x.translate(112,-112+0*3);x.fillStyle='#8a5a3a';x.beginPath();x.ellipse(0,0,36,29,.35,0,7);x.fill();x.fillStyle='#e0b894';x.beginPath();x.ellipse(24,16,19,13,.35,0,7);x.fill();
 x.strokeStyle='#f6ead0';x.lineWidth=7;x.beginPath();x.moveTo(-10,-22);x.quadraticCurveTo(-22,-46,-6,-54);x.moveTo(10,-24);x.quadraticCurveTo(16,-48,32,-50);x.stroke();
 x.fillStyle=d;x.beginPath();x.ellipse(-26,-6,13,6,-.5,0,7);x.fill();x.fillStyle='#1a0c04';x.beginPath();x.arc(8,-4,3.5,0,7);x.fill();x.restore();x.restore();}
function donkey(X,Y,s,flip,t){x.save();x.translate(X,Y);x.scale(flip?-s:s,s);shadow(10,0,100);
 var d='#5e5a60';x.fillStyle=d;[-58,-34,40,62].forEach(function(l){x.fillRect(l-7,-66,14,66);});
 var g=x.createLinearGradient(0,-140,0,-56);g.addColorStop(0,'#a8a2a8');g.addColorStop(1,'#6e686e');x.fillStyle=g;x.beginPath();x.ellipse(0,-100,84,40,0,0,7);x.fill();
 x.fillStyle='#8a848a';x.beginPath();x.moveTo(60,-120);x.lineTo(96,-160);x.lineTo(118,-146);x.lineTo(80,-96);x.fill();
 x.save();x.translate(112,-150+0*3);x.rotate(.5);x.fillStyle='#9a949a';x.beginPath();x.ellipse(0,0,22,42,0,0,7);x.fill();x.fillStyle='#e8e2e0';x.beginPath();x.ellipse(0,30,15,15,0,0,7);x.fill();
 x.fillStyle='#7a747a';[-10,10].forEach(function(o,i){x.save();x.rotate(o*.04+0*.06);x.beginPath();x.ellipse(o,-50,7,26,0,0,7);x.fill();x.restore();});
 x.fillStyle='#1a1418';x.beginPath();x.arc(8,-2,3.2,0,7);x.fill();x.restore();
 x.strokeStyle=d;x.lineWidth=5;x.lineCap='round';x.beginPath();x.moveTo(-82,-108);x.quadraticCurveTo(-100,-80+0*5,-94,-56);x.stroke();x.restore();}
function manger(X,Y,s,hay,cloth){x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,120);
 x.strokeStyle='#5a3414';x.lineWidth=11;x.lineCap='round';x.beginPath();x.moveTo(-92,0);x.lineTo(-48,-64);x.moveTo(-48,0);x.lineTo(-92,-64);x.moveTo(92,0);x.lineTo(48,-64);x.moveTo(48,0);x.lineTo(92,-64);x.stroke();
 var g=x.createLinearGradient(0,-118,0,-52);g.addColorStop(0,'#c08a44');g.addColorStop(1,'#6a4018');x.fillStyle=g;x.beginPath();x.moveTo(-112,-118);x.lineTo(112,-118);x.lineTo(84,-54);x.lineTo(-84,-54);x.closePath();x.fill();
 x.strokeStyle='rgba(40,20,5,.45)';x.lineWidth=3;for(var k=0;k<3;k++){var yy=-102+k*16,ww=108-k*9;x.beginPath();x.moveTo(-ww,yy);x.lineTo(ww,yy);x.stroke();}
 if(hay){x.fillStyle='#f2c75a';x.beginPath();x.moveTo(-110,-116);for(var i=0;i<=22;i++)x.lineTo(-110+i*220/22,-124-((i*37)%11)-5*Math.sin(i*1.3));x.lineTo(110,-116);x.closePath();x.fill();
  x.strokeStyle='#ffe08a';x.lineWidth=2;for(var i=0;i<28;i++){var hx=-104+i*7.7;x.beginPath();x.moveTo(hx,-118);x.lineTo(hx+((i%3)-1)*12,-136-(i%4)*3);x.stroke();}}
 if(cloth){x.fillStyle='#fbf6ea';x.beginPath();x.moveTo(-120,-122);x.lineTo(120,-122);x.lineTo(118,-70);x.quadraticCurveTo(100,-60,84,-70);x.lineTo(-84,-70);x.quadraticCurveTo(-100,-60,-118,-70);x.closePath();x.fill();x.fillStyle='#d9a441';x.fillRect(-120,-82,240,6);}
 x.restore();}
function baby(X,Y,s,a){if(a<=0)return;x.save();x.globalAlpha*=a;x.translate(X,Y);x.scale(s,s);glow(0,-6,110,'rgba(255,240,190,A)',.8);
 var g=x.createLinearGradient(-50,0,50,0);g.addColorStop(0,'#e8dcc0');g.addColorStop(.5,'#fffaf0');g.addColorStop(1,'#e0d2b4');x.fillStyle=g;x.beginPath();x.ellipse(8,0,48,18,0,0,7);x.fill();
 x.strokeStyle='rgba(180,150,100,.5)';x.lineWidth=2;for(var k=0;k<3;k++){x.beginPath();x.moveTo(-10+k*16,-16);x.lineTo(-18+k*16,16);x.stroke();}
 x.fillStyle='#f3dcc0';x.beginPath();x.arc(-44,-4,16,0,7);x.fill();x.fillStyle='#fffaf0';x.beginPath();x.arc(-44,-4,18,PI*.55,PI*1.6);x.lineTo(-40,-4);x.fill();x.restore();}
function tree(X,Y,s){x.fillStyle='#1e3a24';x.beginPath();x.moveTo(X,Y-150*s);x.lineTo(X+34*s,Y-40*s);x.lineTo(X-34*s,Y-40*s);x.fill();x.beginPath();x.moveTo(X,Y-110*s);x.lineTo(X+44*s,Y);x.lineTo(X-44*s,Y);x.fill();x.fillStyle='#3a2410';x.fillRect(X-5*s,Y,10*s,24*s);}
function hills(y,col,amp,fr,off){x.fillStyle=col;x.beginPath();x.moveTo(-100,FLOOR+200);for(var X=-100;X<=W+100;X+=20)x.lineTo(X,y+Math.sin(X*fr+off)*amp+Math.sin(X*fr*2.3+off)*amp*.4);x.lineTo(W+100,FLOOR+200);x.fill();}
function basilica(){bricks(0,290,W,FLOOR,'#d8a878','rgba(90,50,30,.35)',28,60);x.fillStyle='rgba(40,20,10,.25)';x.fillRect(0,290,W,FLOOR-290);
 for(var i=0;i<4;i++){var X=100+i*173;x.fillStyle='#2a1a10';x.beginPath();x.moveTo(X-40,560);x.lineTo(X-40,430);x.quadraticCurveTo(X,380,X+40,430);x.lineTo(X+40,560);x.fill();glow(X,470,70,'rgba(255,220,150,A)',.25);x.fillStyle='rgba(255,230,170,.55)';x.beginPath();x.moveTo(X-32,552);x.lineTo(X-32,434);x.quadraticCurveTo(X,392,X+32,434);x.lineTo(X+32,552);x.fill();x.strokeStyle='#5a3a1a';x.lineWidth=3;x.beginPath();x.moveTo(X,392);x.lineTo(X,552);x.moveTo(X-32,480);x.lineTo(X+32,480);x.stroke();}
 x.fillStyle='#5a3418';x.fillRect(0,290,W,22);for(var i=0;i<7;i++)x.fillRect(i*120,290,18,40);
 x.fillStyle=vg(FLOOR-40,H,'#a87a4a','#3a2010');x.fillRect(0,FLOOR-40,W,H-FLOOR+40);x.strokeStyle='rgba(60,30,10,.35)';x.lineWidth=2;for(var r=0;r<8;r++){var y=FLOOR-40+r*r*6+r*12;x.beginPath();x.moveTo(0,y);x.lineTo(W,y);x.stroke();}
 for(var k=-8;k<9;k++){x.beginPath();x.moveTo(360+k*40,FLOOR-40);x.lineTo(360+k*130,H);x.stroke();}}
function apse(){bricks(0,290,W,FLOOR,'#c8b890','rgba(80,60,30,.35)',30,64);x.fillStyle='rgba(6,14,40,.3)';x.fillRect(0,290,W,FLOOR-290);
 x.fillStyle='#1a2a5a';x.beginPath();x.moveTo(170,FLOOR-40);x.lineTo(170,520);x.quadraticCurveTo(360,300,550,520);x.lineTo(550,FLOOR-40);x.fill();
 x.save();x.beginPath();x.moveTo(190,FLOOR-40);x.lineTo(190,525);x.quadraticCurveTo(360,325,530,525);x.lineTo(530,FLOOR-40);x.clip();var g=x.createLinearGradient(0,330,0,700);g.addColorStop(0,'#e8b84a');g.addColorStop(1,'#8a5a14');x.fillStyle=g;x.fillRect(190,320,340,540);
 for(var i=0;i<260;i++){x.fillStyle='rgba(255,240,180,'+(.1+hs(i)*.25)+')';x.fillRect(190+hs(i*3)*340,330+hs(i*7)*500,6,6);}x.restore();
 x.strokeStyle='#d8ccb0';x.lineWidth=10;x.beginPath();x.moveTo(170,520);x.quadraticCurveTo(360,300,550,520);x.stroke();capcol(80,330,FLOOR-30,46);capcol(640,330,FLOOR-30,46);tiles(FLOOR-40,'#d8ccb0','#6a7a94');}
// vela grande num castiçal dourado (base em X,Y)
function bigCandle(X,Y,s,lit,k){lit=lit===undefined?1:lit;x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,34,.35);
 x.fillStyle=lg(-30,30,'#8a5a10','#ffe08a','#7a4a0a');x.beginPath();x.moveTo(-30,0);x.lineTo(30,0);x.lineTo(16,-14);x.lineTo(-16,-14);x.closePath();x.fill();
 x.fillRect(-5,-70,10,58);x.beginPath();x.ellipse(0,-40,11,7,0,0,7);x.fill();x.beginPath();x.ellipse(0,-72,20,6,0,0,7);x.fill();
 x.fillStyle=lg(-11,11,'#d8d0c0','#fffaf0','#d0c8b8');x.fillRect(-10,-150,20,78);x.fillStyle='rgba(255,255,255,.6)';x.fillRect(-6,-148,3,72);
 x.strokeStyle='#2a1a10';x.lineWidth=2;x.beginPath();x.moveTo(0,-150);x.lineTo(0,-157);x.stroke();x.restore();
 if(lit>0){glow(X,Y-170*s,90*s,'rgba(255,200,110,A)',.45*lit);flame(X,Y-154*s,1.1*s,0,k||0,lit);}}
function crucifix(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,30,.35);x.fillStyle=lg(-24,24,'#8a5a10','#ffe08a','#7a4a0a');x.beginPath();x.moveTo(-26,0);x.lineTo(26,0);x.lineTo(10,-18);x.lineTo(-10,-18);x.fill();
 x.fillStyle=lg(-8,8,'#6a4a1a','#c8963a');x.fillRect(-6,-200,12,184);x.fillRect(-44,-168,88,11);x.fillStyle='#f0e0c0';x.beginPath();x.moveTo(-34,-164);x.lineTo(34,-164);x.lineTo(4,-150);x.lineTo(3,-100);x.lineTo(-3,-100);x.lineTo(-4,-150);x.closePath();x.fill();x.beginPath();x.arc(0,-172,6,0,7);x.fill();x.restore();}
// altar de perto com n velas
var POS={2:[150,570],4:[110,190,530,610],6:[90,150,210,510,570,630],7:[80,135,190,245,475,530,585]};
function altarSet(n,AY,cs,fade){altarFront(AY,660);crucifix(360,AY-6,1.15);(POS[n]||POS[6]).forEach(function(X,i){bigCandle(X,AY-6,cs||1.15,1,i);});}
function lamp(lt,id,w){return fadeIn(lt,id,w);}
function torchBearer(X,Y,s,flip){fig(X,Y,s,{c:'#b8302a',c2:'#5a0a10',hair:'#2a1a10',arms:[flip?-30:30,-200],flip:flip});var hx=X+(flip?-30:30)*s,hy=Y-200*s;x.fillStyle='#5a3a1a';x.fillRect(hx-4,hy-50*s,8,60*s);glow(hx,hy-60*s,90*s,'rgba(255,170,80,A)',.5);flame(hx,hy-50*s,1.6*s,0,X,1);}
function acolyte(X,Y,s){fig(X,Y,s,{c:'#f6f0e0',c2:'#b8ac90',hair:'#2a1a10',arms:'pray'});x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=lg(-4,4,'#8a5a10','#ffe08a');x.fillRect(-3,-210,6,100);x.fillStyle='#fffaf0';x.fillRect(-6,-246,12,36);x.restore();glow(X,Y-260*s,70*s,'rgba(255,200,110,A)',.5);flame(X,Y-246*s,.9*s,0,X,1);}
function bishopM(X,Y,s){fig(X,Y,s,{c:'#f6f0e0',c2:'#b8ac90',hair:'#d8d0c0',arms:'pray'});x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle='#6a2a8a';x.beginPath();x.moveTo(-34,-112);x.quadraticCurveTo(0,-124,34,-112);x.lineTo(42,-20);x.quadraticCurveTo(0,-8,-42,-20);x.closePath();x.fill();x.fillStyle='#d9a441';x.fillRect(-5,-116,10,94);
 x.fillStyle=lg(-20,20,'#e8e0d0','#fffaf0');x.beginPath();x.moveTo(-18,-150);x.lineTo(-20,-176);x.lineTo(0,-196);x.lineTo(20,-176);x.lineTo(18,-150);x.closePath();x.fill();x.fillStyle='#d9a441';x.fillRect(-2,-194,4,42);x.fillRect(-19,-156,38,5);x.restore();}
function romanHall(){bricks(0,290,W,FLOOR,'#d8c8a8','rgba(90,60,40,.3)',34,72);x.fillStyle='rgba(40,14,60,.3)';x.fillRect(0,290,W,FLOOR-290);
 x.fillStyle='#8a2a3a';x.fillRect(250,330,220,300);x.fillStyle='#d9a441';x.fillRect(250,330,220,10);x.fillRect(250,620,220,10);txt('SPQR',360,480,'700 54px L','#ffe08a');
 capcol(60,320,FLOOR-30,56);capcol(660,320,FLOOR-30,56);capcol(180,340,FLOOR-30,40);capcol(540,340,FLOOR-30,40);tiles(FLOOR-40,'#e8d8b8','#9a7a6a');}
function nightSky(y0,y1,c0,c1,sd){x.fillStyle=vg(y0,y1,c0||'#06102a',c1||'#24407a');x.fillRect(0,y0,W,y1-y0);staticStars(90,y0+4,(y1-y0)*.75,sd||1);
 for(var i=0;i<6;i++){var X=hs(sd+i*13)*W,Y=y0+10+hs(sd+i*7)*(y1-y0)*.5;glow(X,Y,8,'rgba(220,235,255,A)',.8);x.fillStyle='#fff';x.beginPath();x.arc(X,Y,1.8,0,7);x.fill();}}
function bigStar(X,Y,r){glow(X,Y,r*6,'rgba(255,245,210,A)',.55);glow(X,Y,r*2.5,'rgba(255,255,240,A)',.9);x.fillStyle='#fffbe8';x.beginPath();for(var i=0;i<8;i++){var rr2=i%2?r*.28:(i%4==0?r*1.6:r);var an=i*PI/4-PI/2;x.lineTo(X+Math.cos(an)*rr2,Y+Math.sin(an)*rr2);}x.fill();x.strokeStyle='rgba(255,245,210,.35)';x.lineWidth=2;x.beginPath();x.moveTo(X,Y+r*1.6);x.lineTo(X,Y+r*9);x.stroke();}
function sheep(X,Y,s,flip){x.save();x.translate(X,Y);x.scale(flip?-s:s,s);shadow(0,0,30,.3);x.fillStyle='#3a3030';x.fillRect(-16,-16,5,16);x.fillRect(10,-16,5,16);x.fillStyle='#efe8d8';for(var k=0;k<7;k++){x.beginPath();x.arc(-18+k*6,-26+(k%2)*-5,10,0,7);x.fill();}x.fillStyle='#3a3030';x.beginPath();x.ellipse(24,-30,8,11,.4,0,7);x.fill();x.restore();}
function palm(X,Y,s){x.strokeStyle='#5a3a1a';x.lineWidth=10*s;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+10*s,Y-100*s,X-6*s,Y-180*s);x.stroke();x.fillStyle='#2a6a3a';for(var k=0;k<7;k++){var an=-PI/2+(k-3)*.45;x.save();x.translate(X-6*s,Y-180*s);x.rotate(an);x.beginPath();x.ellipse(40*s,0,44*s,9*s,0,0,7);x.fill();x.restore();}}
function codex(X,Y,w,h){x.fillStyle='rgba(0,0,0,.35)';rr(X-w/2-14,Y-h/2-6,w+28,h+20,10);x.fill();x.fillStyle='#4a1a10';rr(X-w/2-12,Y-h/2-10,w+24,h+20,10);x.fill();['#fbf1dc','#f1e2bc'].forEach(function(c,i){x.fillStyle=c;var s=i?1:-1;x.beginPath();x.moveTo(X,Y-h/2);x.quadraticCurveTo(X+s*w*.25,Y-h/2-8,X+s*w/2,Y-h/2);x.lineTo(X+s*w/2,Y+h/2);x.quadraticCurveTo(X+s*w*.25,Y+h/2-8,X,Y+h/2);x.fill();});x.strokeStyle='rgba(90,40,10,.3)';x.lineWidth=2;x.beginPath();x.moveTo(X,Y-h/2);x.lineTo(X,Y+h/2);x.stroke();}
function lines(X,Y,w,n,col){x.strokeStyle=col||'rgba(90,60,30,.35)';x.lineWidth=2;for(var i=0;i<n;i++){x.beginPath();x.moveTo(X,Y+i*14);x.lineTo(X+w*(.7+.3*hs(i*3+X)),Y+i*14);x.stroke();}}
function oilLamp(X,Y){x.fillStyle=lg(X-30,X+30,'#8a5a20','#e0a850');x.beginPath();x.ellipse(X,Y,30,12,0,0,7);x.fill();x.beginPath();x.moveTo(X+20,Y-4);x.lineTo(X+46,Y-10);x.lineTo(X+40,Y+2);x.fill();flame(X+44,Y-10,1,0,0,1);x.fillStyle='#6a4018';x.fillRect(X-10,Y+8,20,10);}
// ===== 02/12: novos desenhos =====
// busto de frente, SEM rosto (silhueta lisa); Y = base do tronco
function sil(X,Y,s,c,c2,hair){x.save();x.translate(X,Y);x.scale(s,s);
 x.fillStyle=lg(-170,170,c2,c,c2);x.beginPath();x.moveTo(-180,0);x.quadraticCurveTo(-176,-200,-110,-236);x.quadraticCurveTo(0,-262,110,-236);x.quadraticCurveTo(176,-200,180,0);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.18)';x.lineWidth=3;x.beginPath();x.moveTo(-60,-240);x.quadraticCurveTo(0,-200,60,-240);x.stroke();[-1,1].forEach(function(k){x.beginPath();x.moveTo(k*120,-200);x.quadraticCurveTo(k*130,-100,k*126,0);x.stroke();});
 x.fillStyle='#c98e64';x.fillRect(-30,-290,60,60);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(-30,-250,60,14);
 var g=x.createRadialGradient(-20,-400,10,0,-370,110);g.addColorStop(0,'#e0a87e');g.addColorStop(1,'#a8724c');x.fillStyle=g;x.beginPath();x.ellipse(0,-370,72,90,0,0,7);x.fill();
 x.fillStyle=hair||'#2a1a10';x.beginPath();x.ellipse(0,-400,76,66,0,PI*1.02,PI*1.98);x.quadraticCurveTo(80,-380,70,-350);x.quadraticCurveTo(60,-420,0,-430);x.quadraticCurveTo(-60,-420,-70,-350);x.quadraticCurveTo(-80,-380,-76,-406);x.fill();
 x.fillStyle='#b8805a';x.beginPath();x.ellipse(-72,-366,9,16,0,0,7);x.ellipse(72,-366,9,16,0,0,7);x.fill();x.restore();}
function silPts(X,Y,s){return {f:[X,Y-404*s],m:[X,Y-316*s],p:[X,Y-168*s]};}
function crossMark(X,Y,r,a){if(a<=0)return;x.save();x.globalAlpha*=a;glow(X,Y,r*3.2,'rgba(255,214,107,A)',.75);x.strokeStyle='#ffe08a';x.lineCap='round';x.lineWidth=r*.38;x.beginPath();x.moveTo(X,Y-r);x.lineTo(X,Y+r);x.moveTo(X-r*.7,Y-r*.2);x.lineTo(X+r*.7,Y-r*.2);x.stroke();x.strokeStyle='#fff8e0';x.lineWidth=r*.14;x.stroke();x.restore();}
// traço progressivo da cruz (u 0..1)
function crossDraw(X,Y,r,u,col){if(u<=0)return;var a=Math.min(1,u*2),b=clamp(u*2-1,0,1);x.strokeStyle=col||'#c8282e';x.lineCap='round';x.lineWidth=r*.3;x.beginPath();x.moveTo(X,Y-r);x.lineTo(X,Y-r+2*r*a);if(b>0){x.moveTo(X-r*.7,Y-r*.2);x.lineTo(X-r*.7+1.4*r*b,Y-r*.2);}x.stroke();}
// ambão (estante de leitura) com livro aberto; base em X,Y
function ambo(X,Y,s,cl){x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,110,.35);
 x.fillStyle=lg(-90,90,'#5a3418','#a8743a','#5a3418');x.beginPath();x.moveTo(-70,0);x.lineTo(70,0);x.lineTo(56,-220);x.lineTo(-56,-220);x.closePath();x.fill();
 x.fillStyle=cl||'#a8202c';x.beginPath();x.moveTo(-56,-210);x.lineTo(56,-210);x.lineTo(50,-120);x.lineTo(0,-96);x.lineTo(-50,-120);x.closePath();x.fill();x.fillStyle='#d9a441';x.fillRect(-56,-214,112,8);x.strokeStyle='#ffd56b';x.lineWidth=5;x.beginPath();x.moveTo(0,-196);x.lineTo(0,-130);x.moveTo(-20,-176);x.lineTo(20,-176);x.stroke();
 x.fillStyle='#4a2a10';x.beginPath();x.moveTo(-110,-230);x.lineTo(110,-230);x.lineTo(96,-250);x.lineTo(-96,-250);x.fill();x.restore();}
function rooster(X,Y,s,crow,flip){x.save();x.translate(X,Y);x.scale(flip?-s:s,s);
 x.strokeStyle='#d8a030';x.lineWidth=5;x.beginPath();x.moveTo(-8,-40);x.lineTo(-12,0);x.moveTo(10,-40);x.lineTo(14,0);x.moveTo(-20,0);x.lineTo(0,0);x.moveTo(4,0);x.lineTo(26,0);x.stroke();
 var tc=['#1a5a3a','#2a3a8a','#0a3a2a','#3a2a6a'];for(var k=0;k<5;k++){x.strokeStyle=tc[k%4];x.lineWidth=12;x.lineCap='round';x.beginPath();x.moveTo(-40,-70);x.quadraticCurveTo(-90-k*6,-130+k*14,-70-k*10,-40+k*10);x.stroke();}
 x.fillStyle=lg(-50,50,'#8a2a10','#e0702a');x.beginPath();x.ellipse(0,-66,52,36,-.15,0,7);x.fill();x.fillStyle='#b8401a';x.beginPath();x.ellipse(-6,-62,30,20,-.3,0,7);x.fill();
 x.fillStyle='#f0a040';x.beginPath();x.moveTo(26,-86);x.quadraticCurveTo(44,-120,40,-140);x.lineTo(56,-130);x.quadraticCurveTo(58,-100,46,-72);x.fill();
 x.fillStyle='#e8902a';x.beginPath();x.arc(48,-138,18,0,7);x.fill();x.fillStyle='#e0202a';[[40,-158],[50,-162],[60,-156]].forEach(function(p){x.beginPath();x.arc(p[0],p[1],8,0,7);x.fill();});x.beginPath();x.ellipse(56,-118,6,10,0,0,7);x.fill();
 x.fillStyle='#ffd24a';x.beginPath();if(crow){x.moveTo(62,-142);x.lineTo(84,-152);x.lineTo(66,-138);x.moveTo(62,-134);x.lineTo(82,-126);x.lineTo(64,-130);}else{x.moveTo(62,-142);x.lineTo(82,-136);x.lineTo(62,-130);}x.fill();
 x.fillStyle='#1a0a04';x.beginPath();x.arc(52,-142,3,0,7);x.fill();x.restore();
 if(crow){x.save();x.translate(X,Y);x.scale(flip?-s:s,s);for(var k=0;k<3;k++){x.strokeStyle='rgba(255,240,200,'+(.8-k*.22)+')';x.lineWidth=4;x.beginPath();x.arc(80,-140,24+k*18,-.6,.6);x.stroke();}x.restore();}}
function boat(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=lg(-130,130,'#4a2a10','#8a5a2a','#4a2a10');x.beginPath();x.moveTo(-140,-40);x.lineTo(140,-40);x.quadraticCurveTo(120,10,80,14);x.lineTo(-80,14);x.quadraticCurveTo(-120,10,-140,-40);x.fill();x.strokeStyle='#2a1808';x.lineWidth=3;x.beginPath();x.moveTo(-128,-24);x.lineTo(128,-24);x.stroke();x.fillStyle='#c89a5a';x.fillRect(-144,-46,288,8);x.restore();}
function lake(y0,y1,c0,c1,t){x.fillStyle=vg(y0,y1,c0,c1);x.fillRect(0,y0,W,y1-y0);for(var i=0;i<40;i++){var X=hs(i*3.1)*W,Y=y0+6+hs(i*5.7)*(y1-y0-12);x.fillStyle='rgba(255,255,255,'+(.12+hs(i)*.2)+')';x.fillRect(X,Y,14+hs(i*2)*30,2);}}
function fishIcon(X,Y,s,col){x.fillStyle=col||'#8fd0e0';x.beginPath();x.ellipse(X,Y,20*s,9*s,0,0,7);x.fill();x.beginPath();x.moveTo(X-16*s,Y);x.lineTo(X-30*s,Y-10*s);x.lineTo(X-30*s,Y+10*s);x.fill();}
function coinI(X,Y,r){x.fillStyle=lg(X-r,X+r,'#a87a1a','#ffe08a','#a87a1a');x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.strokeStyle='#8a5a10';x.lineWidth=2;x.beginPath();x.arc(X,Y,r*.72,0,7);x.stroke();}
function seedBag(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,40,.3);x.fillStyle=lg(-40,40,'#8a6a3a','#d8b47a','#8a6a3a');x.beginPath();x.moveTo(-36,0);x.quadraticCurveTo(-48,-50,-22,-76);x.lineTo(22,-76);x.quadraticCurveTo(48,-50,36,0);x.closePath();x.fill();x.fillStyle='#f2c75a';x.beginPath();x.ellipse(0,-78,24,8,0,0,7);x.fill();x.strokeStyle='#5a3a1a';x.lineWidth=4;x.beginPath();x.moveTo(-22,-66);x.lineTo(22,-66);x.stroke();x.restore();}
function wheatStalk(X,Y,h,col){x.strokeStyle=col||'#c8a040';x.lineWidth=3;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+4,Y-h*.5,X+2,Y-h);x.stroke();x.fillStyle=col||'#e0b850';for(var k=0;k<5;k++){x.beginPath();x.ellipse(X+2-5,Y-h+6+k*8,4,7,-.5,0,7);x.ellipse(X+2+5,Y-h+6+k*8,4,7,.5,0,7);x.fill();}}
function campfire(X,Y,t){x.strokeStyle='#4a2a10';x.lineWidth=9;x.lineCap='round';x.beginPath();x.moveTo(X-34,Y);x.lineTo(X+30,Y-14);x.moveTo(X+34,Y);x.lineTo(X-30,Y-14);x.stroke();glow(X,Y-30,170,'rgba(255,160,70,A)',.6);flame(X,Y-6,2.4,0,0,1);flame(X-14,Y-4,1.5,0,1,1);flame(X+14,Y-4,1.6,0,2,1);}
function door(X,Y,w,h,u){x.fillStyle='#6a5a48';x.beginPath();x.moveTo(X-w/2-24,Y);x.lineTo(X-w/2-24,Y-h);x.quadraticCurveTo(X,Y-h-w*.75,X+w/2+24,Y-h);x.lineTo(X+w/2+24,Y);x.fill();
 x.save();x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X-w/2,Y-h);x.quadraticCurveTo(X,Y-h-w*.6,X+w/2,Y-h);x.lineTo(X+w/2,Y);x.clip();x.fillStyle='#120a04';x.fillRect(X-w/2,Y-h-w,w,h+w);
 if(u>0){var g=x.createRadialGradient(X,Y-h*.5,10,X,Y-h*.5,h);g.addColorStop(0,'rgba(255,250,210,'+u+')');g.addColorStop(1,'rgba(255,210,120,'+(u*.5)+')');x.fillStyle=g;x.fillRect(X-w/2,Y-h-w,w,h+w);}
 var dw=w*(1-u*.8);x.fillStyle=lg(X-w/2,X-w/2+dw,'#5a3414','#9a6430');x.fillRect(X-w/2,Y-h-w,dw,h+w);x.strokeStyle='rgba(30,15,5,.5)';x.lineWidth=3;for(var k=1;k<4;k++){x.beginPath();x.moveTo(X-w/2+dw*k/4,Y-h-w);x.lineTo(X-w/2+dw*k/4,Y);x.stroke();}
 x.fillStyle='#2a1a0a';x.fillRect(X-w/2,Y-h*.62,dw,10);x.fillRect(X-w/2,Y-h*.22,dw,10);x.fillStyle='#d9a441';x.beginPath();x.arc(X-w/2+dw-18,Y-h*.42,7,0,7);x.fill();x.restore();
 x.strokeStyle='#8a7a64';x.lineWidth=8;x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X-w/2,Y-h);x.quadraticCurveTo(X,Y-h-w*.6,X+w/2,Y-h);x.lineTo(X+w/2,Y);x.stroke();
 if(u>0){x.save();x.globalCompositeOperation='lighter';x.fillStyle='rgba(255,230,160,'+(.18*u)+')';x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X+w/2,Y);x.lineTo(X+w*1.4,H);x.lineTo(X-w*1.4,H);x.fill();x.restore();}}
// fachada de igreja à noite com janelas acesas
function churchNight(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);
 x.fillStyle=lg(-200,200,'#5a6a8a','#a8b4c8','#5a6a8a');x.fillRect(-190,-260,380,260);x.beginPath();x.moveTo(-210,-260);x.lineTo(0,-380);x.lineTo(210,-260);x.fill();
 x.fillRect(-60,-520,120,260);x.beginPath();x.moveTo(-74,-520);x.lineTo(0,-610);x.lineTo(74,-520);x.fill();x.fillStyle='#d9a441';x.fillRect(-4,-668,8,62);x.fillRect(-20,-650,40,8);
 x.fillStyle='#2a1a10';x.beginPath();x.moveTo(-26,-420);x.lineTo(-26,-470);x.quadraticCurveTo(0,-500,26,-470);x.lineTo(26,-420);x.fill();x.fillStyle=lg(-20,20,'#8a5a10','#ffe08a');x.beginPath();x.moveTo(-14,-432);x.quadraticCurveTo(-16,-470,0,-474);x.quadraticCurveTo(16,-470,14,-432);x.fill();
 x.fillStyle='#e8eef8';x.fillRect(-214,-266,428,10);
 [[-130,-200],[130,-200]].forEach(function(p){glow(p[0],p[1]+30,80,'rgba(255,200,110,A)',.55);x.fillStyle='#ffd27a';x.beginPath();x.moveTo(p[0]-22,p[1]+80);x.lineTo(p[0]-22,p[1]);x.arc(p[0],p[1],22,PI,0);x.lineTo(p[0]+22,p[1]+80);x.fill();x.strokeStyle='#c8902a';x.lineWidth=3;x.beginPath();x.moveTo(p[0],p[1]-22);x.lineTo(p[0],p[1]+80);x.moveTo(p[0]-22,p[1]+30);x.lineTo(p[0]+22,p[1]+30);x.stroke();});
 glow(0,-300,60,'rgba(255,200,110,A)',.5);x.fillStyle='#ffd27a';x.beginPath();x.arc(0,-300,30,0,7);x.fill();x.strokeStyle='#c8902a';x.lineWidth=3;for(var k=0;k<8;k++){x.beginPath();x.moveTo(0,-300);x.lineTo(Math.cos(k*PI/4)*30,-300+Math.sin(k*PI/4)*30);x.stroke();}
 glow(0,-60,140,'rgba(255,190,100,A)',.6);x.fillStyle='#ffcf70';x.beginPath();x.moveTo(-50,0);x.lineTo(-50,-110);x.quadraticCurveTo(0,-160,50,-110);x.lineTo(50,0);x.fill();x.fillStyle='#5a3414';x.fillRect(-50,-110,22,110);x.fillRect(28,-110,22,110);
 x.fillStyle='#8a94a8';x.fillRect(-90,0,180,10);x.fillRect(-110,10,220,10);x.restore();}
function moon(X,Y,r){glow(X,Y,r*4,'rgba(220,235,255,A)',.4);x.fillStyle='#f4f6e8';x.beginPath();x.arc(X,Y,r,0,7);x.fill();x.fillStyle='rgba(180,190,200,.4)';[[-.3,-.2,.22],[.25,.15,.16],[-.05,.35,.12]].forEach(function(c){x.beginPath();x.arc(X+c[0]*r,Y+c[1]*r,c[2]*r,0,7);x.fill();});}
function cityWall(y,c1,c2){x.fillStyle=c1;x.fillRect(0,y,W,FLOOR-y);for(var X=0;X<W;X+=48){x.fillRect(X,y-22,28,24);}x.strokeStyle=c2;x.lineWidth=2;for(var r=0;y+r*26<FLOOR;r++){x.beginPath();x.moveTo(0,y+r*26);x.lineTo(W,y+r*26);x.stroke();for(var X=(r%2)*30;X<W;X+=60){x.beginPath();x.moveTo(X,y+r*26);x.lineTo(X,y+r*26+26);x.stroke();}}}

function nativity(X,Y,s){x.save();x.translate(X,Y);x.scale(s,s);
 x.fillStyle='#3a2414';x.fillRect(-170,-170,14,170);x.fillRect(156,-170,14,170);x.fillStyle=lg(-190,190,'#5a3418','#8a5a2a');x.beginPath();x.moveTo(-200,-160);x.lineTo(0,-250);x.lineTo(200,-160);x.lineTo(186,-150);x.lineTo(0,-232);x.lineTo(-186,-150);x.fill();
 for(var i=0;i<12;i++){x.strokeStyle='#e0b850';x.lineWidth=2;x.beginPath();x.moveTo(-190+i*32,-158+Math.abs(i-6)*-2);x.lineTo(-180+i*32,-150);x.stroke();}
 var g=x.createRadialGradient(0,-60,10,0,-60,200);g.addColorStop(0,'rgba(255,220,150,.55)');g.addColorStop(1,'rgba(255,220,150,0)');x.fillStyle=g;x.fillRect(-160,-230,320,230);
 x.restore();
 boi(X-120*s,Y,.5*s,false,0);donkey(X+125*s,Y,.5*s,true,0);
 fig(X-70*s,Y+4,.72*s,{c:'#e8e0d0',c2:'#a8a090',head:'veil',vc:'#3a5ab0',pose:'kneel',arms:'pray'});fig(X+72*s,Y+4,.78*s,{c:'#8a5a30',c2:'#4a2a10',hair:'#3a2414',arms:'down'});x.strokeStyle='#4a2a10';x.lineWidth=5;x.beginPath();x.moveTo(X+100*s,Y+4);x.lineTo(X+96*s,Y-130*s);x.stroke();
 manger(X,Y,.55*s,true);baby(X+4*s,Y-70*s,.55*s,1);}
