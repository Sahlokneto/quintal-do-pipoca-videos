// paleta: Púrpura real
mkBg('#4a1a6a','#2a0f3d','#0c0414','230,195,255');RAYC='rgba(230,195,255,0.03)';var CHT='rgba(20,6,30,',CLOTH='#6a2a8a',GWC='rgba(230,195,255,A)';
var RC={gold:['#ffe08a','#a8741a'],green:['#4ab85a','#16501e'],purple:['#a86ad8','#3a1260'],red:['#e8384a','#7a0a18'],white:['#fffdf6','#bfb6a0'],black:['#4a4a52','#08080c'],blue:['#5a8ae8','#1a2a7a']};
// mesa do altar com toalha; topo em Y
function mesa(X,Y,w,cl){var l=X-w/2;x.fillStyle='rgba(0,0,0,.3)';x.fillRect(l-8,Y+12,w+16,FLOOR-Y);x.fillStyle=lg(l,l+w,'#b8ac90','#f4ecda','#b8ac90');x.fillRect(l,Y,w,FLOOR-Y-20);
 x.fillStyle='#fffdf6';x.fillRect(l-6,Y-6,w+12,14);x.fillStyle=cl||CLOTH;x.fillRect(l-6,Y+8,w+12,60);x.fillStyle='#d9a441';x.fillRect(l-6,Y+66,w+12,5);for(var i=0;i<Math.floor(w/26);i++){var fx=l+6+i*26;x.beginPath();x.moveTo(fx-6,Y+71);x.lineTo(fx+6,Y+71);x.lineTo(fx,Y+84);x.fill();}
 x.strokeStyle='#ffe08a';x.lineWidth=4;x.beginPath();x.moveTo(X,Y+20);x.lineTo(X,Y+56);x.moveTo(X-14,Y+32);x.lineTo(X+14,Y+32);x.stroke();}
// uma fita pendurada (topo em X,Y; comprimento L)
function ribbon(X,Y,L,col,s,a,sw){if(a<=0)return;var c=RC[col]||[col,col];x.save();x.globalAlpha*=a;var w=13*(s||1),bx=X+(sw||0);
 x.fillStyle=lg(X-w/2,X+w/2,c[1],c[0],c[1]);x.beginPath();x.moveTo(X-w/2,Y);x.lineTo(X+w/2,Y);x.quadraticCurveTo(X+w/2+(sw||0)*.3,Y+L*.6,bx+w/2,Y+L);x.lineTo(bx,Y+L-w*.8);x.lineTo(bx-w/2,Y+L);x.quadraticCurveTo(X-w/2+(sw||0)*.3,Y+L*.6,X-w/2,Y);x.closePath();x.fill();
 x.strokeStyle='rgba(0,0,0,.25)';x.lineWidth=1;x.stroke();x.restore();}
// missal aberto na estante; base em X,Y; ribs=[[cor,comprimento],...]
function missal(X,Y,s,ribs,o){o=o||{};x.save();x.translate(X,Y);x.scale(s,s);
 shadow(0,0,120,.35);x.fillStyle=lg(-90,90,'#7a5410','#ffe08a','#7a5410');x.beginPath();x.moveTo(-96,0);x.lineTo(96,0);x.lineTo(80,-34);x.lineTo(-80,-34);x.closePath();x.fill();x.fillStyle='#b8862a';x.fillRect(-84,-40,168,8);
 x.fillStyle=o.cover||'#5a1a2a';rr(-128,-186,256,150,10);x.fill();x.fillStyle='#d9a441';x.fillRect(-128,-44,256,5);
 ['#fbf1dc','#f3e3c0'].forEach(function(c,i){var sg=i?1:-1;x.fillStyle=c;x.beginPath();x.moveTo(0,-176);x.quadraticCurveTo(sg*60,-192,sg*118,-180);x.lineTo(sg*118,-50);x.quadraticCurveTo(sg*60,-60,0,-46);x.closePath();x.fill();});
 x.strokeStyle='rgba(90,40,10,.35)';x.lineWidth=2;x.beginPath();x.moveTo(0,-176);x.lineTo(0,-46);x.stroke();
 x.fillStyle='rgba(120,90,60,.45)';for(var k=0;k<7;k++){[-1,1].forEach(function(sg){x.fillRect(sg>0?14:-104,-160+k*14,90-(k==3?30:0),4);});}
 x.fillStyle='#b01a2a';x.fillRect(-104,-168,40,6);x.fillRect(14,-168,40,6);
 x.strokeStyle='#b01a2a';x.lineWidth=3;x.beginPath();x.moveTo(60,-128);x.lineTo(60,-104);x.moveTo(50,-116);x.lineTo(70,-116);x.stroke();
 x.restore();
 (ribs||[]).forEach(function(r,i){var n=ribs.length,ox=(i-(n-1)/2)*16*s;ribbon(X+ox,Y-46*s,(r[1]||120)*s,r[0],s,r[2]===undefined?1:r[2],(i-(n-1)/2)*3*s);});}
