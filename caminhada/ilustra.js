// Ilustrações em SVG feitas em código (sem imagens externas)
const ILU = (() => {
  // mulher caminhando, estilo silhueta chapada
  function mulher(x, y, s, cor, cabelo, passo) {
    const p = passo || 0; // -1..1 alterna pernas/braços
    const a = 14 * p;
    return `<g transform="translate(${x} ${y}) scale(${s})" stroke-linecap="round" stroke-linejoin="round">
      <line x1="0" y1="40" x2="${-10 - a}" y2="78" stroke="${cor}" stroke-width="11"/>
      <line x1="0" y1="40" x2="${10 + a}" y2="78" stroke="${cor}" stroke-width="11" opacity=".85"/>
      <ellipse cx="${-12 - a}" cy="81" rx="8" ry="4" fill="#fff"/>
      <ellipse cx="${12 + a}" cy="81" rx="8" ry="4" fill="#fff"/>
      <path d="M-11 0 Q0 -5 11 0 L14 42 Q0 47 -14 42 Z" fill="${cor}"/>
      <line x1="-8" y1="6" x2="${-18 + a}" y2="30" stroke="${cor}" stroke-width="8"/>
      <line x1="8" y1="6" x2="${18 - a}" y2="30" stroke="${cor}" stroke-width="8" opacity=".85"/>
      <circle cx="0" cy="-13" r="10" fill="#f2c1a3"/>
      <path d="M-11 -14 Q-10 -27 1 -26 Q12 -26 11 -14 Q6 -20 -1 -19 Q-7 -19 -11 -14Z" fill="${cabelo}"/>
      <circle cx="-9" cy="-25" r="5.5" fill="${cabelo}"/>
    </g>`;
  }
  function hero() {
    return `<svg viewBox="0 0 420 260" xmlns="http://www.w3.org/2000/svg">
      <defs><linearGradient id="ceu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd8c7"/><stop offset="1" stop-color="#fff3ea"/></linearGradient></defs>
      <rect width="420" height="260" fill="url(#ceu)"/>
      <circle cx="300" cy="92" r="46" fill="#ff6b57"/>
      <path d="M0 175 L110 88 L150 112 L190 80 L300 170 Z" fill="#c9d8e8"/>
      <path d="M150 112 L190 80 L208 95 L184 102 L170 96 Z" fill="#fff"/>
      <path d="M0 190 Q120 150 240 178 T420 165 V260 H0Z" fill="#a8d5a2"/>
      <path d="M0 215 Q140 185 260 210 T420 200 V260 H0Z" fill="#7cc189"/>
      <path d="M150 260 Q210 215 300 205 L330 205 Q250 222 230 260Z" fill="#f3e1c8"/>
      ${mulher(205, 150, 1.05, '#e8484a', '#3b2a2a', .6)}
      ${mulher(275, 160, .85, '#2f8f83', '#7a5a4a', -.6)}
      <g fill="#fff" opacity=".9"><circle cx="70" cy="60" r="14"/><circle cx="88" cy="54" r="18"/><circle cx="108" cy="62" r="13"/></g>
    </svg>`;
  }
  function intervalo() {
    let b = '';
    for (let i = 0; i < 6; i++) {
      const r = i % 2 === 0;
      b += `<rect x="${20 + i * 64}" y="${r ? 40 : 90}" width="56" height="${r ? 110 : 60}" rx="10" fill="${r ? '#e8484a' : '#ffc9bb'}"/>
            <text x="${48 + i * 64}" y="${r ? 100 : 126}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="${r ? '#fff' : '#a33'}">3 min</text>
            <text x="${48 + i * 64}" y="175" text-anchor="middle" font-family="Nunito" font-weight="800" font-size="12" fill="#7a6f78">${r ? 'rápido' : 'devagar'}</text>`;
    }
    return `<svg viewBox="0 0 420 190" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="190" fill="#fff"/>${b}</svg>`;
  }
  function corpoDores() {
    return `<svg viewBox="0 0 420 230" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="230" fill="#fff4ef"/>
      ${mulher(210, 70, 1.6, '#c7b8d6', '#5a4040', 0)}
      <g fill="#e8484a"><circle cx="210" cy="100" r="7"/><circle cx="196" cy="150" r="7"/><circle cx="226" cy="150" r="7"/><circle cx="194" cy="190" r="7"/></g>
      <g fill="none" stroke="#e8484a" stroke-width="2" opacity=".5"><circle cx="210" cy="100" r="13"/><circle cx="196" cy="150" r="13"/><circle cx="194" cy="190" r="13"/></g>
    </svg>`;
  }
  function calendario(feitos) {
    let c = '';
    for (let i = 0; i < 28; i++) {
      const col = i % 7, lin = Math.floor(i / 7);
      const f = i < (feitos || 0);
      c += `<rect x="${18 + col * 56}" y="${16 + lin * 46}" width="48" height="38" rx="9" fill="${f ? '#1fa463' : (lin === 0 ? '#ffe1d8' : lin === 1 ? '#ffcfbf' : lin === 2 ? '#ffb39c' : '#ff8f75')}"/>
            <text x="${42 + col * 56}" y="${41 + lin * 46}" text-anchor="middle" font-family="Nunito" font-weight="900" font-size="15" fill="${f || lin > 1 ? '#fff' : '#a33'}">${i + 1}</text>`;
    }
    return `<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="200" fill="#fff"/>${c}</svg>`;
  }
  function japao() {
    return `<svg viewBox="0 0 420 200" xmlns="http://www.w3.org/2000/svg"><rect width="420" height="200" fill="#fff6f1"/>
      <circle cx="320" cy="70" r="38" fill="#ff6b57"/>
      <path d="M40 170 L150 60 L260 170Z" fill="#9fb4c9"/><path d="M118 92 L150 60 L182 92 L165 86 L150 96 L135 86Z" fill="#fff"/>
      <g stroke="#c0392b" stroke-width="9" stroke-linecap="round"><line x1="270" y1="120" x2="380" y2="120"/><line x1="278" y1="138" x2="372" y2="138"/><line x1="290" y1="118" x2="290" y2="182"/><line x1="360" y1="118" x2="360" y2="182"/></g>
      <path d="M0 175 Q210 155 420 178 V200 H0Z" fill="#a8d5a2"/>
      ${mulher(205, 120, .6, '#e8484a', '#3b2a2a', .5)}
    </svg>`;
  }
  return { hero, intervalo, corpoDores, calendario, japao, mulher };
})();

// Pessoas sempre em foto de IA (nunca desenho em código)
const foto = (src, alt) => `<img src="${src}" alt="${alt}" style="display:block;width:100%;height:auto;aspect-ratio:4/3;object-fit:cover">`;
ILU.hero = () => foto('img/hero.jpg', 'Mulher fazendo caminhada no parque ao nascer do sol');
ILU.japao = () => foto('img/trilha.jpg', 'Mulher caminhando numa trilha com árvores floridas');
ILU.corpoDores = () => foto('img/dores.jpg', 'Mulher sentada no banco com a mão no joelho');
