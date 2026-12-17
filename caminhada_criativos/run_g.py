exec(open('/tmp/cr/build/build_g.py').read())
UI=R+'/ui'
plan=[('talk','nf_1',1.5,None),('talk','nf_2',0.8,None),('talk','nf_3',2.4,None),('talk','nf_4',0.3,8.8),('talk','nf_5',1.6,6.9),
 ('clip','nd_cama_perna',1.7,'NA CAMA'),('stack','nd_cama_ponte','musc_cama_ponte',1.5),('clip','nd_cozinha_cadeira',1.7,'NA CADEIRA'),('clip','nd_sala_tv',1.6,'NA SALA'),
 ('phone','nv_calcada',UI+'/rapido.png',1.8),('talk','nf_6',5.6,None),('end',3.0)]
build_g(plan)
