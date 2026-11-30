import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['M3'],bpm=116,semi=0,g=0.6)
jingle(T['M3'],T['M4']-0.6,bpm=116,semi=-3,g=0.5,full=False)
jingle(T['M4']-0.6,T['RUN'],bpm=124,semi=2,g=0.62,claps=True)
jingle(T['RUN'],T['YAY'],bpm=138,semi=5,g=0.6,full=False)
for t,ty in EV:
  if ty=='throw':whoosh(t,0.5,0.25)
  if ty=='plop':thud(t,0.45);add(t,pluck(79,0.3),0.6)
  if ty=='block':add(t,bell(84,0.4),0.33);add(t+0.09,bell(88,0.4),0.3);add(t+0.18,bell(91,0.5),0.3)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='oops':slide(t,700,260,0.6,0.2)
  if ty=='gulp':boing(t,0.16)
  if ty=='thud':thud(t,0.5)
  if ty=='run':drums(t,t+1.5)
  if ty=='bonk':boing(t,0.3);add(t,clap(),0.8)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY']+0.3,T['END'],bpm=116,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
