// paleta: Areia do deserto
mkBg('#8a6030','#6b4a24','#1c1208','255,240,201');RAYC='rgba(255,240,201,0.035)';var CHT='rgba(30,18,6,',CLOTH='#b8301a',GWC='rgba(255,240,201,A)';
// sala de casa à noite (parede, janela com céu, piso de madeira)
function room(){x.fillStyle=lg(0,W,'#a8743a','#e0b070','#a8743a');x.fillRect(0,290,W,FLOOR-290);
 x.strokeStyle='rgba(120,70,20,.25)';x.lineWidth=2;for(var X=20;X<W;X+=44){x.beginPath();x.moveTo(X,290);x.lineTo(X,FLOOR);x.stroke();}
 x.fillStyle='#6a3a14';x.fillRect(0,290,W,14);x.fillRect(0,FLOOR-70,W,12);
 // janela
 x.fillStyle='#4a2a10';rr(470,340,190,200,10);x.fill();var g=x.createLinearGradient(0,350,0,530);g.addColorStop(0,'#0a1438');g.addColorStop(1,'#2a3a7a');x.fillStyle=g;x.fillRect(482,352,166,176);
 x.save();x.beginPath();x.rect(482,352,166,176);x.clip();for(var i=0;i<26;i++){x.fillStyle='rgba(255,250,230,.8)';x.beginPath();x.arc(482+hs(i*3.1)*166,352+hs(i*1.7)*176,1+hs(i)*1.4,0,7);x.fill();}bigStar(600,400,7);x.restore();
 x.fillStyle='#4a2a10';x.fillRect(561,352,8,176);x.fillRect(482,436,166,8);
 // quadro
 x.fillStyle='#5a3414';rr(70,350,130,160,8);x.fill();x.fillStyle='#2a4a8a';x.fillRect(82,362,106,136);glow(135,430,50,'rgba(255,230,160,A)',.6);x.strokeStyle='#ffd56b';x.lineWidth=5;x.beginPath();x.moveTo(135,392);x.lineTo(135,470);x.moveTo(112,420);x.lineTo(158,420);x.stroke();
 // piso
 var fg=x.createLinearGradient(0,FLOOR-60,0,H);fg.addColorStop(0,'#8a5428');fg.addColorStop(1,'#3a200c');x.fillStyle=fg;x.fillRect(0,FLOOR-58,W,H-FLOOR+58);
 x.strokeStyle='rgba(40,20,6,.45)';x.lineWidth=2;for(var r=0;r<12;r++){var yy=FLOOR-58+r*r*4+r*14;x.beginPath();x.moveTo(0,yy);x.lineTo(W,yy);x.stroke();}}
// mesinha com toalha branca
function table(X,Y,w){x.fillStyle='rgba(0,0,0,.3)';x.fillRect(X-w/2,Y+10,w,FLOOR-Y);x.fillStyle='#fffaf0';x.fillRect(X-w/2-8,Y-6,w+16,16);x.beginPath();x.moveTo(X-w/2-8,Y+10);x.lineTo(X+w/2+8,Y+10);x.lineTo(X+w/2+18,FLOOR-40);x.lineTo(X-w/2-18,FLOOR-40);x.closePath();x.fillStyle=lg(X-w/2,X+w/2,'#e8dcc0','#fffaf0','#e8dcc0');x.fill();
 x.fillStyle='#c8302a';x.fillRect(X-w/2-14,FLOOR-70,w+28,10);x.fillStyle='#2a7a3a';for(var i=0;i<Math.floor(w/30);i++){x.beginPath();x.arc(X-w/2+15+i*30,FLOOR-56,6,0,7);x.fill();}}
// fila de 9 velinhas; n = quantas acesas
function nine(X,Y,s,n,a){if(a<=0)return;x.save();x.globalAlpha*=a;for(var i=0;i<9;i++){var cx=X+(i-4)*34*s;x.fillStyle='#d9a441';x.beginPath();x.ellipse(cx,Y,13*s,4*s,0,0,7);x.fill();candle(cx,Y-2,40*s,12*s,['#fffaf0','#d8d0c0'],i<n?1:0,0,i);
 txt(String(i+1),cx,Y+26*s,'700 '+Math.round(18*s)+'px P','#fff0c9');}x.restore();}
