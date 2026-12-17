import json,subprocess,os,sys
sys.argv=[sys.argv[0]]
exec(open('/tmp/cr/build/build.py').read().split("UI=R+'/ui'")[0])
from faster_whisper import WhisperModel
import numpy as np
AENC=['-c:a','aac','-ar','44100','-ac','2','-b:a','160k']
def trans(f):
    raw=subprocess.run(['ffmpeg','-v','quiet','-i',f,'-ac','1','-ar','16000','-f','f32le','-'],capture_output=True).stdout
    a=np.frombuffer(raw,np.float32)
    segs,_=WM.transcribe(a,language='pt',word_timestamps=True)
    return [(x.word.strip(),x.start,x.end) for s in segs for x in s.words]
def seg_talk(src,ss,d,out):
    run(['ffmpeg','-v','error','-y','-ss',str(ss),'-i',src,'-t',str(d),'-vf',f"scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS}",
         '-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r',str(FPS),'-af','loudnorm=I=-16:TP=-2',*AENC,out])
def addsil(vin,out):
    d=dur(vin); run(['ffmpeg','-v','error','-y','-i',vin,'-f','lavfi','-t',str(d),'-i','anullsrc=r=44100:cl=stereo','-map','0:v','-map','1:a','-c:v','copy',*AENC,'-shortest',out])
def label_ass(items,out):
    hdr=open(T+'/hdr.ass').read() if os.path.exists(T+'/hdr.ass') else None
def build_g(plan,name='G'):
    global WM; WM=WhisperModel('small',device='cpu',compute_type='int8')
    segs=[];words=[];labels=[];t=0
    for i,p in enumerate(plan):
        o=f'{T}/{name}_{i:02d}.mp4'
        if p[0]=='talk':
            _,clip,ss,d=p; src=f'{CL}/{clip}.mp4'
            if d is None: d=dur(src)-ss
            seg_talk(src,ss,d,o)
            for w,a,b in trans(o): words.append((w,t+a,t+b))
        else:
            tmp=f'{T}/{name}_{i:02d}_v.mp4'; kind=p[0]
            if kind=='clip': seg_clip(f'{CL}/{p[1]}.mp4',p[2],tmp,ss=p[4] if len(p)>4 else 0)
            elif kind=='stack': seg_stack(f'{CL}/{p[1]}.mp4',f'{CL}/{p[2]}.jpg',p[3],tmp)
            elif kind=='phone': seg_phone(f'{CL}/{p[1]}.mp4',p[2],p[3],tmp)
            elif kind=='end': endcard(T+'/end.png'); seg_img(T+'/end.png',p[1],tmp)
            addsil(tmp,o); d=dur(o)
            if len(p)>3 and kind=='clip' and p[3]: labels.append((p[3],t,t+d))
        segs.append(o); t+=dur(o)
    open(f'{T}/{name}_list.txt','w').write(''.join(f"file '{x}'\n" for x in segs))
    run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/{name}_list.txt','-c:v','copy',*AENC,f'{T}/{name}_v.mp4'])
    total=dur(f'{T}/{name}_v.mp4'); endt=t-plan[-1][1]
    ass(words,total,True,f'{T}/{name}.ass',hide_from=endt)
    # labels (big centered place tags)
    L=open(f'{T}/{name}.ass').read()
    L=L.replace('Style: T,','Style: L,DejaVu Sans,74,&H00FFFFFF,&H00FFFFFF,&H004A48E8,&H00000000,1,0,0,0,100,100,2,0,3,18,0,8,40,40,170,1\nStyle: T,')
    def ts(x): return f"0:{int(x//60):02d}:{x%60:05.2f}"
    L+=''.join(f"Dialogue: 2,{ts(a)},{ts(b)},L,,0,0,0,,{{\\fad(120,120)}}{txt}\n" for txt,a,b in labels)
    open(f'{T}/{name}.ass','w').write(L)
    json.dump(words,open(f'{T}/{name}_words.json','w'),ensure_ascii=False)
    music(total,f'{T}/{name}_m.wav')
    fc=f"[0:a]volume=1.0[v];[1:a]volume=0.12[m];[v][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a];[0:v]ass={T}/{name}.ass:fontsdir=/usr/share/fonts/truetype/dejavu[vv]"
    run(['ffmpeg','-v','error','-y','-i',f'{T}/{name}_v.mp4','-i',f'{T}/{name}_m.wav','-filter_complex',fc,'-map','[vv]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p',*AENC,'-movflags','+faststart',f'{OUT}/caminhada_{name}.mp4'])
    print(name,'ok',round(total,2)); print(' '.join(f'{w}@{a:.1f}' for w,a,b in words))
