import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['TL']-0.6,bpm=120,semi=0,g=0.5,full=False)
jingle(T['TL']-0.6,T['POP'],bpm=120,semi=3,g=0.6,claps=True)
jingle(T['POP'],T['LEAP'],bpm=132,semi=5,g=0.62)
jingle(T['LEAP'],T['YAY'],bpm=100,semi=0,g=0.4,full=False)
jingle(T['YAY'],T['END'],bpm=120,semi=2,g=1.0,claps=True)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='throw':whoosh(t,0.45,0.33)
  if ty=='whoosh':whoosh(t,0.5,0.4)
  if ty=='run':whoosh(t,0.4,0.2)
  if ty=='boing':boing(t,0.22)
  if ty=='plop':plop(t,60,0.4)
  if ty=='pop':plop(t,79,0.35);slide(t,500,1000,0.3,0.12)
  if ty=='ta':fanfare(t,0.22)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
