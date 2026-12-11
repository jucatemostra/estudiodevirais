import json,sys,subprocess
k,clip,wj=sys.argv[1],sys.argv[2],sys.argv[3]
W=json.load(open(wj))['words']
for w in W: w['w']=w['w'].strip()
W[0]['w']=W[0]['w'][:1].upper()+W[0]['w'][1:]
T=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',clip]))
# groups of <=3 words, break after punctuation
G=[];a=0
for i,w in enumerate(W):
    if i-a==2 or w['w'][-1] in '.,?!' or i==len(W)-1: G.append([a,i]);a=i+1
# cutaway at last sentence starting with Esse/Faz
cut=None
for i,w in enumerate(W):
    if w['w'].lower().strip('.,?!') in ('esse','faz') and i>0 and W[i-1]['w'][-1] in '.?!': cut=w['s']-0.1
if cut is None: cut=T*0.6
E=T+5.2
shots=[{'t0':cut,'img':'003_q0.png'},{'t0':cut+0.9,'img':'004_q1.png'},{'t0':cut+1.8,'img':'006_q3.png'},{'t0':cut+2.7,'img':'008_mid12.png'}]
shots=[s for s in shots if s['t0']<T-0.3]
shots+= [{'t0':T,'img':'009_q13.png'},{'t0':T+0.8,'img':'010_mid25.png'},{'t0':T+1.6,'img':'013_pronto.png'},{'t0':T+2.5,'img':'res_full.png','scroll':1}]
for s in shots: s['h']=5485 if s['img']=='res_full.png' else 2338
heads=[{'t0':T,'t1':T+2.5,'tx':'Perguntas rápidas,<br><i>em formato de conversa</i>'},{'t0':T+2.5,'t1':E,'tx':'Seu perfil +<br><i>as profissões que combinam</i>'}]
S=dict(talk=T,cut=cut,endt=E,dur=E+2.8,words=W,groups=G,shots=shots,heads=heads)
json.dump(S,open(f'spec_{k}.json','w'),ensure_ascii=False)
print(k,'talk',round(T,2),'cut',round(cut,2),'dur',round(S['dur'],2),' / '.join(' '.join(x['w'] for x in W[a:b+1]) for a,b in G))
