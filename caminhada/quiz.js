// Quiz Caminhada Japonesa 28 Dias
const CHECKOUT = window.CHECKOUT_URL || 'https://pay.kiwify.com.br/88v5mbO';
const R = JSON.parse(localStorage.getItem('cj_quiz') || '{}');
const salva = () => localStorage.setItem('cj_quiz', JSON.stringify(R));
const $ = (s, el = document) => el.querySelector(s);
const app = $('#app');

const TELAS = [
  { id: 'idade', tipo: 'unica', ilu: 'hero',
    titulo: 'Caminhada Japonesa: o plano de <span class="dest">28 dias</span> feito pro seu corpo',
    sub: 'Responda 1 minutinho e receba seu plano personalizado. Comece escolhendo sua idade:',
    ops: [['40 a 49 anos', '🌸'], ['50 a 59 anos', '🌷'], ['60 a 69 anos', '🌻'], ['70 anos ou mais', '🌼']], duas: true },
  { id: 'info1', tipo: 'info', ilu: 'japao',
    titulo: 'O que é a <span class="dest">Caminhada Japonesa?</span>',
    html: () => `<div class="card"><p>É uma caminhada em <b>intervalos</b>: você anda <b>3 minutos rápido</b> e depois <b>3 minutos devagar</b>, e repete.</p>
      <div class="ciclo"><div class="r">3 min rápido</div><div class="d">3 min devagar</div><div class="r">3 min rápido</div><div class="d">3 min devagar</div></div>
      <p>O método é estudado há mais de 15 anos por pesquisadores da <b>Universidade de Shinshu, no Japão</b>, e ficou famoso no mundo todo porque é simples, não precisa de academia e cabe em 30 minutos.</p></div>` },
  { id: 'objetivo', tipo: 'unica', titulo: 'Qual é o seu <span class="dest">objetivo principal?</span>',
    ops: [['Emagrecer com saúde', '🔥'], ['Ter mais disposição e energia', '⚡'], ['Diminuir dores e rigidez', '🦵'], ['Melhorar o fôlego e o coração', '❤️'], ['Dormir melhor e ter menos ansiedade', '🌙']] },
  { id: 'caminha', tipo: 'unica', titulo: 'Quanto você <span class="dest">caminha hoje</span>, em média?',
    ops: [['Quase nada', '🛋️', 'Passo a maior parte do dia sentada'], ['Até 15 minutos por dia', '🚶‍♀️'], ['De 15 a 30 minutos', '👟'], ['Mais de 30 minutos', '🏃‍♀️']] },
  { id: 'info2', tipo: 'info',
    titulo: () => R.caminha === 'Quase nada' ? 'Fique tranquila: <span class="dest">começar do zero funciona</span>' : 'Ótimo! Você já tem <span class="dest">uma base</span>',
    html: () => `<div class="ilu">${ILU.intervalo()}</div><div class="card"><p>${R.caminha === 'Quase nada'
      ? 'O plano começa leve, com poucos ciclos, e vai aumentando aos poucos. Na primeira semana você só precisa de <b>uns 20 minutos</b>.'
      : 'Com a Caminhada Japonesa, o mesmo tempo que você já caminha passa a render muito mais, porque o corpo alterna esforço e descanso.'}</p></div>` },
  { id: 'dores', tipo: 'multi', ilu: 'corpoDores', titulo: 'Você sente <span class="dest">dor ou desconforto</span> em algum lugar?',
    sub: 'Marque quantas quiser. Vamos adaptar o ritmo.',
    ops: [['Joelhos', '🦵'], ['Quadril', '🍑'], ['Costas / lombar', '🔙'], ['Pés e tornozelos', '🦶'], ['Não sinto dor', '✅']] },
  { id: 'local', tipo: 'unica', titulo: 'Onde você prefere <span class="dest">caminhar?</span>',
    ops: [['Na rua, praça ou parque', '🌳'], ['Na esteira', '🏋️‍♀️'], ['Dentro de casa', '🏠', 'Tem versão com marcha no lugar'], ['Ainda não sei', '🤔']] },
  { id: 'tempo', tipo: 'unica', titulo: 'Quanto tempo você tem <span class="dest">por dia?</span>',
    ops: [['15 minutos', '⏱️'], ['20 minutos', '⏱️'], ['30 minutos', '⏱️'], ['Mais de 30 minutos', '⏱️']] },
  { id: 'altura', tipo: 'regua', titulo: 'Qual é a sua <span class="dest">altura?</span>', min: 140, max: 200, ini: 160, un: 'cm' },
  { id: 'peso', tipo: 'regua', titulo: 'Qual é o seu <span class="dest">peso atual?</span>', min: 40, max: 160, ini: 72, un: 'kg', imc: true },
  { id: 'meta', tipo: 'regua', titulo: 'E qual peso você <span class="dest">gostaria de ter?</span>', min: 40, max: 160, ini: () => Math.max(40, (R.peso || 72) - 6), un: 'kg' },
  { id: 'energia', tipo: 'unica', titulo: 'Como está sua <span class="dest">energia</span> durante o dia?',
    ops: [['Acordo cansada', '😴'], ['Caio depois do almoço', '🥱'], ['Fico esgotada no fim do dia', '😮‍💨'], ['Tenho energia o dia todo', '😃']] },
  { id: 'sono', tipo: 'unica', titulo: 'E o seu <span class="dest">sono?</span>',
    ops: [['Durmo mal, acordo várias vezes', '😣'], ['Demoro para pegar no sono', '🌀'], ['Durmo razoável', '🙂'], ['Durmo muito bem', '😌']] },
  { id: 'evento', tipo: 'multi', titulo: 'Alguma dessas fases fez você <span class="dest">deixar de se cuidar?</span>',
    ops: [['Menopausa', '🌡️'], ['Cuidar dos filhos ou netos', '👨‍👩‍👧'], ['Trabalho corrido', '💼'], ['Estresse ou tristeza', '😔'], ['Nenhuma', '🙂']] },
  { id: 'horario', tipo: 'unica', titulo: 'Qual o <span class="dest">melhor horário</span> pra sua caminhada?',
    ops: [['De manhã cedo', '🌅'], ['No fim da tarde', '🌇'], ['À noite', '🌙'], ['Varia muito', '🔄']] },
  { id: 'info3', tipo: 'info', titulo: 'Por que <span class="dest">tanta gente desiste</span> de caminhar?',
    html: () => `<div class="card"><ul class="lista">
      <li><span class="x">✕</span><span>Caminha sempre no mesmo ritmo e <b>não vê diferença</b></span></li>
      <li><span class="x">✕</span><span>Começa forte demais e <b>sente dor</b> na primeira semana</span></li>
      <li><span class="x">✕</span><span>Não sabe <b>quanto andar</b> nem <b>quando acelerar</b></span></li></ul></div>
      <div class="card"><h3>No seu plano é diferente:</h3><ul class="lista">
      <li><span class="ok">✓</span><span>Um <b>timer com voz</b> avisa a hora de acelerar e de desacelerar</span></li>
      <li><span class="ok">✓</span><span>Começa leve e <b>sobe um degrau por semana</b></span></li>
      <li><span class="ok">✓</span><span>Você marca cada dia e vê sua <b>sequência crescer</b></span></li></ul></div>` },
  { id: 'compromisso', tipo: 'unica', titulo: 'Você topa fazer <span class="dest">28 dias</span> por você mesma?',
    ops: [['Sim, estou pronta!', '💪'], ['Sim, mas preciso de algo bem fácil', '🙏']], duas: true },
  { id: 'carregando', tipo: 'carregando' },
  { id: 'resultado', tipo: 'resultado' },
  { id: 'oferta', tipo: 'oferta' },
];

