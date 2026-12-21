// ===== qp_lib3.js: atalhos de 21/12 — PK/PKs (pontos de enquadre), CA (câmera com movimento), kf (tabela tempo→valor), mãos, água =====
function PK(p,h){return [V(p[0]-0.6,0,p[1]-0.35),V(p[0]+0.6,0,p[1]+0.35),V(p[0]-0.6,0,p[1]+0.35),V(p[0]+0.6,0,p[1]-0.35),V(p[0]-0.5,h||2.65,p[1]),V(p[0]+0.5,h||2.65,p[1])];}
function PKs(o,h){var r=[];Object.keys(o).forEach(function(k){r=r.concat(PK(o[k],h));});return r;}
function CA(a0,a1,e0,e1,t0,t1,P,m){return function(t){var u=ez(lin(t,t0,t1));return fit(P,lerp(a0,a1,u),lerp(e0,e1,u),44,m||{l:0.03,t:0.2,b:0.05,low:1});};}
function kf(K,t){if(t<=K[0][0])return K[0][1];for(var i=1;i<K.length;i++)if(t<=K[i][0])return lerp(K[i-1][1],K[i][1],ez((t-K[i-1][0])/(K[i][0]-K[i-1][0])));return K[K.length-1][1];}
function win(t,a,b,f){f=f||0.15;return S(t,a,a+f)*(1-S(t,b-f,b));}
// GY: todo mundo em cima de um piso mais alto
function liftAll(gy){stateOf=function(n,t){var s=clipAt(TL[n],t);s.y=(s.y||0)+gy;return s;};dogState=function(t){var s=clipAt(DG,t);s.y=(s.y||0)+gy;return s;};}
function waveEnd(o,n,i,tW,tE,p){o.c.push(cust(tW,tE+2,function(t){return {p:p||o.p,yaw:0,pose:'wave',b:t*BPM/60+(i%2)*0.5,face:(Math.floor(t*1.1+i*0.5)%3)?'happy':'tongue'};}));return o.c;}
