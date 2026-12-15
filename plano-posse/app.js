/* Plano Posse · app de estudo para concursos de nível médio (100% no navegador) */
(function () {
'use strict';

/* ---------- dados ---------- */
const ALL = window.CONTENT;
const S = {}; ALL.forEach(s => S[s.id] = s);
let SUBJ = ALL.filter(s => !s.trilha);
function setSubj(conc) { SUBJ = ALL.filter(s => !s.trilha || (conc && s.trilha.includes(conc))); }
const SIGLA = { port: 'PT', rlm: 'RL', info: 'IN', const: 'DC', adm: 'DA', etica: 'ET', l8112: '8112', penal: 'DP', procpenal: 'PP', seguridade: 'SS' };
const CONCURSOS = {
  tribunais: { nome: 'Tribunais (TJ, TRT, TRE)', desc: 'Técnico Judiciário · inclui Lei 8.112 e Ética', w: { port: 1.3, rlm: 0.8, info: 0.8, const: 1.1, adm: 1.1, l8112: 1.0, etica: 0.6 } },
  inss: { nome: 'INSS', desc: 'Técnico do Seguro Social · inclui Seguridade, Lei 8.112 e Ética', w: { port: 1.1, rlm: 0.9, info: 1.0, const: 0.8, adm: 0.8, seguridade: 1.3, l8112: 0.8, etica: 0.7 } },
  policial: { nome: 'Carreiras policiais', desc: 'Agente, escrivão e similares · inclui Penal, Processo Penal e Ética', w: { port: 1.2, rlm: 0.9, info: 0.9, const: 1.0, adm: 0.7, penal: 1.2, procpenal: 1.1, etica: 0.5 } },
  prefeitura: { nome: 'Prefeituras e Câmaras', desc: 'Assistente / Agente administrativo · inclui Ética', w: { port: 1.3, rlm: 1.1, info: 1.0, const: 0.8, adm: 0.9, etica: 0.6 } },
  geral: { nome: 'Ainda não escolhi', desc: 'Base comum de nível médio + Ética', w: { port: 1, rlm: 1, info: 1, const: 1, adm: 1, etica: 0.6 } }
};
const NIVEL_F = { 1: 1.35, 2: 1.0, 3: 0.7 };
const DIAS = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
const DIAS_L = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];
const NEW_PER_DAY = 20;

// flashcards extras gerados das questões comentadas (o conteúdo já revisado vira card de lembrança ativa)
const NAO_CARD = /\b(I|II|III)\b|itens|abaixo|a seguir|seguintes|alternativa/i;
ALL.forEach(s => s.topicos.forEach(t => {
  if (t._qc) return; t._qc = 1;
  t.questoes.forEach(q => {
    if (q.tipo === 'ce') t.cards.push({ f: `**Certo ou errado?** ${q.enunc}`, b: q.com, dq: 1 });
    else if (!NAO_CARD.test(q.enunc) && q.ops && q.ops[q.ans]) t.cards.push({ f: q.enunc, b: `**${q.ops[q.ans]}** ${q.com}`, dq: 1 });
  });
}));

// índice de questões e cards
const Q = {}, C = {};
ALL.forEach(s => s.topicos.forEach((t, ti) => {
  t.questoes.forEach((q, i) => { Q[`${s.id}.${t.id}.${i}`] = Object.assign({ s: s.id, t: t.id, ti }, q); });
  t.cards.forEach((c, i) => { C[`${s.id}.${t.id}.${i}`] = Object.assign({ s: s.id, t: t.id }, c); });
}));
const topicOf = (s, tid) => S[s].topicos.find(t => t.id === tid);

/* ---------- datas ---------- */
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const parse = s => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const addDays = (s, n) => { const d = parse(s); d.setDate(d.getDate() + n); return ymd(d); };
const today = () => ymd(new Date());
const monday = s => { const d = parse(s); const k = (d.getDay() + 6) % 7; d.setDate(d.getDate() - k); return ymd(d); };
const diffDays = (a, b) => Math.round((parse(b) - parse(a)) / 864e5);
const fmtDate = s => { const d = parse(s); return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}`; };
const fmtMin = m => m >= 60 ? `${Math.floor(m / 60)}h${m % 60 ? pad(m % 60) : ''}` : `${m} min`;
const r5 = n => Math.max(5, Math.round(n / 5) * 5);

/* ---------- estado ---------- */
const KEY = 'plano_posse_v1';
let st = load();
function blank() { return { acesso: null, profile: null, week: null, ptr: {}, qlog: {}, cards: {}, newDay: { d: '', n: 0 }, days: {}, cardsTotal: 0 }; }
function load() { try { return Object.assign(blank(), JSON.parse(localStorage.getItem(KEY)) || {}); } catch (e) { return blank(); } }
function save() { localStorage.setItem(KEY, JSON.stringify(st)); }
function dayLog(d = today()) { return st.days[d] || (st.days[d] = { min: 0, q: 0, ok: 0, c: 0 }); }

/* ---------- desempenho ---------- */
function subjStats(s) {
  let n = 0, ok = 0;
  for (const id in st.qlog) if (id.startsWith(s + '.')) { n += st.qlog[id].n; ok += st.qlog[id].ok; }
  return { n, ok, acc: n ? ok / n : null };
}
function topicStats(s, tid) {
  let n = 0, ok = 0;
  for (const id in st.qlog) if (id.startsWith(`${s}.${tid}.`)) { n += st.qlog[id].n; ok += st.qlog[id].ok; }
  return { n, ok, acc: n ? ok / n : null };
}
function weights() {
  const p = st.profile, base = CONCURSOS[p.concurso].w, out = {};
  SUBJ.forEach(s => {
    const nf = NIVEL_F[p.nivel[s.id] || 2];
    const ss = subjStats(s.id);
    let f = nf;
    if (ss.n >= 6) {
      const pf = Math.min(1.5, Math.max(0.65, 1 + (0.75 - ss.acc) * 1.2));
      const w = Math.min(1, ss.n / 20);
      f = nf * (1 - w) + pf * w;
    }
    out[s.id] = (base[s.id] || 0.8) * f;
  });
  return out;
}
function retaFinal() { const p = st.profile; return p.prova && diffDays(today(), p.prova) <= 30 && diffDays(today(), p.prova) >= 0; }

/* ---------- plano semanal ---------- */
function dayShape() {
  const daily = Math.round(st.profile.horas * 60);
  const rev = Math.min(30, Math.max(10, r5(daily * 0.15)));
  const study = daily - rev;
  const len = study >= 100 ? 50 : 25;
  const n = Math.max(1, Math.round(study / len));
  return { rev, n, blk: r5(study / n) };
}
function buildWeek() {
  const mon = today();
  const sh = dayShape();
  const plan = {};
  for (let i = 0; i < 7; i++) {
    const d = addDays(mon, i);
    if (!st.profile.dias.includes(parse(d).getDay())) continue;
    plan[d] = [{ s: 'rev', min: sh.rev, tipo: 'rev', done: false }];
  }
  st.week = { id: mon, plan, shape: sh };
  rebalance();
}
function rebalance() {
  const w = st.week, sh = w.shape, td = today();
  const days = Object.keys(w.plan).sort();
  const totalSlots = days.length * sh.n;
  const wt = weights(); const sum = Object.values(wt).reduce((a, b) => a + b, 0);
  const target = {}; SUBJ.forEach(s => target[s.id] = totalSlots * sh.blk * wt[s.id] / sum);
  const doneMin = {}; SUBJ.forEach(s => doneMin[s.id] = 0);
  days.forEach(d => w.plan[d].forEach(b => { if (b.done && b.s !== 'rev') doneMin[b.s] += b.min; }));
  // limpa blocos não feitos de hoje em diante e preenche de novo
  const assigned = Object.assign({}, doneMin);
  const ptr = Object.assign({}, st.ptr);
  const reta = retaFinal();
  days.filter(d => d >= td).forEach(d => {
    const keep = w.plan[d].filter(b => b.done || b.tipo === 'rev');
    const doneStudy = keep.filter(b => b.tipo !== 'rev').length;
    let prev = null;
    const fresh = [];
    for (let k = doneStudy; k < sh.n; k++) {
      const order = SUBJ.map(s => s.id).sort((a, b) => (target[b] - assigned[b]) - (target[a] - assigned[a]));
      let pick = order[0];
      if (pick === prev && order.length > 1) pick = order[1];
      assigned[pick] += sh.blk; prev = pick;
      const tops = S[pick].topicos;
      const ti = (ptr[pick] || 0) % tops.length; ptr[pick] = ti + 1;
      fresh.push({ s: pick, min: sh.blk, tipo: reta ? 'questoes' : 'estudo', t: tops[ti].id, done: false });
    }
    const rev = keep.find(b => b.tipo === 'rev');
    w.plan[d] = [rev, ...keep.filter(b => b.tipo !== 'rev'), ...fresh].filter(Boolean);
  });
  save();
}
function ensureWeek() {
  if (!st.profile) return;
  if (!st.week || diffDays(st.week.id, today()) >= 7 || diffDays(st.week.id, today()) < 0) buildWeek(); else rebalance();
}
function missedCount() {
  if (!st.week) return 0;
  const td = today(); let n = 0;
  for (const d in st.week.plan) if (d < td) st.week.plan[d].forEach(b => { if (!b.done && b.tipo !== 'rev') n++; });
  return n;
}
function streak() {
  let n = 0, d = today();
  if (!(st.days[d] && (st.days[d].min || st.days[d].q || st.days[d].c))) d = addDays(d, -1);
  while (st.days[d] && (st.days[d].min || st.days[d].q || st.days[d].c)) { n++; d = addDays(d, -1); }
  return n;
}

/* ---------- flashcards (repetição espaçada) ---------- */
function dueCards(filter) {
  const td = today(); const due = [], fresh = [];
  for (const id in C) {
    if (filter && C[id].s !== filter) continue;
    if (!S[C[id].s] || !SUBJ.includes(S[C[id].s])) continue;
    const c = st.cards[id];
    if (!c) fresh.push(id); else if (c.due <= td) due.push(id);
  }
  if (st.newDay.d !== td) st.newDay = { d: td, n: 0 };
  const left = Math.max(0, NEW_PER_DAY - st.newDay.n);
  // novos seguem a ordem do plano: matérias com mais peso primeiro
  // intercala os novos entre as matérias (um de cada por vez)
  const bySub = {}; fresh.forEach(id => (bySub[C[id].s] = bySub[C[id].s] || []).push(id));
  const mixed = []; let more = true;
  for (let k = 0; more; k++) { more = false; SUBJ.forEach(m => { const l = bySub[m.id]; if (l && l[k]) { mixed.push(l[k]); more = true; } }); }
  return { due, fresh: mixed.slice(0, left), freshTotal: fresh.length };
}
function previewIv(id, g) {
  const c = st.cards[id] || { ef: 2.5, iv: 0, reps: 0 };
  return nextState(c, g).iv;
}
function nextState(c, g) {
  let { ef, iv, reps } = c;
  if (g === 0) return { ef: Math.max(1.3, ef - 0.2), iv: 0, reps: 0 };
  if (reps === 0) iv = g === 3 ? 3 : 1;
  else if (reps === 1) iv = g === 1 ? 2 : g === 2 ? 3 : 5;
  else iv = Math.max(iv + 1, Math.round(iv * (g === 1 ? 1.2 : g === 2 ? ef : ef * 1.3)));
  ef = Math.max(1.3, ef + (g === 1 ? -0.15 : g === 3 ? 0.15 : 0));
  return { ef, iv, reps: reps + 1 };
}
function gradeCard(id, g) {
  const isNew = !st.cards[id];
  const c = st.cards[id] || { ef: 2.5, iv: 0, reps: 0 };
  const n = nextState(c, g);
  st.cards[id] = Object.assign(n, { due: addDays(today(), n.iv) });
  if (isNew) st.newDay.n++;
  st.cardsTotal++; dayLog().c++;
  save();
}
const ivLabel = iv => iv === 0 ? 'agora' : iv === 1 ? '1 dia' : iv < 30 ? `${iv} dias` : `${Math.round(iv / 30)} mês`;

/* ---------- utilidades de UI ---------- */
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const md = s => esc(s).replace(/\\\*/g, '*').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
function renderResumo(txt) {
  let html = '', open = false;
  txt.split('\n').forEach(line => {
    line = line.trim(); if (!line) return;
    if (line.startsWith('## ')) { if (open) { html += '</ul>'; open = false; } html += `<h4>${md(line.slice(3))}</h4>`; }
    else if (line.startsWith('- ')) { if (!open) { html += '<ul>'; open = true; } html += `<li>${md(line.slice(2))}</li>`; }
    else html += `<p>${md(line)}</p>`;
  });
  if (open) html += '</ul>';
  return `<div class="resumo">${html}</div>`;
}
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('on'), 2400); }
const CHECK = '<svg viewBox="0 0 24 24"><path d="M5 12l5 5L20 7"/></svg>';
const BACK = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M15 18l-6-6 6-6"/></svg>';
function subIcon(s) { return `<span class="ic" style="background:${S[s].cor}">${SIGLA[s]}</span>`; }
function pct(x) { return x == null ? '—' : Math.round(x * 100) + '%'; }

/* ---------- acesso (comprador Kiwify) ---------- */
const BUY_URL = 'https://pay.kiwify.com.br/gKBuxPd'; // checkout Kiwify
const GATE = /^https?:$/.test(location.protocol) && !/^(localhost|127\.)/.test(location.hostname);
function needGate() { return GATE && !(st.acesso && st.acesso.ok); }
function revalidate() {
  if (!GATE || !st.acesso || Date.now() - (st.acesso.check || 0) < 3 * 864e5) return;
  fetch('/api/acesso', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email: st.acesso.email, token: st.acesso.token }) })
    .then(r => r.json()).then(d => { if (d.ok) { st.acesso.check = Date.now(); save(); } else if (d.erro) { st.acesso = null; save(); render(); } }).catch(() => {});
}
const TRIAL_Q = 15, TRIAL_C = 15;
function trial() { return needGate(); }
function trialData() { return st.trial || (st.trial = { q: 0, c: 0 }); }
let trialStarted = false;

/* ---------- contato e funil ---------- */
const WHATS = ''; // número do WhatsApp com DDI, ex.: 5511999999999 (vazio = botão escondido)
const UTM = (location.search.match(/utm_content=([\w-]+)/) || [])[1] || (sessionStorage.getItem('pp_utm') || '');
if (UTM) sessionStorage.setItem('pp_utm', UTM);
function track(ev, extra) {
  if (!GATE) return;
  try { const body = JSON.stringify({ ev, x: extra || '', utm: UTM }); if (navigator.sendBeacon) navigator.sendBeacon('/api/evento', new Blob([body], { type: 'application/json' })); else fetch('/api/evento', { method: 'POST', body, keepalive: true }); } catch (e) {}
}

/* ---------- página de venda ---------- */
function stats() {
  const qs = Object.keys(Q).length, cs = Object.keys(C).length;
  const tps = ALL.reduce((a, m) => a + m.topicos.length, 0);
  return { qs, cs, tps, mats: ALL.length };
}
const AREAS = [
  ['tribunais', 'Tribunais', 'TJ, TRT, TRE · Técnico Judiciário'],
  ['inss', 'INSS', 'Técnico do Seguro Social'],
  ['policial', 'Policial', 'Agente, escrivão e similares'],
  ['prefeitura', 'Prefeituras', 'Assistente e agente administrativo']];
const FAQ = [
  ['É um aplicativo? Preciso instalar?', 'É um app que abre no navegador do celular ou do computador. Não precisa instalar nada. Se quiser, adicione à tela inicial do celular para abrir como um app.'],
  ['Serve para o meu concurso?', 'O Plano Posse cobre a base que cai na maioria das provas de nível médio (Português, Raciocínio Lógico, Informática, Direito Constitucional, Direito Administrativo e Ética) e tem trilhas com matérias específicas de Tribunais (Lei 8.112), INSS (Seguridade Social) e carreiras policiais (Penal e Processo Penal). Matérias muito específicas de um edital (por exemplo, legislação local) não estão incluídas.'],
  ['Como recebo o acesso?', 'Logo depois da compra aprovada, você entra no app com o mesmo e-mail usado na Kiwify. Pix e cartão liberam em poucos minutos.'],
  ['Por quanto tempo tenho acesso?', 'Por 1 ano a partir da compra, com todas as funções liberadas.'],
  ['E se eu não gostar?', 'Você tem 7 dias de garantia. Pede o reembolso pela Kiwify e recebe o valor de volta.'],
  ['Meu progresso fica salvo?', 'Sim, no aparelho que você usa. Para trocar de aparelho, use Ajustes > Backup para levar seu progresso.'],
  ['O conteúdo é atualizado?', 'Os temas foram escolhidos por serem estáveis e cobrados há anos. Conteúdos que mudam com frequência ficam de fora para você não estudar algo desatualizado.']];

function renderSales() {
  $('#nav').classList.add('hidden'); hideTrialBar();
  document.body.classList.add('lp-on');
  track('lp_view');
  const n = stats();
  const qid = Object.keys(Q).find(k => k.startsWith('port.crase.') && Q[k].tipo === 'me') || Object.keys(Q)[0];
  const q = Q[qid]; const L = 'ABCDE';
  const cid = Object.keys(C).find(k => k.startsWith('const.remedios.')) || Object.keys(C)[0]; const c = C[cid];
  const trilha = k => { const m = ALL.filter(s => !s.trilha || s.trilha.includes(k)); return { m, q: m.reduce((a, s) => a + s.topicos.reduce((b, t) => b + t.questoes.length, 0), 0), c: m.reduce((a, s) => a + s.topicos.reduce((b, t) => b + t.cards.length, 0), 0) }; };
  const TR = [
    ['tribunais', 'Tribunais', 'TJ · TRT · TRE · TRF', 'Técnico Judiciário, área administrativa', 'Lei 8.112 e Ética'],
    ['inss', 'INSS', 'Técnico do Seguro Social', 'Nível médio, carreira federal', 'Seguridade Social, Lei 8.112 e Ética'],
    ['policial', 'Carreiras policiais', 'PM · PC · Polícia Penal', 'Agente, escrivão e similares', 'Penal, Processo Penal e Ética'],
    ['prefeitura', 'Prefeituras e Câmaras', 'Municípios de todo o Brasil', 'Assistente e agente administrativo', 'Ética no serviço público']];
  const CK = '<svg viewBox="0 0 24 24" class="ck"><path d="M5 12l5 5L20 7"/></svg>';
  const go2 = (t, cls = '') => `<button class="lbtn ${cls} go-trial">${t}</button>`;
  app.innerHTML = `<div class="lp">
  <div class="lp-bar"><div class="lp-w"><span><b>Acesso completo por 1 ano</b> · R$ 97 à vista ou parcelado · Garantia de 7 dias</span><a href="#preco" class="lp-barbtn">Ver oferta</a></div></div>
  <header class="lp-head"><div class="lp-w"><div class="lp-brand"><span class="logo">P</span>Plano <b>Posse</b></div>
    <nav class="lp-nav"><a href="#como">Como funciona</a><a href="#trilhas">Trilhas</a><a href="#preco">Preço</a><a href="#faq">Dúvidas</a></nav>
    <button class="lbtn ghost sm" id="lg">Já comprei · Entrar</button></div></header>

  <section class="lp-hero"><div class="lp-w lp-grid">
    <div>
      <div class="lp-eye">Cronograma + questões + revisão espaçada</div>
      <h1>Saiba exatamente <span class="hl">o que estudar hoje</span> para o seu concurso.</h1>
      <p class="lp-lead">Você responde um diagnóstico de 2 minutos e recebe um plano semanal com resumos, ${n.qs} questões comentadas e ${n.cs} flashcards. Perdeu um dia ou errou muito numa matéria? O plano se reorganiza sozinho.</p>
      <div class="lp-ctas">${go2('Fazer meu diagnóstico grátis')}<a href="#preco" class="lbtn ghost">Ver preço</a></div>
      <div class="lp-note">Teste grátis sem cartão · 15 questões e 15 flashcards liberados</div>
      <div class="lp-nums"><div><small>Questões comentadas</small><b>${n.qs}</b></div><div><small>Flashcards</small><b>${n.cs}</b></div><div><small>Tópicos com resumo</small><b>${n.tps}</b></div></div>
    </div>
    <div class="lp-fcbox">
      <div class="lp-fctop"><span>Flashcard de exemplo</span><span>1/1</span></div><div class="lp-prog"><i></i></div>
      <div class="lp-fc" id="dfc"><small>Pergunta · ${S[c.s].nome}</small><div class="lp-fcq">${md(c.f)}</div><div class="lp-fca hidden" id="dfa"><small>Resposta</small>${md(c.b)}</div><span class="lp-tap" id="dft">Toque para ver a resposta</span></div>
      <div class="lp-rate">${[['Errei', '10 min', 'r1'], ['Difícil', '1 dia', 'r2'], ['Bom', '3 dias', 'r3'], ['Fácil', '8 dias', 'r4']].map(r => `<button class="${r[2]}" data-r="${r[1]}"><b>${r[0]}</b><small>${r[1]}</small></button>`).join('')}</div>
      <div class="lp-ivs">${['10 min', '1 dia', '3 dias', '8 dias', '21 dias', '2 meses'].map((x, i) => `<span class="${i ? '' : 'on'}">${x}</span>`).join('')}</div>
      <p class="lp-cap" id="dfm">Cada acerto empurra o card para mais longe no calendário. Você revisa menos e lembra mais.</p>
    </div>
  </div></section>

  <section class="lp-sec" id="trilhas"><div class="lp-w">
    <div class="lp-eye">Escolha sua trilha</div><h2>Base de nível médio + as matérias da sua área</h2>
    <p class="lp-sub">Todas as trilhas estão incluídas no mesmo acesso. Você escolhe a sua no diagnóstico e pode trocar quando quiser.</p>
    <div class="lp-cards">${TR.map(([k, nm, org, cargo, extra]) => { const t = trilha(k); return `<div class="lp-tcard">
      <div class="lp-tag">Trilha</div><h3>${nm}</h3><div class="lp-org">${org}</div><div class="lp-cargo">${cargo}</div>
      <ul><li>${CK}Português, RLM, Informática, Constitucional e Administrativo</li><li>${CK}${extra}</li></ul>
      <div class="lp-tnum"><div><b>${t.q}</b><small>questões</small></div><div><b>${t.c}</b><small>flashcards</small></div><div><b>${t.m.length}</b><small>matérias</small></div></div>
      <button class="lbtn full go-trial" data-c="${k}">Começar com esta trilha</button></div>`; }).join('')}</div>
  </div></section>

  <section class="lp-sec alt"><div class="lp-w lp-grid">
    <div><div class="lp-eye">Teste agora</div><h2>Responda uma questão como no app</h2>
      <p class="lp-sub">Em todas as ${n.qs} questões você vê na hora por que a certa está certa e por que as outras estão erradas. As que você erra voltam no caderno de erros.</p></div>
    <div class="lp-q" id="dq"><div class="lp-qm"><span>${S[q.s].nome}</span><span>${topicOf(q.s, q.t).nome}</span></div>
      <div class="lp-qt">${esc(q.enunc)}</div>
      ${q.ops.map((o, k) => `<button class="lp-alt" data-k="${k}"><span class="l">${L[k]}</span><span>${esc(o)}</span></button>`).join('')}
      <div id="dqc"></div></div>
  </div></section>

  <section class="lp-sec"><div class="lp-w">
    <div class="lp-eye">O problema</div><h2>Não é falta de esforço. É falta de um plano que se ajusta.</h2>
    <div class="lp-pains">${[['Estuda horas e sente que não sai do lugar', 'Sem saber onde está errando, você repete o que já sabe.'], ['Não sabe por qual matéria começar', 'Cada dia vira uma decisão nova, e o tempo vai embora.'], ['Esquece na semana seguinte', 'Ler de novo dá a sensação de saber. Lembrar sem olhar é o que fixa.'], ['Perde um dia e o cronograma desmorona', 'Cronograma fixo não perdoa imprevisto. O nosso se reorganiza.']]
      .map(p => `<div class="lp-pain"><b>${p[0]}</b><span>${p[1]}</span></div>`).join('')}</div>
  </div></section>

  <section class="lp-sec alt" id="como"><div class="lp-w">
    <div class="lp-eye">Como funciona</div><h2>Do diagnóstico à revisão, sem você precisar montar nada</h2>
    <div class="lp-steps">${[['Diagnóstico', 'Você diz o concurso, a data da prova, quantas horas tem por dia e onde está fraco.'], ['Plano da semana', 'O app distribui as matérias pelos seus dias, com mais tempo para o que pesa mais e para onde você está fraco.'], ['Resumo + questões', 'Cada bloco tem resumo direto e questões comentadas. As que você nunca viu e as que errou vêm primeiro.'], ['Revisão no dia certo', 'Os flashcards voltam pouco antes de você esquecer. Perdeu um dia? O plano redistribui o tempo.']]
      .map((f, i) => `<div class="lp-step"><span>${i + 1}</span><b>${f[0]}</b><p>${f[1]}</p></div>`).join('')}</div>
  </div></section>

  <section class="lp-sec"><div class="lp-w">
    <div class="lp-eye">O método</div><h2>Por que esse jeito de estudar rende mais</h2>
    <div class="lp-why">${[['Lembrança ativa', 'Responder de cabeça, em vez de reler, é uma das técnicas de estudo mais testadas pela psicologia cognitiva. É o esforço de lembrar que fixa o conteúdo.'], ['Revisão espaçada', 'Revisar em intervalos crescentes (10 min, 1 dia, 3 dias, 8 dias...) segura a matéria na memória com menos tempo total de revisão.'], ['Foco no seu erro', 'O painel mostra a matéria e o tópico mais fracos, e o plano da semana dá mais tempo para eles automaticamente.']]
      .map(w => `<div class="lp-wc"><b>${w[0]}</b><p>${w[1]}</p></div>`).join('')}</div>
    <div class="lp-cmp"><div class="h"></div><div class="h">Estudando sozinho com PDF</div><div class="h acc">Com o Plano Posse</div>
    ${[['O que estudar hoje', 'Você decide no chute', 'Já vem no plano do dia'], ['Perdeu um dia', 'O cronograma fura', 'O plano se reorganiza'], ['Revisão', 'Quando você lembra', 'No dia certo, automática'], ['Seus erros', 'Espalhados no caderno', 'Caderno de erros e painel'], ['Questões', 'Gabarito seco', 'Comentário em cada uma']]
      .map(r => `<div class="c1">${r[0]}</div><div class="no">${r[1]}</div><div class="yes">${CK}${r[2]}</div>`).join('')}</div>
  </div></section>

  <section class="lp-sec alt hidden" id="dep"></section>

  <section class="lp-sec" id="preco"><div class="lp-w"><div class="lp-price">
    <div class="lp-pl">
      <div class="lp-eye">Acesso completo por 1 ano</div><h2>Tudo liberado, em todas as trilhas</h2>
      <ul>${[`Cronograma semanal que se ajusta sozinho`, `${n.qs} questões comentadas`, `${n.cs} flashcards com revisão espaçada`, `Resumos de ${n.tps} tópicos`, 'Trilhas Tribunais, INSS, Policial e Prefeituras', 'Simulados, caderno de erros e painel de desempenho', 'No celular e no computador, sem instalar nada'].map(t => `<li>${CK}${t}</li>`).join('')}</ul>
    </div>
    <div class="lp-pr">
      <div class="lp-anchor">Um curso preparatório para um único concurso costuma custar mais de R$ 150.</div>
      <div class="lp-val"><small>R$</small>97</div><div class="lp-pay">pagamento único · Pix, boleto ou cartão parcelado</div>
      <a class="lbtn full xl" href="${BUY_URL}" data-buy="lp">Quero meu acesso</a>
      <div class="lp-guar"><span>🛡️</span><div><b>Garantia de 7 dias</b><small>Não gostou? Peça o reembolso pela Kiwify e receba 100% de volta.</small></div></div>
      <button class="lp-link go-trial">Prefiro testar grátis antes</button>
    </div>
  </div></div></section>

  <section class="lp-sec alt" id="faq"><div class="lp-w lp-narrow">
    <div class="lp-eye">Dúvidas</div><h2>Perguntas frequentes</h2>
    ${FAQ.map(f => `<details class="lp-faq"><summary>${f[0]}</summary><p>${f[1]}</p></details>`).join('')}
  </div></section>

  <section class="lp-final"><div class="lp-w"><h2>Seu plano fica pronto em 2 minutos</h2><p>Faça o diagnóstico grátis e veja seu cronograma antes de decidir.</p>${go2('Começar meu diagnóstico grátis', 'white')}</div></section>
  <footer class="lp-foot"><div class="lp-w">Plano Posse é um material de estudo independente, sem vínculo com órgãos públicos ou bancas. Aprovação depende da sua dedicação.</div></footer>
  ${WHATS ? `<a class="lp-wa" href="https://wa.me/${WHATS}?text=${encodeURIComponent('Oi! Tenho uma dúvida sobre o Plano Posse.')}" target="_blank" rel="noopener" aria-label="Falar no WhatsApp"><svg viewBox="0 0 32 32"><path d="M16 3a13 13 0 0 0-11.2 19.6L3 29l6.6-1.7A13 13 0 1 0 16 3zm0 23.6c-2 0-4-.5-5.7-1.6l-.4-.2-3.9 1 1-3.8-.3-.4A10.6 10.6 0 1 1 16 26.6zm5.8-7.9c-.3-.2-1.9-.9-2.2-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7 0a8.7 8.7 0 0 1-4.3-3.8c-.3-.6.3-.5.9-1.7.1-.2 0-.4 0-.5l-1-2.4c-.3-.6-.5-.5-.7-.5h-.6a1.2 1.2 0 0 0-.9.4 3.6 3.6 0 0 0-1.1 2.7 6.3 6.3 0 0 0 1.3 3.3 14.3 14.3 0 0 0 5.5 4.8c2 .9 2.8 1 3.9.8a3.3 3.3 0 0 0 2.1-1.5 2.7 2.7 0 0 0 .2-1.5c-.1-.2-.3-.3-.7-.4z"/></svg></a>` : ''}
  <div class="lp-pop hidden" id="pop"><div class="lp-popc"><button class="lp-x" id="popx" aria-label="Fechar">×</button>
    <div class="lp-tag">Acesso completo</div><h3>Um ano de plano, questões e flashcards</h3><p>R$ 97 em pagamento único, com 7 dias de garantia. Ou faça o diagnóstico grátis e veja seu plano primeiro.</p>
    <a class="lbtn full" href="${BUY_URL}" data-buy="popup">Quero meu acesso</a><button class="lp-link go-trial">Agora não, quero testar grátis</button></div></div>
  </div>`;
  const startTrial = (conc) => { trialStarted = true; track('trial_start', conc || ''); render(); if (conc && ob) { ob.concurso = conc; ob.step = 2; render(); } };
  app.querySelectorAll('.go-trial').forEach(b => b.onclick = e => { e.preventDefault(); document.body.classList.remove('lp-on'); window.scrollTo(0, 0); startTrial(b.dataset.c); });
  app.querySelectorAll('[data-buy]').forEach(a => a.addEventListener('click', () => track('buy_click', a.dataset.buy)));
  app.querySelectorAll('a[href^="#"]').forEach(a => a.onclick = e => { e.preventDefault(); const el = document.querySelector(a.getAttribute('href')); if (el) el.scrollIntoView({ behavior: 'smooth' }); });
  $('#lg').onclick = () => { document.body.classList.remove('lp-on'); go('login'); };
  app.querySelectorAll('#dq .lp-alt').forEach(b => b.onclick = () => {
    const k = +b.dataset.k; if ($('#dqc').innerHTML) return;
    app.querySelectorAll('#dq .lp-alt').forEach((x, i) => { x.disabled = true; if (i === q.ans) x.classList.add('right'); else if (i === k) x.classList.add('wrong'); });
    $('#dqc').innerHTML = `<div class="lp-com ${k === q.ans ? '' : 'bad'}"><b>${k === q.ans ? 'Você acertou.' : 'Resposta: ' + L[q.ans] + '.'}</b> ${esc(q.com)}</div>`;
  });
  $('#dfc').onclick = () => { $('#dfa').classList.remove('hidden'); $('#dft').textContent = 'Agora diga o quanto você lembrou'; };
  app.querySelectorAll('.lp-rate button').forEach(b => b.onclick = () => {
    $('#dfa').classList.remove('hidden');
    const iv = b.dataset.r; app.querySelectorAll('.lp-ivs span').forEach(s => s.classList.toggle('on', s.textContent === iv));
    $('#dfm').textContent = `Este card volta em ${iv}. Quanto mais você acerta, mais longe ele vai no calendário.`;
  });
  fetch('/api/avaliacao').then(r => r.json()).then(list => {
    if (!Array.isArray(list) || !list.length || !$('#dep')) return;
    $('#dep').innerHTML = `<div class="lp-w"><div class="lp-eye">Quem já usa</div><h2>Avaliações de usuários</h2><div class="lp-deps">` + list.slice(0, 6).map(d => `<div class="lp-dep"><div class="stars">${'★'.repeat(d.estrelas)}${'☆'.repeat(5 - d.estrelas)}</div><p>“${esc(d.texto)}”</p><small>${esc(d.nome || 'Usuário')}${d.concurso ? ' · ' + esc(d.concurso) : ''}</small></div>`).join('') + '</div></div>';
    $('#dep').classList.remove('hidden');
  }).catch(() => {});
  // oferta que aparece uma vez por visita, depois de ler um pouco da página
  let popped = sessionStorage.getItem('pp_pop');
  const showPop = () => { if (popped || !$('#pop') || st.profile) return; popped = '1'; sessionStorage.setItem('pp_pop', '1'); $('#pop').classList.remove('hidden'); track('popup'); };
  const onScroll = () => { if (window.scrollY > document.body.scrollHeight * 0.45) { showPop(); window.removeEventListener('scroll', onScroll); } };
  window.addEventListener('scroll', onScroll);
  setTimeout(showPop, 40000);
  $('#popx').onclick = () => $('#pop').classList.add('hidden');
  $('#pop').onclick = e => { if (e.target.id === 'pop') $('#pop').classList.add('hidden'); };
}

/* ---------- teste grátis ---------- */
function hideTrialBar() { const t = $('#trialbar'); if (t) t.remove(); document.body.classList.remove('has-tb'); }
function trialBar() {
  let t = $('#trialbar');
  if (!t) { t = document.createElement('div'); t.id = 'trialbar'; document.body.prepend(t); }
  document.body.classList.add('has-tb');
  const d = trialData();
  t.innerHTML = `<span>Teste grátis · ${Math.min(d.q, TRIAL_Q)}/${TRIAL_Q} questões</span><button class="btn sm" id="tbb">Desbloquear tudo</button>`;
  $('#tbb').onclick = () => go('paywall');
}
function renderPaywall() {
  $('#nav').classList.add('hidden'); hideTrialBar(); track('paywall_view', String(trialData().q));
  const n = stats(); const p = st.profile; const c = p && CONCURSOS[p.concurso];
  app.innerHTML = `<div class="sales"><div class="top"><div class="brand"><span class="logo">P</span>Plano Posse</div><button class="btn ghost sm" id="bk">Voltar</button></div>
    <section class="shero"><div class="eyebrow">Seu teste grátis ${trialData().q >= TRIAL_Q ? 'terminou' : 'está ativo'}</div>
    <h1 class="big">Seu plano${c ? ' para <span class="acc">' + esc(c.nome.split(' (')[0]) + '</span>' : ''} já está pronto. Continue de onde parou.</h1>
    <p class="lead">Desbloqueie todas as ${n.qs}+ questões, os ${n.cs}+ flashcards, simulados e o painel. Seu progresso do teste continua salvo.</p></section>
    <div class="price-card"><ul>${['Cronograma que se ajusta sozinho', `${n.qs}+ questões comentadas`, `${n.cs}+ flashcards com revisão espaçada`, 'Simulados, caderno de erros e painel', 'Acesso por 1 ano'].map(t => `<li>${CHECK}${t}</li>`).join('')}</ul>
    <div class="price">R$ 97</div><div class="muted small" style="margin-bottom:14px">pagamento único · Pix ou cartão em até 12x</div>
    <a class="btn full xl" href="${BUY_URL}" onclick="navigator.sendBeacon&&navigator.sendBeacon('/api/evento',new Blob([JSON.stringify({ev:'buy_click',x:'paywall',utm:sessionStorage.getItem('pp_utm')||''})],{type:'application/json'}))">Desbloquear meu plano</a>
    <div class="guar"><span>🛡️</span><div><b>Garantia de 7 dias</b><div class="small muted">Não gostou? Reembolso pela Kiwify.</div></div></div></div>
    <p class="center small muted" style="margin-top:14px">Já comprou? <a href="#" id="lg" class="acc">Entre com seu e-mail</a></p></div>`;
  $('#bk').onclick = () => go('hoje');
  $('#lg').onclick = e => { e.preventDefault(); go('login'); };
}
function renderGate() {
  $('#nav').classList.add('hidden'); hideTrialBar();
  const comprou = /comprou=1/.test(location.search);
  app.innerHTML = `<div class="ob"><div style="margin-top:8vh"><div class="landing-ic">P</div><h1>${comprou ? 'Compra recebida! 🎉' : 'Entrar no Plano Posse'}</h1>
    <p class="muted" style="margin:10px 0 18px">Use o mesmo e-mail da sua compra na Kiwify.${comprou ? ' Se não entrar de primeira, aguarde 1 minuto e tente de novo.' : ''}</p>
    <form id="gf"><input type="email" id="ge" placeholder="seu@email.com" autocomplete="email" required style="font-size:16px">
    <details style="margin-top:10px"><summary class="small muted" style="cursor:pointer">Tenho um código de acesso</summary><input id="gc" placeholder="PP-XXXXX" autocomplete="off" style="margin-top:8px;text-transform:uppercase"></details>
    <button class="btn full" id="gb" style="margin-top:12px">Entrar</button></form>
    <p class="small" id="gm" style="margin-top:14px;color:var(--bad)"></p>
    ${comprou ? '' : '<p class="muted small" style="margin-top:20px"><a href="#" id="vt" class="acc">Voltar</a></p>'}
    <p class="tiny" style="margin-top:26px">Seu progresso fica salvo neste aparelho. Em outro aparelho, entre com o mesmo e-mail e use Ajustes > Backup para levar o progresso.</p></div></div>`;
  const vt = $('#vt'); if (vt) vt.onclick = e => { e.preventDefault(); go('hoje'); };
  $('#gf').onsubmit = e => {
    e.preventDefault();
    const email = $('#ge').value.trim().toLowerCase(); const b = $('#gb'); b.disabled = true; b.textContent = 'Conferindo...';
    const codigo = ($('#gc') && $('#gc').value.trim()) || '';
    fetch('/api/acesso', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email, codigo }) })
      .then(r => r.json()).then(d => {
        if (d.ok) { st.acesso = { ok: true, email, token: d.token, check: Date.now() }; save(); hideTrialBar(); route = { name: 'hoje', arg: null }; render(); toast('Acesso liberado. Bons estudos!'); }
        else if (d.erro === 'codigo' || d.erro === 'codigo_usado') { $('#gm').textContent = d.erro === 'codigo' ? 'Código inválido. Confira e tente de novo.' : 'Esse código já foi usado com outro e-mail.'; b.disabled = false; b.textContent = 'Entrar'; }
        else { $('#gm').textContent = 'Não encontramos uma compra aprovada com este e-mail. Confira se é o mesmo e-mail usado na Kiwify. Se você acabou de comprar, aguarde 1 minuto e tente de novo.'; b.disabled = false; b.textContent = 'Entrar'; }
      }).catch(() => { $('#gm').textContent = 'Sem conexão. Tente de novo em instantes.'; b.disabled = false; b.textContent = 'Entrar'; });
  };
}

/* ---------- roteador ---------- */
let route = { name: 'hoje', arg: null };
function go(name, arg) { route = { name, arg }; window.scrollTo(0, 0); render(); }
document.querySelectorAll('#nav button').forEach(b => b.onclick = () => go(b.dataset.go));
function render() {
  document.body.classList.remove('lp-on');
  const tr = trial();
  if (tr && (route.name === 'login' || /comprou=1/.test(location.search))) return renderGate();
  if (tr && route.name === 'paywall') return renderPaywall();
  if (tr && !st.profile && !trialStarted) return renderSales();
  if (!tr) hideTrialBar();
  setSubj(st.profile ? st.profile.concurso : (ob && ob.concurso));
  if (!st.profile) { $('#nav').classList.add('hidden'); hideTrialBar(); return renderOnboarding(); }
  if (tr && route.name === 'revisao' && trialData().c >= TRIAL_C) return renderPaywall();
  $('#nav').classList.remove('hidden');
  if (tr) trialBar();
  const tab = { hoje: 'hoje', bloco: 'hoje', semana: 'semana', estudar: 'estudar', materia: 'estudar', topico: 'estudar', quiz: 'estudar', cards: 'cards', revisao: 'cards', painel: 'painel', ajustes: 'painel' }[route.name];
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.go === tab));
  ({ hoje: vHoje, bloco: vBloco, semana: vSemana, estudar: vEstudar, materia: vMateria, topico: vTopico, quiz: vQuiz, cards: vCards, revisao: vRevisao, painel: vPainel, ajustes: vAjustes }[route.name] || vHoje)(route.arg);
}
const header = (title, sub) => `<div class="top"><div class="brand"><span class="logo">P</span>Plano Posse</div>${sub || ''}</div>${title ? `<h1>${title}</h1>` : ''}`;

/* ---------- onboarding / diagnóstico ---------- */
let ob = null;
function renderOnboarding() {
  if (!ob) ob = { step: trialStarted ? 1 : 0, concurso: null, prova: '', semData: false, horas: 2, dias: [...new Set([1, 2, 3, 4, 5, new Date().getDay()])].sort(), nivel: { port: 2, rlm: 2, info: 2, const: 2, adm: 2 } };
  const total = 5, s = ob.step;
  const bar = s > 0 ? `<div class="progress"><i style="width:${s / total * 100}%"></i></div><div class="ob-step">${s < 5 ? `Passo ${s} de 4 · leva 2 minutos` : 'Pronto'}</div>` : '';
  let body = '', can = true;
  if (s === 0) {
    app.innerHTML = `<div class="ob">
      <div style="margin-top:6vh"><div class="landing-ic">P</div>
      <h1>Seu plano de estudos para concurso de nível médio, montado em 2 minutos.</h1>
      <p class="muted" style="margin:12px 0 26px">Responda o diagnóstico e o Plano Posse monta seu cronograma da semana, que se ajusta sozinho conforme você estuda e erra.</p>
      ${[['1', 'Cronograma que se ajusta', 'Perdeu um dia? O plano redistribui o tempo. Errou muito numa matéria? Ela ganha mais espaço.'],
         ['2', 'Resumos diretos + trilha da sua área', 'Base de nível médio e matérias da sua área: Tribunais, INSS, carreiras policiais ou prefeituras.'],
         ['3', 'Mais de 600 questões comentadas', 'Múltipla escolha e Certo/Errado, com o porquê de cada alternativa. As que você nunca viu e as que errou vêm primeiro.'],
         ['4', 'Flashcards com revisão espaçada', 'O app decide o dia certo de revisar cada card para você não esquecer.']]
        .map(f => `<div class="feat"><span class="fi">${f[0]}</span><div><b>${f[1]}</b><div class="muted small">${f[2]}</div></div></div>`).join('')}
      </div>
      <div class="ob-foot"><button class="btn full" id="nx">Começar diagnóstico</button></div></div>`;
    $('#nx').onclick = () => { ob.step = 1; render(); };
    return;
  }
  if (s === 1) {
    can = !!ob.concurso;
    body = `<h1>Qual concurso você quer passar?</h1><p class="muted">Isso define o peso de cada matéria no seu plano.</p>
      <div class="opts">${Object.entries(CONCURSOS).map(([k, c]) => `<button class="opt ${ob.concurso === k ? 'on' : ''}" data-c="${k}"><b>${c.nome}</b><span>${c.desc}</span></button>`).join('')}</div>
      <div class="ob-help"><b>Não sabe ainda?</b> Escolha "Ainda não escolhi". Dá para trocar depois em Ajustes.</div>`;
  }
  if (s === 2) {
    can = ob.semData || (ob.prova && ob.prova > today());
    body = `<h1>Quando é a sua prova?</h1><p class="muted">Com a data, o app conta os dias e entra em modo reta final no último mês.</p>
      <div style="margin:20px 0"><input type="date" id="dt" min="${addDays(today(), 1)}" value="${ob.prova}" ${ob.semData ? 'disabled' : ''}></div>
      <button class="opt ${ob.semData ? 'on' : ''}" id="sd" style="width:100%"><b>Ainda não tem edital</b><span>Vou estudar a base para sair na frente</span></button>`;
  }
  if (s === 3) {
    can = ob.dias.length > 0;
    body = `<h1>Quanto tempo você tem?</h1><p class="muted">Seja realista. Um plano cumprido vale mais que um plano bonito.</p>
      <h2>Horas por dia</h2><div class="seg" id="hrs" style="width:100%">${[1, 1.5, 2, 3, 4].map(h => `<button class="grow ${ob.horas === h ? 'on' : ''}" data-h="${h}">${fmtMin(h * 60)}</button>`).join('')}</div>
      <h2>Dias da semana</h2><div class="days">${DIAS.map((d, i) => `<button class="${ob.dias.includes(i) ? 'on' : ''}" data-d="${i}">${d}</button>`).join('')}</div>
      <p class="muted small">${ob.dias.length} dias × ${fmtMin(ob.horas * 60)} = <b>${fmtMin(Math.round(ob.dias.length * ob.horas * 60))} por semana</b></p>`;
  }
  if (s === 4) {
    SUBJ.forEach(m => { if (!ob.nivel[m.id]) ob.nivel[m.id] = 2; });
    body = `<h1>Como você está em cada matéria?</h1><p class="muted">Toque em <b>Fraco</b>, <b>Médio</b> ou <b>Forte</b> em cada matéria. Se não souber, deixe em Médio.</p>
      <div class="ob-help">As matérias fracas ganham mais tempo no plano. Depois o app se ajusta sozinho pelos seus acertos nas questões.</div>
      <div style="margin:14px 0">${SUBJ.map(m => `<div class="lvl"><div class="row">${subIcon(m.id)}<b class="small">${m.nome}</b></div>
      <div class="seg" data-s="${m.id}">${[[1, 'Fraco'], [2, 'Médio'], [3, 'Forte']].map(([v, l]) => `<button class="${ob.nivel[m.id] === v ? 'on' : ''}" data-v="${v}">${l}</button>`).join('')}</div></div>`).join('')}</div>`;
  }
  if (s === 5) {
    SUBJ.forEach(m => { if (!ob.nivel[m.id]) ob.nivel[m.id] = 2; });
    st.profile = { concurso: ob.concurso, prova: ob.semData ? null : ob.prova, horas: ob.horas, dias: ob.dias.slice().sort(), nivel: ob.nivel, criado: today() };
    const wt = weights(); const sum = Object.values(wt).reduce((a, b) => a + b, 0);
    const wk = Math.round(ob.dias.length * ob.horas * 60);
    const sh = dayShape();
    const studyWk = ob.dias.length * sh.n * sh.blk;
    st.profile = null;
    body = `<h1>Seu plano está pronto.</h1><p class="muted">${CONCURSOS[ob.concurso].nome} · ${fmtMin(wk)} por semana${ob.semData ? '' : ` · prova em ${diffDays(today(), ob.prova)} dias`}</p>
      <div class="card" style="margin-top:18px"><h3 style="margin-bottom:14px">Tempo de estudo por matéria na semana</h3>
      ${SUBJ.map(m => { const v = wt[m.id] / sum; const mins = r5(studyWk * v); return `<div class="hbar"><div class="lb"><span class="row" style="gap:8px"><span class="dot" style="background:${m.cor}"></span>${m.nome}</span><b>${fmtMin(mins)}</b></div><div class="tr" title="${m.nome}: ${fmtMin(mins)} (${Math.round(v * 100)}%)"><i style="width:${v / Math.max(...Object.values(wt).map(x => x / sum)) * 100}%"></i></div></div>`; }).join('')}
      <p class="tiny">+ ${fmtMin(sh.rev)} de revisão de flashcards por dia de estudo. Blocos de ${fmtMin(sh.blk)}.</p></div>
      ${trial() ? `<div class="card" id="leadc"><h3 style="margin-bottom:4px">Quer receber lembretes do seu plano?</h3><p class="muted small" style="margin-bottom:10px">Opcional. Mandamos o lembrete da revisão do dia e avisos do Plano Posse. Você pode sair quando quiser.</p>
        <input id="ldv" placeholder="Seu WhatsApp com DDD ou e-mail" autocomplete="email" style="font-size:16px">
        <label class="small muted row" style="margin:10px 0;align-items:flex-start"><input type="checkbox" id="ldk" style="width:auto;margin-top:3px"> <span>Aceito receber lembretes de estudo e ofertas do Plano Posse.</span></label>
        <button class="btn ghost full" id="ldb">Quero receber</button><p class="small" id="ldm" style="margin-top:8px"></p></div>
      <div class="card offer-c"><div class="row between"><div><b>Liberar tudo agora</b><div class="tiny">${stats().qs} questões, ${stats().cs} flashcards, simulados e painel por 1 ano</div></div><div style="text-align:right"><b style="font-size:22px">R$ 97</b><div class="tiny">pagamento único</div></div></div>
        <a class="btn full" style="margin-top:12px" href="${BUY_URL}" id="obuy">Desbloquear meu plano completo</a><p class="tiny center" style="margin-top:8px">Garantia de 7 dias · ou continue no teste grátis abaixo</p></div>` : ''}`;
    if (!ob.tracked) { ob.tracked = 1; track('plan_ready', ob.concurso); }
  }
  app.innerHTML = `<div class="ob"><button class="back" id="bk">${BACK} Voltar</button>${bar}${body}
    <div class="ob-foot"><button class="btn full" id="nx" ${can ? '' : 'disabled'}>${s === 5 ? (trial() ? 'Começar meu teste grátis' : 'Ver meu plano de hoje') : 'Continuar'}</button></div></div>`;
  $('#bk').onclick = () => { ob.step--; render(); };
  const ob2 = $('#obuy'); if (ob2) ob2.onclick = () => track('buy_click', 'plano');
  const ldb = $('#ldb'); if (ldb) ldb.onclick = () => {
    const v = $('#ldv').value.trim(); const m = $('#ldm');
    const isMail = /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v); const tel = v.replace(/\D/g, '');
    if (!isMail && (tel.length < 10 || tel.length > 13)) { m.style.color = 'var(--bad)'; m.textContent = 'Digite um WhatsApp com DDD ou um e-mail válido.'; return; }
    if (!$('#ldk').checked) { m.style.color = 'var(--bad)'; m.textContent = 'Marque a autorização para receber os lembretes.'; return; }
    ldb.disabled = true;
    fetch('/api/lead', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ contato: v, concurso: ob.concurso, prova: ob.semData ? '' : ob.prova, utm: UTM }) })
      .then(r => r.json()).then(d => { m.style.color = 'var(--acc)'; m.textContent = d.ok ? 'Pronto! Você vai receber os lembretes.' : 'Não deu certo agora. Tente de novo mais tarde.'; if (d.ok) track('lead'); else ldb.disabled = false; })
      .catch(() => { m.textContent = 'Sem conexão. Tente de novo.'; ldb.disabled = false; });
  };
  $('#nx').onclick = () => {
    if (s === 5) {
      st.profile = { concurso: ob.concurso, prova: ob.semData ? null : ob.prova, horas: ob.horas, dias: ob.dias.slice().sort(), nivel: ob.nivel, criado: today() };
      st.week = null; ensureWeek(); ob = null; go('hoje'); toast('Plano criado. Bons estudos!'); return;
    }
    ob.step++; render();
  };
  app.querySelectorAll('[data-c]').forEach(b => b.onclick = () => { ob.concurso = b.dataset.c; render(); });
  const dt = $('#dt'); if (dt) dt.onchange = () => { ob.prova = dt.value; render(); };
  const sd = $('#sd'); if (sd) sd.onclick = () => { ob.semData = !ob.semData; render(); };
  app.querySelectorAll('[data-h]').forEach(b => b.onclick = () => { ob.horas = +b.dataset.h; render(); });
  app.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const i = +b.dataset.d; ob.dias = ob.dias.includes(i) ? ob.dias.filter(x => x !== i) : [...ob.dias, i]; render(); });
  app.querySelectorAll('.seg[data-s]').forEach(g => g.querySelectorAll('button').forEach(b => b.onclick = () => { ob.nivel[g.dataset.s] = +b.dataset.v; render(); }));
}

/* ---------- HOJE ---------- */
function blockTitle(b) {
  if (b.tipo === 'rev') return 'Revisão de flashcards';
  return S[b.s].nome;
}
function blockSub(b) {
  if (b.tipo === 'rev') { const d = dueCards(); return `${d.due.length} para revisar · ${d.fresh.length} novos`; }
  const t = topicOf(b.s, b.t);
  return `${b.tipo === 'questoes' ? 'Questões + caderno de erros' : 'Resumo + questões'} · ${t ? t.nome : ''}`;
}
function blockHTML(b, d, i) {
  const color = b.tipo === 'rev' ? 'var(--acc)' : S[b.s].cor;
  return `<div class="block ${b.done ? 'done' : ''}" data-d="${d}" data-i="${i}" style="cursor:pointer">
    <span class="bar" style="background:${color}"></span>
    <div class="grow"><div class="tt"><b>${blockTitle(b)}</b></div><div class="muted small">${blockSub(b)}</div></div>
    <span class="pill">${fmtMin(b.min)}</span><span class="check ${b.done ? 'on' : ''}">${b.done ? CHECK : ''}</span></div>`;
}
function vHoje() {
  ensureWeek();
  const p = st.profile, td = today(), blocks = st.week.plan[td];
  const dLeft = p.prova ? diffDays(td, p.prova) : null;
  const doneMin = blocks ? blocks.filter(b => b.done).reduce((a, b) => a + b.min, 0) : 0;
  const totMin = blocks ? blocks.reduce((a, b) => a + b.min, 0) : 0;
  const miss = missedCount();
  const all = Object.values(st.qlog).reduce((a, x) => ({ n: a.n + x.n, ok: a.ok + x.ok }), { n: 0, ok: 0 });
  const dc = dueCards();
  const h = new Date().getHours(); const hi = h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite';
  app.innerHTML = header('', `<button class="pill" id="aj">Ajustes</button>`) + `
    <div class="hero"><div class="muted small">${hi} · ${DIAS_L[new Date().getDay()]}, ${fmtDate(td)}</div>
      <div class="row between" style="margin-top:6px;align-items:flex-end"><div><div class="big">${dLeft != null ? dLeft : '—'}</div><div class="muted small">${dLeft != null ? (dLeft === 1 ? 'dia para a prova' : 'dias para a prova') : 'sem data de prova definida'}</div></div>
      ${retaFinal() ? '<span class="pill" style="color:var(--warn)">Reta final</span>' : `<span class="pill">${CONCURSOS[p.concurso].nome}</span>`}</div>
      <div class="stats"><div class="stat"><b>${streak()}</b><span>dias seguidos</span></div><div class="stat"><b>${pct(all.n ? all.ok / all.n : null)}</b><span>de acerto</span></div><div class="stat"><b>${dc.due.length}</b><span>cards vencidos</span></div></div></div>
    ${miss ? `<div class="notice">Ficaram ${miss} ${miss === 1 ? 'bloco' : 'blocos'} para trás nesta semana. Já redistribuí esse tempo nos próximos dias, priorizando as matérias atrasadas.</div>` : ''}
    ${blocks ? `<div class="row between"><h2>Plano de hoje</h2><span class="muted small">${fmtMin(doneMin)} de ${fmtMin(totMin)}</span></div>
      <div class="progress" style="margin:0 0 14px"><i style="width:${totMin ? doneMin / totMin * 100 : 0}%"></i></div>
      ${blocks.map((b, i) => blockHTML(b, td, i)).join('')}
      ${blocks.every(b => b.done) ? '<div class="notice ok">Plano de hoje concluído. Amanhã tem mais, e o descanso também faz parte da aprovação.</div>' : ''}`
    : `<h2>Hoje é dia de descanso</h2><div class="card"><p class="muted">Hoje não está nos seus dias de estudo. Se quiser adiantar, faça uma revisão rápida de flashcards ou um simulado curto.</p>
      <div class="row" style="margin-top:12px"><button class="btn sm" id="rv">Revisar flashcards</button><button class="btn ghost sm" id="sm">Simulado de 10 questões</button></div></div>`}
    <h2>Atalhos</h2>
    <div class="row wrap"><button class="btn ghost sm" data-go2="simulado">Simulado rápido</button><button class="btn ghost sm" data-go2="erros">Caderno de erros</button><button class="btn ghost sm" data-go2="semana">Ver a semana</button></div>
    <p class="tiny" style="margin-top:28px">Conteúdo base de nível médio. Confira sempre o conteúdo programático do seu edital.</p>`;
  app.querySelectorAll('.block').forEach(el => el.onclick = () => go('bloco', { d: el.dataset.d, i: +el.dataset.i }));
  $('#aj').onclick = () => go('ajustes');
  const rv = $('#rv'); if (rv) rv.onclick = () => go('revisao', {});
  const sm = $('#sm'); if (sm) sm.onclick = () => startSimulado();
  app.querySelectorAll('[data-go2]').forEach(b => b.onclick = () => { const k = b.dataset.go2; if (k === 'simulado') startSimulado(); else if (k === 'erros') startErros(); else go(k); });
}
function completeBlock(d, i) {
  const b = st.week.plan[d][i]; if (!b || b.done) return;
  b.done = true; dayLog(d).min += b.min;
  if (b.tipo !== 'rev') { const n = S[b.s].topicos.length; const ti = S[b.s].topicos.findIndex(t => t.id === b.t); st.ptr[b.s] = (ti + 1) % n; }
  rebalance(); toast('Bloco concluído!');
}
function vBloco({ d, i }) {
  const b = st.week.plan[d] && st.week.plan[d][i]; if (!b) return go('hoje');
  if (b.tipo === 'rev') return go('revisao', { bloco: { d, i } });
  const t = topicOf(b.s, b.t);
  const ids = pickQs(Object.keys(Q).filter(k => k.startsWith(`${b.s}.${b.t}.`)), 10);
  let extra = [];
  if (b.tipo === 'questoes') extra = errosIds(b.s).filter(k => !ids.includes(k)).slice(0, 5);
  app.innerHTML = `<button class="back" id="bk">${BACK} Hoje</button>
    <div class="row" style="margin-bottom:8px">${subIcon(b.s)}<div><div class="muted small">${S[b.s].nome} · ${fmtMin(b.min)}</div><h1 style="font-size:22px">${t.nome}</h1></div></div>
    <div class="notice ok" style="margin-top:12px">${b.tipo === 'questoes' ? 'Reta final: faça as questões, leia os comentários dos erros e revise o resumo só onde errar.' : 'Como fazer este bloco: leia o resumo com atenção (10 a 15 min), depois resolva as questões e leia todos os comentários.'}</div>
    ${b.tipo === 'estudo' ? `<div class="card">${renderResumo(t.resumo)}</div>` : ''}
    <button class="btn full" id="qz" style="margin-bottom:10px">Resolver ${ids.length + extra.length} questões</button>
    ${b.tipo === 'questoes' ? `<details class="card"><summary style="cursor:pointer;font-weight:600">Ver resumo do tópico</summary><div style="margin-top:12px">${renderResumo(t.resumo)}</div></details>` : ''}
    <button class="btn ghost full" id="ok" ${b.done ? 'disabled' : ''}>${b.done ? 'Bloco já concluído' : 'Marcar bloco como concluído'}</button>`;
  $('#bk').onclick = () => go('hoje');
  $('#qz').onclick = () => startQuiz([...ids, ...extra], { title: t.nome, bloco: { d, i } });
  $('#ok').onclick = () => { completeBlock(d, i); go('hoje'); };
}

/* ---------- SEMANA ---------- */
function vSemana() {
  ensureWeek();
  const w = st.week, td = today();
  const days = Object.keys(w.plan).sort();
  const sum = {}; SUBJ.forEach(s => sum[s.id] = { plan: 0, done: 0 });
  days.forEach(d => w.plan[d].forEach(b => { if (b.tipo !== 'rev') { sum[b.s].plan += b.min; if (b.done) sum[b.s].done += b.min; } }));
  const maxP = Math.max(...Object.values(sum).map(x => x.plan), 1);
  app.innerHTML = header('Sua semana', '') + `<p class="muted" style="margin:6px 0 16px">Ciclo de ${fmtDate(w.id)} a ${fmtDate(addDays(w.id, 6))}. O plano se reorganiza sozinho quando você atrasa um bloco ou erra muito numa matéria.</p>
    <div class="card"><h3 style="margin-bottom:12px">Tempo por matéria (feito / planejado)</h3>
    ${SUBJ.map(m => `<div class="hbar"><div class="lb"><span class="row" style="gap:8px"><span class="dot" style="background:${m.cor}"></span>${m.nome}</span><span class="muted">${fmtMin(sum[m.id].done)} / <b style="color:var(--tx)">${fmtMin(sum[m.id].plan)}</b></span></div>
      <div class="tr" title="${m.nome}: ${fmtMin(sum[m.id].done)} feitos de ${fmtMin(sum[m.id].plan)}"><i style="width:${sum[m.id].plan / maxP * 100}%;background:var(--card2);outline:1px solid var(--line);position:absolute;left:0;top:0;bottom:0"></i><i style="width:${sum[m.id].done / maxP * 100}%;position:relative"></i></div></div>`).join('')}</div>
    ${days.map(d => { const di = parse(d).getDay(); const past = d < td; return `<div class="wday ${d === td ? 'today' : ''}"><div class="hd"><b>${DIAS_L[di]}${d === td ? ' · hoje' : ''}</b><span class="tiny">${fmtDate(d)}</span></div>
      ${w.plan[d].map((b, i) => `<div class="mini ${b.done ? 'done' : ''}" data-d="${d}" data-i="${i}" style="cursor:pointer"><span class="dot" style="background:${b.tipo === 'rev' ? 'var(--acc)' : S[b.s].cor}"></span><span class="grow">${b.tipo === 'rev' ? 'Revisão de flashcards' : `${S[b.s].nome}<span class="muted"> · ${topicOf(b.s, b.t).nome}</span>`}</span><span class="tiny">${b.done ? 'feito' : past ? 'atrasado' : fmtMin(b.min)}</span></div>`).join('')}</div>`; }).join('')}`;
  app.querySelectorAll('.mini').forEach(el => el.onclick = () => go('bloco', { d: el.dataset.d, i: +el.dataset.i }));
}

/* ---------- ESTUDAR ---------- */
function errosIds(s) { return Object.keys(st.qlog).filter(k => st.qlog[k].last === false && (!s || k.startsWith(s + '.'))); }
function vEstudar() {
  const er = errosIds().length;
  app.innerHTML = header('Estudar', '') + `<p class="muted" style="margin:6px 0 16px">Resumos, questões comentadas e simulados por matéria.</p>
    <div class="row" style="margin-bottom:16px"><button class="btn grow" id="sim">Simulado (10 questões)</button><button class="btn ghost grow" id="err" ${er ? '' : 'disabled'}>Caderno de erros (${er})</button></div>
    <div class="subs">${SUBJ.map(m => { const ss = subjStats(m.id); const nq = m.topicos.reduce((a, t) => a + t.questoes.length, 0); return `<button class="sub" data-s="${m.id}">${subIcon(m.id)}<div class="grow"><b>${m.nome}</b><div class="muted small">${m.topicos.length} tópicos · ${nq} questões · acerto ${pct(ss.acc)}</div></div><span class="muted">›</span></button>`; }).join('')}</div>`;
  $('#sim').onclick = () => startSimulado();
  $('#err').onclick = () => startErros();
  app.querySelectorAll('.sub').forEach(b => b.onclick = () => go('materia', b.dataset.s));
}
function vMateria(s) {
  const m = S[s];
  app.innerHTML = `<button class="back" id="bk">${BACK} Matérias</button><div class="row">${subIcon(s)}<h1 style="font-size:22px">${m.nome}</h1></div>
    <div class="subs" style="margin-top:16px">${m.topicos.map(t => { const ts = topicStats(s, t.id); return `<button class="sub" data-t="${t.id}"><div class="grow"><b>${t.nome}</b><div class="muted small">${t.questoes.length} questões · ${t.cards.length} flashcards${ts.n ? ` · acerto ${pct(ts.acc)}` : ''}</div></div><span class="muted">›</span></button>`; }).join('')}</div>
    <button class="btn ghost full" id="all" style="margin-top:14px">Treino misto de ${m.nome} (20 questões)</button>`;
  $('#bk').onclick = () => go('estudar');
  $('#all').onclick = () => startQuiz(pickQs(Object.keys(Q).filter(k => k.startsWith(s + '.')), 20), { title: m.nome });
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => go('topico', { s, t: b.dataset.t }));
}
function vTopico({ s, t }) {
  const tp = topicOf(s, t);
  const all = Object.keys(Q).filter(k => k.startsWith(`${s}.${t}.`));
  const ids = pickQs(all, 10);
  const novas = all.filter(k => !st.qlog[k]).length;
  app.innerHTML = `<button class="back" id="bk">${BACK} ${S[s].nome}</button><h1 style="font-size:22px;margin-bottom:14px">${tp.nome}</h1>
    <div class="card">${renderResumo(tp.resumo)}</div>
    <div class="row"><button class="btn grow" id="qz">Resolver 10 questões</button><button class="btn ghost grow" id="fc">Flashcards (${tp.cards.length})</button></div>
    <p class="tiny" style="margin-top:8px">${all.length} questões neste tópico · ${novas} ainda não respondidas. O app mostra primeiro as que você nunca viu e as que errou.</p>`;
  $('#bk').onclick = () => go('materia', s);
  $('#qz').onclick = () => startQuiz(ids, { title: tp.nome });
  $('#fc').onclick = () => go('revisao', { topico: { s, t } });
}

/* ---------- QUIZ / SIMULADO ---------- */
let quiz = null;
function shuffle(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
function startQuiz(ids, opt = {}) {
  if (trial()) { const left = TRIAL_Q - trialData().q; if (left <= 0) return go('paywall'); ids = ids.slice(0, left); }
  quiz = { ids: opt.shuffle ? shuffle(ids) : ids, i: 0, ans: {}, title: opt.title || 'Questões', simulado: !!opt.simulado, bloco: opt.bloco || null, t0: Date.now(), finished: false };
  go('quiz');
}
// prioriza: nunca vistas > erradas na última vez > vistas há mais tempo
function pickQs(ids, n) {
  const score = id => { const r = st.qlog[id]; if (!r) return 0; if (r.last === false) return 1; return 2 + (r.n || 0); };
  return shuffle(ids).sort((a, b) => score(a) - score(b)).slice(0, n);
}
function startSimulado() {
  const wt = st.profile ? weights() : {};
  const pool = []; SUBJ.forEach(m => { const ids = shuffle(Object.keys(Q).filter(k => k.startsWith(m.id + '.'))); pool.push({ s: m.id, ids: pickQs(ids, ids.length), w: wt[m.id] || 1 }); });
  const out = []; const tot = pool.reduce((a, p) => a + p.w, 0);
  pool.forEach(p => { const n = Math.max(1, Math.round(10 * p.w / tot)); out.push(...p.ids.slice(0, n)); });
  startQuiz(shuffle(out).slice(0, 10), { title: 'Simulado', simulado: true });
}
function startErros() { const ids = errosIds(); if (!ids.length) return toast('Seu caderno de erros está vazio.'); startQuiz(shuffle(ids), { title: 'Caderno de erros' }); }
function record(id, ok) {
  const r = st.qlog[id] || (st.qlog[id] = { n: 0, ok: 0, last: null });
  r.n++; if (ok) r.ok++; r.last = ok;
  if (trial()) trialData().q++;
  const dl = dayLog(); dl.q++; if (ok) dl.ok++;
  save();
}
let timerI;
function vQuiz() {
  clearInterval(timerI);
  if (!quiz) return go('estudar');
  if (quiz.finished) return vQuizEnd();
  const id = quiz.ids[quiz.i], q = Q[id], a = quiz.ans[id];
  const answered = a !== undefined, showFb = answered && !quiz.simulado;
  const L = 'ABCDE';
  const alts = q.ops.map((o, k) => {
    let cls = '';
    if (showFb) { if (k === q.ans) cls = 'right'; else if (k === a) cls = 'wrong'; }
    else if (answered && k === a) cls = 'right';
    return `<button class="alt ${cls}" data-k="${k}" ${showFb ? 'disabled' : ''}>${q.tipo === 'ce' ? '' : `<span class="l">${L[k]}</span>`}<span>${esc(o)}</span></button>`;
  }).join('');
  app.innerHTML = `<div class="row between" style="margin-bottom:12px"><button class="back" id="bk" style="margin:0">${BACK} Sair</button>
      <span class="muted small">${quiz.title} · ${quiz.i + 1}/${quiz.ids.length}${quiz.simulado ? ` · <span class="timer" id="tm"></span>` : ''}</span></div>
    <div class="progress" style="margin:0 0 16px"><i style="width:${(quiz.i + (answered ? 1 : 0)) / quiz.ids.length * 100}%"></i></div>
    <div class="card"><div class="q-meta"><span class="pill"><span class="dot" style="background:${S[q.s].cor}"></span>${S[q.s].nome}</span><span class="pill">${topicOf(q.s, q.t).nome}</span><span class="pill">${q.tipo === 'ce' ? 'Certo ou Errado' : 'Múltipla escolha'}</span></div>
      <div class="q-text">${esc(q.enunc)}</div>
      <div class="${q.tipo === 'ce' ? 'ce' : ''}">${alts}</div>
      ${showFb ? `<div class="coment ${a === q.ans ? '' : 'bad'}"><b>${a === q.ans ? 'Você acertou.' : `Resposta: ${q.tipo === 'ce' ? q.ops[q.ans] : L[q.ans]}.`}</b> ${esc(q.com)}</div>` : ''}</div>
    <div class="row"><button class="btn ghost" id="pv" ${quiz.i === 0 ? 'disabled' : ''}>Anterior</button>
      <button class="btn grow" id="nx" ${answered ? '' : 'disabled'}>${quiz.i === quiz.ids.length - 1 ? (quiz.simulado ? 'Entregar simulado' : 'Ver resultado') : 'Próxima'}</button></div>`;
  $('#bk').onclick = () => { const b = quiz.bloco; quiz = null; if (b) go('bloco', b); else go('estudar'); };
  if (quiz.simulado) { const tm = $('#tm'); const tick = () => { const s = Math.floor((Date.now() - quiz.t0) / 1000); tm.textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`; }; tick(); timerI = setInterval(tick, 1000); }
  app.querySelectorAll('.alt').forEach(b => b.onclick = () => {
    const k = +b.dataset.k;
    if (quiz.simulado) { quiz.ans[id] = k; render(); return; }
    if (answered) return;
    quiz.ans[id] = k; record(id, k === q.ans); render();
  });
  $('#pv').onclick = () => { quiz.i--; render(); };
  $('#nx').onclick = () => {
    if (quiz.i < quiz.ids.length - 1) { quiz.i++; render(); return; }
    if (quiz.simulado) quiz.ids.forEach(x => record(x, quiz.ans[x] === Q[x].ans));
    quiz.finished = true; quiz.t1 = Date.now(); render();
  };
}
function vQuizEnd() {
  const L = 'ABCDE';
  const ok = quiz.ids.filter(x => quiz.ans[x] === Q[x].ans).length, n = quiz.ids.length;
  const secs = Math.round((quiz.t1 - quiz.t0) / 1000);
  const b = quiz.bloco;
  app.innerHTML = `<h1 style="margin-top:10px">${ok / n >= 0.75 ? 'Mandou bem!' : ok / n >= 0.5 ? 'No caminho certo.' : 'Bora revisar esse ponto.'}</h1>
    <p class="muted">${quiz.title}</p>
    <div class="kpis" style="margin:18px 0"><div class="kpi"><b>${ok}/${n}</b><span>acertos</span></div><div class="kpi"><b>${Math.round(ok / n * 100)}%</b><span>aproveitamento</span></div>
      <div class="kpi"><b>${pad(Math.floor(secs / 60))}:${pad(secs % 60)}</b><span>tempo</span></div><div class="kpi"><b>${errosIds().length}</b><span>no caderno de erros</span></div></div>
    ${avaliarHTML()}
    ${ok / n < 0.75 ? '<div class="notice">Abaixo de 75% de acerto, o seu plano vai dar mais tempo a essa matéria nos próximos dias.</div>' : ''}
    ${quiz.simulado ? `<h2>Gabarito comentado</h2>${quiz.ids.map((x, k) => { const q = Q[x]; const right = quiz.ans[x] === q.ans; return `<div class="card"><div class="q-meta"><span class="pill">${k + 1}</span><span class="pill" style="color:${right ? 'var(--acc)' : 'var(--bad)'}">${right ? 'Acertou' : 'Errou'}</span><span class="pill">${S[q.s].nome}</span></div><div class="small" style="margin-bottom:8px">${esc(q.enunc)}</div><div class="coment ${right ? '' : 'bad'}"><b>Resposta: ${q.tipo === 'ce' ? q.ops[q.ans] : L[q.ans] + ') ' + esc(q.ops[q.ans])}.</b> ${esc(q.com)}</div></div>`; }).join('')}` : ''}
    <div class="row" style="margin-top:14px">${b ? '<button class="btn grow" id="cb">Concluir bloco</button>' : ''}<button class="btn ${b ? 'ghost' : ''} grow" id="dn">${b ? 'Voltar sem concluir' : 'Voltar'}</button></div>`;
  const cb = $('#cb'); if (cb) cb.onclick = () => { completeBlock(b.d, b.i); quiz = null; go('hoje'); };
  $('#dn').onclick = () => { const back = b ? 'hoje' : 'estudar'; quiz = null; go(back); };
  bindAvaliar();
}
function totalRespostas() { let n = 0; for (const k in st.qlog) n += st.qlog[k].n; return n; }
function avaliarHTML() {
  if (st.avaliou || totalRespostas() < 10) return '';
  return `<div class="card" id="av"><h3>O que está achando do Plano Posse?</h3><p class="muted small" style="margin:4px 0 10px">Sua opinião ajuda a melhorar o app e outros concurseiros a decidir.</p>
    <div class="stars-in" id="avs">${[1, 2, 3, 4, 5].map(i => `<button data-s="${i}">★</button>`).join('')}</div>
    <textarea id="avt" rows="3" placeholder="Conte em poucas palavras como o app está te ajudando (ou o que falta)" style="width:100%;margin-top:10px;font:inherit;color:var(--tx);background:var(--card2);border:1px solid var(--line);border-radius:10px;padding:10px"></textarea>
    <div class="row" style="margin-top:8px"><input id="avn" placeholder="Seu nome (ex.: Ana P.)" maxlength="40"><input id="avc" placeholder="Concurso que vai prestar" maxlength="40"></div>
    <label class="small muted" style="display:flex;gap:8px;align-items:flex-start;margin-top:10px"><input type="checkbox" id="ava" style="width:auto;margin-top:3px"> Autorizo o Plano Posse a publicar este comentário com meu nome e concurso no site.</label>
    <div class="row" style="margin-top:12px"><button class="btn grow" id="avok">Enviar avaliação</button><button class="btn ghost" id="avx">Agora não</button></div></div>`;
}
function bindAvaliar() {
  if (!$('#av')) return; let estrelas = 0;
  app.querySelectorAll('#avs button').forEach(b => b.onclick = () => { estrelas = +b.dataset.s; app.querySelectorAll('#avs button').forEach(x => x.classList.toggle('on', +x.dataset.s <= estrelas)); });
  $('#avx').onclick = () => { st.avaliou = 'pulou'; save(); $('#av').remove(); };
  $('#avok').onclick = () => {
    if (!estrelas) return toast('Escolha de 1 a 5 estrelas.');
    const body = { estrelas, texto: $('#avt').value, nome: $('#avn').value, concurso: $('#avc').value, autoriza: $('#ava').checked, email: st.acesso && st.acesso.email };
    fetch('/api/avaliacao', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }).catch(() => {});
    st.avaliou = 'sim'; save(); $('#av').innerHTML = '<h3>Obrigado pela avaliação! 💚</h3>';
  };
}

