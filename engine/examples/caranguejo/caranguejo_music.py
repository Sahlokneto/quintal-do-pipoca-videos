# Corrida de Caranguejo — eletrônica infantil, 120 BPM (sintetizada), sincronizada com a TL
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=0.5
def sq(m,dur,g=0.07,duty=0.5):
  n=int(dur*SR);t=np.arange(n)/SR;ph=(mf(m)*t)%1
  return np.where(ph<duty,1.0,-1.0)*np.minimum(1,t/0.004)*np.exp(-t/max(0.08,dur*0.7))*g
def saw(m,dur,g=0.12):
  n=int(dur*SR);t=np.arange(n)/SR;ph=(mf(m)*t)%1;s=2*ph-1
  s=np.convolve(s,np.ones(12)/12,'same')
  return s*np.minimum(1,t/0.005)*np.minimum(1,(dur-t)/0.02)*g
# Lá menor -> Fá -> Dó -> Sol (pop eletrônico)
RT=[45,41,48,43];CH=[[69,72,76],[65,69,72],[60,64,67],[67,71,74]]
LEAD=[(0,76,0.5),(0.5,76,0.5),(1,79,0.5),(1.5,76,0.5),(2.5,74,0.5),(3,72,1),(4,72,0.5),(4.5,74,0.5),(5,76,0.5),(5.5,72,0.5),(6.5,69,1.5),
      (8,76,0.5),(8.5,79,0.5),(9,81,0.5),(9.5,79,0.5),(10.5,76,0.5),(11,74,1),(12,74,0.5),(12.5,72,0.5),(13,71,0.5),(13.5,72,0.5),(14,74,2)]
def song(t0,t1,g=1.0,semi=0,lead=True,kickon=True):
  bar=0;t=t0
  while t<t1-0.05:
    r=RT[bar%4]+semi;c=[x+semi for x in CH[bar%4]]
    for k in range(4):
      tb=t+k*B
      if tb>=t1:break
      if kickon:add(tb,kick(),0.55*g)
      add(tb+B/2,hat(),1.3*g)
      add(tb+B/2,saw(r+12,B*0.45),0.9*g);add(tb,saw(r,B*0.4),0.7*g)
      if k%2==1:add(tb,clap(),0.55*g)
      for j in range(4):add(tb+j*B/4,sq(c[(k*4+j)%3]+12,B/4,0.03,0.25),g)
    if lead and bar%4==0:
      for (o,m,d) in LEAD:
        if t+o*B<t1:add(t+o*B,sq(m+semi,d*B*0.9,0.075),g)
    bar+=1;t+=4*B
song(0,3.4,0.6,lead=False,kickon=False)
song(3.4,5.2,0.7,lead=False)
song(5.2,13.2,0.95)
song(13.2,17.2,1.0,semi=2)
song(17.2,20.6,0.9,semi=2,lead=False)
song(20.6,23.0,0.5,lead=False,kickon=False)
song(23.0,T['DANCE'],0.9,semi=2,lead=False)
song(T['DANCE'],T['END'],1.0,semi=2)
for e in EV:
  t,ty=e[0],e[1]
  if ty=='bark':bark(t,0.32)
  if ty=='go':whistle(t,0.5,0.2)
  if ty=='thud':thud(t,0.5);boing(t+0.1,0.15)
  if ty=='boing':boing(t,0.3)
  if ty=='zoom':slide(t,300,1400,0.6,0.12);whoosh(t,0.8,0.3)
  if ty=='snap':crack(t,0.4)
  if ty=='win':fanfare(t,0.32)
  if ty=='wobble':
    for k in range(3):slide(t+k*0.45,500,350,0.35,0.1)
  if ty=='laugh':giggle(t,0.14,10)
  if ty=='confetti':fanfare(t,0.3);add(t,clap(),1.0)
e=T['END']-1.5
for m in (69,72,76,81):add(e,bell(m+2,1.4),0.25)
save(sys.argv[2])
