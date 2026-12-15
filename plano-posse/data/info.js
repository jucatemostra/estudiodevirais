window.CONTENT = window.CONTENT || [];
window.CONTENT.push({
  id: 'info', nome: 'Noções de Informática', cor: '#00a888',
  topicos: [
    {
      id: 'windows', nome: 'Windows e atalhos',
      resumo: `## Atalhos que mais caem (Windows 10 e 11)
- **Ctrl + C / X / V**: copiar, recortar, colar. **Ctrl + Z**: desfazer. **Ctrl + Y**: refazer.
- **Win + E**: abre o Explorador de Arquivos.
- **Win + D**: mostra a área de trabalho.
- **Win + L**: bloqueia o computador.
- **Win + R**: abre o Executar.
- **Win + I**: abre as Configurações.
- **Win + V**: histórico da área de transferência.
- **Alt + Tab**: alterna entre janelas abertas. **Alt + F4**: fecha a janela ativa.
- **Ctrl + Shift + Esc**: abre o Gerenciador de Tarefas.
- **F2**: renomeia o item selecionado.
## Excluir arquivos
- **Delete**: envia o arquivo para a **Lixeira** (de onde pode ser restaurado).
- **Shift + Delete**: exclui **permanentemente**, sem passar pela Lixeira.
- Arquivos de **pendrive** ou unidade de rede, em regra, são excluídos sem ir para a Lixeira.
## Arrastar com o mouse
- Para a **mesma unidade** (C: para C:): **move**.
- Para **outra unidade** (C: para pendrive): **copia**.
- Segurando **Ctrl**: copia. Segurando **Shift**: move. Segurando **Alt** (ou Ctrl + Shift): cria **atalho**.`,
      cards: [
        { f: 'O que faz Shift + Delete?', b: 'Exclui o arquivo permanentemente, sem enviá-lo para a Lixeira.' },
        { f: 'Atalho para bloquear o Windows?', b: 'Win + L.' },
        { f: 'Atalho para renomear um arquivo?', b: 'F2.' },
        { f: 'Arrastar um arquivo para outra pasta da mesma unidade, sem tecla: copia ou move?', b: 'Move.' },
        { f: 'Atalho que abre direto o Gerenciador de Tarefas?', b: 'Ctrl + Shift + Esc.' },
        { f: 'O que faz Win + D?', b: 'Mostra a área de trabalho (minimiza/restaura as janelas).' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'No Windows, o atalho de teclado que bloqueia o computador é:',
          ops: ['Ctrl + L', 'Win + L', 'Alt + F4', 'Win + D', 'Ctrl + Alt + B'], ans: 1, com: 'Correta a B: Win + L bloqueia a sessão. Alt + F4 fecha a janela ativa e Win + D mostra a área de trabalho.' },
        { tipo: 'ce', enunc: 'No Windows, ao selecionar um arquivo do disco local e pressionar Shift + Delete, ele é enviado para a Lixeira.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. Shift + Delete exclui o arquivo permanentemente, sem passar pela Lixeira. Apenas Delete envia para a Lixeira.' },
        { tipo: 'me', enunc: 'Um usuário arrasta, sem pressionar nenhuma tecla, um arquivo da unidade C: para um pendrive. O resultado será:',
          ops: ['o arquivo será movido para o pendrive.', 'o arquivo será copiado para o pendrive.', 'será criado um atalho no pendrive.', 'o arquivo será excluído da unidade C: sem cópia.', 'o Windows exibirá erro de unidade.'],
          ans: 1, com: 'Correta a B: arrastar entre unidades diferentes copia o arquivo. Na mesma unidade, o arquivo seria movido.' }
      ]
    },
    {
      id: 'excel', nome: 'Planilhas (Excel)',
      resumo: `## Básico
- Toda fórmula começa com **=**.
- **:** indica intervalo → =SOMA(A1:A5) soma de A1 até A5.
- **;** separa argumentos → =SOMA(A1;A5) soma só A1 e A5.
- Ordem das operações: **^** (potência), depois **\\* e /**, depois **+ e −**. Ex.: =2+3\\*2 → **8**.
## Referências
- **A1**: relativa (muda ao copiar).
- **$A$1**: absoluta (não muda).
- **$A1** ou **A$1**: mista (trava só a coluna ou só a linha).
- A tecla **F4** alterna entre os tipos.
- Ex.: copiar =A1+B$1 de C1 para D2 → **=B2+C$1**.
## Funções que mais caem
- **=MÉDIA**, **=MÁXIMO**, **=MÍNIMO** (ignoram células vazias e textos).
- **=CONT.NÚM**: conta células com números. **=CONT.VALORES**: conta células não vazias. **=CONTAR.VAZIO**: conta vazias.
- **=CONT.SE(intervalo;critério)** e **=SOMASE(intervalo;critério;soma)**.
- **=SE(teste;valor_se_verdadeiro;valor_se_falso)**.
- **=PROCV(valor;tabela;coluna;FALSO)**: busca vertical (FALSO = correspondência exata).
## Erros
- **#DIV/0!**: divisão por zero. **#NOME?**: nome de função errado. **#REF!**: referência inválida. **#VALOR!**: tipo de dado errado. **#N/D**: valor não encontrado.`,
      cards: [
        { f: 'Diferença entre =SOMA(A1:A5) e =SOMA(A1;A5)?', b: '":" soma o intervalo de A1 a A5. ";" soma apenas A1 e A5.' },
        { f: 'O que significa $A$1?', b: 'Referência absoluta: coluna e linha não mudam ao copiar a fórmula.' },
        { f: 'Resultado de =2+3*2?', b: '8. A multiplicação é feita antes da soma.' },
        { f: 'O que indica o erro #DIV/0!?', b: 'Divisão por zero (ou por célula vazia).' },
        { f: 'Qual a diferença entre CONT.NÚM e CONT.VALORES?', b: 'CONT.NÚM conta só células com números; CONT.VALORES conta todas as não vazias.' },
        { f: 'A função MÉDIA considera células vazias?', b: 'Não, ela as ignora.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Numa planilha, A1 = 2, A2 = 4 e A3 = 6. O resultado de =SOMA(A1;A3) é:',
          ops: ['6', '8', '12', '2', '#VALOR!'], ans: 1, com: 'Correta a B: o ";" separa argumentos, então soma apenas A1 e A3: 2 + 6 = 8. Com ":" (A1:A3) o resultado seria 12.' },
        { tipo: 'me', enunc: 'A célula C1 contém =A1*$B$1. Ao copiar C1 para C2, a fórmula em C2 será:',
          ops: ['=A1*$B$1', '=A2*$B$2', '=A2*$B$1', '=B2*$B$1', '=A2*B2'], ans: 2, com: 'Correta a C: A1 é relativa e vira A2 (desceu uma linha). $B$1 é absoluta e não muda.' },
        { tipo: 'ce', enunc: 'Se A1 = 10, A2 = 8, A3 = 6 e A4 está vazia, a fórmula =MÉDIA(A1:A4) retorna 6.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. A função MÉDIA ignora células vazias: (10 + 8 + 6) / 3 = 8.' }
      ]
    },
    {
      id: 'internet', nome: 'Internet e navegadores',
      resumo: `## Protocolos
- **HTTP**: transferência de páginas web.
- **HTTPS**: HTTP com criptografia (TLS); o navegador mostra o **cadeado**.
- **DNS**: traduz nomes (www.site.com.br) em **endereços IP**.
- **FTP**: transferência de arquivos.
- **DHCP**: atribui endereço IP automaticamente aos dispositivos.
- **SMTP**: envio de e-mails. **POP3 / IMAP**: recebimento de e-mails.
## Redes
- **Internet**: rede mundial e pública.
- **Intranet**: rede **privada** de uma organização que usa as **mesmas tecnologias da internet** (navegador, HTTP).
- **Extranet**: acesso externo controlado à intranet (parceiros, fornecedores).
## Navegadores
- **Navegação anônima / privativa**: não guarda histórico, cookies e dados de formulário **depois que a janela é fechada**. **Não** esconde o acesso do provedor, da empresa ou dos sites.
- **Cookies**: pequenos arquivos que os sites gravam no navegador (login, preferências).
- Atalhos comuns: **Ctrl + T** nova aba; **Ctrl + Shift + T** reabre aba fechada; **Ctrl + H** histórico; **Ctrl + D** adiciona favorito; **F5** atualiza.
- Janela anônima: **Ctrl + Shift + N** (Chrome e Edge); **Ctrl + Shift + P** (Firefox).`,
      cards: [
        { f: 'Qual protocolo traduz nomes de domínio em IP?', b: 'DNS.' },
        { f: 'O que o HTTPS acrescenta ao HTTP?', b: 'Criptografia (TLS) na comunicação, indicada pelo cadeado.' },
        { f: 'O que é intranet?', b: 'Rede privada de uma organização que usa as mesmas tecnologias da internet.' },
        { f: 'Atalho para reabrir a última aba fechada?', b: 'Ctrl + Shift + T.' },
        { f: 'A navegação anônima esconde os sites acessados do provedor?', b: 'Não. Só evita que o próprio navegador guarde histórico e cookies após fechar.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'O protocolo responsável por traduzir nomes de domínio, como www.gov.br, em endereços IP é o:',
          ops: ['HTTP', 'FTP', 'DNS', 'SMTP', 'DHCP'], ans: 2, com: 'Correta a C: o DNS resolve nomes em endereços IP. O DHCP atribui IPs automaticamente aos dispositivos.' },
        { tipo: 'ce', enunc: 'A navegação anônima dos navegadores impede que o provedor de internet saiba quais sites foram acessados.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. A navegação privativa apenas não guarda histórico, cookies e dados localmente após fechar a janela. Provedor, rede da empresa e sites continuam vendo o acesso.' },
        { tipo: 'me', enunc: 'Uma rede privada de um órgão público, acessível apenas aos servidores e que utiliza os mesmos protocolos e navegadores da internet, é chamada de:',
          ops: ['extranet', 'intranet', 'internet', 'VPN pública', 'rede P2P'], ans: 1, com: 'Correta a B: intranet. A extranet é a extensão da intranet para usuários externos autorizados.' }
      ]
    },
    {
      id: 'seguranca', nome: 'Segurança da informação',
      resumo: `## Princípios
- **Confidencialidade**: só quem tem autorização acessa.
- **Integridade**: a informação não é alterada indevidamente.
- **Disponibilidade**: a informação está acessível quando necessário.
- Também: **autenticidade** (garantia do autor) e **não repúdio** (o autor não pode negar).
## Malwares
- **Vírus**: precisa de um **hospedeiro** (arquivo/programa) e de ser **executado**.
- **Worm**: **se propaga sozinho** pela rede, explorando falhas, sem hospedeiro.
- **Cavalo de Troia (trojan)**: parece útil, mas executa ações maliciosas escondidas.
- **Spyware**: espiona o usuário (keylogger captura teclas; screenlogger captura tela).
- **Ransomware**: **criptografa** os dados e exige **resgate**.
- **Backdoor**: abre uma "porta dos fundos" para acesso remoto.
- **Bot / botnet**: computador controlado remotamente, em rede de "zumbis".
- **Rootkit**: esconde a presença do invasor no sistema.
## Golpes
- **Phishing**: mensagem falsa (e-mail, SMS) para roubar dados.
- **Pharming**: corrompe o **DNS** e leva a vítima a um site falso mesmo digitando o endereço certo.
## Proteções
- **Firewall**: filtra o tráfego da rede. **Não** é antivírus.
- **Assinatura digital**: garante **autenticidade, integridade e não repúdio**, mas **não** garante confidencialidade.
## Backup
- **Completo**: copia tudo.
- **Incremental**: copia o que mudou desde o **último backup de qualquer tipo**.
- **Diferencial**: copia o que mudou desde o **último backup completo**.`,
      cards: [
        { f: 'Diferença entre vírus e worm?', b: 'Vírus precisa de hospedeiro e de execução. Worm se propaga sozinho pela rede.' },
        { f: 'O que faz um ransomware?', b: 'Criptografa os dados da vítima e pede resgate para liberá-los.' },
        { f: 'Phishing x pharming?', b: 'Phishing: mensagem falsa para enganar. Pharming: corrompe o DNS e redireciona para site falso.' },
        { f: 'A assinatura digital garante confidencialidade?', b: 'Não. Garante autenticidade, integridade e não repúdio.' },
        { f: 'Backup diferencial copia o quê?', b: 'Tudo o que mudou desde o último backup COMPLETO.' },
        { f: 'Firewall é antivírus?', b: 'Não. O firewall filtra o tráfego de rede.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'O código malicioso capaz de se propagar automaticamente pelas redes, explorando vulnerabilidades, sem precisar de um arquivo hospedeiro, é o:',
          ops: ['vírus', 'worm', 'cavalo de Troia', 'spyware', 'rootkit'], ans: 1, com: 'Correta a B: o worm se replica sozinho pela rede. O vírus depende de hospedeiro e de execução.' },
        { tipo: 'ce', enunc: 'A assinatura digital garante a confidencialidade do conteúdo da mensagem assinada.',
          ops: ['Certo', 'Errado'], ans: 1, com: 'Errado. A assinatura digital garante autenticidade, integridade e não repúdio. Confidencialidade exige criptografia do conteúdo.' },
        { tipo: 'me', enunc: 'O tipo de backup que copia todos os arquivos alterados desde o último backup completo é o:',
          ops: ['incremental', 'diferencial', 'espelho', 'diário', 'normal'], ans: 1, com: 'Correta a B: diferencial. O incremental copia o que mudou desde o último backup de qualquer tipo.' },
        { tipo: 'ce', enunc: 'Ransomware é um tipo de código malicioso que torna os dados inacessíveis, geralmente por criptografia, e exige pagamento de resgate.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. Essa é exatamente a definição de ransomware.' }
      ]
    },
    {
      id: 'email', nome: 'Correio eletrônico',
      resumo: `## Campos da mensagem
- **Para**: destinatários principais.
- **Cc** (cópia): destinatários em cópia, **visíveis** a todos.
- **Cco** (cópia oculta): destinatários que **não são vistos** pelos demais.
## Ações
- **Responder**: só para o remetente.
- **Responder a todos**: remetente + destinatários de Para e Cc (quem estava em Cco **não** aparece para os outros).
- **Encaminhar**: envia a mensagem (com anexos) para outra pessoa.
## Protocolos
- **SMTP**: **envio** de mensagens.
- **POP3**: **baixa** as mensagens para o computador (em regra, retirando-as do servidor).
- **IMAP**: **sincroniza** as mensagens, que **permanecem no servidor** e aparecem iguais em vários dispositivos.
## Formas de acesso
- **Webmail**: pelo navegador (ex.: Gmail na web).
- **Cliente de e-mail**: programa instalado (ex.: Outlook, Thunderbird).
- Endereço: **usuario@dominio**.`,
      cards: [
        { f: 'Qual campo envia cópia sem que os outros vejam?', b: 'Cco (cópia carbono oculta).' },
        { f: 'Qual protocolo envia e-mails?', b: 'SMTP.' },
        { f: 'IMAP x POP3?', b: 'IMAP mantém as mensagens no servidor e sincroniza; POP3 baixa para o computador.' },
        { f: '"Responder a todos" inclui quem estava em Cco?', b: 'Não. Inclui o remetente e quem estava em Para e Cc.' }
      ],
      questoes: [
        { tipo: 'me', enunc: 'Ao enviar um e-mail, o campo que permite incluir destinatários sem que os demais saibam que eles receberam a mensagem é o:',
          ops: ['Para', 'Cc', 'Cco', 'Assunto', 'Responder a'], ans: 2, com: 'Correta a C: Cco é a cópia oculta. Os destinatários em Cc ficam visíveis a todos.' },
        { tipo: 'ce', enunc: 'O protocolo IMAP permite acessar as mensagens mantidas no servidor, sincronizando-as entre diferentes dispositivos.',
          ops: ['Certo', 'Errado'], ans: 0, com: 'Certo. Por isso, com IMAP, a mesma caixa de entrada aparece no celular e no computador.' },
        { tipo: 'me', enunc: 'O protocolo utilizado para o ENVIO de mensagens de correio eletrônico é o:',
          ops: ['POP3', 'IMAP', 'SMTP', 'FTP', 'DNS'], ans: 2, com: 'Correta a C: SMTP envia. POP3 e IMAP são usados para receber/acessar mensagens.' }
      ]
    }
  ]
});
