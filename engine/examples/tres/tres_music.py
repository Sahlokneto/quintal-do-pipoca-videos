import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,6.2,bpm=120,semi=0,g=0.55)
jingle(6.2,T['GO'],bpm=120,semi=0,g=0.4,full=False)
jingle(T['GO'],T['FALL'],bpm=132,semi=2,g=0.6)
jingle(T['FALL'],T['HOP'],bpm=104,semi=-3,g=0.45,full=False)
jingle(T['HOP'],T['AFIN'],bpm=138,semi=4,g=0.6,claps=True)
jingle(T['AFIN'],T['DHOP'],bpm=120,semi=0,g=0.5)
jingle(T['DHOP'],T['DFIN'],bpm=128,semi=5,g=0.5,full=False)
jingle(T['DFIN'],T['DANCE'],bpm=120,semi=2,g=0.55)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='tie':slide(t,400,800,0.25,0.15);add(t+0.25,bell(79,0.3),0.2)
  if ty=='tick':tick(t,0.25);tick(t+0.3,0.25,False)
  if ty=='go':whistle(t-0.1,0.5,0.22)
  if ty=='fall':boing(t,0.25);thud(t+0.1,0.5)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='whoosh':whoosh(t,0.8,0.35)
  if ty=='boop':add(t,bell(60,0.3),0.25)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
  if ty=='hops':
    x=t
    while x<T['AFIN']:bongo(x,62 if int((x-t)/0.385)%2 else 67,0.22);x+=0.385
  if ty=='hops3':
    x=t
    while x<T['DFIN']:bongo(x,70,0.18);x+=0.39
jingle(T['DANCE'],T['END'],bpm=120,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
