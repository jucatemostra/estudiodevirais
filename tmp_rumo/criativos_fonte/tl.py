import json
def quiz(t0, dur_each=(0.28,0.34)):
    qs=[('q00',329),('q02',521),('q04',521),('q09',521),('q16',521),('q23',521),('q30',521)]
    sc=[];t=t0
    for q,y in qs:
        sc.append(dict(img=q+'_a.png',t0=t,t1=t+dur_each[0]));t+=dur_each[0]
        sc.append(dict(img=q+'_b.png',t0=t,t1=t+dur_each[1],tap=y));t+=dur_each[1]
    return sc,t
def video(hook,hook2,end_tx,chips=None,hook_t=2.4,start_img='00_landing.png'):
    sc=[dict(img=start_img,t0=0,t1=hook_t)]
    q,t=quiz(hook_t);sc+=q
    sc.append(dict(img='calc1.png',t0=t,t1=t+0.6));sc.append(dict(img='calc2.png',t0=t+0.6,t1=t+1.2));t+=1.2
    r0=t;sc.append(dict(img='res_full.png',t0=t,t1=t+4.6,y0=0,y1=440*2,d=1.2));t+=4.6
    sc.append(dict(img='res_full.png',t0=t,t1=t+3.0,y0=440*2,y1=440*2));t1=t+3.0
    heads=[dict(t0=0,t1=hook_t,tx=hook),dict(t0=hook_t,t1=r0,tx=hook2),
           dict(t0=r0,t1=r0+4.6,tx='E vê as profissões que <y>combinam com você</y>'),
           dict(t0=r0+4.6,t1=t1,tx=end_tx)]
    d=dict(scenes=sc,heads=heads,cta=dict(t0=r0+4.6,tx='Teste grátis 👇'),dur=t1)
    if chips:d['chips']=dict(items=chips,t0=0.5,step=0.22,t1=hook_t)
    return d
V={
 'A':video('Fez o ENEM e ainda não sabe <y>qual curso escolher?</y>','Responde <y>38 perguntas</y> rápidas sobre o que você gosta','Descubra seu perfil em <y>10 minutos</y>'),
 'B':video('Se toda segunda-feira dói, talvez seja <y>a profissão errada</y>','Descubra o que <y>combina com o seu jeito</y> de verdade','Teste de perfil profissional em <y>10 minutos</y>'),
 'C':video('Qual profissão combina com o <y>seu jeito?</y>','38 perguntas sobre <y>o que você curte</y> fazer','Descubra o seu em <y>10 minutos</y>',chips=['🤝 Cuidador','🔬 Investigador','🎨 Criativo','🚀 Líder','🔧 Realizador','📋 Organizador'],hook_t=2.8),
}
json.dump(V,open('tl.json','w'),ensure_ascii=False)
for k,v in V.items():print(k,round(v['dur'],2))
