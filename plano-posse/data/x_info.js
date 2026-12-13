X('info', 'windows', [
  ['ce', 'No Windows, o atalho Win + E abre o Explorador de Arquivos.', true, 'Certo.'],
  ['ce', 'No Windows, Alt + Tab é usado para fechar a janela ativa.', false, 'Errado. Alt + Tab alterna entre janelas; quem fecha a janela ativa é Alt + F4.'],
  ['ce', 'Arquivos excluídos de um pendrive, em regra, não vão para a Lixeira do Windows.', true, 'Certo. Em unidades removíveis a exclusão costuma ser definitiva.'],
  ['ce', 'No Windows, a tecla F2 renomeia o arquivo ou pasta selecionado.', true, 'Certo.'],
  ['ce', 'O atalho Win + D fecha todos os programas abertos.', false, 'Errado. Win + D apenas mostra a área de trabalho, minimizando as janelas; não fecha programas.'],
  ['ce', 'O atalho Ctrl + Shift + Esc abre diretamente o Gerenciador de Tarefas.', true, 'Certo.'],
  ['ce', 'Arrastar um arquivo segurando a tecla Ctrl faz com que ele seja copiado.', true, 'Certo. Ctrl ao arrastar força a cópia, mesmo na mesma unidade.'],
  ['me', 'O atalho de teclado que abre a caixa "Executar" no Windows é:', ['Win + E', 'Win + R', 'Win + D', 'Ctrl + R', 'Alt + R'], 1, 'Correta a B: Win + R abre o Executar.'],
  ['me', 'No Windows, para selecionar vários arquivos NÃO adjacentes com o mouse, mantém-se pressionada a tecla:', ['Shift', 'Alt', 'Ctrl', 'Tab', 'Win'], 2, 'Correta a C: Ctrl seleciona itens alternados; Shift seleciona um intervalo contínuo.'],
  ['me', 'No Windows, para selecionar um INTERVALO contínuo de arquivos, clica-se no primeiro e, segurando uma tecla, no último. Que tecla?', ['Ctrl', 'Alt', 'Shift', 'Esc', 'Tab'], 2, 'Correta a C: Shift seleciona intervalos contínuos.'],
  ['me', 'O atalho que abre o histórico da área de transferência do Windows 10/11 é:', ['Ctrl + V', 'Win + V', 'Win + C', 'Ctrl + Shift + V', 'Alt + V'], 1, 'Correta a B: Win + V.'],
  ['me', 'Qual atalho desfaz a última ação na maioria dos programas do Windows?', ['Ctrl + Y', 'Ctrl + Z', 'Ctrl + X', 'Ctrl + D', 'Alt + Z'], 1, 'Correta a B: Ctrl + Z desfaz; Ctrl + Y refaz.'],
  ['me', 'O que acontece ao arrastar, sem tecla, um arquivo de uma pasta para outra na mesma unidade C:?', ['É copiado', 'É movido', 'É criado um atalho', 'É excluído', 'É compactado'], 1, 'Correta a B: na mesma unidade, arrastar move o arquivo.'],
  ['ce', 'A Lixeira permite restaurar arquivos excluídos com a tecla Delete do disco local, enquanto ela não for esvaziada.', true, 'Certo.'],
  ['me', 'A extensão de arquivo ".exe" no Windows indica, em geral:', ['um documento de texto', 'uma imagem', 'um programa executável', 'uma planilha', 'um arquivo compactado'], 2, 'Correta a C: .exe é arquivo executável, por isso merece cuidado em anexos.'],
  ['me', 'Arquivos com extensão ".zip" são, em geral:', ['vídeos', 'arquivos compactados', 'executáveis', 'páginas web', 'fontes'], 1, 'Correta a B: .zip indica arquivo compactado.'],
  ['ce', 'O atalho Win + I abre as Configurações do Windows.', true, 'Certo.']
]);

