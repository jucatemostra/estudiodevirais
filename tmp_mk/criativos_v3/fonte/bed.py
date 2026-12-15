# trilha leve em código: pad + batida suave, -20 dB abaixo do limite, sem chiado
import numpy as np, sys, wave
dur=float(sys.argv[1]); out=sys.argv[2]; sr=44100; n=int(dur*sr); t=np.arange(n)/sr
bpm=96; beat=60/bpm
def env(x,a,d): return np.where(x<0,0,np.minimum(1,x/a)*np.exp(-np.maximum(0,x-a)/d))
chords=[[57,60,64,67],[53,57,60,64],[60,64,67,71],[55,59,62,67]]
mix=np.zeros(n)
bar=beat*4
for i in range(int(dur/bar)+1):
  ch=chords[i%4]; t0=i*bar; x=t-t0; m=(x>=0)&(x<bar+0.6)
  for nn in ch:
    f=440*2**((nn-69)/12); mix[m]+=0.06*np.sin(2*np.pi*f*x[m])*env(x[m],0.4,1.6)
for k in range(int(dur/beat)+1):
  x=t-k*beat; m=(x>=0)&(x<0.4)
  mix[m]+=0.35*np.sin(2*np.pi*(50+60*np.exp(-x[m]*30))*x[m])*np.exp(-x[m]*9)
  if k%2==1:
    m2=(x>=0)&(x<0.08); mix[m2]+=0.05*np.sin(2*np.pi*6000*x[m2])*np.exp(-x[m2]*60)
fade=np.minimum(1,np.minimum(t/0.3,(dur-t)/0.8)); mix*=fade
mix=mix/np.max(np.abs(mix))*0.5
w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(sr);w.writeframes((mix*32767).astype(np.int16).tobytes());w.close()
