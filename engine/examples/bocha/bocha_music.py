# Bocha — bluegrass de festa 129 BPM (sintetizada): banjo em rolos, rabeca, baixo alternado, batida de pé + palmas; bolas "toc"
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/129
def banjo(m,g=0.1):
  n=int(0.35*SR);t=np.arange(n)/SR;f=mf(m);s=0
  for h,a in ((1,1),(2,0.6),(3,0.4),(4,0.25),(6,0.1)):s=s+a*np.sin(2*np.pi*f*h*t)*np.exp(-t*(7+h*4))
  return s*np.minimum(1,t/0.0015)*g
def fiddle(m,dur,g=0.05):
  n=int(dur*SR);t=np.arange(n)/SR;f=mf(m)*(1+0.004*np.sin(2*np.pi*5.5*t));ph=np.cumsum(f)/SR;s=0
  for h in range(1,7):s=s+np.sin(2*np.pi*h*ph)/h
  return s*np.minimum(1,t/0.06)*np.minimum(1,(dur-t)/0.05)*g
def stomp(g=0.5):
  n=int(0.2*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*70*t)*np.exp(-t/0.05)+0.3*np.random.RandomState(2).randn(n)*np.exp(-t/0.01))*g
def toc(g=0.3):
  n=int(0.15*SR);t=np.arange(n)/SR;return (np.sin(2*np.pi*1400*t)+0.6*np.sin(2*np.pi*2300*t))*np.exp(-t/0.025)*g
PROG=[(55,[67,71,74]),(55,[67,71,74]),(60,[67,72,76]),(62,[66,69,74])]  # Sol Sol Dó Ré
ROLL=[0,1,2,0,1,2,0,1]
FID=[74,76,79,76,74,71,72,74, 76,79,81,79,76,74,72,71]
def bg(t0,t1,g=1.0,fid=True):
  t=t0;k=0
  while t<t1-0.05:
    bar=(k//4)%4;root,ch=PROG[bar];beat=k%4
    add(t,stomp(0.45 if beat in(0,2) else 0.0),g)
    if beat in(1,3):add(t,clap(0.25),g)
    add(t,bassn(root-12+(7 if beat%2 else 0),B*0.8,0.3),g)
    for e in range(2):add(t+e*B/2,banjo(ch[ROLL[(k*2+e)%8]]+12),g)
    if fid and beat==0:add(t,fiddle(FID[(k//4)%16],B*3.6),g)
    k+=1;t+=B
bg(0,T['DOG'],0.85)
for r in (5.0,8.9,13.3,17.7,22.8):whoosh(r,0.4,0.2)
add(18.6,toc(0.45));add(18.63,toc(0.3));slide(18.6,900,300,0.9,0.08)
trill(23.4,1.2,0.06);add(24.6,toc(0.2));fanfare(24.7,0.2)
bg(T['DOG'],T['DROP']+0.4,0.5,fid=False)
for x in (26.6,27.2):bark(x,0.2)
slide(T['PICK'],400,900,0.3,0.1);add(T['DROP']+0.35,toc(0.25))
boing(29.6,0.2);fanfare(31.0,0.3);giggle(32.5,0.14);giggle(33.0,0.12)
bg(T['DROP']+0.4,T['END'],1.0)
bark(T['DANCE']+0.2,0.25);fanfare(T['DANCE'],0.25)
e=T['END']-1.5
for m in (67,71,74,79):add(e,bell(m,1.4),0.22)
save(sys.argv[2])
