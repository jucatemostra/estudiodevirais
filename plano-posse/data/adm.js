window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: 'adm', nome: 'Direito Administrativo', cor: '#e24d8b',
  topicos: [
    {
      id: 'organizacao', nome: 'Organização administrativa',
      resumo: `## Desconcentração x descentralização
- **Desconcentração**: distribuição **interna** de competências, dentro da **mesma pessoa jurídica** (cria **órgãos**). Há hierarquia.
- **Descentralização**: transfere a atividade para **outra pessoa** (jurídica ou física). Não há hierarquia, há controle (tutela/supervisão).
## Administração direta
- Entes políticos (**União, Estados, DF e Municípios**) e seus **órgãos** (ministérios, secretarias).
- **Órgãos não têm personalidade jurídica**.
## Administração indireta
- **Autarquias**: pessoa jurídica de **direito público**, **criada por lei específica**, para atividades típicas de Estado. Ex.: **INSS**, Banco Central, universidades federais.
- **Fundações públicas**: patrimônio personalizado para fins sociais. Ex.: IBGE.
- **Empresas públicas**: **direito privado**, capital **100% público**, **qualquer forma societária**. Ex.: Caixa, Correios.
- **Sociedades de economia mista**: **direito privado**, capital **público e privado** com **controle público**, sempre **S.A.** Ex.: Banco do Brasil, Petrobras.
## Criação (art. 37, XIX, CF)
- Autarquia: **criada** por lei específica.
- Empresa pública, sociedade de economia mista e fundação: lei específica **autoriza** a criação.
## Agências reguladoras
- São **autarquias em regime especial** (mais autonomia, dirigentes com mandato). Ex.: Anatel, Aneel.`,
      cards: [
        { f: 'Desconcentração x descentralização?', b: 'Desconcentração: dentro da mesma pessoa jurídica (cria órgãos). Descentralização: transfere para outra pessoa.' },
        { f: 'Qual a natureza jurídica do INSS?', b: 'Autarquia federal (pessoa jurídica de direito público).' },
        { f: 'Órgão público tem personalidade jurídica?', b: 'Não.' },
        { f: 'Sociedade de economia mista: forma societária?', b: 'Sempre sociedade anônima (S.A.), com controle acionário público.' },
        { f: 'Autarquia é criada ou autorizada por lei?', b: 'Criada diretamente por lei específica.' },
        { f: 'Empresa pública pode ter qualquer forma societária?', b: 'Sim, e seu capital é 100% público.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'O Instituto Nacional do Seguro Social (INSS) integra a administração indireta federal na forma de:',
          ops: ['empresa pública.', 'sociedade de economia mista.', 'autarquia.', 'fundação privada.', 'órgão da administração direta.'],
          ans: 2, com: 'Correta a C: o INSS é autarquia federal, pessoa jurídica de direito público.' },
        { tipo: 'ce', enunc: 'Os órgãos públicos, como os ministérios, possuem personalidade jurídica própria.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. Órgãos são frutos da desconcentração e não têm personalidade jurídica; integram a pessoa jurídica a que pertencem.' },
        { tipo: 'me', enunc: 'A entidade de direito privado, com capital público e privado, controle acionário do poder público e forma obrigatória de sociedade anônima, é a:',
          ops: ['autarquia.', 'empresa pública.', 'sociedade de economia mista.', 'fundação pública.', 'agência reguladora.'],
          ans: 2, com: 'Correta a C. A empresa pública tem capital 100% público e pode adotar qualquer forma societária.' }
      ]
    },
    {
      id: 'atos', nome: 'Atos administrativos',
      resumo: `## Elementos (requisitos): CO-FI-FO-M-OB
- **Competência**, **Finalidade** e **Forma**: em regra **vinculados**.
- **Motivo** e **Objeto**: podem ser **discricionários** (são o "mérito" do ato).
## Atributos (PATI)
- **P**resunção de legitimidade e veracidade (o ato se presume válido até prova em contrário).
- **A**utoexecutoriedade (a Administração executa sem precisar do Judiciário).
- **T**ipicidade (o ato corresponde a figura prevista em lei).
- **I**mperatividade (impõe obrigações independentemente da concordância do particular).
## Extinção
- **Anulação**: ato **ilegal**. Feita pela **Administração ou pelo Judiciário**. Efeitos **ex tunc** (retroagem).
- **Revogação**: ato **legal**, mas **inconveniente ou inoportuno**. Só pela **Administração** (o Judiciário só revoga os próprios atos administrativos). Efeitos **ex nunc** (não retroagem).
- Súmula 473 do STF: a Administração pode anular seus atos ilegais e revogá-los por conveniência ou oportunidade.
- **Cassação**: o beneficiário descumpre as condições. **Caducidade**: lei nova torna o ato incompatível. **Contraposição**: ato posterior com efeitos opostos.
## Convalidação
- Corrige vícios **sanáveis**: de **competência** (não exclusiva) e de **forma** (não essencial).
## Motivo x motivação
- **Motivo**: situação de fato e de direito que justifica o ato. **Motivação**: a exposição escrita dos motivos.
- **Teoria dos motivos determinantes**: se o motivo declarado for falso, o ato é inválido, mesmo que não precisasse ser motivado.`,
      cards: [
        { f: 'Quais são os elementos do ato administrativo?', b: 'Competência, finalidade, forma, motivo e objeto (CO-FI-FO-M-OB).' },
        { f: 'Quais são os atributos do ato administrativo?', b: 'PATI: presunção de legitimidade, autoexecutoriedade, tipicidade e imperatividade.' },
        { f: 'Anulação x revogação: motivo e efeitos?', b: 'Anulação: ilegalidade, efeitos ex tunc. Revogação: conveniência e oportunidade, efeitos ex nunc.' },
        { f: 'O Judiciário pode revogar atos do Executivo?', b: 'Não. Pode anulá-los por ilegalidade; revogar, só a própria Administração.' },
        { f: 'Quais vícios admitem convalidação?', b: 'Competência (não exclusiva) e forma (não essencial).' },
        { f: 'O que diz a teoria dos motivos determinantes?', b: 'O motivo declarado vincula o ato: se for falso, o ato é inválido.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'A extinção de um ato administrativo válido por razões de conveniência e oportunidade, com efeitos a partir de então, denomina-se:',
          ops: ['anulação.', 'cassação.', 'revogação.', 'caducidade.', 'convalidação.'],
          ans: 2, com: 'Correta a C: revogação incide sobre ato legal, por mérito, com efeitos ex nunc.' },
        { tipo: 'ce', enunc: 'O Poder Judiciário pode revogar atos administrativos praticados pelo Poder Executivo, quando os considerar inoportunos.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. O Judiciário controla a legalidade (pode anular), mas não o mérito; a revogação cabe somente à Administração que praticou o ato.' },
        { tipo: 'me', enunc: 'São elementos do ato administrativo considerados, em regra, vinculados:',
          ops: ['motivo, objeto e forma.', 'competência, finalidade e forma.', 'finalidade, motivo e objeto.', 'competência, motivo e objeto.', 'forma, objeto e finalidade.'],
          ans: 1, com: 'Correta a B. Motivo e objeto podem ser discricionários e formam o mérito administrativo.' }
      ]
    },
    {
      id: 'poderes', nome: 'Poderes administrativos',
      resumo: `## Os poderes
- **Vinculado**: a lei define tudo; não há margem de escolha.
- **Discricionário**: há margem de **conveniência e oportunidade**, sempre dentro da lei.
- **Hierárquico**: organizar, dar ordens, fiscalizar, **delegar e avocar** competências e rever atos dos subordinados. É **interno**.
- **Disciplinar**: **apurar infrações e punir** servidores e particulares com **vínculo especial** com a Administração (ex.: empresa contratada).
- **Regulamentar (normativo)**: editar decretos e regulamentos para a **fiel execução da lei**. Não pode **inovar** criando direitos ou obrigações.
- **De polícia**: **limita** a liberdade e a propriedade em favor do interesse público. Ex.: vigilância sanitária, fiscalização de trânsito, alvarás.
## Poder de polícia
- Ciclo: **ordem, consentimento, fiscalização e sanção**.
- Atributos: **discricionariedade, autoexecutoriedade e coercibilidade**.
## Abuso de poder
- **Excesso de poder**: o agente vai **além da sua competência** (vício de competência).
- **Desvio de poder (de finalidade)**: o agente atua dentro da competência, mas com **finalidade diversa** do interesse público.
## O que NÃO pode ser delegado (Lei 9.784/99, art. 13)
- **Edição de atos normativos**, **decisão de recursos administrativos** e **matérias de competência exclusiva** (CE-NO-RE).`,
      cards: [
        { f: 'Interditar um restaurante sem higiene é exercício de qual poder?', b: 'Poder de polícia.' },
        { f: 'Excesso x desvio de poder?', b: 'Excesso: vai além da competência. Desvio: atua com finalidade diversa do interesse público.' },
        { f: 'O que não pode ser delegado segundo a Lei 9.784?', b: 'Atos normativos, decisão de recursos administrativos e competência exclusiva.' },
        { f: 'Punir empresa contratada por descumprir contrato: qual poder?', b: 'Poder disciplinar (vínculo especial com a Administração).' },
        { f: 'O decreto regulamentar pode criar obrigações não previstas em lei?', b: 'Não. Serve à fiel execução da lei, sem inovar.' },
        { f: 'Quais os atributos do poder de polícia?', b: 'Discricionariedade, autoexecutoriedade e coercibilidade.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'A interdição de um estabelecimento comercial pela vigilância sanitária, por falta de condições de higiene, é manifestação do poder:',
          ops: ['hierárquico.', 'disciplinar.', 'regulamentar.', 'de polícia.', 'vinculado.'],
          ans: 3, com: 'Correta a D: o poder de polícia limita a liberdade e a propriedade do particular em favor do interesse público.' },
        { tipo: 'ce', enunc: 'Ocorre desvio de poder quando o agente público atua fora dos limites de sua competência.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. Atuar fora da competência é excesso de poder. Desvio de poder (ou de finalidade) é atuar dentro da competência, mas visando fim diverso do interesse público.' },
        { tipo: 'me', enunc: 'Segundo a Lei 9.784/1999, NÃO pode ser objeto de delegação:',
          ops: ['a assinatura de ofícios.', 'a decisão de recursos administrativos.', 'a instrução de processos.', 'a fiscalização de contratos.', 'a emissão de certidões.'],
          ans: 1, com: 'Correta a B (art. 13): não podem ser delegados a edição de atos normativos, a decisão de recursos administrativos e as matérias de competência exclusiva.' }
      ]
    },
    {
      id: 'licitacoes', nome: 'Licitações (Lei 14.133/2021)',
      resumo: `## Modalidades (art. 28)
- **Pregão**: bens e serviços **comuns** (inclusive serviços comuns de engenharia). Critério: menor preço ou maior desconto.
- **Concorrência**: bens e serviços **especiais** e obras e serviços **comuns e especiais de engenharia**.
- **Concurso**: escolha de **trabalho técnico, científico ou artístico**, com prêmio ou remuneração ao vencedor.
- **Leilão**: **alienação** de bens imóveis ou de bens móveis inservíveis ou legalmente apreendidos, a quem oferecer o **maior lance**.
- **Diálogo competitivo**: contratações de **inovação**, com diálogos com licitantes previamente selecionados.
- **Tomada de preços e convite deixaram de existir** na nova lei.
## Critérios de julgamento
- Menor preço; maior desconto; melhor técnica ou conteúdo artístico; técnica e preço; **maior lance** (leilão); maior retorno econômico.
## Fases (art. 17), em regra nesta ordem
- Preparatória → divulgação do edital → apresentação de propostas e lances → **julgamento** → **habilitação** → recursal → homologação.
- Regra: o **julgamento vem antes da habilitação**.
## Contratação direta
- **Inexigibilidade**: a competição é **inviável**. Ex.: fornecedor **exclusivo**, artista consagrado pela crítica ou opinião pública.
- **Dispensa**: a competição seria possível, mas a lei permite não licitar. Ex.: **baixo valor**, **emergência** ou calamidade.
- Atenção: os **valores** de dispensa são **atualizados todo ano** por decreto; confira sempre o edital e o decreto vigente.`,
      cards: [
        { f: 'Quais são as 5 modalidades da Lei 14.133?', b: 'Pregão, concorrência, concurso, leilão e diálogo competitivo.' },
        { f: 'Quais modalidades deixaram de existir com a Lei 14.133?', b: 'Tomada de preços e convite.' },
        { f: 'Pregão serve para quê?', b: 'Aquisição de bens e serviços comuns (inclusive serviços comuns de engenharia).' },
        { f: 'Inexigibilidade x dispensa?', b: 'Inexigibilidade: competição inviável. Dispensa: competição possível, mas a lei permite não licitar.' },
        { f: 'Na regra da Lei 14.133, o que vem primeiro: julgamento ou habilitação?', b: 'Julgamento; a habilitação vem depois.' },
        { f: 'Qual modalidade para vender bens móveis inservíveis?', b: 'Leilão, com critério de maior lance.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'NÃO é modalidade de licitação prevista na Lei 14.133/2021:',
          ops: ['pregão.', 'concorrência.', 'tomada de preços.', 'leilão.', 'diálogo competitivo.'],
          ans: 2, com: 'Correta a C: a tomada de preços (e o convite) não existem na Lei 14.133/2021. As modalidades são pregão, concorrência, concurso, leilão e diálogo competitivo.' },
        { tipo: 'ce', enunc: 'Na Lei 14.133/2021, a contratação de fornecedor exclusivo, quando inviável a competição, é hipótese de inexigibilidade de licitação.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. Fornecedor exclusivo é exemplo clássico de inviabilidade de competição, logo inexigibilidade (art. 74).' },
        { tipo: 'me', enunc: 'A modalidade de licitação utilizada para a alienação de bens móveis inservíveis, a quem oferecer o maior lance, é o:',
          ops: ['concurso.', 'pregão.', 'leilão.', 'diálogo competitivo.', 'concorrência.'],
          ans: 2, com: 'Correta a C: o leilão serve à alienação de bens, com critério de maior lance.' }
      ]
    },
    {
      id: 'processo', nome: 'Processo administrativo (Lei 9.784/1999)',
      resumo: `## Prazos que mais caem
- **5 dias**: prazo geral para os atos do processo, quando não houver prazo específico.
- **3 dias úteis**: antecedência mínima da **intimação** para comparecimento.
- **10 dias**: prazo para **interpor recurso**, contado da ciência ou divulgação oficial da decisão.
- **5 dias**: prazo para a autoridade **reconsiderar** a decisão antes de encaminhar o recurso à superior.
- **30 dias**: prazo para **decidir** após concluída a instrução (prorrogável por igual período, motivadamente) e para decidir o recurso.
- **5 anos**: prazo **decadencial** para a Administração **anular** atos que geraram efeitos favoráveis aos destinatários, **salvo comprovada má-fé**.
## Recurso
- É dirigido à **autoridade que proferiu a decisão**, que, se não reconsiderar em 5 dias, encaminha à autoridade superior.
- Tramita por **no máximo 3 instâncias** administrativas, salvo disposição legal diversa.
- Em regra, **não tem efeito suspensivo**.
## Impedimento e suspeição
- **Impedido**: tem interesse direto ou indireto na matéria, participou como perito/testemunha/representante, ou está em litígio com o interessado.
- **Suspeito**: amizade íntima ou inimizade notória com o interessado.`,
      cards: [
        { f: 'Prazo para recurso na Lei 9.784?', b: '10 dias, contados da ciência ou divulgação oficial da decisão.' },
        { f: 'Prazo para a autoridade reconsiderar antes de encaminhar o recurso?', b: '5 dias.' },
        { f: 'Máximo de instâncias administrativas?', b: '3 instâncias, salvo disposição legal diversa.' },
        { f: 'Prazo para anular ato que favoreceu o destinatário?', b: '5 anos (decadência), salvo comprovada má-fé.' },
        { f: 'Antecedência mínima da intimação para comparecimento?', b: '3 dias úteis.' },
        { f: 'Prazo geral dos atos quando a lei não fixa outro?', b: '5 dias.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Salvo disposição legal específica, o prazo para interposição de recurso administrativo, segundo a Lei 9.784/1999, é de:',
          ops: ['5 dias.', '10 dias.', '15 dias.', '30 dias.', '3 dias úteis.'],
          ans: 1, com: 'Correta a B (art. 59).' },
        { tipo: 'ce', enunc: 'O recurso administrativo tramitará no máximo por três instâncias administrativas, salvo disposição legal diversa.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. É a literalidade do art. 57 da Lei 9.784/1999.' },
        { tipo: 'me', enunc: 'O direito da Administração de anular os atos administrativos de que decorram efeitos favoráveis para os destinatários decai em:',
          ops: ['2 anos, em qualquer caso.', '5 anos, salvo comprovada má-fé.', '10 anos, salvo comprovada má-fé.', '5 anos, inclusive em caso de má-fé.', 'nunca, pois atos ilegais não geram direitos.'],
          ans: 1, com: 'Correta a B (art. 54): cinco anos, contados da data em que foram praticados, salvo comprovada má-fé.' }
      ]
    }
  ]
});
