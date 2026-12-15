X('rlm', 'proposicoes', [
  ['ce', 'A sentença "Brasília é a capital do Brasil" é uma proposição.', true, 'Certo. É declarativa e pode ser julgada como verdadeira ou falsa.'],
  ['ce', 'A sentença "Estude para o concurso." é uma proposição lógica.', false, 'Errado. Frases imperativas (ordens) não são proposições.'],
  ['ce', 'A sentença "Ele é servidor público" é proposição, pois é declarativa.', false, 'Errado. "Ele" é indeterminado; trata-se de sentença aberta, que não pode ser julgada V ou F.'],
  ['ce', 'Se p é falsa, a proposição p → q é verdadeira, qualquer que seja q.', true, 'Certo. A condicional só é falsa em V → F; com antecedente falso, é sempre verdadeira.'],
  ['ce', 'Se q é verdadeira, a proposição p ∨ q é verdadeira, qualquer que seja p.', true, 'Certo. A disjunção só é falsa quando ambas são falsas.'],
  ['ce', 'Se p é verdadeira e q é falsa, então p ↔ q é verdadeira.', false, 'Errado. A bicondicional é verdadeira apenas quando os valores são iguais.'],
  ['ce', 'A proposição p ∨ ~p é uma tautologia.', true, 'Certo. Sempre uma das duas é verdadeira, logo a disjunção é sempre V.'],
  ['ce', 'A proposição p ∧ ~p é uma contradição.', true, 'Certo. p e ~p nunca são verdadeiras ao mesmo tempo.'],
  ['ce', 'A tabela-verdade de uma proposição com as proposições simples p, q, r e s, em que p aparece duas vezes, tem 32 linhas.', false, 'Errado. Contam-se proposições DISTINTAS: são 4 (p, q, r, s), logo 2⁴ = 16 linhas.'],
  ['me', 'Sabendo que p é V, q é V e r é F, o valor de (p ∧ q) → r é:', ['verdadeiro', 'falso', 'indeterminado', 'depende de r', 'tautológico'], 1, 'Correta a B: (V ∧ V) → F = V → F = F.'],
  ['me', 'Sabendo que p é F e q é V, assinale a proposição FALSA.', ['p → q', 'p ∨ q', '~p ∧ q', 'p ∧ q', 'q ∨ ~q'], 3, 'Correta a D: F ∧ V = F. A: F → V = V. B: F ∨ V = V. C: V ∧ V = V. E: tautologia.'],
  ['me', 'Quantas linhas tem a tabela-verdade de (p ∧ q) → (r ∨ ~p)?', ['4', '6', '8', '12', '16'], 2, 'Correta a C: há 3 proposições distintas (p, q, r), logo 2³ = 8 linhas.'],
  ['me', 'Na proposição "Se Ana passar no concurso, então ela será nomeada", é correto afirmar que:', ['ser nomeada é condição suficiente para passar.', 'passar no concurso é condição suficiente para ser nomeada.', 'passar no concurso é condição necessária para ser nomeada.', 'as duas são condições necessárias entre si.', 'não há relação de condição.'], 1, 'Correta a B: em p → q, p é condição suficiente para q, e q é condição necessária para p.'],
  ['ce', 'A disjunção exclusiva "Ou Pedro é juiz ou Pedro é promotor" é falsa quando Pedro é juiz e promotor.', true, 'Certo. A disjunção exclusiva é verdadeira apenas quando exatamente uma das partes é verdadeira.'],
  ['me', 'Qual das sentenças abaixo é uma proposição?', ['Que horas são?', 'Feche a porta.', 'x + 5 = 10', 'O número 7 é par.', 'Que prova difícil!'], 3, 'Correta a D: é declarativa e tem valor lógico (falso). As outras são pergunta, ordem, sentença aberta e exclamação.'],
  ['ce', 'A proposição "Se 2 + 2 = 5, então a Lua é feita de queijo" é verdadeira.', true, 'Certo. O antecedente é falso, e uma condicional com antecedente falso é sempre verdadeira.'],
  ['me', 'Se a proposição "p ∧ q" é verdadeira, então necessariamente:', ['p é falsa', 'q é falsa', 'p e q são verdadeiras', 'p é verdadeira e q é falsa', 'pelo menos uma é falsa'], 2, 'Correta a C: a conjunção só é verdadeira quando as duas componentes são verdadeiras.']
]);

