import { medir, perto, TRECHOS } from './viagem.js';
import { barco, CASAS, fria, mata, mistura, noite, pano } from './pintura.js';
import { ligarSom } from './som.js';

const $ = id => document.getElementById(id), calmo = matchMedia('(prefers-reduced-motion: reduce)').matches, { paradas, manha } = medir();
const tela = $('tela'), c = tela.getContext('2d', { alpha: false }), ALT = 900, PANO = 2400, TAU = Math.PI * 2;
const CEU = [['#090b0f', '#0d1117', '#121820', '#18202b', '#1f2a38', '#283546'], ['#2b3a4d', '#3a4c64', '#4f6786', '#6c84a3', '#8fabc2', '#b5d3de'], ['#b5cfdc', '#c4dae4', '#d3e4eb', '#dfebf0', '#e8f0f4', '#f1f4f7']];
const lim = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

let W, H, esc, dpr, qual = 1, L, estreito, AGUA, FOCO, bx, by, be; // medidas em unidades do rio: a tela tem sempre 900 de altura
let cam = paradas[0].x, vel = 0, alvo = { x: 0, y: 0, r: 60 }, mao = null, atual = null, dia = 0, ligadas = 0, som = null, cantou = false;
const guardados = new Map();
/** Pinta uma vez e guarda. A chave leva a escala: se a tela mudar, pinta de novo. */
function peca(chave, fn, larg, cima, baixo, claro, estado) {
  const k = `${chave}|${claro}|${dpr * qual * esc}`; let p = guardados.get(k); if (p) { guardados.delete(k); guardados.set(k, p); return p; }
  p = { t: pano(fn, larg, cima, baixo, dpr * qual * esc, claro, estado), larg, cima, alt: cima + baixo }; guardados.set(k, p); if (guardados.size > 48) guardados.delete(guardados.keys().next().value); return p;
}
const poe = (p, x, y, s = 1) => c.drawImage(p.t, x - p.larg / 2 * s, y - p.cima * s, p.larg * s, p.alt * s);

function medirTela() {
  W = tela.clientWidth; H = tela.clientHeight; esc = H / ALT; dpr = Math.min(devicePixelRatio, 1.5); L = W / esc; estreito = L < 720;
  AGUA = estreito ? 505 : 590; FOCO = L * (estreito ? .5 : .6); bx = estreito ? 74 : Math.min(250, L * .16); by = AGUA + (estreito ? 46 : 92); be = estreito ? .5 : 1;
  tela.width = W * dpr * qual; tela.height = H * dpr * qual; guardados.clear(); $('viagem').style.height = `${(paradas.at(-1).x - paradas[0].x) * esc * .9 + H}px`;
}
/** Computador lento: navega em resolução menor (leve) e, quando para, mostra a cena nítida. */
function resolucao(v) { if (qual === v) return; qual = v; tela.width = W * dpr * qual; tela.height = H * dpr * qual; }
const alcance = () => Math.max(1, $('viagem').offsetHeight - H), progresso = () => lim(scrollY / Math.max(1, $('viagem').offsetHeight - H));
const camera = () => paradas[0].x + progresso() * (paradas.at(-1).x - paradas[0].x);
function irPara(p, suave = true) { scrollTo({ top: (p.x - paradas[0].x) / (paradas.at(-1).x - paradas[0].x) * alcance(), behavior: suave && !calmo && Math.abs(p.x - cam) < 2600 ? 'smooth' : 'instant' }); }

