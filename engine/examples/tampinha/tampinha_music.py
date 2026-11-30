import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['R2'],bpm=120,semi=0,g=0.6)
jingle(T['R2'],T['R3'],bpm=126,semi=2,g=0.62,claps=True)
jingle(T['R3'],T['SNIFF'],bpm=132,semi=4,g=0.6)
jingle(T['SNIFF'],T['ACHOO'],bpm=96,semi=-3,g=0.4,full=False)
def rattle(t0,dur,g=0.1):
  n=int(dur*SR);r=np.random.RandomState(int(t0*100)).randn(n);t=np.arange(n)/SR
  am=(0.5+0.5*np.sign(np.sin(2*np.pi*(28-14*t/dur)*t)))*np.exp(-t/(dur*0.6))
  add(t0,np.convolve(r,[1,-0.8],'same')*am,g)
for e in EV:
  t,ty=e[0],e[1]
  if ty=='flick':add(t,bell(96,0.12),0.45);add(t,clap(),0.25)
  if ty=='slide':rattle(t,e[2],0.12)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.22)
  if ty=='aww':slide(t,520,330,0.8,0.18)
  if ty=='sniff':
    for k in range(6):add(t+k*0.15,hat(),2.5)
  if ty=='achoo':slide(t-0.4,300,900,0.4,0.2);whoosh(t,0.6,0.5);add(t,clap(),1.2)
  if ty=='slide4':
    for k in range(4):rattle(t+k*0.03,0.7,0.08)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['ACHOO']+0.8,T['END'],bpm=120,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
