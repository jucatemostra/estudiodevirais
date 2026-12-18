// App da Caminhada Japonesa 28 Dias: plano, exercícios com mapa de músculos e timer com voz.
const $ = (s, el = document) => el.querySelector(s);
const Q = new URLSearchParams(location.search);
const CODIGOS = ['CJ28']; // código liberado na página de obrigado da Kiwify (?acesso=CJ28)
const VEL = Q.has('teste') ? 30 : 1; // ?teste=1 acelera o timer para conferir
const R = JSON.parse(localStorage.getItem('cj_quiz') || '{}');
const P = JSON.parse(localStorage.getItem('cj_prog') || '{"feitos":[]}');
const salvaP = () => localStorage.setItem('cj_prog', JSON.stringify(P));
const main = $('#app');

if (Q.get('acesso')) {
  localStorage.setItem('cj_acesso', Q.get('acesso').trim().toUpperCase()); history.replaceState(null, '', location.pathname);
  // Chegou pela página de obrigado da Kiwify: conta a compra uma vez só para a Meta.
  if (!localStorage.getItem('cj_compra')) { localStorage.setItem('cj_compra', '1'); try { if (window.fbq) fbq('track', 'Purchase', { value: 27.90, currency: 'BRL' }); } catch (e) {} }
}
const liberado = () => CODIGOS.includes(localStorage.getItem('cj_acesso') || '');

// mesmo cálculo do quiz
function plano() {
  const base = { '15 minutos': 2, '20 minutos': 3, '30 minutos': 4, 'Mais de 30 minutos': 5 }[R.tempo] || 3;
  let ini = R.caminha === 'Quase nada' ? Math.min(base, 2) : R.caminha === 'Mais de 30 minutos' ? base : Math.min(base, 3);
  if ((R.idade || '').startsWith('70')) ini = Math.min(ini, 2);
  const semanas = [0, 1, 2, 3].map(s => Math.min(base + (base < 5 ? 1 : 0), ini + s));
  const joelho = (R.dores || []).some(d => /Joelhos|Quadril|Pés/.test(d));
  return { semanas, joelho };
}
const PL = plano();
const leve = d => d % 7 === 0; // dias 7, 14, 21 e 28: dia leve
function dia(d) {
  const w = Math.min(3, Math.floor((d - 1) / 7));
  const ciclos = leve(d) ? 0 : PL.semanas[w];
  const blocos = leve(d)
    ? [['leve', 12 * 60, 'Caminhada leve']]
    : [['leve', 180, 'Aquecimento'], ...Array.from({ length: ciclos }, () => [['rapido', 180, 'Rápido'], ['devagar', 180, 'Devagar']]).flat(), ['leve', 120, 'Desacelerar']];
  return { d, w, ciclos, blocos, rotina: ROTINA[w], min: Math.round(blocos.reduce((s, b) => s + b[1], 0) / 60) };
}
const proximo = () => { for (let d = 1; d <= 28; d++) if (!P.feitos.includes(d)) return d; return 28; };
function sequencia() {
  let s = 0; const hoje = new Date().toISOString().slice(0, 10);
  const datas = new Set(Object.values(P.datas || {}));
  for (let k = 0; k < 60; k++) {
    const dt = new Date(Date.now() - k * 864e5).toISOString().slice(0, 10);
    if (datas.has(dt)) s++; else if (dt !== hoje) break;
  }
  return s;
}

function tela(html) { main.innerHTML = `<div class="tela">${html}</div>`; scrollTo(0, 0); }

function trava() {
  tela(`<div class="trava"><div class="parabens">🔒</div><h2>Acesso ao seu plano</h2>
    <p class="sub">Digite o código que apareceu depois da compra (também está no seu e-mail).</p>
    <input id="cod" placeholder="Seu código" autocapitalize="characters">
    <button class="btn" id="ok">ENTRAR</button>
    <p class="sub" style="margin-top:18px">Ainda não tem? <a href="../">Faça o teste e monte seu plano</a></p></div>`);
  $('#ok').onclick = () => { localStorage.setItem('cj_acesso', $('#cod').value.trim().toUpperCase()); liberado() ? inicio() : ($('#cod').style.borderColor = '#e8484a'); };
}

