# Vaga-lumes — valsa de caixinha de música 3/4, 90 BPM (sintetizada), sincronizada com a TL
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/90
def strings(ms,dur,g=0.05):
  n=int(dur*SR);t=np.arange(n)/SR;s=0
  for m in ms:
    f=mf(m);s=s+np.sin(2*np.pi*f*t+0.3*np.sin(2*np.pi*5*t))+0.3*np.sin(2*np.pi*2*f*t)
  return s*np.minimum(1,t/0.4)*np.minimum(1,(dur-t)/0.4)*g
# Dó maior: I - vi - IV - V (1 acorde por compasso)
CH=[[60,64,67],[57,60,64],[53,57,60],[55,59,62]];RT=[48,45,41,43]
MEL=[[76,None,79],[81,None,79],[77,None,76],[74,None,None],[76,None,72],[69,None,72],[74,None,71],[72,None,None]]
def waltz(t0,t1,g=1.0,mel=True,semi=0):
  bar=0;t=t0
  while t<t1-0.05:
    c=[x+semi for x in CH[bar%4]];add(t,bassn(RT[bar%4]+semi,B*0.9,0.3),g)
    for k in (1,2):
      for j,x in enumerate(c):add(t+k*B+j*0.01,pluck(x+12,0.3,0.07),g)
    add(t,strings(c,3*B,0.035),g)
    if mel:
      m=MEL[bar%8]
      for k in range(3):
        if m[k]:add(t+k*B,bell(m[k]+semi,0.9),0.22*g)
    bar+=1;t+=3*B
waltz(0,4.0,0.7,mel=False)
waltz(4.0,20.0,0.9)
waltz(20.0,24.0,0.6,mel=False)
waltz(24.0,30.0,0.9)
waltz(30.0,36.0,0.9,semi=2)
waltz(T['DANCE'],T['END'],1.0,semi=2)
for e in EV:
  t,ty=e[0],e[1]
  if ty=='bark':bark(t,0.2)
  if ty=='ding':
    for j,m in enumerate([84,88,91,96]):add(t+j*0.06,bell(m,0.6),0.14)
  if ty=='ding2':add(t,bell(91,1.0),0.25);add(t+0.15,bell(96,1.0),0.2)
  if ty=='boing':boing(t,0.22)
  if ty=='laugh':giggle(t,0.12,10)
  if ty=='harp':
    for j in range(16):add(t+j*0.07,bell(60+[0,4,7,11][j%4]+12*(j//4),0.8),0.12)
  if ty=='yawn':slide(t,500,220,1.0,0.12)
  if ty=='confetti':
    for j,m in enumerate([72,76,79,84]):add(t+j*0.12,bell(m,1.0),0.2)
e=T['END']-1.6
for m in (72,76,79,84):add(e,bell(m,1.5),0.22)
save(sys.argv[2])
