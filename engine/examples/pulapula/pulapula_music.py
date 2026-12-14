# Pula-Pula — ska infantil 150 BPM (sintetizado), sincronizado com a TL da página
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N)
SR=Q.SR
def brass(m,dur,g=0.18):
  n=int(dur*SR);t=np.arange(n)/SR;f=mf(m);ph=np.cumsum(np.full(n,f)*(1+0.004*np.sin(2*np.pi*5.5*t)))/SR
  s=sum(np.sin(2*np.pi*k*ph)/k*(0.9**k) for k in range(1,8))
  e=np.minimum(1,t/0.03)*np.minimum(1,(dur-t)/0.04)*(0.85+0.15*np.exp(-t/0.1))
  return s*e*g
def skank(ch,g=0.09):
  n=int(0.11*SR);t=np.arange(n)/SR;s=0
  for c in ch:
    f=mf(c);ph=(f*t)%1;s=s+(2*ph-1)
  return s*np.exp(-t/0.035)*g
def snare(g=0.25):
  n=int(0.2*SR);r=np.random.RandomState(4).randn(n);t=np.arange(n)/SR
  return (np.convolve(r,[1,-0.8],'same')*np.exp(-t/0.06)+0.5*np.sin(2*np.pi*190*t)*np.exp(-t/0.04))*g
B=60/150
# progressão I-vi-IV-V em Sol (a partir de 24 s sobe 2 semitons)
PROG=[[55,59,62],[52,55,59],[48,52,55],[50,54,57]];ROOTS=[43,40,36,38]
HOOK=[(0,67,1),(1,71,1),(2,74,2),(4,72,1),(5,71,1),(6,69,2),(8,67,1),(9,71,1),(10,74,1),(11,76,1),(12,74,3),(15,None,1)]
def band(t0,t1,semi=0,g=1.0,horns=True,light=False):
  k=0;t=t0
  while t<t1-0.01:
    bar=int(k//4)%4;beat=k%4;ch=[c+semi for c in PROG[bar]];r=ROOTS[bar]+semi
    if not light:add(t,kick(),0.5*g if beat in (0,2) else 0)
    if beat in (1,3):add(t,snare(),0.6*g)
    add(t+B/2,skank([c+12 for c in ch]),g);add(t+B/2,hat(),0.8*g);add(t,hat(),0.5*g)
    walk=[0,7,12,7][beat] if not light else 0
    add(t,bassn(r+walk,B*0.85),0.9*g)
    if horns and k%16==0:
      for (o,m,d) in HOOK:
        if m and t+o*B/2<t1:add(t+o*B/2,brass(m+semi,d*B/2*0.95),0.7*g)
    k+=1;t+=B
band(0.0,4.0,0,0.8,horns=True)
band(4.0,23.2,0,0.85,horns=False)
# estribilhos de metal a cada criança que sobe
for c in (4.2,8.6,12.6,16.6):
  for j,m in enumerate([67,71,74,79]):add(c+j*0.1,brass(m,0.18),0.8)
band(19.2,23.2,0,0.4,horns=True,light=True)
slide(23.3,300,900,0.7,0.25)
band(24.0,36.0,2,1.0,horns=True)
band(37.0,T['END'],4,1.0,horns=True)
SC=[60,64,67,72]
for e in EV:
  t,ty=e[0],e[1]
  if ty=='bark':bark(t,0.32)
  if ty=='ta':fanfare(t,0.2)
  if ty=='boing':boing(t,0.35)
  if ty=='big':boing(t,0.5);boing(t+0.15,0.35);add(t,tom(36),0.6)
  if ty=='whoosh':whoosh(t,0.6,0.4)
  if ty=='thud':thud(t,0.6);thud(t+0.08,0.4)
  if ty=='laugh':giggle(t,0.14,10)
  if ty=='confetti':fanfare(t,0.3);add(t,clap(),1.0)
# pulos do Pipoca
for k in range(10):boing(24.0+0.8*k,0.18)
e=T['END']-1.4
for m in (67,71,74,79):add(e,bell(m,1.3),0.25)
save(sys.argv[2])
