import numpy as np,wave,sys,json
S=json.load(open(sys.argv[1]));SR=44100;D=S['dur'];N=int(D*SR)+SR;out=np.zeros(N)
ch=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[196,246.9,329.6]]
for i in range(int(D/2)+1):
    s=int(i*2*SR);e=min(N,s+int(2.3*SR));tt=np.arange(e-s)/SR;w=np.sin(np.pi*np.clip(tt/2.3,0,1))
    for f in ch[i%4]:out[s:e]+=0.03*w*(np.sin(2*np.pi*f*tt)+0.25*np.sin(2*np.pi*2*f*tt))
rng=np.random.default_rng(2)
for tc in (S['cut'],S['endt']):
    s=int((tc-0.18)*SR);n=int(0.35*SR);tt=np.arange(n)/SR;nz=np.convolve(rng.standard_normal(n),np.ones(30)/30,'same');out[s:s+n]+=0.35*nz*np.sin(np.pi*tt/0.35)
out=out/np.max(np.abs(out))*0.5
w=wave.open(sys.argv[2],'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
