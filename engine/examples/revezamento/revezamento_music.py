import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['GO'],bpm=120,semi=0,g=0.5,full=False)
jingle(T['GO'],T['DOGWIN']+1.2,bpm=150,semi=2,g=0.68,claps=True)
jingle(T['DOGWIN']+1.4,T['GO2'],bpm=120,semi=0,g=0.45,full=False)
jingle(T['GO2'],T['SNIFF']+0.3,bpm=150,semi=4,g=0.68,claps=True)
jingle(T['SNIFF']+0.3,T['LWIN'],bpm=96,semi=0,g=0.4,full=False)
jingle(T['LWIN']+0.4,T['YAY'],bpm=132,semi=2,g=0.5)
jingle(T['YAY'],T['END'],bpm=132,semi=2,g=1.0,claps=True)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='whistle':whistle(t,0.6,0.25)
  if ty=='whoosh':whoosh(t,0.45,0.33)
  if ty=='thud':thud(t,0.5)
  if ty=='pop':plop(t,74,0.28)
  if ty=='ta':fanfare(t,0.25)
  if ty=='tick':
    for k in range(3):tick(t+k*0.4,0.14,k==2)
  if ty=='sniff':
    for k in range(5):chirp(t+k*0.5,0.12)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
