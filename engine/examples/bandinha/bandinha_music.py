# Bandinha de Panelas — hip-hop infantil 96 BPM (sintetizada), cada instrumento entra junto com a criança
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/96;B0=T['LEO']
def potHit(g=0.5):
  n=int(0.35*SR);t=np.arange(n)/SR;s=0
  for f,a in ((310,1),(487,0.6),(742,0.4),(1130,0.25)):s=s+a*np.sin(2*np.pi*f*t)*np.exp(-t/(0.12/(1+f/900)))
  r=np.random.RandomState(2).randn(n)*np.exp(-t/0.01)*0.4
  return (s+r)*g
def lid(g=0.3):
  n=int(0.5*SR);t=np.arange(n)/SR;r=np.random.RandomState(4).randn(n);r=np.convolve(r,[1,-0.95],'same')
  return r*np.exp(-t/0.12)*g
def bucket(g=0.5):
  n=int(0.22*SR);t=np.arange(n)/SR;f=140*np.exp(-t/0.03)+70
  return (np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-t/0.08)+np.random.RandomState(8).randn(n)*np.exp(-t/0.006)*0.3)*g
def shake(g=0.05):
  n=int(0.06*SR);r=np.random.RandomState(6).randn(n);t=np.arange(n)/SR
  return np.convolve(r,[1,-0.9],'same')*np.sin(np.pi*t/0.06)*g
def ting(g=0.2):
  n=int(0.4*SR);t=np.arange(n)/SR
  return (np.sin(2*np.pi*1320*t)+0.5*np.sin(2*np.pi*2210*t))*np.exp(-t/0.12)*g
def keys(ch,dur,g=0.05):
  n=int(dur*SR);t=np.arange(n)/SR;s=0
  for m in ch:f=mf(m);s=s+np.sin(2*np.pi*f*t)+0.3*np.sin(4*np.pi*f*t)
  return s*np.exp(-t/0.6)*np.minimum(1,(dur-t)/0.05)*g
def howl(t0,dur,g=0.18):
  n=int(dur*SR);t=np.arange(n)/SR;f=520+180*np.sin(np.pi*t/dur)+15*np.sin(2*np.pi*6*t)
  s=np.sin(2*np.pi*np.cumsum(f)/SR)+0.3*np.sin(4*np.pi*np.cumsum(f)/SR)
  add(t0,s*np.minimum(1,t/0.15)*np.minimum(1,(dur-t)/0.3),g)
CH=[[57,60,64],[53,57,60],[55,59,62],[52,55,59]];RT=[33,29,31,28]   # Lá menor - Fá - Sol - Mi menor
def back(t0,t1,g=1.0,drums=True):
  bar=0;t=t0
  while t<t1-0.05:
    add(t,keys(CH[bar%4],4*B*0.95),g);add(t,bassn(RT[bar%4]+12,B*1.6,0.32),g);add(t+2.5*B,bassn(RT[bar%4]+12,B*0.9,0.25),g)
    if drums:
      add(t,kick(),0.6*g);add(t+0.75*B*2,kick(),0.45*g);add(t+2.5*B,kick(),0.5*g)
      add(t+B,clap(),0.35*g);add(t+3*B,clap(),0.35*g)
      for k in range(8):add(t+k*B/2,hat(),0.9*g)
    bar+=1;t+=4*B
# intro sem bateria, depois o beat
back(0.0,B0,0.7,drums=False)
back(B0,T['STOP'],0.75)
back(T['TCHAN'],T['ROW'],0.5,drums=False)
back(T['ROW'],T['END'],1.0)
def grid(t0,t1,step,off=0.0):
  t=t0+off
  while t<t1-0.01:yield t;t+=step
for t in grid(T['LEO'],T['STOP'],2*B):add(t,potHit(),1.0)
for t in grid(T['BIA'],T['STOP'],2*B,B):add(t,lid(),1.0)
for t in grid(T['TEO'],T['STOP'],B/2):add(t,bucket(),0.9)
for t in grid(T['DUDA'],T['STOP'],B/4):add(t,shake(),1.0)
howl(T['HOWL']+0.1,2.0,0.2);howl(T['HOWL']+2.2*B*2,1.2,0.12)
for t in grid(T['TAIL'],T['STOP'],B):add(t,ting(),1.0)
bark(T['WANT'],0.3)
# parada e TCHAN!
tc=T['TCHAN'];add(tc,potHit(0.9),1.0);add(tc,lid(0.5),1.0);add(tc,bucket(0.9),1.0);add(tc,ting(0.3),1.0);add(tc,kick(),1.0);fanfare(tc+0.25,0.3);add(tc+0.25,clap(),1.0)
for t in grid(T['ROW'],T['END'],2*B):add(t,potHit(0.3),1.0)
for t in grid(T['ROW'],T['END'],B/2):add(t,shake(0.04),1.0)
fanfare(T['DANCE'],0.25)
e=T['END']-1.5
for m in (69,72,76,81):add(e,bell(m,1.4),0.25)
save(sys.argv[2])