// livro fechado com fitas para fora (de pé ou deitado)
function closedBook(X,Y,s,cover,ribs){x.save();x.translate(X,Y);x.scale(s,s);shadow(0,0,90,.35);x.fillStyle='#f3e3c0';rr(-80,-40,160,36,6);x.fill();x.fillStyle=cover;rr(-86,-46,172,14,6);x.fill();rr(-86,-8,172,10,4);x.fill();
 x.strokeStyle='#d9a441';x.lineWidth=3;x.beginPath();x.moveTo(-40,-39);x.lineTo(40,-39);x.stroke();x.restore();
 (ribs||[]).forEach(function(r,i){ribbon(X+(-40+i*16)*s,Y-6*s,r[1]*s,r[0],s*.9,1,4*s);});}
function tagBox(s,X,Y,col,a){if(a<=0)return;x.save();x.globalAlpha*=a;x.font='700 24px P';var w=x.measureText(s).width+30;x.fillStyle='rgba(12,4,20,.86)';rr(X-w/2,Y-30,w,44,12);x.fill();x.strokeStyle=col;x.lineWidth=3;rr(X-w/2,Y-30,w,44,12);x.stroke();txt(s,X,Y,'700 24px P',col);x.restore();}
var SIX=[['gold',150],['green',170],['purple',160],['red',175],['white',155],['black',145]];
function capaF(){church(.1,{noAltar:1});glow(360,560,320,'rgba(230,195,255,A)',.35);hangCross(360,470,1.0);
 mesa(360,720,580);missal(360,720,1.5,SIX);bigCandle(120,720,1.05,1,1);bigCandle(600,720,1.05,1,2);
 faithful([[100,FLOOR+200,1.0,'#5a1a2a','#e0d0d8'],[620,FLOOR+200,1.0,'#2a3a5a']]);}
function sc1(t,lt){capaF();lab('as fitas do missal',360,412,fadeIn(lt,'L1','coloridas'),'#e6c3ff');}
function sc2(t,lt){church(.25,{noAltar:1});var m=fadeIn(lt,'L2','missal'),o=fadeIn(lt,'L2','oracoes'),f=fadeIn(lt,'L2','fitinhas'),mk=fadeIn(lt,'L2','marcadoras');
 mesa(360,740,620);bigCandle(110,740,1.0,1,1);bigCandle(610,740,1.0,1,2);hangCross(360,470,.9);
 missal(360,740,1.5,SIX.map(function(r){return [r[0],r[1],f];}));
 lab('o missal',360,440,m*(1-o),'#e6c3ff');lab('todas as orações da missa',360,440,o*(1-mk),'#e6c3ff');lab('as fitas marcadoras',360,440,mk,'#ffd166');}
function sc3(t,lt){church(.3,{noAltar:1});var a=fadeIn(lt,'L3','oracao'),p=fadeIn(lt,'L3','prefacio'),e=fadeIn(lt,'L3','eucaristica'),fo=fadeIn(lt,'L3','folheando');
 mesa(360,760,640);missal(360,760,1.55,[['green',140],['red',150],['gold',160]]);
 // ligações fita -> etiqueta
 var q=1-fo;tagBox('oração do dia',170,410,'#7ee08a',a*q);tagBox('prefácio',360,370,'#ff8a96',p*q);tagBox('oração eucarística',550,410,'#ffd166',e*q);
 if(fo>0){x.save();x.globalAlpha*=fo;bandText('sem fitas: folheia, folheia...',360,410,470,'#e6c3ff','700 26px P');x.restore();}}
function oldMissal(X,Y,s){missal(X,Y,s,[['gold',165],['green',150],['white',158],['red',172],['purple',150]],{cover:'#3a1a0a'});}
function sc4(t,lt){church(.35,{noAltar:1});var c=fadeIn(lt,'L4','cores'),y=fadeIn(lt,'L4','mil'),g=fadeIn(lt,'L4','dourada');
 mesa(360,760,640);
 if(g<1){x.save();x.globalAlpha*=1-g;['green','purple','red','white'].forEach(function(col,i){closedBook(150+i*140,760,.75,'#5a1a2a',[[col,120],[col,140],[col,110]]);});x.restore();}
 if(g>0){x.save();x.globalAlpha*=g;oldMissal(360,760,1.6);glow(296,800,70,'rgba(255,220,120,A)',.6);x.restore();}
 lab('verde · roxo · vermelho · branco',360,450,c*(1-y),'#e6c3ff');
 if(y>0){x.save();x.globalAlpha*=y;x.fillStyle='rgba(12,4,20,.86)';rr(250,330,220,70,18);x.fill();x.strokeStyle='#ffd166';x.lineWidth=3;rr(250,330,220,70,18);x.stroke();txt('1946',360,383,'700 48px L','#ffd166');x.restore();}
 lab('dourada = partes fixas',360,470,g,'#ffd166');}
