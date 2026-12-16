# Mamãe, Posso Ir? — marchinha 130 BPM (sintetizada): metais, caixa, tuba oom-pá; efeitos nos passos
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/130
def brass(m,dur,g=0.09):
  n=int(dur*SR);t=np.arange(n)/SR;f=mf(m);s=0
  for k in range(1,7):s=s+np.sin(2*np.pi*k*f*t*(1+0.002*np.sin(2*np.pi*5*t)))/k
  e=np.minimum(1,t/0.03)*np.minimum(1,(dur-t)/0.04)*(0.8+0.2*np.exp(-t/0.1))
  return s*e*g
def snare(g=0.22):
  n=int(0.15*SR);t=np.arange(n)/SR;r=np.random.RandomState(11).randn(n)
  return (r*np.exp(-t/0.05)+0.5*np.sin(2*np.pi*190*t)*np.exp(-t/0.03))*g
def tuba(m,dur,g=0.32):return bassn(m,dur,g)
# progressão em Dó: C G7 C F | C G7 C (2 compassos cada acorde... 1 compasso = 2 tempos de marchinha 2/4)
CH=[(48,[64,67,72]),(43,[62,65,71]),(48,[64,67,72]),(53,[65,69,72]),(48,[64,67,72]),(43,[62,65,71]),(48,[64,67,72]),(48,[64,67,72])]
MEL=[[72,74,76,72],[71,72,74,67],[76,77,79,76],[77,76,74,72],[72,74,76,79],[77,76,74,71],[72,76,74,71],[72,72,72,0]]
def band(t0,t1,g=1.0,mel=True,drum=True):
  bar=0;t=t0
  while t<t1-0.05:
    r,ch=CH[bar%8]
    add(t,tuba(r,B*0.8),g);add(t+B,tuba(r+7,B*0.8),g)
    for c in ch:add(t+B*0.5,brass(c,B*0.35,0.035),g);add(t+B*1.5,brass(c,B*0.35,0.035),g)
    if mel:
      for i,m in enumerate(MEL[bar%8]):
        if m:add(t+i*B/2,brass(m+12-12,B*0.45,0.07),g)
    if drum:
      add(t,kick(0.45),g);add(t+B,snare(),g);add(t+1.5*B,snare(0.12),g)
      for k in range(4):add(t+k*B/2,hat(0.05),g)
    bar+=1;t+=2*B
band(0,T['R1'],0.9)
band(T['R1'],T['LICK'],0.55,mel=False)
band(T['LICK'],T['PODE'],0.5,mel=True,drum=False)
band(T['PODE']+0.3,T['END'],1.0)
# efeitos
for i in range(3):tick(T['R1S']+0.85*i+0.42,0.25);pluck(84,0.2,0.0)
for i in range(3):add(T['R1S']+0.85*i+0.42,pluck(84+i*2,0.25,0.18))
for i in range(2):thud(T['R2S']+1.7*i+1.55,0.8);add(T['R2S']+1.7*i+1.55,tom(38,0.6))
add(T['R2S']+0.3,brass(43,1.2,0.12));add(T['R2S']+2.0,brass(41,1.2,0.12))
boing(T['R3S']+0.1,0.3);slide(T['R3S'],300,900,0.7,0.12);slide(T['R3S']+0.7,900,300,0.6,0.1)
bark(T['R4']+1.05,0.3);bark(T['R4']+1.4,0.3)
add(T['R4S']+0.1,pluck(88,0.2,0.18))
whoosh(T['RUN'],0.9,0.35);bark(T['LICK'],0.35);giggle(T['LICK']+0.5,0.12)
thud(T['LICK']+0.4,0.4);giggle(T['NO']+0.4,0.1)
fanfare(T['PODE'],0.35);add(T['PODE'],kick(0.8));add(T['PODE'],snare(0.4))
fanfare(T['DANCE'],0.25)
e=T['END']-1.5
for m in (72,76,79,84):add(e,bell(m,1.4),0.22)
save(sys.argv[2])
