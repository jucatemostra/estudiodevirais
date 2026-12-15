window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: 'const', nome: 'Direito Constitucional', cor: '#d28e05',
  topicos: [
    {
      id: 'principios', nome: 'Princípios fundamentais (arts. 1º a 4º)',
      resumo: `## Art. 1º: Fundamentos (SO-CI-DI-VA-PLU)
- **SO**berania; **CI**dadania; **DI**gnidade da pessoa humana; **VA**lores sociais do trabalho e da livre iniciativa; **PLU**ralismo político.
- Parágrafo único: **todo o poder emana do povo**, que o exerce por meio de representantes eleitos ou diretamente.
## Art. 2º: Poderes
- Legislativo, Executivo e Judiciário, **independentes e harmônicos** entre si.
## Art. 3º: Objetivos fundamentais (sempre começam com VERBO)
- **Construir** uma sociedade livre, justa e solidária.
- **Garantir** o desenvolvimento nacional.
- **Erradicar** a pobreza e a marginalização e **reduzir** as desigualdades sociais e regionais.
- **Promover** o bem de todos, sem preconceitos de origem, raça, sexo, cor, idade e quaisquer outras formas de discriminação.
## Art. 4º: Relações internacionais
- Independência nacional; prevalência dos direitos humanos; autodeterminação dos povos; não intervenção; igualdade entre os Estados; defesa da paz; solução pacífica dos conflitos; repúdio ao terrorismo e ao racismo; cooperação entre os povos para o progresso da humanidade; **concessão de asilo político**.
- Parágrafo único: busca da **integração** econômica, política, social e cultural dos povos da **América Latina**.
## Para não confundir
- Forma de Estado: **Federação**. Forma de governo: **República**. Sistema: **presidencialismo**. Regime: **democrático**.`,
      cards: [
        { f: 'Quais são os fundamentos da República (art. 1º)?', b: 'SO-CI-DI-VA-PLU: soberania, cidadania, dignidade da pessoa humana, valores sociais do trabalho e da livre iniciativa, pluralismo político.' },
        { f: 'Como identificar um objetivo fundamental (art. 3º)?', b: 'Começa com verbo: construir, garantir, erradicar/reduzir, promover.' },
        { f: '"Concessão de asilo político" é fundamento, objetivo ou princípio?', b: 'Princípio das relações internacionais (art. 4º).' },
        { f: 'Como a CF qualifica a relação entre os Poderes?', b: 'Independentes e harmônicos entre si (art. 2º).' },
        { f: '"Erradicar a pobreza" é fundamento?', b: 'Não. É objetivo fundamental (art. 3º).' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'De acordo com a Constituição Federal, é FUNDAMENTO da República Federativa do Brasil:',
          ops: ['erradicar a pobreza e a marginalização.', 'o pluralismo político.', 'a defesa da paz.', 'garantir o desenvolvimento nacional.', 'a concessão de asilo político.'],
          ans: 1, com: 'Correta a B: pluralismo político está no art. 1º. A e D são objetivos fundamentais (art. 3º). C e E são princípios das relações internacionais (art. 4º).' },
        { tipo: 'ce', enunc: 'A concessão de asilo político é um dos objetivos fundamentais da República Federativa do Brasil.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. A concessão de asilo político é princípio que rege as relações internacionais (art. 4º, X).' },
        { tipo: 'me', enunc: 'Constitui objetivo fundamental da República Federativa do Brasil:',
          ops: ['a soberania.', 'a dignidade da pessoa humana.', 'reduzir as desigualdades sociais e regionais.', 'a independência nacional.', 'a cidadania.'],
          ans: 2, com: 'Correta a C (art. 3º, III). A, B e E são fundamentos (art. 1º); D é princípio das relações internacionais (art. 4º).' }
      ]
    },
    {
      id: 'direitos', nome: 'Direitos e deveres individuais (art. 5º)',
      resumo: `## Caput
- Garante a brasileiros e estrangeiros residentes no País a inviolabilidade do direito à **vida, liberdade, igualdade, segurança e propriedade**.
## Casa
- A casa é **asilo inviolável**: ninguém nela pode entrar sem consentimento do morador, **salvo**:
- em **flagrante delito**, **desastre** ou para **prestar socorro** (a qualquer hora);
- **durante o dia**, por **determinação judicial**.
## Sigilo
- É inviolável o sigilo da correspondência e das comunicações telegráficas, de dados e telefônicas.
- As **comunicações telefônicas** podem ser interceptadas por **ordem judicial**, para **investigação criminal ou instrução processual penal**.
## Reunião e associação
- **Reunião**: pacífica, sem armas, em locais abertos, **independe de autorização**, mas exige **prévio aviso** à autoridade.
- **Associação**: plena para fins lícitos; **vedada a de caráter paramilitar**; criação **independe de autorização**.
- Dissolução compulsória: só por **decisão judicial transitada em julgado**. Suspensão das atividades: por **decisão judicial** (não exige trânsito).
## Crimes
- **Inafiançáveis e imprescritíveis**: **racismo** e **ação de grupos armados** contra a ordem constitucional e o Estado Democrático.
- **Inafiançáveis e insuscetíveis de graça ou anistia**: **tortura, tráfico** de drogas, **terrorismo** e crimes **hediondos** (3TH).
## Penas proibidas
- De **morte** (salvo guerra declarada), de caráter **perpétuo**, de **trabalhos forçados**, de **banimento** e **cruéis**.
## Prisão civil por dívida
- Só a do **devedor de pensão alimentícia** (a do depositário infiel é ilícita, Súmula Vinculante 25).`,
      cards: [
        { f: 'Quando se pode entrar na casa de alguém sem consentimento?', b: 'Flagrante delito, desastre ou para prestar socorro (a qualquer hora); por ordem judicial, só durante o dia.' },
        { f: 'Quais crimes são imprescritíveis?', b: 'Racismo e ação de grupos armados contra a ordem constitucional e o Estado Democrático.' },
        { f: 'Reunião pacífica precisa de autorização?', b: 'Não. Exige apenas prévio aviso à autoridade competente.' },
        { f: 'Associação pode ser dissolvida sem trânsito em julgado?', b: 'Não. A dissolução compulsória exige decisão judicial transitada em julgado.' },
        { f: 'Quem pode sofrer prisão civil por dívida?', b: 'Apenas o devedor de pensão alimentícia.' },
        { f: 'Quais crimes são insuscetíveis de graça ou anistia?', b: '3TH: tortura, tráfico, terrorismo e hediondos.' }
      ],
      questoes: [
        { tipo: 'ce', enunc: 'Por determinação judicial, é permitido ingressar na casa de alguém, sem o seu consentimento, durante a noite.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. O ingresso por determinação judicial só é permitido durante o dia (art. 5º, XI). À noite, só em flagrante, desastre ou para prestar socorro.' },
        { tipo: 'me', enunc: 'Segundo a Constituição Federal, constitui crime inafiançável e imprescritível:',
          ops: ['a tortura.', 'o tráfico ilícito de entorpecentes.', 'a prática do racismo.', 'o terrorismo.', 'os crimes hediondos.'],
          ans: 2, com: 'Correta a C. São imprescritíveis apenas o racismo e a ação de grupos armados. Tortura, tráfico, terrorismo e hediondos são inafiançáveis e insuscetíveis de graça ou anistia, mas não imprescritíveis.' },
        { tipo: 'me', enunc: 'Sobre o direito de reunião, a Constituição estabelece que:',
          ops: ['depende de autorização prévia da autoridade policial.', 'independe de autorização, exigido prévio aviso à autoridade competente.', 'só pode ocorrer em locais fechados.', 'pode ser realizada com armas, se houver autorização.', 'exige prévia autorização judicial.'],
          ans: 1, com: 'Correta a B (art. 5º, XVI): reunião pacífica, sem armas, em locais abertos ao público, independe de autorização, exigindo apenas prévio aviso.' }
      ]
    },
    {
      id: 'remedios', nome: 'Remédios constitucionais',
      resumo: `## Habeas corpus
- Protege a **liberdade de locomoção** (ir, vir e permanecer) contra ilegalidade ou abuso de poder.
- **Gratuito**. Qualquer pessoa pode impetrar, **sem advogado**, em favor de si ou de outro.
## Habeas data
- Para **conhecer** informações **relativas à pessoa do impetrante** em bancos de dados de entidades governamentais ou de caráter público, ou para **retificá-las**.
- **Gratuito**.
## Mandado de segurança
- Protege **direito líquido e certo** não amparado por habeas corpus ou habeas data, contra ilegalidade ou abuso de poder de **autoridade pública** ou agente de pessoa jurídica no exercício de atribuições do Poder Público.
- **Coletivo**: pode ser impetrado por partido político com representação no Congresso, organização sindical, entidade de classe ou associação legalmente constituída e em funcionamento há pelo menos 1 ano.
## Mandado de injunção
- Quando a **falta de norma regulamentadora** torna inviável o exercício de direitos e liberdades constitucionais.
## Ação popular
- Proposta por **qualquer cidadão** para anular ato **lesivo** ao patrimônio público, à moralidade administrativa, ao meio ambiente e ao patrimônio histórico e cultural.
- O autor fica **isento de custas** e ônus da sucumbência, **salvo má-fé**.`,
      cards: [
        { f: 'Qual remédio protege a liberdade de locomoção?', b: 'Habeas corpus.' },
        { f: 'Qual remédio serve para conhecer ou corrigir dados pessoais em banco de dados público?', b: 'Habeas data.' },
        { f: 'Quando cabe mandado de injunção?', b: 'Quando falta norma regulamentadora e isso torna inviável o exercício de um direito constitucional.' },
        { f: 'Quem pode propor ação popular?', b: 'Qualquer cidadão (pessoa no gozo dos direitos políticos).' },
        { f: 'Precisa de advogado para impetrar habeas corpus?', b: 'Não. Qualquer pessoa pode impetrar, e é gratuito.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Um cidadão deseja ter acesso a informações sobre ele mesmo registradas em um banco de dados de um órgão público. O remédio constitucional adequado é o:',
          ops: ['habeas corpus.', 'mandado de injunção.', 'habeas data.', 'mandado de segurança coletivo.', 'ação popular.'],
          ans: 2, com: 'Correta a C: o habeas data assegura o conhecimento e a retificação de informações relativas à pessoa do impetrante.' },
        { tipo: 'ce', enunc: 'O habeas corpus pode ser impetrado por qualquer pessoa, em seu favor ou de outrem, independentemente de advogado.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. O habeas corpus é gratuito e dispensa a representação por advogado.' },
        { tipo: 'me', enunc: 'É parte legítima para propor ação popular visando anular ato lesivo à moralidade administrativa:',
          ops: ['apenas o Ministério Público.', 'qualquer cidadão.', 'somente partido político com representação no Congresso.', 'apenas associações constituídas há mais de um ano.', 'somente a Defensoria Pública.'],
          ans: 1, com: 'Correta a B (art. 5º, LXXIII): qualquer cidadão é parte legítima para propor ação popular.' }
      ]
    },
    {
      id: 'sociais', nome: 'Direitos sociais e nacionalidade',
      resumo: `## Art. 6º: Direitos sociais
- **Educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados**.
## Art. 7º: Alguns direitos dos trabalhadores
- Salário mínimo; décimo terceiro salário; **férias anuais** com pelo menos **1/3 a mais** do salário.
- Jornada de até **8 horas diárias** e **44 semanais**; turnos ininterruptos de revezamento de **6 horas**.
- Repouso semanal remunerado, **preferencialmente aos domingos**.
- Licença à gestante de **120 dias**; aviso prévio proporcional de, no mínimo, **30 dias**.
- Proibido trabalho noturno, perigoso ou insalubre a **menores de 18** e qualquer trabalho a **menores de 16**, salvo como **aprendiz, a partir de 14**.
## Brasileiros natos (art. 12, I)
- Nascidos no Brasil, **ainda que de pais estrangeiros**, desde que estes não estejam a serviço de seu país.
- Nascidos no estrangeiro, de pai ou mãe brasileiros **a serviço do Brasil**.
- Nascidos no estrangeiro, de pai ou mãe brasileiros, **registrados** em repartição brasileira competente **ou** que venham a residir no Brasil e optem, após a maioridade, pela nacionalidade brasileira.
## Naturalizados (art. 12, II)
- Originários de **países de língua portuguesa**: **1 ano** de residência ininterrupta e idoneidade moral.
- Estrangeiros de qualquer nacionalidade: mais de **15 anos** de residência ininterrupta e sem condenação penal, desde que requeiram.
## Cargos privativos de brasileiro nato (MP3.COM)
- **M**inistro do STF; **P**residente e Vice-Presidente da República; **P**residente da Câmara; **P**residente do Senado; **C**arreira diplomática; **O**ficial das Forças Armadas; **M**inistro de Estado da Defesa.`,
      cards: [
        { f: 'Quais são os direitos sociais do art. 6º?', b: 'Educação, saúde, alimentação, trabalho, moradia, transporte, lazer, segurança, previdência social, proteção à maternidade e à infância, assistência aos desamparados.' },
        { f: 'Quais cargos são privativos de brasileiro nato?', b: 'MP3.COM: Ministro do STF; Presidente e Vice da República, Presidente da Câmara e do Senado; Carreira diplomática; Oficial das Forças Armadas; Ministro da Defesa.' },
        { f: 'Naturalização de originário de país de língua portuguesa: requisitos?', b: '1 ano de residência ininterrupta e idoneidade moral.' },
        { f: 'Jornada de trabalho máxima na CF?', b: '8 horas diárias e 44 semanais.' },
        { f: 'Idade mínima para trabalhar segundo a CF?', b: '16 anos; como aprendiz, a partir de 14.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Segundo a Constituição Federal, é cargo privativo de brasileiro nato o de:',
          ops: ['Senador da República.', 'Ministro do Superior Tribunal de Justiça.', 'Ministro do Supremo Tribunal Federal.', 'Governador de Estado.', 'Deputado Federal.'],
          ans: 2, com: 'Correta a C. Os cargos privativos de nato estão no art. 12, § 3º (MP3.COM). Senador, Deputado e Governador podem ser naturalizados; só os PRESIDENTES da Câmara e do Senado precisam ser natos.' },
        { tipo: 'ce', enunc: 'O transporte está expressamente previsto como direito social no art. 6º da Constituição Federal.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. O transporte foi incluído no rol de direitos sociais do art. 6º pela Emenda Constitucional nº 90/2015.' },
        { tipo: 'me', enunc: 'Para os originários de países de língua portuguesa, a Constituição exige, para a naturalização:',
          ops: ['residência por 15 anos ininterruptos.', 'residência por 4 anos e domínio do idioma.', 'residência por 1 ano ininterrupto e idoneidade moral.', 'apenas o pedido formal ao Ministério da Justiça.', 'residência por 2 anos e ausência de condenação.'],
          ans: 2, com: 'Correta a C (art. 12, II, "a"): residência por um ano ininterrupto e idoneidade moral.' }
      ]
    },
    {
      id: 'adm_publica', nome: 'Administração Pública (arts. 37 a 41)',
      resumo: `## Princípios expressos (LIMPE)
- **L**egalidade, **I**mpessoalidade, **M**oralidade, **P**ublicidade e **E**ficiência (esta incluída pela EC 19/1998).
- Valem para a administração **direta e indireta** de **todos os Poderes** e de **todos os entes** (União, Estados, DF e Municípios).
## Acesso e concurso
- Cargos, empregos e funções acessíveis a **brasileiros** que preencham os requisitos e a **estrangeiros, na forma da lei**.
- Investidura depende de **concurso público** de provas ou de provas e títulos, exceto cargos em comissão de livre nomeação e exoneração.
- Validade do concurso: **até 2 anos, prorrogável uma vez, por igual período**.
## Confiança
- **Funções de confiança**: exclusivamente por servidores ocupantes de **cargo efetivo**.
- **Cargos em comissão**: preenchidos por servidores de carreira nos percentuais mínimos da lei; só para **direção, chefia e assessoramento**.
## Acumulação de cargos (com compatibilidade de horários)
- **Dois cargos de professor**.
- **Um de professor + um técnico ou científico**.
- **Dois de profissionais de saúde**, com profissões regulamentadas.
## Responsabilidade do Estado (§ 6º)
- Pessoas jurídicas de **direito público** e de **direito privado prestadoras de serviço público** respondem **objetivamente** pelos danos que seus agentes causarem a terceiros.
- Há **direito de regresso** contra o agente nos casos de **dolo ou culpa**.
## Estabilidade (art. 41)
- Após **3 anos de efetivo exercício**, para servidores nomeados para cargo efetivo em virtude de concurso.
- Exige **avaliação especial de desempenho** por comissão.`,
      cards: [
        { f: 'Quais são os princípios expressos do art. 37?', b: 'LIMPE: legalidade, impessoalidade, moralidade, publicidade e eficiência.' },
        { f: 'Qual o prazo de validade do concurso público?', b: 'Até 2 anos, prorrogável uma vez por igual período.' },
        { f: 'Funções de confiança podem ser ocupadas por quem não tem cargo efetivo?', b: 'Não. São exclusivas de servidores ocupantes de cargo efetivo.' },
        { f: 'Quando o servidor adquire estabilidade?', b: 'Após 3 anos de efetivo exercício, com avaliação especial de desempenho.' },
        { f: 'A responsabilidade do Estado é objetiva ou subjetiva? E a do agente?', b: 'Do Estado: objetiva. Do agente (ação de regresso): só com dolo ou culpa.' },
        { f: 'Quais acumulações de cargos são permitidas?', b: '2 de professor; 1 professor + 1 técnico/científico; 2 de saúde com profissão regulamentada. Sempre com compatibilidade de horários.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'De acordo com a Constituição Federal, o prazo de validade do concurso público será de:',
          ops: ['1 ano, prorrogável uma vez por igual período.', 'até 2 anos, prorrogável uma vez por igual período.', '2 anos, prorrogável por até 4 anos.', 'até 4 anos, improrrogável.', '3 anos, prorrogável uma vez por 1 ano.'],
          ans: 1, com: 'Correta a B (art. 37, III).' },
        { tipo: 'ce', enunc: 'As funções de confiança podem ser exercidas por pessoas sem vínculo efetivo com a Administração.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. As funções de confiança são exercidas exclusivamente por servidores ocupantes de cargo efetivo (art. 37, V). Quem pode ser de fora são os cargos em comissão, respeitados os percentuais mínimos.' },
        { tipo: 'me', enunc: 'Havendo compatibilidade de horários, a Constituição permite a acumulação remunerada de:',
          ops: ['dois cargos técnicos.', 'dois cargos de professor.', 'um cargo administrativo e um técnico.', 'três cargos de profissionais de saúde.', 'um cargo de juiz e um administrativo.'],
          ans: 1, com: 'Correta a B (art. 37, XVI, "a"). As exceções são: dois de professor; um de professor com outro técnico ou científico; dois de profissionais de saúde com profissões regulamentadas.' },
        { tipo: 'ce', enunc: 'Uma empresa privada concessionária de transporte público responde objetivamente pelos danos que seus empregados, nessa qualidade, causarem a terceiros.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. O art. 37, § 6º, alcança também as pessoas jurídicas de direito privado prestadoras de serviço público.' }
      ]
    }
  ]
});