X('rlm', 'negacao', [
  ['ce', 'A negação de "Nenhum servidor faltou" é "Todos os servidores faltaram".', false, 'Errado. A negação de "Nenhum A é B" é "Algum A é B": "Algum servidor faltou".'],
  ['ce', 'A negação de "Algum candidato foi aprovado" é "Nenhum candidato foi aprovado".', true, 'Certo. "Algum A é B" se nega com "Nenhum A é B".'],
  ['ce', 'A negação de "Se chove, a rua alaga" é "Se não chove, a rua não alaga".', false, 'Errado. ~(p → q) ≡ p ∧ ~q: "Chove e a rua não alaga".'],
  ['ce', 'A negação de "João é alto e Maria é baixa" é "João não é alto ou Maria não é baixa".', true, 'Certo. Lei de De Morgan: ~(p ∧ q) ≡ ~p ∨ ~q.'],
  ['ce', 'A negação de "x > 5" é "x < 5".', false, 'Errado. A negação de "maior que" é "menor ou igual": x ≤ 5.'],
  ['ce', 'A negação de "Ana estuda ou trabalha" é "Ana não estuda e não trabalha".', true, 'Certo. ~(p ∨ q) ≡ ~p ∧ ~q.'],
  ['ce', 'A negação de "Todo político é honesto" é "Algum político não é honesto".', true, 'Certo. "Todo A é B" se nega com "Algum A não é B".'],
  ['me', 'A negação de "Todos os processos foram arquivados" é:', ['Nenhum processo foi arquivado.', 'Algum processo não foi arquivado.', 'Todos os processos não foram arquivados.', 'Algum processo foi arquivado.', 'Nenhum processo deixou de ser arquivado.'], 1, 'Correta a B: basta um processo não arquivado para negar o "todos".'],
  ['me', 'A negação de "O servidor é pontual e eficiente" é:', ['O servidor não é pontual e não é eficiente.', 'O servidor não é pontual ou não é eficiente.', 'O servidor é pontual ou eficiente.', 'Se o servidor é pontual, é eficiente.', 'O servidor não é pontual, mas é eficiente.'], 1, 'Correta a B: ~(p ∧ q) ≡ ~p ∨ ~q.'],
  ['me', 'A negação de "Se o réu confessar, a pena será reduzida" é:', ['O réu não confessa e a pena não é reduzida.', 'Se o réu não confessar, a pena não será reduzida.', 'O réu confessa e a pena não será reduzida.', 'O réu confessa ou a pena é reduzida.', 'Se a pena for reduzida, o réu confessou.'], 2, 'Correta a C: mantém-se o antecedente e nega-se o consequente, ligados por "e".'],
  ['me', 'A negação de "Ou estudo ou trabalho" (disjunção exclusiva) é:', ['Não estudo e não trabalho.', 'Estudo se e somente se trabalho.', 'Estudo e trabalho.', 'Se estudo, não trabalho.', 'Não estudo ou não trabalho.'], 1, 'Correta a B: ~(p ⊻ q) ≡ p ↔ q.'],
  ['me', 'A negação de "Pedro não é médico" é:', ['Pedro é enfermeiro.', 'Pedro é médico.', 'Pedro não é enfermeiro.', 'Nenhum Pedro é médico.', 'Pedro talvez seja médico.'], 1, 'Correta a B: a negação de ~p é p (dupla negação).'],
  ['ce', 'A negação de "Algum aluno não estudou" é "Todo aluno estudou".', true, 'Certo. "Algum A não é B" se nega com "Todo A é B".'],
  ['ce', 'A negação de "Se Carlos é aprovado, então ele viaja" pode ser expressa por "Carlos é aprovado e não viaja".', true, 'Certo. ~(p → q) ≡ p ∧ ~q.'],
  ['me', 'A negação de "Joana é advogada ou não é juíza" é:', ['Joana não é advogada e é juíza.', 'Joana não é advogada ou é juíza.', 'Joana é advogada e é juíza.', 'Joana não é advogada e não é juíza.', 'Se Joana é advogada, ela é juíza.'], 0, 'Correta a A: ~(p ∨ ~q) ≡ ~p ∧ q.'],
  ['ce', 'A negação de "Pelo menos um candidato desistiu" é "Nenhum candidato desistiu".', true, 'Certo. "Pelo menos um" equivale a "algum", cuja negação é "nenhum".'],
  ['ce', 'Negar "Todos os dias chove" é afirmar "Todos os dias não chove".', false, 'Errado. A negação correta é "Algum dia não chove".']
]);

