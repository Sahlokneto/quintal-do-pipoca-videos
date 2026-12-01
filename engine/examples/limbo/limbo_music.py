import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
def bongos(t0,t1,bpm=104,semi=0,g=0.2):
  b=60/bpm;t=t0;k=0
  while t<t1-0.05:
    bongo(t,(62 if k%3 else 69)+semi,g);
    if k%4==3:bongo(t+b/4,65+semi,g*0.7)
    k+=1;t+=b/2
jingle(0,T['R2'],bpm=104,semi=0,g=0.5);bongos(3.0,T['R2'])
jingle(T['R2'],T['R3'],bpm=104,semi=-2,g=0.5);bongos(T['R2'],T['R3'],semi=-2)
jingle(T['R3'],T['FALL'],bpm=96,semi=-5,g=0.45,full=False);bongos(T['R3'],T['FALL'],96,-5,0.25)
jingle(T['FALL'],T['DCR'],bpm=104,semi=0,g=0.45,full=False)
jingle(T['DCR'],T['YAY'],bpm=112,semi=3,g=0.5);bongos(T['DCR'],T['YAY'],112,3)
jingle(T['YAY'],T['DANCE'],bpm=104,semi=2,g=0.55)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='up':slide(t,300,700,0.35,0.15)
  if ty=='lean':slide(t,800,400,0.5,0.12)
  if ty=='lower':
    for k in range(3):add(t+k*0.18,bell(76-k*3,0.3),0.22)
  if ty=='lower2':
    for k in range(4):add(t+k*0.18,bell(72-k*3,0.3),0.24)
  if ty=='wobble':
    for k in range(5):boing(t+k*0.15,0.08)
  if ty=='fall':thud(t,0.55);boing(t+0.1,0.2)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='crawl':trill(t,1.6,0.1)
  if ty=='drop':thud(t,0.25)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE'],T['END'],bpm=104,semi=2,g=1.0,claps=True);bongos(T['DANCE'],T['END']-1.6,104,2,0.18)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
