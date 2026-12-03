import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['DOWN'],bpm=116,semi=0,g=0.45,full=False)
jingle(T['DOWN'],T['CD'],bpm=116,semi=0,g=0.5)
jingle(T['CD'],T['HELP'],bpm=116,semi=-2,g=0.45)
jingle(T['HELP'],T['JUMP'],bpm=104,semi=-4,g=0.35,full=False)
jingle(T['SPL']+0.3,T['YAY'],bpm=124,semi=3,g=0.5)
jingle(T['YAY'],T['DANCE'],bpm=116,semi=5,g=0.5)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='plops':
    for k in range(4):plop(t+k*0.09,70+k*2,0.25)
  if ty=='plop':plop(t,72,0.3)
  if ty=='nib':
    for k in range(3):tick(t+k*0.15,0.15)
  if ty=='reel':trill(t,0.5,0.12);slide(t,400,900,0.35,0.12)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='splash':splash(t,0.3,0.4)
  if ty=='sad':slide(t,600,300,0.8,0.12)
  if ty=='whoosh':whoosh(t,0.5,0.35)
  if ty=='bigsplash':splash(t,0.5,0.7);boing(t+0.2,0.15)
  if ty=='thud':thud(t,0.4)
  if ty=='shake':
    for k in range(6):splash(t+k*0.25,0.15,0.2)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE'],T['END'],bpm=116,semi=5,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(65,1.5),0.3);add(e,bell(69,1.5),0.25);add(e,bell(72,1.5),0.25);add(e,bell(77,1.5),0.3)
save(sys.argv[2])