X('rlm', 'equivalencias', [
  ['ce', '"Se o servidor é estável, então foi aprovado em concurso" equivale a "Se não foi aprovado em concurso, então o servidor não é estável".', true, 'Certo. É a contrapositiva: p → q ≡ ~q → ~p.'],
  ['ce', '"Se chove, levo guarda-chuva" equivale a "Se levo guarda-chuva, então chove".', false, 'Errado. Essa é a recíproca, que não é equivalente.'],
  ['ce', '"Se chove, levo guarda-chuva" equivale a "Não chove ou levo guarda-chuva".', true, 'Certo. p → q ≡ ~p ∨ q.'],
  ['ce', '"Se não estudo, não passo" equivale a "Se passo, então estudo".', true, 'Certo. Contrapositiva de ~p → ~q é q → p.'],
  ['ce', 'p ↔ q é equivalente a (p → q) ∧ (q → p).', true, 'Certo. A bicondicional equivale à conjunção das duas condicionais.'],
  ['ce', '"Ana é rica ou Bia é feliz" equivale a "Se Ana não é rica, então Bia é feliz".', true, 'Certo. p ∨ q ≡ ~p → q.'],
  ['ce', 'A proposição ~(~p) é equivalente a p.', true, 'Certo. Dupla negação.'],
  ['me', 'É equivalente a "Se o processo é urgente, então tramita com prioridade":', ['Se tramita com prioridade, o processo é urgente.', 'Se o processo não é urgente, não tramita com prioridade.', 'O processo não é urgente ou tramita com prioridade.', 'O processo é urgente e tramita com prioridade.', 'O processo é urgente ou não tramita com prioridade.'], 2, 'Correta a C: p → q ≡ ~p ∨ q.'],
  ['me', 'A contrapositiva de "Se Marcos é juiz, então é bacharel em Direito" é:', ['Se Marcos é bacharel, é juiz.', 'Se Marcos não é juiz, não é bacharel.', 'Se Marcos não é bacharel em Direito, não é juiz.', 'Marcos é juiz e bacharel.', 'Marcos não é juiz ou não é bacharel.'], 2, 'Correta a C: ~q → ~p.'],
  ['me', 'É equivalente a "Não estudo ou sou aprovado":', ['Se estudo, sou aprovado.', 'Se sou aprovado, estudo.', 'Estudo e sou aprovado.', 'Se não estudo, não sou aprovado.', 'Estudo ou não sou aprovado.'], 0, 'Correta a A: ~p ∨ q ≡ p → q.'],
  ['me', 'Qual proposição NÃO é equivalente a "Se Lia trabalha, então recebe salário"?', ['Se Lia não recebe salário, então não trabalha.', 'Lia não trabalha ou recebe salário.', 'Se Lia recebe salário, então trabalha.', 'Não é verdade que Lia trabalha e não recebe salário.', 'Todas as anteriores são equivalentes.'], 2, 'Correta a C: é a recíproca, que não é equivalente. A é a contrapositiva, B é ~p ∨ q e D é ~(p ∧ ~q), todas equivalentes.'],
  ['ce', '"Se Pedro estuda, então não joga" equivale a "Se Pedro joga, então não estuda".', true, 'Certo. Contrapositiva de p → ~q é q → ~p.'],
  ['ce', 'A inversa de uma condicional (~p → ~q) é sempre equivalente à condicional original.', false, 'Errado. A inversa não é equivalente; ela equivale à recíproca.'],
  ['me', '"Não é verdade que o candidato estudou e não passou" é equivalente a:', ['O candidato não estudou e passou.', 'Se o candidato estudou, então passou.', 'O candidato estudou ou passou.', 'Se o candidato passou, estudou.', 'O candidato não estudou e não passou.'], 1, 'Correta a B: ~(p ∧ ~q) ≡ ~p ∨ q ≡ p → q.'],
  ['ce', '"Todo servidor é concursado" é equivalente a "Se é servidor, então é concursado".', true, 'Certo. A universal afirmativa pode ser escrita como condicional.'],
  ['me', 'É equivalente a "Se não chover, haverá jogo":', ['Se houver jogo, não choveu.', 'Chove ou há jogo.', 'Não chove e há jogo.', 'Se chover, não haverá jogo.', 'Chove e não há jogo.'], 1, 'Correta a B: ~p → q ≡ p ∨ q (nega o antecedente ~p, vira p, OU mantém q).'],
  ['ce', '"p ∧ q" é equivalente a "q ∧ p".', true, 'Certo. A conjunção é comutativa.']
]);

