import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
def croak(t,g=0.22):
  slide(t,210,120,0.14,g);slide(t+0.17,190,110,0.16,g)
jingle(0,T['GO'],bpm=120,semi=0,g=0.5,full=False)
jingle(T['GO'],T['FROG'],bpm=132,semi=2,g=0.6,claps=True)
jingle(T['FROG'],T['GO2'],bpm=108,semi=0,g=0.45,full=False)
jingle(T['GO2'],T['STOP'],bpm=140,semi=5,g=0.62,claps=True)
jingle(T['STOP'],T['YAY'],bpm=112,semi=2,g=0.45,full=False)
jingle(T['YAY'],T['DANCE'],bpm=120,semi=2,g=0.55)
jingle(T['DANCE'],T['END'],bpm=120,semi=2,g=1.0,claps=True)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='down':slide(t,700,350,0.4,0.15)
  if ty=='whistle':whistle(t,0.6,0.22)
  if ty=='hop':boing(t,0.16)
  if ty=='hop2':boing(t,0.14)
  if ty=='boingbig':boing(t,0.28);whoosh(t,0.5,0.25)
  if ty=='thud':thud(t,0.55)
  if ty=='croak':croak(t)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