function homeNativity(Xc,s){nativity(Xc,FLOOR-80,s);}
function capaN(n){room();nativity(360,FLOOR-112,1.3);
 x.fillStyle='rgba(20,12,4,.86)';rr(150,762,420,96,18);x.fill();x.strokeStyle='#ffd166';x.lineWidth=3;rr(150,762,420,96,18);x.stroke();nine(360,818,1.15,n,1);faithful([[80,FLOOR+210,1.0,'#6a3a2a','#e8e0f0'],[640,FLOOR+210,1.0,'#2a4a6a']]);}
function sc1(t,lt){capaN(1);lab('16 → 24 de dezembro',360,400,fadeIn(lt,'L1','novena'),'#fff0c9');}
function sc2(t,lt){room();var nv=fadeIn(lt,'L2','novem'),nd=fadeIn(lt,'L2','dias'),gr=fadeIn(lt,'L2','graca');
 if(nv>0){x.save();x.globalAlpha*=nv;scroll(360,450,380,110,1);txt('NOVEM = 9',360,470,'700 50px L','#8a4a10');x.restore();}
 var lit=Math.floor(clamp(lin(lt,LW('L2','nove',2)-.2,LW('L2','dias')+1.8),0,1)*9+.001);x.fillStyle='rgba(20,12,4,.86)';rr(80,660,560,140,22);x.fill();x.strokeStyle='#ffd166';x.lineWidth=3;rr(80,660,560,140,22);x.stroke();nine(360,750,1.55,nd>0?Math.max(lit,1):0,1);
 lab('uma graça ou uma festa',360,600,gr,'#fff0c9');}
function cenaculo(){bricks(0,290,W,FLOOR,'#d8c090','rgba(100,70,30,.35)',34,80);x.fillStyle='rgba(40,20,8,.25)';x.fillRect(0,290,W,FLOOR-290);
 [[150,340],[570,340]].forEach(function(p){x.fillStyle='#3a2410';x.beginPath();x.moveTo(p[0]-50,p[1]+150);x.lineTo(p[0]-50,p[1]+40);x.quadraticCurveTo(p[0],p[1]-10,p[0]+50,p[1]+40);x.lineTo(p[0]+50,p[1]+150);x.fill();x.fillStyle='#ffe0a0';x.beginPath();x.moveTo(p[0]-40,p[1]+142);x.lineTo(p[0]-40,p[1]+44);x.quadraticCurveTo(p[0],p[1]+2,p[0]+40,p[1]+44);x.lineTo(p[0]+40,p[1]+142);x.fill();});
 x.fillStyle='#6a4020';x.fillRect(0,330,W,16);for(var X=30;X<W;X+=90){x.fillRect(X,330,14,30);}
 oilLamp(360,560);tiles(FLOOR-40,'#d8c8a8','#8a6a4a');}
function sc3(t,lt){cenaculo();var m=fadeIn(lt,'L3','maria'),e=fadeIn(lt,'L3','espirito'),n=fadeIn(lt,'L3','nove');
 if(e>0)glow(360,420,240,'rgba(255,240,200,A)',.5*e);
 var ap=[[110,FLOOR+40,'#7a3a2a'],[200,FLOOR+70,'#2a4a6a'],[520,FLOOR+70,'#5a6a2a'],[610,FLOOR+40,'#6a2a4a'],[150,FLOOR+150,'#4a3a6a'],[570,FLOOR+150,'#8a5a2a']];
 ap.forEach(function(p){fig(p[0],p[1],1.0,{c:p[2],c2:'#1a0c06',hair:'#3a2414',pose:'kneel',arms:'pray'});});
 fig(360,FLOOR+60,1.15,{c:'#e8e0d0',c2:'#a8a090',head:'veil',vc:'#3a5ab0',pose:'kneel',arms:'pray'});
 lab('Maria e os apóstolos',360,640,m*(1-n),'#fff0c9');lab('Ascensão → Pentecostes: 9 dias',360,640,n,'#ffd166');}
