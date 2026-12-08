import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,12.9,bpm=108,semi=0,g=0.55)
jingle(12.9,17.4,bpm=108,semi=-3,g=0.5,full=False)
jingle(17.4,24.6,bpm=112,semi=2,g=0.58,claps=True)
jingle(24.6,T['YAY'],bpm=132,semi=5,g=0.58,full=False)
for t,ty in EV:
  if ty=='tic':add(t,bell(91,0.25),0.25)
  if ty=='catch':add(t,pluck(79,0.3),0.4);add(t+0.08,pluck(84,0.3),0.35)
  if ty=='throw':whoosh(t,0.45,0.2)
  if ty=='pass':whoosh(t,0.5,0.15)
  if ty=='bonk':boing(t,0.3);thud(t,0.3)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='gulp':boing(t,0.18)
  if ty=='run':drums(t,t+2.0)
  if ty=='plop':thud(t,0.4)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY'],T['END'],bpm=108,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
