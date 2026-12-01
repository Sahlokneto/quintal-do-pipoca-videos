# ts.py <pasta> L2:grande L3:bendizer ... -> tempos absolutos (+.8s) usando timeline.json e caps.json
import sys,json,os,unicodedata
d=sys.argv[1];tl={l['id']:l['t0'] for l in json.load(open(os.path.join(d,'timeline.json')))['lines']};c=json.load(open(os.path.join(d,'caps.json')))
n=lambda s:''.join(ch for ch in unicodedata.normalize('NFD',s.lower()) if ch.isalnum())
out=['0']
for a in sys.argv[2:]:
    l,w=a.split(':');t=[x['t'] for x in c[l] if n(x['w']).startswith(n(w))][0];out.append('%.2f'%(tl[l]+t+.35))
print(','.join(out))