function inicio() {
  const n = proximo(), D = dia(n);
  tela(`<p class="ola">Seu plano de 28 dias</p>
    <div class="hoje"><small>DIA ${n} DE 28</small>
      <h2>${leve(n) ? 'Dia leve 🌿' : `${D.ciclos} ciclos de caminhada`}</h2>
      <p>${leve(n) ? 'Hoje é só uma caminhada tranquila e alongamento.' : `Cerca de ${D.min} minutos, mais aquecimento e alongamento.`}</p>
      <button class="btn" id="ir">COMEÇAR O DIA ${n}</button></div>
    <div class="seq"><div><b>${P.feitos.length}</b><span>dias feitos</span></div><div><b>${sequencia()}</b><span>dias seguidos</span></div><div><b>${28 - P.feitos.length}</b><span>faltam</span></div></div>
    <div class="etapa">SEU CALENDÁRIO</div>
    <div class="grade">${Array.from({ length: 28 }, (_, k) => { const d = k + 1; const c = P.feitos.includes(d) ? 'feito' : d === n ? 'atual' : d > n ? 'bloq' : ''; return `<button class="dia ${c}" data-d="${d}">${P.feitos.includes(d) ? '✓' : d}</button>`; }).join('')}</div>
    <div class="etapa">EXERCÍCIOS DE APOIO</div>
    <div class="card"><p>🏠 <b>Cansa fácil?</b> Comece em casa: 5 minutos na cama e na cadeira todo dia. Quando as pernas ficarem firmes, vá para a caminhada.</p></div>
    ${GRUPOS.map(([t, ids]) => `<div class="etapa" style="margin-top:10px;font-size:12px">${t}</div>` + ids.map(cartao).join('')).join('')}`);
  $('#ir').onclick = () => abreDia(n);
  main.querySelectorAll('.dia').forEach(b => b.onclick = () => { const d = +b.dataset.d; if (d <= n) abreDia(d); });
  ligaCartoes();
}

function cartao(id) {
  const e = EXERCICIOS[id];
  return `<div class="ex" data-id="${id}"><div class="topo"><span>${e.nome}</span><small>${e.tempo} ▾</small></div>
    <div class="corpo"><div class="palco so" data-v="${e.video}"><img class="musc" src="aulas/${id}_musc.jpg" alt="Músculos trabalhados" onerror="this.remove()"></div>
    <div class="tags">${e.musc.map(m => `<span>${NOMES[m]}</span>`).join('')}</div>
    <ol>${e.passos.map(p => `<li>${p}</li>`).join('')}</ol><div class="dica">💡 ${e.dica}</div></div></div>`;
}
function ligaCartoes() {
  main.querySelectorAll('.ex').forEach(c => {
    $('.topo', c).onclick = () => {
      c.classList.toggle('aberto');
      const palco = $('.palco', c);
      if (c.classList.contains('aberto') && !palco.dataset.ok) { // tenta carregar o vídeo; se não existir, fica só o mapa
        palco.dataset.ok = 1;
        const v = document.createElement('video');
        Object.assign(v, { src: palco.dataset.v, muted: true, loop: true, autoplay: true, playsInline: true });
        v.onloadeddata = () => { palco.classList.remove('so'); palco.prepend(v); };
      }
    };
  });
}

