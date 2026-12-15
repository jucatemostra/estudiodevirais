// helper para banco ampliado: X(materia, topico, [[tipo, enunciado, alternativas|gabaritoCE, gabarito|comentario, comentario]])
window.XQ = [];
window.X = function (s, t, list) {
  list.forEach(r => {
    if (r[0] === 'ce') window.XQ.push({ s, t, q: { tipo: 'ce', enunc: r[1], ops: ['Certo', 'Errado'], ans: r[2] ? 0 : 1, com: r[3] } });
    else window.XQ.push({ s, t, q: { tipo: 'me', enunc: r[1], ops: r[2], ans: r[3], com: r[4] } });
  });
};
