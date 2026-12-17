import json,subprocess,os,sys,numpy as np
from PIL import Image,ImageDraw,ImageFont,ImageFilter
R='/tmp/cr'; CL=R+'/clips'; AU='/home/user/estudiodevirais/caminhada/app/aulas'; VOZ='/home/user/estudiodevirais/caminhada_criativos/voz'
OUT=R+'/out'; os.makedirs(OUT,exist_ok=True); T=R+'/tmp'; os.makedirs(T,exist_ok=True)
FB='/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
W,H,FPS=720,1280,30
def run(c): subprocess.run(c,check=True)
def dur(f): return float(subprocess.run(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f],capture_output=True,text=True).stdout)
ENC=['-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-r',str(FPS),'-an']
def seg_clip(src,d,out,ss=0,fit=True,extra=''):
    sd=dur(src)-ss; sp=min(1.0,sd/d)  # slow down if clip too short
    vf=f"trim=start={ss},setpts=(PTS-STARTPTS)/{sp},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS}{extra},trim=duration={d}"
    run(['ffmpeg','-v','error','-y','-i',src,'-vf',vf,*ENC,out])
def seg_split(vid,img,d,out):
    sd=dur(vid); sp=min(1.0,sd/d)
    fc=(f"[0:v]setpts=PTS/{sp},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},crop=360:{H}:180:0,fps={FPS},trim=duration={d}[a];"
        f"[1:v]scale={W}:{H},crop=360:{H}:180:0,zoompan=z='1+0.0006*on':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=360x{H}:fps={FPS},trim=duration={d}[b];"
        f"[a][b]hstack,drawbox=x=357:y=0:w=6:h={H}:color=white@1:t=fill[v]")
    run(['ffmpeg','-v','error','-y','-i',vid,'-loop','1','-i',img,'-filter_complex',fc,'-map','[v]',*ENC,'-t',str(d),out])
def seg_stack(vid,img,d,out,ss=0):
    sd=dur(vid)-ss; sp=min(1.0,sd/d)
    fc=(f"[0:v]trim=start={ss},setpts=(PTS-STARTPTS)/{sp},scale={W}:-2,crop={W}:640,fps={FPS},trim=duration={d}[a];"
        f"[1:v]scale={W}:{H},crop={W}:640,zoompan=z='1+0.0006*on':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s={W}x640:fps={FPS},trim=duration={d}[b];"
        f"[a][b]vstack,drawbox=x=0:y=637:w={W}:h=6:color=white@1:t=fill[v]")
    run(['ffmpeg','-v','error','-y','-i',vid,'-loop','1','-i',img,'-filter_complex',fc,'-map','[v]',*ENC,'-t',str(d),out])
def phone_png(shot,out,sw=400):
    im=Image.open(shot).convert('RGB'); sh=int(im.height*sw/im.width); im=im.resize((sw,sh))
    b=22; P=Image.new('RGBA',(sw+2*b,sh+2*b),(0,0,0,0)); d=ImageDraw.Draw(P)
    d.rounded_rectangle([0,0,sw+2*b-1,sh+2*b-1],radius=58,fill=(20,20,24,255))
    m=Image.new('L',(sw,sh),0); ImageDraw.Draw(m).rounded_rectangle([0,0,sw-1,sh-1],radius=40,fill=255)
    P.paste(im,(b,b),m); 
    S=Image.new('RGBA',(P.width+80,P.height+80),(0,0,0,0)); sm=Image.new('RGBA',P.size,(0,0,0,150)); sm.putalpha(P.split()[3].point(lambda a:min(a,150)))
    S.paste(sm,(50,55),sm); S=S.filter(ImageFilter.GaussianBlur(18)); S.alpha_composite(P,(40,30)); S.save(out)
def seg_phone(bg,shot,d,out,ss=0):
    p=T+'/phone_'+os.path.basename(shot)+'.png'; phone_png(shot,p)
    sd=dur(bg)-ss; sp=min(1.0,sd/d)
    fc=(f"[0:v]trim=start={ss},setpts=(PTS-STARTPTS)/{sp},scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},fps={FPS},boxblur=6:1,eq=brightness=-0.08,trim=duration={d}[bg];"
        f"[1:v]format=rgba,scale=iw*(0.92+0.06*t/{d}):-1:eval=frame[ph];[bg][ph]overlay=x=(W-w)/2:y=(H-h)/2-40:eval=frame[v]")
    run(['ffmpeg','-v','error','-y','-i',bg,'-loop','1','-i',p,'-filter_complex',fc,'-map','[v]',*ENC,'-t',str(d),out])