/* ---------- FLASHCARDS ---------- */
let cf = '';
function vCards() {
  const d = dueCards(cf || null);
  const tot = Object.keys(C).filter(k => !cf || C[k].s === cf).length;
  const seen = Object.keys(st.cards).filter(k => !cf || C[k] && C[k].s === cf).length;
  app.innerHTML = header('Flashcards', '') + `<p class="muted" style="margin:6px 0 16px">Revisão espaçada: o app mostra cada card no dia em que você está prestes a esquecer.</p>
    <div class="tabs"><button class="${!cf ? 'on' : ''}" data-f="">Todas</button>${SUBJ.map(m => `<button class="${cf === m.id ? 'on' : ''}" data-f="${m.id}">${m.nome.replace('Noções de ', '').replace('Direito ', 'D. ').replace('Raciocínio Lógico-Matemático', 'RLM').replace('Língua ', '')}</button>`).join('')}</div>
    <div class="kpis" style="margin-bottom:16px"><div class="kpi"><b>${d.due.length}</b><span>para revisar hoje</span></div><div class="kpi"><b>${d.fresh.length}</b><span>novos liberados hoje</span></div><div class="kpi"><b>${seen}/${tot}</b><span>cards já vistos</span></div><div class="kpi"><b>${st.cardsTotal}</b><span>revisões feitas</span></div></div>
    <button class="btn full" id="go" ${d.due.length + d.fresh.length ? '' : 'disabled'}>${d.due.length + d.fresh.length ? `Começar revisão (${d.due.length + d.fresh.length})` : 'Tudo em dia por hoje'}</button>
    <p class="tiny" style="margin-top:10px">Limite de ${NEW_PER_DAY} cards novos por dia, para a revisão não acumular.</p>`;
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { cf = b.dataset.f; render(); });
  $('#go').onclick = () => go('revisao', { filtro: cf });
}
let rv = null;
function vRevisao(arg = {}) {
  if (!rv || rv.key !== JSON.stringify(arg)) {
    let ids;
    if (arg.topico) ids = Object.keys(C).filter(k => k.startsWith(`${arg.topico.s}.${arg.topico.t}.`));
    else { const d = dueCards(arg.filtro || null); ids = [...shuffle(d.due), ...d.fresh]; }
    rv = { key: JSON.stringify(arg), q: ids, flip: false, n: 0, total: ids.length, bloco: arg.bloco || null, livre: !!arg.topico };
  }
  const backTo = () => { const b = rv.bloco; const t = arg.topico; rv = null; if (b) go('hoje'); else if (t) go('topico', t); else go('cards'); };
  if (!rv.q.length) {
    const b = rv.bloco;
    app.innerHTML = `<div class="empty"><div class="landing-ic" style="margin:20px auto">✓</div><h1>Revisão concluída</h1><p class="muted" style="margin:8px 0 20px">${rv.n} cards revisados. ${b ? '' : 'Volte amanhã para a próxima rodada.'}</p>
      ${b ? '<button class="btn full" id="cb">Concluir bloco de revisão</button>' : '<button class="btn full" id="dn">Voltar</button>'}</div>`;
    const cb = $('#cb'); if (cb) cb.onclick = () => { completeBlock(b.d, b.i); rv = null; go('hoje'); };
    const dn = $('#dn'); if (dn) dn.onclick = backTo;
    return;
  }
  const id = rv.q[0], c = C[id];
  const labels = [['Errei', 0], ['Difícil', 1], ['Bom', 2], ['Fácil', 3]];
  app.innerHTML = `<div class="row between" style="margin-bottom:12px"><button class="back" id="bk" style="margin:0">${BACK} Sair</button><span class="muted small">${rv.q.length} restantes</span></div>
    <div class="fc ${rv.flip ? 'flip' : ''}" id="fc"><div class="fc-in">
      <div class="fc-face"><span class="tiny">${S[c.s].nome} · ${topicOf(c.s, c.t).nome}</span>${md(c.f)}<span class="tiny" style="top:auto;bottom:14px">toque para ver a resposta</span></div>
      <div class="fc-face back"><span class="tiny">Resposta</span>${md(c.b)}</div></div></div>
    ${rv.flip ? `<div class="grade">${labels.map(([l, g]) => `<button class="g${g}" data-g="${g}">${l}<small>${rv.livre ? '' : ivLabel(previewIv(id, g))}</small></button>`).join('')}</div>` : '<button class="btn ghost full" id="vr">Mostrar resposta</button>'}`;
  $('#bk').onclick = backTo;
  const flip = () => { rv.flip = true; render(); };
  $('#fc').onclick = () => { if (!rv.flip) flip(); };
  const vr = $('#vr'); if (vr) vr.onclick = flip;
  app.querySelectorAll('[data-g]').forEach(b => b.onclick = () => {
    const g = +b.dataset.g;
    if (!rv.livre) gradeCard(id, g); else { st.cardsTotal++; dayLog().c++; save(); }
    if (trial()) { trialData().c++; save(); if (trialData().c >= TRIAL_C) return go('paywall'); }
    rv.q.shift(); rv.n++;
    if (g === 0) rv.q.push(id);
    rv.flip = false; render();
  });
}