/* ------------------------------------------------------------- a cena */
const lampada = () => ({ x: bx + 62 * be, y: by - 116 * be + balanco() }), balanco = () => calmo ? 0 : Math.sin(tempo * 1.1) * 2.6;
function feixe() {
  const l = lampada(), dx = alvo.x - l.x, dy = alvo.y - l.y, d = Math.hypot(dx, dy), r = alvo.r; c.beginPath(); if (d <= r + 4) { c.arc(alvo.x, alvo.y, r, 0, TAU); return; }
  const a = Math.atan2(dy, dx), k = Math.acos(r / d); c.moveTo(l.x, l.y); c.arc(alvo.x, alvo.y, r, a + Math.PI + k, a + Math.PI - k); c.closePath();
}
const visiveis = () => paradas.map(p => [p, p.x - cam + FOCO]).filter(([p, x]) => x + p.largura / 2 > -40 && x - p.largura / 2 < L + 40);
/** claro vai de 0 a 1: por baixo a noite, por cima o dia, uma coisa de cada vez para nada ficar transparente. */
function margem(claro) {
  const des = cam * .72, camadas = [...claro < 1 ? [[false, 1]] : [], ...claro > 0 ? [[true, claro]] : []], base = c.globalAlpha, cada = f => { for (const [dia, a] of camadas) { c.globalAlpha = base * a; f(dia); } c.globalAlpha = base; };
  cada(dia => { const m = peca('mata', q => { q.c.translate(-PANO / 2, 0); mata(q, PANO, false); }, PANO, 420, 12, dia); for (let x = -(des % PANO); x < L; x += PANO) poe(m, x + PANO / 2, AGUA + 2); });
  cada(dia => { c.fillStyle = dia ? fria('#a8653a') : noite('#a8653a'); c.fillRect(0, AGUA - 14, L, 16); }); // barranco
  for (const [p, x] of visiveis()) cada(dia => poe(casa(p, dia), x, AGUA, tam(p)));
}
const ALTAS = /^(farol|forja|regua)/, tam = p => !estreito || p.casa === 'letreiro' ? 1 : p.largura > 700 ? .66 : ALTAS.test(p.casa) ? .78 : 1; // no celular, casa larga ou alta encolhe para caber
const casa = (p, claro) => { const e = p.casa === 'laboratorio' ? { ligadas } : { estreito }; return peca(p.casa + (e.ligadas ?? estreito), CASAS[p.casa], Math.max(p.largura, 560) + 60, 470, 50, claro, e); };
const vagas = Array.from({ length: 46 }, (_, i) => [(i * 397) % 1000 / 1000, (i * 211) % 1000 / 1000, 26 + (i * 53) % 90]);
const estrelas = Array.from({ length: 90 }, (_, i) => [Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1, Math.abs(Math.sin(i * 78.233 + 1) * 24634.6345) % 1, i % 7 ? 2 : 4]);
let tempo = 0;
function pintar() {
  const s = dpr * qual * esc; c.setTransform(s, 0, 0, s, 0, 0); const t = dia * 2, de = CEU[Math.min(1, Math.floor(t))], para = CEU[Math.min(1, Math.floor(t)) + 1], f = t >= 2 ? 1 : t % 1, cor = i => mistura(de[i], para[i], f);
  for (let i = 0; i < 6; i++) { c.fillStyle = cor(i); const y = AGUA * [0, .3, .5, .66, .79, .9][i]; c.fillRect(0, y, L, AGUA - y); }
  if (dia < .6) { c.globalAlpha = 1 - dia / .6; c.fillStyle = '#eef2f6'; for (const [x, y, g] of estrelas) c.fillRect(((x * L * 1.2 - cam * .012) % L + L) % L, y * AGUA * .74, g, g); const lx = L * .9 - cam * .003, ly = (estreito ? 196 : 176) + dia * 420; c.beginPath(); c.arc(lx, ly, 46, -.9, 2.5); c.arc(lx - 17, ly - 13, 40, 2.25, -.65, true); c.fill(); c.globalAlpha = 1; }
  if (dia > .15) { const y = AGUA + 90 - (dia - .15) * 470; c.fillStyle = mistura('#8fabc2', '#ffffff', dia); c.beginPath(); c.arc(L * .76, y, 86, 0, TAU); c.fill(); }
  const longe = claro => { const m = peca('longe', q => { q.c.translate(-PANO / 2, 0); mata(q, PANO, true); }, PANO, 250, 12, claro), des = cam * .3; for (let x = -(des % PANO); x < L; x += PANO) poe(m, x + PANO / 2, AGUA - 46); };
  const claridade = lim((dia - .25) / .6);
  longe(false); if (claridade) { c.globalAlpha = claridade; longe(true); c.globalAlpha = 1; }
  margem(claridade);

  // vaga-lumes
  if (dia < .5) { c.fillStyle = '#b5e3ea'; for (let i = 0; i < 16; i++) { const x = (((i * 433 - cam * .9 + Math.sin(tempo * .5 + i) * 26) % (L + 80)) + L + 80) % (L + 80) - 40, y = AGUA - 40 - (i * 71) % 230 + Math.cos(tempo * .7 + i * 2) * 14; if (Math.sin(tempo * 1.7 + i * 2.4) > .2) c.fillRect(x, y, 5, 5); } }

  // o holofote mostra as cores de verdade
  const forca = 1 - lim((dia - .45) / .35);
  if (forca) { c.save(); feixe(); c.clip(); c.globalAlpha = .42 * forca; c.fillStyle = '#6c84a3'; c.fillRect(0, 0, L, AGUA); c.globalAlpha = forca; longe(true); margem(1); c.restore(); }

  // água preta, com o reflexo da margem
  const agua = mistura('#07090c', '#22354a', dia); c.fillStyle = agua; c.fillRect(0, AGUA, L, ALT - AGUA);
  for (const [p, x] of visiveis()) { for (const [claro, a] of [[false, .5 * (1 - claridade)], [true, .42 * claridade]]) if (a > .01) { c.save(); c.beginPath(); c.rect(0, AGUA, L, 84); c.clip(); c.globalAlpha = a; c.translate(0, AGUA); c.scale(1, -.42); poe(casa(p, claro), x, 0, tam(p)); c.restore(); } }
  if (forca) { c.save(); c.beginPath(); for (let i = 0; i < 5; i++) { const g = alvo.r * (1 - i * .13), y = AGUA + 6 + i * 16; c.rect(alvo.x - g + Math.sin(tempo * 1.6 + i * 1.3) * 12, y, g * 2, 9); } c.clip(); c.globalAlpha = .6 * forca; c.fillStyle = '#4f6786'; c.fillRect(0, AGUA, L, 170); c.translate(0, AGUA); c.scale(1, -.42); for (const [p, x] of visiveis()) poe(casa(p, true), x, 0, tam(p)); c.restore(); }
  c.fillStyle = mistura('#1a222d', '#3d5a7a', dia); for (const [x, y, g] of vagas) { const Y = AGUA + 14 + y * (ALT - AGUA - 20), k = .8 + y; c.fillRect((((x * (L + 200) - cam * k + Math.sin(tempo + x * 9) * 9) % (L + 200)) + L + 200) % (L + 200) - 100, Y, g * k, 2.5); }

  const b = peca('barco', barco, 380, 130, 40, true), bn = peca('barco', barco, 380, 130, 40, false), y = by + balanco(); c.save(); c.translate(bx, y); c.rotate(lim(vel * -.0022, -.05, .05) + (calmo ? 0 : Math.sin(tempo * .9) * .008));
  // esteira: a água que o barco abre
  c.fillStyle = mistura('#4f6786', '#d4eff4', dia); const m = lim(Math.abs(vel) / 10); if (m > .05) for (let i = 0; i < 5; i++) c.fillRect((-190 - i * 34 * m) * be, (18 + i * 5) * be, 60 * m * be, 4 * be);
  poe(bn, 0, 0, be); c.globalAlpha = Math.max(.55, dia); poe(b, 0, 0, be); c.globalAlpha = 1; c.restore();
  if (forca) { const l = lampada(); c.fillStyle = '#f2fbfd'; c.beginPath(); c.arc(l.x, l.y, 11 * be, 0, TAU); c.fill(); }
}

