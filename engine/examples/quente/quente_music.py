import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
def tiptoe(t0,t1,bpm=112,semi=0,g=0.16):
  b=60/bpm;t=t0;k=0;seq=[72,76,79,76,74,77,81,77]
  while t<t1-0.05:add(t,pluck(seq[k%8]+semi,0.25),g*2.2);tick(t+b/2,0.06,k%2==0);k+=1;t+=b
jingle(0,T['COVER'],bpm=112,semi=0,g=0.55)
tiptoe(T['COVER'],T['GO'])
jingle(T['GO'],T['DASH'],bpm=112,semi=2,g=0.45,full=False)
jingle(T['DASH'],T['C2'],bpm=124,semi=4,g=0.5)
tiptoe(T['C2'],T['U2'],semi=-3)
jingle(T['U2'],T['REV'],bpm=112,semi=0,g=0.42,full=False)
jingle(T['REV'],T['ROW'],bpm=112,semi=2,g=0.6)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.18)
  if ty=='hmm':slide(t,500,350,0.3,0.12)
  if ty=='lift':slide(t,300,700,0.3,0.14)
  if ty=='tok':thud(t,0.3)
  if ty in('cold','cold2'):
    for k in range(4):add(t+k*0.12,bell(88-k*4,0.3),0.2)
  if ty=='shiver':
    for k in range(10):tick(t+k*0.07,0.12,k%2==0)
  if ty=='warm':slide(t,400,700,0.6,0.14)
  if ty=='hot':slide(t,500,1100,0.5,0.16)
  if ty=='boil':trill(t,1.0,0.13);slide(t,700,1600,0.6,0.12)
  if ty=='whoosh':whoosh(t,0.7,0.4)
  if ty=='bonk':boing(t,0.3);thud(t,0.3)
  if ty=='thud':thud(t,0.45)
  if ty=='chomp':plop(t,70,0.4)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='spin':slide(t,300,900,0.9,0.12)
  if ty=='reveal':arp(t,76,0.3);bark(t+0.3,0.3)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['ROW'],T['END'],bpm=112,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
