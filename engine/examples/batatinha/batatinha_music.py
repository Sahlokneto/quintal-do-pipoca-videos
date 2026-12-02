import sys,os,json;sys.path.insert(0,os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..'))
from qp_music import *
D=json.load(open(sys.argv[1]))['TL'];T=D['T'];EV=D['EV']
ons=[e[0] for e in EV if e[1]=='on'];offs=[e[0] for e in EV if e[1]=='off']
nxt=ons[1:]+[T['C5']]
for i,t0 in enumerate(ons):
  t1=offs[i]
  jingle(t0-0.2,t1,bpm=124,semi=[0,2,4,5][i],g=0.7)
  scratch(t1,0.35)
  k=0;tt=t1+0.5
  while tt<nxt[i]-0.4:tick(tt,0.1,k%2==0);k+=1;tt+=0.5
pad(0,3.4,0.08)
k=0;tt=T['C5']
while tt<T['HIT']-0.1:tick(tt,0.14,k%2==0);k+=1;tt+=0.25
for t,ty in EV:
  if ty=='bark':bark(t,0.25);bark(t+0.25,0.25)
  if ty=='fall':boing(t,0.3);thud(t+0.45,0.4)
  if ty=='laugh':giggle(t,0.12)
  if ty=='sneeze':slide(t-0.4,500,900,0.4,0.12);whoosh(t,0.35,0.35)
  if ty=='wag':trill(t,1.2,0.12)
  if ty=='hmm':slide(t,300,220,1.0,0.12)
  if ty=='dash':whoosh(t,0.6,0.35)
  if ty=='jump':bark(t,0.35);boing(t+0.1,0.25)
  if ty=='thud':thud(t,0.4)
  if ty=='confetti':fanfare(t,0.32);add(t,clap(),1.0)
  if ty=='freeze':scratch(t,0.3)
jingle(T['HIT'],T['DANCE'],bpm=118,semi=2,g=0.5)
jingle(T['DANCE'],T['FRZ'],bpm=118,semi=2,g=1.0,claps=True)
k=0;tt=T['FRZ']+0.3
while tt<T['UNF']-0.2:tick(tt,0.1,k%2==0);k+=1;tt+=0.5
jingle(T['UNF'],T['END'],bpm=118,semi=2,g=1.0,claps=True)
e=T['END']-1.6
add(e,bell(62,1.5),0.3);add(e,bell(66,1.5),0.25);add(e,bell(69,1.5),0.25);add(e,bell(74,1.5),0.3)
save(sys.argv[2])
