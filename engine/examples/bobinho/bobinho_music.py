import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['P1'],bpm=124,semi=0,g=0.5,full=False)
jingle(T['P1'],T['FUMB'],bpm=124,semi=2,g=0.62,claps=True)
jingle(T['FUMB'],T['NOSE'],bpm=124,semi=5,g=0.6)
jingle(T['NOSE'],T['HEAD'],bpm=100,semi=0,g=0.4,full=False)
jingle(T['YAY'],T['END'],bpm=124,semi=2,g=1.0,claps=True)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='whistle':whistle(t,0.5,0.22)
  if ty=='throw':whoosh(t,0.45,0.33)
  if ty=='boing':boing(t,0.22)
  if ty=='pop':plop(t,72,0.3)
  if ty=='spin':trill(t,1.6,0.13);slide(t,400,1100,1.6,0.1)
  if ty=='trick':
    for k in range(6):plop(t+0.2+k*0.62,76+(k%2)*3,0.25)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
