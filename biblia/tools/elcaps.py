# elcaps.py — troca os tempos estimados do caps.py pelos tempos REAIS de cada palavra que o ElevenLabs devolve
# (creative_get_flow_run_status → media[].words[].start). Uso: rode caps.py antes, depois
#   python3 tools/elcaps.py <pasta> tempos.json      (tempos.json = {"L1":[0,0.32,...], "L2":[...]}, 1 número por palavra)
import sys,json,re
d,tf=sys.argv[1],sys.argv[2];E=json.load(open(tf));c=json.load(open(d+'/caps.json'))
for k,ws in c.items():
  ts=E[k];assert len(ts)==len(ws),(k,len(ts),len(ws),[w['w'] for w in ws])
  for w,t in zip(ws,ts):w['t']=round(max(0,t-.04),3)
json.dump(c,open(d+'/caps.json','w'),ensure_ascii=False)
h=open(d+'/bib.html',encoding='utf-8').read()
h=re.sub(r'/\*CAPS\*/.*?/\*CAPS_END\*/',lambda m:'/*CAPS*/window.CAPS='+json.dumps(c,ensure_ascii=False)+';/*CAPS_END*/',h,flags=re.S)
open(d+'/bib.html','w',encoding='utf-8').write(h);print('caps ok')
