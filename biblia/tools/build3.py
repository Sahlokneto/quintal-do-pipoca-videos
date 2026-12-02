# build3.py <pasta> — modelo v2 (base: 2026-12-01-velas-no-altar) + tools/common3.js + pasta/{root.css,cards.html,lines.json,scenes.js}
import sys,re,json,os
d=sys.argv[1];R=lambda f:open(os.path.join(d,f),encoding='utf-8').read();T=os.path.dirname(os.path.abspath(__file__))
base=open(os.path.join(T,'../videos/2026-12-01-velas-no-altar/bib.html'),encoding='utf-8').read()
base=re.sub(r'/\*CAPS\*/.*?/\*CAPS_END\*/','',base,flags=re.S)
base=re.sub(r':root\{[^}]*\}',R('root.css').strip(),base,count=1)
a=base.index('<div id="c1"');b=base.index('<div id="q"');base=base[:a]+R('cards.html')+base[b:]
L=json.loads(R('lines.json'))
lines='var LINES=['+',\n'.join("['L%d','%s']"%(i+1,s.replace("'","\\'")) for i,s in enumerate(L))+'];\n'
a=base.index('var LINES=');b=base.index('var T={}');base=base[:a]+lines+base[b:]
a=base.index('// paleta');b=base.index('var SC=[');b=base.index('\n',b)+1
base=base[:a]+R('scenes.js')+'\n'+open(os.path.join(T,'common3.js'),encoding='utf-8').read()+'\nvar SC=[sc1,sc2,sc3,sc4,sc5,sc6,sc7,sc8];\n'+base[b:]
open(os.path.join(d,'bib.html'),'w',encoding='utf-8').write(base);print('ok')