let i = 0;
const hist = [];
function vai(n) { hist.push(i); i = n; render(); }
function prox() { vai(i + 1); }
$('#voltar').onclick = () => { if (hist.length) { i = hist.pop(); render(); } };

function txt(v) { return typeof v === 'function' ? v() : v; }
// Contador de funil grátis (sem dados pessoais): reaproveita o endpoint do Plano Posse, marcado com x='cj'.
const FUNIL = { Visita: 'lp_view', QuizInicio: 'trial_start', QuizFim: 'plan_ready', VerOferta: 'paywall_view', InitiateCheckout: 'buy_click' };
function conta(nome) {
  const ev = FUNIL[nome]; if (!ev) return;
  try { const utm = new URLSearchParams(location.search).get('utm_content') || '';
    navigator.sendBeacon('https://plano-posse.pages.dev/api/evento', JSON.stringify({ ev, utm, x: 'cj' })); } catch (e) {}
}
// Eventos padrão da Meta para a campanha otimizar por quem age no quiz.
const PADRAO = { QuizInicio: 'Lead', QuizFim: 'CompleteRegistration', VerOferta: 'ViewContent' };
function evento(nome) { conta(nome); try { if (window.fbq) { fbq('trackCustom', nome); if (PADRAO[nome]) fbq('track', PADRAO[nome]); } } catch (e) {} }
evento('Visita');

