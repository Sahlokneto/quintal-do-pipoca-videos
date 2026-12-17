# Gangorra — carimbó 114 BPM (sintetizada): curimbó (tambores graves), maracas, banjo dedilhado, baixo; "sobe" sobe a nota, "desce" desce
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/114
def maraca(g=0.06):
  n=int(0.07*SR);r=np.random.RandomState(11).randn(n);t=np.arange(n)/SR
  return np.diff(np.concatenate([[0],r]))*np.minimum(1,t/0.01)*np.exp(-t/0.025)*g
def banjo(m,g=0.11):
  n=int(0.4*SR);t=np.arange(n)/SR;f=mf(m);s=0
  for h,a in ((1,1),(2,0.5),(3,0.35),(4,0.2),(5,0.12)):s=s+a*np.sin(2*np.pi*f*h*t)*np.exp(-t*(6+h*3))
  return s*np.minimum(1,t/0.002)*g
PROG=[(50,[62,66,69]),(45,[61,64,69]),(50,[62,66,69]),(45,[61,64,67])]  # Ré / Lá
MELO=[74,None,76,78,79,None,78,76, 76,None,73,74,76,None,None,None, 74,None,76,78,81,None,79,78, 76,None,74,73,74,None,None,None]
def carimbo(t0,t1,g=1.0,mel=True,ban=True):
  t=t0;k=0
  while t<t1-0.05:
    bar=(k//4)%4;root,ch=PROG[bar];beat=k%4
    add(t,tom(38,0.45),g) if beat in(0,2) else add(t+B*0.5,tom(43,0.3),g)
    add(t+B*0.75,tom(45,0.22),g)
    for s in range(4):add(t+s*B/4,maraca(0.07 if s%2 else 0.04),g)
    add(t,bassn(root-12+(7 if beat==2 else 0),B*0.8,0.33),g)
    if ban:
      for j,c in enumerate(ch):add(t+B*0.5+j*0.03,banjo(c),g)
    if mel:
      for h in range(2):
        m=MELO[(k*2+h)%32]
        if m is not None:add(t+h*B/2,bell(m,0.45),0.2*g)
    k+=1;t+=B
carimbo(0,T['R2E'],0.9,mel=True)
# sobe/desce: glissando curto em cada ponta
def gl(t0,up,g=0.12):slide(t0,500 if up else 900,900 if up else 500,0.3,g)
P=60/114*4
t=T['R1'];i=0
while t<T['R1E']-0.1:gl(t,True);gl(t+P/2,False);t+=P
P2=P/2;t=T['R2']
while t<T['R2E']-0.1:gl(t,True,0.1);gl(t+P2/2,False,0.1);t+=P2
for x in (17.6,18.6,19.6,20.6):boing(x,0.15)
carimbo(T['R2E'],T['PUSH'],0.55,mel=False)
bark(T['PIP']+0.7,0.3);whoosh(T['PULL'],0.6,0.25);slide(T['PULL'],300,1200,0.6,0.12);bark(26.5,0.3);trill(25.0,1.2,0.06)
thud(T['PUSH']+0.6,0.4);fanfare(T['OSC']+0.1,0.3)
carimbo(T['OSC'],T['END'],1.0)
bark(32.3,0.35);bark(32.7,0.3);giggle(33.7,0.12)
fanfare(T['DANCE'],0.25)
e=T['END']-1.5
for m in (62,66,69,74):add(e,bell(m,1.4),0.22)
save(sys.argv[2])
