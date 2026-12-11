import numpy as np,wave,json,sys
SEG={'natal':[(0,4.98),(9.78,52)],
 'fazenda':[(0,2.06),(4.46,46.98),(22.98,27.78),(49.38,52)],
 'corpo':[(2.66,5.38),(7.78,22.98),(37.38,42.34),(25.4,27.78),(27.78,32.58),(13.38,18.2),(32.58,37.38),(37.38,42.34),(43.98,52)]}
FADEIN={('corpo',3):0.2}
sr=44100
def load(f):
    w=wave.open(f);n=w.getnframes();return np.frombuffer(w.readframes(n),dtype=np.int16).reshape(-1,2).astype(np.float32)/32768
for nm in sys.argv[1:]:
    a=load(nm+'.wav');words=json.load(open(nm+'_words.json'))['words'];X=0.03;xf=int(X*sr)
    out=np.zeros((0,2),np.float32);mapped=[];pos=0.0
    for i,(s0,s1) in enumerate(SEG[nm]):
        seg=a[int(s0*sr):int(s1*sr)].copy()
        fi=FADEIN.get((nm,i));
        if fi: k=int(fi*sr);seg[:k]*=np.linspace(0,1,k)[:,None]
        if len(out)>0:
            r=np.linspace(0,1,xf)[:,None];ov=out[-xf:]*(1-r)+seg[:xf]*r;out=np.concatenate([out[:-xf],ov,seg[xf:]]);off=pos-X-s0;pos=pos-X+(s1-s0)
        else:
            out=seg;off=-s0;pos=s1-s0
        for w in words:
            if w.get('type')=='word' and s0<=w['start']<s1-0.05: mapped.append((round(w['start']+off,2),round(w['end']+off,2),w['text']))
    n=int(len(out)-0.0);fo=int(1.5*sr);out[-fo:]*=np.linspace(1,0,fo)[:,None]
    w=wave.open(nm+'_f.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(sr);w.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());w.close()
    json.dump(mapped,open(nm+'_map.json','w'))
    print(nm,'dur %.2f'%(len(out)/sr));print(' '.join('%s@%.2f'%(m[2],m[0]) for m in mapped))
