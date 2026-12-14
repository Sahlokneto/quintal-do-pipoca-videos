# Escorrega na Lona — MPB acústica de verão, 99 BPM (sintetizada), sincronizada com a TL
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/99
def shaker(g=0.05):
  n=int(0.07*SR);r=np.random.RandomState(9).randn(n);t=np.arange(n)/SR
  return np.diff(np.concatenate([[0],r]))*np.sin(np.pi*t/0.07)*g
def uke(ch,g=0.08):
  n=int(0.5*SR);t=np.arange(n)/SR;s=0
  for j,c in enumerate(ch):
    f=mf(c);ph=(f*t)%1;s=s+(2*np.abs(2*ph-1)-1)*np.exp(-t/(0.18+0.02*j))
  return s*g
def flute(m,dur,g=0.12):
  n=int(dur*SR);t=np.arange(n)/SR;f=mf(m)*(1+0.006*np.sin(2*np.pi*5*t))
  s=np.sin(2*np.pi*np.cumsum(f)/SR)+0.15*np.sin(4*np.pi*np.cumsum(f)/SR)
  return s*np.minimum(1,t/0.05)*np.minimum(1,(dur-t)/0.08)*g
# Ré maior: I - IV - ii - V
CH=[[62,66,69],[67,71,74],[64,67,71],[69,73,76]];RT=[38,43,40,45]
RHY=[0,1.5,2.5,3]  # batida sincopada do violão (em tempos)
MEL=[(0,74,1),(1,76,0.5),(1.5,78,1.5),(4,81,1),(5,78,1),(6,76,2),(8,74,1),(9,73,0.5),(9.5,71,1.5),(12,69,1),(13,71,1),(14,74,2)]
def song(t0,t1,g=1.0,semi=0,mel=True):
  bar=0;t=t0
  while t<t1-0.05:
    c=[x+semi for x in CH[bar%4]];r=RT[bar%4]+semi
    for o in RHY:
      if t+o*B<t1:add(t+o*B,uke(c),g)
    add(t,bassn(r,B*1.4,0.3),g);add(t+2*B,bassn(r+7,B*0.9,0.25),g);add(t+3.5*B,bassn(r+12,B*0.4,0.18),g)
    add(t,kick(),0.3*g);add(t+2*B,kick(),0.25*g)
    for k in range(8):add(t+k*B/2,shaker(),g*(1.2 if k%2 else 0.7))
    if bar%2==1:add(t+B,clap(),0.4*g);add(t+3*B,clap(),0.4*g)
    if mel and bar%4==0:
      for (o,m,d) in MEL:
        if t+o*B<t1:add(t+o*B,flute(m+semi,d*B*0.95),g)
    bar+=1;t+=4*B
song(0,2.0,0.6,mel=False)
song(2.0,22.4,0.9)
song(22.4,27.0,0.7,mel=False)
song(27.0,35.6,1.0,semi=2)
song(T['DANCE'],T['END'],1.0,semi=2)
for e in EV:
  t,ty=e[0],e[1]
  if ty=='bark':bark(t,0.3)
  if ty=='spray':whoosh(t,1.2,0.25)
  if ty=='whoosh':slide(t,900,300,1.2,0.12);whoosh(t,1.0,0.3)
  if ty=='toot':beep(t,620,0.2,0.18);beep(t+0.25,780,0.35,0.18)
  if ty=='boing':boing(t,0.3)
  if ty=='splash':splash(t,0.7,0.9);splash(t+0.1,0.4,0.6)
  if ty=='shake':
    for k in range(4):splash(t+0.25*k,0.18,0.25)
  if ty=='laugh':giggle(t,0.14,10)
  if ty=='confetti':fanfare(t,0.3);add(t,clap(),1.0)
e=T['END']-1.5
for m in (62,66,69,74):add(e,bell(m+2,1.4),0.25)
save(sys.argv[2])
