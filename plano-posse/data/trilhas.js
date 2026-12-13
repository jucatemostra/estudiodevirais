// Trilhas por área. trilha: lista de concursos em que a matéria aparece.
(function () {
  const qs = list => list.map(r => r[0] === 'ce'
    ? { tipo: 'ce', enunc: r[1], ops: ['Certo', 'Errado'], ans: r[2] ? 0 : 1, com: r[3] }
    : { tipo: 'me', enunc: r[1], ops: r[2], ans: r[3], com: r[4] });
  const cs = list => list.map(([f, b]) => ({ f, b }));
  window.CONTENT = window.CONTENT || [];

  /* ======================= ÉTICA (todas as áreas) ======================= */
  window.CONTENT.push({
    id: 'etica', nome: 'Ética no Serviço Público', cor: '#9887ef', trilha: ['tribunais', 'inss', 'policial', 'prefeitura', 'geral'],
    topicos: [
      {
        id: 'codigo', nome: 'Código de Ética (Decreto 1.171/1994)',
        resumo: `## O que é
- É o **Código de Ética Profissional do Servidor Público Civil do Poder Executivo Federal**. Muitos órgãos e bancas usam o texto como base de ética.
- Para o Código, servidor é **todo aquele que presta serviço** ao Estado, de natureza **permanente, temporária ou excepcional**, **ainda que sem remuneração**.
## Regras deontológicas (frases que caem literalmente)
- A **moralidade** não se limita à distinção entre o bem e o mal: o fim é sempre o **bem comum**.
- A remuneração do servidor é custeada pelos **tributos pagos por todos**, até por ele próprio.
- **Toda pessoa tem direito à verdade**: o servidor não pode omiti-la ou falseá-la, ainda que contrária aos interesses da Administração.
- Deixar o cidadão à espera, permitindo **longas filas**, é atitude antiética e causa **grave dano moral** aos usuários.
- A **publicidade** de atos administrativos é requisito de **eficácia e moralidade**.
## Deveres (exemplos)
- Ser **assíduo e frequente**; ser **cortês** e tratar todos com urbanidade; ser **probo, reto, leal e justo**.
- Comunicar **imediatamente** aos superiores atos contrários ao interesse público.
- Manter-se **atualizado** com as normas do serviço.
## Vedações (exemplos)
- Usar o cargo para obter **favorecimento** para si ou para outrem.
- **Pleitear ou receber** presente, gratificação, comissão ou vantagem para cumprir sua missão.
- Ser **conivente** com erro ou infração ao Código.
- Usar artifícios para **procrastinar** ou dificultar o exercício de direito.
- **Retirar documentos** da repartição sem autorização.
## Comissões de Ética e pena
- Todo órgão do Executivo federal deve ter uma **Comissão de Ética**.
- A pena aplicável pela Comissão é a de **censura**, com fundamentação e ciência do faltoso.`,
        cards: cs([
          ['Qual a única pena que a Comissão de Ética aplica pelo Decreto 1.171/94?', 'Censura.'],
          ['Para o Código de Ética, quem não recebe remuneração pode ser considerado servidor?', 'Sim. Basta prestar serviço ao Estado, mesmo temporário, excepcional ou sem retribuição.'],
          ['O servidor pode omitir a verdade para proteger a Administração?', 'Não. Toda pessoa tem direito à verdade, ainda que contrária à Administração.'],
          ['Permitir longas filas é só falta de cortesia?', 'Não. O Código diz que é atitude antiética e grave dano moral aos usuários.'],
          ['Quem custeia a remuneração do servidor, segundo o Código?', 'Os tributos pagos por todos, inclusive pelo próprio servidor.']
        ]),
        questoes: qs([
          ['ce', 'Segundo o Decreto 1.171/1994, a pena aplicável ao servidor pela Comissão de Ética é a de censura.', true, 'Certo. Inciso XXII do Código.'],
          ['ce', 'A Comissão de Ética pode aplicar pena de demissão ao servidor que viola o Código.', false, 'Errado. A Comissão aplica apenas censura. Demissão é penalidade disciplinar de outra natureza (ex.: Lei 8.112).'],
          ['ce', 'Para fins do Código de Ética, considera-se servidor público inclusive quem presta serviço de natureza temporária e sem retribuição financeira.', true, 'Certo.'],
          ['ce', 'O servidor pode omitir a verdade quando ela for contrária aos interesses da Administração Pública.', false, 'Errado. Toda pessoa tem direito à verdade; o servidor não pode omiti-la ou falseá-la.'],
          ['ce', 'A publicidade de qualquer ato administrativo constitui requisito de eficácia e moralidade, ensejando sua omissão comprometimento ético.', true, 'Certo.'],
          ['ce', 'É vedado ao servidor receber presente ou vantagem de qualquer espécie para o cumprimento de sua missão.', true, 'Certo.'],
          ['ce', 'A formação de longas filas por demora do servidor configura apenas falta de cortesia, sem repercussão ética.', false, 'Errado. O Código considera atitude antiética e grave dano moral aos usuários.'],
          ['me', 'Segundo o Código de Ética, a moralidade da Administração Pública:', ['limita-se à distinção entre o bem e o mal', 'deve ter como fim sempre o bem comum', 'aplica-se só fora do horário de trabalho', 'depende da vontade do superior', 'substitui o princípio da legalidade'], 1, 'Correta a B.'],
          ['me', 'É dever do servidor, segundo o Decreto 1.171/1994:', ['retirar documentos da repartição quando necessário', 'ser assíduo e frequente ao serviço', 'favorecer amigos quando a lei for omissa', 'receber gratificações de usuários satisfeitos', 'procrastinar pedidos complexos'], 1, 'Correta a B. As demais são vedações.'],
          ['me', 'Constitui vedação ao servidor, segundo o Código de Ética:', ['tratar com cortesia os usuários', 'comunicar irregularidades aos superiores', 'ser conivente com erro ou infração ao Código', 'manter-se atualizado com as normas', 'zelar pelo patrimônio público'], 2, 'Correta a C.'],
          ['ce', 'O Código determina que cada órgão do Poder Executivo federal crie uma Comissão de Ética.', true, 'Certo.'],
          ['ce', 'A remuneração do servidor é custeada pelos tributos pagos direta ou indiretamente por todos, até por ele próprio.', true, 'Certo. Frase literal do Código.']
        ])
      },
      {
        id: 'improbidade', nome: 'Improbidade administrativa (Lei 8.429/1992)',
        resumo: `## Base constitucional (art. 37, § 4º)
- Atos de improbidade importam **suspensão dos direitos políticos**, **perda da função pública**, **indisponibilidade dos bens** e **ressarcimento ao erário**, sem prejuízo da ação penal.
## Depois da Lei 14.230/2021
- Só há improbidade com **dolo** (vontade livre e consciente de alcançar o resultado ilícito). **Não existe mais improbidade culposa.**
- Mero exercício da função ou divergência de interpretação da lei, sem dolo, **não** é improbidade.
## Os três tipos
- **Enriquecimento ilícito (art. 9º)**: auferir vantagem patrimonial indevida em razão do cargo. Ex.: receber propina, usar bem público em proveito próprio.
- **Lesão ao erário (art. 10)**: ação ou omissão dolosa que causa **perda patrimonial** ao poder público. Ex.: frustrar licitação, facilitar desvio de verbas.
- **Atentado aos princípios (art. 11)**: condutas listadas na lei que violam honestidade, imparcialidade e legalidade. Ex.: revelar segredo funcional, deixar de prestar contas, nepotismo.
## Sanções em resumo
- Enriquecimento ilícito: as mais graves (inclui suspensão de direitos políticos **até 14 anos**).
- Lesão ao erário: suspensão de direitos políticos **até 12 anos**.
- Atentado aos princípios: **multa** e proibição de contratar, sem suspensão de direitos políticos.
## Prescrição
- A ação prescreve em **8 anos**, em regra contados da ocorrência do fato.`,
        cards: cs([
          ['Existe improbidade culposa depois da Lei 14.230/2021?', 'Não. Todos os tipos exigem dolo.'],
          ['Quais os três tipos de improbidade?', 'Enriquecimento ilícito (art. 9º), lesão ao erário (art. 10) e atentado aos princípios (art. 11).'],
          ['Quais as consequências previstas no art. 37, § 4º, da CF?', 'Suspensão dos direitos políticos, perda da função, indisponibilidade dos bens e ressarcimento ao erário.'],
          ['Receber propina para liberar um alvará é qual tipo?', 'Enriquecimento ilícito (art. 9º).'],
          ['Prazo prescricional da ação de improbidade?', '8 anos, em regra contados do fato.']
        ]),
        questoes: qs([
          ['ce', 'Após a Lei 14.230/2021, os atos de improbidade administrativa exigem a comprovação de dolo.', true, 'Certo. A modalidade culposa foi extinta.'],
          ['ce', 'O servidor que, por mera negligência, causa prejuízo ao erário comete ato de improbidade na modalidade culposa.', false, 'Errado. Não existe mais improbidade culposa; pode haver outras responsabilidades, mas não improbidade.'],
          ['ce', 'Segundo a CF, os atos de improbidade importarão a suspensão dos direitos políticos, a perda da função pública, a indisponibilidade dos bens e o ressarcimento ao erário.', true, 'Certo. Art. 37, § 4º.'],
          ['ce', 'A sanção por improbidade exclui a possibilidade de ação penal pelo mesmo fato.', false, 'Errado. As sanções se aplicam sem prejuízo da ação penal cabível.'],
          ['me', 'Um servidor recebe dinheiro de uma empresa para acelerar a análise de um processo. Trata-se de improbidade por:', ['atentado aos princípios', 'enriquecimento ilícito', 'lesão ao erário culposa', 'abuso de autoridade', 'peculato culposo'], 1, 'Correta a B (art. 9º).'],
          ['me', 'Frustrar dolosamente o caráter competitivo de uma licitação, causando perda patrimonial ao órgão, enquadra-se em:', ['enriquecimento ilícito', 'lesão ao erário', 'atentado aos princípios apenas', 'infração ética sem sanção', 'crime de responsabilidade'], 1, 'Correta a B (art. 10).'],
          ['me', 'Revelar fato de que tem ciência em razão do cargo e que deva permanecer em segredo enquadra-se, em regra, em:', ['lesão ao erário', 'enriquecimento ilícito', 'atentado aos princípios da Administração', 'conduta lícita', 'improbidade culposa'], 2, 'Correta a C (art. 11).'],
          ['me', 'Segundo a Lei 8.429/1992, com redação da Lei 14.230/2021, a ação de improbidade prescreve em:', ['2 anos', '5 anos', '8 anos', '10 anos', 'nunca'], 2, 'Correta a C (art. 23).'],
          ['ce', 'A mera divergência de interpretação da lei, sem dolo, não configura improbidade administrativa.', true, 'Certo.'],
          ['ce', 'Nos atos que atentam contra os princípios (art. 11), a lei prevê suspensão dos direitos políticos de até 14 anos.', false, 'Errado. Para o art. 11 não há suspensão de direitos políticos; os 14 anos são do enriquecimento ilícito.'],
          ['ce', 'Usar em proveito próprio veículo e servidores públicos configura enriquecimento ilícito.', true, 'Certo. Hipótese do art. 9º.']
        ])
      }
    ]
  });

  /* ======================= LEI 8.112 (federais: tribunais, INSS) ======================= */
  window.CONTENT.push({
    id: 'l8112', nome: 'Regime Jurídico (Lei 8.112/1990)', cor: '#0aac23', trilha: ['tribunais', 'inss'],
    topicos: [
      {
        id: 'provimento', nome: 'Provimento, vacância e deslocamento',
        resumo: `## Formas de provimento (art. 8º)
- **Nomeação**, **promoção**, **readaptação**, **reversão**, **aproveitamento**, **reintegração** e **recondução**.
- A nomeação pode ser em caráter **efetivo** (depende de concurso) ou **em comissão**.
## Prazos
- **Posse**: em até **30 dias** da publicação do ato de provimento. Pode ser por **procuração específica**.
- **Exercício**: em até **15 dias** da posse.
- Não tomou posse no prazo: o ato de provimento fica **sem efeito**. Não entrou em exercício: é **exonerado**.
## Cada forma de retorno
- **Reintegração**: volta do servidor **estável** quando sua **demissão é invalidada** (decisão administrativa ou judicial), com ressarcimento das vantagens.
- **Reversão**: retorno do **aposentado** à atividade.
- **Aproveitamento**: retorno do servidor em **disponibilidade**.
- **Recondução**: retorno do estável ao cargo anterior, por **inabilitação em estágio** de outro cargo ou por **reintegração** do anterior ocupante.
- **Readaptação**: investidura em cargo compatível com **limitação física ou mental** verificada em inspeção médica.
## Vacância (art. 33)
- Exoneração, demissão, promoção, readaptação, aposentadoria, posse em outro cargo inacumulável e falecimento.
- **Exoneração não é pena**; **demissão é pena**.
## Deslocamentos
- **Remoção**: deslocamento do **servidor**, no mesmo quadro, com ou sem mudança de sede.
- **Redistribuição**: deslocamento do **cargo** (ocupado ou vago) para outro órgão do **mesmo Poder**.`,
        cards: cs([
          ['Quais são as formas de provimento da Lei 8.112?', 'Nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução.'],
          ['Prazo para posse e para exercício?', 'Posse: 30 dias da publicação. Exercício: 15 dias da posse.'],
          ['Reintegração x reversão?', 'Reintegração: volta após demissão invalidada. Reversão: volta do aposentado.'],
          ['Remoção x redistribuição?', 'Remoção desloca o servidor; redistribuição desloca o cargo para outro órgão do mesmo Poder.'],
          ['Exoneração é penalidade?', 'Não. A penalidade é a demissão.']
        ]),
        questoes: qs([
          ['ce', 'A posse ocorrerá no prazo de 30 dias contados da publicação do ato de provimento.', true, 'Certo. Art. 13, § 1º.'],
          ['ce', 'O prazo para o servidor entrar em exercício é de 30 dias contados da posse.', false, 'Errado. São 15 dias (art. 15, § 1º).'],
          ['ce', 'A posse poderá dar-se mediante procuração específica.', true, 'Certo. Art. 13, § 3º.'],
          ['ce', 'A reversão é o retorno à atividade do servidor aposentado.', true, 'Certo. Art. 25.'],
          ['ce', 'A transferência é forma de provimento prevista atualmente na Lei 8.112/1990.', false, 'Errado. A transferência (e a ascensão) foram revogadas.'],
          ['me', 'O retorno do servidor estável ao cargo anteriormente ocupado, por inabilitação em estágio probatório relativo a outro cargo, denomina-se:', ['reintegração', 'reversão', 'recondução', 'aproveitamento', 'readaptação'], 2, 'Correta a C (art. 29).'],
          ['me', 'A reinvestidura do servidor estável no cargo anteriormente ocupado, quando invalidada sua demissão por decisão judicial, chama-se:', ['reintegração', 'recondução', 'reversão', 'redistribuição', 'remoção'], 0, 'Correta a A (art. 28).'],
          ['me', 'O retorno à atividade do servidor em disponibilidade é chamado de:', ['reversão', 'aproveitamento', 'readaptação', 'recondução', 'nomeação'], 1, 'Correta a B (art. 30).'],
          ['me', 'O deslocamento do servidor, a pedido ou de ofício, no âmbito do mesmo quadro, com ou sem mudança de sede, é a:', ['redistribuição', 'remoção', 'recondução', 'cessão', 'readaptação'], 1, 'Correta a B (art. 36).'],
          ['me', 'NÃO é forma de vacância do cargo público:', ['exoneração', 'demissão', 'aposentadoria', 'falecimento', 'reintegração'], 4, 'Correta a E: reintegração é forma de provimento.'],
          ['ce', 'Se o nomeado não tomar posse no prazo legal, o ato de provimento será tornado sem efeito.', true, 'Certo. Art. 13, § 6º.'],
          ['ce', 'A exoneração é penalidade disciplinar aplicada ao servidor faltoso.', false, 'Errado. Exoneração não é punição; a penalidade é a demissão.'],
          ['ce', 'A redistribuição é o deslocamento de cargo para outro órgão ou entidade do mesmo Poder.', true, 'Certo. Art. 37.']
        ])
      },
      {
        id: 'direitos', nome: 'Direitos, deveres e proibições',
        resumo: `## Férias
- **30 dias** por ano, podendo **acumular até 2 períodos** por necessidade do serviço.
- Para o **primeiro período**, são exigidos **12 meses de exercício**.
- Podem ser **parceladas em até 3 etapas**, a pedido do servidor e no interesse da Administração.
## Licenças (art. 81)
- Por motivo de **doença em pessoa da família**; por motivo de **afastamento do cônjuge**; para o **serviço militar**; para **atividade política**; para **capacitação**; para **tratar de interesses particulares**; para **mandato classista**.
- **Capacitação**: após cada **quinquênio** de efetivo exercício, até **3 meses**.
## Alguns deveres (art. 116)
- Exercer com **zelo e dedicação**; ser **leal** às instituições; cumprir ordens superiores, **exceto quando manifestamente ilegais**; ser **assíduo e pontual**; tratar as pessoas com **urbanidade**; representar contra ilegalidade ou abuso de poder.
## Algumas proibições (art. 117)
- **Ausentar-se** do serviço sem autorização do chefe.
- **Retirar** documento ou objeto da repartição sem autorização.
- Manter sob sua **chefia imediata** cônjuge, companheiro ou parente até o **2º grau civil**.
- **Valer-se do cargo** para lograr proveito pessoal ou de outrem.
- Receber **propina, comissão ou presente** em razão de suas atribuições.
- Participar de **gerência ou administração** de sociedade privada (ressalvadas exceções da lei); pode ser acionista, cotista ou comanditário.`,
        cards: cs([
          ['Quantos períodos de férias podem ser acumulados?', 'Até 2, por necessidade do serviço.'],
          ['O que é exigido para o primeiro período de férias?', '12 meses de exercício.'],
          ['Licença para capacitação: regra?', 'Após cada quinquênio de exercício, até 3 meses.'],
          ['O servidor deve cumprir ordem manifestamente ilegal?', 'Não. O dever de obediência exclui ordens manifestamente ilegais.'],
          ['Pode ter parente sob chefia imediata?', 'Não, até o 2º grau civil, cônjuge ou companheiro.']
        ]),
        questoes: qs([
          ['ce', 'As férias do servidor podem ser acumuladas até o máximo de dois períodos, no caso de necessidade do serviço.', true, 'Certo. Art. 77.'],
          ['ce', 'Para o primeiro período aquisitivo de férias, são exigidos 6 meses de exercício.', false, 'Errado. São exigidos 12 meses de exercício.'],
          ['ce', 'As férias podem ser parceladas em até três etapas, desde que assim requeridas pelo servidor e no interesse da Administração.', true, 'Certo. Art. 77, § 3º.'],
          ['ce', 'É dever do servidor cumprir as ordens superiores, exceto quando manifestamente ilegais.', true, 'Certo. Art. 116, IV.'],
          ['ce', 'É permitido ao servidor manter sob sua chefia imediata parente de terceiro grau civil.', true, 'Certo. A proibição alcança cônjuge, companheiro ou parente até o 2º grau civil.'],
          ['ce', 'O servidor pode participar da gerência de sociedade privada sem qualquer restrição.', false, 'Errado. Em regra é proibido; pode ser acionista, cotista ou comanditário.'],
          ['me', 'A licença para capacitação pode ser concedida após cada quinquênio de efetivo exercício, por até:', ['30 dias', '2 meses', '3 meses', '6 meses', '1 ano'], 2, 'Correta a C (art. 87).'],
          ['me', 'NÃO é licença prevista no art. 81 da Lei 8.112/1990:', ['por motivo de doença em pessoa da família', 'para atividade política', 'para capacitação', 'para tratar de interesses particulares', 'licença-prêmio por assiduidade'], 4, 'Correta a E: a licença-prêmio foi extinta e substituída pela licença para capacitação.'],
          ['me', 'É proibição imposta ao servidor pela Lei 8.112/1990:', ['ser assíduo e pontual', 'tratar o público com urbanidade', 'retirar, sem prévia anuência da autoridade, documento da repartição', 'representar contra ilegalidade', 'guardar sigilo sobre assunto da repartição'], 2, 'Correta a C (art. 117, II). As demais são deveres.'],
          ['me', 'É dever do servidor, segundo o art. 116:', ['receber presente de pequeno valor em razão do cargo', 'representar contra ilegalidade, omissão ou abuso de poder', 'ausentar-se sem autorização para resolver assuntos pessoais', 'opor resistência injustificada ao andamento de processo', 'valer-se do cargo para obter proveito pessoal'], 1, 'Correta a B (art. 116, XII).'],
          ['ce', 'Receber propina, comissão ou presente em razão de suas atribuições é proibido ao servidor.', true, 'Certo. Art. 117, XII.'],
          ['ce', 'A licença para tratar de interesses particulares é remunerada.', false, 'Errado. É sem remuneração (art. 91).']
        ])
      },
      {
        id: 'disciplinar', nome: 'Penalidades e processo disciplinar',
        resumo: `## Penalidades (art. 127)
- **Advertência**, **suspensão**, **demissão**, **cassação de aposentadoria ou disponibilidade**, **destituição de cargo em comissão** e **destituição de função comissionada**.
- **Suspensão**: até **90 dias**. Pode ser convertida em **multa** de 50% da remuneração por dia, com o servidor obrigado a permanecer em serviço.
## Demissão: alguns casos (art. 132)
- **Crime contra a Administração**; **abandono de cargo**; **inassiduidade habitual**; **improbidade**; **corrupção**; **lesão aos cofres públicos**; ofensa física em serviço, salvo legítima defesa.
- **Abandono de cargo**: ausência **intencional** por mais de **30 dias consecutivos**.
- **Inassiduidade habitual**: falta sem causa justificada por **60 dias, interpoladamente**, em **12 meses**.
## Prescrição da ação disciplinar (art. 142)
- **5 anos**: demissão, cassação e destituição.
- **2 anos**: suspensão.
- **180 dias**: advertência.
## Sindicância e PAD
- **Sindicância**: prazo de **30 dias**, prorrogável por igual período. Pode resultar em arquivamento, **advertência ou suspensão de até 30 dias**, ou abertura de PAD.
- **PAD**: obrigatório quando a pena puder ser **suspensão acima de 30 dias**, demissão, cassação ou destituição.
- Conduzido por **comissão de 3 servidores estáveis**. Prazo de **60 dias**, prorrogável por igual período.
- Fases: **instauração**, **inquérito administrativo** (instrução, defesa e relatório) e **julgamento**.
## Independência das instâncias
- As responsabilidades **civil, penal e administrativa** são independentes. A absolvição criminal que **negue a existência do fato ou da autoria** afasta a responsabilidade administrativa.`,
        cards: cs([
          ['Quais as penalidades da Lei 8.112?', 'Advertência, suspensão, demissão, cassação de aposentadoria/disponibilidade, destituição de cargo em comissão e de função comissionada.'],
          ['Prazo máximo da suspensão?', '90 dias.'],
          ['Abandono de cargo x inassiduidade habitual?', 'Abandono: mais de 30 dias consecutivos, intencional. Inassiduidade: 60 dias interpolados em 12 meses.'],
          ['Prescrição para advertência, suspensão e demissão?', '180 dias, 2 anos e 5 anos.'],
          ['Composição e prazo da comissão do PAD?', '3 servidores estáveis; 60 dias, prorrogáveis por igual período.'],
          ['Sindicância pode aplicar qual pena máxima?', 'Suspensão de até 30 dias.']
        ]),
        questoes: qs([
          ['ce', 'A suspensão disciplinar não pode exceder 90 dias.', true, 'Certo. Art. 130.'],
          ['ce', 'Configura abandono de cargo a ausência intencional do servidor ao serviço por mais de 30 dias consecutivos.', true, 'Certo. Art. 138.'],
          ['ce', 'A inassiduidade habitual se caracteriza pela falta ao serviço, sem causa justificada, por 30 dias interpolados em 12 meses.', false, 'Errado. São 60 dias interpoladamente, durante 12 meses (art. 139).'],
          ['ce', 'Da sindicância pode resultar a aplicação de suspensão de até 30 dias.', true, 'Certo. Art. 145, II.'],
          ['ce', 'O processo administrativo disciplinar é conduzido por comissão de três servidores estáveis.', true, 'Certo. Art. 149.'],
          ['ce', 'A ação disciplinar prescreve em 2 anos quanto às infrações puníveis com demissão.', false, 'Errado. Prescreve em 5 anos para demissão; 2 anos é para suspensão (art. 142).'],
          ['ce', 'A absolvição criminal que negue a existência do fato ou sua autoria afasta a responsabilidade administrativa do servidor.', true, 'Certo. Art. 126.'],
          ['me', 'O prazo para conclusão do PAD é de:', ['30 dias, improrrogável', '30 dias, prorrogável por igual período', '60 dias, prorrogável por igual período', '90 dias, improrrogável', '120 dias'], 2, 'Correta a C (art. 152).'],
          ['me', 'A ação disciplinar quanto à advertência prescreve em:', ['30 dias', '90 dias', '180 dias', '2 anos', '5 anos'], 2, 'Correta a C (art. 142, III).'],
          ['me', 'NÃO é penalidade disciplinar prevista na Lei 8.112/1990:', ['advertência', 'suspensão', 'exoneração', 'demissão', 'cassação de aposentadoria'], 2, 'Correta a C: exoneração não é pena.'],
          ['me', 'É hipótese de demissão (art. 132):', ['primeira falta leve', 'atraso de 15 minutos', 'abandono de cargo', 'esquecimento de uma tarefa', 'divergência de opinião com o chefe'], 2, 'Correta a C.'],
          ['ce', 'Havendo conveniência para o serviço, a suspensão pode ser convertida em multa de 50% por dia de remuneração, ficando o servidor obrigado a permanecer em serviço.', true, 'Certo. Art. 130, § 2º.'],
          ['ce', 'O PAD é obrigatório sempre que o ilícito puder levar à suspensão por mais de 30 dias ou à demissão.', true, 'Certo. Art. 146.']
        ])
      }
    ]
  });

  /* ======================= DIREITO PENAL (policial) ======================= */
  window.CONTENT.push({
    id: 'penal', nome: 'Direito Penal', cor: '#eb6263', trilha: ['policial'],
    topicos: [
      {
        id: 'crime', nome: 'Lei penal e crime (consumação e tentativa)',
        resumo: `## Princípios
- **Legalidade e anterioridade (art. 1º)**: não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.
- **Lei mais benéfica retroage** (art. 2º); a mais grave não retroage.
- **Abolitio criminis**: lei posterior que deixa de considerar o fato crime faz cessar a execução e os efeitos penais da sentença.
## Tempo e lugar do crime
- **Tempo (art. 4º)**: momento da **ação ou omissão**, ainda que outro seja o resultado (teoria da **atividade**).
- **Lugar (art. 6º)**: onde ocorreu a ação ou omissão **ou** onde se produziu o resultado (teoria da **ubiquidade**).
## Dolo e culpa (art. 18)
- **Doloso**: o agente **quis** o resultado ou **assumiu o risco** de produzi-lo.
- **Culposo**: deu causa por **imprudência, negligência ou imperícia**. Só se pune a culpa quando a lei prevê.
## Consumação e tentativa (art. 14)
- **Consumado**: reúne todos os elementos da definição legal.
- **Tentado**: iniciada a execução, não se consuma por **circunstâncias alheias à vontade** do agente. Pena reduzida de **1/3 a 2/3**.
## Desistência, arrependimento e crime impossível
- **Desistência voluntária / arrependimento eficaz (art. 15)**: o agente para ou impede o resultado e **responde só pelos atos já praticados**.
- **Arrependimento posterior (art. 16)**: crime **sem violência ou grave ameaça**, dano reparado ou coisa restituída **até o recebimento da denúncia ou queixa**, por ato voluntário: pena reduzida de **1/3 a 2/3**.
- **Crime impossível (art. 17)**: ineficácia absoluta do meio ou absoluta impropriedade do objeto: **não se pune** a tentativa.`,
        cards: cs([
          ['Teoria adotada para o tempo do crime?', 'Atividade: momento da ação ou omissão.'],
          ['Teoria adotada para o lugar do crime?', 'Ubiquidade: onde houve a conduta ou o resultado.'],
          ['Redução de pena na tentativa?', 'De 1/3 a 2/3.'],
          ['Desistência voluntária: por que o agente responde?', 'Só pelos atos já praticados.'],
          ['Arrependimento posterior: até quando reparar?', 'Até o recebimento da denúncia ou queixa, em crime sem violência ou grave ameaça.']
        ]),
        questoes: qs([
          ['ce', 'Segundo o Código Penal, considera-se praticado o crime no momento da ação ou omissão, ainda que outro seja o momento do resultado.', true, 'Certo. Art. 4º (teoria da atividade).'],
          ['ce', 'Quanto ao lugar do crime, o Código Penal adotou a teoria da atividade.', false, 'Errado. Para o lugar adotou a ubiquidade (art. 6º); a atividade é para o tempo.'],
          ['ce', 'A lei penal posterior que de qualquer modo favorece o agente aplica-se aos fatos anteriores, ainda que decididos por sentença condenatória transitada em julgado.', true, 'Certo. Art. 2º, parágrafo único.'],
          ['ce', 'Diz-se o crime tentado quando, iniciada a execução, não se consuma por circunstâncias alheias à vontade do agente.', true, 'Certo. Art. 14, II.'],
          ['ce', 'Na desistência voluntária, o agente responde pela tentativa do crime que pretendia cometer.', false, 'Errado. Responde apenas pelos atos já praticados (art. 15).'],
          ['ce', 'O crime culposo decorre de imprudência, negligência ou imperícia.', true, 'Certo. Art. 18, II.'],
          ['me', 'Salvo disposição em contrário, a pena da tentativa é a do crime consumado diminuída de:', ['1/6 a 1/3', '1/3 a 2/3', 'metade', '1/4', '2/3 a 3/4'], 1, 'Correta a B (art. 14, parágrafo único).'],
          ['me', 'Uma pessoa tenta matar outra com uma arma de brinquedo incapaz de disparar. Trata-se de:', ['tentativa punível', 'crime impossível', 'arrependimento eficaz', 'desistência voluntária', 'crime consumado'], 1, 'Correta a B: ineficácia absoluta do meio (art. 17).'],
          ['me', 'O agente que, após furtar, restitui voluntariamente o bem antes do recebimento da denúncia, terá:', ['extinção da punibilidade', 'redução de pena de 1/3 a 2/3', 'perdão judicial obrigatório', 'aumento de pena', 'absolvição'], 1, 'Correta a B: arrependimento posterior (art. 16).'],
          ['me', 'Diz-se doloso o crime quando o agente:', ['agiu com imperícia', 'quis o resultado ou assumiu o risco de produzi-lo', 'agiu com negligência', 'não previu o resultado previsível', 'agiu em legítima defesa'], 1, 'Correta a B (art. 18, I).'],
          ['ce', 'O arrependimento posterior é aplicável a crimes cometidos com violência ou grave ameaça à pessoa.', false, 'Errado. Só se aplica a crimes sem violência ou grave ameaça à pessoa.'],
          ['ce', 'Não há crime sem lei anterior que o defina, nem pena sem prévia cominação legal.', true, 'Certo. Art. 1º do CP e art. 5º, XXXIX, da CF.']
        ])
      },
      {
        id: 'excludentes', nome: 'Excludentes de ilicitude e imputabilidade',
        resumo: `## Excludentes de ilicitude (art. 23)
- Não há crime quando o agente pratica o fato em **estado de necessidade**, **legítima defesa**, **estrito cumprimento de dever legal** ou **exercício regular de direito**.
- Em qualquer delas, o agente responde pelo **excesso doloso ou culposo**.
## Legítima defesa (art. 25)
- Quem, usando **moderadamente** dos **meios necessários**, repele **injusta agressão, atual ou iminente**, a direito **seu ou de outrem**.
- Também é legítima defesa o agente de segurança pública que repele agressão a **vítima mantida refém** durante a prática de crimes.
## Estado de necessidade (art. 24)
- Quem pratica o fato para salvar de **perigo atual**, que **não provocou por sua vontade** nem podia evitar, direito próprio ou alheio, cujo sacrifício não era razoável exigir.
- Não pode alegar quem tinha o **dever legal de enfrentar o perigo** (ex.: bombeiro).
## Imputabilidade
- **Menores de 18 anos** são **penalmente inimputáveis** (sujeitos à legislação especial).
- **Doença mental** que torne o agente inteiramente incapaz de entender o caráter ilícito: isento de pena (art. 26).
- **Emoção e paixão não excluem** a imputabilidade (art. 28, I).
- **Embriaguez voluntária ou culposa não exclui** a imputabilidade (art. 28, II). Só a embriaguez **completa por caso fortuito ou força maior** pode isentar.`,
        cards: cs([
          ['Quais as 4 excludentes de ilicitude do art. 23?', 'Estado de necessidade, legítima defesa, estrito cumprimento de dever legal e exercício regular de direito.'],
          ['Requisitos da legítima defesa?', 'Injusta agressão atual ou iminente, a direito próprio ou alheio, repelida com uso moderado dos meios necessários.'],
          ['Embriaguez voluntária exclui a imputabilidade?', 'Não. Só a completa, por caso fortuito ou força maior, pode isentar.'],
          ['Emoção e paixão excluem a imputabilidade?', 'Não.'],
          ['Idade de imputabilidade penal?', '18 anos.']
        ]),
        questoes: qs([
          ['ce', 'Não há crime quando o agente pratica o fato em estrito cumprimento de dever legal.', true, 'Certo. Art. 23, III.'],
          ['ce', 'Na legítima defesa, a agressão repelida deve ser injusta e atual ou iminente.', true, 'Certo. Art. 25.'],
          ['ce', 'A legítima defesa só pode ser exercida em defesa de direito próprio.', false, 'Errado. Pode ser em defesa de direito seu ou de outrem.'],
          ['ce', 'A embriaguez voluntária completa exclui a imputabilidade penal.', false, 'Errado. Embriaguez voluntária ou culposa não exclui a imputabilidade (art. 28, II).'],
          ['ce', 'A emoção e a paixão não excluem a imputabilidade penal.', true, 'Certo. Art. 28, I.'],
          ['ce', 'O agente que age em legítima defesa responde pelo excesso doloso ou culposo.', true, 'Certo. Art. 23, parágrafo único.'],
          ['me', 'O bombeiro que, para não enfrentar o incêndio, alega estado de necessidade:', ['está amparado, pois corre perigo', 'não pode alegar, pois tem o dever legal de enfrentar o perigo', 'age em legítima defesa', 'age em exercício regular de direito', 'é inimputável'], 1, 'Correta a B (art. 24, § 1º).'],
          ['me', 'São penalmente inimputáveis:', ['os menores de 16 anos', 'os menores de 18 anos', 'os menores de 21 anos', 'os embriagados voluntariamente', 'os que agem sob forte emoção'], 1, 'Correta a B (art. 27 e CF, art. 228).'],
          ['me', 'Um lutador que causa lesão ao adversário durante luta regulamentada, dentro das regras, age em:', ['legítima defesa', 'estado de necessidade', 'exercício regular de direito', 'estrito cumprimento de dever legal', 'erro de proibição'], 2, 'Correta a C.'],
          ['me', 'Para salvar a própria vida em um naufrágio, alguém toma a boia de outra pessoa. A situação típica é de:', ['legítima defesa', 'estado de necessidade', 'exercício regular de direito', 'crime impossível', 'estrito cumprimento do dever legal'], 1, 'Correta a B: perigo atual não provocado, sem agressão injusta de ninguém.'],
          ['ce', 'Considera-se em legítima defesa o agente de segurança pública que repele agressão ou risco de agressão a vítima mantida refém durante a prática de crimes.', true, 'Certo. Art. 25, parágrafo único.'],
          ['ce', 'Estado de necessidade exige que o perigo tenha sido provocado pela vontade do próprio agente.', false, 'Errado. O perigo não pode ter sido provocado por sua vontade.']
        ])
      }
    ]
  });

  /* ======================= PROCESSO PENAL (policial) ======================= */
  window.CONTENT.push({
    id: 'procpenal', nome: 'Direito Processual Penal', cor: '#0aac23', trilha: ['policial'],
    topicos: [
      {
        id: 'inquerito', nome: 'Inquérito policial',
        resumo: `## O que é
- Procedimento **administrativo**, presidido pela **autoridade policial**, para apurar a **materialidade e a autoria** de uma infração penal.
## Características
- **Escrito**: as peças são reduzidas a escrito.
- **Sigiloso**: a autoridade assegura o sigilo necessário. O **advogado** tem acesso aos elementos **já documentados** (Súmula Vinculante 14).
- **Inquisitivo**: não há contraditório pleno.
- **Dispensável**: a denúncia pode se basear em outras provas.
- **Indisponível**: a autoridade policial **não pode mandar arquivar** os autos (art. 17).
- **Oficioso**: nos crimes de ação pública incondicionada, é instaurado **de ofício**.
## Instauração (art. 5º)
- Ação pública incondicionada: de ofício, por requisição do juiz ou do MP, ou a requerimento do ofendido.
- Ação pública condicionada: depende de **representação** do ofendido.
- Ação privada: depende de **requerimento** de quem tenha qualidade para propô-la.
## Prazos (art. 10, regra geral do CPP)
- Indiciado **preso**: **10 dias**.
- Indiciado **solto**: **30 dias** (pode ser prorrogado pelo juiz).
## Conclusão
- A autoridade faz **relatório** e envia os autos ao juiz/MP. O **titular da ação pública é o Ministério Público**.`,
        cards: cs([
          ['A autoridade policial pode arquivar o inquérito?', 'Não. Art. 17 do CPP.'],
          ['Prazo do inquérito com indiciado preso e solto (CPP)?', '10 dias preso; 30 dias solto.'],
          ['O inquérito é indispensável para a denúncia?', 'Não, é dispensável.'],
          ['O advogado pode ver o inquérito sigiloso?', 'Sim, os elementos já documentados (Súmula Vinculante 14).'],
          ['Em crime de ação condicionada, o que é necessário para instaurar?', 'Representação do ofendido.']
        ]),
        questoes: qs([
          ['ce', 'A autoridade policial não poderá mandar arquivar autos de inquérito.', true, 'Certo. Art. 17 do CPP.'],
          ['ce', 'O inquérito policial é indispensável para o oferecimento da denúncia.', false, 'Errado. É dispensável se houver outros elementos.'],
          ['ce', 'Segundo o CPP, o inquérito deve terminar em 10 dias se o indiciado estiver preso.', true, 'Certo. Art. 10.'],
          ['ce', 'Nos crimes de ação pública condicionada, o inquérito pode ser instaurado sem a representação do ofendido.', false, 'Errado. Depende de representação (art. 5º, § 4º).'],
          ['ce', 'É direito do defensor ter acesso amplo aos elementos de prova já documentados no inquérito.', true, 'Certo. Súmula Vinculante 14.'],
          ['me', 'Estando o indiciado solto, o prazo para conclusão do inquérito, pela regra geral do CPP, é de:', ['10 dias', '15 dias', '30 dias', '60 dias', '90 dias'], 2, 'Correta a C (art. 10).'],
          ['me', 'É característica do inquérito policial:', ['contraditório pleno', 'ser presidido pelo juiz', 'ser procedimento inquisitivo', 'ser obrigatório para toda ação penal', 'poder ser arquivado pelo delegado'], 2, 'Correta a C.'],
          ['me', 'Nos crimes de ação penal privada, o inquérito será instaurado:', ['de ofício', 'mediante requerimento de quem tenha qualidade para intentá-la', 'por ordem do Ministério Público apenas', 'por requisição do juiz apenas', 'nunca'], 1, 'Correta a B (art. 5º, § 5º).'],
          ['me', 'O titular da ação penal pública é:', ['o delegado de polícia', 'o juiz', 'o Ministério Público', 'a vítima', 'a Defensoria Pública'], 2, 'Correta a C (CF, art. 129, I).'],
          ['ce', 'O inquérito policial é procedimento de natureza administrativa.', true, 'Certo.'],
          ['ce', 'Nos crimes de ação pública incondicionada, o inquérito pode ser instaurado de ofício pela autoridade policial.', true, 'Certo. Art. 5º, I.']
        ])
      },
      {
        id: 'prisao', nome: 'Prisão em flagrante e ação penal',
        resumo: `## Quem pode prender em flagrante (art. 301)
- **Qualquer do povo poderá** (flagrante facultativo) e as **autoridades policiais e seus agentes deverão** (flagrante obrigatório) prender quem esteja em flagrante delito.
## Espécies (art. 302)
- **Próprio**: está cometendo ou **acaba de cometer** a infração.
- **Impróprio**: é **perseguido, logo após**, em situação que faça presumir ser o autor.
- **Presumido (ficto)**: é **encontrado, logo depois**, com instrumentos, armas ou objetos que façam presumir ser ele o autor.
## Garantias
- A prisão é **comunicada imediatamente** ao juiz e à família ou pessoa indicada (CF, art. 5º, LXII).
- **Nota de culpa** entregue ao preso em até **24 horas**.
- O auto de prisão em flagrante é encaminhado ao juiz em até **24 horas**, que realiza a **audiência de custódia**.
## Ação penal
- **Pública incondicionada** (regra): o MP age independentemente da vontade da vítima.
- **Pública condicionada**: depende de **representação** da vítima ou de **requisição** do Ministro da Justiça.
- **Privada**: proposta pela vítima por meio de **queixa-crime**.
- O prazo decadencial para queixa ou representação é, em regra, de **6 meses** do dia em que se soube quem é o autor (art. 38).`,
        cards: cs([
          ['Flagrante obrigatório x facultativo?', 'Autoridades policiais e agentes DEVEM prender; qualquer do povo PODE.'],
          ['Flagrante impróprio?', 'Perseguido logo após, em situação que faça presumir a autoria.'],
          ['Flagrante presumido?', 'Encontrado logo depois com instrumentos, armas ou objetos do crime.'],
          ['Prazo da nota de culpa?', '24 horas.'],
          ['Prazo decadencial para queixa ou representação?', '6 meses do conhecimento da autoria.']
        ]),
        questoes: qs([
          ['ce', 'Qualquer do povo poderá e as autoridades policiais e seus agentes deverão prender quem quer que seja encontrado em flagrante delito.', true, 'Certo. Art. 301 do CPP.'],
          ['ce', 'Considera-se em flagrante quem é encontrado, logo depois, com instrumentos que façam presumir ser ele o autor da infração.', true, 'Certo. Art. 302, IV (flagrante presumido).'],
          ['ce', 'A nota de culpa deve ser entregue ao preso em até 48 horas.', false, 'Errado. Em até 24 horas (art. 306, § 2º).'],
          ['ce', 'A prisão de qualquer pessoa será comunicada imediatamente ao juiz competente e à família do preso ou pessoa por ele indicada.', true, 'Certo. CF, art. 5º, LXII.'],
          ['ce', 'Na ação penal pública incondicionada, o Ministério Público depende de autorização da vítima para oferecer denúncia.', false, 'Errado. Independe da vontade da vítima.'],
          ['me', 'O agente perseguido logo após o crime, em situação que faça presumir ser ele o autor, está em flagrante:', ['próprio', 'impróprio', 'presumido', 'preparado', 'esperado'], 1, 'Correta a B (art. 302, III).'],
          ['me', 'O agente surpreendido no momento em que comete a infração está em flagrante:', ['próprio', 'impróprio', 'presumido', 'diferido', 'forjado'], 0, 'Correta a A (art. 302, I).'],
          ['me', 'A peça inicial da ação penal privada chama-se:', ['denúncia', 'queixa-crime', 'representação', 'requisição', 'portaria'], 1, 'Correta a B.'],
          ['me', 'O prazo decadencial para o ofendido oferecer queixa ou representação é, em regra, de:', ['30 dias', '3 meses', '6 meses', '1 ano', '2 anos'], 2, 'Correta a C (art. 38).'],
          ['ce', 'Na ação penal pública condicionada, a denúncia depende de representação do ofendido ou de requisição do Ministro da Justiça.', true, 'Certo.'],
          ['ce', 'Para as autoridades policiais, a prisão em flagrante é facultativa.', false, 'Errado. Para as autoridades e seus agentes é obrigatória ("deverão").']
        ])
      }
    ]
  });

  /* ======================= SEGURIDADE SOCIAL (INSS) ======================= */
  window.CONTENT.push({
    id: 'seguridade', nome: 'Seguridade Social na CF', cor: '#eb6263', trilha: ['inss'],
    topicos: [
      {
        id: 'principios_seg', nome: 'Conceito, objetivos e custeio (arts. 194 e 195)',
        resumo: `## Conceito (art. 194)
- A seguridade é um **conjunto integrado de ações** dos Poderes Públicos **e da sociedade** para assegurar os direitos à **saúde**, à **previdência** e à **assistência social**.
## Objetivos (art. 194, parágrafo único)
- **Universalidade** da cobertura e do atendimento.
- **Uniformidade e equivalência** dos benefícios e serviços às populações **urbanas e rurais**.
- **Seletividade e distributividade** na prestação dos benefícios e serviços.
- **Irredutibilidade do valor** dos benefícios.
- **Equidade** na forma de participação no custeio.
- **Diversidade da base de financiamento**.
- **Caráter democrático e descentralizado** da administração, com **gestão quadripartite**: **trabalhadores, empregadores, aposentados e Governo**.
## Custeio (art. 195)
- Financiada por **toda a sociedade**, de forma direta e indireta, com recursos dos orçamentos da União, Estados, DF e Municípios e de **contribuições sociais**.
- **Regra da contrapartida (§ 5º)**: nenhum benefício ou serviço pode ser **criado, majorado ou estendido** sem a correspondente **fonte de custeio total**.
- **Anterioridade nonagesimal (§ 6º)**: contribuições sociais só podem ser exigidas **90 dias** após a publicação da lei que as instituiu ou modificou.`,
        cards: cs([
          ['Quais as três áreas da seguridade social?', 'Saúde, previdência e assistência social.'],
          ['Gestão quadripartite: quem participa?', 'Trabalhadores, empregadores, aposentados e Governo.'],
          ['O que é a regra da contrapartida?', 'Nenhum benefício pode ser criado, majorado ou estendido sem a fonte de custeio total.'],
          ['Anterioridade das contribuições sociais?', '90 dias após a publicação da lei (nonagesimal).'],
          ['Uniformidade e equivalência se refere a quem?', 'Às populações urbanas e rurais.']
        ]),
        questoes: qs([
          ['ce', 'A seguridade social compreende ações destinadas a assegurar os direitos relativos à saúde, à previdência e à assistência social.', true, 'Certo. Art. 194.'],
          ['ce', 'A educação integra o sistema de seguridade social previsto na Constituição.', false, 'Errado. A seguridade abrange saúde, previdência e assistência social.'],
          ['ce', 'A gestão da seguridade social é quadripartite, com participação dos trabalhadores, dos empregadores, dos aposentados e do Governo.', true, 'Certo. Art. 194, parágrafo único, VII.'],
          ['ce', 'Nenhum benefício da seguridade social poderá ser criado, majorado ou estendido sem a correspondente fonte de custeio total.', true, 'Certo. Art. 195, § 5º.'],
          ['ce', 'As contribuições sociais da seguridade se submetem à anterioridade do exercício financeiro seguinte, como os impostos em geral.', false, 'Errado. Submetem-se à anterioridade nonagesimal (90 dias), art. 195, § 6º.'],
          ['me', 'É objetivo da seguridade social previsto no art. 194:', ['redutibilidade do valor dos benefícios', 'seletividade e distributividade na prestação dos benefícios', 'gestão exclusiva do Governo', 'financiamento apenas pelos trabalhadores', 'cobertura restrita aos contribuintes'], 1, 'Correta a B.'],
          ['me', 'A seguridade social será financiada:', ['apenas pelos empregadores', 'apenas pela União', 'por toda a sociedade, de forma direta e indireta', 'apenas pelos segurados', 'por doações voluntárias'], 2, 'Correta a C (art. 195).'],
          ['me', 'O objetivo que impede a diminuição do valor nominal dos benefícios é a:', ['universalidade', 'irredutibilidade do valor dos benefícios', 'seletividade', 'equidade no custeio', 'diversidade da base de financiamento'], 1, 'Correta a B.'],
          ['ce', 'A uniformidade e a equivalência dos benefícios se referem às populações urbanas e rurais.', true, 'Certo.'],
          ['ce', 'A universalidade da cobertura e do atendimento é objetivo da seguridade social.', true, 'Certo.'],
          ['me', 'Uma lei que institui contribuição social publicada em 1º de março pode ser exigida a partir de:', ['1º de março', '1º de abril', '30 de maio (após 90 dias)', '1º de janeiro do ano seguinte', 'apenas após 1 ano'], 2, 'Correta a C: observa-se apenas a anterioridade nonagesimal, contando 90 dias da publicação.']
        ])
      },
      {
        id: 'beneficios', nome: 'Saúde, previdência e assistência',
        resumo: `## Saúde (art. 196)
- **Direito de todos e dever do Estado**, com **acesso universal e igualitário**.
- **Independe de contribuição**.
## Previdência Social (art. 201)
- Regime Geral de caráter **contributivo** e de **filiação obrigatória**, observados o **equilíbrio financeiro e atuarial**.
- Cobre, entre outros: **incapacidade temporária ou permanente**, **idade avançada**, **morte** (pensão), **maternidade**, **desemprego involuntário** (pelo seguro-desemprego), **salário-família** e **auxílio-reclusão** para dependentes dos segurados de baixa renda.
- Nenhum benefício que **substitua o salário** de contribuição ou o rendimento do trabalho terá valor mensal **inferior ao salário mínimo**.
- Aposentadoria por idade no RGPS (após a EC 103/2019): **65 anos (homem)** e **62 anos (mulher)**, com tempo mínimo de contribuição definido em lei; reduzida em 5 anos para trabalhadores **rurais** (60 e 55).
## Assistência Social (art. 203)
- Prestada **a quem dela necessitar**, **independentemente de contribuição**.
- Garante **um salário mínimo** mensal à **pessoa com deficiência** e ao **idoso** que comprovem não ter meios de se manter nem de ser mantidos pela família (o BPC).`,
        cards: cs([
          ['A saúde depende de contribuição?', 'Não. É direito de todos e dever do Estado.'],
          ['A assistência social depende de contribuição?', 'Não. É prestada a quem dela necessitar.'],
          ['A previdência depende de contribuição?', 'Sim. Tem caráter contributivo e filiação obrigatória.'],
          ['Benefício que substitui salário pode ser menor que o mínimo?', 'Não.'],
          ['Idade da aposentadoria do RGPS após a EC 103?', '65 anos homem, 62 mulher (rurais: 60 e 55).']
        ]),
        questoes: qs([
          ['ce', 'A saúde é direito de todos e dever do Estado, sendo o acesso às suas ações universal e igualitário.', true, 'Certo. Art. 196.'],
          ['ce', 'A assistência social será prestada apenas a quem contribuir para a seguridade social.', false, 'Errado. É prestada a quem dela necessitar, independentemente de contribuição.'],
          ['ce', 'A previdência social é organizada sob a forma de regime geral, de caráter contributivo e de filiação obrigatória.', true, 'Certo. Art. 201.'],
          ['ce', 'Nenhum benefício que substitua o salário de contribuição ou o rendimento do trabalho do segurado terá valor mensal inferior ao salário mínimo.', true, 'Certo. Art. 201, § 2º.'],
          ['ce', 'O benefício assistencial de um salário mínimo é garantido a todo idoso, independentemente de sua renda.', false, 'Errado. Só ao idoso e à pessoa com deficiência que comprovem não ter meios de se manter nem de ser mantidos pela família.'],
          ['me', 'Depende de contribuição do beneficiário:', ['atendimento no SUS', 'benefício assistencial ao idoso carente', 'aposentadoria do Regime Geral', 'vacinação pública', 'assistência à pessoa com deficiência carente'], 2, 'Correta a C: a previdência é contributiva.'],
          ['me', 'Após a EC 103/2019, a idade mínima para aposentadoria do trabalhador urbano no RGPS é de:', ['60 anos homem e 55 mulher', '65 anos homem e 60 mulher', '65 anos homem e 62 mulher', '62 anos para ambos', '70 anos homem e 65 mulher'], 2, 'Correta a C (art. 201, § 7º, I).'],
          ['me', 'A garantia de um salário mínimo mensal à pessoa com deficiência que comprove não possuir meios de prover a própria manutenção pertence à:', ['previdência social', 'assistência social', 'saúde', 'educação', 'previdência complementar'], 1, 'Correta a B (art. 203, V).'],
          ['me', 'O auxílio-reclusão, segundo a CF, é devido aos:', ['presos de qualquer renda', 'dependentes dos segurados de baixa renda', 'próprios presos de baixa renda', 'familiares de vítimas', 'servidores públicos presos'], 1, 'Correta a B (art. 201, IV).'],
          ['ce', 'A previdência social deve observar critérios que preservem o equilíbrio financeiro e atuarial.', true, 'Certo. Art. 201, caput.'],
          ['ce', 'O acesso às ações e serviços de saúde depende do pagamento de contribuição previdenciária.', false, 'Errado. Independe de contribuição.']
        ])
      }
    ]
  });
})();