function render() {
  const t = TELAS[i];
  const perg = TELAS.filter(x => !['carregando', 'resultado', 'oferta'].includes(x.tipo)).length;
  $('#progresso').style.width = Math.min(100, (i / perg) * 100) + '%';
  $('#voltar').style.visibility = i > 0 && !['carregando', 'oferta'].includes(t.tipo) ? 'visible' : 'hidden';
  window.scrollTo(0, 0);
  const el = document.createElement('div'); el.className = 'tela';
  const ilu = t.ilu ? `<div class="ilu">${ILU[t.ilu]()}</div>` : '';
  if (t.tipo === 'unica' || t.tipo === 'multi') {
    const multi = t.tipo === 'multi';
    const sel = new Set(multi ? (R[t.id] || []) : []);
    el.innerHTML = `${i === 0 ? `<h1>${txt(t.titulo)}</h1>` : `<h2>${txt(t.titulo)}</h2>`}${t.sub ? `<p class="sub">${t.sub}</p>` : ''}${ilu}
      <div class="opcoes ${t.duas ? 'duas' : ''}">${t.ops.map(([o, em, s], k) => `<button class="op ${sel.has(o) ? 'sel' : ''}" data-k="${k}"><span class="em">${em}</span><span class="tx">${o}${s ? `<small>${s}</small>` : ''}</span>${multi ? '<span class="caixa">✓</span>' : (t.duas ? '' : '<span class="seta">›</span>')}</button>`).join('')}</div>
      ${multi ? `<button class="btn" id="cont" ${sel.size ? '' : 'disabled'}>CONTINUAR</button>` : ''}
      ${i === 0 ? '<p class="sub" style="margin-top:14px;font-size:14px">⏱️ Teste rápido de 1 minuto</p>' : ''}`;
    el.querySelectorAll('.op').forEach(b => b.onclick = () => {
      const o = t.ops[+b.dataset.k][0];
      if (!multi) { R[t.id] = o; salva(); if (i === 0) evento('QuizInicio'); setTimeout(prox, 160); b.classList.add('sel'); return; }
      const nenhum = /^(Nenhuma|Não sinto dor)$/.test(o);
      if (nenhum) sel.clear(); else [...sel].forEach(x => /^(Nenhuma|Não sinto dor)$/.test(x) && sel.delete(x));
      sel.has(o) ? sel.delete(o) : sel.add(o);
      el.querySelectorAll('.op').forEach(bb => bb.classList.toggle('sel', sel.has(t.ops[+bb.dataset.k][0])));
      $('#cont', el).disabled = !sel.size;
    });
    if (multi) $('#cont', el).onclick = () => { R[t.id] = [...sel]; salva(); prox(); };
  } else if (t.tipo === 'info') {
    el.innerHTML = `<h2>${txt(t.titulo)}</h2>${ilu}${t.html()}<button class="btn" id="cont">CONTINUAR</button>`;
    $('#cont', el).onclick = prox;
  } else if (t.tipo === 'regua') {
    regua(el, t);
  } else if (t.tipo === 'carregando') {
    carregando(el);
  } else if (t.tipo === 'resultado') {
    resultado(el);
  } else if (t.tipo === 'oferta') {
    oferta(el);
  }
  app.innerHTML = ''; app.appendChild(el);
  if (el._depois) el._depois();
}

