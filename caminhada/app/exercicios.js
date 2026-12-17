// Biblioteca de exercícios de apoio (aquecimento e fortalecimento leve).
// video: arquivo em app/aulas/ (gerado depois com IA). Sem vídeo, mostra só o mapa.
const EXERCICIOS = {
  marcha: {
    nome: 'Marcha no lugar', tempo: '1 min', video: 'aulas/marcha.mp4',
    musc: ['flexores', 'quadriceps', 'abdomen'],
    passos: ['Fique em pé, com a coluna reta.', 'Levante um joelho de cada vez, sem pressa.', 'Balance os braços junto, como se estivesse andando.'],
    dica: 'Com dor no joelho? Levante só um pouco o pé do chão.'
  },
  calcanhar: {
    nome: 'Subir na ponta dos pés', tempo: '12 vezes', video: 'aulas/calcanhar.mp4',
    musc: ['panturrilha'],
    passos: ['Apoie as mãos no encosto de uma cadeira.', 'Suba devagar na ponta dos pés.', 'Desça contando até 3.'],
    dica: 'A panturrilha é o "segundo coração": ajuda o sangue a voltar das pernas.'
  },
  cadeira: {
    nome: 'Sentar e levantar da cadeira', tempo: '10 vezes', video: 'aulas/cadeira.mp4',
    musc: ['quadriceps', 'gluteos'],
    passos: ['Sente na ponta de uma cadeira firme.', 'Cruze os braços no peito e levante sem usar as mãos.', 'Sente de novo bem devagar.'],
    dica: 'Se estiver difícil, use as mãos nos joelhos para ajudar.'
  },
  lateral: {
    nome: 'Perna para o lado', tempo: '10 de cada lado', video: 'aulas/lateral.mp4',
    musc: ['gluteo_medio'],
    passos: ['Segure no encosto da cadeira.', 'Leve uma perna esticada para o lado, sem inclinar o corpo.', 'Volte devagar e troque de perna.'],
    dica: 'Esse músculo dá equilíbrio e protege o quadril.'
  },
  extensao: {
    nome: 'Esticar a perna sentada', tempo: '10 de cada lado', video: 'aulas/extensao.mp4',
    musc: ['quadriceps'],
    passos: ['Sentada, costas apoiadas.', 'Estique uma perna até ficar reta e segure 2 segundos.', 'Desça devagar e troque.'],
    dica: 'Fortalece a coxa, que sustenta o joelho.'
  },
  ponte: {
    nome: 'Ponte de glúteo', tempo: '10 vezes', video: 'aulas/ponte.mp4',
    musc: ['gluteos', 'posteriores', 'lombar'],
    passos: ['Deite de barriga para cima, joelhos dobrados.', 'Suba o quadril apertando o bumbum.', 'Desça devagar.'],
    dica: 'Pode fazer na cama, se descer ao chão for difícil.'
  },
  ombros: {
    nome: 'Círculos com os ombros', tempo: '30 s', video: 'aulas/ombros.mp4',
    musc: ['ombros', 'trapezio'],
    passos: ['Braços soltos ao lado do corpo.', 'Faça círculos grandes com os ombros para trás.', 'Respire fundo e devagar.'],
    dica: 'Ajuda a postura e solta o pescoço.'
  },
  alonga: {
    nome: 'Alongar a panturrilha na parede', tempo: '20 s de cada lado', video: 'aulas/alonga.mp4',
    musc: ['panturrilha', 'posteriores'],
    passos: ['Mãos na parede, uma perna à frente e outra atrás.', 'Calcanhar de trás no chão.', 'Incline o corpo para a parede até sentir alongar.'],
    dica: 'Sem balançar. Alongamento é parado.'
  }
};

// Rotina de apoio por semana (aquecimento antes, fortalecimento/alongamento depois)
const ROTINA = [
  { antes: ['marcha', 'ombros'], depois: ['alonga'] },
  { antes: ['marcha', 'calcanhar'], depois: ['cadeira', 'alonga'] },
  { antes: ['marcha', 'calcanhar'], depois: ['cadeira', 'lateral', 'alonga'] },
  { antes: ['marcha', 'ombros', 'calcanhar'], depois: ['cadeira', 'lateral', 'ponte', 'alonga'] }
];

const NOMES = {
  ombros: 'Ombros', abdomen: 'Abdômen', flexores: 'Frente do quadril', quadriceps: 'Coxa (frente)',
  trapezio: 'Trapézio', lombar: 'Lombar', gluteo_medio: 'Lateral do bumbum', gluteos: 'Glúteos',
  posteriores: 'Coxa (trás)', panturrilha: 'Panturrilha'
};
