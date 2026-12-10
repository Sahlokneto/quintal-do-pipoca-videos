// ===== qp_lib2.js: trilhas (trk), mãos, câmera fit() por pontos fixos, final padrão e balões presos na tela =====
// trk(p,yaw,{idle,walk}) -> .wait(t) .go(t0,t1,[pts],yawFinal,pose,extra) .act(t0,t1,pose,extra,yaw) .turn(t0,yaw); os clipes ficam em .c
function trk(p,yaw,opt){opt=opt||{};var o={c:[],t:0,p:p,y:yaw};
 function idle(t1){if(t1>o.t+0.001){var P=o.p,Y=o.y;o.c.push(cust(o.t,t1,function(t){return ext({p:P,yaw:Y,pose:opt.idle||'stand',face:'happy',tailF:24},opt.ex,t);}));o.t=t1;}}
 o.wait=function(t){idle(t);return o;};
 o.turn=function(t0,y){idle(t0);t0=o.t;if(Math.abs(y-o.y)>0.01){o.c.push(turnTo(t0,t0+0.25,o.p,o.y,y,opt.turn||'stand',{face:'happy'}));o.t=t0+0.25;o.y=y;}return o;};
 o.go=function(t0,t1,pts,yEnd,pose,ex){idle(t0);t0=o.t;var full=[o.p].concat(pts),L=full.length,tu=opt.turn||'stand';
  o.c.push(turnTo(t0,t0+0.18,o.p,o.y,yawTo(full[0],full[1]),tu,ex||{face:'happy'}));o.c.push(mv(t0+0.18,t1-0.2,full,pose||opt.walk||'walk',ex||{face:'happy',tailF:40}));
  o.p=full[L-1];var ye=yawTo(full[L-2],full[L-1]);if(yEnd==null)yEnd=ye;o.c.push(turnTo(t1-0.2,t1,o.p,ye,yEnd,tu,ex||{face:'happy'}));o.y=yEnd;o.t=t1;return o;};
 o.act=function(t0,t1,pose,ex,y){if(y!=null)o.turn(t0,y);idle(t0);t0=o.t;var P=o.p,Y=o.y;o.c.push(cust(t0,t1,function(t,u){return ext({p:P,yaw:Y,pose:pose,face:'happy'},ex,t,u);}));o.t=t1;return o;};
 return o;}