function regua(el, t) {
  const passo = 12; // px por unidade
  let v = R[t.id] || txt(t.ini);
  el.innerHTML = `<h2>${t.titulo}</h2><div class="regua-val"><span id="rv">${v}</span><small>${t.un}</small></div>
    <div class="regua" id="rg"><div class="marcas" id="mk"></div></div><div class="agulha"></div>
    <p class="sub" style="font-size:13px;margin-top:6px">Arraste para ajustar</p>
    ${t.imc ? '<div class="nota" id="imc"></div>' : ''}<button class="btn" id="cont">CONTINUAR</button>`;
  el._depois = () => {
    const rg = $('#rg'), mk = $('#mk'), meio = rg.clientWidth / 2;
    mk.style.width = (meio * 2 + (t.max - t.min) * passo) + 'px';
    let h = '';
    for (let n = t.min; n <= t.max; n++) {
      const x = meio + (n - t.min) * passo;
      h += `<div class="tk ${n % 10 === 0 ? 'g' : n % 5 === 0 ? 'm' : ''}" style="left:${x}px;height:${n % 10 === 0 ? 34 : n % 5 === 0 ? 22 : 12}px"></div>`;
      if (n % 10 === 0) h += `<div class="lb" style="left:${x}px">${n}</div>`;
    }
    mk.innerHTML = h;
    rg.scrollLeft = (v - t.min) * passo;
    const att = () => {
      v = Math.round(rg.scrollLeft / passo) + t.min; v = Math.max(t.min, Math.min(t.max, v));
      $('#rv').textContent = v;
      if (t.imc) {
        const a = (R.altura || 160) / 100, imc = v / (a * a);
        const faixa = imc < 18.5 ? 'abaixo do ideal' : imc < 25 ? 'na faixa saudável' : imc < 30 ? 'um pouco acima da faixa saudável' : 'acima da faixa saudável';
        $('#imc').innerHTML = `Seu IMC é <b>${imc.toFixed(1).replace('.', ',')}</b>, ${faixa}. Vamos considerar isso no seu ritmo.`;
      }
    };
    rg.addEventListener('scroll', att, { passive: true }); att();
    // arrastar com mouse no computador
    let ini = null;
    rg.onmousedown = e => { ini = { x: e.clientX, s: rg.scrollLeft }; };
    window.onmousemove = e => { if (ini) rg.scrollLeft = ini.s - (e.clientX - ini.x); };
    window.onmouseup = () => { if (ini) { ini = null; rg.scrollTo({ left: (v - t.min) * passo, behavior: 'smooth' }); } };
    $('#cont').onclick = () => { R[t.id] = v; salva(); prox(); };
  };
}

function plano() {
  const base = { '15 minutos': 2, '20 minutos': 3, '30 minutos': 4, 'Mais de 30 minutos': 5 }[R.tempo] || 3;
  let ini = R.caminha === 'Quase nada' ? Math.min(base, 2) : R.caminha === 'Mais de 30 minutos' ? base : Math.min(base, 3);
  if ((R.idade || '').startsWith('70')) ini = Math.min(ini, 2);
  const semanas = [0, 1, 2, 3].map(s => Math.min(base + (base < 5 ? 1 : 0), ini + s));
  const joelho = (R.dores || []).some(d => /Joelhos|Quadril|Pés/.test(d));
  return { semanas, joelho, minutos: semanas.map(c => c * 6 + 6) };
}

