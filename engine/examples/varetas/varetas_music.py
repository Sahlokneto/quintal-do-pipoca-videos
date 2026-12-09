import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,6.0,bpm=104,semi=0,g=0.6)
jingle(6.0,19.4,bpm=104,semi=-3,g=0.42,full=False)
pad(19.4,T['SNEEZE'],0.1)
jingle(T['SNEEZE']+1.2,T['GRAB'],bpm=104,semi=0,g=0.45,full=False)
jingle(T['GRAB'],T['YAY'],bpm=132,semi=4,g=0.58,claps=True)
for t,ty in EV:
  if ty=='tic':
    for j in range(4):tick(t+j*0.25,0.12,j%2==0)
  if ty=='ding':add(t,bell(88,0.5),0.35);add(t+0.08,bell(93,0.6),0.3)
  if ty=='lay':add(t,pluck(67,0.25),0.5)
  if ty=='wobble':
    for j in range(6):add(t+j*0.13,pluck(62+(j%2)*2,0.15),0.5)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='sniff':
    for j in range(5):add(t+j*0.2,hat(0.12),1.0)
  if ty=='inhale':slide(t,300,900,0.4,0.15)
  if ty=='sneeze':crack(t,0.5);slide(t,1200,300,0.5,0.25);whoosh(t,0.8,0.5)
  if ty=='clatter':
    for j in range(10):tick(t+j*0.05,0.18,j%2==0)
  if ty=='gulp':boing(t,0.16)
  if ty=='run':drums(t,t+2.5)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY']+0.3,T['END'],bpm=104,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
