# estima BPM e fase das batidas: python3 tools/bpm.py x.wav 94   (procura perto do BPM pedido)
import sys,wave,numpy as np
w=wave.open(sys.argv[1]);sr=w.getframerate();a=np.frombuffer(w.readframes(w.getnframes()),np.int16).reshape(-1,2).mean(1)
h=441;n=1024;F=np.array([np.abs(np.fft.rfft(a[i:i+n]*np.hanning(n))) for i in range(0,len(a)-n,h)]);F=np.log1p(F/300);o=np.maximum(0,np.diff(F,axis=0)).sum(1);o-=np.convolve(o,np.ones(50)/50,'same')
b0=float(sys.argv[2]);best=None;T=np.arange(len(o))*h/sr
for b in np.arange(b0*0.9,b0*1.1,0.05):
    z=(o*np.exp(-2j*np.pi*T*b/60)).sum();m=abs(z)
    if best is None or m>best[0]:best=(m,b,(-np.angle(z)/(2*np.pi))%1*60/b)
print('BPM %.2f  fase %.3f s'%(best[1],best[2]))
