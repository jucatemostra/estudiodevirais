window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: 'port', nome: 'Língua Portuguesa', cor: '#338ced',
  topicos: [
    {
      id: 'crase', nome: 'Crase',
      resumo: `## O que é
- Crase é a fusão da **preposição "a"** com o **artigo feminino "a(s)"** ou com os pronomes **aquele(s), aquela(s), aquilo**.
- Só existe crase quando a palavra anterior **exige a preposição "a"** e a palavra seguinte **aceita o artigo "a"**.
## Truque da troca
- Troque a palavra feminina por uma masculina. Se aparecer **"ao"**, há crase: "Vou **à** escola" → "Vou **ao** colégio".
- Para cidades e lugares: "Vou a ___, volto **da** ___? crase há. Vou a ___, volto **de** ___? crase pra quê?" → "Vou **à** Bahia" / "Vou **a** Curitiba".
## Proibida (nunca use)
- Antes de **verbo**: "Começou **a** chover".
- Antes de **palavra masculina**: "Andar **a** cavalo" (exceção: quando está implícita a expressão "à moda de": "bife **à** milanesa").
- Antes de **pronomes pessoais** e da maioria dos **pronomes de tratamento**: "Entreguei **a** ela", "Requeiro **a** Vossa Excelência".
- Antes de **artigo indefinido "uma"** (exceto em hora: "**à** uma hora").
- Entre **palavras repetidas**: "cara **a** cara", "gota **a** gota".
- Com "a" no singular antes de palavra no plural: "Refiro-me **a** pessoas".
## Obrigatória
- Em **locuções femininas**: às vezes, à noite, à tarde, às pressas, à medida que, à custa de.
- Na **indicação de horas**: "A reunião será **às** 14h".
## Facultativa
- Antes de **pronome possessivo feminino singular**: "Entreguei à/a minha chefe".
- Antes de **nome próprio feminino de pessoa**: "Pedi ajuda à/a Maria".
- Depois de **"até"**: "Foi até à/a praia".
## Casa e terra
- "Casa" (lar) e "terra" (oposta a bordo) sem especificação: sem crase → "Voltei **a** casa cedo".
- Com especificação: crase → "Voltei **à** casa dos meus pais".`,
      cards: [
        { f: 'Por que "Fui à praia" tem crase?', b: 'O verbo "ir" exige a preposição "a" e "praia" aceita o artigo "a". Troque por masculino: "Fui ao clube".' },
        { f: 'Existe crase antes de verbo?', b: 'Nunca. Ex.: "Começou a estudar", "Estou disposto a ajudar".' },
        { f: 'Quais são os 3 casos de crase facultativa?', b: '1) Antes de pronome possessivo feminino singular; 2) antes de nome próprio feminino de pessoa; 3) depois de "até".' },
        { f: '"Vou a Curitiba" ou "Vou à Curitiba"?', b: '"Vou a Curitiba", sem crase, porque "volto DE Curitiba" (sem artigo).' },
        { f: 'Crase na indicação de horas: "Chegou ___ uma hora".', b: '"à uma hora". Em hora exata a crase é obrigatória, mesmo antes de "uma".' },
        { f: '"Cara a cara" leva crase?', b: 'Não. Entre palavras repetidas não há crase.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Assinale a alternativa em que o acento grave indicativo de crase está empregado corretamente.',
          ops: ['Ele começou à estudar cedo.', 'Entreguei o relatório à Vossa Senhoria.', 'Os candidatos chegaram às 7h.', 'Ficaram frente à frente com o diretor.', 'Refiro-me à pessoas educadas.'],
          ans: 2, com: 'Correta a C: na indicação de horas exatas a crase é obrigatória. A: não há crase antes de verbo. B: não há crase antes de pronome de tratamento como Vossa Senhoria. D: não há crase entre palavras repetidas. E: "a" no singular antes de palavra no plural indica só preposição.' },
        { tipo: 'ce', enunc: 'Na frase "O servidor dedicou-se à elaboração do parecer", o emprego do acento grave é obrigatório.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. Quem se dedica, dedica-se A algo (preposição) e "elaboração" aceita o artigo "a". Troque por masculino: "dedicou-se ao estudo".' },
        { tipo: 'me', enunc: 'Em qual das frases o acento grave é FACULTATIVO?',
          ops: ['Dirigiu-se à sala de reuniões.', 'Entreguei o documento à minha chefe.', 'Saiu às pressas do prédio.', 'Fez referência à lei vigente.', 'Estava à espera do resultado.'],
          ans: 1, com: 'Correta a B: antes de pronome possessivo feminino singular ("minha") a crase é facultativa. Nas demais, a crase é obrigatória (A, D: regência + artigo; C, E: locuções femininas).' },
        { tipo: 'ce', enunc: 'Na frase "Voltei à casa depois do expediente", o acento grave está correto, pois "casa" é palavra feminina.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. "Casa" no sentido de lar, sem especificação, não leva artigo: "Voltei a casa". Haveria crase com especificação: "Voltei à casa dos meus pais".' }
      ]
    },
    {
      id: 'concordancia', nome: 'Concordância verbal e nominal',
      resumo: `## Regra geral
- O verbo concorda com o **sujeito** em número e pessoa: "Os candidatos **chegaram**".
- Sujeito composto **antes** do verbo: plural. Sujeito composto **depois** do verbo: plural ou concordância com o núcleo mais próximo.
## Verbos impessoais (ficam no singular)
- **Haver** no sentido de existir, acontecer ou tempo passado: "**Havia** muitos erros", "**Houve** problemas", "**Há** dez anos".
- Em locução, o auxiliar também fica no singular: "**Deve haver** soluções", "**Vai haver** provas".
- **Fazer** indicando tempo: "**Faz** dois anos que estudo".
- Atenção: **existir, ocorrer, acontecer, faltar, bastar** NÃO são impessoais: "**Existem** vagas", "**Faltam** três questões".
## Verbo + "se"
- **Voz passiva sintética** (verbo transitivo direto + se): o verbo concorda com o sujeito → "**Vendem-se** casas" (casas são vendidas).
- **Índice de indeterminação do sujeito** (verbo transitivo indireto ou intransitivo + se): verbo no singular → "**Precisa-se** de técnicos", "**Trata-se** de normas".
## Concordância nominal
- **Anexo, obrigado, mesmo, quite, incluso**: concordam com o nome → "As certidões seguem **anexas**", "Elas disseram **obrigadas**".
- **Menos** e **alerta**: invariáveis → "menos pessoas" (nunca "menas").
- **Meio**: adjetivo varia ("**meia** garrafa"); advérbio não varia ("ela está **meio** cansada").
- **É proibido / é necessário**: sem determinante, invariável ("É **proibido** entrada"); com determinante, concorda ("É **proibida a** entrada").`,
      cards: [
        { f: '"Havia" ou "Haviam" muitos candidatos?', b: '"Havia". Haver no sentido de existir é impessoal e fica no singular.' },
        { f: '"Vende-se" ou "Vendem-se" apartamentos?', b: '"Vendem-se". É voz passiva sintética: apartamentos são vendidos.' },
        { f: '"Precisa-se" ou "Precisam-se" de técnicos?', b: '"Precisa-se". Verbo transitivo indireto + se = índice de indeterminação do sujeito, sempre no singular.' },
        { f: '"Ela está meio" ou "meia cansada"?', b: '"Meio cansada". Aqui "meio" é advérbio (= um pouco) e não varia.' },
        { f: '"Deve haver" ou "Devem haver" soluções?', b: '"Deve haver". O auxiliar acompanha o verbo impessoal e fica no singular.' },
        { f: '"Existe" ou "Existem" vagas?', b: '"Existem". Existir é pessoal e concorda com o sujeito "vagas".' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Assinale a frase que está de acordo com a norma-padrão quanto à concordância verbal.',
          ops: ['Haviam muitas pessoas na fila.', 'Fazem dois anos que estudo para concursos.', 'Existe várias opções de cargos.', 'Alugam-se salas comerciais.', 'Precisam-se de vendedores.'],
          ans: 3, com: 'Correta a D: voz passiva sintética, "salas são alugadas", logo plural. A: "Havia". B: "Faz". C: "Existem". E: "Precisa-se" (índice de indeterminação).' },
        { tipo: 'ce', enunc: 'A frase "Devem haver soluções para o problema" está de acordo com a norma-padrão.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. "Haver" no sentido de existir é impessoal, e o auxiliar também fica no singular: "Deve haver soluções".' },
        { tipo: 'me', enunc: 'Assinale a alternativa correta quanto à concordância nominal.',
          ops: ['Seguem anexo as cópias do contrato.', 'Ela ficou meia preocupada com o resultado.', 'Havia menas pessoas na sala.', 'As certidões seguem anexas ao processo.', 'É proibida entrada de pessoas estranhas.'],
          ans: 3, com: 'Correta a D: "anexo" concorda com o nome. A: "anexas". B: "meio" (advérbio). C: "menos" é invariável. E: "É proibido entrada" ou "É proibida a entrada".' },
        { tipo: 'ce', enunc: 'Em "Trata-se de normas antigas", o verbo deveria estar no plural para concordar com "normas".',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. "Tratar de" é transitivo indireto; o "se" é índice de indeterminação do sujeito e o verbo fica no singular.' }
      ]
    },
    {
      id: 'regencia', nome: 'Regência verbal',
      resumo: `## Os verbos que mais caem
- **Assistir**: no sentido de ver, pede "a" → "Assisti **ao** jogo". No sentido de ajudar, é direto → "O médico assistiu **o** paciente".
- **Aspirar**: desejar, pede "a" → "Aspira **ao** cargo". Respirar, é direto → "Aspirou **o** ar puro".
- **Visar**: objetivar, a gramática tradicional pede "a" → "Visa **ao** cargo". Mirar ou dar visto, é direto → "Visou **o** cheque".
- **Obedecer / desobedecer**: pedem "a" → "Obedeça **às** normas".
- **Preferir**: prefere-se uma coisa **a** outra → "Prefiro estudar **a** trabalhar" (nunca "mais do que" ou "do que").
- **Implicar** (acarretar): direto → "A medida implica **gastos**" (sem "em").
- **Chegar / ir**: pedem "a" na norma-padrão → "Cheguei **ao** trabalho" (e não "no trabalho").
- **Esquecer / lembrar**: sem pronome, diretos → "Esqueci **o** prazo". Com pronome, pedem "de" → "Esqueci-me **do** prazo".
- **Pagar / perdoar**: a coisa é objeto direto, a pessoa é objeto indireto → "Paguei a conta **ao** fornecedor".
- **Namorar**: direto → "Namora **a** vizinha" (sem "com").
## Dica de prova
- Se o verbo pede "a" e o complemento é feminino com artigo, aparece a **crase**: "Obedeceu **às** regras".`,
      cards: [
        { f: '"Assisti o filme" está certo na norma-padrão?', b: 'Não. No sentido de ver, assistir pede "a": "Assisti ao filme".' },
        { f: 'Qual a regência de "preferir"?', b: 'Prefere-se uma coisa A outra: "Prefiro café a chá". Não se usa "mais do que" nem "do que".' },
        { f: '"A medida implica em gastos" está certo?', b: 'Na norma-padrão, não. "Implicar" (acarretar) é direto: "A medida implica gastos".' },
        { f: '"Esqueci do prazo" está certo?', b: 'Não. Sem pronome: "Esqueci o prazo". Com pronome: "Esqueci-me do prazo".' },
        { f: '"Cheguei no trabalho" ou "Cheguei ao trabalho"?', b: '"Cheguei ao trabalho". Na norma-padrão, chegar pede a preposição "a".' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Assinale a frase em que a regência verbal está de acordo com a norma-padrão.',
          ops: ['Prefiro estudar do que trabalhar.', 'Assisti o filme ontem à noite.', 'Os candidatos aspiram ao cargo de técnico.', 'Cheguei na repartição cedo.', 'Ele obedeceu o regulamento.'],
          ans: 2, com: 'Correta a C: aspirar, no sentido de desejar, pede "a". A: "Prefiro estudar a trabalhar". B: "Assisti ao filme". D: "Cheguei à repartição". E: "obedeceu ao regulamento".' },
        { tipo: 'ce', enunc: 'Em "A nova medida implica maiores gastos", a regência do verbo "implicar" está de acordo com a norma-padrão.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. No sentido de acarretar, "implicar" é transitivo direto, sem a preposição "em".' },
        { tipo: 'me', enunc: 'Assinale a frase que apresenta ERRO de regência.',
          ops: ['Esqueci-me do prazo de entrega.', 'Lembrei o compromisso a tempo.', 'Esqueci do prazo de entrega.', 'Paguei ao fornecedor.', 'Perdoei a dívida ao amigo.'],
          ans: 2, com: 'Correta a C (há erro): sem o pronome, "esquecer" é direto: "Esqueci o prazo". As demais seguem a norma-padrão.' }
      ]
    },
    {
      id: 'pontuacao', nome: 'Pontuação',
      resumo: `## Regra de ouro
- **Não** se separa por vírgula o **sujeito do verbo**, nem o **verbo de seus complementos**, na ordem direta.
- Errado: "Os servidores do órgão**,** receberam o aumento."
## Vírgula obrigatória
- Para isolar o **vocativo**: "Maria, traga os documentos."
- Para isolar o **aposto explicativo**: "Brasília, capital do país, foi inaugurada em 1960."
- Para isolar **expressões explicativas**: isto é, ou seja, por exemplo.
- Para isolar **conjunções deslocadas**: "Ele estudou; não foi, porém, aprovado."
- Para marcar a **omissão de um verbo** (zeugma): "Eu prefiro café; ela, chá."
- Para isolar **orações adjetivas explicativas**.
## Adjunto adverbial deslocado
- Longo: vírgula recomendada. Curto: vírgula facultativa → "Ontem(,) ele chegou cedo."
## Restritiva x explicativa (cai muito!)
- "Os alunos **que estudaram** passaram." → só alguns estudaram (restritiva, sem vírgula).
- "Os alunos**, que estudaram,** passaram." → todos estudaram (explicativa, com vírgulas).
- Tirar ou colocar essas vírgulas **muda o sentido**.
## Outros sinais
- **Ponto e vírgula**: separa itens longos de enumeração e orações coordenadas extensas.
- **Dois-pontos**: introduzem enumeração, citação ou explicação.`,
      cards: [
        { f: 'Pode haver vírgula entre sujeito e verbo?', b: 'Não, na ordem direta nunca se separa sujeito e verbo por vírgula.' },
        { f: 'Diferença entre "Os alunos que estudaram passaram" e "Os alunos, que estudaram, passaram"?', b: 'Sem vírgulas (restritiva): só alguns estudaram. Com vírgulas (explicativa): todos estudaram.' },
        { f: 'Qual a vírgula em "Eu prefiro café; ela, chá"?', b: 'Marca a omissão do verbo "prefere" (zeugma).' },
        { f: 'O vocativo deve ser isolado por vírgula?', b: 'Sim, sempre. Ex.: "Senhores, a sessão está aberta."' },
        { f: 'Adjunto adverbial curto deslocado exige vírgula?', b: 'Não, é facultativa: "Ontem(,) ele chegou cedo."' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Assinale a alternativa pontuada de acordo com a norma-padrão.',
          ops: ['Os servidores do órgão, receberam o aumento.', 'Maria, traga os documentos da reunião.', 'O diretor informou, que a reunião foi adiada.', 'Os candidatos aprovados, serão convocados.', 'Ele comprou, livros e cadernos.'],
          ans: 1, com: 'Correta a B: o vocativo "Maria" deve ser isolado por vírgula. A e D separam sujeito e verbo. C separa o verbo de seu complemento. E separa o verbo do objeto.' },
        { tipo: 'ce', enunc: 'No período "Os funcionários, que chegaram atrasados, foram advertidos", a retirada das vírgulas manteria o sentido original.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. Com vírgulas, a oração é explicativa (todos chegaram atrasados). Sem vírgulas, passa a ser restritiva (apenas os que chegaram atrasados foram advertidos).' },
        { tipo: 'me', enunc: 'Em qual frase a vírgula indica a omissão de um verbo?',
          ops: ['Ontem, o diretor viajou.', 'Eu estudei Português; ele, Matemática.', 'João, venha até aqui.', 'Brasília, capital do país, é planejada.', 'Estudou muito, por isso foi aprovado.'],
          ans: 1, com: 'Correta a B: a vírgula substitui o verbo "estudou", omitido (zeugma). A: adjunto adverbial deslocado. C: vocativo. D: aposto. E: separa orações.' }
      ]
    },
    {
      id: 'acentuacao', nome: 'Acentuação (Novo Acordo)',
      resumo: `## Oxítonas (última sílaba forte)
- Acentuam-se as terminadas em **a(s), e(s), o(s), em, ens**: sofá, café, avô, também, parabéns.
## Paroxítonas (penúltima sílaba forte)
- Acentuam-se as terminadas em **l, n, r, x, ps, ã(s), ão(s), i(s), us, um, uns** e **ditongo**: fácil, hífen, caráter, tórax, bíceps, órfã, órgão, júri, vírus, álbum, história.
- **Não** se acentuam as terminadas em **a, e, o, em, ens**: casa, jovem, hifens.
## Proparoxítonas
- **Todas** são acentuadas: lâmpada, público, médico.
## O que mudou com o Acordo
- Caiu o acento dos ditongos abertos **éi** e **ói** nas **paroxítonas**: ideia, assembleia, heroico, jiboia.
- Esse acento **continua** em oxítonas e monossílabos: papéis, herói, dói, céu.
- Caiu o acento de **"eem"** e **"oo"**: leem, veem, creem, deem, voo, enjoo.
- Caiu o **trema**: frequente, linguiça (fica só em nomes estrangeiros, como Müller).
## Acentos diferenciais que ficaram
- **pôr** (verbo) x por (preposição).
- **pôde** (passado) x pode (presente).
- **têm / vêm** (plural) x tem / vem (singular).
- Caíram: para (verbo), pelo, polo, pera.`,
      cards: [
        { f: '"Idéia" ou "ideia"?', b: '"Ideia". Paroxítonas com ditongo aberto "ei" perderam o acento.' },
        { f: '"Papéis" e "herói" perderam o acento?', b: 'Não. O ditongo aberto continua acentuado nas oxítonas e monossílabos.' },
        { f: '"Lêem" ou "leem"? "Vôo" ou "voo"?', b: '"Leem" e "voo". Caiu o acento de "eem" e "oo".' },
        { f: 'Quais acentos diferenciais continuam?', b: 'pôr (verbo), pôde (passado), têm e vêm (plural).' },
        { f: 'Proparoxítonas: quais são acentuadas?', b: 'Todas, sem exceção: público, lâmpada, médico.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Assinale a palavra grafada de acordo com o Novo Acordo Ortográfico.',
          ops: ['idéia', 'vôo', 'heroico', 'lêem', 'freqüente'],
          ans: 2, com: 'Correta a C: "heroico" é paroxítona com ditongo aberto "oi", que perdeu o acento. As formas atuais das demais são: ideia, voo, leem, frequente.' },
        { tipo: 'ce', enunc: 'As palavras "herói" e "papéis" perderam o acento gráfico com o Novo Acordo Ortográfico.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. O acento dos ditongos abertos caiu apenas nas paroxítonas. "Herói" e "papéis" são oxítonas e mantêm o acento.' },
        { tipo: 'me', enunc: 'Complete corretamente: "Eles ___ direito ao benefício e ___ buscá-lo amanhã."',
          ops: ['tem / vem', 'têm / vêm', 'têem / vêem', 'tém / vém', 'teem / veem'],
          ans: 1, com: 'Correta a B: na 3ª pessoa do plural, "ter" e "vir" recebem acento circunflexo: têm, vêm.' }
      ]
    }
  ]
});
