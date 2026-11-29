import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['R1'],bpm=104,semi=0,g=0.55,full=False)
jingle(T['R1'],14.8,bpm=109,semi=2,g=0.6)
jingle(14.8,T['R2'],bpm=104,semi=0,g=0.5,full=False)
jingle(T['R2'],25.2,bpm=133,semi=4,g=0.65)
jingle(25.2,T['R3'],bpm=104,semi=5,g=0.5,full=False)
jingle(T['R3'],34.8,bpm=158,semi=7,g=0.7,claps=True)
jingle(34.8,T['YAY'],bpm=120,semi=4,g=0.6)
k=0
for t,ty in EV:
  if ty=='tap':bongo(t,64+(k%2)*5,0.28);tick(t+0.02,0.1);k+=1
  if ty=='stack':plop(t,60+k%5*3,0.3);k+=1
  if ty=='up':slide(t,500,1200,0.3,0.12)
  if ty=='down':slide(t,1200,500,0.3,0.12);bongo(t+0.3,58,0.3)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='chime':trill(t,0.6,0.15)
  if ty=='huh':slide(t,700,400,0.4,0.15)
  if ty=='hops':
    for j in range(5):boing(t+j*0.18,0.15)
  if ty=='ploc':boing(t,0.25);add(t,clap(0.3),1.0);plop(t+0.1,55,0.35)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY']+0.4,T['END'],bpm=120,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