function sc5(t,lt){church(.45,{noAltar:1});var p=fadeIn(lt,'L5','pretas'),f=fadeIn(lt,'L5','falecidos'),c=fadeIn(lt,'L5','cada');
 mesa(360,760,620,'#2a2a32');bigCandle(110,760,1.0,1,1);bigCandle(610,760,1.0,1,2);
 missal(200,760,1.05,[['black',150],['black',165],['black',140]],{cover:'#1a1a22'});
 if(c>0){x.save();x.globalAlpha*=c;missal(520,760,1.05,[['green',150],['purple',160],['red',145],['white',155]]);x.restore();}
 lab('fitas pretas',200,470,p*(1-f),'#e8e8f0');lab('missas pelos falecidos',360,410,f*(1-c),'#e8e8f0');lab('cada cor, uma página',360,410,c,'#ffd166');}
function sc6(t,lt){church(.3,{noAltar:1});var r=fadeIn(lt,'L6','regra'),s=fadeIn(lt,'L6','site'),m=fadeIn(lt,'L6','marcador');
 mesa(360,780,640);missal(360,780,1.25,[['blue',150],['red',170],['green',140],['gold',160]]);
 bandText('costume ≠ regra',360,400,330,'#ffd166','700 30px P');
 if(s>0){x.save();x.globalAlpha*=s;x.globalAlpha*=(1-m);qbox(['“a cor da fita não tem','importância especial”'],360,434,500,'#e6c3ff','italic 28px L',36);x.restore();}
 lab('é um marcador de página',360,490,m,'#e6c3ff');}
function vestRack(X,Y,col){var c=RC[col];x.fillStyle='#5a3a1a';x.fillRect(X-70,Y-250,140,8);x.fillRect(X-4,Y-250,8,250);x.fillRect(X-40,Y-6,80,8);
 x.fillStyle=lg(X-60,X+60,c[1],c[0],c[1]);x.beginPath();x.moveTo(X-20,Y-238);x.quadraticCurveTo(X,Y-246,X+20,Y-238);x.lineTo(X+62,Y-200);x.lineTo(X+56,Y-60);x.quadraticCurveTo(X,Y-48,X-56,Y-60);x.lineTo(X-62,Y-200);x.closePath();x.fill();
 x.fillStyle='#ffd56b';x.fillRect(X-5,Y-230,10,160);x.fillRect(X-30,Y-190,60,10);}
function sc7(t,lt){var cd=fadeIn(lt,'L7','cor'),d=fadeIn(lt,'L7','detalhes');
 bricks(0,290,W,FLOOR,'#c8b8a8','rgba(60,40,50,.35)',30,64);x.fillStyle=CHT+'.3)';x.fillRect(0,290,W,FLOOR-290);gwin(360,360,110,220,5);
 x.fillStyle='#4a2a14';x.fillRect(30,330,140,FLOOR-330);x.fillStyle='#6a4020';for(var k=0;k<4;k++){x.fillRect(40,350+k*120,120,100);}x.fillStyle='#d9a441';for(var k=0;k<4;k++){x.beginPath();x.arc(150,400+k*120,5,0,7);x.fill();}
 vestRack(600,FLOOR-30,'purple');tiles(FLOOR-40,'#c8c0a8','#6a5a7a');
 x.fillStyle='rgba(0,0,0,.3)';x.fillRect(200,770,330,FLOOR-770);x.fillStyle=lg(200,520,'#6a4020','#a86a3a','#6a4020');x.fillRect(196,740,340,24);x.fillRect(214,764,20,FLOOR-764);x.fillRect(498,764,20,FLOOR-764);
 missal(370,742,1.25,[['purple',130],['purple',150],['gold',120,cd],['purple',140]]);
 fig(120,FLOOR+20,1.3,{c:'#2a2a3a',c2:'#0c0c14',hair:'#3a2414',arms:[40,-70]});
 lab('roxo: tempo do Advento',360,440,cd*(1-d),'#e6c3ff');lab('cuidado até nos detalhes',360,440,d,'#ffd166');}
function sc8(t,lt){church(0,{noAltar:1});glow(360,560,360,'rgba(230,195,255,A)',.45);hangCross(360,470,1.0);
 mesa(360,720,580);missal(360,720,1.45,SIX);bigCandle(120,720,1.05,1,1);bigCandle(600,720,1.05,1,2);
 faithful([[90,FLOOR+190,1.0,'#6a3a2a','#e8e0f0'],[250,FLOOR+200,1.0,'#2a4a6a'],[470,FLOOR+200,1.0,'#5a3a5a',null,'#6a4a2a'],[630,FLOOR+190,1.0,'#4a5a3a','#d8e8c0']]);}
