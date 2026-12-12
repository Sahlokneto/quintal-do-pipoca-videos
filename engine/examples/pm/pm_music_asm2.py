import numpy as np,wave,json,sys
SEG={'mar':[(49.04,50.45),(7.58,30.99),(9.33,14.13),(33.61,52)],
 'transportes':[(49.54,50.95),(7.85,52)],
 'instrumentos':[(0,2.4),(10.05,35.05),(16.41,21.07),(35.05,52)]}
FADEIN={('mar',1):0.25,('transportes',1):0.25,('instrumentos',1):0.25}
FADEOUT={('mar',0):0.15,('transportes',0):0.15,('instrumentos',0):0.15}
sr=44100
def load(f):
    w=wave.open(f);n=w.getnframes();return np.frombuffer(w.readframes(n),dtype=np.int16).reshape(-1,2).astype(np.float32)/32768
for nm in sys.argv[1:]:
    a=load(nm+'.wav');words=json.load(open(nm+'_words.json'))['words'];X=0.03;xf=int(X*sr)
    out=np.zeros((0,2),np.float32);mapped=[];pos=0.0
    for i,(s0,s1) in enumerate(SEG[nm]):
        seg=a[int(s0*sr):int(s1*sr)].copy()
        fi=FADEIN.get((nm,i))
        if fi: k=int(fi*sr);seg[:k]*=np.linspace(0,1,k)[:,None]
        fo=FADEOUT.get((nm,i))
        if fo: k=int(fo*sr);seg[-k:]*=np.linspace(1,0,k)[:,None]
        if len(out)>0:
            r=np.linspace(0,1,xf)[:,None];ov=out[-xf:]*(1-r)+seg[:xf]*r;out=np.concatenate([out[:-xf],ov,seg[xf:]]);off=pos-X-s0;pos=pos-X+(s1-s0)
        else:
            out=seg;off=-s0;pos=s1-s0
        for w in words:
            if s0<=w['start']<s1-0.04: mapped.append((round(w['start']+off,2),round(w['end']+off,2),w['text']))
    fo=int(1.5*sr);out[-fo:]*=np.linspace(1,0,fo)[:,None]
    w=wave.open(nm+'_f.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());w.close()
    json.dump(mapped,open(nm+'_map.json','w'))
    print(nm,'dur %.2f'%(len(out)/sr));print(' '.join('%s@%.2f'%(m[2],m[0]) for m in mapped))
