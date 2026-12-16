# Derruba-Latas — rock infantil 140 BPM (sintetizada): guitarra com power chords, baixo, bateria; latinhas "clang"
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/140
def gtr(m,dur,g=0.06):
  n=int(dur*SR);t=np.arange(n)/SR;s=0
  for mm in (m,m+7,m+12):
    f=mf(mm);ph=(f*t)%1;s=s+(2*ph-1)+0.5*np.sign(np.sin(2*np.pi*f*1.003*t))
  s=np.tanh(2.5*s/3)
  return s*np.minimum(1,t/0.005)*np.minimum(1,(dur-t)/0.03)*(0.7+0.3*np.exp(-t/0.15))*g
def snare(g=0.25):
  n=int(0.16*SR);t=np.arange(n)/SR;r=np.random.RandomState(5).randn(n)
  return (r*np.exp(-t/0.06)+0.6*np.sin(2*np.pi*200*t)*np.exp(-t/0.03))*g
def clang(g=0.3,f0=900):
  n=int(0.5*SR);t=np.arange(n)/SR;s=0
  for f,a in ((f0,1),(f0*1.53,0.7),(f0*2.31,0.5),(f0*3.1,0.3)):s=s+a*np.sin(2*np.pi*f*t)*np.exp(-t/0.12)
  return (s+np.random.RandomState(9).randn(n)*np.exp(-t/0.01)*0.6)*g
RIFF=[40,40,43,45,40,40,47,45]  # Mi
def rock(t0,t1,g=1.0,gt=True):
  bar=0;t=t0
  while t<t1-0.05:
    for k in range(8):
      tt=t+k*B/2;m=RIFF[k] if bar%2==0 else [40,40,43,45,47,45,43,40][k]
      if gt:add(tt,gtr(m,B*0.45),g)
      add(tt,bassn(m-12+12,B*0.45,0.25),g);add(tt,hat(0.05),g)
    add(t,kick(0.6),g);add(t+1.5*B,kick(0.45),g);add(t+2*B,kick(0.6),g)
    add(t+B,snare(),g);add(t+3*B,snare(),g)
    bar+=1;t+=4*B
rock(0,T['L'],0.8)
rock(T['L'],T['BARK'],0.45,gt=False)
hits=[[6.15,1,900],[11.55,2,800],[27.15,2,1000]]
for h,c,f in hits:
  for k in range(c):add(h+k*0.07,clang(0.35,f+k*150))
  add(h,np.zeros(1));
for r in (5.6,11.0,26.6):whoosh(r,0.35,0.25)
whoosh(16.4,0.9,0.35);slide(16.4,400,1100,0.6,0.1);slide(17.0,1100,300,0.6,0.08);thud(17.6,0.4)
bark(19.7,0.25);whoosh(T['FETCH'],0.6,0.25);bark(22.0,0.3);giggle(22.3,0.1)
trill(T['WOB'],2.0,0.08)
bark(T['BARK']+0.05,0.45);bark(T['BARK']+0.35,0.35);add(T['FALL']+0.35,clang(0.4,1100))
add(T['FALL']+0.6,kick(0.9));fanfare(T['FALL']+0.5,0.35)
rock(T['YAY'],T['END'],1.0)
fanfare(T['DANCE'],0.25)
e=T['END']-1.5
for m in (64,68,71,76):add(e,bell(m,1.4),0.22)
save(sys.argv[2])