function carregando(el) {
  const passos = ['Analisando suas respostas', 'Ajustando o ritmo para ' + ((R.dores || []).filter(d => d !== 'Não sinto dor').join(', ').toLowerCase() || 'o seu corpo'), 'Montando as 4 fases do seu plano', 'Configurando o timer com voz'];
  el.innerHTML = `<h2>Criando seu <span class="dest">plano personalizado</span></h2>
    <div class="anel"><svg viewBox="0 0 120 120" width="150" height="150"><circle cx="60" cy="60" r="52" fill="none" stroke="#ffe1d8" stroke-width="12"/><circle id="arco" cx="60" cy="60" r="52" fill="none" stroke="#e8484a" stroke-width="12" stroke-linecap="round" stroke-dasharray="327" stroke-dashoffset="327"/></svg><div class="pct" id="pct">0%</div></div>
    <ul class="lista passos" id="ps">${passos.map(p => `<li><span class="ok">✓</span><span>${p}</span></li>`).join('')}</ul>`;
  el._depois = () => {
    let p = 0; const lis = [...document.querySelectorAll('#ps li')];
    const tm = setInterval(() => {
      p += 1 + Math.random() * 2.2; if (p >= 100) p = 100;
      $('#pct').textContent = Math.floor(p) + '%';
      $('#arco').style.strokeDashoffset = 327 - 327 * p / 100;
      lis.forEach((li, k) => li.classList.toggle('feito', p > (k + 1) * 23));
      if (p >= 100) { clearInterval(tm); evento('QuizFim'); setTimeout(prox, 700); }
    }, 90);
  };
}

function grafico(pl) {
  const w = 380, h = 170, xs = [40, 140, 240, 340];
  const max = Math.max(...pl.minutos) + 6;
  const ys = pl.minutos.map(m => 140 - (m / max) * 110);
  const caminho = xs.map((x, k) => `${k ? 'L' : 'M'}${x} ${ys[k]}`).join(' ');
  return `<svg class="grafico" viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg">
    <path d="${caminho} L340 140 L40 140Z" fill="#ffe1d8"/><path d="${caminho}" fill="none" stroke="#e8484a" stroke-width="4" stroke-linecap="round"/>
    ${xs.map((x, k) => `<circle cx="${x}" cy="${ys[k]}" r="7" fill="#fff" stroke="#e8484a" stroke-width="4"/>
      <text x="${x}" y="${ys[k] - 14}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="14" fill="#2b2230">${pl.minutos[k]} min</text>
      <text x="${x}" y="162" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="#7a6f78">Semana ${k + 1}</text>`).join('')}
  </svg>`;
}

function resultado(el) {
  const pl = plano();
  const nome = R.objetivo || 'Ter mais disposição';
  el.innerHTML = `<h2>Seu plano de <span class="dest">28 dias</span> está pronto!</h2>
    <div class="card"><div class="resumo">
      <div>Objetivo<b>${nome}</b></div><div>Ritmo inicial<b>${pl.semanas[0]} ciclos de 6 min</b></div>
      <div>Onde<b>${(R.local || 'Na rua').replace('Ainda não sei', 'Onde preferir')}</b></div><div>Horário<b>${R.horario || 'Livre'}</b></div>
    </div></div>
    <div class="card"><h3>Como seu tempo de caminhada vai crescer</h3>${grafico(pl)}
      <p style="font-size:13.5px;color:#7a6f78">Aumenta um degrau por semana, no seu ritmo. Cada ciclo é 3 min rápido + 3 min devagar.</p></div>
    ${pl.joelho ? `<div class="card"><h3>🦵 Ajuste para as articulações</h3><p>Como você marcou dores, o seu "rápido" é um <b>passo firme sem trotar</b>, em terreno plano, e o plano inclui alongamentos de 5 minutos no fim.</p></div>` : ''}
    ${R.caminha === 'Quase nada' ? `<div class="card"><h3>🏠 Começo em casa</h3><p>Se cansar fácil, comece pelos exercícios na cama e na cadeira (5 minutos). Quando as pernas ficarem firmes, você passa para a caminhada no seu ritmo.</p></div>` : ''}
    <div class="ilu">${ILU.calendario(0)}</div>
    <button class="btn pulsa" id="cont">VER MEU PLANO COMPLETO</button>`;
  $('#cont', el).onclick = () => { evento('VerOferta'); prox(); };
}

