// Tudo o que existe na margem, em chapadas de cor. Cada coisa é pintada duas vezes:
// de dia (tons de gelo) e de noite (a mesma forma em ardósia). O holofote mostra a de dia.
export const mistura = (a, b, t) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
/** Leva qualquer cor para a paleta do design system: mantém a claridade, esfria o matiz e baixa a saturação. */
const frias = new Map();
export function fria(cor) {
  if (!frias.has(cor)) {
    const [r, g, b] = [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), d = M - m, claro = (r * .3 + g * .59 + b * .11) * .92 + .04;
    const h = d && (M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60, s = d ? .12 + .22 * d / M : .1, a = s * Math.min(claro, 1 - claro), H = 188 + h / 360 * 38;
    frias.set(cor, '#' + [0, 8, 4].map(n => { const k = (n + H / 30) % 12; return Math.round((claro - a * Math.max(-1, Math.min(k - 3, 9 - k, 1))) * 255).toString(16).padStart(2, '0'); }).join(''));
  }
  return frias.get(cor);
}
const memo = new Map();
export function noite(cor) { if (!memo.has(cor)) { const [r, g, b] = [1, 3, 5].map(i => parseInt(cor.slice(i, i + 2), 16)); memo.set(cor, mistura('#0b0f15', '#46586f', Math.pow((r * .3 + g * .59 + b * .11) / 255, 1.1))); } return memo.get(cor); }
const TAU = Math.PI * 2, LUZ = '#b5e3ea';

/** Pincel: as mesmas ordens valem para o dia e para a noite. */
function pincel(c, dia) {
  const k = cor => dia ? fria(cor) : noite(cor);
  const q = {
    dia, c, k,
    r(x, y, w, h, cor) { c.fillStyle = k(cor); c.fillRect(x, y, w, h); },
    p(cor, ...pts) { c.fillStyle = k(cor); c.beginPath(); for (let i = 0; i < pts.length; i += 2) c.lineTo(pts[i], pts[i + 1]); c.fill(); },
    o(x, y, r, cor, r2 = r) { c.fillStyle = k(cor); c.beginPath(); c.ellipse(x, y, r, r2, 0, 0, TAU); c.fill(); },
    d(cor, d) { c.fillStyle = k(cor); c.fill(new Path2D(d)); },
    l(cor, g, d) { c.strokeStyle = k(cor); c.lineWidth = g; c.lineCap = 'round'; c.lineJoin = 'round'; c.stroke(new Path2D(d)); },
    // luz acesa: à noite é a única coisa que brilha sozinha
    luz(x, y, w, h, cor = LUZ) { c.fillStyle = cor === LUZ ? LUZ : fria(cor); c.fillRect(x, y, w, h); },
    acesa(x, y, w, h, moldura = '#fff6e6') { q.r(x - 5, y - 5, w + 10, h + 10, moldura); q.luz(x, y, w, h); q.r(x + w / 2 - 2, y, 4, h, moldura); },
    janela(x, y, w, h, folha) { q.r(x, y, w, h, '#26324d'); q.r(x - w * .45, y - 2, w * .45, h + 4, folha); q.r(x + w, y - 2, w * .45, h + 4, folha); },
    porta(x, y, w, h, cor) { q.r(x, y, w, h, cor); q.r(x + w - 9, y + h / 2, 4, 8, '#fff6e6'); },
    esteios(x, w, topo, n = 5) { for (let i = 0; i < n; i++) q.r(x + i * (w - 9) / (n - 1), topo, 9, 40 - topo, '#6b4024'); q.l('#6b4024', 5, `M${x + 4} ${topo + 12}L${x + w - 4} ${topo + 44}`); q.r(x - 16, topo - 9, w + 32, 12, '#8f5a30'); },
    tabuas(x, y, w, h, cor) { q.r(x, y, w, h, cor); for (let i = 14; i < h; i += 15) q.r(x, y + i, w, 2, mistura(cor, '#000000', .16)); },
    zinco(x, y, w, h, cor = '#c4ced6', ab = 26) { q.p(cor, x - ab, y, x + w / 2, y - h, x + w + ab, y); for (let i = 1; i < 8; i++) { const t = i / 8, X = x - ab + (w + 2 * ab) * t, Y = y - h * (1 - Math.abs(t - .5) * 2); q.r(X, Y + 3, 2, y - Y - 3, mistura(cor, '#27304a', .3)); } q.r(x - ab, y - 3, w + ab * 2, 7, mistura(cor, '#27304a', .45)); },
    letra(s, x, y, t, cor) { c.fillStyle = k(cor); c.font = `700 ${t}px "Space Grotesk"`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, x, y); },
    placa(s, x, y, cor = '#fff6e6', tinta = '#2a1636', t = 25) { c.font = `700 ${t}px "Space Grotesk"`; const w = c.measureText(s).width + 30; q.r(x - w / 2, y - t * .8, w, t * 1.6, cor); q.letra(s, x, y + 1, t, tinta); },
  }; return q;
}
/** Casa de madeira sobre esteios: a base de várias outras. */
function casinha(q, { x = -120, w = 240, h = 128, cor, teto, alto = 66, piso = -34 }) { q.esteios(x, w, piso); q.tabuas(x, piso - h - 8, w, h, cor); if (alto) q.zinco(x, piso - h - 8, w, alto, teto); }

