import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['R1'],bpm=112,semi=0,g=0.55,full=False)
jingle(T['R1'],T['R2']-1.0,bpm=126,semi=2,g=0.65)
jingle(T['R2']-1.0,T['R2'],bpm=112,semi=0,g=0.5,full=False)
jingle(T['R2'],T['R3']-1.5,bpm=126,semi=4,g=0.65)
jingle(T['R3']-1.5,T['R3'],bpm=112,semi=0,g=0.5,full=False)
jingle(T['R3'],T['R4']-2.0,bpm=132,semi=5,g=0.65,claps=True)
jingle(T['R4']-2.0,T['R4'],bpm=112,semi=2,g=0.5,full=False)
jingle(T['R4'],T['YAY'],bpm=140,semi=7,g=0.7,claps=True)
for t,ty in EV:
  if ty=='hop':boing(t,0.07)
  if ty=='tag':add(t,bell(84,0.4),0.35);add(t+0.08,bell(91,0.4),0.3)
  if ty=='go':whistle(t,0.5,0.18)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='bonk':boing(t,0.3);add(t,clap(0.35),1.0);tom(50,0.4) if False else None
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY']+0.4,T['END'],bpm=120,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
