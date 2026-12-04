import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,5.4,bpm=124,semi=0,g=0.45,full=False)
jingle(5.4,T['GO'],bpm=96,semi=-2,g=0.3,full=False)
jingle(T['GO'],T['BUMP'],bpm=148,semi=2,g=0.8,claps=True)
jingle(T['BUMP']+0.4,T['GO2'],bpm=124,semi=0,g=0.45)
jingle(T['GO2'],T['TIRED'],bpm=152,semi=4,g=0.8,claps=True)
jingle(T['TIRED']+0.3,T['YAY'],bpm=100,semi=-3,g=0.35,full=False)
jingle(T['YAY'],T['DANCE'],bpm=124,semi=2,g=0.5)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='boing':boing(t,0.2)
  if ty=="knock":add(t,tom(50,0.4),1.0);add(t+0.22,tom(50,0.4),1.0)
  if ty=='count':
    for k in range(3):beep(t+k*0.45,880 if k<2 else 1320,0.18,0.2)
  if ty=='go':whoosh(t,0.5,0.35)
  if ty=='whoosh':whoosh(t,0.5,0.3)
  if ty=='bump':thud(t,0.5);boing(t+0.1,0.25)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='dizzy':slide(t,900,300,1.0,0.12)
  if ty=='thud':thud(t,0.4)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE'],T['END'],bpm=124,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(64,1.5),0.3);add(e,bell(68,1.5),0.25);add(e,bell(71,1.5),0.25);add(e,bell(76,1.5),0.3)
save(sys.argv[2])
