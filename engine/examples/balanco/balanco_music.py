# Balanço — canção de ninar 66 BPM (sintetizada): caixinha de música, celesta, pad quente; balanço "rangendo" de leve; vira noite
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/66
def mbox(m,g=0.16):
  n=int(1.6*SR);t=np.arange(n)/SR;f=mf(m)
  s=np.sin(2*np.pi*f*t)*np.exp(-t/0.6)+0.35*np.sin(2*np.pi*f*4.02*t)*np.exp(-t/0.12)+0.2*np.sin(2*np.pi*f*2*t)*np.exp(-t/0.3)
  return s*np.minimum(1,t/0.002)*g
def softpad(t0,dur,ms,g=0.05):
  n=int(dur*SR);t=np.arange(n)/SR;s=0
  for m in ms:
    f=mf(m);s=s+np.sin(2*np.pi*f*t)+0.3*np.sin(2*np.pi*f*2.003*t)
  e=np.minimum(1,t/0.6)*np.minimum(1,(dur-t)/0.6);add(t0,s*e*g)
# melodia em 3/4? (ninar em 6/8 sentido): compasso de 4 batidas, colcheias
MEL=[76,None,79,77,76,None,74,None, 72,None,74,76,74,None,None,None, 76,None,79,81,79,None,77,76, 74,None,72,74,72,None,None,None]
CH=[[48,55,60,64],[43,50,55,59],[45,52,57,60],[41,48,53,57]]
def lull(t0,t1,g=1.0,mel=True,oct=0):
  t=t0;k=0
  while t<t1-0.05:
    i=k%32;bar=(k//8)%4
    if k%8==0:softpad(t,4*B,[c+oct for c in CH[bar]],0.035*g);add(t,bassn(CH[bar][0]-12,B*2,0.18),g)
    if k%2==0:add(t+0.02,mbox(CH[bar][1+(k//2)%3]+12,0.06),g)
    m=MEL[i]
    if mel and m is not None:add(t,mbox(m+oct,0.17),g)
    k+=1;t+=B/2
lull(0,T['END'],1.0)
def creak(t0,g=0.04):slide(t0,700,620,0.35,g)
pd=4*B
t=T['A1']
while t<T['END']-1:creak(t+pd/4);creak(t+3*pd/4);t+=pd
for x in (8.0,19.0):chirp(x,0.15)
giggle(10.0,0.1);giggle(19.2,0.1)
bark(T['OFF2']+0.35,0.25)
for x in (T['SLEEP'],T['SLEEP']+0.7,T['SLEEP']+1.4):beep(x,300,0.35,0.05)
e=T['END']-1.8
for m in (72,76,79,84):add(e,bell(m,1.8),0.2)
save(sys.argv[2])
