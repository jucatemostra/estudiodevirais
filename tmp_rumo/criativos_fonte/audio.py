import json,numpy as np,wave,sys
V=json.load(open('tl.json'));SR=44100
def env(n,a=0.005,r=0.1):
    t=np.arange(n)/SR;return np.minimum(1,t/a)*np.exp(-t/r)
for k,v in V.items():
    N=int(v['dur']*SR)+SR//2;out=np.zeros(N)
    t=np.arange(N)/SR
    # pad: soft chords
    chords=[[220,277.2,329.6],[196,246.9,293.7],[174.6,220,261.6],[196,246.9,329.6]]
    for i in range(int(v['dur']/2)+1):
        s=int(i*2*SR);e=min(N,s+int(2.2*SR));tt=np.arange(e-s)/SR
        w=np.sin(np.pi*np.clip(tt/2.2,0,1))
        for f in chords[i%4]:out[s:e]+=0.035*w*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))
    # beat: soft kick every 0.5 s after hook
    for b in np.arange(0,v['dur'],0.5):
        s=int(b*SR);n=int(0.25*SR);tt=np.arange(n)/SR
        if s+n<N:out[s:s+n]+=0.22*np.sin(2*np.pi*(50+80*np.exp(-tt*25))*tt)*np.exp(-tt*12)
    # taps
    for sc in v['scenes']:
        if sc.get('tap'):
            s=int(sc['t0']*SR);n=int(0.06*SR);tt=np.arange(n)/SR
            out[s:s+n]+=0.25*np.sin(2*np.pi*1800*tt)*env(n,0.001,0.015)
    # whoosh at headline changes
    rng=np.random.default_rng(1)
    for h in v['heads'][1:]:
        s=int(h['t0']*SR)-int(0.15*SR);n=int(0.35*SR);tt=np.arange(n)/SR
        nz=rng.standard_normal(n);nz=np.convolve(nz,np.ones(30)/30,'same')
        out[s:s+n]+=0.5*nz*np.sin(np.pi*tt/0.35)
    out=out/np.max(np.abs(out))*0.6
    w=wave.open(f'a_{k}.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((out*32767).astype(np.int16).tobytes());w.close()
print('ok')
