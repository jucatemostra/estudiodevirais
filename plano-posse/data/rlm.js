window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: 'rlm', nome: 'Raciocínio Lógico-Matemático', cor: '#e76624',
  topicos: [
    {
      id: 'proposicoes', nome: 'Proposições e conectivos',
      resumo: `## Proposição
- É uma **frase declarativa** que pode ser julgada como **verdadeira (V) ou falsa (F)**, nunca as duas.
- **Não** são proposições: perguntas, exclamações, ordens e sentenças abertas ("x + 3 = 7").
## Conectivos (tabela-verdade)
- **Negação (~p)**: inverte o valor.
- **Conjunção (p ∧ q, "e")**: só é **V** se as duas forem V.
- **Disjunção (p ∨ q, "ou")**: só é **F** se as duas forem F.
- **Disjunção exclusiva ("ou p ou q")**: é V quando os valores são **diferentes**.
- **Condicional (p → q, "se p, então q")**: só é **F** no caso **V → F** ("Vera Fischer é falsa").
- **Bicondicional (p ↔ q, "se e somente se")**: é V quando os valores são **iguais**.
## Tabela-verdade
- Número de linhas = **2ⁿ**, sendo n o número de proposições simples distintas.
## Classificação
- **Tautologia**: sempre V. **Contradição**: sempre F. **Contingência**: às vezes V, às vezes F.
## Condição suficiente e necessária
- Em p → q: **p é condição suficiente** para q, e **q é condição necessária** para p.`,
      cards: [
        { f: 'Quando "p → q" é falsa?', b: 'Somente quando p é V e q é F (V → F).' },
        { f: 'Quantas linhas tem a tabela-verdade com n proposições simples?', b: '2ⁿ linhas. Ex.: 3 proposições → 8 linhas.' },
        { f: '"x + 3 = 7" é proposição?', b: 'Não. É sentença aberta: o valor depende de x.' },
        { f: 'Quando "p ∨ q" é falsa?', b: 'Somente quando as duas são falsas.' },
        { f: 'Quando "p ↔ q" é verdadeira?', b: 'Quando p e q têm o mesmo valor (as duas V ou as duas F).' },
        { f: 'Em "Se chover, a rua molha", o que é condição suficiente?', b: '"Chover" é suficiente para a rua molhar; "a rua molhar" é necessária.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Uma proposição composta é formada por 4 proposições simples distintas. Quantas linhas tem sua tabela-verdade?',
          ops: ['4', '8', '12', '16', '32'], ans: 3, com: 'Correta a D: o número de linhas é 2ⁿ = 2⁴ = 16.' },
        { tipo: 'ce', enunc: 'A frase "Que dia lindo para estudar!" é uma proposição lógica.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. Frases exclamativas não podem ser julgadas como V ou F, logo não são proposições.' },
        { tipo: 'me', enunc: 'Sabendo que p é verdadeira e q é falsa, qual das proposições abaixo é VERDADEIRA?',
          ops: ['p ∧ q', 'p → q', 'p ↔ q', '~p ∨ q', 'q → p'], ans: 4,
          com: 'Correta a E: q → p é F → V, que é verdadeira (a condicional só é falsa em V → F). A: V ∧ F = F. B: V → F = F. C: valores diferentes = F. D: F ∨ F = F.' }
      ]
    },
    {
      id: 'negacao', nome: 'Negação de proposições',
      resumo: `## Leis de De Morgan
- **~(p ∧ q) ≡ ~p ∨ ~q** → nega as duas e troca "e" por "ou".
- **~(p ∨ q) ≡ ~p ∧ ~q** → nega as duas e troca "ou" por "e".
## Condicional
- **~(p → q) ≡ p ∧ ~q** → "mantém a primeira **E** nega a segunda".
- Ex.: negação de "Se chover, fico em casa" = "Chove **e** não fico em casa".
- Atenção: a negação de uma condicional **não** é outra condicional.
## Bicondicional
- **~(p ↔ q) ≡ ou p ou q** (disjunção exclusiva).
## Quantificadores
- "Todo A é B" → negação: "**Algum** A **não** é B".
- "Nenhum A é B" → negação: "**Algum** A é B".
- "Algum A é B" → negação: "**Nenhum** A é B".
## Desigualdades
- A negação de "maior que" é "**menor ou igual**". A de "menor que" é "**maior ou igual**".`,
      cards: [
        { f: 'Negação de "Se chover, então fico em casa".', b: '"Chove e não fico em casa." (mantém a primeira E nega a segunda)' },
        { f: 'Negação de "Todo servidor é pontual".', b: '"Algum servidor não é pontual."' },
        { f: 'Negação de "João estuda e Maria trabalha".', b: '"João não estuda ou Maria não trabalha."' },
        { f: 'Negação de "Pedro é alto ou magro".', b: '"Pedro não é alto e não é magro."' },
        { f: 'Negação de "Nenhum candidato faltou".', b: '"Algum candidato faltou."' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'A negação de "Se o candidato estudar, então será aprovado" é:',
          ops: ['Se o candidato não estudar, então não será aprovado.', 'O candidato estuda e não será aprovado.', 'O candidato não estuda e não será aprovado.', 'Se o candidato for aprovado, então estudou.', 'O candidato não estuda ou será aprovado.'],
          ans: 1, com: 'Correta a B: ~(p → q) ≡ p ∧ ~q. Mantém-se a primeira parte e nega-se a segunda, ligadas por "e".' },
        { tipo: 'ce', enunc: 'A negação de "Todos os técnicos são concursados" é "Nenhum técnico é concursado".',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. A negação de "Todo A é B" é "Algum A não é B": "Algum técnico não é concursado".' },
        { tipo: 'me', enunc: 'A negação de "Ana é advogada ou Bruno é médico" é:',
          ops: ['Ana não é advogada ou Bruno não é médico.', 'Ana não é advogada e Bruno não é médico.', 'Ana é advogada e Bruno não é médico.', 'Se Ana não é advogada, Bruno é médico.', 'Ana não é advogada e Bruno é médico.'],
          ans: 1, com: 'Correta a B: pela lei de De Morgan, ~(p ∨ q) ≡ ~p ∧ ~q.' }
      ]
    },
    {
      id: 'equivalencias', nome: 'Equivalências lógicas',
      resumo: `## Equivalências da condicional (as que mais caem)
- **p → q ≡ ~q → ~p** (contrapositiva): "inverte a ordem e nega as duas".
- **p → q ≡ ~p ∨ q**: "nega a primeira **OU** mantém a segunda".
- Ex.: "Se estudo, passo" ≡ "Se não passo, não estudo" ≡ "Não estudo ou passo".
## Pegadinhas (NÃO são equivalentes)
- Recíproca: q → p.
- Inversa: ~p → ~q.
## Outras
- **p ↔ q ≡ (p → q) ∧ (q → p)**.
- **~~p ≡ p** (dupla negação).
- Comutativas: p ∧ q ≡ q ∧ p; p ∨ q ≡ q ∨ p (a condicional **não** é comutativa).`,
      cards: [
        { f: 'Contrapositiva de "Se estudo, então passo".', b: '"Se não passo, então não estudo." É equivalente.' },
        { f: '"p → q" equivale a qual disjunção?', b: '~p ∨ q: "nega a primeira OU mantém a segunda".' },
        { f: '"Se passo, então estudo" é equivalente a "Se estudo, então passo"?', b: 'Não. É a recíproca, que não é equivalente.' },
        { f: '"p ↔ q" equivale a quê?', b: '(p → q) ∧ (q → p).' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'É logicamente equivalente a "Se estudo, então passo":',
          ops: ['Se passo, então estudo.', 'Se não estudo, então não passo.', 'Se não passo, então não estudo.', 'Estudo e passo.', 'Estudo ou passo.'],
          ans: 2, com: 'Correta a C: é a contrapositiva (~q → ~p). A é a recíproca e B é a inversa, que não são equivalentes.' },
        { tipo: 'ce', enunc: '"Se Ana é servidora, então tem estabilidade" é equivalente a "Ana não é servidora ou tem estabilidade".',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. p → q ≡ ~p ∨ q: nega-se a primeira e mantém-se a segunda, ligadas por "ou".' },
        { tipo: 'me', enunc: '"Não chove ou faço caminhada" é equivalente a:',
          ops: ['Se faço caminhada, então chove.', 'Se chove, então faço caminhada.', 'Chove e faço caminhada.', 'Se não chove, então não faço caminhada.', 'Não chove e não faço caminhada.'],
          ans: 1, com: 'Correta a B: ~p ∨ q ≡ p → q, com p = "chove" e q = "faço caminhada".' }
      ]
    },
    {
      id: 'porcentagem', nome: 'Porcentagem e regra de três',
      resumo: `## Porcentagem
- **x% = x/100**. Ex.: 15% de 200 = 0,15 × 200 = **30**.
- Aumento de i%: multiplique por **(1 + i)**. Ex.: +25% → × 1,25.
- Desconto de i%: multiplique por **(1 − i)**. Ex.: −20% → × 0,80.
## Aumentos e descontos sucessivos
- **Multiplique os fatores**, nunca some as porcentagens.
- +10% e +10% → 1,1 × 1,1 = 1,21 → aumento de **21%**.
- +20% e depois −20% → 1,2 × 0,8 = 0,96 → **perda de 4%**.
## Regra de três
- **Direta**: as grandezas crescem juntas (mais produtos → mais custo).
- **Inversa**: uma cresce e a outra diminui (mais operários → menos dias; mais velocidade → menos tempo).
- Na inversa, multiplique "em linha": 5 operários em 12 dias → 10 operários: 5 × 12 = 10 × x → x = **6 dias**.
## Regra de três composta
- Compare **cada grandeza com a incógnita** separadamente para decidir se é direta ou inversa.`,
      cards: [
        { f: 'Dois aumentos seguidos de 10% equivalem a quanto?', b: '21% (1,1 × 1,1 = 1,21).' },
        { f: 'Aumento de 20% seguido de desconto de 20%: o preço volta ao original?', b: 'Não. 1,2 × 0,8 = 0,96 → perda de 4%.' },
        { f: 'Quanto é 15% de 200?', b: '30 (0,15 × 200).' },
        { f: '5 operários fazem a obra em 12 dias. 10 operários fazem em quantos?', b: '6 dias (grandezas inversas: 5 × 12 = 10 × x).' },
        { f: 'Qual fator usar para um desconto de 30%?', b: 'Multiplicar por 0,70.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Um produto custava R$ 80,00 e teve aumento de 25%. Qual o novo preço?',
          ops: ['R$ 90,00', 'R$ 95,00', 'R$ 100,00', 'R$ 105,00', 'R$ 120,00'], ans: 2, com: 'Correta a C: 80 × 1,25 = 100.' },
        { tipo: 'me', enunc: 'Um salário teve aumento de 10% e, depois, mais 20%. O aumento total foi de:',
          ops: ['30%', '31%', '32%', '33%', '35%'], ans: 2, com: 'Correta a C: 1,10 × 1,20 = 1,32 → aumento de 32%. Porcentagens sucessivas se multiplicam, não se somam.' },
        { tipo: 'me', enunc: 'Seis máquinas iguais fazem um serviço em 10 horas. Quatro dessas máquinas, no mesmo ritmo, fariam o serviço em:',
          ops: ['6 horas', '12 horas', '14 horas', '15 horas', '16 horas'], ans: 3, com: 'Correta a D: grandezas inversas. 6 × 10 = 4 × x → x = 60/4 = 15 horas.' },
        { tipo: 'ce', enunc: 'Se um produto sofre aumento de 20% e, em seguida, desconto de 20%, seu preço final é igual ao inicial.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. 1,2 × 0,8 = 0,96, ou seja, o preço final é 4% menor que o inicial.' }
      ]
    },
    {
      id: 'contagem', nome: 'Contagem e probabilidade',
      resumo: `## Princípio fundamental da contagem
- Etapas independentes: **multiplique** as possibilidades. Ex.: 3 camisas e 4 calças → 12 combinações.
## Permutação
- Ordenar n elementos: **n!** Ex.: anagramas de AMOR = 4! = **24**.
- Com letras repetidas: n! dividido pelo fatorial de cada repetição. Ex.: ARARA = 5!/(3! × 2!) = **10**.
## Arranjo x Combinação
- **Arranjo** (a ordem **importa**: pódio, senha, cargos diferentes): A(n,p) = n!/(n−p)!
- **Combinação** (a ordem **não importa**: comissão, grupo): C(n,p) = n!/[p!(n−p)!]
- Teste: troque a ordem dos escolhidos. Mudou o resultado? Arranjo. Não mudou? Combinação.
## Probabilidade
- **P = casos favoráveis / casos possíveis**.
- Eventos independentes ("e"): **multiplique**. Ex.: duas caras em duas moedas = 1/2 × 1/2 = 1/4.
- Evento complementar: **P(não A) = 1 − P(A)**.`,
      cards: [
        { f: 'Quantos anagramas tem a palavra AMOR?', b: '4! = 24.' },
        { f: 'Quanto é C(5,2)?', b: '10 (5 × 4 / 2).' },
        { f: 'Escolher presidente e vice entre 10 pessoas: arranjo ou combinação?', b: 'Arranjo: a ordem importa (cargos diferentes). A(10,2) = 90.' },
        { f: 'Probabilidade de sair número par em um dado comum?', b: '3/6 = 1/2.' },
        { f: 'Se P(A) = 0,3, quanto é P(não A)?', b: '1 − 0,3 = 0,7.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Quantos anagramas tem a palavra PROVA?',
          ops: ['24', '60', '100', '120', '720'], ans: 3, com: 'Correta a D: 5 letras distintas → 5! = 120.' },
        { tipo: 'me', enunc: 'De quantas maneiras é possível formar uma comissão de 3 pessoas escolhidas entre 6 servidores?',
          ops: ['18', '20', '36', '120', '216'], ans: 1, com: 'Correta a B: a ordem não importa (combinação). C(6,3) = 6 × 5 × 4 / (3 × 2 × 1) = 20.' },
        { tipo: 'me', enunc: 'Lançando duas moedas comuns, qual a probabilidade de saírem duas caras?',
          ops: ['1/2', '1/3', '1/4', '1/6', '3/4'], ans: 2, com: 'Correta a C: eventos independentes → 1/2 × 1/2 = 1/4.' },
        { tipo: 'ce', enunc: 'Escolher 2 entre 8 candidatos para ocupar os cargos de diretor e vice-diretor é um caso de combinação, pois a ordem não importa.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. Os cargos são diferentes, então a ordem importa: é arranjo. A(8,2) = 56.' }
      ]
    }
  ]
});