X('info', 'excel', [
  ['me', 'Se A1 = 5 e B1 = 3, o resultado de =A1^2-B1 é:', ['4', '7', '13', '22', '25'], 3, 'Correta a D: a potência vem primeiro: 5² − 3 = 25 − 3 = 22.'],
  ['me', 'Se A1 = 10, o resultado de =SE(A1>=7;"Aprovado";"Reprovado") é:', ['Aprovado', 'Reprovado', '10', 'VERDADEIRO', '#VALOR!'], 0, 'Correta a A: 10 >= 7 é verdadeiro, então retorna o segundo argumento.'],
  ['me', 'Para contar quantas células de A1:A20 contêm a palavra "Pago", usa-se:', ['=CONT.NÚM(A1:A20)', '=CONT.SE(A1:A20;"Pago")', '=SOMA(A1:A20;"Pago")', '=CONT.VALORES("Pago")', '=PROCV("Pago";A1:A20)'], 1, 'Correta a B: CONT.SE conta as células que atendem a um critério.'],
  ['me', 'Com A1 = 4, A2 = 8 e A3 = 12, o resultado de =MÁXIMO(A1:A3)-MÍNIMO(A1:A3) é:', ['4', '8', '12', '16', '24'], 1, 'Correta a B: 12 − 4 = 8.'],
  ['me', 'Ao copiar a fórmula =$A1+B$2 de C3 para D4, ela se torna:', ['=$A2+C$2', '=$A1+B$2', '=$B2+C$3', '=$A2+B$2', '=A2+C2'], 0, 'Correta a A: $A trava a coluna (linha 1 vira 2); B$2 trava a linha (coluna B vira C).'],
  ['me', 'O erro #NOME? aparece quando:', ['há divisão por zero', 'o nome de uma função foi digitado errado', 'o valor não foi encontrado', 'a referência foi excluída', 'o número é grande demais'], 1, 'Correta a B: o Excel não reconhece o texto como função ou nome.'],
  ['me', 'O erro #REF! indica:', ['texto em operação matemática', 'referência inválida, como célula excluída', 'função inexistente', 'divisão por zero', 'valor não disponível'], 1, 'Correta a B.'],
  ['me', 'O resultado de =SOMA(A1:A4) quando A1 = 2, A2 = 3, A3 = "texto" e A4 = 5 é:', ['10', '#VALOR!', '5', '7', '0'], 0, 'Correta a A: SOMA ignora textos em intervalos: 2 + 3 + 5 = 10.'],
  ['ce', 'No Excel, a fórmula =10/0 retorna o erro #DIV/0!.', true, 'Certo.'],
  ['ce', 'A função =CONT.VALORES conta apenas células que contêm números.', false, 'Errado. CONT.VALORES conta todas as células não vazias; CONT.NÚM conta só números.'],
  ['ce', 'No Excel, uma fórmula pode começar pelo sinal de igual (=).', true, 'Certo. É o início padrão de toda fórmula.'],
  ['ce', 'A referência $B$3 permanece igual ao copiar a fórmula para qualquer célula.', true, 'Certo. É referência absoluta.'],
  ['ce', 'Na função PROCV, usar FALSO no último argumento busca correspondência exata.', true, 'Certo. VERDADEIRO (ou omitido) faz busca aproximada.'],
  ['me', 'Se A1 = 3, B1 = 4 e C1 = 5, =MÉDIA(A1:C1) retorna:', ['3', '4', '5', '12', '4,5'], 1, 'Correta a B: (3 + 4 + 5) / 3 = 4.'],
  ['me', 'Com A1 = 2, o resultado de =(A1+3)*2 é:', ['7', '8', '10', '12', '16'], 2, 'Correta a C: parênteses primeiro: (2 + 3) × 2 = 10.'],
  ['me', 'Para somar valores de B1:B10 apenas quando a célula correspondente em A1:A10 for "Sul", usa-se:', ['=SOMA(B1:B10)', '=SOMASE(A1:A10;"Sul";B1:B10)', '=CONT.SE(A1:A10;"Sul")', '=SE(A1:A10="Sul")', '=SOMA(A1:A10;"Sul")'], 1, 'Correta a B: SOMASE(intervalo do critério; critério; intervalo da soma).'],
  ['ce', 'Pressionar F4 ao editar uma referência alterna entre referência relativa, absoluta e mista.', true, 'Certo.']
]);