X('rlm', 'porcentagem', [
  ['me', 'Quanto é 30% de 250?', ['65', '70', '75', '80', '85'], 2, 'Correta a C: 0,30 × 250 = 75.'],
  ['me', 'Um produto de R$ 200,00 teve desconto de 15%. O preço final é:', ['R$ 160,00', 'R$ 165,00', 'R$ 170,00', 'R$ 175,00', 'R$ 185,00'], 2, 'Correta a C: 200 × 0,85 = 170.'],
  ['me', 'Um preço passou de R$ 50,00 para R$ 60,00. O aumento percentual foi de:', ['10%', '15%', '16,6%', '20%', '25%'], 3, 'Correta a D: aumento de 10 sobre 50 → 10/50 = 0,20 = 20%.'],
  ['me', 'Um preço caiu de R$ 80,00 para R$ 60,00. A redução foi de:', ['20%', '25%', '30%', '33%', '40%'], 1, 'Correta a B: redução de 20 sobre 80 → 20/80 = 25%.'],
  ['me', 'Dois descontos sucessivos de 10% equivalem a um desconto único de:', ['18%', '19%', '20%', '21%', '22%'], 1, 'Correta a B: 0,9 × 0,9 = 0,81 → desconto de 19%.'],
  ['me', 'Um salário de R$ 2.000,00 recebeu aumento de 5%. O novo salário é:', ['R$ 2.050,00', 'R$ 2.100,00', 'R$ 2.150,00', 'R$ 2.005,00', 'R$ 2.500,00'], 1, 'Correta a B: 2.000 × 1,05 = 2.100.'],
  ['me', 'Se 40% de um número é 120, esse número é:', ['48', '160', '280', '300', '480'], 3, 'Correta a D: 0,4 × x = 120 → x = 300.'],
  ['me', 'Um carro a 60 km/h faz um percurso em 4 horas. A 80 km/h, faria o mesmo percurso em:', ['2 h', '2,5 h', '3 h', '3,5 h', '5,3 h'], 2, 'Correta a C: grandezas inversas: 60 × 4 = 80 × t → t = 240/80 = 3 h.'],
  ['me', 'Se 3 kg de feijão custam R$ 24,00, quanto custam 5 kg?', ['R$ 30,00', 'R$ 35,00', 'R$ 38,00', 'R$ 40,00', 'R$ 45,00'], 3, 'Correta a D: grandezas diretas: 24/3 = 8 por kg → 5 × 8 = 40.'],
  ['me', 'Uma torneira enche um tanque em 6 horas. Três torneiras iguais, juntas, encheriam em:', ['1 h', '2 h', '3 h', '9 h', '18 h'], 1, 'Correta a B: mais torneiras, menos tempo (inversa): 1 × 6 = 3 × t → t = 2 h.'],
  ['me', 'Em uma turma de 40 alunos, 35% são homens. Quantas são as mulheres?', ['14', '22', '24', '26', '28'], 3, 'Correta a D: mulheres = 65% de 40 = 26.'],
  ['me', '4 servidores analisam 120 processos em 5 dias. Quantos processos 6 servidores analisam em 10 dias, no mesmo ritmo?', ['240', '300', '360', '400', '480'], 2, 'Correta a C: cada servidor analisa 120/(4×5) = 6 por dia. 6 servidores × 10 dias × 6 = 360.'],
  ['ce', 'Um aumento de 50% seguido de uma redução de 50% resulta no valor original.', false, 'Errado. 1,5 × 0,5 = 0,75: o valor final é 25% menor que o original.'],
  ['ce', 'Para calcular 25% de um valor, basta dividi-lo por 4.', true, 'Certo. 25% = 25/100 = 1/4.'],
  ['ce', 'Se um produto aumentou 100%, seu preço dobrou.', true, 'Certo. Aumento de 100% → multiplicar por 2.'],
  ['me', 'Um investimento de R$ 1.000,00 rende 10% ao mês, a juros compostos. Após 2 meses, o montante é:', ['R$ 1.100,00', 'R$ 1.200,00', 'R$ 1.210,00', 'R$ 1.220,00', 'R$ 1.300,00'], 2, 'Correta a C: 1.000 × 1,1 × 1,1 = 1.210.'],
  ['me', 'Uma loja vende um item por R$ 120,00, com lucro de 20% sobre o custo. O custo é:', ['R$ 90,00', 'R$ 96,00', 'R$ 100,00', 'R$ 104,00', 'R$ 144,00'], 2, 'Correta a C: custo × 1,2 = 120 → custo = 100.']
]);