def seg_img(img,d,out):
    run(['ffmpeg','-v','error','-y','-loop','1','-i',img,'-vf',f"scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},zoompan=z='1+0.08*on/({d}*{FPS})':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s={W}x{H}:fps={FPS}",*ENC,'-t',str(d),out])
def endcard(out_png):
    bg=Image.open('/home/user/estudiodevirais/caminhada/img/hero.jpg').convert('RGB')
    s=max(W/bg.width,H/bg.height); bg=bg.resize((int(bg.width*s)+1,int(bg.height*s)+1)); bg=bg.crop(((bg.width-W)//2,(bg.height-H)//2,(bg.width-W)//2+W,(bg.height-H)//2+H))
    bg=bg.filter(ImageFilter.GaussianBlur(14)); ov=Image.new('RGBA',(W,H),(255,244,238,170)); C=bg.convert('RGBA'); C.alpha_composite(ov)
    phone_png(R+'/ui/quiz.png',T+'/ph_quiz.png',sw=330); P=Image.open(T+'/ph_quiz.png'); C.alpha_composite(P,((W-P.width)//2,250))
    d=ImageDraw.Draw(C); f1=ImageFont.truetype(FB,50); f2=ImageFont.truetype(FB,40)
    def ctext(y,t,f,fill): w=d.textlength(t,font=f); d.text(((W-w)/2,y),t,font=f,fill=fill)
    ctext(90,'Caminhada Japonesa',f1,(40,30,40)); ctext(160,'plano de 28 dias',f2,(232,72,74))
    bw,bh,by=600,104,1040; d.rounded_rectangle([(W-bw)//2,by,(W+bw)//2,by+bh],radius=52,fill=(232,72,74))
    ctext(by+28,'FAÇA O QUIZ DE 1 MIN',ImageFont.truetype(FB,42),(255,255,255))
    ctext(by+130,'toque em Saiba mais',ImageFont.truetype(FB,32),(80,60,70))
    C.convert('RGB').save(out_png)
def ass(words,cuts_end,tag,out,hide_from):
    hdr=f"""[Script Info]
PlayResX: {W}
PlayResY: {H}
WrapStyle: 2
[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: C,DejaVu Sans,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,6,2,2,40,40,330,1
Style: T,DejaVu Sans,26,&H00FFFFFF,&H00FFFFFF,&H00000000,&H78000000,1,0,0,0,100,100,0,0,3,10,0,7,30,30,40,1
[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
    def ts(t): h=int(t//3600); m=int(t%3600//60); s=t%60; return f"{h}:{m:02d}:{s:05.2f}"
    L=[]
    # group words into chunks of <=3 words / <=18 chars, break at punctuation
    ch=[];cur=[]
    for i,(w,s,e) in enumerate(words):
        if s>=hide_from: break
        if cur and (len(cur)>=3 or len(' '.join(x[0] for x in cur)+' '+w)>15): ch.append(cur); cur=[]
        cur.append((w,s,e))
        if w[-1] in '.,:!?': ch.append(cur); cur=[]
    if cur: ch.append(cur)
    for k,c in enumerate(ch):
        endc=min(ch[k+1][0][1],c[-1][2]+0.5) if k+1<len(ch) else min(c[-1][2]+0.4,hide_from)
        for j,(w,s,e) in enumerate(c):
            en=c[j+1][1] if j+1<len(c) else endc
            parts=[]
            for jj,(ww,_,_) in enumerate(c):
                ww=ww.strip(',.').upper()
                parts.append(('{\\c&H3DD9FF&}' if jj==j else '{\\c&HFFFFFF&}')+ww)
            pop='{\\fscx108\\fscy108\\t(0,90,\\fscx100\\fscy100)}' if j==0 else ''
            L.append(f"Dialogue: 0,{ts(s)},{ts(en)},C,,0,0,0,,{pop}{' '.join(parts)}")
    if tag: L.append(f"Dialogue: 1,{ts(0)},{ts(hide_from)},T,,0,0,0,,Dramatização")
    open(out,'w').write(hdr+'\n'.join(L)+'\n')
def music(d,out):
    sr=44100; t=np.arange(int(sr*d))/sr; y=np.zeros_like(t)
    chords=[[220,277.18,329.63],[196,246.94,293.66],[174.61,220,261.63],[196,246.94,293.66]]
    for i,c in enumerate(chords*10):
        st=i*3.2
        if st>d: break
        m=(t>=st)&(t<st+3.6); tt=t[m]-st; env=np.minimum(1,tt/0.6)*np.exp(-np.maximum(0,tt-2.8)*3)
        for f in c: y[m]+=env*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))/3
    y=y/np.max(np.abs(y))*0.5; fade=np.minimum(1,np.minimum(t/1.0,(d-t)/1.2)); y*=fade
    import wave; a=(y*32767).astype(np.int16); wv=wave.open(out,'wb'); wv.setnchannels(1); wv.setsampwidth(2); wv.setframerate(sr); wv.writeframes(a.tobytes()); wv.close()
def build(name,shots,tag):
    words=json.load(open(f'{R}/{name}.json')); vz=f'{VOZ}/{name}.mp3'; vd=dur(vz); total=round(vd+0.9,2)
    cut=[s[0] for s in shots]+[total]; segs=[]
    for i,s in enumerate(shots):
        d=round(cut[i+1]-s[0],3); o=f'{T}/{name}_{i:02d}.mp4'; kind=s[1]
        if kind=='clip': seg_clip(f'{CL}/{s[2]}.mp4',d,o,ss=s[3] if len(s)>3 else 0)
        elif kind=='split': seg_split(f'{AU}/{s[2]}.mp4',f'{AU}/{s[2]}_musc.jpg',d,o)
        elif kind=='stack': seg_stack(f'{CL}/{s[2]}.mp4',f'{CL}/{s[3]}.jpg',d,o)
        elif kind=='phone': seg_phone(f'{CL}/{s[2]}.mp4',s[3],d,o)
        elif kind=='img': seg_img(s[2],d,o)
        elif kind=='end': endcard(T+'/end.png'); seg_img(T+'/end.png',d,o)
        segs.append(o)
    open(f'{T}/{name}_list.txt','w').write(''.join(f"file '{x}'\n" for x in segs))
    run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',f'{T}/{name}_list.txt','-c','copy',f'{T}/{name}_v.mp4'])
    ass(words,total,tag,f'{T}/{name}.ass',hide_from=shots[-1][0])
    music(total,f'{T}/{name}_m.wav')
    fc=f"[1:a]adelay=150|150,volume=1.0[v];[2:a]volume=0.10[m];[v][m]amix=inputs=2:duration=longest:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=9[a]"
    run(['ffmpeg','-v','error','-y','-i',f'{T}/{name}_v.mp4','-i',vz,'-i',f'{T}/{name}_m.wav','-filter_complex',fc+f";[0:v]ass={T}/{name}.ass:fontsdir=/usr/share/fonts/truetype/dejavu[vv]",
         '-map','[vv]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-t',str(total),'-movflags','+faststart',f'{OUT}/caminhada_{name}.mp4'])
    print(name,'ok',total)
UI=R+'/ui'
S={
'A':[(0,'clip','nv_escada1'),(7.32,'clip','nv_cozinha'),(10.2,'clip','nv_calcada'),(12.06,'clip','nv_ritmo'),(14.4,'phone','nv_calcada',UI+'/rapido.png'),
     (17.1,'clip','nv_chuva'),(19.88,'split','cadeira'),(21.44,'split','lateral'),(23.64,'clip','nv_escada2',1.4),(27.34,'end')],
'B':[(0,'clip','nv_sofa'),(7.08,'clip','nv_calcada'),(9.72,'clip','nv_tenis'),(11.36,'clip','nv_ritmo'),(13.32,'phone','nv_calcada',UI+'/rapido.png'),
     (16.1,'split','ponte'),(18.14,'split','ombros'),(20.9,'clip','nv_porta'),(23.1,'clip','nv_praia'),(24.44,'end')],
'C':[(0,'clip','nv_tenis'),(2.84,'clip','nv_calcada'),(5.06,'clip','nv_ritmo'),(8.22,'clip','nv_calcada',2.4),(10.02,'clip','nv_tenis',2.6),(12.16,'img',UI+'/calendario.png'),
     (15.32,'clip','nv_escada2',1.4),(17.22,'phone','nv_calcada',UI+'/rapido.png'),(19.82,'split','cadeira'),(21.92,'split','ponte'),(22.68,'split','ombros'),(24.12,'end')],
}
for n in sys.argv[1:]: build(n,S[n],tag=(n!='C'))
