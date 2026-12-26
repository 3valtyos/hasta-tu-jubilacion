// Generado por idiomas/construir.mjs a partir de ../ui.js. No editar.
// Interfaz (ordenador y móvil) de « Hasta tu jubilación ». Lee el estado del motor; nunca calcula economía por su cuenta.
(function () {
'use strict';
const D = DATA, E = Engine, Y0 = E.Y0;
const LANG = window.HTJ_LANG || 'es', LOC = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[LANG];
const LANGS = [['es', 'Español'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch']];
const TX = s => (window.LBL && window.LBL[s]) || s; // etiquetas que el motor usa como clave: se traducen al pintarlas
const lo = s => LANG === 'de' ? s : s.toLowerCase(), lo1 = s => LANG === 'de' ? s : s.charAt(0).toLowerCase() + s.slice(1), SAME = 'égal'; // en alemán los nombres van en mayúscula
const CN = () => WORLD.C[WORLD.me][0];
const $ = s => document.querySelector(s);
const nf = (x, d = 0) => new Intl.NumberFormat(LOC, { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' }).format(x);
const sg = (x, d = 1) => (x > 0 ? '+' : x < 0 ? '−' : '') + nf(Math.abs(x), d);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const ic = FX.ic, em = FX.em;
const eur = x => Math.abs(x) >= 1e9 ? nf(Math.round(x / 1e8) * 100) + ' M€' : nf(Math.round(x / 1000) * 1000) + ' €';
const ppl = x => nf(Math.round(x / 100) * 100);
const Meur = x => nf(Math.round(x / 100) * 100) + ' M€';
const sgM = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Meur(Math.abs(x));
const sgP = x => (x > 0 ? '+' : x < 0 ? '−' : '') + ppl(Math.abs(x));
const tip = (t, d = '', v = '') => `data-tip="${esc(t + '|' + d + '|' + v)}"`;
const arrow = (d, goodUp = true) => Math.abs(d) < 1e-9 ? '<span class="arr muted">=</span>' : `<span class="arr ${(d > 0) === goodUp ? 'up' : 'dn'}">${d > 0 ? '▲' : '▼'}</span>`;
const SAVE = 'htj-partida-v2', BEST = 'htj-records-v5';
const RANGE = { n: [0.85, 1.05], g: [0.5, 1.0], i: [0.4, 0.95], a: [0.45, 1.0] };
const TABS = [['pais', '🏠', 'Pays'], ['decidir', '🗳️', 'Décider'], ['vida', '👛', 'Ma vie'], ['presu', '💰', 'Budget'], ['graficos', '📈', 'Graphiques'], ['mundo', '🌍', 'Monde'], ['ranking', '🏆', 'Classement'], ['familia', '💬', 'Famille']];
const AVS = ['👩', '🧑', '👨', '👩🏽', '🧑🏾', '👨🏻', '👧', '🧒'];
const CEM = { C: '👵', J: '👨‍🔧', E: '👩‍⚕️', A: '👩🏽‍⚕️' };
// Los tres grupos con ánimo propio. A cero se plantan: no se puede votar nada que les perjudique.
const GRP = [
  { k: 'P', m: 'moodP', i: 0, e: '👴', n: 'Retraités', los: 'les retraités' },
  { k: 'W', m: 'moodW', i: 1, e: '💼', n: 'Travailleurs', los: 'les travailleurs' },
  { k: 'Y', m: 'moodY', i: 2, e: '🎒', n: 'Jeunes', los: 'les jeunes' },
];
// Textos en masculino si el personaje elegido no es femenino
const gen = s => ['👩', '👩🏽', '👧'].includes(G.av) ? s : s.replace(/jubilada/g, 'retraité').replace(/Jubilada/g, 'Retraité').replace(/Querida/g, 'Cher').replace(/tranquila/g, 'tranquilo').replace(/solita/g, 'solito').replace(/\bhija\b/g, 'hijo').replace(/\bHija\b/g, 'Fils');
const ZERO = 0.5, FREE = 10; // se plantan al llegar a 0 y se calman al volver a 10

const scr = () => $(FX.mob ? '#app' : '#main'); // lo que se desplaza con el dedo o la rueda
let G = null, W = null, C = {}, tab = 'pais';
const ui = { sel: null, pyrYear: null, chart: 'pensiones', timer: null, pop: null, step: 0, name: 'Lucía', av: '👩', birth: 2010, queue: [], seen: {} };
const fresh = k => { if (ui.seen[k]) return ''; ui.seen[k] = 1; return ' fresh'; };

// ---------- País ----------
const ISO = { ES: 'ESP', DE: 'DEU', FR: 'FRA', IT: 'ITA', PT: 'PRT', GR: 'GRC', GB: 'GBR', SE: 'SWE', DK: 'DNK', NL: 'NLD', PL: 'POL', FI: 'FIN', NO: 'NOR', CH: 'CHE', US: 'USA', CA: 'CAN', MX: 'MEX', CL: 'CHL', BR: 'BRA', MA: 'MAR', CN: 'CHN', IN: 'IND', JP: 'JPN', KR: 'KOR', AU: 'AUS', TR: 'TUR' };
function useCountry(id) { if (!WORLD.C[id]) id = 'ESP'; WORLD.me = id; E.setCountry(id, WORLD.C[id], window.INICIO[id]); C = {}; const def = D.local(E.cty(), x => nf(x, x % 1 ? 1 : 0)); if (!ui.named) ui.name = def; ui.cty = id; }
function setLang(l) { if (l === LANG) return; try { localStorage.setItem('htj-idioma', l); } catch (e) {} try { sessionStorage.setItem('htj-pais', ui.cty); } catch (e) {} location.hash = 'lang=' + l; location.reload(); }

// ---------- Guardado ----------
function save() { try { localStorage.setItem(SAVE, JSON.stringify(G)); } catch (e) {} }
function load() { try { const s = JSON.parse(localStorage.getItem(SAVE)); if (s && s.v === 2) { if (s.gf == null) s.gf = s.year; if (!s.retired && (s.phase === 'end' || s.phase === 'over')) { s.phase = 'retire'; s.recorded = 0; s.confetti = 0; } return s; } } catch (e) {} return null; }
function bestGet() { try { return JSON.parse(localStorage.getItem(BEST)) || {}; } catch (e) { return {}; } }
function bestSet(b) { try { localStorage.setItem(BEST, JSON.stringify(b)); } catch (e) {} }

// ---------- Simulación (con caché por estado) ----------
function key() { return (G.cty || 'ESP') + G.seed + '|' + G.year + '|' + G.decisions.length + '|' + (G.dead ? 1 : 0) + '|' + (G.me ? JSON.stringify(G.me) : '') + '|' + (G.budget || []).map(b => b.year + JSON.stringify(b.b)).join(); }
const luck = () => 0.14 + 0.7 * E.hash(G.seed, 'vida'); // suerte vital: la misma en tu partida y en la de referencia
const mkDec = (id, x) => Object.assign({ id, year: G.year }, G.retired ? { post: 1 } : null, x);
const nextYear = () => { const r = jubNow().Y; return G.retired ? G.year + 4 : Math.min(G.year + 4, Math.max(r, G.year + 1)); };
function cache(n, fn) { const k = key(); if (C.k !== k) C = { k }; if (!(n in C)) C[n] = fn(); return C[n]; }
const base = extra => Object.assign({ seed: G.seed, D, budget: G.budget || [], known: G.year, world: W, birth: G.birth, luck: luck(), now: G.year, dead: !!G.dead, me: G.me, gf: G.gf }, extra);
const runNow = () => cache('now', () => E.run(base({ decisions: G.decisions, until: G.year })));
const hNow = () => runNow().H[G.year - Y0];
const hAt = y => runNow().H[Math.max(Y0, Math.min(G.year, y)) - Y0];
const jubNow = () => cache('jub', () => E.retirement(base({ decisions: G.decisions })));
const jubRef = () => cache('jubref', () => E.retirement(base({ decisions: [], budget: [] })));
const scoreOf = (j, y) => { const s = E.score(j, jubRef(), y); return s; };
const scoreNow = () => cache('score', () => scoreOf(jubNow(), G.year));
const simEnd = () => Y0 + jubNow().H.length - 1; // último año simulado (110 años de edad): nunca pedir datos más allá
const refH = y => jubRef().H[y - Y0];

// ---------- Indicadores ----------
const MET = {
  penGap: { n: 'Déficit des retraites', ic: 'scales', a: 'Ce que les cotisations ne couvrent pas', u: ' pts de PIB', d: 2, sc: 0.05, g: -1, abs: (d, h) => sgM(d * h.gdp / 100 / 1e6) + '/an' },
  deficit: { n: 'Déficit public', ic: 'bank', a: 'Ce que l’État dépense en trop chaque année', u: ' pts de PIB', d: 2, sc: 0.08, g: -1, abs: (d, h) => sgM(d * h.gdp / 100 / 1e6) + '/an' },
  debt: { n: 'Dette publique', ic: 'bank', a: 'Tout ce que doit l’État, en % du PIB', u: ' pts de PIB', d: 1, sc: 0.8, g: -1, abs: (d, h) => sgM(d * h.gdp / 100 / 1e6) },
  u: { n: 'Chômage', ic: 'hard-hat', a: 'Personnes qui cherchent un emploi sans trouver', u: ' pts', d: 2, sc: 0.06, g: -1, abs: (d, h) => sgP(d / 100 * h.L) + ' chômeurs' },
  births: { n: 'Naissances', ic: 'baby', a: 'Bébés nés chaque année', u: ' par an', d: 0, sc: 1500, g: 1, pp: 1 },
  clima: { n: 'Climat social', ic: 'smiley', a: 'Moral moyen du pays. Sous 45, manifestations ; sous 40, grèves ; sous 30, explosion', u: '', d: 1, sc: 0.6, g: 1 },
  moodP: { n: 'Moral des retraités', ic: 'person-simple-cane', a: 'Ce que ressentent les plus de 66 ans', u: '', d: 1, sc: 0.8, g: 1 },
  moodW: { n: 'Moral des travailleurs', ic: 'briefcase', a: 'Ce que ressentent les 30-66 ans', u: '', d: 1, sc: 0.8, g: 1 },
  moodY: { n: 'Moral des jeunes', ic: 'backpack', a: 'Ce que ressentent les 16-29 ans', u: '', d: 1, sc: 0.8, g: 1 },
  hucha: { n: 'Réserve des retraites', ic: 'piggy-bank', a: 'Épargne pour payer les retraites les mauvaises années (en milliards)', u: ' Md€', d: 1, sc: 1.5, g: 1, abs: d => sgM(d * 1000) },
  waitlist: { n: 'Liste d’attente dépendance', ic: 'hand-heart', a: 'Aînés qui attendent une aide ou une place en maison de retraite', u: ' personnes', d: 0, sc: 4000, g: -1, pp: 1 },
  falta: { n: 'Logements manquants', ic: 'house', a: 'Foyers qui cherchent un logement moins logements habitables. Plus il en manque, plus les jeunes peinent à partir, et moins d’enfants naissent', u: ' logements', d: 0, sc: 100000, g: -1, pp: 1 },
  infl: { n: 'Inflation', ic: 'shopping-cart', a: 'De combien les prix montent en un an', u: ' pts', d: 2, sc: 0.08, g: -1 },
  E: { n: 'Personnes au travail', ic: 'briefcase', a: 'Actifs qui cotisent', u: ' personnes', d: 0, sc: 25000, g: 1, pp: 1 },
  gini: { n: 'Inégalités (Gini)', ic: 'scales', a: 'De 0 (tous égaux) à 1 (un seul a tout)', u: '', d: 3, sc: 0.002, g: -1 },
  shadow: { n: 'Économie souterraine', ic: 'mask', a: 'Travail et ventes non déclarés', u: ' pts de PIB', d: 2, sc: 0.15, g: -1 },
  poverty: { n: 'Pauvreté des aînés', ic: 'person-simple-cane', a: 'Aînés sous le seuil de pauvreté', u: ' pts', d: 2, sc: 0.2, g: -1 },
  afil: { n: 'Cotisants par retraité', ic: 'users-three', a: 'Combien de personnes cotisent pour chaque retraite. Sous 2, le système souffre', u: '', d: 2, sc: 0.02, g: 1 },
  tot: { n: 'Population', ic: 'users-three', a: 'Personnes vivant dans le pays', u: ' personnes', d: 0, sc: 60000, g: 0, pp: 1 },
};
function fmtDelta(k, d) { const m = MET[k]; return m.pp ? sgP(d) + m.u : sg(d, m.d) + m.u; }
const metTip = (k, val) => `${tip(MET[k].n, MET[k].a, val)} data-k="${k}" data-e="${FX.EMO[MET[k].ic] || ''}"`;

// ---------- Inicio de partida ----------
function newGame() {
  const seed = Math.floor(Math.random() * 1e9); useCountry(ui.cty);
  G = { v: 2, gf: 0, cty: ui.cty, seed, name: ui.name || 'Lucía', av: ui.av, birth: ui.birth, quick: ui.quick ? 1 : 0, year: Y0, round: 1, decisions: [], budget: [], votes: [], rt: [], ti: 0, dil: null, phase: 'dilemma',
    chat: [], chatSeen: 0, done: {}, choice: {}, dyear: {}, used: {}, balances: [], disc: {}, ach: {}, timerOff: false, news: null, seenTips: {}, lock: {}, retired: 0, dead: 0, me: [] };
  W = E.buildWorld(seed, D); C = {}; FX.last = {};
  G.chat.push({ y: Y0, c: 'C', t: 'Les courses montent plus que ma retraite, ma chérie.' }, { y: Y0, c: 'L', t: 'Mamie, cette année les partis nous demandent notre avis.' });
  FX.sfx('fanfare');
  startRound();
}
function startRound() {
  G.rt = pickTopics(); G.ti = 0; G.dil = pickDilemma(); G.phase = lifeNeed() ? 'life' : 'dilemma'; ui.sel = null; tab = 'decidir'; save(); render();
}
function pickTopics() {
  const h = hNow();
  const elig = D.TOPICS.filter(t => (!t.cond || t.cond(h)) && !(G.used[t.id] && G.round - G.used[t.id] <= 2));
  const arr = elig.map(t => [E.hash(G.seed, 'tp', G.round, t.id) + (G.used[t.id] ? 0.6 : 0) - (G.round === 1 && t.id === 'como_pagar' ? 1 : 0), t]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  const out = [], cats = {}, N = G.quick ? 1 : 3;
  for (const t of arr) { if (out.length >= N) break; if (cats[t.cat]) continue; out.push(t.id); cats[t.cat] = 1; }
  for (const t of arr) { if (out.length >= N) break; if (!out.includes(t.id)) out.push(t.id); }
  out.forEach(id => G.used[id] = G.round);
  return out;
}
function roundWorld(y0, y1) { const s = [], e = []; for (let y = y0; y <= y1; y++) { if (W[y]) { s.push(...W[y].shocks); e.push(...W[y].events); } } return { s, e }; }
function pickDilemma() {
  const h = hNow(); const rw = roundWorld(G.year - 3, G.year);
  const ctx = { done: G.done, choice: G.choice, year: G.dyear, roundShocks: rw.s, roundEvents: rw.e };
  const ok = d => { try { return d.cond(h, ctx); } catch (e) { return false; } };
  const elig = D.DILEMMAS.filter(d => !G.done[d.id] && ok(d));
  for (const p of ['estallido', 'pandemia', 'ola_migr', 'fabrica_vuelve', 'bruselas']) { const d = elig.find(x => x.id === p); if (d) return d.id; }
  let pool = elig.length ? elig : D.DILEMMAS.filter(d => ok(d) && d.id !== 'fabrica' && d.id !== 'fabrica_vuelve');
  if (!elig.length) pool = pool.sort((a, b) => (G.dyear[a.id] || 0) - (G.dyear[b.id] || 0)).slice(0, 3); // en vidas largas vuelven los más antiguos
  if (!pool.length) return D.DILEMMAS[0].id;
  return pool[Math.floor(E.hash(G.seed, 'dl', G.round) * pool.length)].id;
}

// ---------- Grupos plantados (ánimo a cero) ----------
const isLocked = g => !!(G.lock && G.lock[g.k]) || hNow()[g.m] < ZERO;
const lockedGroups = () => cache('lk', () => GRP.filter(isLocked));
function harmOf(o, g) { // cuánto perjudica una opción a un grupo (0 = nada)
  const m = (o.mo || [0, 0, 0])[g.i]; let ef = 0;
  for (const f of o.ef || []) if (f[0].replace('!', '').startsWith(g.m)) ef += f[1];
  return Math.max(0, -m) + Math.max(0, -ef);
}
const inForce = oid => !oid.startsWith('N:') && E.inForce(runNow().eff, oid, G.year, D);
const sayInForce = el => { FX.sfx('alarm'); if (el) FX.shake(el); FX.toast(em('✅') + ' Cette loi est déjà en vigueur : la répéter ne change rien'); };
const blockers = o => lockedGroups().filter(g => harmOf(o, g) > 0);
const listTxt = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' et ' + L[L.length - 1];
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
// Un dilema siempre deja una salida: si todas las opciones perjudican, queda la que menos daño hace
function dilOpen(d) {
  const w = d.o.map(o => blockers(o).reduce((s, g) => s + harmOf(o, g), 0)); const free = w.map((x, i) => i).filter(i => w[i] === 0);
  return free.length ? free : [w.indexOf(Math.min(...w))];
}
const dilDef = d => { const L = dilOpen(d); return L.includes(d.def) ? d.def : L[0]; };
function updateLocks(y0, y1) {
  const hit = []; const L = {};
  for (const g of GRP) {
    let z = false; for (let y = y0; y <= y1; y++) if (hAt(y)[g.m] < ZERO) z = true;
    const was = G.lock && G.lock[g.k];
    if (hAt(y1)[g.m] < FREE && (z || was)) { L[g.k] = 1; if (!was) hit.push(g); }
  }
  const free = GRP.filter(g => G.lock && G.lock[g.k] && !L[g.k]);
  G.lock = L; return { hit, free };
}
const COSTLY = 0.1; // puntos de PIB al año
const costOf = oid => { const m = cache('cost', () => ({})); if (!(oid in m)) m[oid] = E.costOf(base({ decisions: G.decisions }), oid, G.year, G.retired); return m[oid]; };
const inRescue = () => !!hNow().resc;
const rescued = oid => inRescue() && !oid.startsWith('N:') && costOf(oid) > COSTLY;
function denyRescue(el) { FX.sfx('alarm'); if (el) FX.shake(el); FX.toast(em('🚨') + ' Pays sous sauvetage : tu ne peux rien approuver qui coûte de l’argent tant que la dette n’est pas sous ' + nf(E.RESC_OFF) + ' %'); }
function denied(el, gs) {
  FX.sfx('alarm'); if (el) FX.shake(el);
  FX.toast(em('🔒') + ' ' + esc(cap(listTxt(gs.map(g => g.los)))) + ' n’en peuvent plus : tu ne peux pas voter ce qui leur nuit');
}

// ---------- Vista previa de una opción ----------
const lagOf = o => Math.max(0, ...(o.ef || []).map(f => (f[2] || 0) + (f[3] || 0)));
function preview(oid) {
  return cache('pv_' + oid, () => {
    const o = D.OPT[oid]; const t = (o.ex || ['n'])[0]; const [a, b] = RANGE[t];
    const hz = Math.min(2139, G.year + Math.max(4, Math.min(10, lagOf(o) + 1)));
    const y4 = Math.min(G.year + 4, hz, simEnd());
    const decs = [...G.decisions, mkDec(oid)]; const mk = oid + '@' + G.year;
    const r0 = E.run(base({ decisions: G.decisions, until: hz }));
    const rl = E.run(base({ decisions: decs, until: hz, mult: { [mk]: a }, noHid: mk, noTc: mk }));
    const rh = E.run(base({ decisions: decs, until: hz, mult: { [mk]: b }, noHid: mk, noTc: mk }));
    const jl = E.retirement(base({ decisions: decs, mult: { [mk]: a }, noHid: mk, noTc: mk }));
    const jh = E.retirement(base({ decisions: decs, mult: { [mk]: b }, noHid: mk, noTc: mk }));
    const at = (r, y) => r.H[y - Y0];
    const zero = GRP.filter(g => { if (isLocked(g)) return false; for (let y = G.year; y <= y4; y++) if (at(rl, y)[g.m] < ZERO || at(rh, y)[g.m] < ZERO) return true; return false; });
    const s0 = scoreOf(jubNow(), y4).total, s1 = [scoreOf(jl, y4).total, scoreOf(jh, y4).total].map(x => x - s0);
    return { zero, ds: [Math.min(...s1), Math.max(...s1)], hz, y4, b4: at(r0, y4), l4: at(rl, y4), h4: at(rh, y4), bz: at(r0, hz), lz: at(rl, hz), hzH: at(rh, hz), jl, jh };
  });
}
function topMetrics(b, l, h, n = 3) {
  const rows = Object.keys(MET).filter(k => k !== 'tot' && k !== 'afil').map(k => { const d1 = l[k] - b[k], d2 = h[k] - b[k]; return { k, lo: Math.min(d1, d2), hi: Math.max(d1, d2), w: Math.max(Math.abs(d1), Math.abs(d2)) / MET[k].sc }; });
  return rows.filter(r => r.w > 1).sort((x, y) => y.w - x.w).slice(0, n);
}
function rangeTxt(k, lo, hi, h) {
  const m = MET[k]; const same = Math.abs(hi - lo) < (m.sc / 4);
  const f = v => m.pp ? sgP(v) : sg(v, m.d);
  let s = same ? f((lo + hi) / 2) : f(lo) + ' à ' + f(hi);
  s += m.pp ? '' : m.u;
  if (m.abs && !m.pp) s += ' = ' + (same ? m.abs((lo + hi) / 2, h) : m.abs(lo, h) + ' à ' + m.abs(hi, h));
  return s;
}

// Color de un cambio según a quién beneficia, no según su signo: verde ayuda, rojo perjudica, sin color si es cero o puede ir en los dos sentidos
const toneOf = (lo, hi, g = 1) => { const a = Math.min(lo * g, hi * g), b = Math.max(lo * g, hi * g); return a >= 0 && b > 0 ? 'up' : b <= 0 && a < 0 ? 'dn' : ''; };
const toned = (t, lo, hi, g) => `<span class="${toneOf(lo, hi, g)}">${t}</span>`;
const thumb = (v, g) => { const t = toneOf(v, v, g); return t ? ' <span role="img" aria-label="' + (t === 'up' ? 'bon' : 'mauvais') + '">' + em(t === 'up' ? '👍' : '👎') + '</span>' : ''; };
const rangeCol = (k, lo, hi, h) => toned(rangeTxt(k, lo, hi, h), lo, hi, MET[k].g);

// ---------- Votar ----------
function chatPush(c, t, y) { G.chat.push({ y: y || G.year, c, t: D.names(t, E.cty()) }); }
// Frases disponibles según quién vive y en qué etapa de la vida estás
function chatPool(k, L, y) {
  const a = y - G.birth, st = a >= (G.retired ? 0 : 200) ? 'L67' : a >= 30 ? 'L30' : 'L';
  const out = (L || []).filter(m => (m[0] === 'L' ? st === 'L' : speaks(m[0], y)) && !(/abuela/i.test(m[1]) && !isAlive('C', y)) && !(/mamá/.test(m[1]) && !isAlive(m[0] === 'E' ? 'C' : 'E', y)));
  for (const m of D.CHAT_MAS[k] || []) if (m[0] === st) out.push(['L', m[1]]); else if (m[0] === 'N' && speaks('N', y) && y - G.nora < 31) out.push(m);
  return out;
}
function pickNew(L, r) { const said = new Set(G.chat.slice(-16).map(m => m.t)); const N = L.filter(m => !said.has(m[1])); return N[Math.floor(r * N.length)]; }
function react(o) {
  for (const tg of o.tags || []) { const L = chatPool(tg, D.CHAT_TAGS[tg], G.year); if (!L.length) continue; const m = pickNew(L, E.hash(G.seed, 'ct', o.id, G.year)); if (!m) continue; chatPush(m[0], m[1]); return; }
}
function select(oid) {
  if (ui.sel === oid) return;
  if (inForce(oid)) { sayInForce(document.querySelector(`.opt[data-sel="${CSS.escape(oid)}"]`)); return; }
  const bk = oid.startsWith('N:') ? [] : blockers(D.OPT[oid]);
  if (bk.length) { denied(document.querySelector(`.opt[data-sel="${CSS.escape(oid)}"]`), bk); return; }
  if (rescued(oid)) { denyRescue(document.querySelector(`.opt[data-sel="${CSS.escape(oid)}"]`)); return; }
  ui.sel = oid; closePop(); FX.sfx('select');
  document.querySelectorAll('.opt').forEach(el => el.setAttribute('aria-checked', el.dataset.sel === oid));
  const v = $('[data-act=vote]'); if (v) v.disabled = false; const vp = $('.vprev'); if (vp) { vp.disabled = false; vp.innerHTML = prevBtn(); }
  renderAside();
  { const T = x => x.textContent.replace(/\s+/g, ' ').trim(), c = $('#aside .prev'); if (c) FX.say([T(c.querySelector('h2')).replace(/^[^\p{L}]+/u, ''), ...[...c.querySelectorAll('.prow')].map(r => { const s = [...r.children].filter(e => e.getAttribute('aria-hidden') !== 'true').map(T).filter(Boolean); return s[0] + ': ' + (s[1] === s[2] || s[2] === SAME ? 'reste à ' + s[1] : s[1] + ' → ' + s[2]); })].join('. ')); }
}
function voteClick() {
  if (!ui.sel || ui.voting) return;
  const oid = ui.sel; ui.voting = true; FX.sfx('vote');
  FX.fly(document.querySelector(`.opt[data-sel="${CSS.escape(ui.sel)}"]`), $('.vote .em') || $('.vote'), () => { ui.voting = false; ui.sel = oid; voteTopic(); });
}
function voteTopic() {
  const tid = G.rt[G.ti], oid = ui.sel; if (!oid) return;
  if (inForce(oid)) { ui.sel = null; sayInForce(); render(); return; }
  if (!oid.startsWith('N:') && blockers(D.OPT[oid]).length) { ui.sel = null; denied(null, blockers(D.OPT[oid])); render(); return; }
  if (rescued(oid)) { ui.sel = null; denyRescue(); render(); return; }
  if (!oid.startsWith('N:')) {
    const o = D.OPT[oid]; const p = preview(oid);
    const due = G.year + Math.max(4, Math.min(12, lagOf(o) + 1));
    const fc = topMetrics(p.bz, p.lz, p.hzH, 4).map(r => ({ k: r.k, lo: r.lo, hi: r.hi }));
    const j0 = jubNow().total;
    G.balances.push({ id: oid, year: G.year, due, fc, fy: p.hz, jlo: Math.min(p.jl.total, p.jh.total) - j0, jhi: Math.max(p.jl.total, p.jh.total) - j0, shown: false });
    G.decisions.push(mkDec(oid, { topic: tid }));
    react(o);
  }
  G.votes.push({ topic: tid, opt: oid, year: G.year });
  G.ti++; ui.sel = null; closePop();
  FX.toast(em('🗳️') + ' Vote enregistré · ton vote compte 100 %');
  if (G.ti >= G.rt.length) advanceRound(); else { save(); render(); }
}
function chooseDilemma(k) {
  const d = D.DILEMMAS.find(x => x.id === G.dil); const o = d.o[k];
  if (!dilOpen(d).includes(k)) { denied(document.querySelector(`[data-dil="${k}"]`), blockers(o)); return; }
  clearInterval(ui.timer); ui.timer = null;
  G.done[d.id] = 1; G.choice[d.id] = k; G.dyear[d.id] = G.year;
  G.decisions.push(mkDec(o.id, { dil: d.id }));
  if (o.chat && speaks(o.chat[0], G.year) && !(o.chat[0] === 'L' && G.year - G.birth >= 35) && !(/abuela/i.test(o.chat[1]) && !isAlive('C', G.year))) chatPush(o.chat[0], o.chat[1]);
  FX.sfx('stamp');
  G.phase = 'topics'; tab = 'decidir'; save(); render();
}

// ---------- Avanzar la ronda: viaje en el tiempo, periódico, balances y fin ----------
function advanceRound() {
  const y0 = G.year;
  G.year = nextYear(); G.round++;
  C = {};
  if (G.retired) { const dy = jubNow().deathY; if (dy <= G.year) { G.year = Math.max(y0 + 1, dy); G.dead = 1; C = {}; } }
  const lk = updateLocks(y0, G.year);
  G.news = buildNews(y0, G.year);
  for (const g of lk.free) G.news.sec.unshift({ ic: 'smiley', t: cap(g.los) + ' écoutent de nouveau', s: 'Leur moral remonte : tu peux voter toutes les propositions', good: 1 });
  for (const g of lk.hit) G.news.sec.unshift({ ic: 'warning', t: cap(g.los) + ' n’en peuvent plus : moral à zéro', s: 'Tu ne pourras rien voter qui leur nuise tant que leur moral n’est pas revenu à ' + FREE, bad: 1 });
  if (lk.hit.length) G.news.crisis = true;
  { const s = lifeNews(y0, G.year); if (s) G.news.sec.unshift(s); }
  buildChat(y0, G.year);
  G.phase = 'travel'; G.travelFrom = y0; save(); render();
}
function travel() {
  if (ui.traveling) return; ui.traveling = true;
  const y0 = G.travelFrom, y1 = G.year; const a = hAt(y0), b = hAt(y1);
  FX.sfx('whoosh');
  const steps = 26; let i = 0;
  const t = setInterval(() => {
    i++; const p = i / steps; const yy = Math.round(y0 + (y1 - y0) * p);
    const ty = $('#tvY'); if (ty) ty.textContent = yy;
    const tp = $('#tvP'); if (tp) tp.textContent = nf((a.tot + (b.tot - a.tot) * p) / 1e6, 2) + ' M';
    const tb = $('#tvB'); if (tb) tb.textContent = nf(Math.round((a.births + (b.births - a.births) * p) / 1000)) + ' k';
    const td = $('#tvD'); if (td) td.textContent = nf(a.debt + (b.debt - a.debt) * p) + '%';
    if (i % 6 === 0) FX.sfx('year');
    if (i >= steps) { clearInterval(t); setTimeout(() => { ui.traveling = false; G.phase = 'news'; save(); render(); FX.sfx('page'); }, 350); }
  }, 62);
}
function afterNews() {
  achCheck(false);
  ui.queue = G.balances.filter(b => !b.shown && b.due <= G.year);
  nextBalance();
}
function nextBalance() {
  const b = (ui.queue || []).shift();
  if (b) { b.data = balanceOf(b); b.shown = true; G.phase = 'balance'; G.cur = G.balances.indexOf(b); save(); render(); return; }
  if (G.dead) { G.phase = 'death'; save(); render(); FX.sfx('page'); return; }
  const cr = crisisKind(); if (cr) { G.crisis = [...(G.crisis || []), { y: G.year, k: cr }]; G.phase = 'crisis'; ui.modal = null; save(); render(); FX.sfx('alarm'); setTimeout(() => FX.shake($('.modal')), 300); return; }
  if (!G.retired && G.year >= jubNow().Y) { G.phase = 'retire'; save(); render(); FX.sfx('fanfare'); FX.rain(['🎉', '🏖️', '🎊', '☀️'], 50); return; }
  startRound();
}

// ---------- Las pensiones no cuadran: aviso, impago y mesa de crisis ----------
const GAP_WARN = 4.5, GAP_CRI = 6; // puntos de PIB que faltan cada año para pagar las pensiones
const gapWarned = () => cache('gw', () => runNow().H.some(h => h.y <= G.year && h.penGap > GAP_WARN));
function crisisKind() {
  const L = G.crisis || [], last = L.at(-1); if (last && last.y === G.year) return null;
  const y0 = G.travelFrom || Y0, a = hAt(y0), b = hAt(G.year); let res = 0; for (let y = y0 + 1; y <= G.year; y++) if (hAt(y).resc) res = 1;
  if (b.defN > a.defN) return 'impago';
  if (res && !a.resc && !(last && G.year - last.y < 12)) return 'rescate';
  if (b.penGap > GAP_CRI && b.debt > E.CUTS_ON + 5 && !L.length) return 'agujero';
  return null;
}
function criHelp(id) { // cuánto mejora (+) las cuentas al año, en puntos de PIB: a los 4 y a los 30 años, sin mezclar recortes forzosos
  const m = cache('crh', () => ({})); if (m[id]) return m[id];
  const f = ds => { const H = E.run(base({ decisions: ds, until: G.year + 30, noCrisis: true })).H; return [4, 30].map(t => H[G.year + t - Y0].prim); };
  const z = m.z || (m.z = f(G.decisions)), w = f([...G.decisions, mkDec(id, { cri: 1 })]); return m[id] = [z[0] - w[0], z[1] - w[1]];
}
const forced = () => G.phase === 'crisis' && G.crisis.at(-1).k !== 'agujero'; // con rescate o quiebra se decide a la fuerza: no hay veto de grupos
function criWhy(o) {
  if (o.mod) return modWhy(o); if (forced()) return ''; const bk = blockers(o); return bk.length ? 'Nuit à ceux-ci : ' + listTxt(bk.map(g => g.los)) + ', au moral à zéro' : '';
}
function crisisHTML(h) {
  const k = G.crisis.at(-1).k, falta = M_(h.penGap, h);
  const T = { impago: ['💥', 'Il n’y a plus d’argent pour les retraites', `Le pays a fait faillite. Pendant cinq ans, on ne paie qu’une partie de chaque retraite : 75 % la première année. Ceux qui prêtent exigent des changements, que ça plaise ou non.${G.retired ? ' La tienne aussi.' : ''}`],
    rescate: ['🚨', 'Le pays, sous sauvetage', `Plus personne ne prête sans conditions. Les retraites coûtent par an ${falta} de plus que les cotisations. Si rien ne change, l’étape suivante est de ne plus les payer en entier.`],
    agujero: ['⚠️', 'Les retraites ne sont pas à l’équilibre', `Chaque année, il manque ${falta} pour les payer et la dette atteint déjà ${nf(h.debt)} % du PIB. On peut encore choisir sans se presser.`] }[k];
  const opt = o => { const r = criHelp(o.id), why = criWhy(o), tag = r[0] > 0.3 ? ['g', '⚡ Aide tout de suite'] : r[0] < -0.3 ? ['r', '⏳ Empire d’abord les comptes'] : ['a', '⏳ Met des décennies à aider'];
    const v = x => `<b class="${Math.abs(x) < 0.05 ? '' : x > 0 ? 'up' : 'dn'}">${sg(x, 1)}</b>`;
    return `<button class="dopt cri${why ? ' locked' : ''}" ${why ? 'aria-disabled="true"' : ''} data-cri="${o.id}"><span class="crt"><span>${em(o.em)} ${o.mod ? 'Passer à ' + lo(o.ti) + ' (' + o.pa + ')' : o.ti}</span><i class="ctag ${tag[0]}">${tag[1]}</i></span><small>${o.cri ? o.x : o.ch.slice(0, 1).map(t => t.slice(2)).join('') + '. Appuie pour voir le détail.'}</small><small class="cnum">Comptes du pays par an : ${v(r[0])} dans 4 ans · ${v(r[1])} dans 30 ans</small>${why ? `<span class="lockt">${em('🔒')} ${why}</span>` : forced() && blockers(o).length ? `<span class="lockt">${em('⚠️')} Fâche ${listTxt(blockers(o).map(g => g.los))}, qui n’en peuvent plus</span>` : ''}</button>`; };
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="ct"><div class="modal crm" style="--c:var(--mal)"><small class="b" style="color:var(--mal);font-size:15px">${em('🏛️')} TABLE DE CRISE · ${G.year}</small>
   <h1 id="ct" style="font-size:34px;margin-top:6px">${em(T[0])} ${T[1]}</h1><p style="font-size:18px;margin:8px 0 14px">${T[2]}</p>
   <div class="crg"><div><h2>Boucher le trou</h2>${D.CRISIS.map(opt).join('')}${k === 'impago' ? '<p class="b" style="margin:4px 0 0">Cette fois, impossible d’attendre : il faut choisir.</p>' : `<button class="dopt cri" data-cri="nada"><span class="crt"><span>${em('⏸️')} Tenir sans rien changer</span></span><small>Personne ne se fâche aujourd’hui. Le trou reste là.</small></button>`}</div>
   <div><h2>Changer de modèle</h2>${modNow() ? `<p>Tu as déjà changé en ${modNow().year} : ${lo(modCur().ti)}. Une seule fois est possible.</p>` : D.MODELS.filter(m => m.ef).map(opt).join('')}</div></div>
   <p class="small muted" style="margin-bottom:0">En points de PIB : + améliore les comptes et − les empire. C’est une estimation du jeu.</p></div></div>`;
}
function crisisPick(id, el) {
  if (id !== 'nada') { const o = D.OPT[id], why = criWhy(o); if (o.mod) { ui.modal = 'modelo'; ui.ms = id; render(); FX.sfx('page'); return; }
    if (why) { FX.sfx('alarm'); FX.shake(el); FX.toast(em('🔒') + ' ' + why); return; }
    G.decisions.push(mkDec(id, { cri: 1 })); C = {}; FX.sfx('stamp'); FX.toast(em(o.em) + ' Approuvé : ' + o.ti); }
  crisisEnd();
}
function crisisEnd() { ui.modal = null; ui.ms = null; save(); nextBalance(); }

// ---------- Causas (« ¿Por qué ha pasado? ») por contrafactuales ----------
const TREND = { penGap: 'Les baby-boomers partent à la retraite', deficit: 'Vieillissement et intérêts', debt: 'Intérêts et déficit de fond', u: 'Tendance de fond', births: 'Tendance : immigrés jeunes et fécondité', clima: 'Les gens s’habituent', infl: 'Objectif de la banque centrale', hucha: 'Surcotisation déjà prévue sur les salaires', waitlist: 'Plus de personnes de plus de 80 ans', falta: 'Nouveaux foyers et construction habituelle', tot: 'Solde naturel et migration', afil: 'Vieillissement' };
function decLabel(d) { if (d.id === 'presu') return 'Ton budget'; const o = D.OPT[d.id]; return o ? o.ti + ' (' + d.year + ')' : d.id; }
function decIcon(d) { if (d.id === 'presu') return 'coins'; const o = D.OPT[d.id]; if (o.mod || o.cri) return 'bank'; if (o.dil) return D.DILEMMAS.find(x => x.id === o.dil).ic; return D.CATS[D.TOPIC[o.topic].cat][1]; }
function causesAll() {
  return cache('causes', () => {
    const now = runNow(); const Y = G.year;
    const alt = G.decisions.map((d, i) => ({ d, r: E.run(base({ decisions: G.decisions.filter((_, j) => j !== i), until: Y })) }));
    const calm = E.run(base({ decisions: G.decisions, until: Y, noShocks: true }));
    const nob = (G.budget || []).length ? E.run(base({ decisions: G.decisions, budget: [], until: Y })) : null;
    return { now, alt, calm, nob };
  });
}
const partTxt = (k, p) => p.fz ? (p.v >= 0 ? '▲ l’augmente' : '▼ le baisse') : fmtDelta(k, p.v);
function explain(k, y0, y1) {
  const { now, alt, calm, nob } = causesAll();
  const v = (r, y) => r.H[y - Y0][k];
  const total = v(now, y1) - v(now, y0);
  const parts = [];
  for (const a of alt) { if (a.d.year > y1) continue; const c = (v(now, y1) - v(a.r, y1)) - (v(now, y0) - v(a.r, y0)); parts.push({ l: decLabel(a.d), ic: decIcon(a.d), v: c, d: a.d }); }
  if (nob) parts.push({ l: 'Ton budget', ic: 'coins', v: (v(now, y1) - v(nob, y1)) - (v(now, y0) - v(nob, y0)) });
  const wc = (v(now, y1) - v(calm, y1)) - (v(now, y0) - v(calm, y0));
  const rw = roundWorld(y0 + 1, y1); const sh = [...new Set(rw.s)].map(s => D.SHM[s]); const ev = [...new Set(rw.e)].map(e => D.EVM[e]);
  const wl = sh.length + ev.length === 1 ? (sh[0] || ev[0]).t : sh.length + ev.length ? 'Chocs mondiaux et imprévus' : 'Le monde et les prix';
  parts.push({ l: wl, ic: (sh[0] || ev[0] || { ic: 'globe-hemisphere-west' }).ic, v: wc, w: 1 });
  const sum = parts.reduce((s, p) => s + p.v, 0);
  parts.sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
  const big = parts.filter(p => Math.abs(p.v) > MET[k].sc * 0.3).slice(0, 5);
  const other = parts.filter(p => !big.includes(p)).reduce((s, p) => s + p.v, 0);
  if (Math.abs(other) > MET[k].sc * 0.3) big.push({ l: 'Autres', ic: 'dots-three', v: other });
  const tv = total - sum; let tl = TREND[k] || 'Tendance de fond';
  if (k === 'penGap' && tv < 0) tl = 'Tendance de fond'; if (k === 'births' && tv < 0) tl = 'Moins de femmes en âge d’avoir des enfants';
  // En las crisis las leyes se mezclan y quitar una a una no reparte bien la culpa: entonces solo se enseñan las causas claras, sin cifra
  const real = Math.max(0, ...parts.map(p => Math.abs(p.v)));
  if (Math.abs(tv) + Math.abs(other) > 3 * Math.max(Math.abs(total), real, MET[k].sc)) {
    const same = big.filter(p => p.l !== 'Otros' && p.v * total > 0).slice(0, 3).map(p => Object.assign(p, { fz: 1, v: Math.sign(total) }));
    return { total, fuzzy: 1, parts: [...same, { l: same.length ? 'Et plusieurs choses à la fois' : 'Plusieurs choses à la fois, aucune nette', ic: 'dots-three', v: Math.sign(total), fz: 1 }] };
  }
  big.push({ l: tl, ic: tv >= 0 ? 'trend-up' : 'trend-down', v: tv, t: 1 });
  return { total, parts: big.sort((a, b) => Math.abs(b.v) - Math.abs(a.v)) };
}

// ---------- Periódico ----------
// Cinco formas de contar cada cambio: [sube, baja]. {n} es la cifra
const HEADS = {
  u: [['Le chômage monte à {n} %', 'Plus de gens sans travail : chômage à {n} %', 'Les files du chômage reviennent : déjà {n} %', 'L’emploi se refroidit, chômage à {n} %', 'Trouver un emploi devient dur : chômage à {n} %'],
    ['Le chômage baisse à {n} %', 'Il y a plus de travail : chômage à {n} %', 'Moins de files à l’agence pour l’emploi : chômage à {n} %', 'L’emploi tire, le chômage reste à {n} %', 'Trouver un emploi est plus facile : chômage à {n} %']],
  infl: [['Les prix s’envolent : inflation à {n} %', 'Remplir le panier coûte plus : prix +{n} %', 'L’argent vaut moins : inflation à {n} %', 'Les courses hors de prix : +{n} %', 'Hausse des prix de {n} % : il faut se serrer la ceinture'],
    ['Les prix se calment : {n} %', 'Répit pour les courses : prix +{n} %', 'L’inflation se stabilise à {n} %', 'Faire ses courses ne fait plus peur : inflation à {n} %', 'Prix tranquilles : +{n} %']],
  baja: [['Les prix baissent de {n} %', 'Acheter coûte moins : prix {n} % plus bas'], ['Les prix baissent de {n} %', 'Acheter coûte moins : prix {n} % plus bas']],
  debt: [['La dette atteint {n} % du PIB', 'Le pays doit plus : {n} % de ce qu’il produit', 'La facture des petits-enfants grossit : dette à {n} %', 'Le pays vit à crédit : dette à {n} % du PIB', 'Plus de dette et d’intérêts : déjà {n} % du PIB'],
    ['La dette baisse à {n} % du PIB', 'Le pays doit moins : {n} % de ce qu’il produit', 'Le pays s’allège : dette à {n} %', 'Comptes plus légers : la dette tombe à {n} % du PIB', 'Moins de dette et d’intérêts : {n} % du PIB']],
  births: [['{n} mille bébés naissent : plus qu’il y a quatre ans', 'Les poussettes reviennent au parc : {n} mille bébés', 'Plus de berceaux occupés : {n} mille naissances', 'Les crèches se remplissent : {n} mille bébés', 'Les naissances montent : déjà {n} mille par an'],
    ['{n} mille bébés naissent : moins qu’il y a quatre ans', 'De moins en moins de berceaux : {n} mille naissances', 'Des pupitres vides : seulement {n} mille bébés', 'Les naissances baissent : {n} mille par an', 'Les balançoires se vident : {n} mille bébés']],
  penGap: [['Le trou des retraites monte à {n} points', 'Payer les retraites coûte plus : il manque {n} points de PIB', 'Les cotisations ne suffisent pas : il manque {n} points pour les retraites', 'La caisse des retraites se vide plus vite : il manque {n} points', 'Plus de retraités à payer : le trou est de {n} points'],
    ['Le trou des retraites baisse à {n} points', 'Les retraites respirent : il manque {n} points de PIB', 'La caisse des retraites va mieux : il manque {n} points', 'Le trou des retraites rétrécit : {n} points', 'Payer les retraites serre moins : il manque {n} points']],
  penSur: [['Les retraites se paient seules : {n} points de PIB en trop', 'La caisse des retraites dans le vert : {n} points en trop'], ['Les retraites se paient seules : {n} points de PIB en trop', 'La caisse des retraites dans le vert : {n} points en trop']],
  clima: [['Le moral du pays s’améliore : climat social {n}', 'Les gens sont plus contents : climat social {n}', 'Le calme revient dans les rues : climat social {n}', 'Le pays sourit un peu plus : climat social {n}', 'Moins de colère et plus de projets : climat social {n}'],
    ['Le moral du pays chute : climat social {n}', 'Le malaise grandit : climat social {n}', 'Les gens se lassent : climat social {n}', 'Grise mine dans le pays : climat social {n}', 'La bonne humeur s’éteint : climat social {n}']],
  protesta: [['Manifestations dans les rues : climat social à {n}', 'La rue explose : climat social à {n}', 'Banderoles et grèves : climat social à {n}', 'Le pays proteste : climat social à {n}'], ['Manifestations dans les rues : climat social à {n}', 'La rue explose : climat social à {n}', 'Banderoles et grèves : climat social à {n}', 'Le pays proteste : climat social à {n}']],
  falta: [['Il manque déjà {n} maisons', 'Trouver un appart, mission impossible : il manque {n} maisons', 'Plus de foyers que de maisons : il en manque {n}', 'Les jeunes ne trouvent pas d’appart : il manque {n} maisons', 'Le logement ne suit pas : il manque {n} maisons'],
    ['Le manque de logements baisse : reste {n} maisons', 'Trouver un appart est plus facile : il manque {n} maisons', 'Plus de clés remises : il ne manque que {n} maisons', 'Le logement respire : il manque {n} maisons', 'La file pour un logement raccourcit : il en manque {n}']],
  sobra: [['Il y a enfin un logement pour chaque foyer', 'La pénurie de logements est finie', 'Un logement pour tous, et des clés en trop'], ['Il y a enfin un logement pour chaque foyer', 'La pénurie de logements est finie', 'Un logement pour tous, et des clés en trop']],
  waitlist: [['{n} personnes âgées attendent de l’aide', 'La file des soins s’allonge : {n} personnes âgées attendent', 'Déjà {n} personnes âgées sans l’aide nécessaire', 'Les familles soignent seules : {n} personnes âgées attendent'],
    ['La file des soins baisse : {n} personnes âgées attendent', 'L’aide arrive plus tôt : {n} personnes âgées en attente', 'Moins d’attente : {n} personnes âgées sur la liste', 'Les soins avancent : {n} personnes âgées attendent']],
};
// No repite un titular hasta que han salido los demás de su lista
function headline(k, up, n, y) {
  const L = HEADS[k][up ? 0 : 1], used = G.heads || (G.heads = []);
  let F = L.filter(t => !used.includes(t)); if (!F.length) { const last = [...used].reverse().find(t => L.includes(t)); G.heads = used.filter(t => !L.includes(t)); F = L.filter(t => t !== last); }
  const t = F[Math.floor(E.hash(G.seed, 'titular', k, y) * F.length)] || L[0]; G.heads.push(t); return t.replace('{n}', n);
}
function buildNews(y0, y1) {
  const a = hAt(y0), b = hAt(y1);
  const cand = [
    ['u', b.u - a.u, () => headline('u', b.u > a.u, nf(b.u, 1), y1), b.u > a.u ? '📉' : '👷'],
    ['infl', b.infl - 2, () => headline(b.infl < 0 ? 'baja' : 'infl', b.infl > 3, nf(Math.abs(b.infl), 1), y1), '🛒'],
    ['debt', b.debt - a.debt, () => headline('debt', b.debt > a.debt, nf(b.debt), y1), '🏦'],
    ['births', b.births - a.births, () => headline('births', b.births > a.births, nf(b.births / 1000), y1), '👶'],
    ['penGap', b.penGap - a.penGap, () => headline(b.penGap < 0 ? 'penSur' : 'penGap', b.penGap > a.penGap, nf(Math.abs(b.penGap), 1), y1), '⚖️'],
    ['clima', b.clima - a.clima, () => headline(b.clima < 45 ? 'protesta' : 'clima', b.clima > a.clima, nf(b.clima), y1), b.clima < 45 ? '📣' : FX.mood(b.clima)],
    ['falta', b.falta - a.falta, () => headline(b.falta < 0 ? 'sobra' : 'falta', b.falta > a.falta, ppl(b.falta), y1), '🏠'],
    ['waitlist', b.waitlist - a.waitlist, () => headline('waitlist', b.waitlist > a.waitlist, b.waitlist >= 1e6 ? nf(b.waitlist / 1e6, 2) + ' millions de' : nf(b.waitlist / 1000) + ' mille', y1), '🤲'],
  ];
  cand.sort((x, y) => Math.abs(y[1]) / MET[y[0]].sc - Math.abs(x[1]) / MET[x[0]].sc);
  // Si el mismo tema ya abrió el periódico anterior y hay otro casi igual de grande, abre el otro
  { const s = c => Math.abs(c[1]) / MET[c[0]].sc; if (G.news && G.news.k === cand[0][0] && s(cand[1]) > s(cand[0]) * 0.5) cand.unshift(cand.splice(1, 1)[0]); }
  const [k] = cand[0];
  const ex = explain(k, y0, y1);
  const sec = [];
  const rw = roundWorld(y0 + 1, y1);
  for (const s of [...new Set(rw.s)]) sec.push({ ic: D.SHM[s].ic, t: D.SHM[s].t, s: 'Monde · ' + D.SHM[s].like, bad: 1 });
  for (const e of [...new Set(rw.e)]) sec.push({ ic: D.EVM[e].ic, t: D.EVM[e].t, s: 'Imprévu dans le pays' });
  const eff = runNow().eff;
  for (const e of eff) e.hidden.forEach((hh, i) => {
    if (!hh.on) return; const dk = e.dec.id + '@' + e.dec.year + '#' + i;
    const yd = e.dec.year + (hh.h.lag || 1) + 1 + Math.floor(E.hash(G.seed, 'disc', dk) * 3);
    if (yd <= y1 && !G.disc[dk]) { G.disc[dk] = y1; sec.push({ ic: 'magnifying-glass', t: 'Surprise : ' + lo1(hh.h.t), s: (hh.h.s === '+' ? 'Effet caché positif' : 'Effet caché négatif') + ' · ' + e.opt.ti + ' (' + e.dec.year + ')', good: hh.h.s === '+' }); }
  });
  for (const e of eff) {
    if (e.annulled && e.annulled > y0 && e.annulled <= y1) sec.push({ ic: 'gavel', t: 'Les tribunaux annulent « ' + e.opt.ti + ' »', s: 'Un tribunal a donné raison au recours' });
    const tp = (e.opt.ex || ['n'])[0];
    if (tp !== 'n' && e.dec.year === y0 && e.ex != null) sec.push({ ic: 'hammer', t: e.ex < 0.65 ? `« ${e.opt.ti} » : appliqué à ${nf(e.ex * 100)} % seulement` : e.ex > 0.9 ? `« ${e.opt.ti} » avance mieux que prévu` : `« ${e.opt.ti} » avance à ${nf(e.ex * 100)} %`, s: 'Travaux et plans en cours' + (e.delay ? ' · ' + e.delay + ' an(s) de retard' : '') });
  }
  if (b.aust > 0.5) sec.unshift({ ic: 'warning', t: 'Crise de la dette : coupes forcées partout', s: `${nf(b.aust, 1)} points de PIB en moins pour santé, éducation, travaux et retraites`, bad: 1 });
  if (b.resc && !a.resc) sec.unshift({ ic: 'warning', t: '🚨 Le pays demande un sauvetage', s: 'Les hausses de dépenses sont annulées et tu ne peux rien approuver qui coûte de l’argent', bad: 1 });
  if (!b.resc && a.resc) sec.unshift({ ic: 'star', t: 'Le pays sort du sauvetage', s: 'Tu décides de nouveau des dépenses', good: 1 });
  if (b.fund > 0.5 && !(a.fund > 0.5)) sec.unshift({ ic: 'star', t: '🌱 Dette à zéro : le pays commence à épargner', s: 'Le surplus va dans un fonds qui aide à payer les retraites', good: 1 });
  if (a.fund > 0.5 && !(b.fund > 0.5)) sec.unshift({ ic: 'warning', t: 'Le fonds d’épargne est épuisé', s: 'Désormais, ce qui manque sera de la dette', bad: 1 });
  if (b.penGap > GAP_WARN && !runNow().H.some(h => h.y <= y0 && h.penGap > GAP_WARN) && !modNow()) sec.unshift({ ic: 'warning', t: 'Les retraites ne sont pas à l’équilibre : il manque ' + M_(b.penGap, b) + ' par an', s: 'Tous les partis parlent d’une grande réforme. Elle est dans Budget', bad: 1 });
  if (b.defN > a.defN) sec.unshift({ ic: 'warning', t: '💥 Le pays fait faillite et ne peut plus payer les retraites entières', s: 'La première année, on touche 75 %. Il faut cinq ans pour revenir à la normale', bad: 1 });
  else if (b.deficit > 3) sec.push({ ic: 'star', t: 'Les créanciers préviennent : le déficit dépasse 3 %', s: `Déficit de ${nf(b.deficit, 1)} % du PIB` });
  const harvest = G.balances.filter(x => x.due > y0 && x.due <= y1).map(x => D.OPT[x.id].ti + ' (' + x.year + ')');
  const mx = Math.max(...ex.parts.map(p => Math.abs(p.v)), 1e-9);
  return { y0, y1, k, e: cand[0][3], head: cand[0][2](), why: ex.parts.slice(0, 4).map(p => ({ ic: p.ic, l: p.l, v: partTxt(k, p), w: Math.abs(p.v) / mx * 100, good: p.v * (MET[k].g || 1) > 0 })), total: fmtDelta(k, ex.total), tone: toneOf(ex.total, ex.total, MET[k].g), sec: sec.slice(0, 6), harvest, crisis: b.aust > 0.5 || b.clima < 40 };
}

// ---------- Balance de una propuesta (contrafactual) ----------
function balanceOf(b) {
  const now = runNow(); const Y = G.year;
  const idx = G.decisions.findIndex(d => d.id === b.id && d.year === b.year);
  const decs = G.decisions.filter((_, j) => j !== idx);
  const wo = E.run(base({ decisions: decs, until: Y }));
  const h1 = now.H[Y - Y0], h0 = wo.H[Y - Y0];
  const jw = jubNow(), jwo = E.retirement(base({ decisions: decs }));
  const keys = [...new Set([...(b.fc || []).map(f => f.k), ...topMetrics(h0, h1, h1, 4).map(r => r.k)])].slice(0, 5);
  const e = now.eff.find(x => x.dec.id === b.id && x.dec.year === b.year);
  const hid = e ? e.hidden.filter(hh => hh.on) : [];
  const rows = keys.map(k => {
    const real = h1[k] - h0[k]; const f = (b.fc || []).find(x => x.k === k);
    let mark = 'hid';
    if (f) { const g = MET[k].g || 1; const tol = MET[k].sc * 0.5; if (real >= f.lo - tol && real <= f.hi + tol) mark = 'ok'; else if ((real - (f.lo + f.hi) / 2) * g > 0) mark = 'up'; else mark = 'dn'; }
    else if (!hid.length) mark = 'ok';
    return { k, real, f, mark };
  });
  const pub = -(h1.deficit - h0.deficit) * h1.gdp / 100 / 1e6;
  const jd = jw.total - jwo.total;
  const groups = [['person-simple-cane', 'Retraités', h1.moodP - h0.moodP], ['briefcase', 'Travailleurs', h1.moodW - h0.moodW], ['backpack', 'Jeunes', h1.moodY - h0.moodY]];
  const nUp = rows.filter(r => r.mark === 'up').length, nDn = rows.filter(r => r.mark === 'dn').length;
  const verdict = (nDn && nUp ? 'Résultat mitigé : certains chiffres meilleurs, d’autres pires que prévu' : nDn ? 'En dessous de ce qui était prévu' : nUp ? 'Au-dessus de ce qui était prévu' : 'Conforme à ce qui était prévu') + (hid.length ? ', avec un effet caché.' : '.');
  const stamp = nDn && nUp ? ['⚠️ MITIGÉ', 'var(--aviso)'] : nDn ? ['❌ EN DESSOUS', 'var(--mal)'] : nUp ? ['🚀 DÉPASSÉ', 'var(--bien)'] : ['✅ ATTEINT', 'var(--bien)'];
  const main = rows[0] ? rows[0].k : 'deficit';
  const LESSON = { penGap: 'Les retraites dépendent du nombre de cotisants et de ce qu’on touche.', deficit: 'Ce qu’on ne paie pas aujourd’hui se paie plus tard, avec des intérêts.', debt: 'Ce qu’on ne paie pas aujourd’hui se paie plus tard, avec des intérêts.', u: 'Le coût d’embauche influence l’emploi, mais ne décide pas seul.', births: 'La natalité réagit lentement : les aides mettent des années à se voir.', clima: 'Le moral, c’est aussi de l’économie : il décide qui reste et qui part.', moodP: 'Qui gagne et qui perd avec chaque mesure change le climat du pays.', moodW: 'Qui gagne et qui perd avec chaque mesure change le climat du pays.', moodY: 'L’avenir des jeunes décide s’ils restent et ont des enfants.', hucha: 'Épargner les bonnes années donne de la marge dans les mauvaises.', waitlist: 'Sans soins publics, les familles soignent et des emplois se perdent.', falta: 'Construire prend des années : le vote d’aujourd’hui se voit à la génération suivante.', infl: 'Tu ne contrôles pas le monde, mais tu contrôles à quel point il te touche.', E: 'Plus de cotisants soulagent les retraites, mais tendent aussi d’autres services.', gini: 'Répartir autrement change qui paie et qui reçoit.', shadow: 'Ce qui n’est pas déclaré ne cotise pas et ne donne pas de retraite.', poverty: 'Les retraites minimales décident combien d’aînés vivent dans la gêne.' };
  return { rows, pub, jd, groups, verdict, stamp, lesson: LESSON[main] || LESSON.deficit, hid: hid.map(h => h.h.t), h1, years: Y - b.year, jPen: jw.pen - jwo.pen };
}

// ---------- Familia ----------
const DEATH = { C: [88, 8], J: [83, 10], E: [87, 9], A: [88, 10] };
function deathYear(c) { const d = DEATH[c]; return d ? D.CHARS[c].b + d[0] + Math.floor(E.hash(G.seed, 'muerte', c) * d[1]) : 9999; }
function carmenDeath() { return deathYear('C'); }
function isAlive(c, y) { return c === 'N' ? !!G.nora && y >= G.nora : y < deathYear(c); }
const speaks = (c, y) => isAlive(c, y) && (c !== 'N' || y - G.nora >= 14);
function age(c, y) { return y - (c === 'L' ? G.birth : c === 'N' ? G.nora : D.CHARS[c].b); }
const cem = c => { if (c === 'L') return G.av; if (c !== 'N') return CEM[c]; const a = age('N', G.year); return a < 4 ? '👶' : a < 18 ? '👧' : a < 60 ? '👩‍🎓' : '👵'; };
function buildChat(y0, y1) {
  const a = hAt(y0), b = hAt(y1);
  const sit = [];
  const inflAvg = [1, 2, 3, 4].map(k => hAt(y0 + k).infl).reduce((s, x) => s + x, 0) / 4;
  const realP = [1, 2, 3, 4].map(k => hAt(y0 + k).rv).reduce((s, x) => s * x, 1);
  for (const c of ['C', 'J', 'E', 'A']) { const dy = deathYear(c); if (y1 >= dy && y0 < dy) { const who = c === 'C' ? (LANG === 'es' ? 'la ' + D.CHARS.C.n.replace(/^A/, 'a') : D.CHARS.C.n) : c === 'J' ? 'papa' : c === 'E' ? 'maman' : D.CHARS.A.n; const by = (c === 'A' ? ['N', 'L'] : ['E', 'J', 'A', 'L']).find(x => x !== c && speaks(x, dy)); chatPush(by, `${by === 'A' && c !== 'C' ? D.CHARS[c].n : who} nous a quittés aujourd’hui. Un départ paisible, entouré des siens. 🕊️`.replace('tranquilo', c === 'J' ? 'tranquilo' : 'tranquila').replace('rodeado', c === 'J' ? 'rodeado' : 'rodeada'), dy); if (by !== 'L') chatPush('L', `Tu vas nous manquer. Merci pour tout. ❤️`, dy); } }
  if (b.aust > 0.5) sit.push('deuda_alta');
  if (inflAvg > 3.4) sit.push('inflacion');
  if (b.u - a.u > 0.5) sit.push('paro_sube'); else if (a.u - b.u > 0.6) sit.push('paro_baja');
  if (realP < 0.98) sit.push('pension_pierde'); else if (inflAvg > 2.6) sit.push('pension_gana');
  if (b.clima < 45) sit.push('protestas');
  if (b.waitlist > 380000 * E.cty().N) sit.push('lista_espera');
  if (b.emig > 0) sit.push('emigra');
  if (b.debt > E.CUTS_ON + 5 && !sit.includes('deuda_alta')) sit.push('deuda_alta');
  const ag = y1 - G.birth; if (ag >= 30 && ag < 34 && !G.kids) { G.kids = 1; sit.unshift('hijos'); }
  if (!sit.length) sit.push('bien');
  let n = 0;
  for (const s of sit) { if (n >= 3) break; const L = s === 'hijos' ? D.CHAT_SIT.hijos : chatPool(s, D.CHAT_SIT[s], y1); if (!L.length) continue; let m = pickNew(L, E.hash(G.seed, s, y1)); if (!m) continue; if (s === 'hijos') { m = b.icf > 1.25 ? ['L', isAlive('J', y1) ? L[0][1] : 'J’ai eu une petite fille ! Elle s’appelle Nora. 👶'] : L[1]; G.nora = y1; G.noraMine = b.icf > 1.25; if (!G.noraMine) chatPush('A', 'Ma sœur a eu une petite fille ! Elle s’appelle Nora et vivra avec nous. 👶', y1); } chatPush(m[0], m[1], y1); n++; }
}
function moodOf(c, h) { if (c === 'L') { const a = h.y - G.birth; return a < 30 ? h.moodY : G.retired ? h.moodP : h.moodW; }
  if (c === 'N') { const a = age('N', h.y); return a < 30 ? h.moodY : a < 67 ? h.moodW : h.moodP; } return Math.max(0, Math.min(100, D.CHARS[c].mood(h))); }
const moodCol = m => m >= 58 ? 'var(--bien)' : m >= 45 ? 'var(--aviso)' : 'var(--mal)';
function situation(c, y) {
  const a = age(c, y);
  if (c === 'L') return gen(G.dead ? 'à la retraite' : y >= jubNow().Y ? 'à la retraite' : G.me ? lifeSit(y) : a < 18 ? 'au lycée' : a < 22 ? 'fait des études' : a < 26 ? 'premier emploi' : y < jubNow().Y - 3 ? 'travaille' : 'bientôt à la retraite');
  if (c === 'N') return (G.noraMine ? 'ta fille' : D.names('nièce d’Amina', E.cty())) + (a < 3 ? ', un bébé' : a < 18 ? ', va à l’école' : a < 23 ? ', à l’université' : a < 67 ? ', travaille' : ', à la retraite');
  if (c === 'J') return a < 67 ? 'indépendant, clients dans l’industrie' : 'retraité, pension d’indépendant';
  if (c === 'E') return a < 66 ? 'infirmière de nuit' : 'retraitée, infirmière';
  if (c === 'A') return a >= 67 ? 'retraitée, ancienne infirmière' : y < 2030 ? 'aide à domicile, diplôme en cours d’examen' : 'infirmière, diplôme reconnu';
  return 'retraitée, pension minimale';
}

// ---------- Perfil político (datos de ejemplo, solo en el dispositivo) ----------
function profile() {
  const vs = G.votes.filter(v => !v.opt.startsWith('N:'));
  if (vs.length < 3) return null;
  const pos = vs.map(v => D.FAM[D.OPT[v.opt].f].pos);
  const avg = pos.reduce((s, x) => s + x, 0) / pos.length;
  const parties = D.PARTIES.map(p => {
    let s = 0, n = 0;
    for (const v of vs) { const opts = D.TOPIC[v.topic].o; let best = opts[0]; for (const o of opts) if (Math.abs(D.FAM[o.f].pos - p.p) < Math.abs(D.FAM[best.f].pos - p.p)) best = o; const dp = Math.abs(D.FAM[best.f].pos - D.FAM[D.OPT[v.opt].f].pos); s += dp === 0 ? 1 : dp === 1 ? 0.5 : 0; n++; }
    return { n: p.n, c: p.c, pct: n ? s / n * 100 : 0 };
  }).sort((a, b) => b.pct - a.pct);
  return { avg, parties, n: vs.length };
}

// ---------- Logros ----------
const topK = () => { const c = jubNow().cash, k = hNow().wage / E.W26; return c ? Math.max(0, ...c.rows.filter(r => r.y < G.year).map(r => r.K)) / k : 0; };
function achCheck(final) {
  const h = hNow(), r = refH(G.year); const got = [];
  const cond = { piramide: h.births > r.births * 1.03, hucha: h.hucha > 60 * E.cty().N, empleo: h.u < 6, nadie: final && Math.min(h.moodP, h.moodW, h.moodY) > 55, deuda: h.debt < 90, fondo: h.fund > 25, escudo: h.dep.every(d => d < 0.8), milmill: topK() >= 1e9, musk: topK() >= 8.8e11 };
  for (const a of D.ACH) if (cond[a.id] && !G.ach[a.id]) { G.ach[a.id] = 1; got.push(a); }
  got.forEach((a, i) => setTimeout(() => FX.toast(em('🏆') + ' Succès débloqué : ' + esc(a.t), 'gold', 'fanfare'), 600 + i * 900));
  if (got.some(a => a.id === 'musk')) setTimeout(() => FX.rain(['🚀', '💶', '👑', '🎉'], 90), 900);
}

// ---------- Mini gráficos ----------
function spark(k, w = 88, h = 34, big) {
  const N = G.year - Y0 + 1; if (N < 2) return '';
  const H = runNow().H.slice(0, N).map(x => x[k]), R = jubRef().H.slice(0, N).map(x => x[k]);
  const all = big ? [...H, ...R] : H; let lo = Math.min(...all), hi = Math.max(...all); if (hi - lo < 1e-9) { hi += 1; lo -= 1; }
  const p = arr => arr.map((v, i) => (i ? 'L' : 'M') + (i / (N - 1) * (w - 6) + 3).toFixed(1) + ' ' + (h - 4 - (v - lo) / (hi - lo) * (h - 8)).toFixed(1)).join('');
  const last = H[N - 1], x = w - 3, y = h - 4 - (last - lo) / (hi - lo) * (h - 8);
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-hidden="true">${big ? `<path d="${p(R)}" fill="none" stroke="#9AA1B8" stroke-width="2" stroke-dasharray="5 4"/>` : ''}<path d="${p(H)}" fill="none" stroke="#F5B700" stroke-width="${big ? 3.5 : 2.5}" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${x}" cy="${y}" r="${big ? 5 : 3.5}" fill="#F5B700"/></svg>`;
}

// ---------- Burbujas de información (al pasar el ratón o al hacer clic) ----------
let tipT = null, tipEl = null, tipPinned = false;
function showTip(el, pin) {
  const t = el.getAttribute('data-tip'); if (!t) return;
  const [ti, de, va] = t.split('|');
  let d = $('#tip'); if (d) d.remove();
  d = document.createElement('div'); d.id = 'tip'; d.className = 'tip'; d.setAttribute('role', 'tooltip');
  const e = el.dataset.e || (el.querySelector(':scope > .em') || {}).textContent || '';
  const k = el.dataset.k;
  d.innerHTML = `<div class="th">${e ? em(e) : ''}<div><b>${esc(ti)}</b>${de ? `<span>${esc(de)}</span>` : ''}</div></div>${va ? `<div class="tv"><span>${esc(va)}</span></div>` : ''}${k && G && MET[k] && G.year > Y0 ? spark(k, 290, 80, true) + '<div class="lg">— jaune : ta partie · - - - gris : sans rien faire</div>' : ''}${k && G && MET[k] ? '<div class="tv"><button data-act="sheet" data-k="' + k + '">Voir d’où ça vient ▸</button></div>' : ''}`;
  document.body.appendChild(d);
  let r = FX.rect(el); if (!r.width && el.children.length) { const rs = [...el.children].map(FX.rect); r = { left: Math.min(...rs.map(x => x.left)), right: Math.max(...rs.map(x => x.right)), top: Math.min(...rs.map(x => x.top)), bottom: Math.max(...rs.map(x => x.bottom)) }; r.width = r.right - r.left; r.height = r.bottom - r.top; }
  const w = d.offsetWidth, hh = d.offsetHeight;
  let left = r.left + r.width / 2 - w / 2; left = Math.max(10, Math.min(FX.vw - w - 10, left));
  let top = r.bottom + 10; if (top + hh > FX.vh - 10) top = r.top - hh - 10;
  d.style.left = left + 'px'; d.style.top = Math.max(10, top) + 'px';
  tipEl = el; tipPinned = !!pin;
  if (G) { G.seenTips[ti] = 1; const hn = el.querySelector(':scope > .hint'); if (hn) hn.remove(); }
}
function hideTip() { clearTimeout(tipT); const d = $('#tip'); if (d) d.remove(); tipEl = null; tipPinned = false; }
document.addEventListener('pointerover', e => {
  if (e.pointerType && e.pointerType !== 'mouse') return;
  if (e.target.closest('#tip')) { clearTimeout(tipT); return; }
  const el = e.target.closest('[data-tip]');
  if (el === tipEl) { clearTimeout(tipT); return; }
  clearTimeout(tipT);
  if (!el) { if (!tipPinned) tipT = setTimeout(hideTip, 160); return; }
  tipT = setTimeout(() => { showTip(el); FX.sfx('hover'); }, 220);
});
document.addEventListener('scroll', () => { if (FX.mob && tipEl) hideTip(); }, true);
document.addEventListener('focusin', e => { if (ui.mute || FX.mob) return; const el = e.target.closest('[data-tip]'); if (el) showTip(el); });

// ---------- Componentes ----------
function kpi(k, e, val, label, d, goodUp, cnt) {
  const seen = G.seenTips[MET[k].n];
  return `<button class="kpi" ${metTip(k, val)} data-act="sheet">${seen ? '' : '<span class="hint"></span>'}${em(e)}<span class="v"><span ${cnt}>${val}</span> ${d != null ? arrow(d, goodUp) : ''}</span><span class="l">${label}</span>${spark(k)}</button>`;
}
// Cifra de cada etiqueta: [cómo se escribe, unidad corta, explicación]
const eM = v => Math.abs(v) >= 1e4 ? sg(v / 1000, 0) + ' Md€' : sg(Math.round(v / (Math.abs(v) >= 1000 ? 100 : 10)) * (Math.abs(v) >= 1000 ? 100 : 10), 0) + ' M€';
const pN = v => { const r = Math.abs(v) >= 1e4 ? 1000 : 100; return sg(Math.round(v / r) * r, 0); };
const pt = u => v => sg(v, 1) + (u || ''), Y12 = 'En moyenne par an, sur les 12 prochaines années', F12 = 'Dans 12 ans', Y4 = 'En moyenne, sur les 4 prochaines années';
const FIG = {
  gasto: [eM, 'de dépenses par an', Y12], ingresos: [eM, 'de recettes par an', Y12], impuestos: [eM, 'd’impôts par an', Y12], cobro: [eM, 'encaissés d’un coup', 'Une seule fois'], cotiz: [eM, 'de cotisations par an', Y12], deficit: [eM, 'de déficit par an', Y12],
  deuda: [eM, 'de dette', F12], pib: [eM, 'de richesse par an', 'Ce que produit le pays (PIB). ' + Y12], oculta: [eM, 'non déclarés par an', Y12], hucha: [eM, 'dans la réserve', F12], danos: [eM, 'de dégâts par an', Y12],
  parados: [pN, 'chômeurs', Y12], ocup: [pN, 'travaille', Y12], pobres: [pN, 'aînés pauvres', Y12], bebes: [pN, 'bébés par an', Y12], espera: [pN, 'en liste d’attente', 'Aînés qui attendent de l’aide. ' + Y12], casas: [pN, 'logements habitables', F12], obra: [pN, 'logements neufs par an', Y12], altosC: [eM, 'payés par les hauts salaires', Y12], altosT: [eM, 'payés par les hauts revenus', Y12], cotizE: [eM, 'de cotisations par an', Y12], servG: [eM, 'pour les services par an', Y12], cuidan: [pN, 'quittent leur emploi pour soigner', Y12],
  hogar: [v => sg(v, 0) + ' €', 'par an et par foyer', 'La baisse répartie entre tous les logements habités. ' + Y12], depE4: [v => sg(v, 0) + ' %', 'énergie importée', Y4], vidas: [pN, 'vies', 'Morts évitées ou en plus cette année'], pibY: [eM, 'de richesse cette année', 'Ce que produit le pays (PIB)'],
  ayudaY: [eM, 'pour les licenciés par an', 'Pendant 3 ans'], bono: [pN, 'jeunes le touchent', 'Ce que permet l’argent : 250 € par mois, 12 mois'], multa: [eM, 'de sanction', 'Une seule fois. Va à la dette'], acoge: [pN, 'accueillis', 'Cette année, par rapport à la normale'], cotizY: [eM, 'de cotisations par an', 'L’an prochain, avec aussi le changement de ce qu’on déclare'], auton: [v => sg(Math.round(v / 10) * 10, 0) + ' €', 'par an et par indépendant', 'Réparti entre tous les indépendants'],
  falta: [pN, 'logements manquants', F12], llegadas: [pN, 'arrivées par an', Y12], fuga: [pN, 'départs par an', Y12], rural: [pN, 'habitants dans les villages', F12],
  animoP: [pt(), 'moral des retraités', 'Points sur 100. ' + Y4], animoW: [pt(), 'moral des travailleurs', 'Points sur 100. ' + Y4], animoY: [pt(), 'moral des jeunes', 'Points sur 100. ' + Y4], clima: [pt(), 'climat social', 'Points sur 100. ' + Y4],
  gini: [pt(' %'), 'd’inégalités', Y12], precios: [pt(' %'), 'prix', Y4], gestion: [pt(' %'), 'bonne gestion', F12], servicios: [pt(), 'services publics', 'Points. ' + Y12], prima: [v => sg(v, 2) + ' pts', 'intérêt de la dette', Y12],
  pension: [v => sg(v, 0) + ' €/mois', 'nouvelle retraite', F12], media: [v => sg(v, 0) + ' €/mois', 'retraite moyenne', F12], minima: [v => sg(v, 0) + ' €/mois', 'retraite minimale', F12], privada: [v => sg(v, 0) + ' €/mois', 'retraite privée', 'Pour qui partira dans 12 ans'],
  nomina: [v => sg(v, 0) + ' €/mois', 'sur ta paie', 'Pour un travailleur moyen. ' + Y12], salarios: [v => sg(v, 0) + ' €/mois', 'salaire moyen', Y12], vida: [v => sg(v, 0) + (Math.abs(v) < 1.5 ? ' jour' : ' jours'), 'de vie', 'Espérance de vie. ' + Y12],
  depE: [v => sg(v, 0) + ' %', 'énergie importée', F12], depF: [v => sg(v, 0) + ' %', 'nourriture importée', F12], depT: [v => sg(v, 0) + ' %', 'dépendance au tourisme', F12], depS: [v => sg(v, 0) + ' %', 'industrie étrangère', F12], depR: [v => sg(v, 0) + ' %', 'risque si les taux montent', F12],
};
const figsOf = o => cache('fig_' + o.id, () => { const [a, b] = RANGE[(o.ex || ['n'])[0]]; return E.chipVals(base({ decisions: G.decisions }), o.id, G.year, o.ch, (a + b) / 2, G.retired); });
const chipsOf = o => { if (!o.ch || !o.ch.length) return ''; const f = o.id && !o.id.startsWith('N:') && !inForce(o.id) ? figsOf(o) : []; return o.ch.map((c, i) => f[i] ? chipNum(c, f[i]) : D.CHF[o.id + '|' + c[2]] ? chipFix(c, D.CHF[o.id + '|' + c[2]]) : chipEf(c)).join(''); };
function chipNum(c, x) {
  const [f, n, d] = FIG[x.k], t = f(x.v);
  return `<span class="fig" ${tip(t + ' ' + n, d + '. Par rapport à ne rien faire', x.good ? 'Mieux' : 'Pire')} data-e="${FX.EMO[c[0]] || ''}">${ic(c[0])} <span><b class="${x.good ? 'up' : 'dn'}">${t}</b> <small>${n}</small></span></span>`;
}
const chipFix = (c, [t, n, d]) => `<span class="fig" ${tip(t + ' ' + n, d, c[3] ? 'Mieux' : 'Pire')} data-e="${FX.EMO[c[0]] || ''}">${ic(c[0])} <span><b class="${c[3] ? 'up' : 'dn'}">${t}</b> <small>${n}</small></span></span>`;
function chipEf(c) {
  const good = c[3] === 1; const col = c[1] === '=' ? 'muted' : good ? 'up' : 'dn';
  return `<span ${tip(TX(c[2]), c[1] === '=' ? 'Sans changement' : (c[1] === '▲' ? 'Hausse' : 'Baisse') + ' · ' + (good ? 'bon pour le pays selon cette proposition' : 'a un coût'), '')} data-e="${FX.EMO[c[0]] || ''}">${ic(c[0])} <b class="${col}">${c[1]}</b> ${esc(TX(c[2]))}</span>`;
}
function msgHTML(m, i, isNew) {
  const ch = D.CHARS[m.c]; const nm = m.c === 'L' ? esc(G.name) + ' (toi)' : ch.n;
  const mine = m.c === 'L';
  return `<div class="msg ${mine ? 'mine' : ''} ${isNew ? 'new' : ''}" style="--i:${i || 0}"><div class="who em" style="background:${ch.col}" ${tip(nm, m.c === 'L' ? 'Ton futur toi' : situation(m.c, G.year), '')}>${cem(m.c)}</div><div class="bub"><small>${nm} · ${m.y}</small>${esc(m.c === 'C' || (m.c === 'L' && !/tranquila|hija/.test(m.t)) ? gen(m.t) : m.t)}</div></div>`;
}

// ---------- Render principal ----------
// Lo que hay para gastar, debajo del nombre de la pestaña: tus ahorros en « Mi vida » y lo que sobra o falta al país en « Presupuesto »
function navMoney(t, h) {
  if (G.dead) return null;
  if (t === 'vida') { if (!G.me || !lifeHas('job') || !cashNow()) return null; const I = spInfo(), v = Math.abs(I.sav); return v < 500 ? ['Il ne te reste rien', ''] : [(I.sav < 0 ? (I.raw < 0 ? 'Tu dois ' : 'Tu dépasses de ') : I.pend > 0 ? 'Il te reste ' : 'Tu as ') + eur(v), I.sav < 0 ? 'neg' : 'pos']; }
  if (t === 'presu') { const x = budLeft(budDraft(), h), m = M_(Math.abs(x), h); return Math.abs(x) < 0.05 ? ['Ni trop ni trop peu', ''] : x < 0 ? ['Manque ' + m, 'neg'] : h.resc ? ['Sauvetage : pas de dépense', 'neg'] : ['En trop : ' + m, 'pos']; }
  return null;
}
const navTag = (t, h) => { const m = navMoney(t, h); return m ? `<small class="nm ${m[1]}" id="nm-${t}">${m[0]}</small>` : ''; };
const navTip = t => t === 'vida' ? tip('Ton argent', 'Ton épargne pour maison, enfants, affaire ou placements. Ce que tu as choisi ce tour est déjà déduit', '') : t === 'presu' ? tip('L’argent du pays', 'Ce qui reste ou manque chaque année. S’il y a un surplus, tu peux le répartir dans les barres ; s’il manque, ça va à la dette ou sort du fonds', '') : '';
// Si una pestaña falla, se avisa en ella y el resto del juego sigue funcionando
function safe(f) { try { return f(); } catch (e) { console.error(e); return `<section class="card"><h2>${em('🛠️')} Cet onglet a échoué</h2><p class="b">Ta partie va bien et est enregistrée. Tu peux continuer dans les autres onglets.</p></section>`; } }
// Al repintar se conserva el foco del teclado. Al abrir una ventana pasa a su título y al cerrarla vuelve donde estaba
function focusKey() {
  const el = document.activeElement; if (!el || el === document.body || !el.closest('#root,#layer')) return null;
  if (el.id) return { s: '#' + el.id, i: 0 };
  const d = Object.keys(el.dataset).filter(k => !['tip', 'why', 'e'].includes(k)); if (!d.length) return null;
  const s = d.map(k => '[data-' + k.replace(/[A-Z]/g, c => '-' + c.toLowerCase()) + '="' + CSS.escape(el.dataset[k]) + '"]').join('');
  return { s, i: Math.max(0, [...document.querySelectorAll(s)].indexOf(el)) };
}
function focusTo(el) { if (!el) return false; ui.mute = 1; el.focus({ preventScroll: true }); ui.mute = 0; return document.activeElement === el; }
function refocus(k) { if (!k) return false; const L = document.querySelectorAll(k.s); return focusTo(L[k.i] || L[0]); }
function render() {
  const fk = focusKey(); paint();
  const dlg = document.querySelector('#layer [role=dialog]'), root = $('#root'), t = dlg && (dlg.querySelector('h1,h2') || dlg), id = dlg ? t.textContent : '';
  root.inert = !!$('#layer').firstElementChild;
  if (dlg) { if (id !== ui.dlg) { if (!ui.dlg) ui.back = fk; t.tabIndex = -1; focusTo(t); } else if (!refocus(fk)) { t.tabIndex = -1; focusTo(t); } }
  else if (ui.dlg) { if (!refocus(ui.back)) focusTo($('#main')); ui.back = null; }
  else if (fk && !refocus(fk)) focusTo($('#main') || $('.start h1'));
  ui.dlg = id;
}
function paint() {
  hideTip(); closePop();
  const pg = G && [tab, G.year, G.ti, G.rt.join()].join('|'), oy = FX.mob && $('#app') && ui.pg === pg ? $('#app').scrollTop : 0; ui.pg = pg;
  if (!G) { $('#root').innerHTML = startHTML(); $('#layer').innerHTML = ui.modal === 'jug' ? jugHTML() : ''; return; }
  const unread = G.chat.length - (G.chatSeen || 0);
  const h = hNow();
  const badge = t => t === 'decidir' && G.phase === 'topics' ? G.rt.length - G.ti : t === 'decidir' && G.phase === 'dilemma' ? '!' : t === 'vida' ? (spNudge() ? '!' : 0) : t === 'familia' && unread > 0 && tab !== 'familia' ? (unread > 9 ? '9+' : unread) : 0;
  $('#root').innerHTML = `<div id="app"><a class="skip" href="#main" data-skip="1">Aller au jeu</a>
    <nav class="side" aria-label="Sections"><div class="logo"><span class="sun em">☀️</span><b>Jusqu’à ta<br>retraite</b></div>
    ${TABS.map((t, i) => `<button data-tab="${t[0]}" ${i > 3 ? 'class="ex" ' : ''}${navMoney(t[0], h) ? navTip(t[0]) : ''} ${tab === t[0] ? 'aria-current="page"' : ''}>${em(t[1])}<span>${t[2]}${navTag(t[0], h)}</span>${badge(t[0]) ? `<span class="badge"${badge(t[0]) === '!' ? ' role="img" aria-label="pendiente"' : ''}>${badge(t[0])}</span>` : ''}</button>`).join('')}
    <span class="grow"></span><button class="sec ex" data-act="fuentes">${em('📚')} Sources</button><button class="sec ex" data-act="ajustes">${em('⚙️')} Réglages</button><button class="mo mas" data-act="mas" aria-expanded="false">${em('☰')}<span>Plus</span></button></nav>
    ${hud(h)}
    <main id="main" tabindex="-1">${safe(() => ({ pais: paisHTML, decidir: decidirHTML, presu: presuHTML, graficos: graficosHTML, vida: vidaHTML, mundo: mundoHTML, ranking: rankingHTML, familia: familiaHTML })[tab](h))}</main>
    <aside class="right" id="aside">${safe(() => asideHTML(h))}</aside></div>`;
  if (oy) $('#app').scrollTop = oy;
  if (tab === 'familia') G.chatSeen = G.chat.length;
  $('#layer').innerHTML = overlayHTML(h);
  if (tab === 'graficos') drawChart();
  FX.count();
  if (G.phase === 'dilemma') startTimer();
  if (G.phase === 'travel') travel();
  if (G.phase === 'news' && G.news && G.news.crisis && !G.news.shook) { G.news.shook = 1; setTimeout(() => { FX.shake($('.modal')); FX.sfx('alarm'); }, 800); }
  if (G.phase === 'end' && !G.confetti) { G.confetti = 1; save(); setTimeout(() => { if (!G || G.phase !== 'end') return; const m = endData().med; if (m) { FX.sfx('fanfare'); FX.rain(['🎉', '🎊', '💶', '⭐', m.e], 90); } else FX.sfx('down'); }, 900); }
}
function renderAside() { const a = $('#aside'); if (a) { a.innerHTML = safe(() => asideHTML(hNow())); FX.count(a); } }

function hud(h) {
  const j = jubNow(); const ret = j.Y; const end = G.dead ? G.year : Math.max(Math.round(j.endY), G.year + 2); const span = Math.max(1, end - Y0); const pc = y => Math.min(100, (y - Y0) / span * 100); const pos = pc(G.year);
  let ms = ''; const ys = []; for (let y = Y0; y < ret; y += 4) ys.push(y); for (let y = ret + 4; y < end; y += 4) ys.push(y);
  ys.forEach((y, i) => {
    const cls = y < G.year ? 'on' : y === G.year ? 'now' : '';
    ms += `<span class="ms ${cls}" style="left:${pc(y)}%" ${tip((y > ret ? gen('🏖️ Retraite · ') : 'Tour ' + (i + 1) + ' · ') + y, y < G.year ? 'Déjà joué' : y === G.year ? 'Tu es ici' : 'À jouer', (y - G.birth) + ' ans')}></span>`;
    if (i === 0 || (y < ret && (y - Y0) % 12 === 0 && ret - y > 6)) ms += `<span class="lbl" style="left:${pc(y)}%">${y}</span>`;
  });
  const left = Math.max(0, Math.ceil((ret - G.year) / 4));
  const cl = h.clima;
  return `<header class="hud">
   <div class="yr" ${tip('Année ' + G.year, 'Chaque tour de vote dure 4 ans', G.dead ? 'Fin de la partie' : left ? 'Encore ' + left + ' tours avant ta retraite' : gen('À la retraite : tu joues jusqu’à la fin de ta vie'))}><small>Tour ${G.round}</small><b data-cnt="year" data-v="${G.year}" data-f="y">${G.year}</b></div>
   <div class="road" aria-label="Le chemin de ta vie"><div class="rin"><div class="track"></div><div class="done" style="width:${pos}%"></div>${ms}
    <span class="me em" style="left:${pos}%" ${tip(G.name + ' · ' + (G.year - G.birth) + ' ans', situation('L', G.year), G.retired ? 'Retraite prise en ' + ret : 'Retraite en ' + ret)}>${G.av}</span>
    <span class="retm em ${G.year >= ret ? 'got' : ''}" style="left:${pc(ret)}%" ${tip('Ta retraite', 'En ' + ret + ', à ' + j.R + ' ans. La partie continue après', G.retired ? 'Atteinte' : 'Avec les lois d’aujourd’hui')}>🏖️</span><span class="lbl" style="left:${pc(ret)}%">${ret}</span>
    <span class="goal em" ${G.dead ? tip('Fin du chemin', 'En ' + G.year + ', à ' + (G.year - G.birth) + ' ans', '') : tip('Fin du chemin', 'La partie finit quand ton personnage meurt. Personne ne connaît l’année exacte : voici la moyenne attendue', 'Vers ' + end + ', à ' + (end - G.birth) + ' ans')}>🕊️</span></div></div>
   <div class="clima" ${metTip('clima', nf(cl) + ' sur 100')} data-act="sheet"><span class="face em">${FX.mood(cl)}</span>
    <div><div class="row sb"><b>${cl < 30 ? '🔥 Explosion' : cl < 40 ? '✊ Grèves' : cl < 45 ? '📣 Manifs' : 'Climat social'}</b><b class="f" style="font-size:24px" data-cnt="clima" data-v="${cl}" data-f="0">${nf(cl)}</b></div>
    <div class="meter"><span style="width:${cl}%;background:${cl < 40 ? 'var(--mal)' : cl < 45 ? 'var(--aviso)' : 'var(--bien)'}"></span>${[30, 40, 45].map(t => `<i class="tk" style="left:${t}%"></i>`).join('')}</div>
    <div class="grps">${GRP.map(g => { const v = h[g.m], lk = isLocked(g); return `<button class="g ${lk ? 'lk' : v < 20 ? 'low' : ''}" data-act="sheet" data-k="${g.m}" data-e="${g.e}" ${tip('Moral : ' + g.los, lk ? 'À zéro ! Tu ne peux rien voter qui leur nuise avant le retour à ' + FREE : 'À 0, ils se braquent : tu ne pourras rien voter qui leur nuise', nf(v) + ' sur 100')}>${em(lk ? '🔒' : g.e)}<b>${nf(v)}</b></button>`; }).join('')}</div></div></div>
   <button class="hudbtn" data-act="sound" ${tip('Son', FX.on ? 'Activé' : 'Désactivé', 'Appuie pour changer')}>${em(FX.on ? '🔊' : '🔇')}</button>
  </header>`;
}

// ----- Panel derecho -----
// La nota (0-100) junta el país (la mitad), tu pensión (un cuarto) y la felicidad (un cuarto). 50 = la España que no hace nada.
const MEDALS = [[56, '🥉', 'bronze'], [64, '🥈', 'argent'], [72, '🥇', 'or']];
const medalOf = s => [null, { e: '🥉', n: 'bronze' }, { e: '🥈', n: 'argent' }, { e: '🥇', n: 'or' }, { e: '💎', n: 'diamant' }][s.medal];
const MEDTXT = 'Bronze 56, argent 64, or 72. Pour l’argent ou l’or, aucune des trois parties ne peut passer sous 50. Diamant : 80 sans qu’aucun groupe vive moins bien que sans rien faire';
const PIL = [['pen', '💶', 'Ta poche', 'Un quart de la note. Surtout ce que tu touches de retraite dans ta vie ; aussi ce qui reste du salaire après le logement. On compare avec la même vie sans tes votes'], ['pais', '🏛️', 'Le pays', 'La moitié de la note. L’état où tu laisses dette, coupes, services publics, richesse, emploi, pauvreté et naissances'], ['feliz', '😊', 'Bonheur', 'Un quart de la note. Le moral moyen des retraités, travailleurs et jeunes sur toute la partie']];
const SCN = {
  debt: ['🏦', 'Dette', v => v < 0 ? 'zéro · fonds de ' + nf(-v) + ' %' : nf(v) + ' % du PIB'], serv: ['🏥', 'Services publics', v => nf(v) + ' (aujourd’hui, 100)'], aust: ['✂️', 'Coupes forcées', v => v < 0.05 ? 'aucune' : nf(v, 1) + ' % du PIB'], gdppc: ['📈', 'Richesse par personne', v => nf(Math.round(v / 100) * 100) + ' €'], u: ['👷', 'Chômage', v => nf(v, 1) + ' %'], poverty: ['🧓', 'Pauvreté des aînés', v => nf(v) + ' %'], births: ['👶', 'Naissances', v => nf(v / 1000) + ' mille'],
  moodP: ['👴', 'Retraités', v => nf(v)], moodW: ['💼', 'Travailleurs', v => nf(v)], moodY: ['🎒', 'Jeunes', v => nf(v)],
};
const ptCol = p => p >= 56 ? 'var(--bien)' : p >= 45 ? 'var(--aviso)' : 'var(--mal)';
function medalBar(s) {
  const lo = 25, hi = 85; const p = v => (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * 100; const next = MEDALS.find(m => s.n < m[0]);
  return `<div class="nota" ${tip('Ta note', 'Le pays compte pour moitié ; ta retraite et le bonheur, un quart chacun. 50, c’est le pays sans tes votes', s.n + ' sur 100')}><b>🏅 Note</b><b class="f"><span data-cnt="nota" data-v="${s.n}" data-f="0">${s.n}</span><small>/100</small></b></div>
   <div class="mbar" ${tip('En route vers la médaille', MEDTXT, 'Note ' + s.n)}>
   <div class="fill" style="width:${p(s.n)}%"></div><i class="zero" style="left:${p(50)}%"></i>
   ${MEDALS.map((m, i) => `<span class="m ${s.medal > i ? 'got' : ''}" style="left:${p(m[0])}%">${em(m[1])}</span>`).join('')}</div>
   <p style="margin:6px 0 0;color:#C9CEDD;font-weight:700">${s.low.length && s.n >= 64 ? `⚠️ Pour l’argent ou l’or, monte <b style="color:#fff">${listTxt(s.low.map(k => lo(PIL.find(x => x[0] === k)[2])))}</b> à 50` : next ? `${next[0] - s.n === 1 ? (G.dead ? 'Il t’a manqué' : 'Il te manque') : G.dead ? 'Il t’a manqué' : 'Il te manque'} <b style="color:#fff">${next[0] - s.n} point${next[0] - s.n === 1 ? '' : 's'}</b> pour ${next[1]} ${next[2]}` : s.medal === 4 ? '💎 Niveau diamant !' : 'Niveau or ! 💎 avec 80 et sans aucun groupe perdant'}</p>
   <div class="minis pil">${PIL.map(x => `<div ${tip(x[2], x[3], nf(s[x[0]]) + ' sur 100' + (x[0] === 'pais' ? ' · ' + s.country.map(c => SCN[c.k][0] + nf(c.p)).join(' ') : x[0] === 'feliz' ? ' · ' + s.mood.map(c => SCN[c.k][0] + nf(c.p)).join(' ') : ''))}>${em(x[1])}<b data-cnt="p_${x[0]}" data-v="${s[x[0]]}" data-f="0">${nf(s[x[0]])}</b><i style="width:${s[x[0]]}%;background:${ptCol(s[x[0]])}"></i><span>${x[2]}</span></div>`).join('')}</div>`;
}
function meCard(h) {
  const j = jubNow(), r = jubRef(); const a = G.year - G.birth;
  return `<section class="me-card" aria-label="Ta retraite"><div class="row"><span class="av em">${G.av}</span><div><h2 style="font-size:25px">Ta retraite</h2><span style="color:#C9CEDD">${esc(G.name)} · ${G.dead ? G.birth + '-' + G.year : a + ' ans · ' + situation('L', G.year)}</span></div></div>
   ${G.retired ? `<div class="big" ${tip(G.dead ? 'Ce que tu as touché au total' : 'Ce que tu as déjà touché', 'Somme des retraites vraiment reçues depuis ' + j.Y + ', en euros d’aujourd’hui', 'Sans rien faire : ' + eur(r.got))}><span data-cnt="got" data-v="${j.got}" data-from="0" data-f="eur" data-float="1">${eur(j.got)}</span></div>
   <div style="color:#C9CEDD">${G.dead ? 'Touché dans toute ta vie' : j.got ? 'Vraiment touché depuis ' + j.Y : 'Tu pars de zéro : ce que tu touches s’ajoute ici'} · sans rien faire, ${G.dead ? 'ç’aurait été' : 'tu aurais déjà'} ${eur(r.got)}</div>
   ${G.dead ? '' : `<div class="b" style="color:#7FE0B0;font-size:16px;margin-top:4px" ${tip('Ce qu’on attend à la fin', 'Le déjà touché plus ce qui reste, si tu vis jusqu’à ' + nf(j.R + j.yearsColl) + ' ans', eur(j.total))}>${em('🔮')} À la fin, environ ${eur(j.total)} si tu vis jusqu’à ${nf(j.R + j.yearsColl)}</div>`}` : `<div class="big" ${tip('Ce que tu toucheras au total', 'Somme de toutes tes retraites, en euros d’aujourd’hui, si tu vis comme prévu (jusqu’à ' + nf(j.R + j.yearsColl) + ' ans)', 'Sans rien faire : ' + eur(r.total))}><span data-cnt="total" data-v="${j.total}" data-f="eur" data-float="1">${eur(j.total)}</span></div>
   <div style="color:#C9CEDD">Prévision totale, en euros d’aujourd’hui · sans rien faire : ${eur(r.total)}</div>`}
   <div class="minis"><div ${tip('Âge de la retraite', 'Avec les lois actuelles', j.R + ' ans en ' + j.Y)}>${em('🎂')}<b data-cnt="jR" data-v="${j.R}" data-f="y">${j.R}</b><span>Âge · ${j.Y}</span></div><div ${tip('Retraite par mois', 'En euros d’aujourd’hui, 14 versements par an' + (G.retired ? '. À ton départ, c’était ' + nf(j.pen) + ' €' : ''), nf(j.nowPen) + ' €')}>${em('💶')}<b data-cnt="jP" data-v="${j.nowPen}" data-f="0">${nf(j.nowPen)}</b><span>€/mois</span></div><div ${tip('Années de retraite', G.dead ? gen('Celles vécues à la retraite') : 'Selon l’espérance de vie simulée. La vraie fin est inconnue', (G.dead ? '' : '≈ ') + nf(j.yearsColl))}>${em('⏳')}<b>${G.retired && !G.dead ? (G.year - j.Y) + '/≈' + nf(j.yearsColl) : (G.dead ? '' : '≈ ') + nf(j.yearsColl)}</b><span>Années de retraite</span></div></div>
   ${lifePill(j)}${medalBar(scoreNow())}</section>`;
}
function alerts(h) {
  const A = [];
  for (const g of GRP) if (isLocked(g)) A.push(['🔒', cap(g.los) + ' se sont braqués : moral à zéro', 'bad', g.m]); else if (h[g.m] < 15) A.push([g.e, cap(g.los) + ', à bout : moral ' + nf(h[g.m]), '', g.m]);
  if (h.pay < 0.995) A.push(['🧓', `On ne paie que ${nf(h.pay * 100)} % de chaque retraite`, 'bad', null, 'presu']);
  else if (gapWarned() && !modNow() && h.penGap > GAP_WARN) A.push(['⚖️', `Retraites en déséquilibre : il manque ${M_(h.penGap, h)} par an`, '', null, 'presu']);
  if (h.resc) A.push(['🚨', 'Pays sous sauvetage : plus de dépenses possibles', 'bad', null, 'presu']);
  if (h.both > 0.5) A.push(['😠', 'Ils paient plus d’impôts et reçoivent moins', 'bad', null, 'presu']);
  if (h.cut > 2.5) A.push(['📢', h.cutRich > 0.3 ? 'Manifs : le pays épargne et coupe encore' : `Manifs : tes coupes font ${nf(h.cut, 1)} pts de PIB`, 'bad', null, 'presu']);
  if (h.aust > 0.5) A.push(['✂️', `Coupes forcées : ${nf(h.aust, 1)} pts de PIB`, 'bad', null, 'presu']);
  else if (h.debt > E.CUTS_ON - 15) A.push(['🏦', `Dette à ${nf(h.debt)} % : à ${nf(E.CUTS_ON)} %, coupes forcées`, '', null, 'presu']);
  for (const s of [...new Set(roundWorld(G.year - 3, G.year).s)]) A.push([FX.EMO[D.SHM[s].ic] || '🌍', D.SHM[s].t, '', null, 'mundo']);
  if (h.clima < 45) A.push([FX.mood(h.clima), `Climat social ${nf(h.clima)} : ${h.clima < 30 ? 'explosion sociale' : h.clima < 40 ? 'huelgas' : 'protestas'}`, h.clima < 40 ? 'bad' : '', 'clima']);
  if (h.falta > 1.5e6 * E.cty().N) A.push(['🏠', `Il manque ${nf(h.falta / 1e6, 1)} millions de logements`, '', 'falta']);
  if (h.waitlist > 300000 * E.cty().N) A.push(['🤲', `Liste d’attente dépendance : ${nf(h.waitlist / 1000)} mille`, '', 'waitlist']);
  if (h.deficit > 3) A.push(['⭐', `Les créanciers surveillent : déficit de ${nf(h.deficit, 1)} %`, '', 'deficit']);
  const due = G.balances.filter(b => b.due > G.year && b.due <= G.year + 4).length; if (due) A.push(['📋', `Bilan de ${due} ${due > 1 ? 'propositions' : 'proposition'} au prochain tour`, 'good', null, 'graficos']);
  return A.slice(0, 4);
}
function asideHTML(h) {
  let s = '';
  if (tab === 'presu') return budPrev();
  if (tab === 'decidir' && G.phase === 'topics' && ui.sel && !ui.sel.startsWith('N:')) s += previewCard(h);
  else if (tab === 'decidir' && G.phase === 'topics' && ui.sel) s += `<section class="card prev"><h2>${em('⏸️')} Ne rien toucher</h2><p class="b">${esc(D.TOPIC[G.rt[G.ti]].nt)}</p><p class="muted">Tout reste comme avant. Ta retraite ne change pas avec ce sujet.</p></section>` + meCard(h);
  else s += meCard(h);
  const last = G.chat.slice(-3); const unseen = G.chat.length - (G.chatSeen || 0);
  if (tab !== 'familia') s += `<section class="card"><div class="row sb"><h2>${em('💬')} Famille</h2><button class="pill" data-tab="familia">Voir le chat ▸</button></div>${last.map((m, i) => msgHTML(m, i, i >= last.length - unseen)).join('')}</section>`;
  const al = alerts(h);
  if (al.length && tab !== 'decidir') s += `<section class="card"><h2>${em('🚨')} Alertes</h2>${al.map(a => `<button class="alert ${a[2]}" ${a[3] ? `data-act="sheet" data-k="${a[3]}"` : `data-tab="${a[4] || 'pais'}"`}>${em(a[0])} ${esc(a[1])}</button>`).join('')}</section>`;
  return s;
}
function previewCard(h) {
  const o = D.OPT[ui.sel]; const p = preview(ui.sel); const j = jubNow();
  const rows = [['deficit', '🏦', 'Déficit du pays', 2], ['penGap', '⚖️', 'Déficit retraites', 2], ['u', '👷', 'Chômage', 1], ['E', '🧑‍🏭', 'Personnes au travail', 2], ['shadow', '🕶️', 'Économie souterraine', 1], ['debt', '💳', 'Dette', 0], ['moodP', '👴', 'Moral retraités', 0], ['moodW', '💼', 'Moral travailleurs', 0], ['moodY', '🎒', 'Moral jeunes', 0], ['clima', '🙂', 'Climat social', 0]];
  const cell = (k, d, gU) => { const b = p.b4[k], lo = Math.min(p.l4[k], p.h4[k]), hi = Math.max(p.l4[k], p.h4[k]); const f = v => nf(k === 'E' ? v / 1e6 : v, d), pc = k === 'E' ? ' M' : k === 'u' || k === 'shadow' || k === 'debt' ? '%' : ''; const mid = (lo + hi) / 2; const better = (mid - b) * gU > 0; const same = Math.abs(mid - b) < MET[k].sc / 3 || (f(lo) === f(b) && f(hi) === f(b)); return `<span class="muted">${f(b)}${pc}</span>${ic('arrow-right')}<b class="${same ? '' : better ? 'up' : 'dn'}">${f(lo) === f(hi) ? f(lo) : f(lo) + '–' + f(hi)}${pc}</b>`; };
  const jl = Math.min(p.jl.total, p.jh.total), jh = Math.max(p.jl.total, p.jh.total);
  const paid = G.retired ? j.got : 0, dl = jl - j.total, dh = jh - j.total; const good = (dl + dh) / 2 >= 0;
  const F = D.FAM[o.f];
  return `<section class="card prev" style="border-color:${F.c}"><h2>${em('🔮')} Si tu votes : ${esc(o.ti)}</h2><p class="muted b" style="margin:6px 0 0">Prévision pour ${p.y4} · fourchette selon l’exécution. Déficits en % du PIB</p>
   ${rows.map(r => `<div class="prow" ${metTip(r[0], '')}>${em(r[1])}<span class="b">${r[2]}</span>${cell(r[0], r[3], MET[r[0]].g)}</div>`).join('')}
   ${lifeDelta(p)}
   ${p.zero.length ? `<div class="alert bad">${em('🔒')} Peut mettre à zéro le moral : ${listTxt(p.zero.map(g => g.los))}. Ils se braqueraient</div>` : ''}</section>
   <section class="me-card"><div class="row"><span class="av em">${G.av}</span><h2 style="font-size:25px">${G.retired ? 'Ce qu’il te reste à toucher' : 'Ta retraite'}</h2></div>
   ${G.retired ? `<div style="margin-top:8px;color:#C9CEDD;font-weight:700">${em('💰')} Déjà touché : ${eur(j.got)}. Cela ne change pas</div>` : ''}<div style="margin-top:14px;text-decoration:line-through;color:#C9CEDD;font-size:20px">${eur(j.total - paid)}</div>
   <div class="big" style="font-size:36px;margin-top:4px">${eur(jl - paid) === eur(jh - paid) ? eur(jl - paid) : nf(Math.round((jl - paid) / 1000) * 1000) + '–' + eur(jh - paid)}</div>
   <div class="b" style="color:${Math.max(Math.abs(dl), Math.abs(dh)) < 500 ? '#C9CEDD' : good ? '#7FE0B0' : '#FF9A88'};font-size:18px">${em(Math.max(Math.abs(dl), Math.abs(dh)) < 500 ? '➖' : good ? '📈' : '📉')} ${Math.abs(dh - dl) < 1000 ? sg(Math.round(dl / 1000) * 1000, 0) : sg(Math.round(dl / 1000) * 1000, 0) + ' à ' + sg(Math.round(dh / 1000) * 1000, 0)} € au total</div>
   <div class="nota" ${tip('Ta note', 'De combien ta note changerait dans 4 ans : retraite, pays et bonheur. Les effets lents se voient plus tard', '')}><b>🏅 Note</b><b class="f" style="font-size:24px;color:${Math.max(...p.ds.map(Math.abs)) < 0.1 ? '#C9CEDD' : p.ds[0] + p.ds[1] > 0 ? '#7FE0B0' : '#FF9A88'}">${sg(p.ds[0], 1) === sg(p.ds[1], 1) ? sg(p.ds[0], 1) : sg(p.ds[0], 1) + ' à ' + sg(p.ds[1], 1)} pts</b></div></section>`;
}

// ----- Mi vida -----
const EDUN = { eso: ['📘', 'Le bac, puis au travail', 'Baccalauréat'], fp: ['🛠️', 'Formation pro', 'Formation pro'], uni: ['🎓', 'Études universitaires', 'Études'] };
const JOBN = { emp: ['🏢', 'Emploi dans une entreprise', 'dans une entreprise'], fun: ['🏛️', 'Concours de fonctionnaire', 'poste de fonctionnaire'], aut: ['🧰', 'Travailler à ton compte', 'à ton compte'] };
const mhip = n => nf(n) + ' mois';
const mes = x => nf(Math.round(x / 12)) + ' €';
const lifeRow = (j, y) => j && j.life ? j.life.rows.find(r => r.y === y) : null;
const lifeHas = k => (G.me || []).some(e => e.k === k);
function lifeNeed() { // qué toca decidir al empezar la ronda
  if (G.retired || G.dead) return ''; const a = G.year - G.birth;
  if (!lifeHas('edu')) return a >= 16 ? 'edu' : '';
  if (!lifeHas('job')) return E.EDU[G.me.find(e => e.k === 'edu').v].at <= a + 3 ? 'job' : '';
  return '';
}
function lifeSit(y) {
  const l = jubNow().life, r = l.rows.find(x => x.y === y), a = y - G.birth;
  if (!r) return a < 18 ? 'au lycée' : !lifeHas('edu') ? 'en études' : l.edu === 'uni' ? 'à l’université' : 'en formation pro';
  if (r.st === 'opo') return 'prépare un concours';
  return r.st === 'est' ? 'travaille et étudie' : { emp: 'travaille dans une entreprise', fun: 'travaille dans l’administration', aut: ((jubNow().cash || { rows: [] }).rows.find(x => x.y === y) || {}).K > 0 ? 'travaille dans son affaire' : 'travaille à son compte' }[r.job];
}
function lifePill(j) {
  if (!j.life || G.retired) return ''; const r = lifeRow(j, G.year);
  return `<button class="wallet" data-tab="vida" ${tip('Ton salaire', r ? 'Ce qui arrive à ta banque chaque mois, en 12 versements' : 'Tu ne travailles pas encore', 'Appuie pour voir ta fiche de paie')}>${em('👛')}<b>${r ? mes(r.net) + ' par mois' : 'Pas encore de salaire'}</b><span>${j.life.got ? 'Gagné : ' + eur(j.life.got) : cap(lifeSit(G.year))}</span></button>`;
}
// Cuánto cambiaría tu sueldo con una propuesta
function lifeDelta(p, pop) {
  const j = jubNow(); if (!j.life || G.retired) return '';
  let y = p.y4, b = lifeRow(j, y); if (!b || !b.net) { b = j.life.rows.find(r => r.y > y && r.net > 0); if (!b) return ''; y = b.y; }
  const d = [p.jl, p.jh].map(x => (lifeRow(x, y) || b).net - b.net).sort((m, n) => m - n).map(x => Math.round(x / 12));
  const t = d[0] === d[1] ? sg(d[0], 0) : sg(d[0], 0) + ' à ' + sg(d[1], 0), z = !d[0] && !d[1]; let hs = '';
  const cr = (x, q) => x.cash && x.cash.rows.find(r => r.y === q), hb = cr(j, y), hd = hb ? [p.jl, p.jh].map(x => Math.round(((cr(x, y) || hb).hc - hb.hc) / 12)).sort((m, n) => m - n) : [0, 0];
  if (!pop && Math.max(Math.abs(hd[0]), Math.abs(hd[1])) >= 3) hs = `<div class="prow" ${tip('Ton logement en ' + y, 'Ce que tu paies par mois pour lui', mes(hb.hc) + ' sans cette proposition')}>${em('🏠')}<span class="b">Ton logement</span><span class="muted">${mes(hb.hc)}</span><span></span><b class="${hd[0] + hd[1] < 0 ? 'up' : 'dn'}">${hd[0] === hd[1] ? sg(hd[0], 0) : sg(hd[0], 0) + ' à ' + sg(hd[1], 0)} €</b></div>`;
  if (pop) return `<span>${em('👛')} Ton salaire net : ${z ? 'ne change pas' : toned(t + ' €/mois', d[0], d[1])} · en ${y}</span>`;
  return `<div class="prow" ${tip('Ton salaire net en ' + y, 'Ce qui arriverait à ta banque chaque mois, après impôts et cotisations', mes(b.net) + ' sans cette proposition')}>${em('👛')}<span class="b">Ton salaire${y !== p.y4 ? ' en ' + y : ''}</span><span class="muted">${mes(b.net)}</span><span></span><b class="${z ? '' : d[0] + d[1] > 0 ? 'up' : 'dn'}">${z ? SAME : t + ' €'}</b></div>${hs}`;
}
function lifeNews(y0, y1) {
  const l = jubNow().life; if (!l) return null;
  const R = l.rows.filter(r => r.y >= y0 && r.y < y1), net = R.reduce((s, r) => s + r.net, 0), paro = R.filter(r => r.st === 'paro').length, n = l.log.filter(e => e[0] > y0 && e[0] <= y1);
  if (!R.length && !n.length && !IVS.some(t => potRows(jubNow().cash.rows, t, y0).length) && !invRes(jubNow().cash.rows, y0) && !jubNow().cash.rows.some(q => q.bet && q.y >= y0 && q.y < y1)) return null;
  const ev = n.map(e => ({ start: 'tu commences à travailler', opo: 'tu prépares un concours', plaza: 'tu réussis le concours !', job: 'tu changes de travail', est: 'tu reprends tes études', title: 'tu finis tes études' }[e[1]]));
  const cs = jubNow().cash, bad = cs.rows.find(q => q.y > y0 && q.y <= y1 && q.forced); if (bad) ev.push(bad.forced === 'piso' ? 'tu vends un appart à cause des dettes' : bad.forced === 'empresa' ? 'tu perds ton entreprise à cause des dettes' : bad.forced === 'venta' ? 'tu dois vendre ton logement à cause des dettes' : 'tu déménages pour moins cher, faute de moyens');
  const HR = cs.rows.filter(q => q.y > y0 && q.y <= y1), hs = HR.reduce((s, q) => s + q.her, 0), ht = HR.reduce((s, q) => s + q.herTax, 0), fn = cs.rows.filter(q => q.y >= y0 && q.y < y1).reduce((s, q) => s + q.fine, 0);
  if (hs) ev.push('un de tes parents meurt : tu hérites de ' + eur(hs) + (ht >= 500 ? ' et tu paies ' + eur(ht) + ' de droits de succession' : ' presque sans impôts'));
  if (fn) ev.push('le fisc t’attrape et tu paies ' + eur(fn));
  for (const q of cs.rows) if (q.bet && q.y >= y0 && q.y < y1) ev.push(betSay(q.bet));
  const s0 = cs.rows.find(q => q.y === y0 - 1), s1 = cs.last, kk = hNow().wage / E.W26; if (s1 && s1.K && E.stageOf(s1.K / kk)[0] > (s0 ? E.stageOf(s0.K / kk)[0] : 0)) ev.push('ton entreprise passe au niveau : ' + E.stageOf(s1.K / kk)[2]);
  const iv = invRes(cs.rows, y0); const nk = cs.kids.filter(b => b > y0 && b <= y1).length; if (nk) ev.push('tu as un enfant !');
  return { ic: 'briefcase', t: 'Ta vie : ' + (ev.length ? ev.join(' et ') : paro ? (paro === 1 ? 'un an' : paro + ' ans') + ' au chômage' : y1 - y0 === 4 ? 'quatre ans de travail' : y1 - y0 === 1 ? 'un an de travail' : (y1 - y0) + ' ans de travail'), s: (net ? 'Tu as gagné ' + eur(net) + ' net pendant ce temps' : G.retired ? 'Tu vis de ta retraite' : 'Toujours pas de salaire') + (ev.length && paro ? ', à ' + (paro === 1 ? 'un an' : paro + ' ans') + ' au chômage' : '') + '. Épargne : ' + eur(cs.sav) + (iv ? '. Avec ' + INVN[iv.inv][1] + ' ' + (iv.e < 0 ? 'tu as perdu ' : 'tu as gagné ') + eur(Math.abs(iv.e)) : '') + IVS.map(t => { const L = cs.rows.filter(q => q.y >= y0 && q.y < y1 && q.p0[t] > 0), e = L.reduce((a, q) => a + q.pr[t], 0); return L.length ? '. Avec ' + INVN[t][1] + ' ' + (e < 0 ? 'tu as perdu ' : 'tu as gagné ') + eur(Math.abs(e)) : ''; }).join(''), good: cs.sav >= 0 && !bad ? 1 : 0, bad: cs.sav < 0 || bad ? 1 : 0 };
}
function lifeOpts(k) { // tres caminos con sus cifras, calculadas con la partida de ahora
  return cache('lo_' + k, () => (k === 'edu' ? ['eso', 'fp', 'uni'] : ['emp', 'fun', 'aut']).map(v => {
    const j = E.retirement(base({ decisions: G.decisions, me: [...(G.me || []), { y: G.year, k, v }] })), l = j.life, r = l.rows.find(x => x.a >= 40) || l.rows.at(-1);
    return { v, net: r.net, pen: j.pen, tot: l.total, start: l.start - G.birth, pu: r.pu || 0, first: l.rows.find(x => x.net > 0) };
  }));
}
function lifeAskHTML() {
  const k = lifeNeed(), edu = k === 'edu', L = lifeOpts(k), a = G.year - G.birth;
  const T = { eso: 'Tu gagnes ta vie plus tôt, avec le salaire le plus bas et plus de risque de chômage.', fp: 'Deux ans d’études et un métier recherché.', uni: 'Quatre ans sans gagner. Ensuite, le salaire le plus haut et moins de chômage.',
    emp: 'Tu commences tout de suite. Si le pays va mal, tu peux perdre ton emploi.', fun: 'De 1 à 3 ans d’études sans salaire ; plus s’il y a des coupes. Ensuite pas de chômage, mais les coupes de l’État baissent ton salaire.', aut: 'Ça peut très bien ou très mal aller : tu le sauras avec les années. Tu paies toute la cotisation et, si c’est le minimum, ta retraite sera basse.' };
  const row = (e, l, v, t) => `<span class="lr" ${tip(l, t, '')}>${em(e)} ${l}<b>${v}</b></span>`;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="lt"><div class="modal narrow"><small class="b muted" style="font-size:15px">TA VIE · ${G.year} · ${a} ANS</small>
   <h1 id="lt" style="font-size:34px;margin:6px 0">${edu ? '🎒 Que vas-tu étudier ?' : '💼 Quel travail vas-tu faire ?'}</h1><p class="muted b" style="margin:0">Chiffres moyens avec les lois d’aujourd’hui, en euros d’aujourd’hui. Tes votes les changeront${edu ? '' : ', et tu pourras changer de travail plus tard'}.</p>
   <div class="dopts">${L.map((o, i) => { const N = (edu ? EDUN : JOBN)[o.v]; return `<button class="dopt" style="--i:${i}" data-life="${o.v}"><span>${em(N[0])} ${N[1]}</span><small class="lx">${T[o.v]}</small>
     ${edu ? row('🎂', 'Tu commences à (ans)', o.start, 'Âge où tu commences à travailler') : row('🥇', 'Premier salaire', mes(o.first.net), 'Net par mois, en ' + o.first.y)}${row('👛', 'À 40 ans', mes(o.net) + '/mois', 'Salaire net par mois, en 12 versements')}${row('👷', 'Risque de chômage', o.pu ? nf(o.pu * 100) + ' %' : 'aucune', 'Probabilité d’être au chômage chaque année, à 40 ans')}${row('🏖️', 'Retraite', nf(o.pen) + ' €/mois', 'Ta première retraite, en 14 versements')}</button>`; }).join('')}</div></div></div>`;
}
function lifePick(v) {
  const k = lifeNeed(); if (!k) return; G.me = [...(G.me || []), { y: G.year, k, v }]; C = {}; FX.sfx('select');
  if (!lifeNeed()) G.phase = 'dilemma'; save(); render();
}
const lifeCan = () => !G.retired && !G.dead && lifeHas('job') && G.phase === 'topics' && G.lifeY !== G.year && !!lifeRow(jubNow(), G.year) && lifeRow(jubNow(), G.year).st !== 'opo' && lifeRow(jubNow(), G.year).st !== 'est' && !jubNow().life.opo;
function lifeChange(s) {
  if (!lifeCan()) return; const [k, v] = s.split(':'); G.me = [...G.me, { y: G.year, k, v }]; G.lifeY = G.year; C = {}; FX.sfx('stamp'); const au = k === 'job' && v === 'aut'; FX.toast(em(k === 'edu' ? EDUN[v][0] : JOBN[v][0]) + ' C’est fait : tu commences en ' + (G.year + 1) + (au && !(cashNow() || {}).K ? '. Tu peux déjà monter ton affaire' : '')); save(); render(); if (au && $('#sp-neg')) $('#sp-neg').scrollIntoView({ block: 'start' });
}
// Gastar tu dinero
const HOMEN = { fam: ['👪', 'Chez tes parents', 'Pas cher, mais sans enfants'], hab: ['🛏️', 'Chambre louée', 'Sans enfants'], a2: ['🏢', 'Louer un petit appart', '60 m² en couple. Jusqu’à 1 enfant'], a3: ['🏠', 'Louer un grand appart', '90 m² en couple. Jusqu’à 3 enfants'], c2: ['🔑', 'Acheter un petit appart', '60 m² en couple. Jusqu’à 1 enfant'], c3: ['🏡', 'Acheter un grand appart', '90 m² en couple. Jusqu’à 3 enfants'] };
const STYN = { aus: ['🥫', 'Économe', 'Le strict nécessaire. Tu épargnes plus'], nor: ['🛒', 'Normal', 'Ce que dépense une personne moyenne'], gen: ['✈️', 'Avec des plaisirs', 'Voyages, restos et loisirs'] };
const myEv = k => (G.me || []).filter(e => e.k === k);
const evNow = k => (G.me || []).find(e => e.k === k && e.y === G.year);
const spOn = () => !!G.me && lifeHas('job') && !G.dead && G.phase === 'topics' && !!cashNow();
const cashNow = () => { const j = jubNow(); return j.cash ? j.cash.rows.find(x => x.y === G.year) : null; };
const spNudge = () => { if (!spOn()) return false; const c = cashNow(); return (G.year - G.birth >= 24 && !myEv('home').length && !G.retired) || c.sav < 0; };
function spInfo() { // qué puedes pagar hoy
  return cache('spinfo', () => { const j = jubNow(), h = hNow(), c = cashNow(), k = h.wage / E.W26, on = E.lawOn(j.run.eff, G.year), a = G.year - G.birth, q = {}; for (const v in E.HOME) q[v] = E.homeQuote(h, v, a, on);
    const nx = j.cash.rows.find(x => x.y === G.year + 1), pend = nx && (G.me || []).some(e => e.y === G.year) ? nx.one + nx.her - nx.herTax : 0; // lo que ya has comprometido en esta ronda
    return { k1: ((j.H || [])[G.year + 1 - Y0] || h).wage / E.W26, put: c.p0.reduce((x, y) => x + y, 0), sav: j.cash.sav - pend - (c.p0.reduce((x, y) => x + y, 0)), raw: j.cash.sav, pend, c, k, q, a, team: E.staff(h, on, 1.1), row: lifeRow(j, G.year) }; });
}
function spend(s) {
  if (!spOn()) return; let [k, v, c] = s.split(':'); if (k === 'madd') { const o = evNow('mag'); v = +v + (o && o.v > 0 ? o.v : 0); k = 'mag'; } const ia = /^ia([1-8])$/.exec(k); if (ia) { k = 'i' + ia[1]; const o = evNow(k); v = +v + (o && o.v > 0 ? o.v : 0); } const was = evNow(k); // « madd » e « ia » suma a lo ya invertido en esta ronda
  if (v === 'undo') G.me = G.me.filter(e => e !== was); else { if (was) G.me = G.me.filter(e => e !== was); G.me = [...G.me, Object.assign({ y: G.year, k, v: isNaN(+v) ? v : +v }, c ? { c: 1 } : null)]; if (k === 'home') G.me = G.me.filter(e => !(e.k === 'amo' && e.y === G.year)); }
  const mg = evNow('mag'), tot = x => myEv(x).reduce((a, e) => a + e.v, 0); // sin local o sin nadie contratado no hay empresa en la que invertir
  if ((k === 'biz' || k === 'emp' || k === 'neg') && mg && mg.v > 0 && !(cashNow() || {}).K && !evNow('neg') && (tot('biz') < 2 || tot('emp') < 1)) G.me = G.me.filter(e => e !== mg);
  C = {}; FX.sfx(v === 'undo' ? 'select' : 'stamp'); if (v !== 'undo') FX.toast({ kid: em('👶') + ' Vous allez avoir un enfant ! Naissance en ' + (G.year + 1), home: em('🔑') + ' Tu déménages en ' + (G.year + 1) + (c ? ', logement déjà payé' : ''), amo: em('🎉') + ' Tu rembourses tout le prêt', bet: em('🎲') + ' Tu mises l’entreprise. Réponse en ' + (G.year + 3), mag: +v < 0 ? em('💰') + ' Tu vends une part de ton entreprise' : em('🏭') + ' Tu investis dans ton entreprise', p2: +v < 0 ? em('💰') + ' Tu vends un appart' : em('🏘️') + ' Tu achètes un appart à louer', emp: +v < 0 ? em('👋') + ' Tu licencies ' + (+v < -1 ? -v + ' personnes' : 'une personne') : em('🤝') + ' Tu embauches ' + (+v > 1 ? v + ' personnes' : 'une personne'), neg: em('🏪') + ' Tu ouvres ton affaire en ' + (G.year + 1), inv: em('🚪') + ' Tu sors du placement' }[k] || (/^i[1-8]$/.test(k) ? (+v < 0 ? em('🚪') + ' Tu retires ton argent : ' : em('📈') + ' Tu investis : ') + INVN[+k[1]][1] : '') || em('✅') + ' C’est fait : dès ' + (G.year + 1));
  save(); const m = scr(), t = m ? m.scrollTop : 0; render(); if (scr()) scr().scrollTop = t;
}
function cashHTML(j, r) {
  const c = cashNow(), z = r.cash && r.cash.rows.find(x => x.y === G.year); if (!c || !z) return '';
  const L = (e, t, a, b, s, d) => { const x = Math.round((a - b) / 12), g = s ? -x : x; return `<div class="lrow" ${tip(t, d, '')}>${em(e)}<span>${t}</span><b>${s}${mes(a)}</b><small class="${!x ? 'muted' : g > 0 ? 'up' : 'dn'}">${!x ? '=' : sg(x, 0) + ' €'}</small></div>`; };
  const inc = lifeRow(j, G.year), I = inc ? inc.net : c.inc, zi = lifeRow(r, G.year), Z = zi ? zi.net : z.inc, sum = x => x.gen + x.hc + x.kc + x.carC + x.domC + x.segC + x.cc - x.fl - x.div, left = (inc ? c.self ? I * 0.9 : I : c.inc) - sum(c), zl = (zi ? z.self ? Z * 0.9 : Z : z.inc) - sum(z);
  return `<section class="card"><div class="row sb"><h2>${em('🧮')} Ton mois : ce qui entre et ce qui sort</h2><small class="muted b">à droite, ce que tes votes changent</small></div>
   ${L('👛', G.retired ? 'Retraite nette' : 'Salaire net', I, Z, '', 'Réparti sur 12 mois')}${L(STYN[c.st][0], 'Dépenses du quotidien', c.gen, z.gen, '−', 'Nourriture, vêtements, transport et loisirs. Rythme : ' + lo(STYN[c.st][1]) + (c.st !== c.style ? ', car tu es dans le rouge' : ''))}${L(HOMEN[c.home][0], (c.hip ? 'Prêt et factures, il reste ' + mhip(c.hm) : HOMEN[c.home][1]), c.hc, z.hc, '−', c.home === 'fam' ? 'Ce que tu donnes à la maison' : E.HOME[c.home].own ? 'Ta moitié du prêt, électricité, charges et impôts' : 'Ta part du loyer et des factures')}${c.small ? L('👶', c.small === 1 ? 'Un enfant' : c.small + ' hijos', c.kc, z.kc, '−', 'Ta moitié du coût pour les élever, jusqu’à 22 ans') : ''}${c.car ? L(c.car === 1 ? '🚗' : '🔌', c.car === 1 ? 'Voiture à essence' : 'Voiture électrique', c.carC, z.carC, '−', 'Assurance, garage et ' + (c.car === 1 ? 'gasolina' : 'luz') + '. Varie avec l’énergie') : ''}${c.dom ? L('🧹', 'Aide ménagère', c.domC, z.domC, '−', 'Ta moitié. Change avec le salaire minimum') : ''}${c.seg ? L('🩺', 'Assurance santé', c.segC, z.segC, '−', 'Plus chère avec l’âge') : ''}${c.cc || z.cc ? L('🤲', c.need === 'tu' ? 'Tes soins' : 'Soins de tes parents', c.cc, z.cc, '−', c.plaza ? 'Avec une place publique : tu en paies une partie' : 'Sans place publique : tu paies la maison de retraite') : ''}${c.nf2 ? L('🏘️', (c.nf2 === 1 ? 'Appart loué' : c.nf2 + ' apparts loués') + (c.fm.length ? ': reste ' + c.fm.map(n => nf(n)).join(' et ') + ' mois de prêt' : ''), c.fl, z.fl, '', 'Ce qu’on te paie moins prêt et frais') : ''}${c.div || z.div ? L('🏭', 'Ton entreprise te verse', c.div, z.div, '', '2 % de sa valeur, chaque année') : ''}
   ${c.self ? `<div class="alert">${em('🤲')} Tes parents ont besoin d’aide et il n’y a pas de place publique. Tu t’en occupes : tu travailles moins et gagnes 10 % de moins.</div>` : c.need === 'tu' && !c.plaza && !c.cui ? `<div class="alert bad">${em('🤲')} Tu as besoin de soins et tu es sur liste d’attente.</div>` : ''}
   <div class="lrow tot">${em(left >= 0 ? '🐷' : '🆘')}<span>${left >= 0 ? 'Il te reste' : 'Il te manque'}</span><b style="${left < 0 ? 'color:var(--mal)' : ''}">${mes(Math.abs(left))}</b><small class="${Math.abs(left - zl) < 6 ? 'muted' : left > zl ? 'up' : 'dn'}">${Math.abs(left - zl) < 6 ? '=' : sg(Math.round((left - zl) / 12), 0) + ' €'}</small></div>
   ${j.cash.sav < 0 ? `<div class="alert bad">${em('🆘')} Tu dois ${eur(-j.cash.sav)}. Tu vis avec le strict minimum et paies 7 % d’intérêts. Si la dette grandit, tu devras prendre moins cher.</div>` : ''}</section>`;
}
function rentaHTML(j, r) { // la declaración del último año
  const f = x => x && x.cash && x.cash.rows.find(q => q.y === G.year - 1), c = f(j), z = f(r); if (!c || !z || !c.decl || (!c.decl.held && !c.decl.res)) return '';
  const d = c.decl, e = z.decl, res = d.res - c.hid, rz = e.res - z.hid, k = hNow().wage / E.W26, y = v => nf(Math.round(v)) + ' €';
  const L = (i, t, a, b, s, tx) => `<div class="lrow" ${tip(t, tx, '')}>${em(i)}<span>${t}</span><b>${s}${y(a)}</b><small class="${Math.abs(a - b) < 5 ? 'muted' : (a - b) * (s ? 1 : -1) > 0 ? 'up' : 'dn'}">${Math.abs(a - b) < 5 ? '=' : sg(Math.round(a - b), 0) + ' €'}</small></div>`;
  const has = c.nf2 || (lifeRow(j, G.year) || {}).job === 'aut', ev = evNow('fis'), can = spOn();
  return `<section class="card"><div class="row sb"><h2>${em('📝')} Déclaration de revenus ${G.year - 1}</h2><small class="muted b">à droite, ce que tes votes changent</small></div>
   ${L('💼', G.retired ? 'Impôt sur ta retraite' : 'Impôt sur ton travail', d.work, e.work, '', 'Impôt sur le revenu de l’année')}${d.rTax || e.rTax ? L('🏘️', 'Sur tes loyers', d.rTax, e.rTax, '', 'La moitié de ce que tu gagnes en louant n’est pas imposée') : ''}${d.sTax || e.sTax ? L('📈', 'Sur ton épargne et ton entreprise', d.sTax, e.sTax, '', 'De 19 % à 30 % de ce que tu as gagné') : ''}${d.kid ? L('👶', 'Réduction pour enfants', d.kid, e.kid, '−', 'Ta moitié de l’abattement pour enfants') : ''}${c.hid ? L('🙈', 'Ce que tu as caché', c.hid, z.hid, '−', 'En cas de contrôle, tu paies le double') : ''}${L('🏦', 'Déjà prélevé', d.held, e.held, '−', 'Ce que l’entreprise et la banque ont déjà payé pour toi')}
   <div class="lrow tot">${em(res <= 0 ? '🎉' : '💸')}<span>${Math.abs(res) < 1 ? 'Rien à payer, rien à rendre' : res < 0 ? 'Le fisc te rend' : 'Tu dois payer'}</span><b style="${res > 0 ? 'color:var(--mal)' : ''}">${y(Math.abs(res))}</b><small></small></div>
   ${c.fine > 0 ? `<div class="alert bad">${em('🕵️')} Contrôle : le fisc te réclame ${eur(c.fine)}, montant caché et amende compris.</div>` : ''}
   ${has && can ? `<div class="lch sp" style="margin-top:12px">${[[0, '✅', 'Tout déclarer', 'Tu dors tranquille'], [1, '🙈', 'En cacher une partie', 'Tu paies moins. Chaque année, il y a ' + nf(c.pi * 100) + ' % de risque de contrôle, et l’amende est le double']].map(o => { const on = c.fis === o[0] && !ev, p = ev && ev.v === o[0]; return `<button data-sp="${p ? 'fis:undo' : 'fis:' + o[0]}" class="${on ? 'on' : p ? 'pend' : ''}" ${on ? 'disabled' : ''}>${em(o[1])}<b>${o[2]}</b><small>${o[3]}</small><i>${on ? 'Maintenant' : p ? 'Dès ' + (G.year + 1) + ' · annuler' : ''}</i></button>`; }).join('')}</div>` : ''}</section>`;
}
const BETN = { ext: ['🌍', 'Aller à l’étranger', 'Tu ouvres dans la moitié du monde'], ia: ['🤖', 'Miser sur les robots et l’intelligence artificielle', 'Tu manges le marché ou il te mange'], coh: ['🚀', 'Construire des fusées', 'Une folie. C’est le chemin vers le sommet'] };
const rich = (K, k) => { if (K < 1e5 * k) return ''; const f = v => { const r = v * k / K; return r <= 1 ? '✅ dépassé' : 'il faut la multiplier par ' + nf(r, r < 10 ? 1 : 0); }; return `<p class="small muted b" style="margin:10px 0 0">${em('👑')} ${E.cty().es ? 'Amancio Ortega, le plus riche d’Espagne' : 'La plus grande fortune d’Espagne, comme repère'} (en ${G.year}, ce serait ${eur(1.252e11 * k)}) : ${f(1.252e11)}<br>${em('🚀')} Elon Musk, le plus riche du monde (en ${G.year}, ce serait ${eur(8.8e11 * k)}) : ${f(8.8e11)}</p>`; };
const betSay = b => (b.m < 1 ? 'ton pari : ' : 'pari gagné : ') + { ext: 'aller à l’étranger', ia: 'les robots', coh: 'les fusées' }[b.v] + (b.m < 1 ? ' échoue et l’entreprise perd ' + nf((1 - b.m) * 100) + ' %' : ' et l’entreprise se multiplie par ' + nf(b.m, b.m % 1 ? 1 : 0) + '!');
const betOpen = () => (G.me || []).find(e => e.k === 'bet' && e.y < G.year && e.y + 3 >= G.year); // aún sin resultado
function stageHTML(j, I) {
  const c = I.c, K = j.cash.K, x = K / I.k, st = E.stageOf(x), i = E.STAGE.indexOf(st), nx = E.STAGE[i + 1], gp = j.cash.last ? j.cash.last.g : 0;
  return `<div class="mag"><span class="em">${st[1]}</span><div><small>Niveau de ton entreprise</small><b>${TX(st[2])}</b><div class="magb"><i style="width:${nx ? Math.max(3, Math.min(100, (Math.log10(Math.max(1e3, x)) - Math.log10(Math.max(1e3, st[0]))) / (Math.log10(nx[0]) - Math.log10(Math.max(1e3, st[0]))) * 100)) : 100}%"></i></div><small>${nx ? 'Suivant : ' + TX(nx[2]) + ', à ' + eur(nx[0] * I.k) : 'Il n’y a personne au-dessus'}</small></div><div><b>${eur(K)}</b><small class="${gp >= 0 ? 'up' : 'dn'}">${K ? 'Dernière année : ' + sg(gp * 100, 0) + ' %' : 'Commence cette année'}</small></div></div><p class="small muted b" style="margin:10px 0 0">${em('💶')} Tu as mis ${eur(j.cash.kin)} et elle vaut maintenant ${eur(K)} : ${toned((K >= j.cash.kin ? '+' : '−') + eur(Math.abs(K - j.cash.kin)), K - j.cash.kin, K - j.cash.kin)}. ${I.row && I.row.job === 'aut' ? 'C’est toi qui la diriges.' : 'Un gérant la dirige : elle croît de 3 points de moins par an que si c’était toi.'}</p>${rich(K, I.k)}`;
}
const INVN = [['🏦', 'le compte en banque'], ['🧺', 'le fonds tranquille'], ['📈', 'la Bourse'], ['🎰', 'les cryptomonnaies'], ['🧾', 'la dette à un an'], ['🏛️', 'la dette du pays'], ['🐂', 'la Bourse du pays'], ['🗽', 'le S&amp;P 500'], ['🪙', 'bitcoin']];
const IVS = [1, 2, 3, 4, 5, 6, 7, 8];
function invRes(rows, from = 0) { // qué han hecho tus ahorros, año a año, desde que están donde están ahora (o desde un año)
  const P = rows.filter(r => r.y < G.year), L = P.at(-1); if (!L || !L.inv) return null; const out = [];
  for (let i = P.length - 1; i > 0 && P[i].inv === L.inv && P[i].y >= from; i--) if (P[i - 1].sav > 0) out.unshift({ y: P[i].y, r: P[i].ir, e: P[i].ret });
  return out.length ? { inv: L.inv, L: out, e: out.reduce((s, x) => s + x.e, 0), x: out.reduce((s, x) => s * (1 + x.r), 1) - 1 } : null;
}
function potRows(rows, t, from = 0) { // años que llevas en una inversión con cantidad propia
  const P = rows.filter(r => r.y < G.year && r.y >= from), out = []; for (let i = P.length - 1; i >= 0 && P[i].p0[t] > 0; i--) out.unshift({ y: P[i].y, r: P[i].pq[t], e: P[i].pr[t] }); return out;
}
function invHTML(j, B) {
  const cl = v => v > 0 ? 'up' : v < 0 ? 'dn' : '', pc = v => sg(v * 100, 0) + ' %', E_ = v => (v > 0 ? '+' : v < 0 ? '−' : '') + eur(Math.abs(v)), O = invRes(j.cash.rows), l = j.cash.last;
  const box = (t, L, put, val, btn) => { const N = INVN[t], z = L.at(-1), d = val - put; return `<div class="invr"><div class="row sb"><b>${em(N[0])} Ton argent : ${N[1]}</b><span>depuis ${L.length ? L[0].y : G.year}</span></div>
   <div class="ir2 ir3"><div><small>Tu as investi</small><b>${eur(put)}</b></div><div><small>Vaut maintenant</small><b>${eur(val)}</b></div><div><small>${d < 0 ? 'Tu perds' : 'Tu gagnes'}</small><b class="${cl(d)}">${E_(d)}</b><span class="${cl(d)}">${put > 0 ? pc(d / put) : ''}</span></div></div>
   ${z ? `<div class="iry">${L.slice(-10).map(x => `<span class="${cl(x.r)}" ${tip('Année ' + x.y, 'Ce qu’a fait ton placement cette année-là', E_(x.e))}><small>${x.y}</small><b>${pc(x.r)}</b></span>`).join('')}</div>` : ''}<div class="lch sp" style="margin-top:12px">${btn}</div></div>`; };
  let o = ''; if (l && l.inv && O) { const v = Math.max(0, j.cash.sav - j.cash.pt.reduce((x, y) => x + y, 0)); o += box(l.inv, O.L, Math.max(0, v - O.e), v, B('inv:0:1', '🚪', 'Sortir du placement', 'Tout revient sur ton compte', { p: 'Tu retires ' + eur(v), pd: 'Retiré aujourd’hui' })); }
  for (const t of IVS) { const v = j.cash.pt[t]; if (v < 1) continue; const ex = evNow('i' + t), no = ex && ex.v > 0 ? 'D’abord, annule ce que tu as investi aujourd’hui' : '';
    o += box(t, potRows(j.cash.rows, t), j.cash.pn[t], v, B('i' + t + ':-1', '🚪', 'Sortir du placement', 'Tout revient sur ton compte', { p: 'Tu retires ' + eur(v), pd: 'Retiré aujourd’hui', no }) + B('i' + t + ':-0.5', '✂️', 'Retirer la moitié', 'Le reste demeure placé', { p: 'Tu retires ' + eur(v / 2), pd: 'Retiré aujourd’hui', no })); }
  return o + '<p class="small muted b" style="margin:10px 0 0">Chaque année, ça monte ou baisse au hasard, avec des moyennes proches de la réalité et sans l’inflation. Le passé n’assure pas l’avenir. Les impôts se paient chaque année dans la déclaration, donc sortir ne coûte rien.</p>';
}
function spendHTML(j, q) {
  if (!G.me || !lifeHas('job') || !cashNow()) return ''; if (!spOn()) return `<section class="card"><h2>${em('💸')} Dépenser ton argent</h2><p class="muted b" style="margin:4px 0 0">Tu pourras le faire au moment de voter.</p></section>`;
  const I = spInfo(), c = I.c, inc = (q ? q.net : c.inc), cost = (x) => eur(x * I.k);
  const B = (key, e, t, s, o = {}) => { const [k] = key.split(':'), sel = o.sel, ev = evNow(k), mine = ev && key === k + ':' + ev.v + (ev.c ? ':1' : ''); return `<button data-sp="${mine ? k + ':undo' : key}" class="${sel ? 'on' : mine ? 'pend' : o.no ? 'no' : ''}" ${o.no && !mine ? `data-why="${esc(o.no)}" aria-disabled="true"` : ''} ${sel ? 'disabled' : ''}>${em(e)}<b>${t}</b><small>${s}</small><i>${sel ? 'Maintenant' : mine ? (o.pd || 'Dès ' + (G.year + 1)) + ' · annuler' : o.no ? em('🔒') + ' ' + o.no : o.p || ''}</i></button>`; };
  const ph = evNow('home'), hQ = ph && E.HOME[ph.v].own ? I.q[ph.v] : null, have = I.sav + (ph ? (hQ ? (ph.c ? hQ.price * 1.1 : hQ.entry) : 0) : (c.own || 0) * 0.95); // dinero para una casa, contando la que vendes
  const homes = Object.keys(HOMEN).map(v => { const x = I.q[v], own = E.HOME[v].own; let no = '', p = '';
    if (own) { p = 'Apport ' + eur(x.entry) + ' · ' + mes(x.pay + x.bills) + '/mois pendant ' + mhip(x.n * 12); if (I.a > 65) no = 'La banque ne te prête plus'; else if (have < x.entry) no = 'Il te manque ' + eur(x.entry - have) + ' d’apport'; else if (x.pay > inc * 0.35) no = 'La mensualité dépasse 35 % de ton salaire'; }
    else p = mes(x.cost) + '/mois'; if (!no && c.small > E.HOME[v].k) no = 'Vous ne tenez pas tous'; if (!no && v === 'fam' && I.a > 40) no = 'Tu n’as plus l’âge'; if (!no && v !== 'fam' && !inc) no = 'Impossible sans salaire';
    return B('home:' + v, HOMEN[v][0], HOMEN[v][1], HOMEN[v][2] + (c.home === v && own ? (c.hm ? '. Il te reste ' + mhip(c.hm) + ' de prêt (' + c.hm / 12 + ' ans). Tu dois ' + eur(c.owe) : '. Déjà payé') : own ? '. ' + p : ''), { sel: c.home === v, no, p: own ? '' : p }); });
  const cash = ['c2', 'c3'].filter(v => v !== c.home).map(v => { const x = I.q[v], t = x.price * 1.1; return B('home:' + v + ':1', '💶', v === 'c2' ? 'Petit appart, comptant' : 'Grand appart, comptant', 'Sans prêt. Ta moitié avec impôts et frais : ' + eur(t) + '. Ensuite, seulement ' + mes(x.bills) + '/mois de factures', { p: eur(t), no: c.small > E.HOME[v].k ? 'Vous ne tenez pas tous' : have < t ? 'Il te manque ' + eur(t - have) : '' }); });
  if (c.owe > 500 && c.hip && !ph) cash.unshift(B('amo:1', '🎉', 'Rembourser tout le prêt', 'Tu dois ' + eur(c.owe) + ' et il te reste ' + mhip(c.hm) + '. Tu évites une mensualité de ' + mes(c.hip) + ' par mois', { p: eur(c.owe), no: !evNow('amo') && I.sav < c.owe ? 'Il te manque ' + eur(c.owe - I.sav) : '' }));
  const cap = E.HOME[(evNow('home') || { v: c.home }).v].k, nk = j.cash.kids.filter(b => b <= G.year).length;
  const kid = B('kid:1', '👶', nk ? 'Avoir un autre enfant' : 'Avoir un enfant', 'Enfants : ' + nk + '. Place chez toi pour ' + cap, { p: 'Environ ' + mes(3600 * I.k) + '/mois jusqu’à 22 ans', no: I.a > 45 ? 'Tu n’as plus l’âge' : cap === 0 ? 'Il te faut ton propre appart' : nk >= cap ? (cap < 3 ? 'Il te faut plus grand' : 'Plus de place') : '' });
  const sty = Object.keys(STYN).map(v => B('life:' + v, STYN[v][0], STYN[v][1], STYN[v][2], { sel: c.style === v, p: mes(9390 * I.k * E.STYLE[v] * (c.home === 'fam' ? 0.55 : 1)) + '/mois' }));
  const on = E.lawOn(j.run.eff, G.year), Y = E.yearly(hNow(), on, I.a), FQ = E.flatQuote(hNow(), on), kids = j.cash.kids.map(b => G.year - b);
  const need = x => I.sav < x * I.k ? 'Il te manque ' + eur(x * I.k - I.sav) : '';
  const oth = [], old = c.inv && !(evNow('inv') || {}).c, inv = []; const IVT = [[4, '🧾', 'Dette à un an', 'Tu prêtes de l’argent au pays pendant un an. C’est le plus tranquille, mais ça bat à peine la hausse des prix', 'En Espagne, de 1976 à 2025, rendement de <b>+1 % par an</b>. Entre 2006 et 2025, −1 %'], [5, '🏛️', 'Dette à 10 ans', 'Obligations à 10 ans. Si tes votes endettent le pays et font monter les taux, elles baissent ; ensuite elles rapportent plus', 'En Espagne, de 1976 à 2025, rendement de <b>+2,6 % par an</b>. Entre 2006 et 2025, +1,3 %'], [6, '🐂', 'Bourse du pays', 'Les plus grandes entreprises de la Bourse nationale', 'De 1976 à 2025, la Bourse espagnole a rapporté <b>+4,9 % par an</b>. En 2008, −36,5 %, et en 2025, presque +50 % (sans retirer l’inflation)'], [7, '🗽', 'S&amp;P 500', 'Les 500 plus grandes entreprises des États-Unis', 'De 1900 à 2025, la Bourse américaine a rapporté <b>+6,6 % par an</b>. En 2008, −36,6 %, et en 2024, +24,9 % (sans retirer l’inflation)'], [8, '🪙', 'Bitcoin', 'Rien derrière qui rapporte : ça vaut ce que les autres veulent payer', 'En 2018, −73,5 % ; en 2020, il a gagné <b>305 %</b>, en 2022, −64,4 %, et en 2026 il était à −49,4 % (15 décembre). Personne ne sait la suite : dans le jeu, à la longue tu gagnes une fois sur deux']], ivt = ui.ivt || 4, IV = IVT.find(x => x[0] === ivt), ivE = evNow('i' + ivt), ivA = [];
  if (ivE && ivE.v > 0) ivA.push(B('i' + ivt + ':' + ivE.v, IV[1], 'Tu investis ' + eur(ivE.v * I.k), 'Appuie sur un autre montant pour ajouter', { pd: 'Dès aujourd’hui' }));
  { const T = Math.floor(I.sav / I.k / 1000), am = [0.25, 0.5, 1].map(f => Math.floor(T * f) * 1000), no = old ? 'D’abord, sors de ton placement ci-dessus' : ivE && ivE.v < 0 ? 'Tu viens d’en retirer de l’argent' : '';
    am.forEach((v, i) => { if (v >= 1000 && am.indexOf(v) === i) ivA.push(B('ia' + ivt + ':' + v, ['🌱', '🪴', '🌳'][i], 'Investir ' + eur(v * I.k) + (ivE && ivE.v > 0 ? ' de plus' : ''), ['Un quart de ce qu’il te reste', 'La moitié de ce qu’il te reste', 'Tout ce qu’il te reste'][i], { p: 'Dès aujourd’hui', no })); });
    if (!ivA.length) ivA.push(B('ia' + ivt + ':0', '🌱', 'Investir', 'Fais travailler ton épargne', { no: 'Il te faut au moins ' + cost(1000) + ' libres' })); }
  const loanOk = (FQ.pay * (c.nf2 + 1) + c.hip) <= (inc + FQ.rent * (c.nf2 + 1) * 0.8) * 0.4;
  inv.push(B('p2:1', '🏘️', 'Acheter un appart à louer', 'Il te reste par mois ' + mes(FQ.rent - FQ.pay) + ' avec le prêt (' + mhip(300) + ') et ' + mes(FQ.rent) + ' une fois fini. Les plafonds le baissent', { p: 'Apport ' + eur(FQ.entry) + ' · tu en as ' + c.nf2, no: c.nf2 >= 3 ? 'Tu en as déjà 3' : I.a > 65 ? 'La banque ne te prête plus' : I.sav < FQ.entry ? 'Il te manque ' + eur(FQ.entry - I.sav) : loanOk ? '' : 'La banque ne te prête pas autant' }));
  const p2 = evNow('p2'), hv = I.sav + (p2 && p2.v > 0 ? (p2.c ? FQ.price * 1.1 : FQ.entry) : 0), fc = FQ.price * 1.1;
  inv.push(B('p2:1:1', '💶', 'L’acheter comptant, sans prêt', 'Il te reste ' + mes(FQ.rent) + ' par mois dès le premier jour', { p: eur(fc) + ' · tu en as ' + c.nf2, no: c.nf2 >= 3 ? 'Tu en as déjà 3' : hv < fc ? 'Il te manque ' + eur(fc - hv) : '' }));
  if (c.nf2) inv.push(B('p2:-1', '💰', 'Vendre un appart loué', 'Tu touches son prix moins le prêt', { p: 'En moyenne, environ ' + eur(c.feq / c.nf2 * 0.95) }));
  const car = [[0, '🚌', 'Sans voiture', 'Bus, train et à pied', '0 €'], [1, '🚗', 'Voiture à essence', 'Environ ' + mes(Y.car1) + '/mois. Monte si l’énergie augmente', eur(Y.buy1)], [2, '🔌', 'Voiture électrique', 'Environ ' + mes(Y.car2) + '/mois. L’énergie le touche moins', eur(Y.buy2)]].map(o => B('car:' + o[0], o[1], o[2], o[3], { sel: c.car === o[0], p: o[4], no: o[0] && I.sav < Y['buy' + o[0]] ? 'Il te manque ' + eur(Y['buy' + o[0]] - I.sav) : '' }));
  const dom = [[0, '🧽', 'Tu fais le ménage', 'Gratuit, mais fatigant', '0 €/mois'], [1, '🧹', 'Aide 4 heures par semaine', 'Plus de temps libre. Ta moitié', mes(Y.dom1) + '/mois'], [2, '🛎️', 'Quelqu’un toute la semaine', 'À temps plein. Ta moitié', mes(Y.dom2) + '/mois']].map(o => B('dom:' + o[0], o[1], o[2], o[3], { sel: c.dom === o[0], p: o[4], no: o[0] && c.home === 'fam' ? 'D’abord, quitte la maison' : o[0] && c.home === 'hab' ? 'Il te faut un appart' : '' }));
  const sv = Math.round(hNow().serv), sal = [c.seg ? B('seg:0', '🏥', 'Arrêter l’assurance santé', 'Seulement le public', { p: 'Tu économises ' + mes(Y.seg) + '/mois' }) : B('seg:1', '🩺', 'Assurance santé privée', 'Te protège si la santé publique empire. Les services sont aujourd’hui à ' + sv + ' %', { p: mes(Y.seg) + '/mois, et ça monte avec l’âge' })];
  const nd = c.need, cu = nd === 'padres' ? 'Tes parents ont besoin d’aide' + (c.plaza ? ' et ont une place publique' : ' et il n’y a pas de place') : nd === 'tu' ? 'Tu as besoin d’aide' + (c.plaza ? ' et tu as une place publique' : ' et il n’y a pas de place') : 'Pour tes parents, et toi plus tard, s’il n’y a pas de place publique';
  sal.push(c.cui ? B('cui:0', '🤲', 'Ne pas payer de soins', 'Sans place, on attend', { p: 'Gratuit' }) : B('cui:1', '🤲', 'Payer des soins s’il n’y a pas de place', cu + '. Aujourd’hui, ' + nf(hNow().waitlist / 1000) + ' mille personnes attendent', { p: mes(Y.care / 2) + '/mois pour tes parents, ' + mes(Y.care) + ' pour toi' }));
  const hij = []; if (kids.length) { const a1 = kids.filter(a => a >= 16 && a < 25).length, a2 = kids.filter(a => a >= 24).length, n1 = myEv('ayc').filter(e => e.y < G.year).length, n2 = myEv('aye').filter(e => e.y < G.year).length;
    hij.push(B('ayc:1', '🎓', 'Payer les études d’un enfant', 'Quatre ans d’études ailleurs. Ta moitié', { p: cost(20000), no: n1 >= kids.length ? 'Tu les as déjà payées' : !a1 ? (kids.some(a => a < 16) ? 'Encore trop petit' : 'Déjà terminé') : need(20000) }), B('aye:1', '🗝️', 'Aider pour l’apport de son logement', 'Il part plus tôt', { p: cost(20000), no: n2 >= kids.length ? 'Tu as déjà aidé' : !a2 ? 'Encore jeune' : need(20000) })); }
  if (!G.retired && q && q.job !== 'aut') oth.push(B('cur:1', '📜', 'Faire un master ou un cours', 'Salaire 5 % plus haut. Une seule fois', { sel: myEv('cur').some(e => e.y < G.year), p: cost(E.COSTS.cur), no: need(E.COSTS.cur) }));
  oth.push(B('sol:1', '☀️', 'Poser des panneaux solaires', 'Tu économises environ ' + mes(480 * I.k) + ' par mois d’électricité', { sel: !!c.sol, p: cost(E.COSTS.sol), no: !E.HOME[c.home].own ? 'Il te faut ton propre logement' : need(E.COSTS.sol) }));
  // En el mismo turno: lo que ya has elegido hoy (hacerte autónomo, local, contratar) cuenta para lo siguiente
  const pj = evNow('job'), pb = evNow('biz'), pe = evNow('emp'), pm = evNow('mag'), autN = pj ? pj.v === 'aut' : q && q.job === 'aut', BC = E.COSTS.biz, sumB = L => L.reduce((s, e) => s + e.v, 0);
  let canInv = c.K > 0 ? 1 : 0; const biz = []; if (q && autN) { const lv0 = sumB(myEv('biz').filter(e => e.y < G.year)), lv = lv0 + (pb ? pb.v : 0), bk = !pb ? 0 : pb.v === 2 ? BC[0] + BC[1] : BC[Math.min(1, lv0)], needB = x => need(x - bk), n = Math.max(0, myEv('emp').filter(e => e.y < G.year).reduce((s, e) => s + e.v, 0)), t = q.team;
    biz.push(lv0 < 2 ? B('biz:1', lv0 ? '🏪' : '💻', lv0 ? 'Ouvrir un local' : 'Seulement site web et outils', lv0 ? 'Tu gagnes 10 % de plus' : 'Tu gagnes 6 % de plus', { p: cost(BC[lv0]), no: needB(BC[lv0]) }) : B('biz:x', '🏪', 'Site web, outils et local', 'Ton affaire est au complet', { sel: true }));
    if (!lv0) biz.push(B('biz:2', '🏬', 'Tout monter : site web, outils et local', 'Tu gagnes 16 % de plus', { p: cost(BC[0] + BC[1]), no: needB(BC[0] + BC[1]) }));
    const gn = t ? t.gain : I.team.gain; for (let i = 1; i <= Math.max(1, 3 - n); i++) biz.push(B('emp:' + i, i === 1 ? '🤝' : i === 2 ? '👥' : '👨‍👩‍👦', i === 1 ? 'Embaucher une personne' : 'Embaucher ' + i + ' personnes', 'Salaire et Sécurité sociale : ' + mes(I.team.cost * i) + '/mois. ' + (t ? 'Maintenant ' + (gn >= 0 ? 'gain de ' : 'perte de ') : 'Si l’affaire va normalement, ' + (i > 1 ? 'gain de ' : 'gain de ')) + mes(Math.abs(gn * i)) + ' par mois avant impôts ; si ça va mal, perte de', { p: 'Tu as ' + n + ' sur 3', no: n >= 3 ? 'Tu en as déjà 3' : I.sav < 3000 * i * I.k ? 'Aie d’abord ' + cost(3000 * i) + ' d’épargne' : '' }));
    const nE = n + (pe ? pe.v : 0);
    if (c.K > 0 || (lv >= 2 && nE > 0)) canInv = 1;
    else biz.push(B('mag:0', '🎩', 'En faire une grande entreprise', 'Investis dedans et deviens magnat', { no: lv < 2 ? 'D’abord, ouvre un local' : 'D’abord, embauche quelqu’un' }));
    if (n) biz.push(B('emp:-1', '👋', 'Licencier une personne', 'Indemnité', { p: cost(E.COSTS.emp) }));
    if (n > 1) biz.push(B('emp:-' + n, '👋', 'Licencier les ' + n + ' personnes', 'Indemnité', { p: cost(E.COSTS.emp * n) })); }
  const pn = evNow('neg'); if (pn) canInv = 1;
  if (!c.K && (!autN || pn)) [[10000, '💻', 'Boutique en ligne'], [40000, '🥐', 'Bar ou magasin de quartier'], [120000, '🏭', 'Atelier ou petite usine']].forEach(o => { const no = I.sav + (pn ? pn.v * I.k1 : 0) < o[0] * I.k1 ? 'Il te manque ' + eur(o[0] * I.k1 - I.sav - (pn ? pn.v * I.k1 : 0)) : ''; biz.push(B('neg:' + o[0], o[1], 'Monter : ' + lo(o[2]), 'Sans quitter ce que tu fais : un gérant la dirige et elle te verse 2 % de sa valeur par an', { p: eur(o[0] * I.k1), no })); });
  if (c.K > 0 && !G.retired && !(q && q.job === 'aut')) { const jn = pj && pj.v === 'aut', no = jn ? '' : pj || G.lifeY === G.year ? 'Tu as déjà fait un changement ce tour' : !lifeCan() ? 'D’abord, finis tes études ou le concours' : '';
    biz.push(`<button ${jn ? 'disabled class="pend"' : no ? `class="no" aria-disabled="true" data-why="${esc(no)}" data-sp="neg:x"` : 'data-lch="job:aut"'}>${em('🙋')}<b>Rejoindre ton affaire</b><small>Tu quittes ton travail et la diriges : elle croît de 3 points de plus par an. Tu commences déjà avec des clients<br><b>${jobCmp(j, 'aut')}</b></small><i>${jn ? 'Tu la rejoins en ' + (G.year + 1) : no ? em('🔒') + ' ' + no : 'Dès ' + (G.year + 1)}</i></button>`); }
  if (canInv) { // seguir metiendo ahorros: vale con cualquier trabajo y también de jubilado, y se puede pulsar varias veces
    const put = [], T = Math.floor(I.sav / I.k1 / 1000), am = [0.25, 0.5, 1].map(f => Math.floor(T * f) * 1000);
    if (pm && pm.v > 0) put.push(B('mag:' + pm.v, '🏭', 'Tu vas investir ' + eur(pm.v * I.k1), 'Appuie sur un autre montant pour ajouter'));
    am.forEach((v, i) => { if (v >= 1000 && am.indexOf(v) === i) put.push(B('madd:' + v, ['🌱', '🏗️', '🚀'][i], 'Investir ' + eur(v * I.k1) + (pm && pm.v > 0 ? ' de plus' : ''), ['Un quart de ce qu’il te reste', 'La moitié de ce qu’il te reste', 'Tout ce qu’il te reste. Si l’entreprise chute, plus de réserve'][i], { p: 'Ton entreprise vaudra' })); });
    if (!put.length) put.push(B('madd:0', '🏭', 'Investir dans ton entreprise', 'Mets-y de l’épargne quand tu veux', { no: 'Il te faut au moins ' + cost(1000) + ' d’épargne' }));
    biz.unshift(...put); }
  const bets = []; if (c.K > 0) { const op = betOpen(), kx = j.cash.K / I.k; for (const id in E.BETS) { const o = E.betOdds(id, hNow(), on), mn = E.BETS[id][0];
    bets.push(B('bet:' + id, BETN[id][0], BETN[id][1], BETN[id][2] + '. ' + o.map(x => nf(x[0] * 100) + ' %: ' + (x[1] < 1 ? 'tu perds ' + (x[1] === 0.5 ? 'la moitié' : (LANG === 'es' ? 'el ' : '') + nf((1 - x[1]) * 100) + ' %') : '×' + nf(x[1], x[1] % 1 ? 1 : 0))).join(' · '), { p: 'Tu mises toute l’entreprise', no: op ? 'On ne sait pas encore pour ton pari de ' + op.y : kx < mn ? 'Ton entreprise doit valoir ' + cost(mn) : '' })); } }
  if (c.K > 0) biz.push(B('mag:-0.5', '💰', 'Vendre la moitié de ton entreprise', 'Va à ton épargne, moins 20 % d’impôts', { p: 'Environ ' + eur(j.cash.K * 0.4) }), B('mag:-1', '🏖️', 'Vendre toute ton entreprise', 'Fini le risque', { p: 'Environ ' + eur(j.cash.K * 0.8) }));
  const S = (e, t, L, x = '') => `<h3 class="sph">${em(e)} ${t}${x ? ' <small class="muted">' + x + '</small>' : ''}</h3><div class="lch sp">${L.join('')}</div>`;
  return `<section class="card" id="spc"><div class="row sb spbar"><h2>${em('💸')} Dépenser ton argent</h2><span class="pill ${I.sav < 0 ? 'neg' : ''}">${em('🐷')} ${I.sav < 0 ? (I.raw < 0 ? 'Tu dois' : 'Tu dépasses de') : I.pend > 0 ? 'Il te reste' : 'Tu as'} ${eur(Math.abs(I.sav))}${I.put >= 500 ? ' · ' + eur(I.put) + ' investis' : ''}</span></div><p class="muted b" style="margin:4px 0 0">Choisis ce que tu veux. Tout commence l’an prochain et tu peux annuler jusqu’à ton dernier vote.</p>
   ${S('🏠', 'Logement', homes) + S('💶', 'Payer comptant', cash, 'avec ton épargne') + S('☀️', 'Améliorations', oth.filter(x => x.includes('sol:1')))  + (G.retired ? '' : S('👶', 'Enfants', [kid, ...hij])) + (G.retired && hij.length ? S('👶', 'Enfants', hij) : '') + S('🩺', 'Santé et soins', sal) + `<div id="sp-neg"></div>` + (bets.length ? S('🎲', 'Paris pour arriver au sommet', bets, 'résultat après 3 ans ; la science et l’emploi du pays aident ta chance') : '') + (biz.length ? S('🏪', 'Ton affaire', biz) : '') + S('🛒', 'Rythme de vie', sty) + S('🚗', 'Voiture', car) + S('🧹', 'Aide ménagère', dom) + `<h3 class="sph">${em('💼')} Tes placements</h3>` + invHTML(j, B) + `<h3 class="sph">${em('📈')} Investir plus <small class="muted">choisis où et combien</small></h3><div class="spts" style="margin:0 0 6px">${IVT.map(t => `<button class="pill spt" data-ivt="${t[0]}" aria-pressed="${ivt === t[0]}">${em(t[1])} ${t[2]}</button>`).join('')}</div><p class="small muted b" style="margin:0 0 10px">${IV[3]}. L’argent non investi reste à la banque : il ne monte ni ne baisse.<br>${em('📜')} <span style="color:var(--tinta)">Dans la vraie vie : ${IV[4]}.</span></p><div class="lch sp">${ivA.join('')}</div>` + S('🏘️', 'Apparts', inv.filter(x => x.includes('"p2:'))) + (oth.some(x => x.includes('cur:')) ? S('📜', 'En toi', oth.filter(x => x.includes('cur:'))) : '')}</section>`;
}
function lifeSvg(j, r) {
  const A = j.life.rows, B = r.life.rows; if (A.length < 2) return ''; const w = FX.mob ? 400 : 760, h = 230, x0 = A[0].y, x1 = A.at(-1).y, mx = Math.max(...A.map(x => x.net), ...B.map(x => x.net)) / 12 * 1.08;
  const X = y => 52 + (y - x0) / (x1 - x0) * (w - 64), Y = v => h - 28 - v / 12 / mx * (h - 42), P = L => L.map((q, i) => (i ? 'L' : 'M') + X(q.y).toFixed(1) + ' ' + Y(q.net).toFixed(1)).join('');
  const past = A.filter(q => q.y <= G.year), fut = A.filter(q => q.y >= G.year), stp = mx > 3000 ? 1000 : 500; let o = '';
  for (let v = 0; v <= mx; v += stp) o += `<line x1="52" x2="${w - 12}" y1="${Y(v * 12)}" y2="${Y(v * 12)}" stroke="var(--linea)"/><text x="46" y="${Y(v * 12) + 5}" text-anchor="end">${nf(v)}</text>`;
  for (let y = Math.ceil(x0 / 10) * 10; y <= x1; y += 10) o += `<text x="${X(y)}" y="${h - 6}" text-anchor="middle">${y}</text>`;
  return `<svg class="lsvg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Ton salaire net par mois, année par année">${o}<path d="${P(B)}" fill="none" stroke="#9AA1B8" stroke-width="2.5" stroke-dasharray="6 5"/>${fut.length > 1 ? `<path d="${P(fut)}" fill="none" stroke="#F5B700" stroke-width="3.5" opacity=".45"/>` : ''}${past.length > 1 ? `<path d="${P(past)}" fill="none" stroke="#F5B700" stroke-width="4" stroke-linejoin="round"/>` : ''}${A.filter(q => q.st === 'paro').map(q => `<circle cx="${X(q.y)}" cy="${Y(q.net)}" r="6" fill="var(--mal)" stroke="var(--sup)" stroke-width="2"><title>${q.y} : au chômage</title></circle>`).join('')}${lifeRow(j, G.year) ? `<circle cx="${X(G.year)}" cy="${Y(lifeRow(j, G.year).net)}" r="7" fill="#F5B700" stroke="var(--tinta)" stroke-width="2"/>` : ''}</svg>`;
}
function negHTML(j, q) { // resumen de tu negocio, debajo de la nómina
  const c = cashNow(), own = q && q.job === 'aut'; if (!c || !(j.cash.K > 0 || own)) return ''; const I = spInfo(), K = j.cash.K, t = q && q.team, sumE = k => myEv(k).filter(e => e.y < G.year).reduce((s, e) => s + e.v, 0), lv = sumE('biz'), n = t ? t.n : 0, b = betOpen();
  const L = (e, a, v, d) => `<div class="lrow w3" ${tip(a, d, '')}>${em(e)}<span>${a}</span><b>${v}</b></div>`;
  return `<section class="card"><h2>${em('🏪')} Ton affaire</h2>${K > 0 ? stageHTML(j, I) : ''}<div style="margin-top:10px">${K > 0 ? L('🙋', 'Qui la dirige', own ? 'Toi' : 'Un gérant', 'Si tu la diriges, elle croît de 3 points de plus par an') + L('💶', 'Elle te verse', mes(c.div) + '/mois', '2 % de sa valeur, chaque année') : ''}${own ? L('👛', 'Ce que tu gagnes en y travaillant', mes(q.net) + '/mois', 'Après impôts et cotisation d’indépendant') + L('🤝', 'Personnes embauchées', n ? n + ' · ' + (t.gain >= 0 ? 'gain de ' : 'elles te coûtent ') + mes(Math.abs(t.gain) * n) + '/mois' : 'Aucune', 'Ce qu’elles rapportent moins leur coût, avant impôts') + L('🧰', 'Site web, outils et local', lv >= 2 ? 'Tout est monté' : lv ? 'Il manque le local' : 'Pas encore monté', 'Le site web rapporte 6 % de plus et le local 10 %') : ''}${K > 0 ? L('💰', 'Si tu la vends aujourd’hui', eur(K * 0.8), '20 % d’impôts déjà déduits') : ''}${b ? L('🎲', 'Pari en cours : ' + lo(BETN[b.v][1]), 'Résultat en ' + (b.y + 3), 'Tu mises toute l’entreprise') : ''}</div></section>`;
}
function jobCmp(j, v) { // tu nómina de ahora frente a la que tendrías con otro trabajo
  return cache('jc_' + v, () => { const rows = me => E.working(base({ me }), j.preR, G.birth, j.Y).rows, M = G.me.filter(e => !(e.k === 'job' && e.y === G.year)), a = rows(M).find(r => r.y === G.year + 1), b = rows([...M, { y: G.year, k: 'job', v }]).find(r => r.y > G.year && r.job === v && r.g > 0);
    if (!a || !b || !a.net) return ''; const d = Math.round((b.net - a.net) / 12); return `Paie : ${mes(a.net)} → ${mes(b.net)} par mois (${toned(sg(d, 0) + ' €', d, d)})${b.y > G.year + 1 ? ' depuis ' + b.y : ''}`; });
}
function vidaHTML() {
  const j = jubNow(), r = jubRef(), l = j.life, cNow = j.cash && j.cash.rows.find(x => x.y === G.year);
  if (!l) return `<section class="card"><h2>${em('👛')} Ma vie</h2><p class="b">${G.retired ? 'Cette partie a commencé avant l’arrivée de la vie professionnelle. Dans la prochaine, tu choisiras études et travail.' : 'Au prochain tour, tu choisiras tes études et ton travail.'}</p></section>`;
  const q = lifeRow(j, G.year), z0 = lifeRow(r, G.year), z = z0 || q, N = q ? q.edu : l.edu, own = q && q.job === 'aut';
  const line = (e, t, a, b, s, d) => `<div class="lrow" ${tip(t, d, '')}>${em(e)}<span>${t}</span><b>${s}${mes(a)}</b><small class="${Math.abs(a - b) < 6 ? 'muted' : (a - b) * (s ? -1 : 1) > 0 ? 'up' : 'dn'}">${Math.abs(a - b) < 6 ? '=' : sg(Math.round((a - b) / 12), 0) + ' €'}</small></div>`;
  // Coste para quien te paga; en autónomos, lo que cuestan tus empleados
  const flat = (e, t, a, b, s, d) => line(e, t, a, b, s, d).replace(/<small class="(up|dn)">/, '<small class="muted">');
  const tm = x => x && x.team && x.team.n ? x.team.n * x.team.cost : 0, adm = q && q.job === 'fun', bruto = q ? (own ? tm(q) : q.er || 0) : 0;
  const boss = !q || !q.g || !bruto ? '' : own ? flat('🏪', 'Ce que rapporte ton affaire', q.g + tm(q), z.g + tm(z), '', 'Avant de payer tes employés') + line('🤝', q.team.n === 1 ? 'Ton employé : salaire et cotisation' : 'Tes ' + q.team.n + ' employés : salaires et cotisations', tm(q), tm(z), '−', 'Chacun coûte ' + mes(q.team.cost) + ' par mois : ' + mes(q.team.w) + ' de salaire et ' + mes(q.team.cost - q.team.w) + ' de Sécurité sociale')
    : flat('🏢', adm ? 'Ce que tu coûtes à l’administration' : 'Ce que tu coûtes à l’entreprise', q.g + q.er, z.g + (z.er || 0), '', 'Ton salaire brut plus ce qu’on paie pour toi à la Sécurité sociale') + line('🏦', adm ? 'Cotisation de l’administration' : 'Cotisation de l’entreprise', q.er, z.er || 0, '−', 'Soit ' + nf(q.er / q.base * 100, 1) + ' % de ta base de cotisation. N’apparaît pas dans ton brut');
  const all = q && q.g ? q.g + bruto : 0, share = own || !all ? '' : `<p class="small muted b" style="margin:10px 0 0">Sur 100 € ${adm ? 'payés' : 'payés par l’entreprise'} pour toi : tu reçois ${nf((q.net - q.rb) / all * 100)} €, ${nf((q.er + q.ss) / all * 100)} € vont à la Sécurité sociale${q.plan ? ', ' + nf(q.plan / all * 100) + ' € à ton plan de retraite' : ''} et ${nf(q.tax / all * 100)} € sont de l’impôt.</p>`;
  const slip = q && q.g ? `<section class="card"><div class="row sb"><h2>${em('🧾')} Ta fiche de paie ${G.year}</h2><small class="muted b">${z0 ? 'à droite, ce que tes votes changent' : 'sans tes votes, tu serais déjà à la retraite'}</small></div>
    ${boss}${line('💼', own ? 'Ce que tu gagnes' : 'Salaire brut', q.g, z.g, '', 'Avant impôts, réparti sur 12 mois')}${line('🧓', own ? 'Cotisation d’indépendant' : 'Sécurité sociale : ta part', q.ss, z.ss, '−', own ? 'Tu paies toute la cotisation, sur la base minimale de ta tranche' : 'Ta part. Celle de l’entreprise est au-dessus')}${line('🏛️', 'IRPF', q.tax, z.tax, '−', 'L’impôt sur ton salaire. Moyenne : ' + nf(q.tax / q.g * 100, 1) + ' % du brut')}${q.plan || z.plan ? line('🐷', 'Plan de retraite', q.plan, z.plan, '−', '3 % vont à ton plan d’entreprise : tu les toucheras à la retraite') : ''}${q.rb || z.rb ? line('🤲', 'Revenu de base', q.rb, z.rb, '', 'Chaque adulte le touche') : ''}
    <div class="lrow tot">${em('👛')}<span>Arrive à ta banque</span><b>${mes(q.net)}</b><small class="${Math.abs(q.net - z.net) < 6 ? 'muted' : q.net > z.net ? 'up' : 'dn'}">${Math.abs(q.net - z.net) < 6 ? '=' : sg(Math.round((q.net - z.net) / 12), 0) + ' €'}</small></div>${share}</section>`
    : `<section class="card"><h2>${em(G.retired ? '🏖️' : '🎒')} ${G.retired ? 'Tu ne travailles plus' : cap(lifeSit(G.year))}</h2><p class="b">${G.retired ? 'Tu vis maintenant de ta retraite : ' + nf(j.nowPen) + ' € par mois.' : q ? 'Pendant que tu prépares le concours, tu n’as pas de salaire.' : 'Tu commenceras à travailler en ' + l.start + '.'}</p></section>`;
  const why = q && q.g ? E.LIFELAW.concat('presu').map(id => ({ id, d: q.net - (E.working(base({}), j.preR, G.birth, j.Y, id).rows.find(x => x.y === G.year) || q).net })).filter(x => Math.abs(x.d) >= 12).sort((a, b) => Math.abs(b.d) - Math.abs(a.d)) : [];
  const rest = q && z && q.g ? q.net - z.net - why.reduce((s, x) => s + x.d, 0) : 0;
  const wr = (i, t, d) => `<div class="lrow w3">${i}<span>${esc(t)}</span><b class="${d > 0 ? 'up' : 'dn'}">${sg(Math.round(d / 12), 0)} €/mois</b></div>`;
  const can = lifeCan(), job = q && q.job, ch = [];
  if (can) { for (const v of ['emp', 'fun', 'aut']) if (v !== job) ch.push(['job:' + v, JOBN[v][0], v === 'fun' ? 'Passer un concours' : v === 'emp' ? 'Chercher un emploi en entreprise' : cNow && cNow.K > 0 ? 'Rejoindre ton affaire' : 'Devenir indépendant', v === 'fun' ? 'Tu continues à travailler en étudiant, de 1 à 3 ans' : v === 'emp' ? 'Plus de retraite qu’en indépendant, avec un risque de chômage' + (cNow && cNow.K > 0 ? '. Ton affaire continue, avec un gérant' : '') : cNow && cNow.K > 0 ? 'Tu quittes ton travail et la diriges : ton entreprise croît de 3 points de plus par an' : 'Plus de risque et moins de retraite, mais ça peut très bien marcher. Tu peux monter ton affaire ce même tour']);
    for (const v of ['fp', 'uni']) if (N === 'eso' || (N === 'fp' && v === 'uni')) ch.push(['edu:' + v, EDUN[v][0], 'Étudier : ' + (v === 'fp' ? 'FP' : 'un diplôme'), (v === 'fp' ? '2' : '4') + ' ans à mi-temps et demi-salaire. Ensuite, tu gagnes plus']); }
  const ev = l.log.filter(e => e[0] <= G.year).map(e => [e[0], { start: '💼', opo: '📚', plaza: '🏛️', job: '🔁', est: '🎒', title: '🎓' }[e[1]], { start: 'Tu commences à travailler', opo: 'Tu prépares un concours', plaza: 'Tu obtiens un poste de fonctionnaire', job: 'Tu travailles maintenant ' + (JOBN[e[2]] || ['', '', ''])[2], est: 'Tu reprends tes études', title: 'Tu termines ' + (e[2] === 'uni' ? 'tes études' : 'ta formation pro') }[e[1]]]).concat(j.cash.kids.filter(b => b <= G.year).map(b => [b, '👶', 'Un enfant naît']), myEv('home').filter(e => e.y < G.year).map(e => [e.y + 1, HOMEN[e.v][0], { fam: 'Tu retournes chez tes parents', hab: 'Tu loues une chambre' }[e.v] || (E.HOME[e.v].own ? 'Tu achètes un appart' : 'Tu loues un appart') + (/3/.test(e.v) ? ' grand' : ' petit')]), j.cash.rows.filter(x => x.her && x.y <= G.year).map(x => [x.y, '📜', 'Tu hérites de ' + eur(x.her) + (x.herTax >= 500 ? ' (' + eur(x.herTax) + ' d’impôts)' : '')]), j.cash.rows.filter(x => x.fine && x.y < G.year).map(x => [x.y, '🕵️', 'Contrôle : tu paies ' + eur(x.fine)]), myEv('p2').filter(e => e.y < G.year).map(e => [e.y + 1, '🏘️', e.v > 0 ? 'Tu achètes un appart à louer' : 'Tu vends un appart loué']), j.cash.rows.filter(x => x.bet && x.y < G.year).map(x => [x.y, BETN[x.bet.v][0], cap(betSay(x.bet))]), myEv('mag').filter(e => e.y < G.year).map(e => [e.y + 1, '🏭', e.v > 0 ? 'Tu investis dans ton entreprise' : 'Tu vends une part de ton entreprise']), j.cash.rows.filter(x => x.forced && x.y <= G.year).map(x => [x.y, '🆘', x.forced === 'piso' ? 'Tu vends un appart à cause des dettes' : x.forced === 'empresa' ? 'Tu perds ton entreprise à cause des dettes' : x.forced === 'venta' ? 'Tu vends ton logement à cause des dettes' : 'Tu déménages : tu n’arrives pas à la fin du mois']), myEv('emp').filter(e => e.y < G.year).map(e => [e.y + 1, e.v > 0 ? '🤝' : '👋', e.v > 0 ? 'Tu embauches une personne' : 'Tu licencies une personne'])).concat(l.rows.filter(x => x.st === 'paro').map(x => [x.y, '📦', 'Un an au chômage'])).sort((a, b) => a[0] - b[0]);
  const kp = (e, t, v, d) => `<div ${tip(t, d, '')}>${em(e)}<b>${v}</b><span>${t}</span></div>`;
  return `<section class="card"><div class="row"><span class="av em">${G.av}</span><div><h2 style="font-size:28px">${esc(G.name)}, ${G.year - G.birth} ans</h2><span class="muted b">${em(EDUN[N][0])} ${lifeHas('edu') ? EDUN[N][2] : 'Études pas encore choisies'}${job ? ' · ' + em(JOBN[job][0]) + ' ' + cap(lifeSit(G.year)) : ''}</span></div></div>
    <div class="minis dark">${kp('👛', 'Gagné en net', eur(l.got), 'Tous tes salaires jusqu’à aujourd’hui, après impôts et cotisations. Sans tes votes : ' + eur(r.life.got))}${kp('🐷', 'Épargne', eur(j.cash.sav), 'Ce qu’il te reste après toutes tes dépenses, placements compris. Sans tes votes : ' + eur(r.cash.sav))}${j.cash.K + j.cash.feq + j.cash.own > 0 ? kp('💎', 'Patrimoine', eur(j.cash.sav + j.cash.own + j.cash.feq + j.cash.K), 'Épargne ' + eur(j.cash.sav) + ' · ton logement ' + eur(j.cash.own) + ' · apparts loués ' + eur(j.cash.feq) + ' · entreprise ' + eur(j.cash.K)) : ''}${kp('🌈', 'Bien-être', nf(cNow ? cNow.wb : 50) + ' / 100', 'Ce que ton argent fait pour ta vie : logement, enfants, plaisirs et tranquillité. Ne compte pas pour la note')}${kp('🏛️', 'Impôt payé', eur(l.tax), 'Sans tes votes : ' + eur(r.life.tax))}${kp('🧓', 'Cotisé', eur(l.ss), 'Ce que tu as payé toi-même à la Sécurité sociale. Sans tes votes : ' + eur(r.life.ss))}${kp('👶', 'Enfants', nf(j.cash.kids.filter(b => b <= G.year).length), 'Combien tiennent dépend de ton logement')}</div></section>
   ${slip}
   ${negHTML(j, q)}
   ${cashHTML(j, r)}
   ${rentaHTML(j, r)}
   ${spendHTML(j, q)}
   ${q && q.g ? `<section class="card"><h2>${em('🗳️')} Quels votes changent ton salaire</h2>${why.map(x => x.id === 'presu' ? wr(em('💰'), 'Impôts dans ton budget', x.d) : wr(ic(decIcon({ id: x.id })), D.OPT[x.id].ti, x.d)).join('')}${Math.abs(rest) >= 6 ? wr(em('📈'), 'Comment va l’économie avec tes décisions', rest) : ''}${!why.length && Math.abs(rest) < 6 ? '<p class="muted b">Aucun pour l’instant. Ce sont surtout les propositions sur impôts, cotisations et salaires qui te touchent.</p>' : ''}</section>` : ''}
   <section class="card"><h2>${em('📈')} Ton salaire net par mois, toute la vie</h2>${lifeSvg(j, r)}<p class="small muted b" style="margin:6px 0 0">Jaune : ta vie ; plus clair, ce qu’on attend · gris : la même vie sans tes votes · rouge : années de chômage</p></section>
   ${ch.length ? `<section class="card"><h2>${em('🔁')} Changer de vie</h2><p class="muted b" style="margin:4px 0 12px">Un changement par tour. Il commence l’an prochain.</p><div class="lch">${ch.map(c => `<button data-lch="${c[0]}">${em(c[1])}<b>${c[2]}</b><small>${c[3]}${c[0].startsWith('job:') ? '<br><b>' + jobCmp(j, c[0].slice(4)) + '</b>' : ''}</small></button>`).join('')}</div></section>` : !G.retired && lifeHas('job') && q ? `<section class="card"><h2>${em('🔁')} Changer de vie</h2><p class="muted b" style="margin:4px 0 0">${G.lifeY === G.year ? 'Tu as déjà fait un changement ce tour.' : l.opo || q.st === 'opo' ? 'D’abord le concours : tu le prépares en ce moment.' : q.st === 'est' ? 'D’abord, finis tes études.' : 'Tu pourras le faire au moment de voter.'}</p></section>` : ''}
   ${ev.length ? `<section class="card"><h2>${em('🧵')} Ton parcours professionnel</h2><ol class="tl">${ev.map(x => `<li><b>${x[0]}</b><span class="em">${x[1]}</span><p>${x[2]}</p></li>`).join('')}</ol></section>` : ''}`;
}

// ----- País -----
const pyrSay = (yy, g) => { const s = (a, b) => g.slice(a, b).reduce((t, x) => t + x[0] + x[1], 0), T = s(0, 21), p = v => nf(v / T * 100) + ' sur 100'; return 'Pyramide des âges de ' + yy + '. Moins de 20 ans : ' + p(s(0, 4)) + '. De 20 à 64 : ' + p(s(4, 13)) + '. 65 ou plus : ' + p(s(13, 21)); };
function pyrCard(y) {
  const yy = Math.min(y, G.year);
  const r = cache('pyr', () => E.run(base({ decisions: G.decisions, until: G.year, pyr: true })));
  const rr = cache('pyrref', () => E.run(base({ decisions: [], budget: [], until: G.year, pyr: true })));
  const P = r.H[yy - Y0].pop, R = rr.H[yy - Y0].pop;
  const grp = p => { const g = []; for (let i = 0; i <= 20; i++) { let m = 0, f = 0; for (let a = i * 5; a < (i === 20 ? 101 : i * 5 + 5); a++) { m += p[0][a]; f += p[1][a]; } g.push([m, f]); } return g; };
  const g = grp(P), gr = grp(R); const mx = Math.max(...g.flat(), ...gr.flat());
  const myG = Math.min(20, Math.floor((yy - G.birth) / 5)); const ra = Math.floor(jubNow().R / 5);
  let rows = '';
  for (let i = 20; i >= 0; i--) {
    const me = i === myG ? 'me' : ''; const w = v => (v / mx * 100).toFixed(2) + '%';
    const lab = i === 20 ? '100+' : i * 5 + '–' + (i * 5 + 4);
    const t = tip(`${i === myG ? '⭐ Ta génération · ' : ''}${lab} ans · ${yy}`, `👨 ${nf(g[i][0] / 1000)} mille hommes · 👩 ${nf(g[i][1] / 1000)} mille femmes`, `Sans rien faire : ${nf((gr[i][0] + gr[i][1]) / 1000)} mille`);
    rows += `<div class="rw" ${t}><div class="m ${me}"><span style="width:${w(g[i][0])}"></span><span class="gh" style="width:${w(gr[i][0])}"></span></div><div class="age ${i >= ra ? 'ret' : ''}">${i === 20 ? '100+' : i * 5}</div><div class="w ${me}"><span style="width:${w(g[i][1])}"></span><span class="gh" style="width:${w(gr[i][1])}"></span></div></div>`;
  }
  const tot = r.H[yy - Y0].tot;
  return `<section class="card" id="pyrcard"><div class="row sb"><h2>${em('👥')} Pyramide des âges <span class="muted" style="font-size:18px">· ${nf(tot / 1e6, 1)} M</span></h2>
    <div class="legend"><span><i class="sw" style="background:var(--hombres)"></i>Hommes</span><span><i class="sw" style="background:var(--mujeres)"></i>Femmes</span><span><i class="sw" style="border:1.5px dashed var(--fantasma)"></i>Sans rien faire</span></div></div>
    <div class="pyr" role="img" aria-label="${pyrSay(yy, g)}">${rows}</div>
    <div class="row" style="margin-top:12px"><button class="play em" data-act="pyrplay" ${tip('Lire', 'Vois le pays vieillir année après année', '')}>${ui.playing ? '⏸️' : '▶️'}</button><b>${Y0}</b><input type="range" id="pyrY" min="${Y0}" max="${G.year}" value="${yy}" aria-label="Année de la pyramide" style="flex:1;min-width:180px"><b class="f" style="font-size:22px">${yy}</b>
    <span class="pill" style="background:var(--sol-bg)">${G.av} Toi · ${yy - G.birth} ans</span><span class="pill">🏖️ ${jubNow().R}+</span></div></section>`;
}
function balanzaSVG(h) {
  const inc = h.contrib + h.huchaUse, sp = h.penSpend; const ang = Math.max(-14, Math.min(14, (sp - inc) * 3.2));
  const rad = ang * Math.PI / 180, cx = 300, cy = 96, L = 210;
  const x1 = cx - L * Math.cos(rad), y1 = cy - L * Math.sin(rad), x2 = cx + L * Math.cos(rad), y2 = cy + L * Math.sin(rad);
  const tI = tip('Recettes des retraites', `Cotisations ${nf(h.contrib, 1)} % du PIB${h.huchaUse > 0 ? ' + réserve ' + nf(h.huchaUse, 2) : ''}`, nf(inc, 1) + ' % du PIB');
  const tG = tip('Dépenses de retraites', `${nf(h.penCount / 1e6, 2)} M de retraites · moyenne ${nf(h.avgPen)} €/mois`, nf(sp, 1) + ' % du PIB');
  return `<svg class="bal" viewBox="0 0 600 310" style="width:100%;max-height:330px" role="img" aria-label="Balance : recettes ${nf(inc, 1)} % et dépenses ${nf(sp, 1)} % du PIB">
   <rect x="290" y="${cy}" width="20" height="176" rx="6" fill="var(--fantasma)"/><rect x="200" y="266" width="200" height="24" rx="12" fill="var(--fantasma)"/>
   <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--tinta)" stroke-width="14" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="17" fill="var(--sol)"/>
   <line x1="${x1}" y1="${y1}" x2="${x1}" y2="${y1 + 60}" stroke="var(--tinta)" stroke-width="3"/><line x1="${x2}" y1="${y2}" x2="${x2}" y2="${y2 + 60}" stroke="var(--tinta)" stroke-width="3"/>
   <g ${tI}><path d="M${x1 - 74} ${y1 + 60} h148 a74 50 0 0 1 -148 0z" fill="var(--sol)"/><text x="${x1}" y="${y1 + 96}" text-anchor="middle" font-family="Fredoka" font-size="30" font-weight="600" fill="#1E2A4A">${nf(inc, 1)}%</text><text x="${x1}" y="${y1 + 50}" text-anchor="middle" font-size="34" class="em">👷💶</text></g>
   <g ${tG}><path d="M${x2 - 74} ${y2 + 60} h148 a74 50 0 0 1 -148 0z" fill="var(--mal)"/><text x="${x2}" y="${y2 + 96}" text-anchor="middle" font-family="Fredoka" font-size="30" font-weight="600" fill="#fff">${nf(sp, 1)}%</text><text x="${x2}" y="${y2 + 50}" text-anchor="middle" font-size="34" class="em">👴👵</text></g>
   <text x="${x1}" y="${y1 - 22}" text-anchor="middle" font-size="21" font-weight="800" fill="var(--tinta)" font-family="Nunito">Recettes</text><text x="${x2}" y="${y2 - 22}" text-anchor="middle" font-size="21" font-weight="800" fill="var(--tinta)" font-family="Nunito">Dépenses</text></svg>`;
}
// Viviendas: cuántas hay para vivir, qué suma y qué resta este año, y cuántas faltan
function vivCard(h) {
  const v = h.viv, k = x => nf(Math.round(x)) + ' mille', mx = Math.max(v.vivir, v.hog), f = h.falta, ley = v.aFuera;
  const it = (e, x, n, d) => Math.abs(x) < 0.5 ? '' : `<div class="vi" ${tip(n, d, (x > 0 ? '+' : '−') + k(Math.abs(x)) + ' logements')} data-e="${e}">${em(e)}<b class="${x > 0 ? 'up' : 'dn'}">${x > 0 ? '+' : '−'}${k(Math.abs(x))}</b><small>${n}</small></div>`;
  return `<section class="card viv"><div class="row sb"><h2>${em('🏠')} Logements</h2><span class="pill" ${tip('Tous les logements du pays', 'Inclut les habités, vides, secondaires et touristiques', nf(v.tot / 1000, 1) + ' M')}>${nf(v.tot / 1000, 1)} millions au total</span></div>
   <div class="vg"><div><span class="f vn">${nf(v.vivir / 1000, 2)} M</span><small>logements habitables</small></div>
   <div class="vb"><div ${tip('Logements habitables', 'Tous sauf vides, résidences secondaires (' + nf(v.vac / 1000, 1) + ' M) et touristiques (' + k(v.tur) + ')', nf(v.vivir / 1000, 2) + ' M')}><i style="width:${v.vivir / mx * 100}%;background:var(--bien)"></i><span>Logements</span></div><div ${tip('Foyers qui ont besoin d’un logement', 'Compte aussi ceux qui voudraient partir et ne peuvent pas', nf(v.hog / 1000, 2) + ' M')}><i style="width:${v.hog / mx * 100}%;background:var(--mal)"></i><span>Foyers</span></div></div>
   <button class="vf ${f > 0 ? 'dn' : 'up'}" ${metTip('falta', ppl(Math.abs(f)))} data-act="sheet"><span class="f vn">${ppl(Math.abs(f))}</span><small>${f > 0 ? 'logements manquants' : 'logements en trop'}</small></button></div>
   <div class="vr"><span class="muted b">Cette année</span>${it('🏗️', v.hecho, 'neufs', 'Logements terminés. Ils montent avec le budget logement et tes lois')}${it('🔑', v.mov, 'vides qu’on occupe', 'Logements vides ou secondaires qui deviennent des résidences principales')}${it('🏚️', -v.viejas, 'vieux', 'Logements trop vieux ou démolis. De plus en plus, quand ceux de 1960 à 1980 vieillissent')}${it('🧳', -v.aTur, v.aTur > 0 ? 'vers le touristique' : 'ne sont plus touristiques', 'Il y a maintenant ' + k(v.tur) + ' locations touristiques')}${it('📜', -ley, ley > 0 ? 'quittent la location' : 'reviennent à la location', 'À cause des lois que tu as votées')}</div></section>`;
}
function paisHTML(h) {
  const p = hAt(G.year - 4); const y = ui.pyrYear && ui.pyrYear <= G.year ? ui.pyrYear : G.year;
  const gap = h.penGap - h.huchaUse;
  const sem = (v, a, b, inv) => { const bad = inv ? v < a : v > b, mid = inv ? v < b : v > a; return bad ? 'red' : mid ? 'amb' : 'ok'; };
  const SC = { red: 'var(--mal)', amb: 'var(--aviso)', ok: 'var(--bien)' };
  const sys = [
    ['🤲', 'Soins', nf(h.waitlist / 1000) + ' k en attente', sem(h.waitlist, 200000, 350000), 'waitlist', 'Aînés qui attendent une aide dépendance'],
    ['⭐', 'Créanciers', ['Feu rouge', 'Feu orange', 'Feu vert'][h.credib], ['red', 'amb', 'ok'][h.credib], 'deficit', 'Ceux qui prêtent au pays surveillent ton déficit et ta dette'],
    ['⚖️', 'Inégalités', 'Gini ' + nf(h.gini, 2), sem(h.gini, 0.31, 0.34), 'gini', 'Comment la richesse est répartie'],
    ['🌳', 'Territoire', nf(h.rural) + ' % rural', sem(h.rural, 12, 14, true), null, 'Population qui vit dans les villages'],
    ['🕶️', 'Souterraine', nf(h.shadow) + ' % du PIB', sem(h.shadow, 14, 18), 'shadow', 'Travail qui ne cotise pas'],
    ['🤖', 'Technologie', 'Salaires ' + nf(h.ws * 100) + ' % PIB', sem(h.ws * 100, 45, 46.5, true), null, 'Part de la richesse qui va aux salaires'],
    ['🌡️', 'Climat', '+' + nf(h.temp, 1) + ' °C', sem(h.temp, 1.7, 2.1), null, 'Réchauffement et ses dégâts'],
  ];
  return `<div class="kpis">
   ${kpi('births', '👶', nf(h.births / 1000) + ' k', 'Naissances par an', h.births - p.births, true, `data-cnt="kb" data-v="${h.births}" data-f="k"`)}
   ${kpi('u', '👷', nf(h.u, 1) + '%', 'Chômage', h.u - p.u, false, `data-cnt="ku" data-v="${h.u}" data-f="pct1"`)}
   ${h.fund > 0.5 ? kpi('debt', '🌱', nf(h.fund) + '%', 'Fonds d’épargne', h.fund - p.fund, true, `data-cnt="kf" data-v="${h.fund}" data-f="pct0"`) : kpi('debt', '🏦', nf(h.debt) + '%', 'Dette du PIB', h.debt - p.debt, false, `data-cnt="kd" data-v="${h.debt}" data-f="pct0"`)}
   ${kpi('hucha', '🐷', nf(h.hucha) + ' Md', 'Réserve', h.hucha - p.hucha, true, '')}
   ${kpi('infl', '🛒', nf(h.infl, 1) + '%', 'Inflation', h.infl - p.infl, false, `data-cnt="ki" data-v="${h.infl}" data-f="pct1"`)}
   ${kpi('afil', '👥', nf(h.afil, 2), 'Cotisants par retraité', h.afil - p.afil, true, `data-cnt="ka" data-v="${h.afil}" data-f="2"`)}</div>
  ${vivCard(h)}
  <div class="split">${pyrCard(y)}
   <section class="card"><h2>${em('⚖️')} Balance des retraites</h2>${balanzaSVG(h)}
    <p class="row" style="justify-content:center;font-size:19px;margin:6px 0">${em(gap > 0 ? '📉' : '📈')} ${gap > 0 ? 'Manque' : 'En trop :'} <b class="f ${gap > 0 ? 'dn' : 'up'}" style="font-size:26px">${nf(Math.abs(gap), 1)} pts de PIB = ${Meur(Math.abs(gap) * h.gdp / 100 / 1e6)}</b></p>
    <p style="text-align:center;margin:0"><span class="pill" style="background:var(--bien-bg);color:var(--bien)" ${metTip('hucha', Meur(h.hucha * 1000))}>${em('🐷')} Réserve : ${h.huchaUse > 0 ? 'couvre ' + nf(h.huchaUse, 2) + ' pts cette année' : G.year < 2033 ? 'pas encore utilisable' : 'pas utilisée'}</span></p></section></div>
  <div class="sys">${sys.map(s => `<button class="kpi" ${tip(s[1], s[5], s[2])} data-e="${s[0]}" ${s[4] ? `data-act="sheet" data-k="${s[4]}"` : ''}><span class="dot ${s[3]}" style="background:${SC[s[3]]}"></span>${em(s[0])}<span class="v">${s[1]}</span><span class="l">${s[2]}</span></button>`).join('')}</div>`;
}

// ----- Presupuesto -----
// [clave, emoji, nombre, qué pasa si subes, qué pasa si bajas, a quién perjudica bajarla (en impuestos, subirla)]
const BROWS = [
  ['pen', '👵', 'Retraites', 'Toutes les retraites montent, la tienne aussi', 'Toutes les retraites baissent, la tienne aussi', 'P'],
  ['san', '🏥', 'Santé', 'On vit plus et le moral monte', 'Listes d’attente, vie plus courte et moral en baisse', 'PW'],
  ['edu', '🎓', 'Éducation', 'Plus de richesse dans 10 ou 15 ans et des jeunes plus contents', 'Rien au début ; ensuite, le pays est plus pauvre', 'Y'],
  ['dep', '🤲', 'Dépendance', 'Moins d’aînés en attente d’aide', 'Plus d’attente et des familles qui arrêtent de travailler pour soigner', 'P'],
  ['par', '👷', 'Allocations chômage', 'Qui perd son emploi vit mieux ; le chômage monte un peu', 'Moins de dépenses et un peu moins de chômage, avec des travailleurs fâchés', 'W'],
  ['viv', '🏠', 'Logement', 'Plus de logements publics : environ 100 000 par an par point de PIB', 'On construit moins et il manque plus de logements', 'Y'],
  ['ayu', '👶', 'Famille et pauvreté', 'Moins de pauvreté et quelques naissances en plus', 'Plus de pauvreté et des jeunes moins bien', 'Y'],
  ['car', '🛣️', 'Routes et trains', 'Plus d’emploi et de richesse en 5 ans environ', 'Économie rapide ; ensuite, le pays se bloque', 'W'],
  ['cie', '🔬', 'Science, énergie et entreprises', 'Plus de richesse dans 10 ans environ', 'Le pays produit moins avec le temps', 'Y'],
  ['seg', '👮', 'Police, pompiers et justice', 'Les gens se sentent plus en sécurité', 'Moral en baisse', 'PW'],
  ['def', '🛡️', 'Défense', 'Protège un peu des crises d’approvisionnement', 'Économise, avec un peu plus de risque à l’extérieur', ''],
  ['amb', '🌳', 'Environnement', 'Moins de dégâts du climat', 'Plus de dégâts par chaleur, sécheresse et crues', ''],
  ['adm', '🏛️', 'Administration et autres', 'Lois et travaux mieux exécutés et moins de fraude', 'Économise, mais tout s’exécute moins bien', ''],
];
const BNAME = Object.fromEntries(BROWS.map(r => [r[0], r[2]])); BNAME.imp = 'Impôts';
const budLast = () => { const L = G.budget || []; return L.length ? L[L.length - 1].b : {}; };
const budOn = () => G.phase === 'topics' && !G.dead;
const budDraft = () => { if (!ui.bud || ui.budK !== key()) { ui.bud = Object.assign(Object.fromEntries(E.BKEYS.map(k => [k, 0])), budLast()); ui.budK = key(); } return ui.bud; };
const budDirty = () => { const a = budDraft(), b = budLast(); return E.BKEYS.some(k => (a[k] || 0) !== (b[k] || 0)); };
const budRich = () => { const h = hNow(); return h.fund > 0.5 && !h.resc; };
const budTopOf = k => budRich() || Math.max(budLast()[k] || 0, budDraft()[k] || 0) > E.BUD[k].max ? E.topOf(k) : E.BUD[k].max; // con fondo de ahorro, barras el doble de largas
const budLeft = (d, h) => { const t = budSums(d, h); return t.i - t.g; };
function budSpread() { // reparte lo que sobra subiendo todas las partidas por igual, de 5 en 5
  const h = hNow(), d = budDraft(); if (inRescue()) return; let moved = 0;
  for (let go = true; go;) { go = false; for (const r of BROWS) { const k = r[0], v = (d[k] || 0) + 5; if (v > budLim(k).hi) continue; const t = Object.assign({}, d, { [k]: v }); if (budLeft(t, h) < 0) continue; d[k] = v; go = true; moved = 1; } }
  render(); FX.sfx(moved ? 'coin' : 'alarm'); if (!moved) FX.toast(em('🪙') + ' Pas assez de surplus pour monter une autre barre');
}
function budLim(k) { // hasta dónde deja mover la barra: rescate y grupos plantados
  const L = E.BUD[k], cur = budLast()[k] || 0, lk = lockedGroups().map(g => g.k).join(''); let lo = L.min, hi = budTopOf(k), why = '';
  const hurt = [...(k === 'imp' ? 'WY' : BROWS.find(r => r[0] === k)[5])].filter(c => lk.includes(c));
  if (hurt.length) { if (k === 'imp') hi = Math.min(hi, cur); else lo = Math.max(lo, cur); why = 'Nuit à ceux-ci : ' + listTxt(GRP.filter(g => hurt.includes(g.k)).map(g => g.los)) + ', au moral à zéro'; }
  if (inRescue() && k !== 'imp') { hi = Math.min(hi, 0); lo = Math.min(lo, hi); why = 'Pays sous sauvetage : pas de hausse des dépenses'; }
  return { lo, hi, why };
}
const budWith = d => { const L = (G.budget || []).filter(b => b.year !== G.year); L.push(Object.assign({ year: G.year, b: Object.assign({}, d) }, G.retired ? { post: 1 } : null)); return L; };
function budAmt(k, p, h) { // puntos de PIB de cada partida con un p % de cambio
  const b = E.BUD[k].base, ch = b * p / 100;
  if (k === 'pen') return h.penSpend / h.penK * (1 + p / 100);
  if (k === 'san') return h.health + ch; if (k === 'edu') return h.edu + ch;
  if (k === 'dep') return h.depSpend * (1 + 0.8 * (p - h.B.dep) / 100);
  if (k === 'par') return h.jobless / (1 + h.B.par / 100) * (1 + p / 100);
  if (k === 'imp') return h.taxes + b * (p - h.B.imp) / 100;
  return b + ch;
}
const M_ = (v, h) => Meur(v * h.gdp / 100 / 1e6);
function budSums(d, h) {
  const g = BROWS.reduce((s, r) => s + budAmt(r[0], d[r[0]] || 0, h), 0) + h.laws + h.interest - h.aust;
  const g0 = BROWS.reduce((s, r) => s + budAmt(r[0], h.B[r[0]] || 0, h), 0) + h.laws + h.interest - h.aust;
  const imp = budAmt('imp', d.imp || 0, h), oth = g0 - (h.deficit - h.leak) - h.taxes - h.contrib - h.meiRev - h.fundUse; // otros ingresos: tasas, fondos europeos, empresas públicas
  const i = imp + h.contrib + h.meiRev + oth + h.fundUse, leak = E.leakOf(i - g); // de un superávit grande se pierde buena parte
  return { g, imp, cot: h.contrib + h.meiRev, oth, leak, i: i - leak };
}
function budTop(d, h) {
  const t = budSums(d, h), gap = t.g - t.i, mx = Math.max(t.g, t.i) * 1.02;
  return `<div class="btot"><div ${tip('Recettes', 'Impôts ' + nf(t.imp, 1) + ' · cotisations ' + nf(t.cot, 1) + ' · autres ' + nf(t.oth, 1) + (h.fundUse > 0.05 ? ' · fonds ' + nf(h.fundUse, 1) : '') + ' (en % du PIB)', M_(t.i, h))}><b>${em('🪙')} Recettes</b><span class="f">${M_(t.i, h)}</span><i style="width:${t.i / mx * 100}%;background:var(--bien)"></i></div>
   <div ${tip('Dépenses', 'Tous les postes, les intérêts et les lois votées, moins les coupes forcées', nf(t.g, 1) + ' % du PIB')}><b>${em('💸')} Dépenses</b><span class="f">${M_(t.g, h)}</span><i style="width:${t.g / mx * 100}%;background:var(--mal)"></i></div>
   <div class="gap ${gap > 0 ? 'dn' : 'up'}"><b>${gap > 0 ? 'Il manque chaque année' : 'En trop chaque année'}</b><span class="f">${M_(Math.abs(gap), h)}</span><small>${nf(Math.abs(gap), 1)} % du PIB${gap > 0 ? (h.fund > 0 ? ' · sort du fonds' : ' · va à la dette') : (h.debt > 0 ? ' · baisse la dette' : ' · va au fonds d’épargne')}</small></div></div>${t.leak > 0.5 ? `<p class="small b" style="margin:10px 0 0">${em('🕳️')} Avec un tel excédent, on perd encore ${M_(t.leak, h)} par an : on encaisse moins et les gens exigent moins d’impôts. Si tu le dépenses dans les barres, rien n’est perdu.</p>` : ''}${-gap > 0.05 && budOn() && !h.resc ? `<div class="left"><span>${em('🪙')} Tu peux répartir <b>${M_(-gap + t.leak, h)}</b> par an sans ${h.debt > 0 ? 'augmenter la dette' : 't’endetter'}${h.debt > 100 ? '. Avec autant de dette, mieux vaut en garder une partie' : ''}</span><button class="btn pri" data-act="budspread" ${tip('Répartir le surplus', 'Monte toutes les barres de dépenses également jusqu’à utiliser le surplus de l’année. Tu peux ensuite les ajuster', '')}>Répartir dans les barres</button></div>` : ''}`;
}
function budRow(r, d, h) {
  const k = r[0], L = E.BUD[k], v = d[k] || 0, a = budAmt(k, v, h), lim = budLim(k), mx = budTopOf(k), rng = mx - L.min, on = budOn(), cur = budLast()[k] || 0;
  return `<div class="brow ${lim.why ? 'lk' : ''}" data-row="${k}"><span class="bi em">${r[1]}</span><div class="bn" ${tip(r[2], '▲ ' + r[3] + '. ▼ ' + r[4], lim.why ? '🔒 ' + lim.why : 'Aujourd’hui : ' + nf(a, 1) + ' % du PIB')} data-e="${r[1]}"><b>${r[2]}${lim.why ? ' 🔒' : ''}</b><small data-ba="${k}">${M_(a, h)}</small></div>
   ${on ? `<button class="mo bst" data-bst="-5" aria-label="Baisser ${r[2]}">−</button><button class="mo bst b2" data-bst="5" aria-label="Augmenter ${r[2]}">+</button>` : ''}<div class="bs"><i class="z" style="left:${-L.min / rng * 100}%"></i>${cur ? `<i class="z c" style="left:${(cur - L.min) / rng * 100}%"></i>` : ''}<input type="range" min="${L.min}" max="${mx}" step="5" value="${v}" data-bud="${k}" aria-label="${r[2]} : changement en %" aria-valuetext="${budSay(k, v, a, h)}" ${on ? '' : 'disabled'} style="--p:${(v - L.min) / rng * 100}%;--z:${-L.min / rng * 100}%"></div>
   <span class="bp f ${budCls(k, v)}" data-bp="${k}">${v ? sg(v, 0) + ' %' : '='}</span>${k === 'viv' ? casasRow(d) : ''}</div>`;
}
const budSay = (k, v, a, h) => (v ? sg(v, 0) + ' %' : 'comme toujours') + ', ' + M_(a, h);
const budCls = (k, v) => !v ? 'muted' : (k === 'imp' ? v > 0 : v < 0) ? 'dn' : 'up';
function presuHTML(h) {
  const d = budDraft(), on = budOn();
  const fix = (e, n, v, t, c = '') => `<div class="brow fx ${c}" ${tip(n, t, nf(Math.abs(v), 1) + ' % du PIB')} data-e="${e}"><span class="bi em">${e}</span><div class="bn"><b>${n}</b><small>${v < 0 ? '−' : ''}${M_(Math.abs(v), h)}</small></div><div class="fxb"><i style="width:${Math.min(100, Math.abs(v) / 20 * 100)}%"></i></div><span class="bp muted">🔒</span></div>`;
  const dp = x => Math.min(100, x / (E.DEFAULT_AT * 1.04) * 100);
  return `<section class="card"><div class="row sb"><h2>${em('💰')} Budget · ${CN()} · ${G.year}</h2><span class="pill">${on ? 'Bouge les barres et appuie sur « Approuver »' : G.phase === 'dilemma' ? 'D’abord, le dilemme' : 'Seulement pour voir'}</span></div>
    <div id="btop">${budTop(d, h)}</div>
    <div class="dmet" ${tip('Dette : ' + nf(h.debt) + ' % du PIB', 'À ' + nf(E.CUTS_ON) + ' % commencent les coupes forcées, à ' + nf(E.RESC_ON) + ' % arrive le sauvetage et à ' + nf(E.DEFAULT_AT) + ' % le pays fait faillite', 'Intérêt : ' + nf(h.i, 1) + ' %')} data-e="🏦"><b>${em('🏦')} Dette ${nf(h.debt)} %</b><div class="dbar"><span style="width:${dp(h.debt)}%;background:${h.debt > E.RESC_ON ? 'var(--mal)' : h.debt > E.CUTS_ON ? 'var(--aviso)' : 'var(--bien)'}"></span>${[[E.CUTS_ON, '✂️', 'Coupes'], [E.RESC_ON, '🚨', 'Sauvetage'], [E.DEFAULT_AT, '💥', 'Faillite']].map(x => `<i style="left:${dp(x[0])}%"></i><em style="left:${dp(x[0])}%">${x[1]} ${nf(x[0])}</em>`).join('')}</div></div></section>
   ${on ? `<button class="mo vprev" data-act="verprev"><span>${em('🔮')}<small>Voir ce qui change</small></span></button>` : ''}
   ${h.fund > 0.5 ? `<div class="fundb" ${tip('Fonds d’épargne', 'Avec la dette à zéro, le surplus est épargné et croît de 3 % par an, en plus des prix. Si l’argent manque une année, il sort d’ici avant d’emprunter', M_(h.fund, h))} data-e="🌱">${em('🌱')}<div><b>Fonds d’épargne : ${M_(h.fund, h)}</b><span>C’est ${nf(h.fund)} % du PIB. Cette année, il met ${M_(h.fundUse, h)} pour les retraites. Tant qu’il y a un fonds, les barres de dépenses vont plus loin.</span></div></div>` : ''}
   ${h.resc ? `<div class="lockb">${em('🚨')}<div><b>Le pays est sous sauvetage</b><span>Les hausses de dépenses ne comptent pas et les lois chères vont à moitié. Baisse la dette sous ${nf(E.RESC_OFF)} % pour décider de nouveau.</span></div></div>` : ''}
   ${modCard()}
   <section class="card"><h2 style="font-size:21px">${em('🪙')} D’où vient l’argent</h2><div class="bgrid one">${budRow(['imp', '🧾', 'Impôts', 'Plus d’argent rentre, mais ça fâche tout le monde, surtout ceux qui travaillent, et freine l’économie', 'Les gens sont plus contents, mais moins d’argent rentre', ''], d, h)}${fix('👷', 'Cotisations', h.contrib + h.meiRev, 'Ce que paient travailleurs et entreprises pour les retraites. Change avec l’emploi et tes votes')}${h.fund > 0.5 ? fix('🌱', 'Fonds d’épargne', h.fundUse, 'Chaque année, il met 3 % de l’épargne pour payer les retraites. Déjà épargné : ' + M_(h.fund, h)) : ''}</div></section>
   <section class="card"><h2 style="font-size:21px">${em('💸')} À quoi il sert</h2><div class="bgrid">${BROWS.map(r => budRow(r, d, h)).join('')}${fix('🏦', 'Intérêts de la dette', h.interest, 'On ne peut pas y toucher : ça ne baisse que si la dette baisse. Intérêt moyen : ' + nf(h.i, 1) + ' %')}${fix('📜', 'Lois que tu as votées', h.laws, h.laws < 0 ? 'Tes votes économisent de l’argent' : 'Ce que coûtent tes votes dans Décider')}${h.aust > 0.05 ? fix('✂️', 'Coupes forcées', -h.aust, 'Avec autant de dette, toutes les barres baissent seules d’environ ' + nf(1.6 * h.aust) + ' %', 'cut') : ''}</div>
    <p class="small muted" style="margin:12px 0 0">${window.INICIO[WORLD.me] && !'GBR USA CAN MEX CHL BRA MAR CHN IND JPN KOR AUS TUR'.includes(WORLD.me) || E.cty().es ? 'Point de départ : dépenses réelles du pays en 2024. <a href="https://ec.europa.eu/eurostat/databrowser/view/gov_10a_exp/default/table" target="_blank" rel="noopener">Eurostat</a>.' : 'Point de départ : dépenses du pays, approximatives.'} Le trait marque « comme toujours ». Les changements mettent 3 ans à s’appliquer.</p></section>`;
}
function budProj(d) {
  const mk = JSON.stringify(d), m = cache('bp', () => ({})); if (m[mk]) return m[mk];
  const y12 = Math.min(G.year + 12, simEnd()), y4 = Math.min(G.year + 4, y12), bu = budWith(d), c = x => base(Object.assign({ decisions: G.decisions }, x));
  const j0 = jubNow(), j1 = budDirty() ? E.retirement(c({ budget: bu })) : j0, at = (j, y) => j.H[y - Y0];
  return m[mk] = { y4, y12, a: [at(j0, y4), at(j0, y12)], b: [at(j1, y4), at(j1, y12)], j0, j1, s0: scoreOf(j0, y12).total, s1: scoreOf(j1, y12).total };
}
function budPrev() {
  const d = budDraft(), p = budProj(d), dirty = budDirty(), on = budOn();
  const pc = h => h.gdp / h.tot / 1000, e0 = h => (h.e0m + h.e0f) / 2;
  const rows = [['🏦', 'Dette', h => h.debt, 0, -1, ' %'], ['✂️', 'Coupes forcées', h => h.aust, 1, -1, ''], ['👷', 'Chômage', h => h.u, 1, -1, ' %'], ['📈', 'Richesse par personne', pc, 1, 1, ' k€'], ['🏠', 'Logements manquants', h => Math.max(0, h.falta / 1e6), 2, -1, ' M'], ['❤️', 'Espérance de vie', e0, 1, 1, ''], ['🧓', 'Pauvreté des aînés', h => h.poverty, 0, -1, ' %'], ['👴', 'Moral retraités', h => h.moodP, 0, 1, ''], ['💼', 'Moral travailleurs', h => h.moodW, 0, 1, ''], ['🎒', 'Moral jeunes', h => h.moodY, 0, 1, '']];
  if ([...p.a, ...p.b].some(x => x.fund > 0.5)) rows.splice(1, 0, ['🌱', 'Fonds d’épargne', h => h.fund, 0, 1, ' %']);
  const cell = (r, i) => { const x = r[2](p.a[i]), y = r[2](p.b[i]); const same = nf(x, r[3]) === nf(y, r[3]); return `<b class="${same ? '' : (y - x) * r[4] > 0 ? 'up' : 'dn'}">${nf(y, r[3])}${r[5]}</b>`; };
  const dj = p.j1.total - p.j0.total, ds = p.s1 - p.s0; const resc = p.b.some(h => h.resc) && !p.a.some(h => h.resc);
  return `<section class="card prev bprev"><h2>${em('🔮')} ${dirty ? 'Si tu l’approuves' : 'Si tu ne changes rien'}</h2>
    <div class="btab"><span></span><span class="muted">${p.y4}</span><span class="muted">${p.y12}</span>${rows.map(r => `<span>${em(r[0])} ${r[1]}</span>${cell(r, 0)}${cell(r, 1)}`).join('')}</div>
    ${resc ? `<div class="alert bad">${em('🚨')} Avec ce budget, le sauvetage arrive</div>` : ''}
    ${p.b[1].txUp > 1 ? `<div class="alert bad"><span style="flex:none">${em('😠')}</span><span>${p.b[1].both > 0.5 ? 'Les gens paient plus et reçoivent moins : tous se fâchent' : 'Les gens paient plus d’impôts : le moral baisse'}, et l’économie ralentit</span></div>` : ''}
    ${p.b[1].cut > 2.5 ? `<div class="alert bad"><span style="flex:none">${em('📢')}</span><span>Tes coupes font ${nf(p.b[1].cut, 1)} points de PIB : du chômage au début et des manifs tant qu’elles durent</span></div>` : ''}
    ${dirty ? `<p class="small muted" style="margin:8px 0 0">En couleur, ce qui change par rapport à ne rien toucher.</p>` : ''}</section>
   <section class="me-card"><h2 style="font-size:23px">${em('🏖️')} ${G.retired ? 'Ce qu’il te reste à toucher' : 'Ta retraite'}</h2><div class="big" style="font-size:36px">${eur(p.j1.total - (G.retired ? p.j1.got : 0))}</div>
    <div class="b" style="color:${Math.abs(dj) < 500 ? '#C9CEDD' : dj > 0 ? '#7FE0B0' : '#FF9A88'};font-size:18px">${Math.abs(dj) < 500 ? 'Sans changement' : sg(Math.round(dj / 1000) * 1000, 0) + ' €'}</div>
    <div class="nota" ${tip('Ta note', 'De combien ta note changerait dans 12 ans', '')}><b>🏅 Note en ${p.y12}</b><b class="f" style="font-size:24px;color:${Math.abs(ds) < 0.1 ? '#C9CEDD' : ds > 0 ? '#7FE0B0' : '#FF9A88'}">${sg(ds, 1)} pts</b></div></section>
   ${on ? `<div class="bbtn"><button class="btn pri" data-act="budok" ${dirty ? '' : 'disabled'}>${em('✅')} Approuver le budget</button><button class="btn" data-act="budback" ${dirty ? '' : 'disabled'}>Annuler</button><button class="btn" data-act="budzero">Tout comme toujours</button></div>` : ''}`;
}
// Casas que consigue la barra de vivienda dentro de 12 años, frente a dejarla como siempre
function budCasas(d) {
  const y = G.year + 12, go = v => E.run(base({ decisions: G.decisions, budget: budWith(Object.assign({}, d, { viv: v })), until: y, noCrisis: true })).H[y - Y0], b = go(d.viv || 0);
  return { y, n: d.viv ? Math.round((b.viv.vivir - go(0).viv.vivir) / 5) * 5000 : 0, falta: b.falta };
}
const casitas = n => { const k = Math.min(14, Math.max(n ? 1 : 0, Math.round(Math.abs(n) / 50000))); return Array(k).fill(`<i class="em">${n > 0 ? '🏠' : '🏚️'}</i>`).join(''); };
function casasRow(d) {
  const c = budCasas(d); ui.casas = c.n;
  return `<div class="cas" ${tip('Logements grâce à cette barre', 'Différence par rapport à la laisser comme toujours. Chaque petite maison en vaut environ 50 000. Construire prend du temps : le chiffre est pour ' + c.y, '')} data-e="🏠"><span class="cn f ${c.n > 0 ? 'up' : c.n < 0 ? 'dn' : 'muted'}" id="casN">${sg(c.n, 0)}</span><span class="b"> logements en <span id="casY">${c.y}</span></span><span class="ci" id="casI" aria-hidden="true">${casitas(c.n)}</span><small id="casF">${casasF(c)}</small></div>`;
}
const casasF = c => c.falta > 0 ? 'Il manquerait ' + ppl(c.falta) : 'Il ne manquerait plus de logements';
function casasMove(d) { // el número corre hasta su nuevo valor mientras se mueve la barra
  const el = $('#casN'); if (!el) return; const c = budCasas(d), from = ui.casas || 0, t0 = performance.now(), id = ui.casT = (ui.casT || 0) + 1;
  el.className = 'cn f ' + (c.n > 0 ? 'up' : c.n < 0 ? 'dn' : 'muted'); $('#casI').innerHTML = casitas(c.n); $('#casF').textContent = casasF(c);
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { ui.casas = c.n; el.textContent = sg(c.n, 0); return; }
  const step = now => { if (id !== ui.casT || !el.isConnected) return; const p = Math.min(1, Math.max(0, (now - t0) / 450)), v = Math.round((from + (c.n - from) * (1 - Math.pow(1 - p, 3))) / 1000) * 1000; ui.casas = p < 1 ? v : c.n; el.textContent = sg(ui.casas, 0); if (p < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}
function budInput(el) {
  const k = el.dataset.bud, d = budDraft(), lim = budLim(k), L = E.BUD[k], h = hNow(); let v = +el.value;
  const c = Math.max(lim.lo, Math.min(lim.hi, v)); if (c !== v) { v = c; el.value = v; if (!ui.budT || Date.now() - ui.budT > 2500) { ui.budT = Date.now(); FX.sfx('alarm'); FX.shake(el.closest('.brow')); FX.toast(em('🔒') + ' ' + esc(lim.why)); } }
  if (d[k] === v) return; d[k] = v; FX.sfx('select');
  el.style.setProperty('--p', (v - L.min) / (+el.max - L.min) * 100 + '%');
  const p = document.querySelector(`[data-bp="${k}"]`); p.textContent = v ? sg(v, 0) + ' %' : '='; p.className = 'bp f ' + budCls(k, v); el.setAttribute('aria-valuetext', budSay(k, v, budAmt(k, v, h), h));
  document.querySelector(`[data-ba="${k}"]`).textContent = M_(budAmt(k, v, h), h); $('#btop').innerHTML = budTop(d, h); const nm = $('#nm-presu'); if (nm) nm.outerHTML = navTag('presu', h);
  casasMove(d);
  clearTimeout(ui.budP); ui.budP = setTimeout(renderAside, 90);
}
// ----- La gran reforma: cambiar de modelo de pensiones, una vez por partida -----
const modNow = () => G.decisions.find(d => (D.OPT[d.id] || {}).mod);
const modOf = id => D.MODELS.find(m => m.id === id);
const modCur = () => modOf((modNow() || { id: 'mod_rep' }).id);
const modCalm = () => G.phase !== 'crisis' && !gapWarned(); // aún no hay un problema a la vista
const modDec = id => mkDec(id, G.phase === 'crisis' ? { cri: 1 } : modCalm() ? { calm: 1 } : null);
function modWhy(m) { // por qué no se puede aprobar ahora
  if (modNow()) return 'Tu as déjà fait la grande réforme en ' + modNow().year; if (!budOn() && G.phase !== 'crisis') return G.phase === 'dilemma' ? 'D’abord, résous le dilemme' : 'On ne peut pas changer maintenant';
  const bk = forced() ? [] : modCalm() ? lockedGroups() : blockers(m); if (bk.length) return 'Nuit à ceux-ci : ' + listTxt(bk.map(g => g.los)) + ', au moral à zéro';
  if (inRescue() && m.id !== 'mod_noc') return 'Le pays est sous sauvetage : il ne peut pas payer ce changement'; return '';
}
function modProj(id) {
  const m = cache('mp', () => ({})); if (m[id]) return m[id];
  const j = id === modCur().id ? jubNow() : E.retirement(base({ decisions: [...G.decisions, modDec(id)] })), y1 = Math.min(G.year + 12, j.H.at(-1).y), y2 = Math.min(G.year + 40, j.H.at(-1).y);
  return m[id] = { j, y1, y2, a: j.H[y1 - Y0], b: j.H[y2 - Y0] };
}
function modCard() {
  const c = modCur(), n = modNow();
  return `<section class="card modc"><span class="em big">${c.em}</span><div><h2 style="font-size:21px">Modèle de retraites : ${c.ti}</h2><p>${n ? `Tu l’as changé en ${n.year}. Le nouveau modèle met des décennies à arriver complètement.` : 'C’est celui de toujours. Tu peux le changer pour celui d’un autre pays, une seule fois dans la partie.'}</p></div><button class="btn${n ? '' : ' pri'}" data-act="modelo">${n ? 'Voir les modèles' : 'Changer de modèle'}</button></section>`;
}
function modeloHTML() {
  const c = modCur(), id = ui.ms || c.id, m = modOf(id), p = modProj(id), q = modProj(c.id), same = id === c.id, why = same ? '' : modWhy(m);
  const row = (e, n, f, d, good, un) => { const cell = (x, y) => `<b class="${same || nf(x, d) === nf(y, d) ? '' : (x - y) * good > 0 ? 'up' : 'dn'}">${nf(x, d)}${un}</b>`; return `<span>${em(e)} ${n}</span>${cell(f(p.a), f(q.a))}${cell(f(p.b), f(q.b))}`; };
  const dp = p.j.pen - q.j.pen;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="mh"><div class="modal"><div class="row sb"><h1 id="mh" style="font-size:32px">${em('🏛️')} La grande réforme</h1><button class="q" data-act="closemodal" aria-label="Fermer">✕</button></div>
   <p style="margin:6px 0 16px">Quatre façons de payer les retraites. Appuie sur une pour voir d’où elle vient, ce qui s’est passé et ce qu’elle ferait ici. Tu ne peux changer qu’une fois.</p>
   ${modNow() ? '' : `<div class="modm ${modCalm() ? 'a' : 'g'}">${G.phase === 'crisis' ? em('🚨') + ' <b>En pleine crise :</b> les gens le comprennent et se fâchent moitié moins, mais il y a moins d’argent pour le payer.' : modCalm() ? em('😠') + ' <b>On ne voit pas encore le problème :</b> si tu changes maintenant, les trois groupes se fâchent plus. En échange, le modèle a plus d’années pour agir.' : em('⚖️') + ' <b>Les retraites sont en déséquilibre :</b> les gens voient déjà qu’il faut changer.'}</div>`}
   <div class="mods" role="radiogroup" aria-label="Modèles">${D.MODELS.map(x => `<button class="mod" role="radio" aria-checked="${x.id === id}" data-mod="${x.id}"><span class="em">${x.em}</span><b>${x.ti}</b><small>${x.pa}${x.id === c.id ? ' · en vigueur' : ''}</small></button>`).join('')}</div>
   <div class="modg"><div><h2>${m.ti} · ${m.pa}</h2><p style="font-size:18px">${m.x}</p>
     <h3>${em('🌱')} Pourquoi il est né : ${lo(m.why)}</h3><p>${m.or}</p>
     <h3>${em('🌍')} Ce qui s’est vraiment passé</h3><p>${m.re}${m.es ? ' ' + m.es : ''}</p>
     <p class="small muted">${m.src.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(' · ')}</p></div>
    <div class="modr"><h2 style="font-size:21px">${same ? 'Si tu continues comme maintenant' : 'Si le pays change maintenant'}</h2>
     ${m.ch ? `<ul>${m.ch.map(t => `<li class="${t[0] === '▲' ? 'up' : 'dn'}">${t}</li>`).join('')}</ul>` : ''}
     <div class="btab"><span></span><span class="muted">${p.y1}</span><span class="muted">${p.y2}</span>${row('🧓', 'Dépenses de retraites', h => h.penSpend, 1, -1, ' %')}${row('👷', 'Cotisations', h => h.contrib, 1, 1, ' %')}${row('🏦', 'Dette', h => h.debt, 0, -1, ' %')}${row('✂️', 'Coupes forcées', h => h.aust, 1, -1, '')}${row('👵', 'Pauvreté des aînés', h => h.poverty, 0, -1, ' %')}</div>
     <div class="modp"><span>${em('🏖️')} Ta première retraite</span><b class="f">${nf(p.j.pen)} €</b><small>${G.retired ? 'Tu es déjà à la retraite : ta pension ne change pas de modèle' : same ? 'par mois' : `par mois · <span class="${dp > 0 ? 'up' : 'dn'}">${sg(Math.round(dp), 0)} €</span>${p.j.privSup > 1 ? ` · ${nf(p.j.privSup)} € viennent de ton épargne` : ''}`}</small></div>
     <p class="small muted">Dépenses, cotisations et dette, en % du PIB. Estimation du jeu.</p>
     ${same ? '' : `<button class="btn pri" data-act="modok" ${why ? 'disabled' : ''}>${em('🏛️')} Approuver la grande réforme</button>${why ? `<p class="small" style="margin:8px 0 0">${em('🔒')} ${why}</p>` : ''}`}</div></div></div></div>`;
}
function modApprove() {
  const m = modOf(ui.ms); if (!m || !m.ef || modWhy(m)) return;
  const cr = G.phase === 'crisis'; G.decisions.push(modDec(m.id)); C = {}; ui.modal = null; ui.ms = null; save(); FX.sfx('stamp'); if (cr) crisisEnd(); else render();
  FX.toast(em(m.em) + ' Grande réforme approuvée : ' + m.ti + '. Il faudra des décennies pour l’appliquer en entier');
}
function budApprove() {
  if (!budOn() || !budDirty()) return; const d = budDraft(); G.budget = budWith(d); C = {}; ui.bud = null; save(); FX.sfx('stamp'); render();
  FX.toast(em('💰') + ' Budget approuvé : effet peu à peu en 3 ans');
}

// ----- Decidir -----
function decidirHTML(h) {
  if (G.phase !== 'topics') return `<section class="card"><h2>${em('🗳️')} Consultation citoyenne</h2><p class="b">${G.phase === 'dilemma' ? 'D’abord, le dilemme du tour.' : 'Le tour est fini. Continue dans la fenêtre ouverte.'}</p></section>`;
  const d = D.DILEMMAS.find(x => x.id === G.dil); const dc = G.choice[G.dil];
  const tid = G.rt[G.ti]; const tp = D.TOPIC[tid];
  const stp = [`<span class="st done" ${tip('Dilemme résolu', d.t, d.o[dc] ? d.o[dc].ti : '')}>${em('⚡')} Dilemme</span>`];
  G.rt.forEach((t, i) => { const c = D.CATS[D.TOPIC[t].cat]; stp.push(`<span class="ln ${i <= G.ti ? 'on' : ''}"></span><span class="st ${i < G.ti ? 'done' : i === G.ti ? 'now' : ''}" ${tip('Sujet ' + (i + 1) + ': ' + c[0], D.TOPIC[t].t, i < G.ti ? 'Voté : ' + voteName(t) : '')}>${i < G.ti ? em('✅') : ic(c[1])} ${esc(c[0])}</span>`); });
  stp.push(`<span class="ln"></span><span class="st" ${tip('Le Journal', 'Après les trois votes, 4 ans passent et le journal arrive', '')}>${em('📰')} ${nextYear()}</span>`);
  const opts = tp.o.filter(o => !(o.id === 'capitaliza' && modNow())).sort((a, b) => D.FAM[a.f].pos - D.FAM[b.f].pos);
  opts.push({ id: 'N:' + tid, f: 'N', ti: 'Ne rien changer', de: tp.nt, ch: [['scales', '=', tp.nt, 0]], ex: ['n'], ef: [] });
  const fk = fresh('t' + G.round + '-' + G.ti);
  return `<div class="steps">${stp.join('')}</div>
   <section class="ask${fk}">${ic(D.CATS[tp.cat][1])}<div><small>CONSULTATION CITOYENNE · SUJET ${G.ti + 1} SUR ${G.rt.length} · ${esc(D.CATS[tp.cat][0].toUpperCase())}</small><h1>Les partis te demandent : ${esc(tp.t)}</h1><p>${subline(tid, h)}</p></div></section>
   ${lockBanner()}
   <div class="opts" role="radiogroup" aria-label="Propositions">${opts.map((o, i) => optCard(o, i, fk)).join('')}</div>
   <div class="split2">${marchaHTML()}<button class="mo vprev" data-act="verprev" ${ui.sel ? '' : 'disabled'}>${prevBtn()}</button><button class="vote" data-act="vote" ${ui.sel ? '' : 'disabled'}>${em('🗳️')}<span>Voter<small>Il compte 100 % · ${G.ti + 1}/${G.rt.length}</small></span></button></div>`;
}
const prevBtn = () => { // móvil: resumen de lo que cambia, junto al botón de votar
  if (!ui.sel) return `<span>${em('👆')} Choisis<small>une proposition</small></span>`;
  if (ui.sel.startsWith('N:')) return `<span>${em('⏸️')} Pareil<small>Voir le détail</small></span>`;
  const d = preview(ui.sel).ds, m = (d[0] + d[1]) / 2; return `<span><b class="${Math.abs(m) < 0.05 ? '' : m > 0 ? 'up' : 'dn'}">🏅 ${Math.abs(m) < 0.05 ? '=' : sg(m, 1)}</b><small>Voir ce qui change</small></span>`;
};
function lockBanner() {
  const L = lockedGroups(); const rb = inRescue() ? `<div class="lockb">${em('🚨')}<div><b>Le pays est sous sauvetage</b><span>La dette est à ${nf(hNow().debt)} % du PIB. Tu ne peux rien approuver qui coûte de l’argent tant qu’elle n’est pas sous ${nf(E.RESC_OFF)} %. Regarde le budget.</span></div><button class="btn" style="flex:none;white-space:nowrap;color:var(--tinta)" data-tab="presu">Voir le budget</button></div>` : '';
  if (!L.length) return rb;
  return rb + `<div class="lockb">${em('🔒')}<div><b>${cap(listTxt(L.map(g => g.los)))} n’en peuvent plus</b><span>Leur moral est tombé à zéro. Tu ne peux rien voter qui leur nuise avant le retour à ${FREE}.</span></div><span class="lg">${L.map(g => em(g.e) + '<b>' + nf(hNow()[g.m]) + '</b>').join('')}</span></div>`;
}
function voteName(t) { const v = G.votes.find(x => x.topic === t && x.year === G.year); if (!v) return ''; return v.opt.startsWith('N:') ? 'ne rien toucher' : D.OPT[v.opt].ti.toLowerCase(); }
function subline(tid, h) {
  const tp = D.TOPIC[tid];
  if (tp.cat === 'pen' || tid === 'como_pagar' || tid === 'mei') return `⚖️ Déficit des retraites : ${nf(h.penGap, 1)} pts de PIB = ${Meur(h.penGap * h.gdp / 100 / 1e6)} par an`;
  if (tp.cat === 'tra') return `👷 Chômage : ${nf(h.u, 1)} % = ${ppl(h.u / 100 * h.L)} personnes`;
  if (tid === 'vivienda' || tid === 'alquiler') return `🏠 ${nf(h.viv.vivir / 1000, 1)} millions de logements habitables · ${h.falta > 0 ? 'il manque ' + ppl(h.falta) : 'aucun logement ne manque'}`;
  if (tp.cat === 'fam') return `👶 Naissances : ${ppl(h.births)} par an · ${nf(h.icf, 2)} enfants par femme`;
  if (tp.cat === 'inm') return `🛬 Solde migratoire : ${sg(h.mig, 0)} mille personnes par an`;
  if (tp.cat === 'esc') return `🛒 Inflation : ${nf(h.infl, 1)} % · dépendances extérieures : ${h.dep.map(x => nf(x, 1)).join(' · ')}`;
  if (tid === 'cuidados') return `🤲 Liste d’attente : ${ppl(h.waitlist)} personnes`;
  return `🏦 Déficit public : ${nf(h.deficit, 1)} % du PIB · dette ${nf(h.debt)} %`;
}
function knownHidden(oid) { const L = []; for (const k in G.disc) if (k.startsWith(oid + '@')) { const i = +k.split('#')[1]; const h = (D.OPT[oid].hid || [])[i]; if (h) L.push(h.t); } return [...new Set(L)]; }
function optCard(o, i, fk) {
  const F = o.f === 'N' ? { n: 'Ne rien changer', c: '#B8BCC8', bg: '#F0F1F4' } : D.FAM[o.f]; const sel = ui.sel === o.id; const t = (o.ex || ['n'])[0]; const risk = { n: 1, g: 2, a: 2, i: 3 }[t];
  const lag = lagOf(o); const kh = o.id.startsWith('N:') ? [] : knownHidden(o.id); const on = inForce(o.id), bk = o.f === 'N' || on ? [] : blockers(o), rs = !on && !bk.length && o.f !== 'N' && rescued(o.id), co = o.f === 'N' || on ? 0 : costOf(o.id);
  return `<div class="opt${fk}${bk.length || on || rs ? ' locked' : ''}" role="radio" tabindex="0" aria-checked="${sel}" ${bk.length || on || rs ? 'aria-disabled="true"' : ''} data-sel="${o.id}" style="--c:${F.c};--bg:${F.bg};--i:${i}">
   <div class="hd"><span class="fam">${F.n}</span>${o.f !== 'N' ? `<button class="q" data-q="${o.id}" aria-label="C’est quoi ? ${esc(o.ti)}" aria-expanded="false">?</button>` : ''}</div>
   <h3>${esc(o.ti)}</h3><div class="efs">${chipsOf(o)}</div>
   ${on ? `<div class="lockt on" ${tip('Déjà en vigueur', 'Tu l’as approuvée avant et elle marche toujours', 'La répéter n’ajoute rien')} data-e="✅">${em('✅')} Déjà en vigueur</div>` : ''}
   ${bk.length ? `<div class="lockt" ${tip('Bloquée', 'Nuit à ceux-ci : ' + listTxt(bk.map(g => g.los)) + ', dont le moral est à zéro', 'Se débloque au retour à ' + FREE)} data-e="🔒">${em('🔒')} Nuit à ceux-ci : ${listTxt(bk.map(g => g.los))}</div>` : ''}
   ${rs ? `<div class="lockt" ${tip('Pays sous sauvetage', 'Ça coûte de l’argent et personne ne nous prête plus', 'Se débloque quand la dette passe sous ' + nf(E.RESC_OFF) + ' %')} data-e="🚨">${em('🚨')} Pas d’argent : pays sous sauvetage</div>` : ''}
   ${o.f === 'N' || on ? '' : `<div class="cost ${co > 0.02 ? 'dn' : co < -0.02 ? 'up' : ''}" ${tip(co > 0.02 ? 'Ce que ça coûte' : co < -0.02 ? 'Ce que ça améliore dans les comptes' : 'Presque gratuit', 'En moyenne par an, sur les 12 prochaines années. Compte aussi les changements d’impôts et d’emploi', sg(co, 2) + ' pts de PIB')} data-e="💸">${co > 0.02 ? em('💸') + ' Coûte ' + Meur(co * hNow().gdp / 100 / 1e6) + '/an' : co < -0.02 ? em('🪙') + ' Économise ' + Meur(-co * hNow().gdp / 100 / 1e6) + '/an' : em('🪙') + ' Ne coûte presque rien'}</div>`}
   ${kh.length ? `<div class="known" ${tip('Effet découvert', kh[0], 'Tu l’as déjà vu arriver dans cette partie')}>${em('🔍')} ${esc(kh[0])}</div>` : o.f !== 'N' && topHid(o) ? `<div class="hidw" ${tip('Ce qu’on ne dit pas', 'Ce n’est pas sûr. Appuie sur ? pour voir ce qui s’est passé ailleurs', nf(topHid(o).p * 100) + ' % de probabilité dans le jeu')} data-e="🕵️">${em('🕵️')} Peut arriver : ${esc(lo1(topHid(o).t))}</div>` : ''}
   <div class="ft"><span ${tip('Délai', 'Années avant l’effet complet', lag ? lag + ' ans' : 'immédiat')} data-e="⏳">${em('⏳')} ${lag ? lag + ' an' + (lag > 1 ? 's' : '') : '—'}</span>
   <span class="risk" ${tip('Risque d’exécution', 'Approuver n’est pas réaliser : travaux et gestion échouent plus qu’une loi', ['', 'Faible', 'Moyen', 'Élevé'][risk])} data-e="🔨">${em('🔨')} ${o.f === 'N' ? '—' : '●'.repeat(risk)}</span>
   ${o.legal ? `<span ${tip('Peut être contestée', 'Peut heurter la Constitution ou l’UE. Annulable chaque année', '12 % par an')} data-e="🧑‍⚖️">${em('🧑‍⚖️')}</span>` : ''}</div></div>`;
}
const REALK = { corto: ['📉', 'C’était insuffisant', 'aviso'], bien: ['✅', 'Comme prévu', 'bien'], mejor: ['🌟', 'Mieux que prévu', 'bien'], mixto: ['⚖️', 'Résultat mitigé', 'gris'], caro: ['💸', 'A coûté plus que prévu', 'mal'], marcha: ['⏳', 'Pas encore de résultat final', 'gris'], sin: ['❔', 'Aucun cas réel évalué', 'gris'] };
const OCK = { m: ['📏', 'Mesuré'], d: ['⚖️', 'Discuté'], i: ['🧩', 'Seulement des indices'], n: ['❔', 'Sans preuves'] };
// El efecto oculto de una propuesta (antes los malos; de ellos, el más probable), para avisar en la tarjeta
const topHid = o => (o.hid || []).slice().sort((a, b) => b.p + (b.s === '-') - a.p - (a.s === '-'))[0];
const realLinks = r => r.u.map((x, i) => `<a href="${esc(x)}" target="_blank" rel="noopener">${r.u.length > 1 ? 'Source ' + (i + 1) : 'Source'}</a>`).join(' · ');
function realHTML(oid) {
  const r = D.REAL[oid]; if (!r) return ''; const K = REALK[r.k];
  return `<section class="real ${K[2]}"><div class="row sb"><b>${em('🌍')} Dans la vraie vie</b><span class="rk">${em(K[0])} ${K[1]}</span></div>
   ${r.d ? `<div class="rd">${esc(r.d)}</div>` : ''}${r.a ? `<div><b>${/\d/.test(r.a) || ['recortes', 'regulariza', 'guarde'].includes(oid) ? 'On attendait' : 'On cherchait'}:</b> ${esc(r.a)}</div>` : ''}<div>${r.a ? '<b>Ce qui s’est passé :</b> ' : ''}${esc(r.r)}</div>
   ${r.o ? `<div class="ro ${r.o.n}"><b>${em('🕵️')} Ce qu’on n’a pas dit :</b> ${esc(r.o.t)}.${r.o.n === 'n' ? '' : ` <span class="ok">${em(OCK[r.o.n][0])} ${OCK[r.o.n][1]}</span>`}${r.o.u.length && r.o.u !== r.u ? ` <span class="small">${realLinks(r.o)}</span>` : ''}</div>` : ''}
   ${r.j ? `<div class="rj">${em('🎮')} Dans le jeu : ${esc(lo1(r.j))}</div>` : ''}${r.u.length ? `<div class="small">${realLinks(r)}</div>` : ''}</section>`;
}
function popHTML(oid) {
  const o = D.OPT[oid]; const p = preview(oid); const F = D.FAM[o.f];
  const rows = topMetrics(p.bz, p.lz, p.hzH, 3);
  const j0 = jubNow(); const dl = Math.min(p.jl.total, p.jh.total) - j0.total, dh = Math.max(p.jl.total, p.jh.total) - j0.total;
  const dpl = Math.min(p.jl.pen, p.jh.pen) - j0.pen, dph = Math.max(p.jl.pen, p.jh.pen) - j0.pen;
  const kh = knownHidden(oid);
  return `<div class="row"><span class="fam" style="--c:${F.c};--bg:${F.bg}">${F.n}</span><h3 style="font-size:22px">${esc(o.ti)}</h3><button class="q" data-act="closepop" aria-label="Fermer" style="margin-left:auto;width:36px;height:36px">✕</button></div>
   <p style="font-size:17px">${esc(o.x)}${!E.cty().es && / € | €\.|^€/.test(o.x) ? ' <small class="muted">(Exemple avec des chiffres d’Espagne)</small>' : ''}</p>
   <div class="num">${rows.length ? rows.map(r => `<span>${ic(MET[r.k].ic)} ${MET[r.k].n} : ${rangeCol(r.k, r.lo, r.hi, p.bz)} · en ${p.hz}</span>`).join('') : '<span>Petit effet sur les grands chiffres</span>'}
   <span>${em('🏖️')} ${G.retired ? 'Ce qu’il te reste à toucher' : 'Ta retraite'} : ${toned(Math.abs(dh - dl) < 1000 ? sg(Math.round(dl / 1000) * 1000, 0) + ' €' : sg(Math.round(dl / 1000) * 1000, 0) + ' à ' + sg(Math.round(dh / 1000) * 1000, 0) + ' €', Math.round(dl / 1000), Math.round(dh / 1000))} au total (${sg(dpl, 0)} à ${sg(dph, 0)} €/mois)</span>${lifeDelta(p, 1)}</div>
   ${kh.map(t => `<p class="known">${em('🔍')} Effet connu : ${esc(t)}</p>`).join('')}
   <div>${em('👍')} ${esc(o.pro)}</div><div style="margin-top:6px">${em('👎')} ${esc(o.con)}</div>
   ${realHTML(oid)}
   ${D.CAL[oid] ? `<p class="small" style="margin-bottom:0">${em('📏')} <b>La donnée :</b> ${esc(D.CAL[oid].t)} · <a href="${D.CAL[oid].u}" target="_blank" rel="noopener">Voir</a></p>` : ''}
   <p class="small muted" style="margin-bottom:0">${em('📜')} Origine : ${esc(o.or)} · <a href="${esc(o.url)}" target="_blank" rel="noopener">Source</a>${o.legal ? ' · 🧑‍⚖️ Peut être contestée' : ''}</p>`;
}
function marchaHTML() {
  const eff = runNow().eff.filter(e => { const t = (e.opt.ex || ['n'])[0]; return t !== 'n' && G.year - e.dec.year <= lagOf(e.opt) + e.delay + 1; });
  if (!eff.length) return `<section class="card"><h2 style="font-size:20px">${em('🏗️')} En cours</h2><p class="muted b" style="margin:8px 0 0">Pas encore de travaux ni de plans à réaliser. Les investissements prennent des années et peuvent prendre du retard.</p></section>`;
  return `<section class="card"><h2 style="font-size:20px">${em('🏗️')} En cours · ${eff.length}</h2><div class="bars">${eff.slice(0, 4).map(e => {
    const tot = Math.max(1, lagOf(e.opt)); const el = Math.min(1, (G.year - e.dec.year) / tot); const real = Math.min(1, Math.max(0, (G.year - e.dec.year - e.delay) / tot)) * (e.ex || 0.8);
    const st = e.delay ? `🐌 Retard : ${e.delay} an${e.delay > 1 ? 's' : ''}` : (e.ex || 1) < 0.7 ? `⚠️ Exécution à ${nf((e.ex || 0) * 100)} %` : '✅ Comme prévu';
    const col = e.delay || (e.ex || 1) < 0.7 ? 'var(--aviso)' : 'var(--bien)';
    return `<div ${tip(e.opt.ti, 'Le trait noir montre où on devrait être ; la barre, ce qui est vraiment fait', nf(real * 100) + ' % fait')}><b>${esc(e.opt.ti)} (${e.dec.year})</b><div class="bar"><span style="width:${real * 100}%;background-color:${col}"></span><em style="left:${el * 100}%"></em></div><small style="color:${col};font-weight:800">${st}</small></div>`;
  }).join('')}</div></section>`;
}

// ----- Gráficos -----
const CHARTS = [['poblacion', '👥', 'Population'], ['pensiones', '⚖️', 'Retraites'], ['deuda', '🏦', 'Dette'], ['animo', '🙂', 'Moral'], ['nacimientos', '👶', 'Naissances'], ['inflacion', '🛒', 'Inflation'], ['vivienda', '🏠', 'Logement'], ['dependencias', '🛡️', 'Dépendances']];
const CK = { poblacion: 'tot', pensiones: 'penGap', deuda: 'debt', animo: 'clima', nacimientos: 'births', inflacion: 'infl', vivienda: 'falta', dependencias: null };
function graficosHTML() {
  const k = CK[ui.chart];
  let why = '';
  if (k && G.year > Y0) {
    const ex = explain(k, Y0, G.year); const mx = Math.max(...ex.parts.map(p => Math.abs(p.v)), 1e-9);
    why = `<section class="card"><h2>${em('🔍')} ${ex.total >= 0 ? `Pourquoi ça monte : ${lo(MET[k].n)}` : `Pourquoi ça baisse : ${lo(MET[k].n)}`}</h2><p class="muted b" style="margin:6px 0 0">${Y0} → ${G.year}: <b class="${ex.total * MET[k].g > 0 ? 'up' : 'dn'}">${fmtDelta(k, ex.total)}</b></p>
     <div class="contrib">${ex.parts.map(p => { const good = p.v * (MET[k].g || 1) > 0; const w = Math.abs(p.v) / mx * 50; return `${ic(p.ic)}<span ${tip(p.l, good ? 'A aidé' : 'A empiré le chiffre', partTxt(k, p))}>${esc(p.l)}</span><b class="${good ? 'up' : 'dn'}">${partTxt(k, p).replace(p.fz ? '' : MET[k].u, '')}</b><div class="cb"><em></em><span style="${p.v >= 0 ? 'left:50%' : 'right:50%'};width:${w}%;background:${good ? 'var(--bien)' : 'var(--mal)'}"></span></div>`; }).join('')}</div></section>`;
  } else if (k) why = `<section class="card"><h2>${em('🔍')} Pourquoi ça change ?</h2><p class="muted b">Joue le premier tour et tu verras ici la part de tes décisions, du monde et de la tendance.</p></section>`;
  return `<div class="chips">${CHARTS.map(c => `<button class="chip ${ui.chart === c[0] ? 'now' : ''}" data-chart="${c[0]}">${em(c[1])} ${c[2]}</button>`).join('')}</div>
   <section class="card"><svg id="chart" class="chart" role="img" aria-label="Graphique : ${ui.chart}"></svg><div id="charttb" class="sr"></div><div id="chartev" class="row small muted b" style="margin-top:8px"></div></section>
   <div class="split2">${why}${propuestasHTML()}</div>`;
}
function propuestasHTML() {
  const L = G.balances;
  return `<section class="card"><h2>${em('📋')} Mes propositions</h2>${L.length ? L.map((b, i) => { const o = D.OPT[b.id]; const F = D.FAM[o.f];
    const st = b.data ? b.data.stamp : ['⏳ Bilan en ' + b.due, 'var(--suave)'];
    return `<button class="mp" ${b.data ? `data-bal="${i}"` : ''} ${tip(o.ti, F.n + ' · votée en ' + b.year, b.data ? 'Appuie pour voir le bilan' : 'Trop tôt pour la juger')}><span class="row" style="gap:8px"><i style="width:12px;height:12px;border-radius:50%;background:${F.c};display:inline-block"></i><b>${esc(o.ti)} (${b.year})</b></span><b style="color:${st[1]}">${st[0]}</b></button>`; }).join('') : '<p class="muted b">Quand tu voteras des propositions, elles apparaîtront ici avec leur bilan.</p>'}</section>`;
}
function drawChart() {
  const svg = $('#chart'); if (!svg) return;
  const S = { poblacion: [['Population (M)', h => h.tot / 1e6, '#0072B2']], pensiones: [['Dépenses', h => h.penSpend, '#E0533D'], ['Recettes', h => h.contrib, '#F5B700']], deuda: [['Dette % PIB', h => h.debt, '#1E2A4A']],
    animo: [['Retraités', h => h.moodP, '#7E6BB5'], ['Travailleurs', h => h.moodW, '#0072B2'], ['Jeunes', h => h.moodY, '#D55E00'], ['Climat social', h => h.clima, '#F5B700']],
    nacimientos: [['Naissances (k)', h => h.births / 1000, '#2E9E6A'], ['Décès (k)', h => h.deaths / 1000, '#E0533D']],
    inflacion: [['IPC', h => h.infl, '#E0533D'], ['Hausse retraites', h => h.infl + (h.rv - 1) * 100, '#F5B700'], ['Hausse salaires', h => h.infl + h.realWageG * 100, '#0072B2']],
    vivienda: [['Logements (M)', h => h.viv.vivir / 1000, '#2E9E6A'], ['Foyers (M)', h => h.viv.hog / 1000, '#E0533D']],
    dependencias: [['Énergie', h => h.dep[0], '#E0533D'], ['Aliments', h => h.dep[1], '#F28C28'], ['Commerce', h => h.dep[2], '#7E6BB5'], ['Approvis.', h => h.dep[3], '#2F7F8C'], ['Taux', h => h.dep[4], '#1E2A4A']] }[ui.chart];
  const mb = FX.mob, ny = S.length + (ui.chart === 'dependencias' ? 0 : 1), lg = i => mb ? [i % 3 * 145, Math.floor(i / 3) * 24] : [i * 150, 0]; // leyenda: en el móvil, tres por fila
  const Wd = mb ? 480 : 980, Ht = 460, pl = mb ? 40 : 56, pr = mb ? 58 : 80, pt = mb ? 56 + lg(ny - 1)[1] : 50, pb = 46;
  const x0 = Y0, x1 = G.dead ? G.year : Math.max(Math.round(jubNow().endY), G.year + 2);
  const now = runNow().H, pj = jubNow().H, rf = jubRef().H;
  const ghost = ui.chart === 'dependencias' ? null : S[0];
  const vals = [];
  for (const s of S) for (let y = x0; y <= G.year; y++) vals.push(s[1](now[y - Y0]));
  if (ghost) for (let y = x0; y <= x1; y++) vals.push(ghost[1](rf[y - Y0]));
  let mn = Math.min(...vals), hi = Math.max(...vals); const pad = (hi - mn) * 0.12 || 1; mn -= pad; hi += pad;
  const X = y => pl + (y - x0) / (x1 - x0) * (Wd - pl - pr), Yv = v => pt + (1 - (v - mn) / (hi - mn)) * (Ht - pt - pb);
  let o = `<rect x="${X(G.year)}" y="${pt}" width="${X(x1) - X(G.year)}" height="${Ht - pt - pb}" fill="var(--sup2)" rx="8"/><text x="${(X(G.year) + X(x1)) / 2}" y="${(pt + Ht - pb) / 2}" text-anchor="middle" style="font-size:22px;font-family:Fredoka;fill:var(--fantasma)">${G.dead ? '' : '🔮 Futur à jouer'}</text>`;
  for (let i = 0; i <= 4; i++) { const v = mn + (hi - mn) * i / 4; o += `<line x1="${pl}" x2="${Wd - pr}" y1="${Yv(v)}" y2="${Yv(v)}" stroke="var(--linea)"/><text x="${pl - 10}" y="${Yv(v) + 5}" text-anchor="end">${nf(v, hi - mn < 5 ? 1 : 0)}</text>`; }
  for (let y = x0; y <= x1; y += mb ? 20 : 10) o += `<text x="${X(y)}" y="${Ht - pb + 26}" text-anchor="middle">${y}</text>`;
  if (ghost) { let d = ''; for (let y = x0; y <= x1; y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Yv(ghost[1](rf[y - Y0])).toFixed(1); o += `<path d="${d}" fill="none" stroke="var(--suave)" stroke-width="3" stroke-dasharray="8 7"/>`; }
  if (ghost && G.year < x1) { let d = ''; for (let y = G.year; y <= Math.min(x1, pj.length + Y0 - 1); y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Yv(S[0][1](pj[y - Y0])).toFixed(1); o += `<path d="${d}" fill="none" stroke="${S[0][2]}" stroke-width="2.5" stroke-dasharray="2 6" opacity=".8"/>`; }
  S.forEach(s => { let d = ''; for (let y = x0; y <= G.year; y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Yv(s[1](now[y - Y0])).toFixed(1); const lv = s[1](now[G.year - Y0]); o += `<path class="ln" d="${d}" fill="none" stroke="${s[2]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${X(G.year)}" cy="${Yv(lv)}" r="7" fill="${s[2]}"/><text x="${X(G.year) + 12}" y="${Yv(lv) + 6}" style="fill:${s[2]};font-family:Fredoka;font-size:19px">${nf(lv, 1)}</text>`; });
  o += `<g transform="translate(${mb ? 12 : pl},20)">${S.map((s, i) => `<rect x="${lg(i)[0]}" y="${lg(i)[1] - 8}" width="22" height="6" rx="3" fill="${s[2]}"/><text x="${lg(i)[0] + 28}" y="${lg(i)[1]}" style="fill:var(--tinta)">${s[0]}</text>`).join('')}${ghost ? `<line x1="${lg(ny - 1)[0]}" x2="${lg(ny - 1)[0] + 22}" y1="${lg(ny - 1)[1] - 5}" y2="${lg(ny - 1)[1] - 5}" stroke="var(--suave)" stroke-width="3" stroke-dasharray="5 4"/><text x="${lg(ny - 1)[0] + 28}" y="${lg(ny - 1)[1]}" style="fill:var(--tinta)">Sans rien faire</text>` : ''}</g>`;
  svg.setAttribute('aria-label', 'Graphique : ' + lo(CHARTS.find(c => c[0] === ui.chart)[2]) + '. ' + S.map(s => `${s[0]} : ${nf(s[1](now[0]), 1)} en ${Y0} et ${nf(s[1](now[G.year - Y0]), 1)} en ${G.year}`).join('. ') + (ghost ? `. Sans rien faire, ${lo(ghost[0])} : ${nf(ghost[1](rf[G.year - Y0]), 1)} en ${G.year}` : ''));
  { const ys = []; for (let y = x0; y <= G.year; y += 4) ys.push(y); const tb = $('#charttb'); if (tb) tb.innerHTML = `<table><caption>Données du graphique, tous les quatre ans</caption><tr><th>Année</th>${S.map(s => `<th>${s[0]}</th>`).join('')}${ghost ? '<th>Sans rien faire</th>' : ''}</tr>${ys.map(y => `<tr><th>${y}</th>${S.map(s => `<td>${nf(s[1](now[y - Y0]), 1)}</td>`).join('')}${ghost ? `<td>${nf(ghost[1](rf[y - Y0]), 1)}</td>` : ''}</tr>`).join('')}</table>`; }
  const evs = []; for (let y = x0; y <= G.year; y++) { for (const s of W[y].shocks) evs.push([y, D.SHM[s]]); for (const e of W[y].events) evs.push([y, D.EVM[e]]); }
  o += `<g class="xh" id="xh" style="display:none"><line id="xhl" y1="${pt}" y2="${Ht - pb}" stroke="var(--tinta)" stroke-width="1.5" stroke-dasharray="3 3"/><g id="xhd"></g><rect id="xhb" rx="10" fill="#1E2A4A" opacity=".95"/><text id="xht" style="fill:#fff;font-size:14px"></text></g><rect id="xhz" x="${pl}" y="${pt}" width="${Wd - pl - pr}" height="${Ht - pt - pb}" fill="transparent"/>`;
  { const yr = jubNow().Y; if (yr <= x1) o += `<line x1="${X(yr)}" x2="${X(yr)}" y1="${pt}" y2="${Ht - pb}" stroke="var(--sol)" stroke-width="2" stroke-dasharray="4 5" pointer-events="none"/><text x="${X(yr)}" y="${pt - 4}" text-anchor="middle" class="em" style="font-size:22px;cursor:help" data-tip="${esc(yr + ' · Ta retraite|La partie continue après|')}">🏖️</text>`; }
  evs.forEach(([y, s]) => { o += `<text x="${X(y)}" y="${Ht - pb + 4}" text-anchor="middle" style="font-size:20px;cursor:help" class="em" data-tip="${esc(y + ' · ' + s.t + '|Choc ou imprévu qui a bougé les chiffres|')}">${FX.EMO[s.ic] || '⚠️'}</text>`; });
  svg.setAttribute('viewBox', `0 0 ${Wd} ${Ht}`); svg.innerHTML = o;
  svg.querySelectorAll('path.ln').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 1100, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards' }); });
  const ev = $('#chartev'); if (ev) ev.innerHTML = evs.slice(-4).map(([y, s]) => `<span class="pill">${ic(s.ic)} ${y} · ${esc(s.t)}</span>`).join('');
  // Cruz interactiva al pasar el ratón
  const z = $('#xhz');
  z.addEventListener('mousemove', e => {
    const r = svg.getBoundingClientRect(); const vx = (e.clientX - r.left) / r.width * Wd;
    const y = Math.max(x0, Math.min(x1, Math.round(x0 + (vx - pl) / (Wd - pl - pr) * (x1 - x0))));
    $('#xh').style.display = ''; $('#xhl').setAttribute('x1', X(y)); $('#xhl').setAttribute('x2', X(y));
    const past = y <= G.year; const lines = [`${y}${past ? '' : ' · prévision'}`];
    let dots = '';
    S.forEach(s => { const h = past ? now[y - Y0] : (ghost && s === S[0] ? pj[y - Y0] : null); if (!h) return; const v = s[1](h); dots += `<circle cx="${X(y)}" cy="${Yv(v)}" r="6" fill="${s[2]}" stroke="#fff" stroke-width="2"/>`; lines.push(`● ${s[0]}: ${nf(v, 1)}`); });
    if (ghost && rf[y - Y0]) lines.push(`┄ Sans rien faire : ${nf(ghost[1](rf[y - Y0]), 1)}`);
    $('#xhd').innerHTML = dots;
    const t = $('#xht'); const bx = Math.max(4, X(y) + 14 > Wd - 240 ? X(y) - 240 : X(y) + 14);
    t.innerHTML = lines.map((l, i) => `<tspan x="${bx + 12}" dy="${i ? 20 : 0}" style="fill:#fff;${i ? '' : 'font-weight:900;font-size:16px'}">${esc(l)}</tspan>`).join('');
    t.setAttribute('y', pt + 24); const b = $('#xhb'); b.setAttribute('x', bx); b.setAttribute('y', pt + 2); b.setAttribute('width', 226); b.setAttribute('height', lines.length * 20 + 14);
  });
  z.addEventListener('mouseleave', () => { const xg = $('#xh'); if (xg) xg.style.display = 'none'; });
}

// ----- Mundo -----
function mundoHTML(h) {
  const w = h.world, p = hAt(G.year - 1).world;
  const segs = d => Math.max(0, Math.min(5, Math.round((1.6 - d) / 0.24)));
  const lvl = d => d <= 0.8 ? 'faible' : d >= 1.2 ? 'forte' : 'moyenne';
  const cards = [['🛢️', 'Pétrole et gaz', nf(w.oil), w.oil - p.oil, h.dep[0], 'Prix mondial de l’énergie (100 = normal)'], ['🌾', 'Aliments', nf(w.food), w.food - p.food, h.dep[1], 'Prix mondial de la nourriture (100 = normal)'], ['🚢', 'Commerce mondial', nf(w.trade), w.trade - p.trade, h.dep[2], 'Combien le monde commerce (100 = normal)'], ['📦', 'Approvis.', w.supply < 0.6 ? 'Normal' : w.supply < 1.4 ? 'Tension' : 'Rupture', w.supply - p.supply, h.dep[3], 'Puces, pièces et fret'], ['💶', 'Taux d’intérêt', nf(w.ecb, 1) + '%', w.ecb - p.ecb, h.dep[4], 'Le prix de l’argent fixé par la banque centrale']];
  const news = []; for (let y = G.year; y >= Y0 && news.length < 6; y--) { for (const s of W[y].shocks) news.push((FX.EMO[D.SHM[s].ic] || '🌍') + ' ' + y + ': ' + D.SHM[s].t); for (const e of W[y].events) news.push((FX.EMO[D.EVM[e].ic] || '📰') + ' ' + y + ': ' + D.EVM[e].t); }
  news.push(`💶 La banque centrale fixe les taux à ${nf(w.ecb, 2)} %`, `🛢️ Pétrole et gaz : indice ${nf(w.oil)}`, `🌾 Aliments : indice ${nf(w.food)}`);
  const parts = [['🎯', 'Objectif', 2, '#B8BCC8'], ['🛢️', 'Énergie', h.iE, '#E0533D'], ['🌾', 'Aliments', h.iF, '#F28C28'], ['🚢', 'Commerce', h.iT, '#7E6BB5'], ['📦', 'Approvis.', h.iS, '#2F7F8C'], ['🏠', 'Interne', h.iI, '#1E2A4A']];
  const worst = cards.map((c, i) => [c, c[4] * Math.max(0, i === 2 ? -c[3] : c[3])]).sort((a, b) => b[1] - a[1])[0];
  const who = [['👴', 'Retraités', (h.rv - 1) * 100], ['💼', 'Travailleurs', h.realWageG * 100], ['🎒', 'Jeunes', h.realWageG * 100 - 0.3 - Math.max(0, h.infl - 3) * 0.2]];
  const esc0 = D.TOPICS.filter(t => t.cat === 'esc').flatMap(t => t.o.filter(o => o.ef.some(f => f[0].startsWith('dep') && f[1] < 0))).slice(0, 6);
  return `<div class="ticker" aria-label="Dernière minute"><span class="lb">🔴 Dernière minute</span><div class="mv">${[...news, ...news].map(n => `<span>${esc(n)}</span>`).join('<span>·</span>')}</div></div>
   <h1 style="font-size:32px">${em('🌍')} Le monde, tu ne le contrôles pas. Ton bouclier, si.</h1>
   <div class="world">${cards.map((c, i) => { const up = c[3] > 0.01, dn = c[3] < -0.01; const bad = i === 2 ? dn : up; const sg5 = segs(c[4]); return `<div class="kpi${fresh('w' + i)}" style="--i:${i}" ${tip(c[1], c[5], 'Dépendance ' + nf(c[4], 1) + ' · bouclier ' + sg5 + '/5')} data-e="${c[0]}"><div class="row sb">${em(c[0])}<b class="${bad ? 'dn' : up || dn ? 'up' : 'muted'}" style="font-size:20px">${up ? '▲' : dn ? '▼' : '='}</b></div><b style="font-size:18px">${c[1]}</b><span class="v">${c[2]}</span><hr style="border:0;border-top:1px dashed var(--linea);width:100%"><span class="l">Ton bouclier</span><div class="seg">${em('🛡️')}${Array.from({ length: 5 }, (_, k) => `<span style="${k < sg5 ? `background:${c[4] >= 1.2 ? 'var(--mal)' : c[4] <= 0.8 ? 'var(--bien)' : 'var(--aviso)'}` : ''}"></span>`).join('')}</div><small class="b" style="color:${c[4] >= 1.2 ? 'var(--mal)' : 'light-dark(#B5520B,#FFB26B)'}">Dépendance ${nf(c[4], 1)} · ${lvl(c[4])}</small></div>`; }).join('')}</div>
   <div class="split2"><section class="card"><div class="row sb"><h2>${em('🛒')} D’où vient l’inflation ?</h2><b class="f" style="font-size:34px">${nf(h.infl, 1)}%</b></div>
    <div class="stack">${parts.filter(x => x[2] > 0.05).map(x => `<span style="flex:${x[2]};background:${x[3]}" ${tip(x[1], 'Points d’inflation qui viennent d’ici', nf(x[2], 1) + ' pts')} data-e="${x[0]}">${x[2] > 0.4 ? em(x[0]) : ''}</span>`).join('')}</div>
    <div class="legend" style="margin-top:12px">${parts.map(x => `<span><i class="sw" style="background:${x[3]}"></i>${x[1]} ${sg(x[2], 1).replace('+', '')}</span>`).join('')}</div>
    ${worst[1] > 2 ? `<div class="alert bad">${em('🛡️')} Bouclier faible, ${lo(worst[0][1])} : dépendance ${nf(worst[0][4], 1)}. Ce coup te vaut de l’inflation et des emplois.</div>` : `<div class="alert good">${em('🛡️')} Aucun coup extérieur grave cette année.</div>`}</section>
   <section class="card"><h2>${em('💸')} Qui la paie ?</h2>${who.map(w => `<div class="row sb" style="font-size:19px;margin-top:14px" ${tip(w[1], 'Changement de pouvoir d’achat cette année : combien ils peuvent acheter en plus (ou en moins)', sg(w[2], 1) + ' %')}><span class="row">${em(w[0])} <b>${w[1]}</b></span><b class="${w[2] < -0.05 ? 'dn' : w[2] > 0.05 ? 'up' : 'muted'}">${w[2] < -0.05 ? '▼' : w[2] > 0.05 ? '▲' : '='} ${nf(Math.abs(w[2]), 1)}%</b></div>`).join('')}<p class="muted b">Pouvoir d’achat cette année</p></section></div>
   <section class="card"><h2>${em('🛡️')} Renforcer un bouclier</h2><p class="muted b" style="margin:4px 0 8px">Propositions qui peuvent sortir dans Décider</p><div class="split2" style="gap:10px">${esc0.map(o => `<div class="row sb" style="background:var(--sup2);border-radius:14px;padding:12px 16px" ${tip(o.ti, o.x, D.FAM[o.f].n)}><b>${esc(o.ti)}</b><span class="fam" style="--c:${D.FAM[o.f].c};--bg:${D.FAM[o.f].bg}">${D.FAM[o.f].n}</span></div>`).join('')}</div></section>`;
}

// ----- Clasificación mundial -----
// Banderas dibujadas: Windows no trae las de emoji. h/v = franjas, n = cruz nórdica, x = dibujo
const FLG = { ESP: ['h', '#C60B1E', '#FFC400', '#FFC400', '#C60B1E'], DEU: ['h', '#000', '#D00', '#FFCE00'], FRA: ['v', '#0055A4', '#fff', '#EF4135'], ITA: ['v', '#009246', '#fff', '#CE2B37'], POL: ['h', '#fff', '#DC143C'], NLD: ['h', '#AE1C28', '#fff', '#21468B'],
  MEX: ['v', '#006847', '#fff', '#CE1126', '<circle cx="15" cy="10" r="2.6" fill="#8B5A2B"/>'], SWE: ['n', '#006AA7', '#FECC00'], DNK: ['n', '#C8102E', '#fff'], FIN: ['n', '#fff', '#003580'], NOR: ['n', '#BA0C2F', '#fff', '#00205B'], IND: ['h', '#FF9933', '#fff', '#138808', '<circle cx="15" cy="10" r="2.4" fill="none" stroke="#000080"/>'],
  PRT: ['x', '<rect width="30" height="20" fill="#DA291C"/><rect width="12" height="20" fill="#046A38"/><circle cx="12" cy="10" r="4" fill="#FFE900"/><circle cx="12" cy="10" r="2" fill="#DA291C"/>'],
  GRC: ['x', '<rect width="30" height="20" fill="#0D5EAF"/><path d="M0 3.3h30M0 7.8h30M0 12.2h30M0 16.7h30" stroke="#fff" stroke-width="2.2"/><rect width="11" height="11" fill="#0D5EAF"/><path d="M5.5 0v11M0 5.5h11" stroke="#fff" stroke-width="2.2"/>'],
  GBR: ['x', '<rect width="30" height="20" fill="#012169"/><path d="M0 0l30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0l30 20M30 0L0 20" stroke="#C8102E" stroke-width="1.6"/><path d="M15 0v20M0 10h30" stroke="#fff" stroke-width="6.6"/><path d="M15 0v20M0 10h30" stroke="#C8102E" stroke-width="4"/>'],
  CHE: ['x', '<rect width="30" height="20" fill="#D52B1E"/><path d="M15 4v12M9 10h12" stroke="#fff" stroke-width="4"/>'],
  USA: ['x', '<rect width="30" height="20" fill="#fff"/><path d="M0 1.4h30M0 7.1h30M0 12.8h30M0 18.5h30" stroke="#B22234" stroke-width="2.8"/><rect width="13" height="11" fill="#3C3B6E"/><path d="M2 3h9M2 5.5h9M2 8h9" stroke="#fff" stroke-dasharray="1 1.6"/>'],
  CAN: ['x', '<rect width="30" height="20" fill="#fff"/><path d="M0 0h7.5v20H0zM22.500 0H30v20h-7.500z" fill="#D80621"/><path d="M15 4l1.500 3 3-1-1 4 1.500 1-4 2.500h-2L10 11l1.500-1-1-4 3 1z" fill="#D80621"/><path d="M15 12v4" stroke="#D80621"/>'],
  CHL: ['x', '<rect width="30" height="20" fill="#D52B1E"/><rect width="30" height="10" fill="#fff"/><rect width="10" height="10" fill="#0039A6"/><circle cx="5" cy="5" r="2" fill="#fff"/>'],
  BRA: ['x', '<rect width="30" height="20" fill="#009739"/><path d="M15 2l12 8-12 8L3 10z" fill="#FEDD00"/><circle cx="15" cy="10" r="4" fill="#012169"/>'],
  MAR: ['x', '<rect width="30" height="20" fill="#C1272D"/><path d="M15 5l3 9-7.700-5.600h9.400L12 14z" fill="none" stroke="#006233" stroke-width="1.200"/>'],
  CHN: ['x', '<rect width="30" height="20" fill="#DE2910"/><path d="M6 2.500l1.800 5.400-4.700-3.300h5.800L4.200 7.900z" fill="#FFDE00"/><circle cx="12" cy="3" r=".9" fill="#FFDE00"/><circle cx="13.500" cy="6" r=".9" fill="#FFDE00"/><circle cx="12" cy="9" r=".9" fill="#FFDE00"/>'],
  JPN: ['x', '<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#BC002D"/>'],
  KOR: ['x', '<rect width="30" height="20" fill="#fff"/><path d="M10 10a5 5 0 0 1 10 0z" fill="#CD2E3A"/><path d="M10 10a5 5 0 0 0 10 0z" fill="#0047A0"/><path d="M4 5l3-2M4 15l3 2M26 5l-3-2M26 15l-3 2" stroke="#000" stroke-width="1.800"/>'],
  AUS: ['x', '<rect width="30" height="20" fill="#012169"/><path d="M7.500 0v10M0 5h15" stroke="#fff" stroke-width="3"/><path d="M7.500 0v10M0 5h15" stroke="#C8102E" stroke-width="1.500"/><g fill="#fff"><circle cx="7.500" cy="15" r="2"/><circle cx="23" cy="4" r="1.200"/><circle cx="19" cy="9" r="1.200"/><circle cx="27" cy="8" r="1.200"/><circle cx="23" cy="16" r="1.200"/></g>'],
  TUR: ['x', '<rect width="30" height="20" fill="#E30A17"/><circle cx="11" cy="10" r="5" fill="#fff"/><circle cx="12.500" cy="10" r="4" fill="#E30A17"/><circle cx="18" cy="10" r="1.700" fill="#fff"/>'] };
const flag = id => { const f = FLG[id], a = f.slice(1), c = a.filter(x => x[0] === '#'), n = c.length; const s = f[0] === 'x' ? a[0] : f[0] === 'n' ? `<rect width="30" height="20" fill="${c[0]}"/><path d="M10 0v20M0 10h30" stroke="${c[1]}" stroke-width="${c[2] ? 5 : 4}"/>${c[2] ? `<path d="M10 0v20M0 10h30" stroke="${c[2]}" stroke-width="2.500"/>` : ''}` : c.map((x, i) => f[0] === 'h' ? `<rect y="${20 / n * i}" width="30" height="${20 / n + 0.1}" fill="${x}"/>` : `<rect x="${30 / n * i}" width="${30 / n + 0.1}" height="20" fill="${x}"/>`).join('') + (a.find(x => x[0] === '<') || ''); return `<svg class="flg" viewBox="0 0 30 20" aria-hidden="true">${s}</svg>`; };
const rkAll = () => cache('rkall', () => WORLD.all(G.seed, W, G.year));
const rkEs = (y, ref) => { const L = (ref ? jubRef() : runNow()).H; return WORLD.esp(L[y - Y0], L[0]); };
const rkPos = (k, y = G.year, ref = false) => WORLD.posOf(rkAll(), rkEs(y, ref), y, k);
const RKT = ['tot', '🏆', 'Note globale', ' / 100', 0, 0, 100, 'La moyenne des autres rubriques, toutes au même poids'];
const rkV = (p, v) => p[0] === 'ener' && v < 0 ? 'Vend' : nf(v, p[4]) + p[3];
const ord = n => LANG === 'es' ? n + '.ª' : LANG === 'fr' ? n + (n === 1 ? 're' : 'e') : LANG === 'de' ? 'Platz ' + n : n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const mvt = (a, b) => a === b ? '<span class="muted">=</span>' : a > b ? `<span class="up">▲ ${a - b}</span>` : `<span class="dn">▼ ${b - a}</span>`;
function rankingHTML() {
  const A = rkAll(), Y = G.year, n = Object.keys(WORLD.C).length, e0 = rkEs(Y0), e1 = rkEs(Y), T = [RKT, ...WORLD.P], sel = T.find(p => p[0] === ui.rk) || RKT;
  const p0 = rkPos('tot', Y0), p1 = rkPos('tot'), pr = rkPos('tot', Y, true), first = Y === Y0;
  const L = WORLD.rank(A, e1, Y, sel[0]), L0 = WORLD.rank(A, e0, Y0, sel[0]);
  const ev = Object.keys(A).flatMap(id => A[id].ev.filter(e => e[0] <= Y && e[0] > Y - 9).map(e => [e[0], id, e[1]])).sort((a, b) => b[0] - a[0]).slice(0, 7);
  return `<h1 style="font-size:32px">${em('🏆')} ${CN()} dans le monde</h1>${CLA ? `<button class="btn jugb" data-act="jug">${em('🌍')} Classement des joueurs</button>` : ''}
  <section class="rkh"><div class="big">${ord(p1)}<small> sur ${n}</small></div><div><div class="tri">
   <div ${tip('En ' + Y0, 'La place à laquelle tu reçois le pays, avec des données réelles', '')}><small>Au début</small><b>${ord(p0)}</b></div>
   <div ${tip('Sans tes votes', 'La place qu’aurait le pays cette année si tu n’avais rien changé', '')}><small>Sans tes votes</small><b>${ord(pr)}</b></div>
   <div ${tip('Note globale', RKT[7], '')}><small>Note</small><b>${nf(e1.tot)} / 100</b></div></div>
   <p class="b" style="margin:12px 0 0;font-size:17px">${first ? 'Voici comment tu reçois le pays. Reviens à chaque tour voir s’il monte ou descend.' : p1 < p0 ? 'Le pays a gagné ' + (p0 - p1) + (p0 - p1 === 1 ? ' place' : ' places') + ' depuis ' + Y0 + '.' : p1 > p0 ? 'Le pays a perdu ' + (p1 - p0) + (p1 - p0 === 1 ? ' place' : ' places') + ' depuis ' + Y0 + '.' : 'Le pays est à la même place qu’en ' + Y0 + '.'}${first || p1 === pr ? '' : p1 < pr ? ' Tes votes le laissent mieux que ne rien faire.' : ' Sans tes votes, il irait mieux.'}</p></div></section>
  <div class="split" style="grid-template-columns:1fr 1.1fr"><section class="card"><h2>${em('📋')} Par rubrique</h2><p class="muted b" style="margin:4px 0 8px">Appuie sur une pour voir tous les pays</p>
   ${T.map(p => { const a = rkPos(p[0], Y0), b = rkPos(p[0]); return `<button class="rkp" data-rk="${p[0]}" aria-pressed="${p === sel}" ${tip(p[2], p[7], '')}>${em(p[1])}<span><b>${p[2]}</b><small>${first ? rkV(p, e1[p[0]]) : rkV(p, e0[p[0]]) + ' → ' + rkV(p, e1[p[0]])}</small></span><span class="ps">${ord(b)}</span><span class="mv">${first ? '' : mvt(a, b)}</span></button>`; }).join('')}</section>
   <section class="card"><h2>${em(sel[1])} ${sel[2]} en ${Y}</h2><p class="muted b" style="margin:4px 0 8px">${sel[7]}</p>
   ${L.map(x => { const o = L0.find(q => q.id === x.id), s = sel === RKT ? x.v : WORLD.pt(sel, x.v); return `<div class="rkl ${x.id === WORLD.me ? 'es' : ''}"><span>${x.pos}</span>${flag(x.id)}<span>${WORLD.C[x.id][0]}</span><span class="bar"><i style="width:${Math.max(2, s)}%"></i></span><span class="vv">${rkV(sel, x.v).replace(' % PIB', ' %').replace(' / 100', '').replace(' / 10', '')}</span><span class="mm">${first ? '' : mvt(o.pos, x.pos)}</span></div>`; }).join('')}
   ${sel[0] === 'u' ? `<p class="small b">${em('💡')} Pour le baisser : vote dans « comment baisser le chômage ? », mise sur la formation, monte la barre Éducation et ne coupe pas d’un coup. Les meilleurs pays sont vers 3 ou 4 % : il faut plusieurs mesures à la fois.</p>` : ''}
   ${L.length < n ? '<p class="small muted">Brésil, Chine, Inde et Maroc n’apparaissent pas : pas de donnée comparable.</p>' : ''}</section></div>
  ${first ? '' : `<div class="split" style="grid-template-columns:1.1fr 1fr;align-items:start"><section class="card"><h2>${em('📈')} Ta place, année par année</h2>${rkSvg(n)}</section><section class="card"><h2>${em('📰')} Ce que font les autres</h2>${ev.map(e => `<div class="rkn"><b class="muted">${e[0]}</b> ${flag(e[1])} ${em(WORLD.EV[e[2]][0])} <span><b>${WORLD.C[e[1]][0]}</b> ${WORLD.EV[e[2]][1]}</span></div>`).join('') || '<p class="muted b">Années tranquilles dans le reste du monde.</p>'}</section></div>`}
  <p class="small muted">Les données de départ sont réelles, les dernières publiées. La suite dans les autres pays est une simulation, pas une prévision.</p>`;
}
function rkSvg(n) {
  const w = FX.mob ? 380 : 620, h = 260, l = 44, r = 14, t = 14, b = 30, X = y => l + (y - Y0) / Math.max(1, G.year - Y0) * (w - l - r), Q = p => t + (p - 1) / (n - 1) * (h - t - b), D2 = ref => { let d = ''; for (let y = Y0; y <= G.year; y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Q(rkPos('tot', y, ref)).toFixed(1); return d; };
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%" role="img" aria-label="Place du pays chaque année">${[1, 5, 10, 15, 20, 26].map(p => `<line x1="${l}" x2="${w - r}" y1="${Q(p)}" y2="${Q(p)}" stroke="var(--linea)"/><text x="${l - 8}" y="${Q(p) + 5}" text-anchor="end" font-size="14" font-weight="700" fill="var(--suave)">${LANG === 'es' ? p + '.ª' : p}</text>`).join('')}<text x="${l}" y="${h - 6}" font-size="14" font-weight="700" fill="var(--suave)">${Y0}</text><text x="${w - r}" y="${h - 6}" text-anchor="end" font-size="14" font-weight="700" fill="var(--suave)">${G.year}</text>
   <path d="${D2(true)}" fill="none" stroke="var(--suave)" stroke-width="2.500" stroke-dasharray="5 6"/><path d="${D2(false)}" fill="none" stroke="#E0533D" stroke-width="4" stroke-linejoin="round"/><circle cx="${X(G.year)}" cy="${Q(rkPos('tot'))}" r="7" fill="#E0533D"/></svg><p class="small b"><span style="color:#E0533D">━ Avec tes votes</span> &nbsp; <span class="muted">┅ Sans tes votes</span></p>`;
}
function rankEndHTML() { // resumen al morir
  const n = Object.keys(WORLD.C).length, p0 = rkPos('tot', Y0), p1 = rkPos('tot'), pr = rkPos('tot', G.year, true), D3 = WORLD.P.map(p => [p, rkPos(p[0], Y0), rkPos(p[0])]);
  return `<h2 style="font-size:22px;margin-top:20px">${em('🏆')} ${CN()} dans le monde : ${p1 < p0 ? 'mieux' : p1 > p0 ? 'moins bien' : 'égal'} qu’au départ</h2>
  <section class="rkh" style="margin-top:8px"><div class="big">${ord(p0)} → ${ord(p1)}<small> sur ${n}</small></div><p class="b" style="margin:0;font-size:17px">Sans tes votes, il aurait fini ${ord(pr)}.</p></section>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${D3.map(([p, a, b]) => `<div class="row sb" style="background:var(--sup2);border-radius:14px;padding:10px 14px" ${tip(p[2], p[7], '')}><span>${em(p[1])} <b>${p[2]}</b></span><span class="b">${ord(a)} → ${ord(b)} ${mvt(a, b)}</span></div>`).join('')}</div>`;
}

// ----- Familia -----
function familiaHTML(h) {
  const people = ['C', 'J', 'E', 'L', 'A']; if (G.nora) people.push('N');
  const pr = profile();
  let lastY = 0; const body = G.chat.map(m => { let s = ''; if (m.y !== lastY) { s += `<span class="yb">📅 ${m.y}</span>`; lastY = m.y; } return s + msgHTML(m, 0, false); }).join('');
  return `<h1 style="font-size:34px">${em('🏡')} La famille García</h1>
  <div class="split" style="grid-template-columns:1fr 1.15fr"><div class="fam-l">${people.map((c, i) => {
    const ch = D.CHARS[c]; const alive = c === 'L' ? !G.dead : isAlive(c, G.year); const m = moodOf(c, h); const a = age(c, G.year);
    const nm = c === 'L' ? esc(G.name) + ' (toi)' : ch.n;
    return `<div class="card person ${c === 'L' ? 'you' : ''}${fresh('p' + c)}" style="--i:${i}" ${tip(nm, alive ? 'Leur moral dépend de la façon dont tes votes les traitent' : 'Dans notre souvenir', alive ? 'Moral ' + nf(m) + ' ' + FX.mood(m) : '🕊️')} data-e="${cem(c)}"><div class="face" style="background:${ch.col}">${alive ? em(cem(c)) + `<span class="md em">${FX.mood(m)}</span>` : em('🕊️')}</div>
     <div><h3 style="font-size:22px">${nm}</h3><span class="muted b">${alive ? `${a} ans · ${situation(c, G.year)}` : `Dans notre souvenir (${c === 'L' ? G.birth : ch.b}-${c === 'L' ? G.year : deathYear(c)})`}</span></div>
     ${alive ? `<div class="row"><div class="meter" style="flex:1"><span style="width:${m}%;background:${moodCol(m)}"></span></div><b>${nf(m)}</b></div>` : ''}</div>`;
  }).join('')}</div>
  <section class="chat"><header>${em('💬')}<b class="f" style="font-size:22px">Famille</b><span style="color:#C9CEDD">${['C', 'J', 'E', 'L', 'N', 'A'].filter(c => isAlive(c, G.year)).map(cem).join(' ')}</span></header><div class="body" id="chatbody">${body}</div></section></div>
  <section class="card"><h2>${em('🧭')} Ton profil politique</h2><p class="muted b" style="margin:6px 0">${G.votes.length} décisions · mis à jour à chaque tour</p>
   ${pr ? `<div class="spec" ${tip('Ta position', 'Moyenne des familles des propositions que tu as votées', '')}><span class="em" style="left:${(pr.avg + 2) / 4 * 100}%">${G.av}</span></div><div class="row small b muted sb"><span>Gauche</span><span>Centre</span><span>Droite</span></div>
   <p class="b">Tes décisions coïncident surtout avec…</p>${pr.parties.map(p => `<div class="pbar"><span>${p.n}</span><div class="meter"><span style="width:${p.pct}%;background:${p.c}"></span></div><span>${nf(p.pct)} %</span></div>`).join('')}
   <p class="small muted">Compare tes votes à ce que choisirait chaque position politique. Ne représente aucun vrai parti et n’est pas un conseil de vote. Rien ne sort de ton appareil.</p>` : '<p class="b">Pas encore assez de décisions : il faut 3 votes pour des propositions.</p>'}</section>`;
}

// ---------- Ventanas superpuestas ----------
function overlayHTML(h) {
  if (ui.modal === 'jug') return jugHTML();
  if (G.phase === 'life') return lifeAskHTML();
  if (G.phase === 'dilemma') return dilemmaHTML(h);
  if (G.phase === 'travel') return travelHTML();
  if (G.phase === 'news') return newsHTML();
  if (G.phase === 'balance') return balanceHTML(G.balances[G.cur]);
  if (G.phase === 'crisis') return ui.modal === 'modelo' ? modeloHTML(h) : crisisHTML(h);
  if (G.phase === 'retire') return retireHTML();
  if (G.phase === 'death') return deathHTML();
  if (G.phase === 'end') return endHTML();
  if (ui.modal === 'fuentes') return fuentesHTML();
  if (ui.modal === 'ajustes') return ajustesHTML();
  if (ui.modal === 'modelo') return modeloHTML(h);
  if (ui.modal === 'bal') return balanceHTML(G.balances[ui.bal], true);
  if (ui.sheet) return sheetHTML(ui.sheet);
  return '';
}
function dilemmaHTML() {
  const d = D.DILEMMAS.find(x => x.id === G.dil); const who = D.CHARS[d.who] && isAlive(d.who, G.year) ? d.who : speaks('N', G.year) ? 'N' : 'L'; const open = dilOpen(d), def = dilDef(d);
  const line = { C: 'Et nous, les vieux, ça nous touche comment, ma chérie ?', J: 'Quoi que tu décides, quelqu’un va payer.', E: 'Moi, je le vois tous les jours à l’hôpital…', L: 'Aucune option n’est gratuite, hein ?', A: 'Dans mon pays, on réglait ça autrement, mais ici je ne sais pas.', N: 'Toi, tu votes, mais moi, je vivrai avec ça plus longtemps que toi.' }[who];
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="dt"><div class="modal narrow" style="--c:var(--aviso)">
   <div class="dil"><div><small class="b" style="color:var(--aviso);font-size:15px">⚡ DILEMME DU TOUR · IMPOSSIBLE À PASSER</small><h1 id="dt" style="font-size:34px;margin-top:8px;display:flex;align-items:center">${ic(d.ic)} ${esc(d.t)}</h1></div>
   ${G.timerOff ? '' : `<div class="ring" id="ring" role="timer" style="--p:100" aria-label="Temps restant"><b id="secs">60</b></div>`}</div>
   ${msgHTML({ c: who, t: line, y: G.year })}
   <div class="dopts">${d.o.map((o, k) => { const lk = !open.includes(k), bk = blockers(o); return `<button class="dopt${lk ? ' locked' : ''}" ${lk ? 'aria-disabled="true"' : ''} style="--i:${k}" data-dil="${k}">${esc(o.ti)}<span class="efs" style="font-size:15px">${chipsOf(o)}</span>${bk.length ? `<span class="lockt">${em(lk ? '🔒' : '⚠️')} ${lk ? 'Nuit à ceux-ci : ' + listTxt(bk.map(g => g.los)) : 'Toutes nuisent à quelqu’un à bout : celle-ci le moins'}</span>` : ''}</button>`; }).join('')}</div>
   <p class="small muted b" style="margin-bottom:0">${G.timerOff ? 'Mode sans chrono activé.' : '⏱️ Si le temps s’écoule, cela reste sans solution : « ' + esc(d.o[def].ti) + ' ».'}</p></div></div>`;
}
function startTimer() {
  if (G.timerOff || ui.timer) return; let t = 60;
  ui.timer = setInterval(() => {
    t--; const r = $('#ring'), s = $('#secs'); if (r) { r.style.setProperty('--p', t / 60 * 100); r.classList.toggle('hot', t <= 10); } if (s) s.textContent = t; if (t === 30 || t === 10) FX.say('Encore ' + t + ' secondes');
    if (t <= 10 && t > 0) FX.sfx('tick');
    if (t <= 0) { const d = D.DILEMMAS.find(x => x.id === G.dil); chooseDilemma(dilDef(d)); FX.toast(em('⏱️') + ' Temps écoulé : sans solution', '', 'alarm'); }
  }, 1000);
}
function travelHTML() {
  const a = hAt(G.travelFrom);
  return `<div class="travel" role="status"><div><div class="cal em">📅</div><div class="ty" id="tvY">${G.travelFrom}</div><div class="f" style="font-size:28px;margin-top:6px">⏩ Les années passent…</div>
   <div class="tb"><span></span></div>
   <div class="stats"><div>👥 Population<b id="tvP">${nf(a.tot / 1e6, 2)} M</b></div><div>👶 Naissances<b id="tvB">${nf(Math.round(a.births / 1000))} k</b></div><div>🏦 Dette<b id="tvD">${nf(a.debt)}%</b></div></div></div></div>`;
}
function newsHTML() {
  const n = G.news;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="nh"><div class="modal paper">
   <div class="mast">📰 Le Journal de ${n.y1}</div><div class="date">${n.y0 + 1}-${n.y1} · Édition du tour ${G.round - 1} · 1 €</div>
   <h1 class="hl" id="nh">${em(n.e || '📰')} ${esc(n.head)}</h1>
   <div class="why"><b>${em('🔍')} Pourquoi c’est arrivé</b> <span class="muted">(changement total : ${n.tone ? `<b class="${n.tone}">${n.total}</b>` : n.total})</span>${n.why.map(w => `<div class="wr" ${tip(w.l, w.good ? 'A poussé vers le mieux' : 'A poussé vers le pire', w.v)}>${ic(w.ic)}<span>${esc(w.l)}</span><div class="wb"><span style="width:${w.w}%;background:${w.good ? 'var(--bien)' : 'var(--mal)'}"></span></div><b class="n ${w.good ? 'up' : 'dn'}">${w.v}</b></div>`).join('')}</div>
   ${n.harvest.length ? `<div class="alert good" style="font-size:18px">${em('🌱')} Ta décision porte ses fruits : ${esc(n.harvest.join(' · '))}. Regarde son bilan.</div>` : ''}
   <div class="cols">${n.sec.map((s, i) => `<div style="--i:${i}"><h3>${ic(s.ic)} ${esc(s.t)}</h3><span class="muted b">${esc(s.s)}</span></div>`).join('') || '<div style="--i:0"><h3>😌 Quatre années tranquilles dans le monde</h3><span class="muted">Ni chocs mondiaux ni imprévus.</span></div>'}</div>
   <div class="btns"><button class="btn pri" data-act="afternews">Continuer ▸</button></div></div></div>`;
}
function balanceHTML(b, archived) {
  const o = D.OPT[b.id]; const F = D.FAM[o.f]; const r = b.data; const h = r.h1;
  const mk = { ok: ['✅ Comme prévu', 'muted'], up: ['🚀 Mieux que prévu', 'up'], dn: ['❌ Pire que prévu', 'dn'], hid: ['🔍 Caché', 'risk'] };
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="bt"><div class="modal" style="--c:${F.c}">
   <span class="stamp" style="color:${r.stamp[1]}">${r.stamp[0]}</span>
   <div class="row" style="align-items:flex-start">${em('📋')}<div><small class="muted b">BILAN DE TA PROPOSITION · ${r.years} ANS APRÈS</small><h1 id="bt" style="font-size:34px">${esc(o.ti)}</h1><span class="fam" style="--c:${F.c};--bg:${F.bg};font-size:15px;display:inline-block;margin-top:6px">${F.n} · votée en ${b.year}</span></div></div>
   <table class="bt"><thead><tr><th>Effet</th><th>Prévu</th><th>Réel</th><th>Atteint ?</th></tr></thead><tbody>${r.rows.map((x, i) => `<tr style="--i:${i}"><td>${ic(MET[x.k].ic)} <b>${MET[x.k].n}</b></td><td class="muted">${x.f ? rangeTxt(x.k, x.f.lo, x.f.hi, h) : 'pas prévu'}</td><td><b>${rangeCol(x.k, x.real, x.real, h)}</b>${thumb(x.real, MET[x.k].g)}</td><td class="b ${!x.f && x.mark === 'ok' ? 'muted' : mk[x.mark][1]}">${!x.f && x.mark === 'ok' ? '➕ Pas prévu' : mk[x.mark][0]}</td></tr>`).join('')}
    <tr style="--i:${r.rows.length}"><td>${em('🏖️')} <b>Ta retraite</b></td><td class="muted">${Math.abs((b.jhi || 0) - (b.jlo || 0)) < 1000 ? sg(Math.round((b.jlo || 0) / 1000) * 1000, 0) : sg(Math.round((b.jlo || 0) / 1000) * 1000, 0) + ' à ' + sg(Math.round((b.jhi || 0) / 1000) * 1000, 0)} € au total</td><td><b>${toned(sg(Math.round(r.jd / 100) * 100, 0) + ' € au total', Math.round(r.jd / 100), Math.round(r.jd / 100))}</b>${thumb(Math.round(r.jd / 100))} <span class="muted">(retraite de départ ${sg(r.jPen, 2)} €/mois)</span></td><td></td></tr></tbody></table>
   <p class="small muted b" style="margin:10px 0 0"><span class="up">Vert</span>: c’est bon. <span class="dn">Rouge</span>: c’est mauvais. Le signe + ou − dit seulement si le chiffre monte ou baisse : un déficit qui monte est mauvais, un chômage qui baisse est bon.</p>
   <div class="sum"><div class="pub ${r.pub < 0 ? 'neg' : ''}"><small class="b">${em('🏦')} Bilan pour les comptes publics</small><b class="${r.pub < 0 ? 'dn' : 'up'}">${sgM(r.pub)} par an</b><small>Différence de déficit total par rapport à ne pas l’avoir votée</small></div>
    <div class="mine"><small class="b">${em('🏖️')} Ta retraite</small><b class="${toneOf(Math.round(r.jd / 1000), Math.round(r.jd / 1000))}">${sg(Math.round(r.jd / 1000) * 1000, 0)} €</b><small>Retraite de départ ${sg(r.jPen, 2)} €/mois · somme de ≈ ${nf(jubNow().yearsColl)} ans de retraite${r.jd < 0 && r.jPen > 0 ? ': elle commence plus haut, mais perd du pouvoir d’achat chaque année' : ''}</small></div></div>
   <div class="tags">${r.groups.map(g => `<span class="tag ${g[2] > 0.5 ? 'g' : g[2] < -0.5 ? 'r' : ''}" ${tip(g[1], 'Changement de moral dû à cette proposition', sg(g[2], 1))}>${ic(g[0])} ${g[1]} ${g[2] > 0.5 ? '+' : g[2] < -0.5 ? '−' : '='}${Math.abs(g[2]) > 0.5 ? nf(Math.abs(g[2])) : ''}</span>`).join('')}</div>
   <hr style="border:0;border-top:1px solid var(--linea);margin:20px 0">
   <p style="font-size:18px">${em('🧑‍⚖️')} <b>Verdict :</b> ${esc(r.verdict)}${r.hid.length ? ' ' + esc(r.hid[0]) + '.' : ''}</p><p style="font-size:18px">${em('💡')} <b>Leçon :</b> ${esc(r.lesson)}</p>
   <div class="btns">${archived ? '' : '<button class="btn" data-act="tograf">📋 Voir dans « Mes propositions »</button>'}<button class="btn pri" data-act="${archived ? 'closemodal' : 'nextbal'}">${archived ? 'Fermer' : 'Continuer ▸'}</button></div></div></div>`;
}
function retireHTML() {
  const j = jubNow();
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow" style="text-align:center"><div class="medal reveal em">${G.av}🏖️</div><h1 style="font-size:46px;margin:12px 0">🎉 ${esc(G.name)} part à la retraite</h1><p style="font-size:20px">On est en ${G.year}. Tu as ${G.year - G.birth} ans et ta première retraite est de <b>${nf(j.pen)} € par mois</b>.${j.life ? ` Tu as travaillé ${j.life.rows.filter(r => r.job && r.st !== 'paro').length} ans et gagné <b>${eur(j.life.got)} net</b>.` : ''}</p>
   <div class="how" style="text-align:left"><div style="--i:0"><span class="em">🗳️</span><b>Tu continues à voter</b> jusqu’à la fin de ta vie, maintenant à la retraite.</div><div style="--i:1"><span class="em">💶</span><b>Ta retraite est déjà fixée</b>, mais tes votes décident si elle monte avec les prix. Le compteur part de zéro et ajoute ce que tu touches vraiment.</div><div style="--i:2"><span class="em">🎒</span><b>D’autres la paient</b>: le pays et le bonheur des autres comptent pour trois quarts de ta note.</div><div style="--i:3"><span class="em">🕊️</span><b>Personne ne sait quand</b> finit la partie. On s’attend à ce que tu vives jusqu’à ${nf(j.R + j.yearsColl)} ans.</div></div>
   <div class="btns" style="justify-content:center"><button class="btn pri" data-act="live">▶️ Continuer à vivre</button></div></div></div>`;
}
function deathHTML() {
  const j = jubNow(); const fam = ['J', 'E', 'A', 'N'].filter(c => isAlive(c, G.year));
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow" style="text-align:center"><div class="medal reveal em">🕊️</div><h1 style="font-size:44px;margin:12px 0">Adieu, ${esc(G.name)}</h1><p style="font-size:20px">${G.birth}-${G.year} · Tu as vécu ${G.year - G.birth} ans.${fam.includes('N') ? ' Nora et les tiens étaient avec toi.' : ''}</p>
   <div class="minis dark"><div>${em('🗳️')}<b>${G.votes.length + G.decisions.filter(d => d.dil).length}</b><span>Décisions</span></div><div>${em('⏳')}<b>${nf(j.yearsColl)}</b><span>${gen('Années de retraite')}</span></div><div>${em('💶')}<b>${eur(j.total)}</b><span>Touché en retraite</span></div></div>
   <p style="font-size:18px">Le pays que tu as voté continue sans toi.</p><div class="btns" style="justify-content:center"><button class="btn pri" data-act="toend">${em('🏅')} Voir mon résultat</button></div></div></div>`;
}
function legacy(j) { const c = j.cash, x = Math.max(0, c.sav + c.own + c.feq + c.K), n = Math.max(1, c.kids.length), tax = E.inheritTax(x / n, hNow(), E.lawOn(j.run.eff, G.year)) * n; return { tax, net: x - tax }; }
function endData() {
  return cache('end', () => {
    const j = jubNow(), r = jubRef(), h = hNow(), s = scoreNow();
    const imp = G.decisions.map((d, i) => { const jw = E.retirement(base({ decisions: G.decisions.filter((_, k) => k !== i) })); return { d, v: j.total - jw.total, p: s.total - scoreOf(jw, G.year).total }; });
    if ((G.budget || []).length) { const jw = E.retirement(base({ decisions: G.decisions, budget: [] })); imp.push({ bud: 1, d: { id: 'presu', year: G.budget[0].year }, v: j.total - jw.total, p: s.total - scoreOf(jw, G.year).total }); }
    imp.sort((a, b) => Math.abs(b.p) - Math.abs(a.p));
    return { j, r, h, s, imp, med: medalOf(s) };
  });
}
function letterOf(s) {
  const a = `Chère personne que j’étais, ${esc(G.name)} (${Y0}) : `, lo = k => s.low.includes(k);
  if (!s.low.length) return a + (s.n >= 64 ? 'merci. J’ai eu une bonne retraite et je laisse un pays où l’on peut vivre. Les décisions difficiles en valaient la peine.' : 'pas mal. Je laisse les choses un peu mieux qu’elles ne l’auraient été. On apprend toujours.');
  if (s.low.length === 3) return a + 'le pays, ses gens et ma retraite ont fini plus mal que si je n’avais rien fait. Certaines décisions semblaient bonnes à court terme et se sont payées ensuite.';
  if (lo('pais') && !lo('pen')) return a + (lo('feliz') ? 'ma retraite a été bonne, mais d’autres l’ont payée. Je laisse un pays plus pauvre et plus triste.' : 'on a vécu contents et j’ai bien touché, mais je laisse la facture aux suivants.');
  if (lo('pen') && !lo('pais')) return a + (lo('feliz') ? 'je laisse des comptes en ordre, mais aux dépens de ma retraite et du moral des gens. Je ne sais pas si je referais pareil.' : 'ma retraite a été plus petite que prévu. En échange, je laisse un pays meilleur aux suivants.');
  if (lo('feliz')) return a + 'les chiffres étaient bons, mais les gens ont moins bien vécu. Un pays n’est pas qu’un tableau de chiffres.';
  return a + 'j’ai voulu contenter tout le monde, mais ni les comptes ni ma retraite n’ont tenu.';
}
function pilCard(x, s, rows, foot) {
  const v = s[x[0]];
  return `<section class="pilc" style="--pc:${ptCol(v)}"><div class="row sb"><h2 style="font-size:21px">${em(x[1])} ${x[2]} <small class="muted" style="font-size:14px">${x[0] === 'pais' ? 50 : 25} %</small></h2><b class="f" style="font-size:30px;color:var(--pc)">${nf(v)}</b></div><div class="meter"><span style="width:${v}%;background:var(--pc)"></span><i class="tk" style="left:50%;background:var(--tinta)"></i></div>${rows}${foot ? `<small class="muted b">${foot}</small>` : ''}</section>`;
}
function timeline(j, imp) { // lo más importante de tu vida, en orden
  const L = [], H = j.H, add = (y, e, t, p, c) => L.push({ y, e, t, p, c }), used = new Set();
  if (j.life) { const s = j.life.log[0]; if (s && s[0] >= Y0) add(s[0], '💼', s[1] === 'opo' ? 'Tu prépares un concours' : 'Ton premier travail, ' + JOBN[s[2]][2], 8); }
  add(Y0, '🗳️', 'Tu commences à voter à ' + (Y0 - G.birth) + ' ans', 9);
  if (j.Y <= G.year) add(j.Y, '🏖️', gen('Tu pars à la retraite') + ' avec ' + nf(j.pen) + ' € par mois', 9);
  add(G.year, '🕊️', 'Tu fais tes adieux à ' + (G.year - G.birth) + ' ans', 9);
  const m = modNow(); if (m) { used.add(m); add(m.year, D.OPT[m.id].em, 'Grande réforme : ' + lo(D.OPT[m.id].ti) + (m.cri ? ', en pleine crise' : ''), 8, 'g'); }
  for (const c of G.crisis || []) { const d = G.decisions.find(x => x.year === c.y && x.cri); if (d) used.add(d); if (d === m && m) continue;
    add(c.y, '🏛️', { impago: 'Le pays fait faillite et ne paie plus les retraites entières', rescate: 'Le pays, sous sauvetage', agujero: 'Les retraites ne sont pas à l’équilibre' }[c.k] + '. ' + (d ? { cri_rec: 'Tu baisses les retraites', cri_imp: 'Tu augmentes cotisations et impôts' }[d.id] : 'Tu décides de tenir'), 7, 'b'); }
  for (let i = 1; i < H.length && H[i].y <= G.year; i++) { const a = H[i - 1], b = H[i];
    if (b.fund > 0.5 && a.fund <= 0.5 && !L.some(x => x.k === 'f')) { add(b.y, '🌱', 'Dette à zéro : le fonds d’épargne naît', 6, 'g'); L.at(-1).k = 'f'; }
    if (b.aust > 1 && a.aust <= 1 && !L.some(x => x.k === 'a')) { add(b.y, '✂️', 'Les coupes forcées commencent', 5, 'b'); L.at(-1).k = 'a'; } }
  for (const x of imp.filter(x => !x.bud && !used.has(x.d) && Math.abs(x.p) >= 1).slice(0, 3)) add(x.d.year, FX.EMO[decIcon(x.d)] || '🗳️', D.OPT[x.d.id].ti + ' (' + sg(x.p, 1) + ' pts)', 6, x.p > 0 ? 'g' : 'b');
  const seen = {}; for (let y = Y0 + 1; y <= G.year; y++) for (const e of (W[y] || { events: [] }).events) if (!seen[e]) { seen[e] = 1; add(y, FX.EMO[D.EVM[e].ic] || '🌍', D.EVM[e].t, 2); }
  return L.sort((a, b) => b.p - a.p || a.y - b.y).slice(0, 12).sort((a, b) => a.y - b.y || b.p - a.p);
}
// Tu posición política en el resumen final: aquella con la que más coinciden tus votos y las otras cuatro
function polHTML() {
  const pr = profile(), head = `<small class="muted b">${em('🧭')} TA POSITION POLITIQUE</small>`;
  if (!pr) return `<section class="polc" style="--c:var(--suave)"><div>${head}<h2>Pas de position claire</h2><p class="muted b">Il faut au moins 3 votes pour des propositions pour le savoir.</p></div></section>`;
  const P = pr.parties, tie = P.filter(p => Math.round(p.pct) === Math.round(P[0].pct)), n = {}; for (const v of G.votes) { const f = v.opt.startsWith('N:') ? 'N' : D.OPT[v.opt].f; n[f] = (n[f] || 0) + 1; }
  return `<section class="polc" style="--c:${P[0].c}"><div>${head}<h2>${tie.map(p => p.n).join(' et ')}</h2><p class="b">Parmi les options possibles, tu coïncides à ${nf(P[0].pct)} %</p>
    <div class="spec" ${tip('Ta position', 'Moyenne des propositions que tu as votées', '')}><span class="em" style="left:${(pr.avg + 2) / 4 * 100}%">${G.av}</span></div><div class="row small b muted sb"><span>Gauche</span><span>Centre</span><span>Droite</span></div></div>
   <div>${P.map(p => `<div class="pbar"><span>${p.n}</span><div class="meter"><span style="width:${p.pct}%;background:${p.c}"></span></div><span>${nf(p.pct)} %</span></div>`).join('')}
    <p class="small muted b" style="margin:12px 0 0">Tu as voté : ${['EI', 'I', 'T', 'D', 'ED', 'N'].filter(f => n[f]).map(f => n[f] + ' ' + (f === 'N' ? '« Ne rien toucher »' : (f === 'T' ? (n[f] > 1 ? 'transversales' : 'transversale') : (LANG === 'es' ? 'sur ' : '') + lo(D.FAM[f].n)))).join(' · ')}. Ce n’est pas un conseil de vote.</p></div></section>`;
}
function endHTML() {
  const { j, r, s, imp, med } = endData();
  const diff = j.total - r.total; const best = bestGet(), bk = G.birth + (G.quick ? 'c' : '') + (G.cty && G.cty !== 'ESP' ? G.cty : ''); const prevBest = best[bk];
  if (!G.recorded) { G.recorded = 1; if (prevBest == null || s.n > prevBest) { best[bk] = s.n; bestSet(best); } achCheck(true); save(); }
  const good = s.n >= 50; const top = imp.filter(x => good ? x.p > 0 : x.p < 0).slice(0, 3);
  const row = c => `<div class="prr" ${tip(SCN[c.k][1], 'Ta partie : ' + SCN[c.k][2](c.v) + ' · sans rien faire : ' + SCN[c.k][2](c.ref), nf(c.p) + ' points sur 100')} data-e="${SCN[c.k][0]}">${em(SCN[c.k][0])}<span>${SCN[c.k][1]}</span><b style="color:${ptCol(c.p)}">${SCN[c.k][2](c.v)}</b></div>`;
  const prow = (e, l, v, t) => `<div class="prr" ${tip(l, t, '')} data-e="${e}">${em(e)}<span>${l}</span><b>${v}</b></div>`;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="et"><div class="modal">
   <div class="split" style="grid-template-columns:1.1fr 1fr"><div><small class="muted b">${G.quick ? 'RÉSULTAT DE LA PARTIE COURTE' : 'RÉSULTAT DE LA PARTIE'} · ${G.year}</small><h1 id="et" style="font-size:38px;margin:4px 0">La vie de ${esc(G.name)} ${em(G.av)}</h1><p class="muted b" style="margin:0">${G.birth}-${G.year} · ${G.year - G.birth} ans, dont ${nf(j.yearsColl)} : ${gen('à la retraite')}</p></div>
    <div class="me-card endn"><span class="medal reveal em" ${tip(med ? 'Médaille : ' + med.n : 'Pas de médaille', MEDTXT, 'Note ' + s.n)}>${med ? med.e : '🎗️'}</span><div><b>${med ? 'Médaille : ' + med.n : 'Pas de médaille'}</b><div class="big" style="font-size:54px;margin:0"><span data-cnt="endnota" data-from="0" data-dur="2200" data-v="${s.n}" data-f="0">0</span><small style="font-size:24px"> / 100</small></div><span style="color:#C9CEDD">${s.low.length && s.n >= 64 ? `⚠️ Ni argent ni or : <b style="color:#FF9A88">${listTxt(s.low.map(k => lo(PIL.find(x => x[0] === k)[2])))}</b> sous 50` : '50 = ne rien faire'}${prevBest != null ? ' · 🏆 record : ' + Math.max(prevBest, s.n) : ''}</span></div></div></div>
   ${pubHTML()}
   ${polHTML()}
   <div class="pilg">
    ${pilCard(PIL[0], s, (j.life ? prow('🌈', 'Bien-être de ta vie', nf(j.cash.wb || 50) + ' / 100', 'Logement, enfants, plaisirs et tranquillité, en moyenne sur toute ta vie. Ne compte pas pour la note') + prow('🎁', j.cash.kids.length ? 'Tu laisses à tes enfants' : 'Tu laisses en héritage', eur(legacy(j).net), 'Épargne ' + eur(j.cash.sav) + ' · logement ' + eur(j.cash.own) + ' · apparts ' + eur(j.cash.feq) + ' · entreprise ' + eur(j.cash.K) + '. Droits de succession déjà déduits : ' + eur(legacy(j).tax)) + (legacy(j).tax >= 500 ? prow('📜', 'Droits de succession', eur(legacy(j).tax), 'Ce que paient tes héritiers avec les lois que tu as votées') : '') + prow('👛', 'Salaires nets', eur(j.life.got), 'Tout ce que tu as gagné en travaillant, après impôts et cotisations. Sans tes votes : ' + eur(r.life.got)) : '') + prow('💰', j.life ? 'Retraites' : 'Touché au total', eur(j.total), 'Somme de toutes tes retraites, en euros d’aujourd’hui. Sans rien faire : ' + eur(r.total)) + prow(diff >= 0 ? '📈' : '📉', j.life ? 'Retraite sans tes votes' : 'Par rapport à ne rien faire', j.life ? eur(r.total) : `<span class="${diff >= 0 ? 'up' : 'dn'}">${diff >= 0 ? '+' : '−'}${eur(Math.abs(diff))}</span>`, 'La différence faite par tes votes') + prow('💶', 'Par mois à ton départ', nf(j.pen) + ' €', nf(j.repl * 100) + ' % de ton dernier salaire' + (j.privSup > 1 ? ', à ' + nf(j.privSup) + ' € d’épargne privée' : '')) + prow('🎂', 'Âge de la retraite', j.R + ' ans', 'En ' + j.Y) + prow('🛒', 'Pouvoir d’achat à la fin', nf(j.power * 100) + ' %', 'Ce que tu pouvais acheter à la fin par rapport à la première année'))}
    ${pilCard(PIL[1], s, s.country.map(row).join(''))}
    ${pilCard(PIL[2], s, s.mood.map(row).join(''), 'Moral moyen sur toute la partie, de 0 à 100')}</div>
   <div class="split" style="grid-template-columns:1.1fr 1fr;margin-top:18px"><div><h2 style="font-size:22px">${em('⭐')} ${good ? 'Les 3 décisions qui t’ont le plus aidé' : 'Les 3 décisions qui t’ont le plus nui'}</h2>
    ${top.map(x => `<div class="row sb" style="padding:9px 0;border-bottom:1px solid var(--linea)" ${tip(decLabel(x.d), 'Effet sur la note finale et sur ce que tu as touché', sg(x.p, 1) + ' points · ' + sg(Math.round(x.v / 1000) * 1000, 0) + ' €')}><span>${ic(decIcon(x.d))} <b>${esc(decLabel(x.d))}</b></span><b class="${x.p >= 0 ? 'up' : 'dn'}">${sg(x.p, 1)} pts</b></div>`).join('') || '<p class="muted">Aucune décision n’a beaucoup changé ta note.</p>'}</div>
    <div><div class="card" style="background:var(--sol-bg);box-shadow:none"><b>${em('✉️')} La dernière lettre de ton toi âgé</b><p style="margin:8px 0 0;font-size:17px">${gen(letterOf(s))}</p></div></div></div>
   ${rankEndHTML()}
   <h2 style="font-size:22px;margin-top:20px">${em('🧵')} Ton histoire</h2>
   <ol class="tl">${timeline(j, imp).map(x => `<li class="${x.c || ''}"><b>${x.y}</b><span class="em">${x.e}</span><p>${esc(x.t)}</p></li>`).join('')}</ol>
   <div class="tags" style="margin-top:14px">${D.ACH.map(a => `<span class="tag ${G.ach[a.id] ? 'g' : ''}" ${tip(a.t, a.d, G.ach[a.id] ? '✅ Obtenu' : '🔒 À obtenir')}>${G.ach[a.id] ? ic(a.ic) : em('🔒')} ${a.t}</span>`).join('')}</div>
   <div class="btns stick"><button class="btn" data-act="closeend">🌍 Voir le pays</button><button class="btn pri" data-act="again">🔁 Rejouer</button></div></div></div>`;
}
// ---------- Clasificación mundial de jugadores (ver clasificacion.js) ----------
const CLA = !!window.HTJ_CLASIF, jugUUID = () => { const b = crypto.getRandomValues(new Uint8Array(16)); return [...b].map(x => x.toString(16).padStart(2, '0')).join(''); };
function pubHTML() {
  if (!CLA) return ''; const p = G.pub || {}, send = p.st === 'send';
  return `<section class="pub" id="pub"><h2>${em('🌍')} Classement mondial des joueurs</h2>${p.st === 'ok' ? `<p class="b" role="status">🎉 Ta place : <b class="f">${nf(p.pos)}</b> sur ${nf(p.total)}</p><div class="pubr"><button class="btn pri" data-act="jug">Voir le classement</button></div>`
    : `<p>Publie ta note avec un pseudo. Le pays, la date et la version du jeu seront aussi visibles.</p><div class="pubr"><label class="sr" for="apodo">Ton pseudo</label><input id="apodo" maxlength="20" autocomplete="off" value="${esc(p.n || G.name)}" ${send ? 'disabled' : ''}><button class="btn pri" data-act="pub" ${send ? 'disabled' : ''}>${send ? 'Envoi…' : 'Publier ma note'}</button><button class="btn" data-act="jug">Voir le classement</button></div><small class="${p.st === 'err' ? 'dn' : 'muted'} b" role="status">${p.st !== 'err' ? 'Mets un pseudo, pas ton nom complet.' : p.e === 'nombre' ? 'Ce pseudo ne peut pas être publié. Essaies-en un autre.' : 'L’envoi a échoué. Réessaie.'}</small>`}</section>`;
}
const pubPaint = () => { const e = $('#pub'); if (e) e.outerHTML = pubHTML(); };
async function pubSend() {
  if (!G || G.phase !== 'end' || (G.pub && /ok|send/.test(G.pub.st))) return; const g = G, n = $('#apodo').value.trim(), s = scoreNow();
  g.pub = { id: (g.pub || {}).id || jugUUID(), n, p: s.n, st: 'send' }; pubPaint();
  const r = await window.clasif({ id: g.pub.id, n, p: s.n, c: g.cty || 'ESP', v: window.HTJ_VERSION, l: LANG, m: g.quick ? 'corta' : 'completa' });
  Object.assign(g.pub, r.ok ? { st: 'ok', n: r.n || n, pos: r.pos, total: r.total } : { st: 'err', e: r.error }); if (r.ok) ui.jug = null;
  if (G === g) { save(); pubPaint(); if (r.ok) FX.sfx('fanfare'); }
}
async function jugLoad() { if (ui.jug && ui.jug.ok && Date.now() - ui.jugT < 60000) return; ui.jug = null; jugPaint(); ui.jug = await window.clasif(); ui.jugT = Date.now(); jugPaint(); }
const jugPaint = () => { const e = $('#jugl'); if (e) e.innerHTML = jugList(); };
function jugList() {
  const J = ui.jug; if (!J) return '<p class="b" role="status">Chargement…</p>'; if (!J.ok) return '<p class="b dn" role="status">Le chargement a échoué. Réessaie plus tard.</p>';
  const L = J.top.filter(x => WORLD.C[x[1]] && (!ui.jc || x[1] === ui.jc)); if (!L.length) return '<p class="b">Encore personne. Sois la première personne !</p>';
  const pb = (G && G.pub) || {}; let pos = 0; const f = d => { const [y, m, a] = String(d).split('-'); return new Date(+y, m - 1, +a).toLocaleDateString(LOC, { day: '2-digit', month: '2-digit', year: 'numeric' }); };
  return `<p class="muted b">Parties publiées : ${nf(J.total)}</p><ol class="jugt">${L.map((x, i) => { if (!i || L[i - 1][2] !== x[2]) pos = i + 1; return i < (ui.jn || 50) ? `<li class="${pb.st === 'ok' && x[0] === pb.n && +x[2] === pb.p ? 'yo' : ''}"><b class="f">${pos <= 3 ? em(['🥇', '🥈', '🥉'][pos - 1]) : pos}</b>${flag(x[1])}<span><b>${esc(x[0])}</b><small>${WORLD.C[x[1]][0]} · ${f(x[5])} · ${x[4] === 'corta' ? 'Partie courte' : 'Partie complète'} · v${esc(x[3])}</small></span><b class="f pt">${nf(+x[2])}</b></li>` : ''; }).join('')}</ol>${L.length > (ui.jn || 50) ? '<div class="btns"><button class="btn" data-act="jugmas">Voir plus</button></div>' : ''}`;
}
function jugHTML() {
  const L = Object.keys(WORLD.C).sort((a, b) => WORLD.C[a][0].localeCompare(WORLD.C[b][0], LOC));
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow"><h1 style="font-size:32px">${em('🌍')} Classement mondial des joueurs</h1><select id="jugc" aria-label="Pays"><option value="">Tous les pays</option>${L.map(id => `<option value="${id}" ${ui.jc === id ? 'selected' : ''}>${WORLD.C[id][0]}</option>`).join('')}</select><div id="jugl">${jugList()}</div><div class="btns stick"><button class="btn pri" data-act="closemodal">Fermer</button></div></div></div>`;
}
function fuentesHTML() {
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow"><h1 style="font-size:34px">${em('📚')} Sources et modèle</h1>
   <p>Les données de départ sont réelles. Les prévisions officielles diffèrent entre elles : le jeu prend un scénario intermédiaire. <b>Les chiffres sont approximatifs</b>: c’est un modèle éducatif, pas une prévision.</p>
   ${D.SOURCES.map(s => `<div style="padding:10px 0;border-bottom:1px solid var(--linea)"><b>${esc(s[0])}</b><br><span class="muted">${esc(s[1])} · <a href="${s[2]}" target="_blank" rel="noopener">${esc(s[2].replace('https://', ''))}</a></span></div>`).join('')}
   <h2 style="font-size:24px;margin-top:26px">${em('🌍')} Les propositions dans la vraie vie</h2><p>Ce qu’on attendait de chaque mesure là où elle a été essayée et ce qui s’est vraiment passé. On lit « on cherchait » si nous n’avons pas trouvé de prévision chiffrée. Un pays n’est pas un autre : c’est un indice, pas une preuve. Dessous, <b>ce qu’on n’a pas dit</b>: ${['m', 'd', 'i', 'n'].map(k => `${em(OCK[k][0])} ${lo(OCK[k][1])}: ${Object.values(D.REAL).filter(r => r.o.n === k).length}`).join(' · ')}.</p>
   ${D.TOPICS.map(t => t.o.map(o => `<details class="rl"><summary>${em(REALK[D.REAL[o.id].k][0])} <b>${esc(o.ti)}</b> <span class="muted">${REALK[D.REAL[o.id].k][1]}</span></summary>${realHTML(o.id)}</details>`).join('')).join('')}
   <p class="small muted">La pyramide de départ est une approximation qui respecte les totaux officiels de population. ${E.cty().es ? '' : 'Tous les pays commencent avec les mêmes propositions et un système par répartition. Tes impôts, ton loyer et tes aides suivent les règles d’Espagne, ajustées au salaire de chaque pays, et certains chiffres du budget et du logement sont approximatifs. Tout est compté en euros pour pouvoir comparer.'} Les propositions citent leur vraie origine ; le profil politique compare tes votes à des positions politiques, pas à de vrais partis.</p>
   <div class="btns"><button class="btn pri" data-act="closemodal">Fermer</button></div></div></div>`;
}
function ajustesHTML() {
  const th = document.documentElement.dataset.theme || '';
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow"><h1 style="font-size:34px">${em('⚙️')} Réglages</h1>
   <label class="row" style="margin-top:20px;font-size:19px;font-weight:800"><input type="checkbox" id="optTimer" ${G && G.timerOff ? 'checked' : ''} style="width:24px;height:24px"> ⏱️ Dilemmes sans compte à rebours (accessibilité)</label>
   <label class="row" style="margin-top:14px;font-size:19px;font-weight:800"><input type="checkbox" id="optSound" ${FX.on ? 'checked' : ''} style="width:24px;height:24px"> 🔊 Sons</label>
   <div class="row" style="margin-top:20px"><b>Langue :</b>${langBtns()}</div>
   <div class="row" style="margin-top:20px"><b>Thème :</b>${[['', '🌗 Automatique'], ['light', '☀️ Clair'], ['dark', '🌙 Sombre']].map(t => `<button class="btn ${th === t[0] ? 'pri' : ''}" data-theme="${t[0]}">${t[1]}</button>`).join('')}</div>
   <div class="btns"><button class="btn" data-act="reset">🔁 Commencer une nouvelle partie</button><button class="btn pri" data-act="closemodal">Fermer</button></div></div></div>`;
}
function sheetHTML(k) {
  const m = MET[k]; if (!m) return '';
  const h = hNow(); const ex = G.year > Y0 ? explain(k, Y0, G.year) : { total: 0, parts: [] };
  return `<div class="ov" data-act="closemodal" style="background:rgba(20,25,44,.35)"></div><div class="drawer" role="dialog" aria-modal="true" aria-labelledby="sh">
   <div class="row sb"><h2 id="sh" style="font-size:28px">${ic(m.ic)} ${m.n}</h2><button class="q" data-act="closemodal" aria-label="Fermer">✕</button></div><p style="font-size:17px">${esc(m.a)}.</p>
   <div class="f" style="font-size:44px;color:var(--sol)">${m.pp ? ppl(h[k]) : nf(h[k], m.d)}</div>
   ${G.year > Y0 ? spark(k, 500, 160, true) + '<p class="small muted b">Jaune : ta partie · gris pointillé : le pays sans rien faire</p>' : ''}
   ${ex.parts.length ? `<h3 style="margin-top:18px">${em('🔍')} D’où ça vient ? ${Y0} → ${G.year} : ${toned(fmtDelta(k, ex.total), ex.total, ex.total, m.g)}</h3>
   <div class="contrib">${ex.parts.map(p => `${ic(p.ic)}<span>${esc(p.l)}</span><b class="${p.v * (m.g || 1) > 0 ? 'up' : 'dn'}">${partTxt(k, p)}</b>`).join('')}</div>` : '<p class="muted b">Joue un tour pour voir ce qui le fait bouger.</p>'}</div>`;
}

// ---------- Inicio (4 pasos) ----------
const langBtns = () => `<div class="langs" role="radiogroup" aria-label="Langue">${LANGS.map(l => `<button data-lang="${l[0]}" lang="${l[0]}" role="radio" aria-checked="${l[0] === LANG}">${l[1]}</button>`).join('')}</div>`;
function countryStep() {
  const c = WORLD.C[ui.cty], L = Object.keys(WORLD.C).sort((a, b) => WORLD.C[a][0].localeCompare(WORLD.C[b][0], LOC)), z = E.cty();
  return `<h1><span class="em">☀️</span> Jusqu’à ta retraite</h1>${langBtns()}
      <div class="field" style="margin-top:18px"><h2 style="font-size:24px">Dans quel pays veux-tu jouer ?</h2><div class="ctys" role="radiogroup">${L.map(id => `<button data-cty="${id}" role="radio" aria-checked="${id === ui.cty}">${flag(id)}<span>${WORLD.C[id][0]}</span></button>`).join('')}</div>
      <p class="ctyi"><b>${c[0]}</b><span>${em('🎂')} Retraite : ${nf(z.ret, z.ret % 1 ? 1 : 0)} ans</span><span>${em('👷')} Chômage : ${nf(c[2], 1)} %</span><span>${em('🏦')} Dette : ${nf(c[3])} % du PIB</span></p>${CLA ? `<button class="btn jugb" data-act="jug">${em('🌍')} Classement des joueurs</button>` : ''}</div>`;
}
function startHTML() {
  const st = ui.step;
  const prog = `<div class="prog">${[0, 1, 2, 3].map(i => `<span class="${i <= st ? 'on' : ''}"></span>`).join('')}</div>`;
  const yrs = []; for (let y = 2006; y <= 2014; y++) yrs.push(y);
  const has = load();
  const fl = ['👶', '👵', '💶', '🏦', '🐷', '🗳️', '📈', '🏖️', '👷', '🌍', '⚖️', '🎂'];
  const floaty = `<div class="floaty" aria-hidden="true">${fl.map((e, i) => `<span class="em" style="left:${(i * 8.3 + 3) % 98}%;animation-duration:${14 + (i * 7) % 11}s;animation-delay:-${(i * 3.7) % 14}s">${e}</span>`).join('')}</div>`;
  const body = st === 0 ? countryStep() : st === 1 ? `<h1><span class="em">👋</span> Qui es-tu ?</h1><p style="font-size:19px;font-weight:600">Les partis te consultent et tu décides. Chaque vote change le pays où tu vivras… et la retraite que tu toucheras.</p>
      <div class="field"><label for="nm">Comment t’appelles-tu ?</label><input id="nm" value="${esc(ui.name)}" maxlength="20" autocomplete="off"></div>
      <div class="field"><span>Choisis ton personnage</span><div class="avs" role="radiogroup">${AVS.map(a => `<button class="em" data-av="${a}" aria-pressed="${ui.av === a}" aria-label="Personnage ${a}">${a}</button>`).join('')}</div></div>`
    : st === 2 ? `<h1><span class="em">🎂</span> Quand es-tu né·e ?</h1><p style="font-size:19px;font-weight:600">Ta génération brillera dans la pyramide. Tu joueras toute ta vie : tu travailleras, partiras à la retraite et voteras jusqu’à la fin.</p><div class="years" role="radiogroup">${yrs.map(y => `<button data-by="${y}" aria-pressed="${ui.birth === y}">${y}</button>`).join('')}</div>
      <div class="field"><span>Combien veux-tu jouer ?</span><div class="lens" role="radiogroup"><button data-len="1" role="radio" aria-checked="${!!ui.quick}"><span class="em">⚡</span><b>Partie courte</b><small>Un vote par tour. Environ 35 décisions</small></button><button data-len="0" role="radio" aria-checked="${!ui.quick}"><span class="em">🗳️</span><b>Partie complète</b><small>Trois votes par tour. Plus de 70 décisions</small></button></div></div>`
    : `<h1><span class="em">🎮</span> Comment jouer</h1><div class="how">
      <div style="--i:0"><span class="em">⚡</span><b>Un dilemme</b> à chaque tour, avec 60 secondes pour décider.</div>
      <div style="--i:1"><span class="em">🗳️</span><b>${ui.quick ? 'Une consultation' : 'Trois consultations'}</b>: choisis entre les propositions de chaque famille politique ou « ne rien toucher ».</div>
      <div style="--i:2"><span class="em">📰</span><b>Quatre ans plus tard</b>, le journal te raconte ce qui s’est passé et pourquoi.</div>
      <div style="--i:3"><span class="em">🏅</span><b>Ta note</b>: la moitié, c’est le pays que tu laisses ; le reste, ta poche (retraite et salaire) et le bonheur des groupes.</div>
      <div style="--i:4"><span class="em">🔒</span><b>Prends soin du moral</b>: si un groupe tombe à zéro, tu ne pourras rien voter qui lui nuise.</div>
      <div style="--i:5"><span class="em">👆</span><b>${FX.mob ? 'Touche' : 'Passe la souris'}</b> ${FX.mob ? '' : 'sur '}un emoji ou un chiffre pour voir ce qu’il signifie.</div>
      </div>`;
  return `<div class="start">${floaty}<div class="box">${prog}${body}<div class="btns">${has && st === 0 ? '<button class="btn" data-act="continue">▶️ Continuer la partie</button>' : ''}${st > 0 ? '<button class="btn" data-act="back">◂ Retour</button>' : ''}<button class="btn pri" data-act="${st < 3 ? 'next' : 'begin'}">${st < 3 ? 'Suivant ▸' : '🚀 Commencer en 2027'}</button></div></div></div>`;
}

// ---------- Utilidades de interfaz ----------
function closePop() { const pf = document.activeElement && document.activeElement.closest('#pop') ? document.querySelector('.q[aria-expanded=true]') : null; ui.pop = null; ui.pinned = false; const p = $('#pop'); if (p) p.remove(); document.querySelectorAll('.q[aria-expanded=true]').forEach(q => q.setAttribute('aria-expanded', 'false')); if (pf) focusTo(pf); }
function openPop(oid, el, pin) {
  closePop(); hideTip(); ui.pop = oid; ui.pinned = !!pin;
  const d = document.createElement('div'); d.id = 'pop'; d.className = 'pop'; d.setAttribute('role', 'dialog'); d.innerHTML = popHTML(oid); document.body.appendChild(d);
  const r = FX.rect(el); d.style.left = Math.max(12, Math.min(FX.vw - d.offsetWidth - 12, r.left - 20)) + 'px';
  d.style.top = Math.max(12, Math.min(FX.vh - d.offsetHeight - 12, r.bottom + 10)) + 'px';
  el.setAttribute('aria-expanded', 'true'); FX.sfx('pop');
  if (pin) { const t = d.querySelector('h1,h2,h3') || d; d.setAttribute('aria-label', D.OPT[oid].ti); t.tabIndex = -1; focusTo(t); }
}
function pyrUpdate(y) { const c = $('#pyrcard'); if (c) c.outerHTML = pyrCard(y); }
function pyrPlay() {
  if (ui.playing) { clearInterval(ui.playT); ui.playing = false; pyrUpdate(ui.pyrYear || G.year); return; }
  if (G.year === Y0) { FX.toast(em('▶️') + ' Joue un tour pour voir passer les années'); return; }
  ui.playing = true; let y = Y0; ui.pyrYear = y; pyrUpdate(y);
  ui.playT = setInterval(() => { y++; ui.pyrYear = y; if (y % 4 === 0) FX.sfx('year'); if (y >= G.year) { clearInterval(ui.playT); ui.playing = false; } if (!$('#pyrcard')) { clearInterval(ui.playT); ui.playing = false; return; } pyrUpdate(y); }, 160);
}

// ---------- Eventos ----------
document.addEventListener('click', e => {
  const t = e.target;
  if (t.closest('[data-skip]')) { e.preventDefault(); focusTo($('#main')); return; }
  if (t.closest('button,[data-dil]')) FX.sfx('click');
  const nv = document.querySelector('nav.open'); if (nv && !t.closest('nav')) { nv.classList.remove('open'); nv.querySelector('.mas').setAttribute('aria-expanded', 'false'); }
  const bs = t.closest('[data-bst]'); if (bs) { const i = bs.closest('.brow').querySelector('input'); i.value = +i.value + +bs.dataset.bst; budInput(i); return; }
  const tb = t.closest('[data-tab]'); if (tb) { tab = tb.dataset.tab; ui.modal = null; ui.sheet = null; render(); const m = $('#main'); if (m) m.scrollTop = 0; if (tab === 'familia') { const cb = $('#chatbody'); if (cb) cb.scrollTop = cb.scrollHeight; } return; }
  const q = t.closest('[data-q]'); if (q) { e.stopPropagation(); if (ui.pop === q.dataset.q && ui.pinned) closePop(); else openPop(q.dataset.q, q, true); return; }
  const op = t.closest('[data-sel]'); if (op && !t.closest('#pop')) { const q = FX.mob && op.dataset.sel === ui.sel && t.closest('[data-tip]'); if (q) showTip(q, true); else select(op.dataset.sel); return; }
  const lf = t.closest('[data-life]'); if (lf) { lifePick(lf.dataset.life); return; }
  const sp = t.closest('[data-sp]'); if (sp) { if (!sp.classList.contains('no')) spend(sp.dataset.sp); else { FX.sfx('down'); FX.toast(em('🔒') + ' ' + sp.dataset.why); } return; }
  const iv1 = t.closest('[data-ivt]'); if (iv1) { ui.ivt = +iv1.dataset.ivt; const y = scr().scrollTop; render(); scr().scrollTop = y; FX.sfx('select'); return; }
  const lc = t.closest('[data-lch]'); if (lc) { lifeChange(lc.dataset.lch); return; }
  const dl = t.closest('[data-dil]'); if (dl) { chooseDilemma(+dl.dataset.dil); return; }
  const rk = t.closest('[data-rk]'); if (rk) { ui.rk = rk.dataset.rk; const y = scr().scrollTop; render(); scr().scrollTop = y; FX.sfx('select'); return; }
  const ch = t.closest('[data-chart]'); if (ch) { ui.chart = ch.dataset.chart; render(); return; }
  const cp = t.closest('[data-cri]'); if (cp) { crisisPick(cp.dataset.cri, cp); return; }
  const mo = t.closest('[data-mod]'); if (mo && !t.closest('a')) { ui.ms = mo.dataset.mod; const m = $('.modal'), y = m.scrollTop; render(); $('.modal').scrollTop = y; FX.sfx('select'); return; }
  const bl = t.closest('[data-bal]'); if (bl) { ui.modal = 'bal'; ui.bal = +bl.dataset.bal; render(); FX.sfx('stamp'); return; }
  const ln = t.closest('[data-len]'); if (ln) { ui.quick = ln.dataset.len === '1'; render(); FX.sfx('select'); return; }
  const by = t.closest('[data-by]'); if (by) { ui.birth = +by.dataset.by; render(); FX.sfx('select'); return; }
  const lg = t.closest('[data-lang]'); if (lg) { setLang(lg.dataset.lang); return; }
  const cy = t.closest('[data-cty]'); if (cy) { useCountry(cy.dataset.cty); const b = $('.ctys').scrollTop, y = $('.start .box').scrollTop; render(); $('.ctys').scrollTop = b; $('.start .box').scrollTop = y; FX.sfx('select'); return; }
  const av = t.closest('[data-av]'); if (av) { const v = ($('#nm') || {}).value; if (v != null && v.trim() && v !== ui.name) { ui.name = v; ui.named = 1; } ui.av = av.dataset.av; render(); FX.sfx('select'); return; }
  const th = t.closest('button[data-theme]'); if (th) { if (th.dataset.theme) document.documentElement.dataset.theme = th.dataset.theme; else delete document.documentElement.dataset.theme; try { localStorage.setItem('htj-tema', th.dataset.theme); } catch (x) {} render(); return; }
  const a = t.closest('[data-act]');
  if (!a) {
    if (ui.pop && !t.closest('#pop')) closePop();
    const tp = t.closest('[data-tip]'); if (tp) showTip(tp, true); else if (!t.closest('#tip')) hideTip();
    return;
  }
  const act = a.dataset.act;
  ({
    next: () => { if (ui.step === 1) { const v = ($('#nm') || {}).value; if (v && v.trim() !== ui.name) ui.named = 1; ui.name = (v || '').trim().slice(0, 20) || ui.name; } ui.step++; render(); },
    back: () => { ui.step--; render(); },
    begin: () => { ui.bud = null; newGame(); },
    continue: () => { G = load(); if (!G) { render(); return; } ui.named = 1; useCountry(G.cty || 'ESP'); W = E.buildWorld(G.seed, D); C = {}; if (G.phase === 'travel') G.phase = 'news'; tab = G.phase === 'topics' ? 'decidir' : 'pais'; render(); },
    vote: voteClick, afternews: afterNews, nextbal: nextBalance,
    tograf: () => { ui.chart = 'pensiones'; tab = 'graficos'; nextBalance(); },
    live: () => { G.retired = 1; C = {}; startRound(); },
    toend: () => { G.phase = 'end'; save(); render(); },
    closeend: () => { G.phase = 'over'; tab = 'graficos'; save(); render(); },
    again: () => { try { localStorage.removeItem(SAVE); } catch (x) {} G = null; FX.last = {}; ui.step = 0; ui.seen = {}; render(); },
    reset: () => { try { localStorage.removeItem(SAVE); } catch (x) {} G = null; FX.last = {}; ui.step = 0; ui.modal = null; ui.seen = {}; clearInterval(ui.timer); ui.timer = null; render(); },
    modelo: () => { ui.modal = 'modelo'; ui.ms = null; render(); FX.sfx('page'); }, modok: modApprove, fuentes: () => { ui.modal = 'fuentes'; render(); }, ajustes: () => { ui.modal = 'ajustes'; render(); },
    jug: () => { ui.modal = 'jug'; ui.jn = 50; render(); jugLoad(); FX.sfx('page'); }, jugmas: () => { ui.jn += 50; jugPaint(); }, pub: pubSend,
    closemodal: () => { ui.modal = null; ui.sheet = null; render(); }, closepop: closePop,
    sheet: () => { if (a.dataset.k && MET[a.dataset.k]) { ui.sheet = a.dataset.k; hideTip(); render(); FX.sfx('page'); } },
    mas: () => { const o = a.closest('nav').classList.toggle('open'); a.setAttribute('aria-expanded', o); },
    verprev: () => $('#aside').scrollIntoView({ behavior: 'smooth', block: 'start' }),
    sound: () => { FX.setSound(!FX.on); render(); if (FX.on) FX.sfx('select'); },
    pyrplay: pyrPlay, budok: budApprove, budspread: budSpread, budback: () => { ui.bud = null; render(); FX.sfx('page'); }, budzero: () => { const d = budDraft(); for (const k of E.BKEYS) { const l = budLim(k); d[k] = Math.max(l.lo, Math.min(l.hi, 0)); } render(); FX.sfx('page'); },
  })[act]?.();
});
document.addEventListener('pointerover', e => {
  if (e.pointerType && e.pointerType !== 'mouse') return; const q = e.target.closest('[data-q]');
  if (q && ui.pop !== q.dataset.q) { clearTimeout(ui.popT); ui.popT = setTimeout(() => openPop(q.dataset.q, q, false), 300); }
  else if (!q && !e.target.closest('#pop')) { clearTimeout(ui.popT); if (ui.pop && !ui.pinned) closePop(); }
});
document.addEventListener('input', e => { if (e.target.dataset && e.target.dataset.bud) { budInput(e.target); return; } if (e.target.id === 'pyrY') { ui.pyrYear = +e.target.value; pyrUpdate(ui.pyrYear); const s = $('#pyrY'); if (s) s.focus(); } });
document.addEventListener('change', e => { if (e.target.id === 'jugc') { ui.jc = e.target.value; ui.jn = 50; jugPaint(); } if (e.target.id === 'optTimer' && G) { G.timerOff = e.target.checked; save(); } if (e.target.id === 'optSound') { FX.setSound(e.target.checked); render(); } });
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') { closePop(); hideTip(); if (ui.modal || ui.sheet) { ui.modal = null; ui.sheet = null; render(); } }
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[data-sel]')) { e.preventDefault(); select(e.target.dataset.sel); }
  if (/^Arrow/.test(e.key) && e.target.matches('.opt')) { const L = [...document.querySelectorAll('.opt')], i = L.indexOf(e.target) + (/Right|Down/.test(e.key) ? 1 : -1); e.preventDefault(); L[(i + L.length) % L.length].focus(); }
  if (e.key === 'Enter' && e.target.id === 'apodo') pubSend();
  if (e.key === 'Enter' && e.target.id === 'nm') { const b = $('[data-act=next]'); if (b) b.click(); }
});
addEventListener('resize', () => FX.fit());

// ---------- Arranque ----------
try { const th = localStorage.getItem('htj-tema'); if (th) document.documentElement.dataset.theme = th; } catch (e) {}
{ let c = null; try { c = sessionStorage.getItem('htj-pais'); } catch (e) {} const s = load(); useCountry(c || (s && s.cty) || (s ? 'ESP' : ISO[(navigator.language || '').split('-').pop().toUpperCase()]) || 'ESP'); }
FX.fit(); ui.quick = FX.mob; // en el móvil se propone la partida corta
function start() { render(); }
start();
})();
