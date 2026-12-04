import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['M1']-0.3,bpm=118,semi=0,g=0.4,full=False)
jingle(T['M1'],T['S1'],bpm=118,semi=0,g=0.85,claps=True)
jingle(T['M2'],T['S2'],bpm=122,semi=3,g=0.85,claps=True)
jingle(T['M3'],T['S3'],bpm=126,semi=5,g=0.85,claps=True)
jingle(T['S3']+0.4,T['YAY'],bpm=104,semi=-2,g=0.35,full=False)
jingle(T['YAY'],T['DANCE'],bpm=118,semi=2,g=0.5,full=False)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='click':tick(t,0.25)
  if ty=='off':scratch(t,0.4)
  if ty=='fold':whoosh(t,0.35,0.2);whoosh(t+0.5,0.35,0.15)
  if ty=='wobble':slide(t,500,800,0.5,0.1);slide(t+0.5,800,450,0.5,0.1)
  if ty=='boing':boing(t,0.25);thud(t+0.1,0.3)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='plop':plop(t,72,0.3)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE'],T['END'],bpm=118,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
