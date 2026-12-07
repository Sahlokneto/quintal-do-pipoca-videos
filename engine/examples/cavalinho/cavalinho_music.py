import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['GO'],bpm=120,semi=0,g=0.5,full=False)
jingle(T['GO'],T['LARR'],bpm=150,semi=2,g=0.66,claps=True)
jingle(T['LARR']+0.2,T['GO2'],bpm=120,semi=0,g=0.45,full=False)
jingle(T['GO2'],T['POP'],bpm=150,semi=4,g=0.66,claps=True)
jingle(T['POP']+0.8,T['STOP'],bpm=168,semi=5,g=0.55,claps=True)
jingle(T['STOP']+0.2,T['GAL'],bpm=110,semi=0,g=0.42,full=False)
jingle(T['GAL'],T['YAY'],bpm=150,semi=2,g=0.7,claps=True)
jingle(T['YAY'],T['END'],bpm=132,semi=2,g=1.0,claps=True)
# cascos (clip-clop) nos galopes
for a,b in T['GALW']:
  t=a;k=0
  while t<b:
    bongo(t,74 if k%2==0 else 69,0.16);t+=0.26;k+=1
def neigh(t0,g=0.22):
  for i in range(5):slide(t0+i*0.09,900+80*(i%2),1250-60*i,0.1,g)
  slide(t0+0.45,1100,500,0.35,g*0.8)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='whistle':whistle(t,0.6,0.25)
  if ty=='thud':thud(t,0.5)
  if ty=='boing':boing(t,0.25)
  if ty=='pop':plop(t,74,0.28)
  if ty=='ta':fanfare(t,0.25)
  if ty=='neigh':neigh(t)
  if ty=='tick':
    for k in range(3):tick(t+k*0.4,0.14,k==2)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
