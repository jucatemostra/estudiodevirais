# Encaixa a voz nova (ElevenLabs) nos tempos da fala original do clipe (boca da apresentadora).
# Divide as duas falas nos mesmos pontos (blocos de N palavras), estica/encolhe cada bloco da voz nova
# com rubberband para durar o mesmo que o bloco original e posiciona no mesmo instante.
# Uso: python3 alinhar_voz.py orig_words.json nova.mp3 saida.wav [palavras_por_bloco]
import json, subprocess, sys, unicodedata, numpy as np
from faster_whisper import WhisperModel

orig = json.load(open(sys.argv[1])); nova, out = sys.argv[2], sys.argv[3]
N = int(sys.argv[4]) if len(sys.argv) > 4 else 2

def norm(w):
    w = unicodedata.normalize('NFD', w.lower()); return ''.join(c for c in w if c.isalnum())

def load(p):
    return np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', p, '-f', 's16le', '-ac', '1', '-ar', '16000', '-']), np.int16).astype(np.float32) / 32768

m = WhisperModel('small', device='cpu', compute_type='int8')
segs, _ = m.transcribe(load(nova), language='pt', word_timestamps=True, initial_prompt=' '.join(w['w'] for w in orig))
new = [{'w': w.word.strip(), 's': w.start, 'e': w.end} for s in segs for w in s.words]
if len(new) < 0.6 * len(orig):
    segs, _ = m.transcribe(load(nova), language='pt', word_timestamps=True)
    new = [{'w': w.word.strip(), 's': w.start, 'e': w.end} for s in segs for w in s.words]
a = [norm(w['w']) for w in orig]; b = [norm(w['w']) for w in new]
print('orig:', ' '.join(a)); print('nova:', ' '.join(b))
# casa palavras iguais em ordem (LCS simples)
import difflib
sm = difflib.SequenceMatcher(a=a, b=b, autojunk=False)
pairs = [(i + k, j + k) for i, j, n in sm.get_matching_blocks() for k in range(n)]
# âncoras a cada N palavras casadas, sempre incluindo pausas de frase
anchors = []
for idx, (i, j) in enumerate(pairs):
    prev_end = idx > 0 and orig[pairs[idx - 1][0]]['w'][-1:] in '.?!'
    if idx == 0 or prev_end or (N > 0 and (idx % N == 0 or orig[i]['w'][-1:] in '.?!,' or orig[i]['s'] - orig[pairs[idx - 1][0]]['e'] > 0.25)):
        anchors.append((i, j))
print(len(pairs), 'palavras casadas de', len(a), '/', len(b), '->', len(anchors), 'blocos')
sr = 44100
total = orig[-1]['e'] + 1.0
buf = np.zeros(int(total * sr) + sr, np.float32)
src = np.frombuffer(subprocess.check_output(['ffmpeg', '-v', 'error', '-i', nova, '-f', 'f32le', '-ac', '1', '-ar', str(sr), '-']), np.float32)
for k, (i, j) in enumerate(anchors):
    ni, nj = anchors[k + 1] if k + 1 < len(anchors) else (len(orig), len(new))
    def mid(L, x, last):  # ponto de corte: meio da pausa entre palavras (sem cortar sílaba)
        if x <= 0: return max(0, L[0]['s'] - 0.05)
        if x >= len(L): return L[-1]['e'] + 0.25
        return min((L[x - 1]['e'] + L[x]['s']) / 2, L[x - 1]['e'] + 0.12) if not last else max((L[x - 1]['e'] + L[x]['s']) / 2, L[x]['s'] - 0.12)
    os_, oe = mid(orig, i, True), mid(orig, ni, False)
    ns, ne = mid(new, j, True), mid(new, nj, False)
    seg = src[int(ns * sr):int(ne * sr)]
    want = (oe - os_)
    tempo = max(0.6, min(1.7, (len(seg) / sr) / want))
    st = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-af', f'rubberband=tempo={tempo:.4f}:transients=smooth', '-f', 'f32le', '-'],
                                      input=seg.tobytes(), capture_output=True, check=True).stdout, np.float32).copy()
    f = min(len(st), int(0.012 * sr))
    if f: st[:f] *= np.linspace(0, 1, f); st[-f:] *= np.linspace(1, 0, f)
    p = int(max(0, os_) * sr); buf[p:p + len(st)] += st[:len(buf) - p]
    print(f'bloco {k}: {" ".join(w["w"] for w in orig[i:ni])} | tempo {tempo:.2f}')
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(sr), '-ac', '1', '-i', '-', '-c:a', 'pcm_s16le', out], input=buf.tobytes(), check=True)
print('OK', out)