function abreDia(n) {
  const D = dia(n);
  tela(`<p class="ola">Dia ${n} de 28</p><h2>${leve(n) ? 'Dia leve 🌿' : 'Treino de hoje'}</h2>
    <div class="etapa">1. AQUECER</div>${D.rotina.antes.map(cartao).join('')}
    <div class="etapa">2. CAMINHAR · ${D.min} MIN</div>
    <div class="card"><p>${leve(n) ? 'Caminhe num ritmo confortável, conversando sem perder o fôlego.' : `${D.ciclos} ciclos de <b>3 min rápido</b> + <b>3 min devagar</b>. No rápido, você consegue falar, mas não cantar.`}
    ${PL.joelho ? '<br><br>🦵 Como você marcou dor nas articulações: no rápido, passo firme e mais longo, <b>sem trotar</b>.' : ''}</p>
    <button class="btn" id="timer">ABRIR O TIMER COM VOZ</button></div>
    <div class="etapa">3. FORTALECER E ALONGAR</div>${(leve(n) ? ['alonga', 'ombros'] : D.rotina.depois).map(cartao).join('')}
    <button class="btn" id="fim" style="margin-top:10px">${P.feitos.includes(n) ? 'DIA JÁ CONCLUÍDO ✓' : 'CONCLUÍ O DIA ' + n}</button>
    <button class="btn cinza" id="volta" style="margin-top:10px">VOLTAR</button>`);
  ligaCartoes();
  $('#timer').onclick = () => timer(D);
  $('#fim').onclick = () => conclui(n);
  $('#volta').onclick = inicio;
}

function conclui(n) {
  if (!P.feitos.includes(n)) { P.feitos.push(n); P.datas = P.datas || {}; P.datas[n] = new Date().toISOString().slice(0, 10); salvaP(); }
  tela(`<div class="parabens">🎉</div><h2>Dia ${n} concluído!</h2>
    <p class="sub">${n === 28 ? 'Você completou os 28 dias. Que orgulho!' : `Faltam ${28 - P.feitos.length} dias. Amanhã tem mais.`}</p>
    <button class="btn" id="ok">VOLTAR AO PLANO</button>`);
  $('#ok').onclick = inicio;
}

// ---------- timer com voz ----------
let audio;
function bip(f = 880, t = .18) {
  try {
    audio = audio || new AudioContext();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = f; o.connect(g); g.connect(audio.destination);
    g.gain.setValueAtTime(.25, audio.currentTime); g.gain.exponentialRampToValueAtTime(.001, audio.currentTime + t);
    o.start(); o.stop(audio.currentTime + t);
  } catch (e) {}
}
const AUDIO_FALA = {
  'Vamos começar. Três minutos de caminhada leve para aquecer.': 'aquecimento',
  'Agora acelere! Passos firmes e braços balançando.': 'rapido',
  'Muito bem. Agora diminua o ritmo e respire.': 'devagar',
  'Último trecho. Caminhe devagar para o corpo se acalmar.': 'desacelerar',
  'Caminhada leve. Ritmo confortável, sem pressa.': 'leve',
  'Em dez segundos, acelere.': 'aviso_acelere',
  'Em dez segundos, diminua.': 'aviso_diminua',
  'Parabéns! Caminhada concluída.': 'fim'
};
const somFala = {};
Object.values(AUDIO_FALA).forEach(n => { try { const a = new Audio('audio/' + n + '.mp3'); a.preload = 'auto'; somFala[n] = a; } catch (e) {} });
let falaAtual;
function falaRobo(txt) {
  try {
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(txt); u.lang = 'pt-BR'; u.rate = .95;
    const v = speechSynthesis.getVoices().find(v => v.lang === 'pt-BR'); if (v) u.voice = v;
    speechSynthesis.speak(u);
  } catch (e) {}
}
function calaFala() {
  try { if (falaAtual) { falaAtual.pause(); falaAtual.currentTime = 0; } } catch (e) {}
  try { speechSynthesis.cancel(); } catch (e) {}
}
function fala(txt) {
  calaFala();
  const a = somFala[AUDIO_FALA[txt]];
  if (!a) return falaRobo(txt);
  falaAtual = a; a.muted = false;
  try { a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {}); } catch (e) {}
}
// Celular (principalmente iPhone) só deixa tocar áudio que foi "destravado" num toque.
// No toque do INICIAR destravamos todas as falas, para nunca cair na voz robótica.
let falasDestravadas = false;
function destravaFalas() {
  if (falasDestravadas) return; falasDestravadas = true;
  Object.values(somFala).forEach(a => { try { a.muted = true; const p = a.play(); const volta = () => { a.muted = false; if (a !== falaAtual) { a.pause(); a.currentTime = 0; } };
    if (p && p.then) p.then(volta, () => { a.muted = false; }); else volta(); } catch (e) { a.muted = false; } });
}
const FALAS = {
  Aquecimento: 'Vamos começar. Três minutos de caminhada leve para aquecer.',
  'Rápido': 'Agora acelere! Passos firmes e braços balançando.',
  Devagar: 'Muito bem. Agora diminua o ritmo e respire.',
  Desacelerar: 'Último trecho. Caminhe devagar para o corpo se acalmar.',
  'Caminhada leve': 'Caminhada leve. Ritmo confortável, sem pressa.'
};

