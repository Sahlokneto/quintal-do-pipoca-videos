import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['R1'],bpm=128,semi=0,g=0.4,full=False)
jingle(T['R1'],T['POPT']+1,bpm=140,semi=3,g=0.55,claps=True)
jingle(T['CIR'],T['POP2'],bpm=150,semi=5,g=0.55)
jingle(T['APP'],T['POPD'],bpm=96,semi=0,g=0.35,full=False)
jingle(T['POPD']+0.6,T['DANCE'],bpm=128,semi=2,g=0.5)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.25)
  if ty=='whistle':whistle(t,0.7,0.3)
  if ty=='whoosh':whoosh(t,0.5,0.35)
  if ty=='stomp':thud(t,0.45)
  if ty=='wobble':slide(t,600,350,0.9,0.12)
  if ty=='tiptoe':
    for k in range(6):tick(t+k*0.2,0.1,k%2==0)
  if ty=='pop':crack(t,0.8);giggle(t+0.4,0.1,6)
  if ty=='pop2':crack(t,0.8);crack(t+0.12,0.7)
  if ty=='bonk':boing(t,0.25)
  if ty=='huh':slide(t,400,700,0.4,0.12)
  if ty=='boing':boing(t,0.25)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE'],T['END'],bpm=128,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
