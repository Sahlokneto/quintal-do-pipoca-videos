# Desenho com Giz — ciranda, 95 BPM (sintetizada), sincronizada com a TL
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/95
def ganza(g=0.05):
  n=int(0.09*SR);r=np.random.RandomState(5).randn(n);t=np.arange(n)/SR
  return np.convolve(r,[1,-0.9],'same')*np.sin(np.pi*t/0.09)*g
def chalk(g=0.05):
  n=int(0.18*SR);r=np.random.RandomState(11).randn(n);t=np.arange(n)/SR
  return np.convolve(r,np.ones(3)/3,'same')*np.sin(np.pi*t/0.18)*(0.6+0.4*np.sin(2*np.pi*60*t))*g
def flute(m,dur,g=0.11):
  n=int(dur*SR);t=np.arange(n)/SR;f=mf(m)*(1+0.005*np.sin(2*np.pi*5*t))
  s=np.sin(2*np.pi*np.cumsum(f)/SR)+0.12*np.sin(4*np.pi*np.cumsum(f)/SR)
  return s*np.minimum(1,t/0.06)*np.minimum(1,(dur-t)/0.1)*g
# Sol maior: I - IV - V - I  (ciranda: zabumba forte no 1, ganzá contínuo, violão ponteado)
CH=[[67,71,74],[60,64,67],[62,66,69],[67,71,74]];RT=[43,36,38,43]
MEL=[(0,74,1),(1,76,0.5),(1.5,74,0.5),(2,71,2),(4,72,1),(5,74,0.5),(5.5,72,0.5),(6,69,2),(8,74,1),(9,76,1),(10,78,1),(11,79,1),(12,78,1),(13,76,1),(14,74,2)]
def song(t0,t1,g=1.0,semi=0,mel=True):
  bar=0;t=t0
  while t<t1-0.05:
    c=[x+semi for x in CH[bar%4]];r=RT[bar%4]+semi
    add(t,tom(40),0.5*g);add(t+2*B,tom(43),0.3*g);add(t+3.5*B,tom(43),0.2*g)
    for k in range(8):add(t+k*B/2,ganza(),g*(1.3 if k%2 else 0.8))
    add(t,bassn(r,B*1.5,0.3),g);add(t+2*B,bassn(r+7,B*1.2,0.24),g)
    for k,ix in enumerate([0,1,2,1,0,2,1,2]):
      if t+k*B/2<t1:add(t+k*B/2,pluck(c[ix],0.4,0.09),g)
    if mel and bar%4==0:
      for (o,m,d) in MEL:
        if t+o*B<t1:add(t+o*B,flute(m+semi,d*B*0.95),g)
    bar+=1;t+=4*B
song(0,T['SNIFF'],0.9)
song(T['SNIFF'],T['IDEA'],0.6,mel=False)
song(T['IDEA'],T['YAY'],0.85,semi=2)
song(T['YAY'],T['END'],1.0,semi=2)
# giz riscando
t=T['DRAW']
while t<T['DREND']:add(t,chalk(),1.0);t+=B*0.75
t=T['TRACE']+0.4
while t<T['TREND']:add(t,chalk(),1.0);t+=B*0.75
for e in EV:
  t,ty=e[0],e[1]
  if ty=='bark':bark(t,0.3)
  if ty=='sniff':
    for k in range(4):whoosh(t+k*0.15,0.1,0.08)
  if ty=='sneeze':slide(t,500,900,0.25,0.12);whoosh(t+0.28,0.35,0.45);trill(t+0.3,0.6,0.12)
  if ty=='steps':
    for k in range(14):plop(t+0.25+k*0.2,72+(k%5)*2,0.12)
  if ty=='flop':thud(t,0.4)
  if ty=='ding':bell(88,0.6);add(t,bell(88,0.8),0.3);add(t+0.15,bell(93,0.8),0.25)
  if ty=='boing':boing(t,0.3)
  if ty=='confetti':fanfare(t,0.3);add(t,clap(),1.0);giggle(t+0.6,0.12,8)
e=T['END']-1.5
for m in (67,71,74,79):add(e,bell(m+2,1.4),0.25)
save(sys.argv[2])
