import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
# cada rodada sobe o tom e acelera um pouco
jingle(0,T['R2'],bpm=118,semi=0,g=0.5)
jingle(T['R2'],T['R3'],bpm=124,semi=2,g=0.55)
jingle(T['R3'],T['DOGGO'],bpm=130,semi=4,g=0.6,claps=True)
jingle(T['DOGGO'],T['DOGWAVE'],bpm=150,semi=5,g=0.5,full=False)
jingle(T['DOGWAVE'],T['YAY'],bpm=124,semi=2,g=0.55)
jingle(T['YAY'],T['DANCE'],bpm=118,semi=2,g=0.6)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='up':slide(t,300,700,0.35,0.15)
  if ty=='boing':boing(t,0.22)
  if ty=='raise':
    for k in range(3):add(t+k*0.18,bell(70+k*3,0.3),0.22)
  if ty=='raise2':
    for k in range(4):add(t+k*0.18,bell(72+k*3,0.3),0.24)
  if ty=='snap':crack(t,0.35)
  if ty=='thud':thud(t,0.5)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='whoosh':whoosh(t,0.5,0.33)
  if ty=='wiggle':trill(t,1.6,0.1)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE'],T['END'],bpm=118,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
