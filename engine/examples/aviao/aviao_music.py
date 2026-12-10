import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
import qp_music as Q
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
Q.MEL[:]=[67,None,72,None,76,None,79,None,77,76,None,74,None,None,71,None,67,None,72,76,None,79,84,None,83,None,79,None,81,79,76,None]
jingle(0,6,bpm=124,semi=0,g=0.6)
jingle(6,23.2,bpm=124,semi=0,g=0.4)
pad(23.2,26,0.1);jingle(26,28.4,bpm=124,semi=2,g=0.4,full=False)
jingle(T['OFF'],T['LAND'],bpm=144,semi=5,g=0.65,claps=True)
jingle(T['LAND']+0.8,T['DANCE']-0.1,bpm=124,semi=2,g=0.5)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='woosh':whoosh(t-0.1,0.7,0.45)
  if ty=='loop':slide(t,500,1400,0.5,0.15);slide(t+0.5,1400,500,0.6,0.15)
  if ty=='thud':thud(t,0.5);boing(t,0.15)
  if ty=='plop':plop(t,74,0.4)
  if ty=='oops':slide(t,700,260,0.6,0.2)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='run':drums(t,t+2.4)
  if ty=='magic':arp(t,76,0.3);arp(t+0.35,81,0.25)
  if ty=='boing':boing(t,0.25)
  if ty=='tk':bongo(t,66,0.35)
  if ty=='fly':slide(t,200,900,1.4,0.15);whoosh(t,1.4,0.5)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE']+0.3,T['END'],bpm=124,semi=2,g=1.0,claps=True)
e=T['END']-1.6
for m in (62,66,69,74):add(e,bell(m,1.5),0.28)
save(sys.argv[2])