function oferta(el) {
  const pl = plano();
  const fim = new Date('2026-12-31T23:59:00-03:00');
  el.innerHTML = `<div class="faixa"><div class="peq">PREÇO DE LANÇAMENTO</div><div class="gr">Seu plano + app com timer</div><div>Válido até 31/12 · <span class="tempo" id="cd"></span></div></div>
    <div class="preco"><div class="de">de R$ 67,00</div><div class="por"><small>R$</small> 27,90</div><div class="parc">pagamento único de R$ 27,90 · ou parcelado no cartão (com acréscimo) · acesso imediato</div></div>
    <a class="btn pulsa" id="comprar" href="#">QUERO MEU PLANO AGORA</a>
    <p class="sub" style="font-size:13px;margin-top:10px">🔒 Pagamento seguro · Pix ou cartão · Garantia de 7 dias</p>
    <div class="card"><h3>O que você recebe hoje</h3><ul class="lista">
      <li><span class="ok">✓</span><span><b>Plano de 28 dias personalizado</b> (começa com ${pl.semanas[0]} ciclos e chega a ${pl.semanas[3]})</span></li>
      <li><span class="ok">✓</span><span><b>App com timer e voz</b> que avisa quando acelerar e quando desacelerar. Funciona no celular, sem instalar nada</span></li>
      <li><span class="ok">✓</span><span><b>11 exercícios de apoio em vídeo, para fazer em casa</b>: na cama, na cadeira e em pé. Cada um mostra o movimento e os músculos que trabalham</span></li>
      <li><span class="ok">✓</span><span><b>Versão para dentro de casa</b> (marcha no lugar) para dias de chuva</span></li>
      <li><span class="ok">✓</span><span><b>Aquecimento e alongamento guiados</b> de 5 minutos</span></li>
      <li><span class="ok">✓</span><span><b>Calendário de 28 dias</b> pra marcar cada vitória</span></li></ul></div>
    <div class="card selo"><div class="s">7 DIAS<br>GARANTIA</div><p><b>Garantia de 7 dias.</b> Se não gostar, é só pedir o reembolso dentro de 7 dias e você recebe 100% do valor de volta.</p></div>
    <div class="faq"><h3 style="text-align:center">Perguntas frequentes</h3>
      <details><summary>Serve pra quem nunca fez exercício?</summary><p>Sim. O plano começa com poucos ciclos e sobe um degrau por semana. Na primeira semana são cerca de ${pl.minutos[0]} minutos por dia.</p></details>
      <details><summary>Preciso de esteira ou academia?</summary><p>Não. Dá pra fazer na rua, na praça, na esteira ou dentro de casa, com a versão de marcha no lugar.</p></details>
      <details><summary>Como recebo o acesso?</summary><p>Logo depois do pagamento você recebe o link do app no seu e-mail. É só abrir no celular e apertar o play.</p></details>
      <details><summary>Tenho problema no joelho. Posso fazer?</summary><p>O plano tem ajuste para articulações (passo firme, sem trotar). Se você tem algum problema de saúde, converse com seu médico antes de começar.</p></details>
      <details><summary>É assinatura?</summary><p>Não. É pagamento único, sem cobrança todo mês.</p></details>
    </div>
    <div class="fixo"><a class="btn" href="#" id="comprar2">GARANTIR POR R$ 27,90</a></div>`;
  el._depois = () => {
    const ir = e => { e.preventDefault(); evento('InitiateCheckout'); try { if (window.fbq) fbq('track', 'InitiateCheckout'); } catch (x) {}
      const u = new URL(CHECKOUT, location.href); const q = new URLSearchParams(location.search); q.forEach((v, k) => u.searchParams.set(k, v)); location.href = u.toString(); };
    $('#comprar').onclick = ir; $('#comprar2').onclick = ir;
    const cd = () => { const ms = fim - new Date(); if (ms <= 0) { $('#cd').textContent = 'últimas horas'; return; }
      const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60;
      $('#cd').textContent = `faltam ${d}d ${h}h ${String(m).padStart(2, '0')}min`; };
    cd(); setInterval(cd, 30000);
  };
}

render();