function sc4(t,lt){var nm=fadeIn(lt,'L4','meses'),nb=fadeIn(lt,'L4','nascer');nightSky(290,FLOOR,'#0a1438','#3a3a7a',5);
 hills(FLOOR-120,'#3a2a3a',30,.008,1);hills(FLOOR-60,'#4a3020',22,.011,3);
 for(var i=0;i<9;i++){var u=clamp(nm*9-i,0,1);if(u<=0)continue;var mx=80+i*70,my=380+Math.sin(i/8*PI)*-40;x.save();x.globalAlpha*=u;glow(mx,my,40,'rgba(220,235,255,A)',.4);x.fillStyle='#f4f6e8';x.beginPath();x.arc(mx,my,18,0,7);x.fill();
  var ph=(i+1)/9;x.fillStyle='#0a1438';x.beginPath();x.arc(mx+36*ph,my,18,0,7);x.fill();txt(String(i+1),mx,my+48,'700 20px P','#fff0c9');x.restore();}
 fig(360,FLOOR+40,1.6,{c:'#e8e0d0',c2:'#a8a090',head:'veil',vc:'#3a5ab0',pose:'kneel',arms:'pray'});glow(360,FLOOR-80,120,'rgba(255,230,170,A)',.35);
 bigStar(360,520,8*nb);lab('nove meses de espera',360,620,nm*(1-nb),'#fff0c9');lab('até Jesus nascer',360,620,nb,'#ffd166');}
function house(X,Y,w,h,col,lit){x.fillStyle=col;x.fillRect(X-w/2,Y-h,w,h);x.fillStyle='rgba(0,0,0,.15)';x.fillRect(X-w/2,Y-h,w,10);
 x.fillStyle='#5a3414';rr(X-26,Y-96,52,96,6);x.fill();x.fillStyle=lit?'#ffd27a':'#2a1a3a';x.fillRect(X+w/2-60,Y-h+40,40,40);x.fillRect(X-w/2+20,Y-h+40,40,40);if(lit)glow(X,Y-50,90,'rgba(255,200,120,A)',.4);}
function sc5(t,lt){var p=fadeIn(lt,'L5','posadas'),pd=fadeIn(lt,'L5','pousada'),fr=fadeIn(lt,'L5','mil');nightSky(290,FLOOR,'#0a1030','#2a3a6a',9);
 house(130,FLOOR-30,230,330,'#e87a4a',pd);house(380,FLOOR-30,220,300,'#4ab0a0',0);house(620,FLOOR-30,230,340,'#e8c04a',0);
 [[60,480],[260,470],[500,480]].forEach(function(q){lantern(q[0],q[1]);});
 x.fillStyle='#8a6a48';x.fillRect(0,FLOOR-30,W,H-FLOOR+30);x.fillStyle='rgba(0,0,0,.2)';for(var i=0;i<20;i++){x.beginPath();x.ellipse(hs(i)*W,FLOOR+hs(i*2)*200,20,6,0,0,7);x.fill();}
 var wk=ez(lin(lt,.2,LW('L5','pousada')));var bx=lerp(520,300,wk);
 donkey(bx,FLOOR+90,.8,false,0);fig(bx-10,FLOOR+20,.8,{c:'#e8e0d0',c2:'#a8a090',head:'veil',vc:'#3a5ab0',pose:'kneel',arms:'pray'});
 fig(bx-110,FLOOR+110,.95,{c:'#8a5a30',c2:'#4a2a10',hair:'#3a2414',arms:[34,-60]});
 lab('pedindo pousada',360,470,pd*(1-fr),'#fff0c9');if(fr>0){x.save();x.globalAlpha*=fr;bandText('1586 · frades agostinianos',360,470,420,'#ffd166','700 28px P');x.restore();}
 lab('Las Posadas',360,400,p,'#ffd166');}
