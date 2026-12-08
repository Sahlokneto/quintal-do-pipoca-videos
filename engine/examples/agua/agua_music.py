import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,6.0,bpm=128,semi=0,g=0.55,full=False)
jingle(6.0,T['FALL'],bpm=128,semi=0,g=0.6,claps=True)
jingle(T['FALL'],T['DRINK'],bpm=128,semi=-3,g=0.5,full=False)
jingle(T['DRINK'],T['FULL'],bpm=136,semi=2,g=0.6,claps=True)
jingle(T['FULL'],T['SHAKE'],bpm=128,semi=5,g=0.55,full=False)
for t,ty in EV:
  if ty=='scoop':add(t,pluck(67,0.25),0.25)
  if ty=='pour':plop(t,72,0.25);plop(t+0.12,76,0.22);plop(t+0.24,79,0.2)
  if ty=='splash':splash(t,0.45,0.6)
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='whistle':whistle(t,0.6,0.22)
  if ty=='ta':fanfare(t,0.22)
  if ty=='oops':slide(t,700,260,0.6,0.2)
  if ty=='oops2':slide(t,300,800,0.4,0.15)
  if ty=='lap':
    for k in range(16):plop(t+k*0.15,60+(k%3)*3,0.12)
  if ty=='run':drums(t,t+1.5)
  if ty=='shake':
    for k in range(18):add(t+k*0.11,hat(0.18),1.0)
    splash(t+0.2,0.3,1.6)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY'],T['END'],bpm=128,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
