import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['WOB'],bpm=112,semi=0,g=0.6)
jingle(T['WOB'],T['TF']-0.3,bpm=112,semi=-2,g=0.5,full=False)
pad(T['DOGGO'],T['TF'],0.08)
jingle(T['SHAKE']+0.5,T['PICK'],bpm=132,semi=3,g=0.58,claps=True)
jingle(T['PICK'],T['YAY'],bpm=112,semi=5,g=0.5,full=False)
for t,ty in EV:
  if ty=='place':add(t,bell(84,0.4),0.3);thud(t,0.25)
  if ty=='wobble':
    for j in range(5):add(t+j*0.12,pluck(60+(j%2)*3,0.2),0.5)
  if ty=='crash':
    for j in range(7):thud(t+j*0.09,0.5);add(t+j*0.09,bongo(),0.0) if False else None
    slide(t,800,200,0.7,0.22)
  if ty=='bonk':boing(t,0.3)
  if ty=='zip':whoosh(t,0.35,0.25);add(t+0.05,pluck(72+(int(t*10)%5),0.2),0.5)
  if ty=='shake':trill(t,0.6,0.12)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='gulp':boing(t,0.16)
  if ty=='lift':slide(t,300,900,0.8,0.18)
  if ty=='ding':add(t,bell(88,0.5),0.35);add(t+0.08,bell(93,0.6),0.3)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY']+0.3,T['END'],bpm=112,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
