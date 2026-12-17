// Mapa de músculos em SVG (frente e costas), feito em código.
// MAPA.svg(['quadriceps','gluteos']) -> string SVG com os músculos acesos.
const MAPA = (() => {
  // silhueta: formas sólidas dentro de um grupo com opacidade (sobreposições não escurecem)
  const corpo = `
    <ellipse cx="100" cy="40" rx="21" ry="26"/>
    <rect x="90" y="60" width="20" height="18" rx="6"/>
    <path d="M58 86 Q100 70 142 86 L150 150 Q146 200 134 228 L66 228 Q54 200 50 150 Z"/>
    <path d="M66 220 L134 220 Q142 250 138 262 L62 262 Q58 250 66 220 Z"/>
    <path d="M58 90 Q44 96 42 120 L34 200 Q32 214 40 216 Q46 214 48 200 L60 128 Z"/>
    <path d="M142 90 Q156 96 158 120 L166 200 Q168 214 160 216 Q154 214 152 200 L140 128 Z"/>
    <ellipse cx="38" cy="226" rx="8" ry="12"/><ellipse cx="162" cy="226" rx="8" ry="12"/>
    <path d="M64 250 Q62 300 72 340 L76 420 Q78 432 88 432 Q96 430 96 420 L98 340 Q102 300 100 262 Z"/>
    <path d="M136 250 Q138 300 128 340 L124 420 Q122 432 112 432 Q104 430 104 420 L102 340 Q98 300 100 262 Z"/>`;
  const M = {
    frente: {
      ombros: '<ellipse cx="62" cy="98" rx="13" ry="11"/><ellipse cx="138" cy="98" rx="13" ry="11"/>',
      peitoral: '<ellipse cx="81" cy="116" rx="19" ry="12"/><ellipse cx="119" cy="116" rx="19" ry="12"/>',
      bracos: '<ellipse cx="51" cy="146" rx="7" ry="20" transform="rotate(8 51 146)"/><ellipse cx="149" cy="146" rx="7" ry="20" transform="rotate(-8 149 146)"/>',
      abdomen: '<rect x="85" y="136" width="30" height="76" rx="12"/>',
      obliquos: '<ellipse cx="74" cy="178" rx="8" ry="24"/><ellipse cx="126" cy="178" rx="8" ry="24"/>',
      flexores: '<ellipse cx="86" cy="238" rx="9" ry="14" transform="rotate(-20 86 238)"/><ellipse cx="114" cy="238" rx="9" ry="14" transform="rotate(20 114 238)"/>',
      quadriceps: '<ellipse cx="80" cy="296" rx="14" ry="42"/><ellipse cx="120" cy="296" rx="14" ry="42"/>',
      adutores: '<ellipse cx="94" cy="282" rx="5" ry="24"/><ellipse cx="106" cy="282" rx="5" ry="24"/>',
      canela: '<ellipse cx="82" cy="382" rx="6" ry="30"/><ellipse cx="118" cy="382" rx="6" ry="30"/>'
    },
    costas: {
      trapezio: '<path d="M80 78 L120 78 L132 96 L100 140 L68 96 Z"/>',
      ombros: '<ellipse cx="62" cy="98" rx="13" ry="11"/><ellipse cx="138" cy="98" rx="13" ry="11"/>',
      dorsais: '<path d="M68 112 Q60 150 76 196 L96 190 L96 130 Z"/><path d="M132 112 Q140 150 124 196 L104 190 L104 130 Z"/>',
      bracos: '<ellipse cx="51" cy="146" rx="7" ry="20" transform="rotate(8 51 146)"/><ellipse cx="149" cy="146" rx="7" ry="20" transform="rotate(-8 149 146)"/>',
      lombar: '<rect x="86" y="190" width="28" height="34" rx="10"/>',
      gluteo_medio: '<ellipse cx="72" cy="236" rx="9" ry="12"/><ellipse cx="128" cy="236" rx="9" ry="12"/>',
      gluteos: '<ellipse cx="85" cy="252" rx="17" ry="18"/><ellipse cx="115" cy="252" rx="17" ry="18"/>',
      posteriores: '<ellipse cx="82" cy="306" rx="13" ry="36"/><ellipse cx="118" cy="306" rx="13" ry="36"/>',
      panturrilha: '<ellipse cx="83" cy="372" rx="11" ry="27"/><ellipse cx="117" cy="372" rx="11" ry="27"/>'
    }
  };
  const NOMES = {
    ombros: 'Ombros', peitoral: 'Peitoral', bracos: 'Braços', abdomen: 'Abdômen', obliquos: 'Cintura (oblíquos)',
    flexores: 'Frente do quadril', quadriceps: 'Coxa (frente)', adutores: 'Parte interna da coxa', canela: 'Canela',
    trapezio: 'Trapézio', dorsais: 'Costas', lombar: 'Lombar', gluteo_medio: 'Lateral do bumbum',
    gluteos: 'Glúteos', posteriores: 'Coxa (trás)', panturrilha: 'Panturrilha'
  };
  let uid = 0;
  function vista(lado, acesos, rot) {
    const id = 'g' + (uid++);
    const partes = Object.entries(M[lado]).map(([k, d]) =>
      `<g class="mus${acesos.includes(k) ? ' on' : ''}" ${acesos.includes(k) ? `filter="url(#${id})"` : ''}>${d}</g>`).join('');
    return `<svg viewBox="0 0 200 450" class="vista">
      <defs><filter id="${id}" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="3" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
      <linearGradient id="c${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9cc7ff"/><stop offset="1" stop-color="#5f8fd6"/></linearGradient></defs>
      <g opacity=".28" fill="url(#c${id})">${corpo}</g>
      <g fill="none" stroke="#7fa6dd" stroke-width="1.2" opacity=".6">${corpo}</g>
      ${partes}
      <text x="100" y="447" text-anchor="middle" class="rot">${rot}</text></svg>`;
  }
  function svg(acesos) {
    const f = Object.keys(M.frente).some(k => acesos.includes(k));
    const c = Object.keys(M.costas).some(k => acesos.includes(k));
    return `<div class="mapa">${(f || !c) ? vista('frente', acesos, 'FRENTE') : ''}${c ? vista('costas', acesos, 'COSTAS') : ''}</div>`;
  }
  return { svg, NOMES };
})();