/* --------------------------------------------------------- o que se lê */
function mostrar(p) {
  if (p === atual) return; const trecho = atual?.trecho; atual = p; $('nome').textContent = p.nome; $('texto').textContent = p.texto; $('links').replaceChildren(...(p.links ?? []).map(elo)); $('bancada').hidden = p.casa !== 'laboratorio';
  $('antes').disabled = !p.n; $('depois').disabled = p.n === paradas.length - 1;
  if (trecho !== p.trecho) { $('trecho').textContent = TRECHOS[p.trecho].nome; [...$('trechos').querySelectorAll('button')].forEach((b, i) => i === p.trecho ? b.setAttribute('aria-current', 'true') : b.removeAttribute('aria-current')); }
}
const elo = ([t, u]) => Object.assign(document.createElement('a'), { textContent: t, href: u });

let anterior = 0, lento = 0, abertura = calmo ? 1 : 0, leve = 1, andava = false, mexendo = true;
function passo(agora) {
  requestAnimationFrame(passo); if (document.hidden || $('tudo').open) return;
  const vao = agora - anterior, dt = Math.min(.05, vao / 1000 || .016); const quer = camera(), parado = Math.abs(quer - cam) < .3 && !mexendo && abertura >= 1;
  if (parado && leve < 1) { andava = false; vel = 0; if (qual < 1 || sujo) { resolucao(1); sujo = false; pintar(); } anterior = agora; return; }
  // parado, a água e os vaga-lumes não precisam de 60 quadros por segundo
  if (parado && (calmo ? tempo > 0 && !sujo : agora - anterior < 48)) return; anterior = agora; tempo += dt; sujo = false;
  const antes = cam; cam = calmo ? quer : cam + (quer - cam) * (1 - Math.exp(-dt * 5.5)); if (Math.abs(quer - cam) < .2) cam = quer; vel += ((cam - antes) / (dt * 60) - vel) * .2;
  const inicioDia = manha - 500; dia = document.documentElement.dataset.theme === 'light' ? 1 : lim((cam - inicioDia) / (paradas.at(-1).x - inicioDia)); document.body.classList.toggle('amanheceu', dia > .62);
  const centro = perto(paradas, cam); let q;
  if (mao && mao.y < AGUA + 40) { q = { x: mao.x, y: mao.y, r: estreito ? 150 : 205 }; const mundo = mao.x + cam - FOCO, p = perto(paradas, mundo); if (Math.abs(p.x - mundo) < p.largura / 2) mostrar(p); }
  else { q = { x: centro.x - cam + FOCO, y: AGUA - (centro.largura > 700 ? 175 : 165), r: centro.casa.startsWith('regua') ? 170 : estreito ? Math.min(215, centro.largura * .4) : centro.casa === 'letreiro' ? 440 : Math.min(330, centro.largura * .42) }; mostrar(centro); }
  if (abertura < 1) { abertura = Math.min(1, abertura + dt / 2.4); const e = 1 - (1 - abertura) ** 3; q = { x: -160 + (q.x + 160) * e, y: q.y - 190 * (1 - e), r: 70 + (q.r - 70) * e }; alvo = q; }
  else { const k = calmo ? 1 : 1 - Math.exp(-dt * (mao ? 14 : 5)); for (const i of ['x', 'y', 'r']) alvo[i] += (q[i] - alvo[i]) * k; }
  mexendo = Math.abs(q.x - alvo.x) + Math.abs(q.y - alvo.y) + Math.abs(q.r - alvo.r) > .8;
  if (!parado && andava && vao < 400) lento = lento * .9 + vao * .1; andava = !parado; if (lento > 34 && leve > .6) { leve -= .15; lento = 0; }
  resolucao(leve);
  pintar();
  som?.mover(Math.abs(vel), dia); if (dia > .7 && som && !cantou) { cantou = true; som.passaro(); } if (dia < .4) cantou = false;
}
let sujo = true;
// no tema claro, a viagem inteira é de dia
new MutationObserver(() => { sujo = mexendo = true; }).observe(document.documentElement, { attributeFilter: ['data-theme'] });

