import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
def triangle(t0,t1,bpm=112,g=0.12):
  b=60/bpm;t=t0;k=0
  while t<t1-0.05:
    add(t,bell(96 if k%2 else 93,0.12),g*(1.0 if k%2==0 else 0.6));k+=1;t+=b/2
def zab(t0,t1,bpm=112,semi=0,g=0.35):
  b=60/bpm;t=t0;k=0
  while t<t1-0.05:
    add(t,tom(43+semi,0.5),g if k%2==0 else g*0.5);k+=1;t+=b
jingle(0,T['R1'],bpm=112,semi=0,g=0.45,full=False)
jingle(T['R1'],T['DROP'],bpm=112,semi=0,g=0.55);triangle(T['R1'],T['DROP']);zab(T['R1'],T['DROP'])
jingle(T['DROP']+0.4,T['R2'],bpm=120,semi=-3,g=0.4,full=False)
jingle(T['R2'],T['SNZ'],bpm=128,semi=2,g=0.55);triangle(T['R2'],T['SNZ'],128);zab(T['R2'],T['SNZ'],128,2)
jingle(T['SNZ']+0.4,T['STOP'],bpm=128,semi=2,g=0.45,full=False);triangle(T['SNZ']+0.4,T['STOP'],128)
jingle(T['YAY'],T['DANCE'],bpm=112,semi=5,g=0.5)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='plop':plop(t,72,0.3)
  if ty=='wobble':
    for k in range(4):boing(t+k*0.2,0.07)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='stop':scratch(t,0.35)
  if ty=='boing':boing(t,0.22)
  if ty=='run':whistle(t,0.6,0.2)
  if ty=='sneeze':slide(t-0.3,500,900,0.3,0.12);whoosh(t,0.5,0.45);slide(t+0.1,900,300,0.9,0.12)
  if ty=='trill':trill(t,1.2,0.1)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['DANCE'],T['END'],bpm=112,semi=5,g=1.0,claps=True);triangle(T['DANCE'],T['END']-1.6,112,0.1)
e=T['END']-1.6
add(e,bell(65,1.5),0.3);add(e,bell(69,1.5),0.25);add(e,bell(72,1.5),0.25);add(e,bell(77,1.5),0.3)
save(sys.argv[2])