// y = 0 é a linha d'água; para cima é negativo.
export const CASAS = {
  letreiro(q, e) {
    // o letreiro de letras gigantes que muita orla tem
    const cores = ['#ff4f5e', '#ffc22e', '#19b5a5', '#ff7fb0', '#ff8a1f', '#7cc243', '#38a6ff'], poe = (s, y, t, passo) => [...s].forEach((l, i) => { const x = (i - (s.length - 1) / 2) * passo; q.r(x - 5, y + t * .3, 10, -y, '#6b4024'); for (const d of [9, 5]) q.letra(l, x + d, y + d * .8, t, '#4a1a3f'); q.letra(l, x, y, t, cores[(i + s.length) % 7]); });
    if (e.estreito) { poe('ADAM', -262, 118, 86); poe('GABRIEL', -124, 74, 52); } else { poe('ADAM', -290, 210, 158); poe('GABRIEL', -120, 150, 110); }
    const w = e.estreito ? 390 : 820; q.r(-w / 2, -42, w, 14, '#8f5a30'); for (let i = 0; i < 9; i++) q.r(-w / 2 + 10 + i * (w - 30) / 8, -30, 9, 60, '#6b4024');
  },
  laboratorio(q, e) {
    q.r(-290, -34, 580, 60, '#a8a29a'); q.r(-280, -272, 560, 240, '#f5f1e4'); q.r(-280, -92, 560, 60, '#1c8f5a'); q.r(-296, -290, 592, 24, '#0f6b46'); q.placa('Laboratório de informática', 0, -318, '#0f6b46', '#ffffff', 26);
    for (let i = 0; i < 10; i++) { const x = -258 + (i % 5) * 108, y = i < 5 ? -248 : -160, on = i < e.ligadas; q.r(x - 5, y - 5, 94, 70, '#0f6b46'); q.r(x, y, 84, 60, '#141c38'); if (on) { q.luz(x + 21, y + 14, 42, 27, '#8df0ff'); for (let j = 0; j < 6; j++) { const a = j * TAU / 6; q.luz(x + 41 + Math.cos(a) * 7, y + 26 + Math.sin(a) * 7, 3, 3, '#1d4fb8'); } } else q.r(x + 21, y + 14, 42, 27, '#38415e'); q.r(x + 38, y + 41, 8, 8, '#5b647f'); q.r(x + 28, y + 48, 28, 4, '#5b647f'); }
  },
  escola(q) {
    // as barras do painel sobem pelo telhado da escola
    [34, 52, 44, 70, 86, 78, 104].forEach((h, i) => q.r(-86 + i * 26, -216 - h, 18, h, ['#ff4f5e', '#ff8a1f'][i % 2]));
    q.r(-190, -30, 380, 56, '#a8a29a'); q.r(-180, -164, 360, 134, '#ffd23c'); q.r(-180, -76, 360, 46, '#1557b0'); q.p('#c9502f', -200, -164, -160, -216, 160, -216, 200, -164); q.porta(-26, -112, 52, 82, '#fff6e6'); q.janela(-138, -142, 34, 44, '#1557b0'); q.janela(-76, -142, 24, 44, '#1557b0'); q.acesa(62, -142, 40, 44); q.janela(136, -142, 22, 44, '#1557b0');
    q.l('#fff6e6', 5, 'M214 -30V-250'); q.p('#1c8f5a', 214, -250, 268, -250, 268, -214, 214, -214); q.p('#ffd23c', 241, -246, 262, -232, 241, -218, 220, -232); q.o(241, -232, 7, '#1557b0');
  },
  relogio(q) {
    casinha(q, { x: -150, w: 300, h: 110, cor: '#ff9fb8', teto: '#b5482a', alto: 40 }); q.acesa(-118, -122, 36, 46); q.janela(92, -122, 32, 46, '#7a2050'); q.tabuas(-52, -330, 104, 288, '#fff6e6'); q.p('#b5482a', -70, -330, 0, -412, 70, -330); q.l('#4a1a3f', 5, 'M0 -412V-440M-12 -430H12'); q.o(0, -268, 42, '#4a1a3f'); q.o(0, -268, 34, '#ffffff'); q.l('#4a1a3f', 6, 'M0 -268V-292M0 -268L16 -258'); q.porta(-22, -112, 44, 70, '#7a2050'); q.o(0, -186, 18, '#ff9fb8');
  },
  oficina(q) {
    casinha(q, { x: -165, w: 330, h: 150, cor: '#ff4f3a', alto: 0 }); q.p('#8c1f2d', -182, -192, -150, -226, 150, -226, 182, -192); q.l('#c4ced6', 18, 'M-62 -230V-268H62V-230'); q.r(-24, -204, 48, 34, '#ffd23c'); q.r(-112, -152, 224, 104, '#26324d'); q.luz(-104, -144, 208, 88);
    q.l('#26324d', 9, 'M-76 -130V-74M-88 -132L-76 -118L-64 -132'); q.r(-40, -132, 8, 56, '#26324d'); q.r(-54, -140, 36, 18, '#26324d'); q.p('#26324d', 4, -76, 62, -76, 62, -86, 4, -132); q.l('#26324d', 7, 'M84 -136V-104'); q.r(77, -106, 14, 32, '#26324d');
  },
  planetario(q) {
    q.esteios(-140, 280, -34); q.r(-140, -112, 280, 70, '#5a3fb0'); q.d('#38a6ff', 'M-128 -112A128 128 0 0 1 128 -112Z'); q.d('#7cc243', 'M-90 -112C-104 -160 -60 -196 -34 -176C-10 -160 -30 -140 -8 -130L-14 -112ZM40 -222C80 -206 104 -168 110 -140C84 -132 58 -150 62 -176C64 -196 34 -204 40 -222Z'); q.l('#ffc22e', 10, 'M-190 -128C-120 -72 120 -168 196 -230'); q.o(196, -232, 15, '#ff8a1f'); q.o(-172, -262, 22, '#ff7fb0'); q.o(-118, -330, 10, '#ffc22e'); q.porta(-24, -96, 48, 54, '#2a1636'); q.acesa(-104, -94, 40, 32); q.acesa(64, -94, 40, 32);
  },
  arena(q) {
    q.esteios(-170, 340, -34); for (const [r, cor] of [[158, '#8c1f2d'], [120, '#ff4f3a'], [82, '#ffd23c'], [42, '#1c8f5a']]) q.d(cor, `M${-r} -42A${r} ${r} 0 0 1 ${r} -42Z`); q.o(0, -58, 9, '#ffffff'); for (const x of [-176, 176]) { q.r(x - 5, -290, 10, 250, '#5b647f'); q.r(x - 32, -304, 64, 26, '#26324d'); for (let i = 0; i < 3; i++) q.luz(x - 26 + i * 19, -299, 14, 16); } q.l('#5b647f', 3, 'M-176 -270C-60 -236 60 -236 176 -270'); for (let i = 0; i < 9; i++) { const y = -258 + (4 - Math.abs(4 - i)) * 3; q.p(i % 2 ? '#1c8f5a' : '#ff4f3a', -136 + i * 32, y, -116 + i * 32, y, -126 + i * 32, y + 24); }
  },
  biblioteca(q) {
    q.esteios(-170, 340, -34); q.p('#8c1f2d', -40, -302, 30, -340, 96, -302); // a casa é uma pilha de livros
    [['#1557b0', -168, 330, 56], ['#ffc22e', -146, 300, 48], ['#c4304a', -160, 312, 58], ['#19b5a5', -128, 262, 46], ['#ff8a1f', -140, 274, 52]].reduce((y, [cor, x, w, h]) => { q.r(x, y - h, w, h, cor); q.r(x + w - 18, y - h + 7, 24, h - 14, '#fff6e6'); q.r(x + 24, y - h, 10, h, mistura(cor, '#000000', .25)); q.r(x + 44, y - h, 4, h, '#fff6e6'); return y - h; }, -42); q.porta(-30, -112, 56, 70, '#2a1636'); q.acesa(48, -190, 60, 42, '#8c1f2d'); q.acesa(-78, -290, 46, 30, '#8a4a10');
  },
  farol(q) {
    q.d('#5b5470', 'M-160 30C-150 -40 -90 -66 0 -62C96 -66 152 -34 164 30Z'); for (let i = 0; i < 6; i++) q.p(i % 2 ? '#fff6e6' : '#ff4f5e', -66 + i * 5, -60 - i * 46, 66 - i * 5, -60 - i * 46, 61 - i * 5, -107 - i * 46, -61 + i * 5, -107 - i * 46); q.r(-52, -346, 104, 12, '#2a1636'); q.luz(-30, -396, 60, 50); q.l('#2a1636', 5, 'M-30 -396V-346M0 -396V-346M30 -396V-346'); q.p('#ff4f5e', -42, -396, 0, -436, 42, -396); q.porta(-18, -118, 36, 58, '#2a1636');
  },
  obsidiana(q) {
    q.p('#3a2560', -210, 30, -150, -150, -84, -230, -20, -120, 40, -350, 130, -190, 196, 30); q.p('#7b3fd0', -84, -230, -20, -120, -70, 30, -128, -100); q.p('#b06cff', 40, -350, 130, -190, 78, -90, 30, -170); q.p('#241640', 30, -170, 78, -90, 60, 30, -20, 30, -20, -120); q.p('#ff5a1f', -24, -118, -8, -60, -30, -20, -6, 30, 10, 30, -10, -22, 10, -64, -14, -124); q.acesa(94, -66, 34, 44, '#b06cff'); q.r(80, -18, 62, 8, '#b06cff');
  },
  escavacao(q) {
    for (const [y, h, cor] of [[-150, 26, '#a9c65a'], [-124, 34, '#6b4a34'], [-90, 34, '#f0cf8a'], [-56, 36, '#d9793f'], [-20, 50, '#5fb7a6']]) q.p(cor, -200 + (150 + y) * .1, y, 200 - (150 + y) * .1, y - 6, 204, y + h, -204, y + h + 4); q.d('#2a1636', 'M-44 -154H44L36 30H-36Z'); q.l('#8f5a30', 11, 'M-74 -150L0 -330L74 -150M-38 -240H38'); q.l('#fff6e6', 4, 'M0 -322V-72'); q.p('#ffc22e', -20, -76, 20, -76, 14, -42, -14, -42); q.o(0, -322, 16, '#c4304a'); q.r(96, -214, 80, 60, '#ff7fb0'); q.zinco(96, -214, 80, 34, '#c4ced6', 12); q.acesa(122, -200, 28, 28);
  },
  caixinha(q) {
    casinha(q, { x: -160, w: 320, h: 120, cor: '#0f7d86', alto: 0 }); q.p('#ffb9a3', -160, -162, -104, -268, 216, -268, 160, -162); for (let i = 0; i < 34; i++) { const a = (i * 7 % 17) / 17, b = (i % 6) / 6; q.o(-126 + a * 262 + b * 40, -174 - b * 98, 5, '#0b4b57', 3.6); } for (let i = 0; i < 13; i++) q.r(-140 + i * 22, -146, 15, 58 - i * 2.6, '#f0bf4c'); q.l('#c4ced6', 10, 'M160 -96H206V-140'); q.o(206, -146, 13, '#ff4f5e'); q.acesa(-136, -78, 32, 28); q.porta(-22, -80, 40, 38, '#ffb9a3');
  },
  forja(q) {
    q.r(74, -330, 54, 170, '#6d3a30'); q.r(66, -342, 70, 16, '#4a2a2a'); for (const [x, y, r] of [[106, -372, 18], [130, -402, 25], [166, -430, 32]]) q.o(x, y, r, '#c9c3d6'); q.r(-160, -34, 320, 60, '#5b5470'); q.r(-150, -170, 300, 138, '#8a4b3a'); for (let y = 0; y < 8; y++) for (let x = 0; x < 9; x++) if ((x + y) % 3 === 0) q.r(-146 + x * 32 + (y % 2) * 12, -166 + y * 17, 26, 12, '#a85f48'); q.zinco(-150, -170, 220, 50, '#4a5168', 20); q.d('#241640', 'M-104 -34V-104A46 46 0 0 1 -12 -104V-34Z'); q.c.fillStyle = LUZ; q.c.fill(new Path2D('M-88 -34C-96 -72 -70 -76 -66 -104C-46 -90 -50 -72 -38 -80C-24 -62 -26 -48 -30 -34Z')); q.p('#26324d', 20, -92, 112, -92, 100, -72, 80, -68, 80, -50, 98, -34, 34, -34, 52, -50, 52, -68, 30, -72);
  },
  concha(q) {
    q.esteios(-150, 300, -34); q.d('#ffcf9a', 'M-150 -42C-168 -210 -40 -290 60 -240C160 -190 168 -90 150 -42Z'); q.l('#e0743a', 13, 'M-134 -52C-140 -190 -34 -262 54 -218C130 -180 122 -86 58 -80C4 -76 -16 -134 22 -152C48 -162 68 -136 50 -122'); q.d('#ff7fb0', 'M-150 -42C-158 -120 -120 -150 -84 -140C-56 -130 -50 -80 -58 -42Z'); q.r(-126, -110, 44, 68, '#2a1636'); q.c.strokeStyle = LUZ; q.c.lineWidth = 5; q.c.stroke(new Path2D('M-116 -92L-106 -82L-116 -72M-102 -70H-90'));
  },
  gavetas(q) {
    q.esteios(-140, 280, -34); q.r(-136, -330, 272, 288, '#19806f'); q.zinco(-136, -330, 272, 48); for (let i = 0; i < 12; i++) { const x = -124 + (i % 3) * 84, y = -318 + Math.floor(i / 3) * 70, fora = i === 7; if (fora) { q.r(x - 8, y - 2, 96, 72, '#0e4f46'); q.luz(x + 4, y + 2, 72, 18); } q.r(x + (fora ? -6 : 0), y + (fora ? 18 : 0), fora ? 92 : 80, 60, ['#ffc22e', '#ff8a1f', '#fff6e6'][(i * 2 + (i / 3 | 0)) % 3]); q.r(x + 28, y + (fora ? 44 : 26), 24, 8, '#2a1636'); }
  },
  comporta(q) {
    for (const x of [-190, 130]) { q.r(x, -260, 60, 290, '#c9c3d6'); q.r(x - 8, -276, 76, 20, '#5b5470'); } q.r(-130, -248, 260, 26, '#ff8a1f'); for (const [x, y] of [[-118, -190], [-37, -120], [44, -156]]) { q.l('#26324d', 6, `M${x + 37} -222V${y}`); q.r(x, y, 74, 30 - y, '#1557b0'); q.r(x, y + 34, 74, 6, '#0b3a80'); q.o(x + 37, -234, 17, '#26324d'); q.o(x + 37, -234, 8, '#ffc22e'); } q.d('#8df0ff', 'M-118 30V8H-44V30ZM-37 30V-14H37V30ZM44 30V0H118V30Z'); q.acesa(-176, -216, 32, 40); q.acesa(144, -216, 32, 40);
  },
  mostradores(q) {
    q.l('#c4ced6', 5, 'M120 -220V-330M100 -318H140M106 -304H134'); casinha(q, { x: -170, w: 340, h: 170, cor: '#3d56c9', teto: '#26324d', alto: 44 }); for (const [x, r, g] of [[-96, 48, -.9], [18, 48, .3], [116, 34, 1]]) { q.o(x, -130, r, '#fff6e6'); for (let i = -3; i < 4; i++) q.o(x + Math.sin(i * .6) * r * .84, -130 - Math.cos(i * .6) * r * .84, 2.6, '#2a1636'); q.l('#ff4f5e', 6, `M${x} -130L${x + Math.sin(g) * r * .7} ${-130 - Math.cos(g) * r * .7}`); q.o(x, -130, 6, '#2a1636'); } q.r(-150, -74, 300, 26, '#141c38'); q.c.strokeStyle = LUZ; q.c.lineWidth = 4; q.c.stroke(new Path2D('M-142 -60H-90L-78 -70L-62 -52L-50 -60H10L22 -72L38 -50L48 -60H142'));
  },
  flutuante(q) {
    // uma balsa carregada: um contêiner por repositório
    q.p('#5b3a26', -250, -12, 250, -12, 226, 34, -226, 34); q.r(-262, -26, 524, 16, '#8f5a30'); for (const [s, cor, x, y, w] of [['Rust', '#c9502f', -204, -104, 214], ['Go', '#29a9d6', 14, -104, 214], ['Go', '#1f86b8', -130, -182, 180], ['Python', '#ffc22e', 54, -182, 170]]) { q.r(x, y, w, 76, cor); for (let i = 10; i < w; i += 18) q.r(x + i, y + 6, 5, 64, mistura(cor, '#000000', .15)); q.placa(s, x + w / 2, y + 38); } q.l('#6b4024', 8, 'M-228 -26V-244'); q.luz(-240, -262, 24, 24);
  },
  banca(q) {
    casinha(q, { x: -140, w: 280, h: 140, cor: '#7cc243', teto: '#b5482a', alto: 58 }); q.r(-116, -146, 160, 66, '#2a1636'); for (let i = 0; i < 4; i++) { q.r(-108 + i * 38, -138, 32, 46, ['#fff6e6', '#ffd23c', '#ff9fb8', '#8df0ff'][i]); for (let j = 0; j < 3; j++) q.r(-103 + i * 38, -128 + j * 10, 22, 4, '#5b647f'); } q.r(-124, -82, 176, 12, '#8f5a30'); for (let i = 0; i < 8; i++) q.p(i % 2 ? '#fff6e6' : '#ff4f5e', -126 + i * 23, -168, -103 + i * 23, -168, -106 + i * 23, -142, -129 + i * 23, -142); q.porta(76, -128, 46, 86, '#1557b0'); q.placa('Blog', 0, -204, '#fff6e6', '#2a1636', 28);
  },
  trapiche(q) {
    q.r(-330, -30, 640, 14, '#a86b3a'); for (let i = 0; i < 11; i++) q.r(-324 + i * 62, -22, 10, 70, '#6b4024'); for (let i = 0; i < 20; i++) q.r(-330 + i * 32, -30, 2, 14, '#6b4024'); q.r(60, -190, 200, 160, '#fff6e6'); q.r(60, -84, 200, 54, '#ff8a1f'); q.zinco(60, -190, 200, 70, '#19b5a5', 34); q.porta(136, -128, 50, 98, '#1557b0'); q.janela(88, -150, 24, 44, '#1557b0'); q.janela(212, -150, 24, 44, '#1557b0');
    // rede armada, esperando quem chega
    q.r(-250, -170, 10, 142, '#6b4024'); q.r(-60, -170, 10, 142, '#6b4024'); q.r(-268, -182, 236, 14, '#8f5a30'); q.d('#ff4f5e', 'M-242 -146C-210 -60 -90 -60 -54 -146C-96 -96 -200 -96 -242 -146Z'); q.l('#ffd23c', 5, 'M-216 -108C-180 -74 -116 -74 -80 -108'); q.placa('Bem-vindo', -148, -206, '#ffd23c', '#2a1636', 30);
  },
};
// Régua do rio: cada ano, a água marca um degrau a mais
for (let n = 1; n <= 5; n++) CASAS['regua' + n] = q => { const h = 150 + n * 44; q.r(-34, -h, 68, h + 40, '#fff6e6'); for (let i = 0; i * 22 < h; i++) q.r(-34, -h + i * 22, i % 2 ? 26 : 44, 11, i % 5 ? '#1557b0' : '#ff4f5e'); q.r(-46, -h - 16, 92, 18, '#6b4024'); q.placa(['2023', '2024', '2025', '2025', '2026'][n - 1], 0, -h - 44, ['#ffc22e', '#ff7fb0', '#7cc243', '#8df0ff', '#ff8a1f'][n - 1], '#2a1636', 34); };