const naCena = e => { const r = tela.getBoundingClientRect(); return { x: (e.clientX - r.left) / esc, y: (e.clientY - r.top) / esc }; };
tela.addEventListener('pointermove', e => { mao = naCena(e); sujo = mexendo = true; }); tela.addEventListener('pointerleave', () => { mao = null; sujo = mexendo = true; });
tela.addEventListener('pointerdown', e => { mao = naCena(e); sujo = mexendo = true; });
// clicar numa casa leva o barco até ela
tela.addEventListener('click', e => { const m = naCena(e), mundo = m.x + cam - FOCO, p = perto(paradas, mundo); if (m.y < AGUA + 20 && Math.abs(p.x - mundo) < p.largura / 2) { mao = null; irPara(p); } });
addEventListener('scroll', () => { mao = null; sujo = mexendo = true; }, { passive: true });
const rema = d => { mao = null; const p = paradas[lim(perto(paradas, camera()).n + d, 0, paradas.length - 1)]; irPara(p); };
$('antes').onclick = () => rema(-1); $('depois').onclick = () => rema(1);
addEventListener('keydown', e => { if ($('tudo').open || e.altKey || e.ctrlKey || e.metaKey) return; const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) { e.preventDefault(); rema(d); } });

/* o laboratório: 60 minutos de verdade passam em um segundo */
let bancada = 0; const marcas = {};
function preparar(nome, minutos) {
  cancelAnimationFrame(bancada); const t0 = performance.now(); sujo = true;
  (function anda(t) { const m = Math.min(minutos, Math.max(0, t - t0) / 1000 * 60), n = Math.floor(m / minutos * 10 + 1e-6); if (n !== ligadas) { ligadas = n; sujo = true; } marcas[nome] = Math.round(m); $('relogio').textContent = Object.entries(marcas).map(([k, v]) => `${k}: ${v} min`).join(', '); if (m < minutos) bancada = requestAnimationFrame(anda); })(t0);
}
$('mao').onclick = () => preparar('À mão', 840); $('nix').onclick = () => preparar('NixOS', 120);

