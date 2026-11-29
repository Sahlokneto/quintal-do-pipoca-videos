import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
def soft(t0,t1,g=0.1):
  n=int((t1-t0)*SR);t=np.arange(n)/SR
  s=sum(np.sin(2*np.pi*mf(m)*t) for m in (57,64,69))*(0.6+0.4*np.sin(2*np.pi*0.25*t))*np.minimum(1,t/0.8)*np.minimum(1,(t1-t0-t)/0.5)
  add(t0,s/3,g)
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,10.5,bpm=112,semi=0,g=0.6)
jingle(10.5,T['STORY'],bpm=96,semi=-3,g=0.45,full=False)
soft(T['STORY'],21.4,0.12)
jingle(21.4,T['NIGHT'],bpm=96,semi=-3,g=0.45)
soft(T['NIGHT'],T['DAWN'],0.1)
# grilos à noite
t=13.8
while t<T['DAWN']:
  chirp(t,0.05);t+=1.3
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='build':
    for j in range(10):add(t+j*0.26,clap(0.25),0.8);tick(t+j*0.26,0.1,False)
  if ty=='plim':trill(t,0.6,0.15);add(t,bell(84,0.6),0.3)
  if ty=='spooky':slide(t,300,180,1.4,0.12);slide(t+0.2,450,260,1.2,0.08)
  if ty=='sneak':
    for j in range(5):tick(t+j*0.25,0.08,False)
  if ty=='spooky2':slide(t,200,120,1.6,0.18);whoosh(t,0.8,0.25)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='shoot':slide(t,1800,900,1.2,0.08);trill(t+0.2,0.8,0.1)
  if ty=='wish':add(t,bell(79,1.2),0.25);add(t+0.3,bell(83,1.2),0.22);add(t+0.6,bell(86,1.2),0.2)
  if ty=='howl':slide(t,500,800,0.5,0.18);slide(t+0.5,800,650,1.0,0.16)
  if ty=='yawn':slide(t,400,250,0.8,0.1)
  if ty=='snore':
    for j in range(3):slide(t+j*0.5,160,120,0.4,0.08)
  if ty=='rooster':arp(t,72,0.25)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(38.6,T['END'],bpm=120,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