X('info', 'internet', [
  ['ce', 'O protocolo HTTPS utiliza criptografia para proteger os dados trafegados entre o navegador e o site.', true, 'Certo. Usa TLS.'],
  ['ce', 'O cadeado na barra de endereços garante que o site é confiável e não é um golpe.', false, 'Errado. O cadeado indica conexão criptografada; sites de golpe também podem ter HTTPS.'],
  ['ce', 'O FTP é um protocolo voltado à transferência de arquivos.', true, 'Certo.'],
  ['ce', 'O DHCP é o protocolo que atribui automaticamente endereços IP aos dispositivos da rede.', true, 'Certo.'],
  ['ce', 'Uma intranet só pode ser acessada por meio de um navegador específico, diferente dos usados na internet.', false, 'Errado. A intranet usa as mesmas tecnologias da internet, inclusive navegadores comuns.'],
  ['ce', 'Cookies são pequenos arquivos gravados pelo site no navegador do usuário, usados, por exemplo, para manter o login.', true, 'Certo.'],
  ['ce', 'No Google Chrome, o atalho Ctrl + Shift + N abre uma janela anônima.', true, 'Certo.'],
  ['me', 'Em "https://www.gov.br/inss", a parte "gov.br" corresponde ao:', ['protocolo', 'domínio', 'caminho', 'porta', 'endereço IP'], 1, 'Correta a B: https é o protocolo; www.gov.br é o endereço do domínio; /inss é o caminho.'],
  ['me', 'O atalho comum aos principais navegadores para abrir uma nova aba é:', ['Ctrl + N', 'Ctrl + T', 'Ctrl + H', 'Ctrl + D', 'Ctrl + J'], 1, 'Correta a B: Ctrl + T. Ctrl + N abre nova janela.'],
  ['me', 'O atalho Ctrl + H, nos principais navegadores, abre:', ['os favoritos', 'os downloads', 'o histórico', 'uma janela anônima', 'a página inicial'], 2, 'Correta a C.'],
  ['me', 'O atalho Ctrl + D, nos principais navegadores, serve para:', ['duplicar a aba', 'adicionar a página aos favoritos', 'baixar a página', 'fechar a aba', 'abrir downloads'], 1, 'Correta a B.'],
  ['me', 'A rede que permite a parceiros externos acessar parte dos sistemas internos de uma empresa é a:', ['internet', 'intranet', 'extranet', 'LAN doméstica', 'rede P2P'], 2, 'Correta a C.'],
  ['me', 'O protocolo que garante a navegação segura e criptografada em sites é o:', ['HTTP', 'HTTPS', 'FTP', 'SMTP', 'POP3'], 1, 'Correta a B.'],
  ['me', 'Um mecanismo de busca como o Google, ao pesquisar "concurso INSS" entre aspas, retorna páginas com:', ['qualquer uma das palavras', 'a expressão exata', 'nenhuma das palavras', 'apenas imagens', 'apenas sites do governo'], 1, 'Correta a B: as aspas buscam a expressão exata.'],
  ['me', 'Para pesquisar apenas dentro de um site específico no Google, usa-se o operador:', ['site:', 'file:', 'link:', 'in:', 'only:'], 0, 'Correta a A: por exemplo, "edital site:gov.br".'],
  ['ce', 'No Google, o operador "filetype:pdf" restringe a busca a arquivos PDF.', true, 'Certo.'],
  ['ce', 'A navegação anônima impede que vírus sejam baixados para o computador.', false, 'Errado. Ela não protege contra malware; apenas não guarda histórico e cookies após fechar.']
]);

X('info', 'seguranca', [
  ['ce', 'O princípio da disponibilidade garante que a informação esteja acessível aos usuários autorizados sempre que necessário.', true, 'Certo.'],
  ['ce', 'O princípio da integridade garante que somente pessoas autorizadas tenham acesso à informação.', false, 'Errado. Esse é o princípio da confidencialidade. Integridade = informação não alterada indevidamente.'],
  ['ce', 'O keylogger é um tipo de spyware que captura o que é digitado no teclado.', true, 'Certo.'],
  ['ce', 'O cavalo de Troia se apresenta como programa útil, mas executa funções maliciosas ocultas.', true, 'Certo.'],
  ['ce', 'O firewall é suficiente para eliminar vírus já instalados no computador.', false, 'Errado. O firewall filtra tráfego de rede; remover vírus é papel do antivírus.'],
  ['ce', 'O pharming pode levar o usuário a um site falso mesmo quando ele digita corretamente o endereço do site verdadeiro.', true, 'Certo. Ele corrompe a resolução de nomes (DNS).'],
  ['ce', 'O backup incremental copia todos os arquivos alterados desde o último backup completo.', false, 'Errado. Essa é a definição de backup diferencial. O incremental copia o que mudou desde o último backup de qualquer tipo.'],
  ['ce', 'A autenticação em dois fatores combina, por exemplo, uma senha (algo que você sabe) com um código no celular (algo que você tem).', true, 'Certo.'],
  ['me', 'Um e-mail falso, imitando um banco, pede que o usuário clique num link e informe sua senha. Trata-se de:', ['worm', 'phishing', 'rootkit', 'backdoor', 'ransomware'], 1, 'Correta a B: phishing usa engenharia social para roubar dados.'],
  ['me', 'O malware que esconde a presença do invasor e de outros códigos maliciosos no sistema é o:', ['rootkit', 'adware', 'worm', 'keylogger', 'bot'], 0, 'Correta a A.'],
  ['me', 'Um computador infectado que passa a ser controlado remotamente e integra uma rede de máquinas "zumbis" faz parte de uma:', ['VPN', 'botnet', 'intranet', 'DMZ', 'extranet'], 1, 'Correta a B.'],
  ['me', 'Na criptografia assimétrica, para enviar uma mensagem sigilosa que só o destinatário leia, o remetente cifra com:', ['a sua chave privada', 'a chave pública do destinatário', 'a chave privada do destinatário', 'a sua chave pública', 'uma senha compartilhada'], 1, 'Correta a B: só a chave privada do destinatário consegue decifrar.'],
  ['me', 'Na assinatura digital, o remetente assina a mensagem com:', ['a chave pública do destinatário', 'a sua chave privada', 'a chave privada do destinatário', 'a sua chave pública', 'o certificado do destinatário'], 1, 'Correta a B: assina-se com a chave privada do remetente; qualquer um confere com a chave pública dele.'],
  ['me', 'O princípio que impede o autor de negar que enviou uma mensagem é o:', ['disponibilidade', 'confidencialidade', 'não repúdio', 'integridade', 'legalidade'], 2, 'Correta a C: não repúdio (irretratabilidade).'],
  ['me', 'Qual prática é mais recomendada para senhas?', ['Usar a data de nascimento', 'Usar a mesma senha em todos os sites', 'Usar senhas longas e diferentes, com gerenciador de senhas', 'Anotar a senha no monitor', 'Compartilhar com colegas de confiança'], 2, 'Correta a C.'],
  ['ce', 'O adware é um programa que exibe propagandas indesejadas ao usuário.', true, 'Certo.'],
  ['ce', 'Um worm precisa que o usuário execute um arquivo hospedeiro para se propagar.', false, 'Errado. Essa é característica do vírus; o worm se propaga sozinho.']
]);

