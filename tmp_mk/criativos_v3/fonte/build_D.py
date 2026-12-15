# Criativo D: POV 15 s. python3 build_D.py D1.mp4 out.mp4
import sys,subprocess,tempfile,os
src,out=sys.argv[1],sys.argv[2]
D=os.path.dirname(os.path.abspath(__file__))
tmp=tempfile.mkdtemp()
segs=[(0.0,3.0),(4.5,12.25)]
T=sum(b-a for a,b in segs)
def ts(t): return f'0:{int(t//60):02d}:{t%60:05.2f}'
endA=T-3.4
ass=f"""[Script Info]
PlayResX: 1080
PlayResY: 1920

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Pov,Inter,68,&H00111111,&H00111111,&H00FFFFFF,&H00FFFFFF,1,0,0,0,100,100,0,0,3,18,0,8,70,70,280,1
Style: Tag,Inter,30,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,2,0,9,40,40,40,1
Style: End,Inter Black,62,&H00FFFFFF,&H00FFFFFF,&H004F58C0,&H004F58C0,0,0,0,0,100,100,0,0,3,26,0,2,90,90,200,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
Dialogue: 0,{ts(0.15)},{ts(endA)},Pov,,0,0,0,,{{\\fad(150,200)}}POV: você parou de pagar\\Nmaquiadora em toda festa\\Ne aprendeu a fazer\\Na sua própria make
Dialogue: 0,{ts(0)},{ts(T)},Tag,,0,0,0,,Cena criada com IA
Dialogue: 1,{ts(endA)},{ts(T)},End,,0,0,0,,{{\\fad(200,0)}}Curso online · 12x de R$ 15,20\\NToque em Saiba mais
"""
open(f'{tmp}/d.ass','w').write(ass)
subprocess.run(['python3',f'{D}/bed.py',str(T),f'{tmp}/bed.wav'],check=True)
fl=[]
for i,(a,b) in enumerate(segs):
  fl.append(f'[0:v]trim={a}:{b},setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,setsar=1,fps=30[v{i}];[0:a]atrim={a}:{b},asetpts=PTS-STARTPTS[a{i}]')
fl.append(f'[v0][a0][v1][a1]concat=n=2:v=1:a=1[vc][ac];[vc]eq=saturation=1.05,ass={tmp}/d.ass[vo];[ac]volume=0.5[amb];[1:a]volume=0.35[bd];[amb][bd]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[ao]')
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-i',f'{tmp}/bed.wav','-filter_complex',';'.join(fl),'-map','[vo]','-map','[ao]','-t',f'{T:.3f}','-c:v','libx264','-preset','medium','-crf','20','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',out],check=True)
print('ok',T)