function timer(D) {
  const bl = D.blocos; let i = 0, fimBloco = 0, pausado = true, resto = bl[0][1] * 1000, tk, trava;
  tela(`<div class="timer"><p class="ola">Dia ${D.d} · Caminhada</p>
    <div class="fase leve" id="fase">${bl[0][2]}</div><div class="relogio" id="rel">0:00</div>
    <div class="ciclos" id="cic"></div>
    <div class="trilha" id="tri">${bl.map(b => `<i class="${b[0][0]}"></i>`).join('')}</div>
    <div class="linha"><button class="btn" id="play">INICIAR</button><button class="btn cinza" id="sair">SAIR</button></div>
    <p class="sub" style="margin-top:14px">Deixe o volume ligado: a voz avisa quando acelerar e desacelerar. A tela fica acesa sozinha.</p></div>`);
  const mm = ms => { const s = Math.ceil(ms / 1000); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  const pinta = () => {
    const [tipo, , nome] = bl[i];
    $('#fase').textContent = nome; $('#fase').className = 'fase ' + tipo;
    const nr = bl.slice(0, i + 1).filter(b => b[0] === 'rapido').length;
    $('#cic').textContent = D.ciclos ? `Ciclo ${Math.max(1, nr)} de ${D.ciclos}` : '';
    [...$('#tri').children].forEach((el, k) => { el.classList.toggle('ok', k < i); el.classList.toggle('ag', k === i); });
  };
  const anuncia = () => { bip(tipoFreq(bl[i][0])); setTimeout(() => fala(FALAS[bl[i][2]] || bl[i][2]), 250); };
  const tipoFreq = t => t === 'rapido' ? 1040 : t === 'devagar' ? 660 : 820;
  const passo = () => {
    const falta = (fimBloco - Date.now()) * VEL;
    if (falta <= 0) {
      i++;
      if (i >= bl.length) { clearInterval(tk); fala('Parabéns! Caminhada concluída.'); bip(1200, .4); soltaTela(); return conclui(D.d); }
      fimBloco = Date.now() + bl[i][1] * 1000 / VEL; pinta(); anuncia(); return;
    }
    if (Math.ceil(falta / 1000) === 10 && bl[i + 1] && passo.aviso !== i) { passo.aviso = i; fala(bl[i + 1][0] === 'rapido' ? 'Em dez segundos, acelere.' : 'Em dez segundos, diminua.'); }
    $('#rel').textContent = mm(falta);
  };
  const seguraTela = async () => { try { trava = await navigator.wakeLock.request('screen'); } catch (e) {} };
  const soltaTela = () => { try { trava && trava.release(); } catch (e) {} };
  $('#rel').textContent = mm(resto); pinta();
  $('#play').onclick = () => {
    destravaFalas();
    if (pausado) {
      if (!fimBloco) anuncia();
      fimBloco = Date.now() + resto / VEL; pausado = false; tk = setInterval(passo, 250); seguraTela();
      $('#play').textContent = 'PAUSAR';
    } else {
      resto = (fimBloco - Date.now()) * VEL; pausado = true; clearInterval(tk); soltaTela(); calaFala();
      $('#play').textContent = 'CONTINUAR';
    }
  };
  $('#sair').onclick = () => { clearInterval(tk); soltaTela(); calaFala(); abreDia(D.d); };
}

liberado() ? inicio() : trava();