function parol(X,Y,s,col){x.strokeStyle='#2a1a10';x.lineWidth=2;x.beginPath();x.moveTo(X,290);x.lineTo(X,Y-40*s);x.stroke();glow(X,Y,70*s,'rgba(255,220,150,A)',.6);x.save();x.translate(X,Y);x.scale(s,s);x.fillStyle=col;x.beginPath();for(var i=0;i<10;i++){var r=i%2?14:36,an=i*PI/5-PI/2;x.lineTo(Math.cos(an)*r,Math.sin(an)*r);}x.closePath();x.fill();x.strokeStyle='#fff6d0';x.lineWidth=2;x.stroke();
 x.fillStyle=col;[-1,0,1].forEach(function(k){x.beginPath();x.moveTo(k*8-3,30);x.lineTo(k*10,70);x.lineTo(k*8+3,30);x.fill();});x.restore();}
function sc6(t,lt){var m=fadeIn(lt,'L6','madrugada'),c=fadeIn(lt,'L6','campo');nightSky(290,FLOOR,'#0a1030','#4a3a7a',3);
 var dawn=x.createLinearGradient(0,600,0,FLOOR);dawn.addColorStop(0,'rgba(255,150,90,0)');dawn.addColorStop(1,'rgba(255,150,90,.45)');x.fillStyle=dawn;x.fillRect(0,600,W,FLOOR-600);moon(600,380,22);
 hills(FLOOR-90,'#2a3a2a',20,.01,2);
 churchNight(360,FLOOR-10,1.0);parol(120,450,1.0,'#e8384a');parol(250,420,.8,'#ffd166');parol(600,470,.9,'#4ab0e8');
 rooster(610,FLOOR+40,.9,0,true);x.fillStyle='#4a3a20';x.fillRect(0,FLOOR-20,W,H-FLOOR+20);
 faithful([[200,FLOOR+120,.9,'#6a3a2a','#e8e0f0'],[300,FLOOR+130,.9,'#2a4a6a'],[420,FLOOR+130,.9,'#5a3a5a','#f0d0e0'],[520,FLOOR+120,.9,'#4a5a3a']]);
 if(c>0){x.save();x.globalAlpha*=c;for(var i=0;i<5;i++)wheatStalk(30+i*14,FLOOR+40,90,'#e8c060');for(var i=0;i<5;i++)wheatStalk(640+i*14,FLOOR+40,90,'#e8c060');x.restore();}
 lab('antes do galo cantar',360,560,m*(1-c),'#fff0c9');lab('depois, o trabalho no campo',360,560,c,'#ffd166');}
function sc7(t,lt){room();var cs=fadeIn(lt,'L7','casas'),b=fadeIn(lt,'L7','biblia'),p=fadeIn(lt,'L7','presepio');
 nativity(360,FLOOR-70,1.2);
 x.save();x.globalAlpha*=.4+.6*b;x.fillStyle='#5a3414';x.fillRect(80,FLOOR-110,100,60);book(130,FLOOR-130,110,56,1);x.restore();bigCandle(610,FLOOR-60,.85,1,1);
 faithful([[110,FLOOR+170,1.05,'#6a3a2a','#e8e0f0'],[260,FLOOR+190,1.05,'#2a4a6a'],[460,FLOOR+190,1.05,'#5a3a5a',null,'#6a4a2a'],[610,FLOOR+170,1.05,'#4a5a3a','#d8e8c0']]);
 lab('família reunida',360,400,cs*(1-b),'#fff0c9');lab('Bíblia · cantos · presépio',360,400,b,'#ffd166');if(p>0)glow(360,FLOOR-160,160,'rgba(255,230,160,A)',.35*p);}
function sc8(t,lt){capaN(1);glow(360,560,340,'rgba(255,240,201,A)',.3);}
