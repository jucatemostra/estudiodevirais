# Monta criativo: apresentadora (Pavo) + B-roll do app + legendas palavra a palavra + cartão final.
# Uso: python3 build.py config.json
import json, subprocess, sys, os
from faster_whisper import WhisperModel

cfg = json.load(open(sys.argv[1]))
W, H = 720, 1280
work = cfg['work']; os.makedirs(work, exist_ok=True)
clip = cfg['clip']

def run(c):
    print(' '.join(c)[:200]); subprocess.run(c, check=True)

# 1. tempos das palavras
wj = f'{work}/words.json'
if not os.path.exists(wj):
    m = WhisperModel('small', device='cpu', compute_type='int8')
    import numpy as np
    a = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', clip, '-f', 's16le', '-ac', '1', '-ar', '16000', '-']), np.int16).astype(np.float32) / 32768
    segs, _ = m.transcribe(a, language='pt', word_timestamps=True, initial_prompt=cfg.get('texto', ''))
    words = [{'w': w.word.strip(), 's': w.start, 'e': w.end} for s in segs for w in s.words]
    json.dump(words, open(wj, 'w'), ensure_ascii=False, indent=0)
words = json.load(open(wj))
for w in words:
    for a, b in cfg.get('fix', {}).items():
        if w['w'] == a: w['w'] = b
speech_end = words[-1]['e'] + 0.35
dur_talk = min(speech_end, float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', clip]).decode()))
end_card = cfg.get('end_card', 3.0)
total = dur_talk + end_card

# 2. legendas ASS: grupos de 3 palavras, palavra atual em verde
def ts(t):
    h = int(t // 3600); m = int(t % 3600 // 60); s = t % 60
    return f'{h}:{m:02d}:{s:05.2f}'
ass = [
 '[Script Info]', 'ScriptType: v4.00+', f'PlayResX: {W}', f'PlayResY: {H}', '',
 '[V4+ Styles]',
 'Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding',
 'Style: Cap,Inter ExtraBold,58,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,5,2,2,50,50,330,1',
 'Style: Top,Inter ExtraBold,46,&H00FFFFFF,&H00FFFFFF,&H00000000,&HB4181C25,1,0,0,0,100,100,0,0,3,14,0,8,60,60,140,1',
 'Style: Tag,Inter SemiBold,22,&H00FFFFFF,&H00FFFFFF,&H00000000,&H96000000,0,0,0,0,100,100,0,0,3,6,0,9,30,30,40,1',
 '', '[Events]', 'Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text']
green = '&H0071BF2F&'  # #2fbf71 em BGR
groups, g = [], []
for w in words:
    g.append(w)
    if len(g) == 3 or w['w'][-1:] in '.?!,':
        groups.append(g); g = []
if g: groups.append(g)
for gi, g in enumerate(groups):
    g_end = groups[gi + 1][0]['s'] if gi + 1 < len(groups) else g[-1]['e'] + 0.3
    for i, w in enumerate(g):
        s = w['s']; e = g[i + 1]['s'] if i + 1 < len(g) else g_end
        txt = ' '.join((('{\\c' + green + '}' + x['w'].upper() + '{\\c&HFFFFFF&}') if j == i else x['w'].upper()) for j, x in enumerate(g))
        for a, b in cfg.get('no_cap', []):
            if s >= a - 0.05 and s < b: break
        else:
            if any(a < e and s < a for a, b in cfg.get('no_cap', [])): e = min(a for a, b in cfg['no_cap'] if a < e and s < a)
            ass.append(f'Dialogue: 0,{ts(s)},{ts(e)},Cap,,0,0,0,,{txt}')
if cfg.get('tag'): ass.append(f"Dialogue: 2,{ts(0)},{ts(dur_talk)},Tag,,0,0,0,,{cfg['tag']}")
for t in cfg.get('tops', []):
    ass.append(f"Dialogue: 1,{ts(t['s'])},{ts(t['e'])},Top,,0,0,0,,{t['txt']}")
open(f'{work}/cap.ass', 'w').write('\n'.join(ass) + '\n')

# 3. vídeo base: apresentadora com trechos de B-roll do app por cima (áudio contínuo)
inputs = ['-i', clip]
fc = [f'[0:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps=30,trim=0:{dur_talk:.3f},setpts=PTS-STARTPTS[base]']
last = 'base'
for k, b in enumerate(cfg.get('broll', [])):
    inputs += ['-ss', str(b['src_start']), '-t', str(b['e'] - b['s']), '-i', b['file']]
    idx = k + 1
    fc.append(f'[{idx}:v]scale={W}:{H}:force_original_aspect_ratio=increase,crop={W}:{H},setsar=1,fps=30,setpts=PTS-STARTPTS+{b["s"]}/TB[b{k}]')
    fc.append(f"[{last}][b{k}]overlay=enable='between(t,{b['s']},{b['e']})':eof_action=pass[v{k}]")
    last = f'v{k}'
fc.append(f"[{last}]ass={work}/cap.ass[vout]")
amap = '0:a'
if cfg.get('audio'):
    inputs += ['-i', cfg['audio']]; amap = f'{len(cfg.get("broll", [])) + 1}:a'
run(['ffmpeg', '-y', '-v', 'error', *inputs, '-filter_complex', ';'.join(fc), '-map', '[vout]', '-map', amap, '-t', f'{dur_talk:.3f}',
     '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-ar', '48000', '-ac', '2', f'{work}/talk.mp4'])

# 4. cartão final (PNG pronto) + música leve
run(['ffmpeg', '-y', '-v', 'error', '-loop', '1', '-t', str(end_card), '-i', cfg['card_png'], '-f', 'lavfi', '-t', str(end_card), '-i', 'anullsrc=r=48000:cl=stereo',
     '-vf', f'scale={W}:{H},fps=30,format=yuv420p,fade=in:st=0:d=0.25', '-c:v', 'libx264', '-crf', '20', '-preset', 'veryfast', '-c:a', 'aac', '-shortest', f'{work}/card.mp4'])
open(f'{work}/list.txt', 'w').write(f"file '{work}/talk.mp4'\nfile '{work}/card.mp4'\n")
run(['ffmpeg', '-y', '-v', 'error', '-f', 'concat', '-safe', '0', '-i', f'{work}/list.txt', '-c', 'copy', f'{work}/joined.mp4'])
music = f'{work}/music.wav'
run(['python3', '/mnt/project-files/afiliado_maquiagem/criativos/fonte/audio.py', f'{total + 0.5:.2f}', music])
run(['ffmpeg', '-y', '-v', 'error', '-i', f'{work}/joined.mp4', '-i', music, '-filter_complex',
     f"[1:a]volume=0.12,afade=out:st={total - 1:.2f}:d=1[m];[0:a][m]amix=inputs=2:duration=first:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11[a]",
     '-map', '0:v', '-map', '[a]', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '160k', cfg['out']])
print('OK', cfg['out'], f'{total:.1f}s')
