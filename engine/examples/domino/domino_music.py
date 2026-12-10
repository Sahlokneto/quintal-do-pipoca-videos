import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
import qp_music as Q
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
Q.MEL[:]=[72,None,76,79,None,76,81,None,79,None,77,None,76,74,None,None,74,None,77,81,None,77,83,None,81,79,None,77,76,None,72,None]
jingle(0,13.6,bpm=116,semi=0,g=0.6)
pad(13.7,17.2,0.1)
jingle(17.4,20,bpm=116,semi=0,g=0.45,full=False)
jingle(20,25.6,bpm=132,semi=2,g=0.55)
drums(25.6,27.4)
jingle(27.5,29.7,bpm=150,semi=4,g=0.5,claps=True)
pad(29.9,34.0,0.1)
for k in range(8):bongo(33.0+k*0.3,55+k%3,0.2)
jingle(T['TAIL2']+0.1,T['YAY'],bpm=150,semi=5,g=0.5,claps=True)
jingle(T['YAY']+0.6,T['DANCE']-0.2,bpm=116,semi=4,g=0.5)
SC=[60,62,64,67,69,72,74,76,79,81,84,86,88,91,93,96,98,100]
for e in EV:
  t,ty=e[0],e[1];i=e[2] if len(e)>2 else 0
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='swish':whoosh(t-0.2,0.4,0.4)
  if ty=='oops':slide(t,700,260,0.6,0.2)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='boing':boing(t,0.25)
  if ty=='tk':bongo(t,66,0.35)
  if ty=='ding':add(t,bell(88,0.5),0.35)
  if ty=='drum':drums(t,t+1.3)
  if ty=='press':thud(t,0.5);arp(t,76,0.2)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
  if ty=='gulp':plop(t,70,0.4)
  if ty=='place':tick(t,0.2,False);bongo(t,60,0.15)
  if ty=='clack':tick(t,0.35,True);add(t,bell(SC[i],0.35),0.3)
jingle(T['DANCE']+0.3,T['END'],bpm=116,semi=2,g=1.0,claps=True)
e=T['END']-1.6
for m in (62,66,69,74):add(e,bell(m,1.5),0.28)
save(sys.argv[2])