$('som').onclick = () => { const ligar = $('som').getAttribute('aria-pressed') !== 'true'; if (som) som.calar(!ligar); else som = ligarSom(); $('som').setAttribute('aria-pressed', ligar); $('som').textContent = ligar ? 'Desligar o som' : 'Ligar o som'; };
$('trechos').replaceChildren(...TRECHOS.map((t, i) => { const li = document.createElement('li'), b = Object.assign(document.createElement('button'), { type: 'button', textContent: t.nome }); b.onclick = () => { mao = null; irPara(paradas.find(p => p.trecho === i)); }; li.append(b); return li; }));
$('itens').replaceChildren(...TRECHOS.flatMap(t => { const ul = document.createElement('ul'); ul.append(...t.paradas.map(p => { const li = document.createElement('li'); li.append(Object.assign(document.createElement('strong'), { textContent: p.nome }), Object.assign(document.createElement('p'), { textContent: p.casa === 'letreiro' ? p.texto.split(' Cada casa')[0] : p.casa === 'laboratorio' ? p.texto.split(' Compare')[0] : p.texto }), ...(p.links ?? []).map(elo)); return li; })); return [Object.assign(document.createElement('h3'), { textContent: t.nome }), ul]; }));
$('lista').onclick = () => $('tudo').showModal(); $('fechar').onclick = () => $('tudo').close(); $('tudo').addEventListener('close', () => { sujo = true; });

await Promise.all([document.fonts.load('700 40px "Space Grotesk"')]);
medirTela(); cam = camera(); if (cam > paradas[0].x + 50) abertura = 1; mostrar(perto(paradas, cam)); requestAnimationFrame(passo);
let largura = innerWidth; addEventListener('resize', () => { // no celular a barra do navegador muda a altura o tempo todo
  if (innerWidth === largura && Math.abs(tela.clientHeight - H) < 4) return; largura = innerWidth; const p = perto(paradas, cam); medirTela(); irPara(p, false); cam = camera(); sujo = true; });
