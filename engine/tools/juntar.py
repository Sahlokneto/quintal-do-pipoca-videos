# junta trechos de um WAV estéreo 44,1 kHz (crossfade 30 ms): python3 tools/juntar.py in.wav out.wav "[[a,b],[c,d],...]" [fade_final_s]
# escolha os cortes com diferença múltipla do compasso (60/BPM*tempos) para não perder a batida
import sys,json,wave,numpy as np
w=wave.open(sys.argv[1]);sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).astype(np.float32)/32768
xf=int(0.03*sr);out=None
for s0,s1 in json.loads(sys.argv[3]):
    i0=int(s0*sr);i1=min(len(a),int(s1*sr))
    if out is None:out=a[i0:i1].copy();continue
    seg=a[max(0,i0-xf):i1].copy();r=np.linspace(0,1,xf)[:,None];out[-xf:]=out[-xf:]*(1-r)+seg[:xf]*r;out=np.concatenate([out,seg[xf:]])
f=int(float(sys.argv[4] if len(sys.argv)>4 else 0.6)*sr);out[-f:]*=np.linspace(1,0,f)[:,None]
o=wave.open(sys.argv[2],'wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(sr);o.writeframes((np.clip(out,-1,1)*32767).astype(np.int16).tobytes());o.close();print('ok %.2f s'%(len(out)/sr))
