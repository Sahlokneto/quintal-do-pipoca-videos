import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
jingle(0,T['V1'],bpm=104,semi=0,g=0.45,full=False)
verses=[(T['V1'],T['S1'],0),(T['V2'],T['S2'],2),(T['V3'],T['S3'],4),(T['V4'],T['S4'],5)]
stops=[T['S1'],T['S2'],T['S3'],T['S4']]
nxt=[T['V2'],T['V3'],T['V4'],T['RUN']]
for (a,b,s) in verses:jingle(a,b,bpm=104 if s<5 else 92,semi=s,g=0.7,claps=(s==4))
for i,s0 in enumerate(stops):
  k=0;tt=s0+0.3
  while tt<nxt[i]-0.3:tick(tt,0.1,k%2==0);k+=1;tt+=0.5
  pad(s0,nxt[i],0.06)
jingle(T['RUN'],T['STOP'],bpm=140,semi=3,g=0.8,claps=True)
jingle(T['STOP']+0.3,T['ROW'],bpm=104,semi=0,g=0.45,full=False)
for t,ty in EV:
  if ty=='bark':bark(t,0.3);bark(t+0.25,0.25)
  if ty=='ta':fanfare(t,0.2)
  if ty=='stop':scratch(t,0.25)
  if ty=='ask':add(t,bell(76,0.4),0.2);add(t+0.25,bell(79,0.4),0.2);add(t+0.5,bell(74,0.5),0.2)
  if ty=='bubbles':
    for k in range(6):plop(t+k*0.22,79+k*2,0.15)
  if ty=='pop':plop(t,84,0.3);arp(t+0.1,79,0.22)
  if ty=='laugh':giggle(t,0.13,8)
  if ty=='ready':bark(t,0.4);bark(t+0.3,0.35);bark(t+0.6,0.4);slide(t+0.2,300,900,0.9,0.15)
  if ty=='run':whistle(t,0.4,0.22);whoosh(t,0.6,0.25)
  if ty=='thud':thud(t+0.2,0.4);boing(t+0.1,0.2)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
jingle(T['YAY'],T['END'],bpm=110,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
