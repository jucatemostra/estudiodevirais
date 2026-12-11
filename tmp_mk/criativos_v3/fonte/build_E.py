# Criativo E: pessoa falando (3 clipes Pavo) + legendas palavra a palavra. python3 build_E.py out.mp4 E1.mp4 E1.json E2.mp4 E2.json E3.mp4 E3.json
import sys,json,subprocess,tempfile,os
out=sys.argv[1]; prs=list(zip(sys.argv[2::2],sys.argv[3::2]))
D=os.path.dirname(os.path.abspath(__file__)); tmp=tempfile.mkdtemp()
def dur(f): return float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',f]))
# trim each clip shortly after its last word
segs=[];words=[];off=0
for idx,(v,j) in enumerate(prs):
  w=json.load(open(j))['words']; ws=[x for x in w if x['s']>=0]
  first=max(0,ws[0]['s']-0.25); last=min(dur(v)-0.05,ws[-1]['e']+0.45) if idx<len(prs)-1 else dur(v)-0.02
  segs.append((v,first,last))
  for x in ws: words.append([x['w'],x['s']-first+off,x['e']-first+off])
  off+=last-first
T=off
CUT=float(os.environ.get('CUT','0'))
if CUT: T=min(T,CUT)
words=[w for w in words if w[1]<T]
chunks=[];c=[]
for w in words:
  c.append(w)
  if len(c)==3 or w[0][-1] in '.,:?!': chunks.append(c);c=[]
if c: chunks.append(c)
def ts(t): return f'0:{int(t//60):02d}:{t%60:05.2f}'
ass=['[Script Info]','PlayResX: 1080','PlayResY: 1920','','[V4+ Styles]',
'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
'Style: Cap,Inter Black,78,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,0,0,0,0,100,100,0,0,1,7,3,2,60,60,560,1',
'Style: Tag,Inter,30,&H00FFFFFF,&H00FFFFFF,&H00000000,&H80000000,0,0,0,0,100,100,0,0,1,2,0,9,40,40,40,1',
'Style: End,Inter Black,62,&H00FFFFFF,&H00FFFFFF,&H004F58C0,&H004F58C0,0,0,0,0,100,100,0,0,3,26,0,2,90,90,200,1',
'','[Events]','Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
HL='&H00F07AD6&'  # rosa (BGR)
endA=float(os.environ.get('ENDA',T-3.6))
for i,c in enumerate(chunks):
  a=c[0][1]; b=chunks[i+1][0][1] if i+1<len(chunks) else T
  if a>=endA: break
  b=min(b,endA)
  # one event per word: current word pink
  for k,w in enumerate(c):
    s=w[1]; e=c[k+1][1] if k+1<len(c) else b
    if e<=s: continue
    txt=' '.join((f'{{\\c{HL}}}'+x[0].upper()+'{\\c&HFFFFFF&}') if x is w else x[0].upper() for x in c)
    ass.append(f'Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{txt}')
ass.append(f'Dialogue: 0,{ts(0)},{ts(T)},Tag,,0,0,0,,Vídeo criado com IA')
ass.append(f'Dialogue: 1,{ts(endA)},{ts(T)},End,,0,0,0,,{{\\fad(200,0)}}Curso online · 12x de R$ 15,20\\NToque em Saiba mais')
open(f'{tmp}/e.ass','w').write('\n'.join(ass))
subprocess.run(['python3',f'{D}/bed.py',str(T),f'{tmp}/bed.wav'],check=True)
inp=[];fl=[];n=len(segs)
for i,(v,a,b) in enumerate(segs):
  inp+=['-i',v]
  fl.append(f'[{i}:v]trim={a:.3f}:{b:.3f},setpts=PTS-STARTPTS,scale=1080:1920:flags=lanczos,setsar=1,fps=30[v{i}];[{i}:a]atrim={a:.3f}:{b:.3f},asetpts=PTS-STARTPTS,aresample=44100,aformat=channel_layouts=stereo[a{i}]')
inp+=['-i',f'{tmp}/bed.wav']
fl.append(''.join(f'[v{i}][a{i}]' for i in range(n))+f'concat=n={n}:v=1:a=1[vc][ac];[vc]ass={tmp}/e.ass[vo];[{n}:a]volume=0.08[bd];[ac][bd]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[ao]')
subprocess.run(['ffmpeg','-v','error','-y']+inp+['-filter_complex',';'.join(fl),'-map','[vo]','-map','[ao]','-t',f'{T:.3f}','-c:v','libx264','-preset','medium','-crf','23','-pix_fmt','yuv420p','-c:a','aac','-b:a','160k','-movflags','+faststart',out],check=True)
print('ok',T)