/* ---------- PAINEL ---------- */
let showTable = false;
function vPainel() {
  const all = Object.values(st.qlog).reduce((a, x) => ({ n: a.n + x.n, ok: a.ok + x.ok }), { n: 0, ok: 0 });
  const p = st.profile;
  const wkMin = st.week ? Object.values(st.week.plan).flat().filter(b => b.done).reduce((a, b) => a + b.min, 0) : 0;
  const weak = [];
  SUBJ.forEach(m => m.topicos.forEach(t => { const ts = topicStats(m.id, t.id); if (ts.n >= 2) weak.push({ s: m.id, t, acc: ts.acc, n: ts.n }); }));
  weak.sort((a, b) => a.acc - b.acc);
  const td = today(); const cells = [];
  for (let i = 27; i >= 0; i--) { const d = addDays(td, -i); const v = st.days[d] ? st.days[d].min + st.days[d].q * 2 + st.days[d].c : 0; cells.push({ d, v, x: st.days[d] }); }
  const lvl = v => v === 0 ? 'var(--card2)' : v < 30 ? 'rgba(47,191,113,.3)' : v < 90 ? 'rgba(47,191,113,.6)' : 'var(--acc)';
  app.innerHTML = header('Seu desempenho', '') + `<p class="muted" style="margin:6px 0 16px">${CONCURSOS[p.concurso].nome}${p.prova ? ` · prova em ${fmtDate(p.prova)}` : ''}</p>
    <div class="kpis"><div class="kpi"><b>${all.n}</b><span>questões resolvidas</span></div><div class="kpi"><b>${pct(all.n ? all.ok / all.n : null)}</b><span>de acerto geral</span></div>
      <div class="kpi"><b>${fmtMin(wkMin)}</b><span>estudados nesta semana</span></div><div class="kpi"><b>${streak()}</b><span>dias seguidos</span></div></div>
    <div class="card" style="margin-top:12px"><div class="row between" style="margin-bottom:12px"><h3>Acerto por matéria</h3><button class="pill" id="tg">${showTable ? 'Ver barras' : 'Ver tabela'}</button></div>
      ${showTable ? `<table class="tb"><tr><th>Matéria</th><th>Questões</th><th>Acertos</th><th>%</th></tr>${SUBJ.map(m => { const s = subjStats(m.id); return `<tr><td>${m.nome}</td><td>${s.n}</td><td>${s.ok}</td><td>${pct(s.acc)}</td></tr>`; }).join('')}</table>`
      : SUBJ.map(m => { const s = subjStats(m.id); return `<div class="hbar"><div class="lb"><span class="row" style="gap:8px"><span class="dot" style="background:${m.cor}"></span>${m.nome}</span><b>${pct(s.acc)}<span class="tiny" style="font-weight:400"> · ${s.n} q.</span></b></div><div class="tr" title="${m.nome}: ${s.ok} de ${s.n} (${pct(s.acc)})"><i style="width:${s.acc == null ? 0 : s.acc * 100}%"></i><span class="goal" style="left:75%"></span></div></div>`; }).join('') + '<p class="tiny">A marca cinza indica a meta de 75% de acerto.</p>'}</div>
    <div class="card"><h3 style="margin-bottom:12px">Constância (últimos 28 dias)</h3><div class="heat">${cells.map(c => `<i title="${fmtDate(c.d)}: ${c.x ? `${c.x.min} min, ${c.x.q} questões, ${c.x.c} cards` : 'sem estudo'}" style="background:${lvl(c.v)}"></i>`).join('')}</div>
      <div class="row tiny" style="margin-top:8px;gap:6px">Menos <i style="width:12px;height:12px;border-radius:3px;background:var(--card2)"></i><i style="width:12px;height:12px;border-radius:3px;background:rgba(47,191,113,.3)"></i><i style="width:12px;height:12px;border-radius:3px;background:rgba(47,191,113,.6)"></i><i style="width:12px;height:12px;border-radius:3px;background:var(--acc)"></i> Mais</div></div>
    <div class="card"><h3 style="margin-bottom:10px">Pontos fracos</h3>${weak.length ? weak.slice(0, 5).map(w => `<button class="sub" style="margin-bottom:8px" data-s="${w.s}" data-t="${w.t.id}"><span class="dot" style="background:${S[w.s].cor}"></span><div class="grow"><b class="small">${w.t.nome}</b><div class="tiny">${S[w.s].nome} · ${w.n} respostas</div></div><b style="color:${w.acc < 0.6 ? 'var(--bad)' : 'var(--tx)'}">${pct(w.acc)}</b></button>`).join('') : '<p class="muted small">Resolva algumas questões e aqui aparecem os tópicos em que você mais erra.</p>'}</div>
    <button class="btn ghost full" id="aj">Ajustes do plano e backup</button>`;
  $('#tg').onclick = () => { showTable = !showTable; render(); };
  $('#aj').onclick = () => go('ajustes');
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = () => go('topico', { s: b.dataset.s, t: b.dataset.t }));
}
function vAjustes() {
  const p = st.profile;
  app.innerHTML = `<button class="back" id="bk">${BACK} Voltar</button><h1>Ajustes</h1>
    <div class="card" style="margin-top:16px"><h3>Seu plano</h3><p class="muted small" style="margin:6px 0 12px">${CONCURSOS[p.concurso].nome} · ${fmtMin(p.horas * 60)} por dia · ${p.dias.map(d => DIAS[d]).join(', ')}${p.prova ? ` · prova em ${fmtDate(p.prova)}` : ''}</p>
      <button class="btn ghost full" id="redo">Refazer diagnóstico (mantém seu progresso)</button></div>
    <div class="card"><h3>Backup do progresso</h3><p class="muted small" style="margin:6px 0 12px">Seu progresso fica salvo neste aparelho. Para trocar de celular ou navegador, exporte aqui e importe no outro.</p>
      <div class="row"><button class="btn ghost grow" id="ex">Exportar</button><label class="btn ghost grow" style="cursor:pointer">Importar<input type="file" id="im" accept=".json" hidden></label></div></div>
    <div class="card"><h3>Apagar tudo</h3><p class="muted small" style="margin:6px 0 12px">Remove plano, respostas e flashcards deste aparelho.</p><button class="btn ghost full" id="rs" style="color:var(--bad)">Apagar meus dados</button></div>`;
  $('#bk').onclick = () => go('painel');
  $('#redo').onclick = () => { ob = { step: 1, concurso: p.concurso, prova: p.prova || '', semData: !p.prova, horas: p.horas, dias: p.dias.slice(), nivel: Object.assign({}, p.nivel) }; st.profile = null; save(); render(); };
  $('#ex').onclick = () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(st)], { type: 'application/json' })); a.download = `plano-posse-backup-${today()}.json`; a.click(); };
  $('#im').onchange = e => { const f = e.target.files[0]; if (!f) return; f.text().then(t => { try { const d = JSON.parse(t); if (!d.profile) throw 0; st = Object.assign(blank(), d); save(); toast('Progresso importado.'); go('hoje'); } catch (er) { toast('Arquivo inválido.'); } }); };
  let armed = false;
  $('#rs').onclick = e => { if (!armed) { armed = true; e.target.textContent = 'Toque de novo para confirmar'; return; } const ac = st.acesso; localStorage.removeItem(KEY); st = blank(); st.acesso = ac; save(); ob = null; render(); };
}

render();
revalidate();
})();