X('info', 'email', [
  ['ce', 'Os destinatários incluídos no campo Cc podem ser vistos por todos os demais destinatários.', true, 'Certo. Só os do Cco ficam ocultos.'],
  ['ce', 'Ao clicar em "Responder a todos", a resposta é enviada também a quem estava em cópia oculta (Cco) na mensagem original.', false, 'Errado. Os destinatários em Cco não aparecem para os outros e não recebem a resposta.'],
  ['ce', 'O protocolo SMTP é usado para enviar mensagens de e-mail.', true, 'Certo.'],
  ['ce', 'O POP3, em sua configuração padrão, baixa as mensagens para o computador local.', true, 'Certo.'],
  ['ce', 'O webmail exige a instalação de um programa específico no computador.', false, 'Errado. O webmail é acessado pelo navegador.'],
  ['ce', 'Ao encaminhar uma mensagem, os anexos originais podem ser enviados junto.', true, 'Certo. Ao responder, em regra, os anexos não seguem.'],
  ['me', 'Um servidor quer enviar um e-mail a 50 cidadãos sem que um veja o endereço do outro. Ele deve colocar os endereços no campo:', ['Para', 'Cc', 'Cco', 'Assunto', 'Responder para'], 2, 'Correta a C.'],
  ['me', 'O protocolo que mantém as mensagens no servidor e sincroniza pastas entre vários dispositivos é o:', ['SMTP', 'POP3', 'IMAP', 'FTP', 'HTTP'], 2, 'Correta a C.'],
  ['me', 'No endereço "joao@tj.jus.br", a parte "tj.jus.br" é:', ['o nome do usuário', 'o domínio', 'o protocolo', 'a porta', 'o servidor POP'], 1, 'Correta a B.'],
  ['me', 'Mensagens não solicitadas, enviadas em massa, geralmente com propaganda, são chamadas de:', ['spam', 'cookie', 'firewall', 'backup', 'proxy'], 0, 'Correta a A.'],
  ['me', 'São exemplos de clientes de e-mail instalados no computador:', ['Chrome e Edge', 'Outlook e Thunderbird', 'Word e Excel', 'Windows e Linux', 'Google e Bing'], 1, 'Correta a B.'],
  ['me', 'Ao clicar em "Responder" (sem "a todos"), a resposta vai para:', ['todos os destinatários', 'apenas o remetente', 'apenas quem estava em Cc', 'apenas quem estava em Cco', 'ninguém'], 1, 'Correta a B.'],
  ['ce', 'É possível enviar e-mail para vários destinatários usando apenas o campo "Para".', true, 'Certo.'],
  ['ce', 'O símbolo @ em um endereço de e-mail separa o nome do usuário do domínio.', true, 'Certo.'],
  ['me', 'Qual atitude reduz o risco de golpes por e-mail?', ['Abrir anexos .exe de remetentes desconhecidos', 'Clicar em links para "atualizar cadastro"', 'Verificar o remetente e acessar o site digitando o endereço', 'Responder com a senha pedida', 'Desativar o antivírus'], 2, 'Correta a C.'],
  ['ce', 'O campo "Assunto" é obrigatório para que o e-mail seja enviado.', false, 'Errado. A maioria dos programas apenas avisa, mas permite enviar sem assunto.'],
  ['ce', 'O IMAP permite que mensagens lidas no celular apareçam como lidas também no computador.', true, 'Certo. É a sincronização com o servidor.']
]);
