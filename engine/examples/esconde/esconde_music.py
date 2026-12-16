# Esconde-Esconde — pizzicato "na ponta dos pés" 104 BPM (sintetizada), Ré menor, suspense brincalhão
import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
import numpy as np
import qp_music as Q
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T']
Q.END=T['END'];Q.N=int(Q.SR*Q.END);Q.mix=np.zeros(Q.N);SR=Q.SR
B=60/104
def pizz(m,g=0.14):
  n=int(0.4*SR);t=np.arange(n)/SR;f=mf(m)
  return (np.sin(2*np.pi*f*t)+0.5*np.sin(4*np.pi*f*t)*np.exp(-t/0.03)+0.2*np.sin(6*np.pi*f*t)*np.exp(-t/0.02))*np.exp(-t/0.12)*np.minimum(1,t/0.002)*g
def tiptoe(t0,t1,g=1.0,root=50):
  # baixo pizzicato andando + melodia de "ponta de pé"
  BAS=[0,7,3,7,-2,5,-4,5];MEL=[[74,0,77,0],[76,74,0,72],[74,0,77,81],[79,0,76,0],[74,0,77,0],[76,74,72,70],[69,0,73,0],[74,0,0,0]]
  bar=0;t=t0
  while t<t1-0.05:
    for k in range(4):
      add(t+k*B,pizz(root+BAS[(bar*2+k//2)%8]+(12 if k%2 else 0),0.16),g)
      m=MEL[bar%8][k]
      if m:add(t+k*B+0.5*B*(k%2),pizz(m,0.11),g)
    add(t,tick(0,0)*0 if False else np.zeros(1),0)
    for k in range(8):add(t+k*B/2,hat(0.03),g)
    bar+=1;t+=4*B
tiptoe(0,T['CNT'],0.9)
# contagem: um toque de sino por número (10 números de 3.0 a 8.6)
for i in range(10):
  tc=T['CNT']+0.4+i*0.56;add(tc,bell(62+[0,2,4,5,7,9,11,12,14,16][i],0.4),0.18)
tiptoe(T['CNT'],8.6,0.55)
add(8.6,bell(86,0.8),0.3);bark(8.65,0.35);bark(8.95,0.3)
tiptoe(T['GO'],T['FOUND'],0.85,root=50)
bark(T['BUSH'],0.3);bark(T['BUSH']+0.35,0.25);giggle(T['BUSH']+0.6,0.12)
slide(T['SNZ']-0.4,500,700,0.35,0.1);whoosh(T['SNZ'],0.3,0.4);boing(T['SNZ']+0.1,0.25);giggle(T['SNZ']+0.5,0.1)
trill(T['LAP'],0.6,0.12);trill(T['REV'],0.5,0.12)
add(T['BU'],kick(0.8));fanfare(T['BU']+0.1,0.2);giggle(T['BU']+0.5,0.12)
slide(T['WHERE']+0.2,700,400,0.6,0.08)
add(T['DUDA'],kick(0.7));fanfare(T['DUDA']+0.05,0.22);bark(T['DUDA']+0.3,0.3)
whoosh(T['HIDE']+0.6,0.8,0.3)
fanfare(T['FOUND'],0.35);add(T['FOUND'],kick(0.8));giggle(T['FOUND']+0.3,0.14)
# final animado: mesma melodia com bateria
def finale(t0,t1):
  bar=0;t=t0
  while t<t1-0.05:
    add(t,kick(0.5));add(t+2*B,kick(0.45));add(t+B,clap(0.25));add(t+3*B,clap(0.25))
    bar+=1;t+=4*B
tiptoe(T['FOUND'],T['END'],1.0,root=50);finale(T['ROW'],T['END'])
fanfare(T['DANCE'],0.25)
e=T['END']-1.5
for m in (62,65,69,74):add(e,bell(m,1.4),0.22)
save(sys.argv[2])
