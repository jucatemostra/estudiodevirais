// junta o banco ampliado aos tópicos
(window.XQ || []).forEach(x => {
  const s = window.CONTENT.find(m => m.id === x.s); if (!s) return;
  const t = s.topicos.find(t => t.id === x.t); if (!t) return;
  t.questoes.push(x.q);
});