var STY={leo:0,bia:3,teo:2,duda:1};
function kidEnd(o,n,tD,tW,tE){o.turn(tD-0.3,0);o.wait(tD);var p=o.p;
 o.c.push(cust(tD,tW,function(t){var b=t*BPM/60;return {p:p,yaw:0,pose:'dance',st:(STY[n]+Math.floor((t-tD)/4))%4,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));
 o.c.push(cust(tW,tE+2,function(t){var b=t*BPM/60+(n==='bia'||n==='leo'?0.5:0);return {p:p,yaw:0,pose:'wave',b:b,face:(Math.floor(b/4)%2)?'tongue':'happy'};}));return o.c;}
function bump(t,a,b){return Math.sin(PI*lin(t,a,b));}
var _ha=new THREE.Vector3(),_hb=new THREE.Vector3();
function handR(n){KIDS[n].aR.e.children[1].getWorldPosition(_ha);return _ha.clone();}
function handsMid(n){KIDS[n].aL.e.children[1].getWorldPosition(_ha);KIDS[n].aR.e.children[1].getWorldPosition(_hb);return _ha.clone().add(_hb).multiplyScalar(0.5);}
var _HC={};
function kidAt(key,n,tq,tnow,fn){key=key+n+tq.toFixed(3);if(!_HC[key]){applyKid(KIDS[n],stateOf(n,tq),tq);KIDS[n].root.updateMatrixWorld(true);_HC[key]=fn(n).clone();applyKid(KIDS[n],stateOf(n,tnow),tnow);KIDS[n].root.updateMatrixWorld(true);}return _HC[key].clone();}
function dogPt(x,y,z){dog.head.updateMatrixWorld(true);return dog.head.localToWorld(V(x,y,z));}
// fit: câmera que enquadra pontos 3D fixos. m={l,t,b} margens (fração da tela)
function ptsKid(p){return [V(p[0]-0.65,0,p[1]),V(p[0]+0.65,0,p[1]),V(p[0]-0.65,2.75,p[1]),V(p[0]+0.65,2.75,p[1])];}
function fit(pts,a,e,fov,m){m=m||{};var l=m.l==null?0.04:m.l,tp=m.t==null?0.06:m.t,b=m.b==null?0.05:m.b;var A=a*PI/180,E=e*PI/180,dir=V(Math.sin(A)*Math.cos(E),Math.sin(E),Math.cos(A)*Math.cos(E));
 var c=V(0,0,0);pts.forEach(function(p){c.add(p);});c.multiplyScalar(1/pts.length);var D=13,tv=Math.tan(fov*PI/360);
 var x0=-1+2*l,x1=1-2*l,y0=-1+2*b,y1=1-2*tp;
 for(var it=0;it<30;it++){_cam.fov=fov;_cam.aspect=W/H;_cam.updateProjectionMatrix();_cam.position.copy(c).addScaledVector(dir,D);_cam.lookAt(c);_cam.updateMatrixWorld();
  var lx=1e9,hx=-1e9,ly=1e9,hy=-1e9;pts.forEach(function(q){var v=q.clone().project(_cam);lx=Math.min(lx,v.x);hx=Math.max(hx,v.x);ly=Math.min(ly,v.y);hy=Math.max(hy,v.y);});
  var k=Math.max((hx-lx)/(x1-x0),(hy-ly)/(y1-y0));var r=V(1,0,0).applyQuaternion(_cam.quaternion),u=V(0,1,0).applyQuaternion(_cam.quaternion);
  var tight=(hy-ly)/(y1-y0)<k;var ym=(m.low?y0-ly:(y0+y1)/2-(ly+hy)/2);
  c.addScaledVector(r,((lx+hx)/2-(x0+x1)/2)*D*tv*W/H*0.8);c.addScaledVector(u,-ym*D*tv*0.8);D*=lerp(1,k,0.7);}
 return {pos:[c.x+dir.x*D,c.y+dir.y*D,c.z+dir.z*D],look:[c.x,c.y,c.z],fov:fov};}
var _FC={};
function fitC(key,pts,a,e,fov,m){key+=[a.toFixed(2),e.toFixed(2)].join();return _FC[key]||(_FC[key]=fit(pts,a,e,fov,m));}
// balões presos dentro da tela
var _bv=new THREE.Vector3();
function bubbles(t){Object.keys(BUBS).forEach(function(k){BUBS[k].visible=false;});if(window.NOBUB)return;
 BW.forEach(function(w){if(t>=w[1]&&t<w[2]){var m=BUBS[w[0]],p=w[3]();var dist=camPosV.distanceTo(V(p[0],p[1],p[2])),k=clamp(dist/7,0.6,2.2)*(w[4]||1);
  var s=back((t-w[1])/0.25)*(1-S(t,w[2]-0.15,w[2]))*k;m.visible=true;m.scale.setScalar(Math.max(s,0.001));
  _bv.set(p[0],p[1]+0.45*k,p[2]);var d=_bv.distanceTo(camPosV),tv=Math.tan(camera.fov*PI/360),hw=0.9*k/(d*tv*W/H),hh=0.45*k/(d*tv);
  _bv.project(camera);_bv.x=clamp(_bv.x,-1+hw+0.03,1-hw-0.03);_bv.y=Math.min(_bv.y,1-hh-0.03);_bv.unproject(camera);
  m.position.copy(_bv);m.quaternion.copy(camera.quaternion);}});}