/** Mata: um pano comprido que se repete. Sementes fixas, para ser sempre a mesma. */
export function mata(q, larg, longe) {
  let s = longe ? 7 : 23; const n = () => (s = (s * 16807) % 2147483647) / 2147483647, verdes = longe ? ['#2c7a5f', '#3a8f63', '#246a58'] : ['#1f8a4c', '#2f9e4f', '#0f6b46', '#55ad47'];
  const copa = (x, y, r, cor) => { q.o(x, y, r, cor, r * .74); q.o(x - r * .6, y + r * .24, r * .62, cor, r * .5); q.o(x + r * .62, y + r * .2, r * .58, cor, r * .46); };
  const vira = f => { for (const d of [0, -larg, larg]) f(d); };
  for (let i = 0; i < larg / (longe ? 74 : 92); i++) {
    const x = n() * larg, t = n(), cor = verdes[Math.floor(n() * verdes.length)], h = longe ? 70 + n() * 90 : 110 + n() * 150;
    if (!longe && t < .3) { const g = (n() - .5) * 34; vira(d => { const X = x + d + g, Y = -h - 60; q.l('#7a5a3c', 6, `M${x + d} 0Q${x + d + g * .2} ${-h * .6} ${X} ${Y}`); for (let k = 0; k < 9; k++) { const a = -Math.PI + k * Math.PI / 8, C = Math.cos(a), S = Math.sin(a); q.d(k % 2 ? '#55ad47' : '#2f9e4f', `M${X} ${Y}Q${X + C * 46} ${Y + S * 46 - 16} ${X + C * 82} ${Y + S * 40 + 34}Q${X + C * 36} ${Y + S * 28 + 4} ${X} ${Y}Z`); } }); }
    else if (!longe && t < .4) vira(d => { q.r(x + d - 9, -h - 110, 18, h + 110, '#c9b79a'); q.p('#c9b79a', x + d - 34, 0, x + d, -80, x + d + 34, 0); copa(x + d, -h - 124, 92, cor); });
    else vira(d => { q.r(x + d - 4, -h, 8, h, '#5c4630'); copa(x + d, -h, longe ? 46 + t * 34 : 54 + t * 36, cor); });
  }
  const chao = longe ? '#246a58' : '#0f6b46'; q.r(0, -48, larg, 60, chao); for (let x = 0; x < larg; x += 40) q.o(x + 20, -48, 26, chao, 17);
}
/** O barco: casco branco, toldo e a rede dentro. A luz fica em cima do toldo. */
export function barco(q) {
  q.d('#fff6e6', 'M-150 -22H168C158 4 142 20 122 26H-124C-142 18 -150 2 -150 -22Z'); q.d('#ff4f5e', 'M-149 -10H164L160 0H-147Z'); q.d('#1c8f5a', 'M-138 14H146L122 28H-124Z'); for (const x of [-128, -50, 28, 96]) q.r(x, -92, 7, 72, '#8f5a30'); q.d('#ff8a1f', 'M-120 -76C-104 -34 -66 -34 -48 -76C-70 -52 -98 -52 -120 -76Z'); q.r(-142, -106, 262, 16, '#19b5a5'); q.r(-142, -92, 262, 4, '#fff6e6'); q.r(44, -58, 46, 36, '#1557b0'); q.o(66, -72, 11, '#8a5230'); q.p('#ffc22e', 50, -76, 82, -76, 76, -86, 58, -86); q.l('#6b4024', 7, 'M-150 -14L-182 -30V30'); q.r(56, -122, 12, 18, '#2a1636');
}
/** Pinta uma coisa num pano próprio, já no tamanho da tela. */
export function pano(fn, larg, cima, baixo, escala, dia, estado = {}) { const t = document.createElement('canvas'); t.width = Math.ceil(larg * escala); t.height = Math.ceil((cima + baixo) * escala); const c = t.getContext('2d'); c.scale(escala, escala); c.translate(larg / 2, cima); fn(pincel(c, dia), estado); return t; }