X('rlm', 'contagem', [
  ['me', 'Quantos anagramas tem a palavra LIVRO?', ['24', '60', '100', '120', '720'], 3, 'Correta a D: 5 letras distintas → 5! = 120.'],
  ['me', 'Quantos anagramas tem a palavra BANANA?', ['30', '60', '120', '360', '720'], 1, 'Correta a B: 6 letras com A repetido 3 vezes e N 2 vezes → 6!/(3! × 2!) = 720/12 = 60.'],
  ['me', 'Uma senha tem 3 dígitos (0 a 9), podendo repetir. Quantas senhas são possíveis?', ['30', '100', '720', '900', '1.000'], 4, 'Correta a E: 10 × 10 × 10 = 1.000.'],
  ['me', 'Uma senha tem 3 dígitos distintos (0 a 9). Quantas senhas são possíveis?', ['504', '648', '720', '900', '1.000'], 2, 'Correta a C: 10 × 9 × 8 = 720.'],
  ['me', 'De quantos modos 4 pessoas podem sentar em 4 cadeiras enfileiradas?', ['4', '8', '16', '24', '256'], 3, 'Correta a D: 4! = 24.'],
  ['me', 'Em um grupo de 8 servidores, quantas duplas diferentes podem ser formadas?', ['16', '28', '56', '64', '40.320'], 1, 'Correta a B: combinação C(8,2) = 8 × 7 / 2 = 28.'],
  ['me', 'Entre 7 candidatos, de quantas formas é possível escolher 1º, 2º e 3º colocados?', ['21', '35', '210', '343', '5.040'], 2, 'Correta a C: a ordem importa (arranjo): 7 × 6 × 5 = 210.'],
  ['me', 'Ao lançar um dado comum, qual a probabilidade de sair um número maior que 4?', ['1/6', '1/3', '1/2', '2/3', '5/6'], 1, 'Correta a B: favoráveis {5, 6} = 2 de 6 → 2/6 = 1/3.'],
  ['me', 'Uma urna tem 3 bolas vermelhas e 7 azuis. Retirando uma ao acaso, a probabilidade de ser vermelha é:', ['3/7', '3/10', '7/10', '1/3', '1/2'], 1, 'Correta a B: 3 favoráveis em 10 possíveis.'],
  ['me', 'Lançando dois dados comuns, a probabilidade de a soma ser 7 é:', ['1/12', '1/9', '1/6', '7/36', '1/4'], 2, 'Correta a C: há 6 pares com soma 7 (1-6, 2-5, 3-4, 4-3, 5-2, 6-1) em 36 → 6/36 = 1/6.'],
  ['me', 'Se a probabilidade de chover amanhã é 0,35, a probabilidade de NÃO chover é:', ['0,35', '0,50', '0,55', '0,65', '0,75'], 3, 'Correta a D: 1 − 0,35 = 0,65.'],
  ['me', 'Com 4 camisas, 3 calças e 2 sapatos, quantos trajes diferentes (1 de cada) podem ser montados?', ['9', '12', '18', '24', '36'], 3, 'Correta a D: princípio multiplicativo: 4 × 3 × 2 = 24.'],
  ['ce', 'Formar uma comissão de 3 pessoas entre 10 é um problema de combinação.', true, 'Certo. Numa comissão sem cargos, a ordem dos escolhidos não importa.'],
  ['ce', 'Quanto vale 0! (zero fatorial)? Vale 0.', false, 'Errado. Por definição, 0! = 1.'],
  ['ce', 'Lançando uma moeda três vezes, a probabilidade de sair cara nas três é 1/8.', true, 'Certo. (1/2)³ = 1/8.'],
  ['me', 'Quanto vale C(6,2)?', ['12', '15', '30', '36', '720'], 1, 'Correta a B: 6 × 5 / 2 = 15.'],
  ['ce', 'A probabilidade de um evento pode ser maior que 1 quando ele é muito provável.', false, 'Errado. Toda probabilidade está entre 0 e 1 (0% e 100%).']
]);
