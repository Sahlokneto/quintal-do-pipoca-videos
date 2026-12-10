import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
import qp_music as Q
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
# melodia natalina própria + guizos
Q.MEL[:]=[79,None,84,None,83,84,79,None,76,None,79,None,74,None,None,None,74,None,79,None,78,79,74,None,76,77,79,None,72,None,None,None]
def sleigh(t0,t1,bpm,g=0.1):
  b=60/bpm/2;t=t0;k=0
  while t<t1-0.02:
    n=int(0.12*SR);tt=np.arange(n)/SR;s=sum(np.sin(2*np.pi*f*tt) for f in(4200,5130,6370))*np.exp(-tt/0.03)
    add(t,s,g*(1.0 if k%2==0 else 0.5));t+=b;k+=1
def J(a,b,bpm,semi,g,**k):jingle(a,b,bpm=bpm,semi=semi,g=g,**k);sleigh(a,b,bpm,0.12*g+0.02)
J(0,24,112,0,0.5);J(24,32,112,2,0.5)
pad(32.2,34,0.1)
for k in range(6):add(34.2+k*0.5,tom(40+k),0.3)
J(T['LANDD'],T['DANCE']-0.1,112,4,0.55)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='boing':boing(t,0.25)
  if ty=='thud':thud(t,0.4)
  if ty=='squeak':slide(t,900,1500,0.15,0.12);slide(t+0.2,900,1500,0.15,0.1)
  if ty=='oops':slide(t,700,260,0.6,0.2)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='rattle':
    for k in range(8):bongo(t+k*0.1,50+k%2*4,0.3)
  if ty=='drum':drums(t,t+1.1)
  if ty=='ding':add(t,bell(88,0.5),0.35)
  if ty=='open':plop(t,72,0.4);arp(t+0.05,79,0.2)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
J(T['DANCE']+0.3,T['END'],112,2,1.0,claps=True)
e=T['END']-1.6
for m in (62,66,69,74):add(e,bell(m,1.5),0.28)
save(sys.argv[2])
