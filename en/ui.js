// Generado por idiomas/construir.mjs a partir de ../ui.js. No editar.
// Interfaz (ordenador y móvil) de “Hasta tu jubilación”. Lee el estado del motor; nunca calcula economía por su cuenta.
(function () {
'use strict';
const D = DATA, E = Engine, Y0 = E.Y0;
const LANG = window.HTJ_LANG || 'es', LOC = { es: 'es-ES', en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[LANG];
const LANGS = [['es', 'Español'], ['en', 'English'], ['fr', 'Français'], ['de', 'Deutsch']];
const TX = s => (window.LBL && window.LBL[s]) || s; // etiquetas que el motor usa como clave: se traducen al pintarlas
const lo = s => LANG === 'de' ? s : s.toLowerCase(), lo1 = s => LANG === 'de' ? s : s.charAt(0).toLowerCase() + s.slice(1), SAME = 'same'; // en alemán los nombres van en mayúscula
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
const TABS = [['pais', '🏠', 'Country'], ['decidir', '🗳️', 'Decide'], ['vida', '👛', 'My life'], ['presu', '💰', 'Budget'], ['graficos', '📈', 'Charts'], ['mundo', '🌍', 'World'], ['ranking', '🏆', 'Ranking'], ['familia', '💬', 'Family']];
const AVS = ['👩', '🧑', '👨', '👩🏽', '🧑🏾', '👨🏻', '👧', '🧒'];
const CEM = { C: '👵', J: '👨‍🔧', E: '👩‍⚕️', A: '👩🏽‍⚕️' };
// Los tres grupos con ánimo propio. A cero se plantan: no se puede votar nada que les perjudique.
const GRP = [
  { k: 'P', m: 'moodP', i: 0, e: '👴', n: 'Pensioners', los: 'pensioners' },
  { k: 'W', m: 'moodW', i: 1, e: '💼', n: 'Workers', los: 'workers' },
  { k: 'Y', m: 'moodY', i: 2, e: '🎒', n: 'Young people', los: 'young people' },
];
// Textos en masculino si el personaje elegido no es femenino
const gen = s => ['👩', '👩🏽', '👧'].includes(G.av) ? s : s.replace(/jubilada/g, 'retired').replace(/Jubilada/g, 'Retired').replace(/Querida/g, 'Dear').replace(/tranquila/g, 'tranquilo').replace(/solita/g, 'solito').replace(/\bhija\b/g, 'hijo').replace(/\bHija\b/g, 'Child');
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
  penGap: { n: 'Pension deficit', ic: 'scales', a: 'What contributions do not cover', u: ' pts of GDP', d: 2, sc: 0.05, g: -1, abs: (d, h) => sgM(d * h.gdp / 100 / 1e6) + '/year' },
  deficit: { n: 'Public deficit', ic: 'bank', a: 'What the State overspends each year', u: ' pts of GDP', d: 2, sc: 0.08, g: -1, abs: (d, h) => sgM(d * h.gdp / 100 / 1e6) + '/year' },
  debt: { n: 'Public debt', ic: 'bank', a: 'Everything the State owes, in % of GDP', u: ' pts of GDP', d: 1, sc: 0.8, g: -1, abs: (d, h) => sgM(d * h.gdp / 100 / 1e6) },
  u: { n: 'Unemployment', ic: 'hard-hat', a: 'People who look for work and find none', u: ' pts', d: 2, sc: 0.06, g: -1, abs: (d, h) => sgP(d / 100 * h.L) + ' unemployed' },
  births: { n: 'Births', ic: 'baby', a: 'Babies born each year', u: ' a year', d: 0, sc: 1500, g: 1, pp: 1 },
  clima: { n: 'Social mood', ic: 'smiley', a: 'Average mood of the country. Below 45, protests; below 40, strikes; below 30, unrest', u: '', d: 1, sc: 0.6, g: 1 },
  moodP: { n: 'Mood of pensioners', ic: 'person-simple-cane', a: 'How people over 66 feel', u: '', d: 1, sc: 0.8, g: 1 },
  moodW: { n: 'Mood of workers', ic: 'briefcase', a: 'How people aged 30 to 66 feel', u: '', d: 1, sc: 0.8, g: 1 },
  moodY: { n: 'Mood of young people', ic: 'backpack', a: 'How people aged 16 to 29 feel', u: '', d: 1, sc: 0.8, g: 1 },
  hucha: { n: 'Pension pot', ic: 'piggy-bank', a: 'Savings to pay pensions in bad years (thousand millions)', u: ' bn €', d: 1, sc: 1.5, g: 1, abs: d => sgM(d * 1000) },
  waitlist: { n: 'Waiting list for care', ic: 'hand-heart', a: 'Older people waiting for help or a care home place', u: ' people', d: 0, sc: 4000, g: -1, pp: 1 },
  falta: { n: 'Missing homes', ic: 'house', a: 'Households that need a home minus homes to live in. The more are missing, the harder it is for young people to move out, and fewer children are born', u: ' homes', d: 0, sc: 100000, g: -1, pp: 1 },
  infl: { n: 'Inflation', ic: 'shopping-cart', a: 'How much prices rise in a year', u: ' pts', d: 2, sc: 0.08, g: -1 },
  E: { n: 'People working', ic: 'briefcase', a: 'Workers who contribute', u: ' people', d: 0, sc: 25000, g: 1, pp: 1 },
  gini: { n: 'Inequality (Gini)', ic: 'scales', a: 'From 0 (all equal) to 1 (one has it all)', u: '', d: 3, sc: 0.002, g: -1 },
  shadow: { n: 'Shadow economy', ic: 'mask', a: 'Work and sales that are not declared', u: ' pts of GDP', d: 2, sc: 0.15, g: -1 },
  poverty: { n: 'Poverty in old age', ic: 'person-simple-cane', a: 'Older people below the poverty line', u: ' pts', d: 2, sc: 0.2, g: -1 },
  afil: { n: 'Contributors per pensioner', ic: 'users-three', a: 'How many people contribute for each pension. Below 2, the system suffers', u: '', d: 2, sc: 0.02, g: 1 },
  tot: { n: 'Population', ic: 'users-three', a: 'People living in the country', u: ' people', d: 0, sc: 60000, g: 0, pp: 1 },
};
function fmtDelta(k, d) { const m = MET[k]; return m.pp ? sgP(d) + m.u : sg(d, m.d) + m.u; }
const metTip = (k, val) => `${tip(MET[k].n, MET[k].a, val)} data-k="${k}" data-e="${FX.EMO[MET[k].ic] || ''}"`;

// ---------- Inicio de partida ----------
function newGame() {
  const seed = Math.floor(Math.random() * 1e9); useCountry(ui.cty);
  G = { v: 2, gf: 0, cty: ui.cty, seed, name: ui.name || 'Lucía', av: ui.av, birth: ui.birth, quick: ui.quick ? 1 : 0, year: Y0, round: 1, decisions: [], budget: [], votes: [], rt: [], ti: 0, dil: null, phase: 'dilemma',
    chat: [], chatSeen: 0, done: {}, choice: {}, dyear: {}, used: {}, balances: [], disc: {}, ach: {}, timerOff: false, news: null, seenTips: {}, lock: {}, retired: 0, dead: 0, me: [] };
  W = E.buildWorld(seed, D); C = {}; FX.last = {};
  G.chat.push({ y: Y0, c: 'C', t: 'Shopping goes up faster than my pension, dear.' }, { y: Y0, c: 'L', t: 'Grandma, this year the parties are asking us.' });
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
const sayInForce = el => { FX.sfx('alarm'); if (el) FX.shake(el); FX.toast(em('✅') + ' That law is already in force: repeating it changes nothing'); };
const blockers = o => lockedGroups().filter(g => harmOf(o, g) > 0);
const listTxt = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' and ' + L[L.length - 1];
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
function denyRescue(el) { FX.sfx('alarm'); if (el) FX.shake(el); FX.toast(em('🚨') + ' Country bailed out: you cannot approve anything that costs money until debt falls below ' + nf(E.RESC_OFF) + '%'); }
function denied(el, gs) {
  FX.sfx('alarm'); if (el) FX.shake(el);
  FX.toast(em('🔒') + ' ' + esc(cap(listTxt(gs.map(g => g.los)))) + ' can’t take any more: you cannot vote for something that harms them');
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
  let s = same ? f((lo + hi) / 2) : f(lo) + ' to ' + f(hi);
  s += m.pp ? '' : m.u;
  if (m.abs && !m.pp) s += ' = ' + (same ? m.abs((lo + hi) / 2, h) : m.abs(lo, h) + ' to ' + m.abs(hi, h));
  return s;
}

// Color de un cambio según a quién beneficia, no según su signo: verde ayuda, rojo perjudica, sin color si es cero o puede ir en los dos sentidos
const toneOf = (lo, hi, g = 1) => { const a = Math.min(lo * g, hi * g), b = Math.max(lo * g, hi * g); return a >= 0 && b > 0 ? 'up' : b <= 0 && a < 0 ? 'dn' : ''; };
const toned = (t, lo, hi, g) => `<span class="${toneOf(lo, hi, g)}">${t}</span>`;
const thumb = (v, g) => { const t = toneOf(v, v, g); return t ? ' <span role="img" aria-label="' + (t === 'up' ? 'good' : 'bad') + '">' + em(t === 'up' ? '👍' : '👎') + '</span>' : ''; };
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
  { const T = x => x.textContent.replace(/\s+/g, ' ').trim(), c = $('#aside .prev'); if (c) FX.say([T(c.querySelector('h2')).replace(/^[^\p{L}]+/u, ''), ...[...c.querySelectorAll('.prow')].map(r => { const s = [...r.children].filter(e => e.getAttribute('aria-hidden') !== 'true').map(T).filter(Boolean); return s[0] + ': ' + (s[1] === s[2] || s[2] === SAME ? 'stays at ' + s[1] : s[1] + ' → ' + s[2]); })].join('. ')); }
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
  FX.toast(em('🗳️') + ' Vote recorded · your vote counts 100%');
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
  for (const g of lk.free) G.news.sec.unshift({ ic: 'smiley', t: cap(g.los) + ' are listening again', s: 'Their mood recovers: you can vote for any proposal again', good: 1 });
  for (const g of lk.hit) G.news.sec.unshift({ ic: 'warning', t: cap(g.los) + ' can’t take any more: mood at zero', s: 'You cannot vote for anything that harms them until their mood is back at ' + FREE, bad: 1 });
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
  if (o.mod) return modWhy(o); if (forced()) return ''; const bk = blockers(o); return bk.length ? 'Harms ' + listTxt(bk.map(g => g.los)) + ', whose mood is at zero' : '';
}
function crisisHTML(h) {
  const k = G.crisis.at(-1).k, falta = M_(h.penGap, h);
  const T = { impago: ['💥', 'There is no money for pensions', `The country has gone bankrupt. For five years only part of each pension is paid: 75% in the first year. Lenders demand changes, like it or not.${G.retired ? ' Yours too.' : ''}`],
    rescate: ['🚨', 'The country, bailed out', `Nobody lends without conditions any more. Pensions cost ${falta} a year more than contributions bring in. If nothing changes, the next step is to stop paying them in full.`],
    agujero: ['⚠️', 'Pensions don’t add up', `Every year ${falta} are missing to pay them, and debt is already ${nf(h.debt)}% of GDP. You can still choose without rushing.`] }[k];
  const opt = o => { const r = criHelp(o.id), why = criWhy(o), tag = r[0] > 0.3 ? ['g', '⚡ Helps right away'] : r[0] < -0.3 ? ['r', '⏳ First makes the accounts worse'] : ['a', '⏳ Takes decades to help'];
    const v = x => `<b class="${Math.abs(x) < 0.05 ? '' : x > 0 ? 'up' : 'dn'}">${sg(x, 1)}</b>`;
    return `<button class="dopt cri${why ? ' locked' : ''}" ${why ? 'aria-disabled="true"' : ''} data-cri="${o.id}"><span class="crt"><span>${em(o.em)} ${o.mod ? 'Switch to ' + lo(o.ti) + ' (' + o.pa + ')' : o.ti}</span><i class="ctag ${tag[0]}">${tag[1]}</i></span><small>${o.cri ? o.x : o.ch.slice(0, 1).map(t => t.slice(2)).join('') + '. Tap to see the details.'}</small><small class="cnum">The country’s yearly accounts: ${v(r[0])} in 4 years · ${v(r[1])} in 30 years</small>${why ? `<span class="lockt">${em('🔒')} ${why}</span>` : forced() && blockers(o).length ? `<span class="lockt">${em('⚠️')} Angers ${listTxt(blockers(o).map(g => g.los))}, who can’t take any more</span>` : ''}</button>`; };
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="ct"><div class="modal crm" style="--c:var(--mal)"><small class="b" style="color:var(--mal);font-size:15px">${em('🏛️')} CRISIS TABLE · ${G.year}</small>
   <h1 id="ct" style="font-size:34px;margin-top:6px">${em(T[0])} ${T[1]}</h1><p style="font-size:18px;margin:8px 0 14px">${T[2]}</p>
   <div class="crg"><div><h2>Plug the hole</h2>${D.CRISIS.map(opt).join('')}${k === 'impago' ? '<p class="b" style="margin:4px 0 0">This time you can’t wait: you must choose something.</p>' : `<button class="dopt cri" data-cri="nada"><span class="crt"><span>${em('⏸️')} Hold on and change nothing</span></span><small>Nobody gets angry today. The hole is still there.</small></button>`}</div>
   <div><h2>Change the model</h2>${modNow() ? `<p>You already switched in ${modNow().year} to ${lo(modCur().ti)}. It can only be done once.</p>` : D.MODELS.filter(m => m.ef).map(opt).join('')}</div></div>
   <p class="small muted" style="margin-bottom:0">In points of GDP: + improves the accounts and − makes them worse. This is the game’s estimate.</p></div></div>`;
}
function crisisPick(id, el) {
  if (id !== 'nada') { const o = D.OPT[id], why = criWhy(o); if (o.mod) { ui.modal = 'modelo'; ui.ms = id; render(); FX.sfx('page'); return; }
    if (why) { FX.sfx('alarm'); FX.shake(el); FX.toast(em('🔒') + ' ' + why); return; }
    G.decisions.push(mkDec(id, { cri: 1 })); C = {}; FX.sfx('stamp'); FX.toast(em(o.em) + ' Approved: ' + o.ti); }
  crisisEnd();
}
function crisisEnd() { ui.modal = null; ui.ms = null; save(); nextBalance(); }

// ---------- Causas (“¿Por qué ha pasado?”) por contrafactuales ----------
const TREND = { penGap: 'The baby boomers retire', deficit: 'Ageing and interest', debt: 'Interest and underlying deficit', u: 'Underlying trend', births: 'Trend: young immigrants and fertility', clima: 'People get used to it', infl: 'Central bank target', hucha: 'Surcharge already planned on payslips', waitlist: 'More people over 80', falta: 'New households and normal building', tot: 'Natural balance and migration', afil: 'Ageing' };
function decLabel(d) { if (d.id === 'presu') return 'Your budget'; const o = D.OPT[d.id]; return o ? o.ti + ' (' + d.year + ')' : d.id; }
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
const partTxt = (k, p) => p.fz ? (p.v >= 0 ? '▲ raises it' : '▼ lowers it') : fmtDelta(k, p.v);
function explain(k, y0, y1) {
  const { now, alt, calm, nob } = causesAll();
  const v = (r, y) => r.H[y - Y0][k];
  const total = v(now, y1) - v(now, y0);
  const parts = [];
  for (const a of alt) { if (a.d.year > y1) continue; const c = (v(now, y1) - v(a.r, y1)) - (v(now, y0) - v(a.r, y0)); parts.push({ l: decLabel(a.d), ic: decIcon(a.d), v: c, d: a.d }); }
  if (nob) parts.push({ l: 'Your budget', ic: 'coins', v: (v(now, y1) - v(nob, y1)) - (v(now, y0) - v(nob, y0)) });
  const wc = (v(now, y1) - v(calm, y1)) - (v(now, y0) - v(calm, y0));
  const rw = roundWorld(y0 + 1, y1); const sh = [...new Set(rw.s)].map(s => D.SHM[s]); const ev = [...new Set(rw.e)].map(e => D.EVM[e]);
  const wl = sh.length + ev.length === 1 ? (sh[0] || ev[0]).t : sh.length + ev.length ? 'World shocks and surprises' : 'The world and prices';
  parts.push({ l: wl, ic: (sh[0] || ev[0] || { ic: 'globe-hemisphere-west' }).ic, v: wc, w: 1 });
  const sum = parts.reduce((s, p) => s + p.v, 0);
  parts.sort((a, b) => Math.abs(b.v) - Math.abs(a.v));
  const big = parts.filter(p => Math.abs(p.v) > MET[k].sc * 0.3).slice(0, 5);
  const other = parts.filter(p => !big.includes(p)).reduce((s, p) => s + p.v, 0);
  if (Math.abs(other) > MET[k].sc * 0.3) big.push({ l: 'Other', ic: 'dots-three', v: other });
  const tv = total - sum; let tl = TREND[k] || 'Underlying trend';
  if (k === 'penGap' && tv < 0) tl = 'Underlying trend'; if (k === 'births' && tv < 0) tl = 'Fewer women of childbearing age';
  // En las crisis las leyes se mezclan y quitar una a una no reparte bien la culpa: entonces solo se enseñan las causas claras, sin cifra
  const real = Math.max(0, ...parts.map(p => Math.abs(p.v)));
  if (Math.abs(tv) + Math.abs(other) > 3 * Math.max(Math.abs(total), real, MET[k].sc)) {
    const same = big.filter(p => p.l !== 'Otros' && p.v * total > 0).slice(0, 3).map(p => Object.assign(p, { fz: 1, v: Math.sign(total) }));
    return { total, fuzzy: 1, parts: [...same, { l: same.length ? 'And several things at once' : 'Several things at once, none of them clear', ic: 'dots-three', v: Math.sign(total), fz: 1 }] };
  }
  big.push({ l: tl, ic: tv >= 0 ? 'trend-up' : 'trend-down', v: tv, t: 1 });
  return { total, parts: big.sort((a, b) => Math.abs(b.v) - Math.abs(a.v)) };
}

// ---------- Periódico ----------
// Cinco formas de contar cada cambio: [sube, baja]. {n} es la cifra
const HEADS = {
  u: [['Unemployment rises to {n}%', 'More people out of work: unemployment at {n}%', 'Dole queues are back: already {n}%', 'Hiring cools and unemployment reaches {n}%', 'Finding work gets harder: unemployment at {n}%'],
    ['Unemployment falls to {n}%', 'More work around: unemployment drops to {n}%', 'Shorter queues at job centres: unemployment at {n}%', 'Jobs pull ahead and unemployment stays at {n}%', 'Finding work is easier: unemployment at {n}%']],
  infl: [['Prices soar: inflation at {n}%', 'Filling the basket costs more: prices up {n}%', 'Money is worth less: inflation at {n}%', 'Shopping through the roof: prices {n}% higher', 'Prices up {n}%: time to tighten belts'],
    ['Prices calm down: {n}%', 'Relief at the shops: prices rise {n}%', 'Inflation settles at {n}%', 'Shopping is no longer scary: inflation at {n}%', 'Quiet prices: up {n}%']],
  baja: [['Prices fall by {n}%', 'Shopping gets cheaper: prices {n}% lower'], ['Prices fall by {n}%', 'Shopping gets cheaper: prices {n}% lower']],
  debt: [['Debt reaches {n}% of GDP', 'The country owes more: {n}% of what it produces', 'The bill for the grandchildren grows: debt at {n}%', 'The country lives on credit: debt at {n}% of GDP', 'More debt and more interest: now {n}% of GDP'],
    ['Debt falls to {n}% of GDP', 'The country owes less: {n}% of what it produces', 'A weight off the country: debt at {n}%', 'Lighter accounts: debt drops to {n}% of GDP', 'Less debt and less interest: {n}% of GDP']],
  births: [['{n} thousand babies born: more than four years ago', 'Prams are back in the parks: {n} thousand babies', 'More cots in use: {n} thousand births', 'Nurseries fill up: {n} thousand babies born', 'Births rise: now {n} thousand a year'],
    ['{n} thousand babies born: fewer than four years ago', 'Fewer and fewer cots: {n} thousand births', 'Empty desks: only {n} thousand babies born', 'Births fall: now {n} thousand a year', 'The swings are emptying: {n} thousand babies']],
  penGap: [['The pension hole grows to {n} points', 'Paying pensions costs more: {n} points of GDP missing', 'Contributions fall short: {n} points missing for pensions', 'The pension fund runs dry sooner: {n} points missing', 'More pensioners to pay: the hole is {n} points'],
    ['The pension hole shrinks to {n} points', 'Pensions can breathe: {n} points of GDP missing', 'The pension fund adds up better: {n} points missing', 'The pension hole gets smaller: {n} points', 'Paying pensions is less of a squeeze: {n} points missing']],
  penSur: [['Pensions pay for themselves: {n} points of GDP to spare', 'The pension fund in the black: {n} points to spare'], ['Pensions pay for themselves: {n} points of GDP to spare', 'The pension fund in the black: {n} points to spare']],
  clima: [['The country’s mood improves: social mood {n}', 'People are happier: social mood {n}', 'Calm returns to the streets: social mood {n}', 'The country smiles a bit more: social mood {n}', 'Less anger and more plans: social mood {n}'],
    ['The country’s mood drops: social mood {n}', 'Discontent grows: social mood {n}', 'People are fed up: social mood {n}', 'Long faces across the country: social mood {n}', 'The good mood fades: social mood {n}']],
  protesta: [['Protests in the streets: social mood at {n}', 'The streets erupt: social mood at {n}', 'Banners and strikes: social mood at {n}', 'The country protests: social mood at {n}'], ['Protests in the streets: social mood at {n}', 'The streets erupt: social mood at {n}', 'Banners and strikes: social mood at {n}', 'The country protests: social mood at {n}']],
  falta: [['{n} homes are now missing', 'Finding a flat, mission impossible: {n} homes missing', 'More households than homes: {n} missing', 'Young people can’t find a flat: {n} homes missing', 'Housing can’t keep up: {n} homes missing'],
    ['The housing gap shrinks: {n} homes still missing', 'Finding a flat is easier: {n} homes missing', 'More keys handed over: only {n} homes still missing', 'Housing can breathe: {n} homes missing', 'The queue for a home gets shorter: {n} missing']],
  sobra: [['There are now homes for every household', 'The housing shortage is over', 'A home for everyone, and keys to spare'], ['There are now homes for every household', 'The housing shortage is over', 'A home for everyone, and keys to spare']],
  waitlist: [['{n} older people are waiting for care', 'The queue for care grows: {n} older people waiting', 'Already {n} older people without the help they need', 'Families care alone: {n} older people waiting'],
    ['The queue for care shrinks: {n} older people waiting', 'Help comes sooner: {n} older people still waiting', 'Less waiting: {n} older people left on the list', 'Care moves forward: {n} older people waiting']],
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
    ['waitlist', b.waitlist - a.waitlist, () => headline('waitlist', b.waitlist > a.waitlist, b.waitlist >= 1e6 ? nf(b.waitlist / 1e6, 2) + ' million' : nf(b.waitlist / 1000) + ' thousand', y1), '🤲'],
  ];
  cand.sort((x, y) => Math.abs(y[1]) / MET[y[0]].sc - Math.abs(x[1]) / MET[x[0]].sc);
  // Si el mismo tema ya abrió el periódico anterior y hay otro casi igual de grande, abre el otro
  { const s = c => Math.abs(c[1]) / MET[c[0]].sc; if (G.news && G.news.k === cand[0][0] && s(cand[1]) > s(cand[0]) * 0.5) cand.unshift(cand.splice(1, 1)[0]); }
  const [k] = cand[0];
  const ex = explain(k, y0, y1);
  const sec = [];
  const rw = roundWorld(y0 + 1, y1);
  for (const s of [...new Set(rw.s)]) sec.push({ ic: D.SHM[s].ic, t: D.SHM[s].t, s: 'World · ' + D.SHM[s].like, bad: 1 });
  for (const e of [...new Set(rw.e)]) sec.push({ ic: D.EVM[e].ic, t: D.EVM[e].t, s: 'A surprise at home' });
  const eff = runNow().eff;
  for (const e of eff) e.hidden.forEach((hh, i) => {
    if (!hh.on) return; const dk = e.dec.id + '@' + e.dec.year + '#' + i;
    const yd = e.dec.year + (hh.h.lag || 1) + 1 + Math.floor(E.hash(G.seed, 'disc', dk) * 3);
    if (yd <= y1 && !G.disc[dk]) { G.disc[dk] = y1; sec.push({ ic: 'magnifying-glass', t: 'Surprise: ' + lo1(hh.h.t), s: (hh.h.s === '+' ? 'Hidden effect, positive' : 'Hidden effect, negative') + ' · ' + e.opt.ti + ' (' + e.dec.year + ')', good: hh.h.s === '+' }); }
  });
  for (const e of eff) {
    if (e.annulled && e.annulled > y0 && e.annulled <= y1) sec.push({ ic: 'gavel', t: 'The courts strike down “' + e.opt.ti + '”', s: 'A court has upheld the appeal' });
    const tp = (e.opt.ex || ['n'])[0];
    if (tp !== 'n' && e.dec.year === y0 && e.ex != null) sec.push({ ic: 'hammer', t: e.ex < 0.65 ? `“${e.opt.ti}”: only ${nf(e.ex * 100)}% carried out` : e.ex > 0.9 ? `“${e.opt.ti}” is going better than planned` : `“${e.opt.ti}” is ${nf(e.ex * 100)}% done`, s: 'Works and plans under way' + (e.delay ? ' · ' + e.delay + ' year(s) late' : '') });
  }
  if (b.aust > 0.5) sec.unshift({ ic: 'warning', t: 'Debt crisis: forced cuts across the board', s: `${nf(b.aust, 1)} points of GDP less for health, education, works and pensions`, bad: 1 });
  if (b.resc && !a.resc) sec.unshift({ ic: 'warning', t: '🚨 The country asks for a bailout', s: 'Spending increases are cancelled and you cannot approve anything that costs money', bad: 1 });
  if (!b.resc && a.resc) sec.unshift({ ic: 'star', t: 'The country leaves the bailout', s: 'You decide on spending again', good: 1 });
  if (b.fund > 0.5 && !(a.fund > 0.5)) sec.unshift({ ic: 'star', t: '🌱 Debt at zero: the country starts to save', s: 'What is left over goes into a fund that helps pay pensions', good: 1 });
  if (a.fund > 0.5 && !(b.fund > 0.5)) sec.unshift({ ic: 'warning', t: 'The savings fund runs out', s: 'From now on, any shortfall becomes debt', bad: 1 });
  if (b.penGap > GAP_WARN && !runNow().H.some(h => h.y <= y0 && h.penGap > GAP_WARN) && !modNow()) sec.unshift({ ic: 'warning', t: 'Pensions don’t add up: missing ' + M_(b.penGap, b) + ' a year', s: 'Every party is now talking about a big reform. It is in Budget', bad: 1 });
  if (b.defN > a.defN) sec.unshift({ ic: 'warning', t: '💥 The country goes bankrupt and cannot pay pensions in full', s: 'In the first year 75% is paid. It takes five years to return to normal', bad: 1 });
  else if (b.deficit > 3) sec.push({ ic: 'star', t: 'Creditors warn: the deficit is above 3%', s: `Deficit of ${nf(b.deficit, 1)}% of GDP` });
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
  const groups = [['person-simple-cane', 'Pensioners', h1.moodP - h0.moodP], ['briefcase', 'Workers', h1.moodW - h0.moodW], ['backpack', 'Young people', h1.moodY - h0.moodY]];
  const nUp = rows.filter(r => r.mark === 'up').length, nDn = rows.filter(r => r.mark === 'dn').length;
  const verdict = (nDn && nUp ? 'Mixed result: some figures better and others worse than planned' : nDn ? 'It fell short of what was planned' : nUp ? 'It beat what was planned' : 'It met what was planned') + (hid.length ? ', with a hidden effect.' : '.');
  const stamp = nDn && nUp ? ['⚠️ MIXED', 'var(--aviso)'] : nDn ? ['❌ BELOW', 'var(--mal)'] : nUp ? ['🚀 BEATEN', 'var(--bien)'] : ['✅ MET', 'var(--bien)'];
  const main = rows[0] ? rows[0].k : 'deficit';
  const LESSON = { penGap: 'Pensions depend on how many people contribute and how much is paid out.', deficit: 'What is not paid today is paid later, with interest.', debt: 'What is not paid today is paid later, with interest.', u: 'The cost of hiring moves jobs, but does not decide them alone.', births: 'Births respond slowly: support takes years to show.', clima: 'Mood is economics too: it decides who stays and who leaves.', moodP: 'Who wins and who loses with each measure changes the country’s mood.', moodW: 'Who wins and who loses with each measure changes the country’s mood.', moodY: 'Young people’s future decides whether they stay and have children.', hucha: 'Saving in good years gives room in bad ones.', waitlist: 'Without public care, families do the caring and jobs are lost.', falta: 'Building takes years: today’s vote shows in the next generation.', infl: 'You don’t control the world, but you do control how much it affects you.', E: 'More contributors ease pensions, but also strain other services.', gini: 'Sharing differently changes who pays and who receives.', shadow: 'What is not declared pays no contributions and gives no pension.', poverty: 'Minimum pensions decide how many older people struggle.' };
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
  for (const c of ['C', 'J', 'E', 'A']) { const dy = deathYear(c); if (y1 >= dy && y0 < dy) { const who = c === 'C' ? (LANG === 'es' ? 'la ' + D.CHARS.C.n.replace(/^A/, 'a') : D.CHARS.C.n) : c === 'J' ? 'Dad' : c === 'E' ? 'Mum' : D.CHARS.A.n; const by = (c === 'A' ? ['N', 'L'] : ['E', 'J', 'A', 'L']).find(x => x !== c && speaks(x, dy)); chatPush(by, `${by === 'A' && c !== 'C' ? D.CHARS[c].n : who} left us today. A peaceful goodbye, surrounded by family. 🕊️`.replace('tranquilo', c === 'J' ? 'tranquilo' : 'tranquila').replace('rodeado', c === 'J' ? 'rodeado' : 'rodeada'), dy); if (by !== 'L') chatPush('L', `We’ll miss you. Thank you for everything. ❤️`, dy); } }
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
  for (const s of sit) { if (n >= 3) break; const L = s === 'hijos' ? D.CHAT_SIT.hijos : chatPool(s, D.CHAT_SIT[s], y1); if (!L.length) continue; let m = pickNew(L, E.hash(G.seed, s, y1)); if (!m) continue; if (s === 'hijos') { m = b.icf > 1.25 ? ['L', isAlive('J', y1) ? L[0][1] : 'I’ve had a baby girl! Her name is Nora. 👶'] : L[1]; G.nora = y1; G.noraMine = b.icf > 1.25; if (!G.noraMine) chatPush('A', 'My sister has had a baby girl! Her name is Nora and she’ll live with us. 👶', y1); } chatPush(m[0], m[1], y1); n++; }
}
function moodOf(c, h) { if (c === 'L') { const a = h.y - G.birth; return a < 30 ? h.moodY : G.retired ? h.moodP : h.moodW; }
  if (c === 'N') { const a = age('N', h.y); return a < 30 ? h.moodY : a < 67 ? h.moodW : h.moodP; } return Math.max(0, Math.min(100, D.CHARS[c].mood(h))); }
const moodCol = m => m >= 58 ? 'var(--bien)' : m >= 45 ? 'var(--aviso)' : 'var(--mal)';
function situation(c, y) {
  const a = age(c, y);
  if (c === 'L') return gen(G.dead ? 'retired' : y >= jubNow().Y ? 'retired' : G.me ? lifeSit(y) : a < 18 ? 'in upper secondary' : a < 22 ? 'at university' : a < 26 ? 'first job' : y < jubNow().Y - 3 ? 'working' : 'about to retire');
  if (c === 'N') return (G.noraMine ? 'your daughter' : D.names('Amina’s niece', E.cty())) + (a < 3 ? ', a baby' : a < 18 ? ', at school' : a < 23 ? ', at university' : a < 67 ? ', working' : ', retired');
  if (c === 'J') return a < 67 ? 'self-employed, clients in industry' : 'retired, self-employed pension';
  if (c === 'E') return a < 66 ? 'night nurse' : 'retired nurse';
  if (c === 'A') return a >= 67 ? 'retired, was a nurse' : y < 2030 ? 'carer, qualification being processed' : 'nurse, qualification recognised';
  return 'retired, minimum pension';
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
  got.forEach((a, i) => setTimeout(() => FX.toast(em('🏆') + ' Achievement unlocked: ' + esc(a.t), 'gold', 'fanfare'), 600 + i * 900));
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
  d.innerHTML = `<div class="th">${e ? em(e) : ''}<div><b>${esc(ti)}</b>${de ? `<span>${esc(de)}</span>` : ''}</div></div>${va ? `<div class="tv"><span>${esc(va)}</span></div>` : ''}${k && G && MET[k] && G.year > Y0 ? spark(k, 290, 80, true) + '<div class="lg">— yellow: your game · - - - grey: doing nothing</div>' : ''}${k && G && MET[k] ? '<div class="tv"><button data-act="sheet" data-k="' + k + '">See where it comes from ▸</button></div>' : ''}`;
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
const eM = v => Math.abs(v) >= 1e4 ? sg(v / 1000, 0) + ' bn €' : sg(Math.round(v / (Math.abs(v) >= 1000 ? 100 : 10)) * (Math.abs(v) >= 1000 ? 100 : 10), 0) + ' M€';
const pN = v => { const r = Math.abs(v) >= 1e4 ? 1000 : 100; return sg(Math.round(v / r) * r, 0); };
const pt = u => v => sg(v, 1) + (u || ''), Y12 = 'Yearly average over the next 12 years', F12 = 'In 12 years', Y4 = 'On average, over the next 4 years';
const FIG = {
  gasto: [eM, 'of spending a year', Y12], ingresos: [eM, 'of income a year', Y12], impuestos: [eM, 'of taxes a year', Y12], cobro: [eM, 'collected at once', 'Once only'], cotiz: [eM, 'in contributions a year', Y12], deficit: [eM, 'of deficit a year', Y12],
  deuda: [eM, 'of debt', F12], pib: [eM, 'of wealth a year', 'What the country produces (GDP). ' + Y12], oculta: [eM, 'undeclared a year', Y12], hucha: [eM, 'in the pot', F12], danos: [eM, 'in damage a year', Y12],
  parados: [pN, 'unemployed', Y12], ocup: [pN, 'working', Y12], pobres: [pN, 'poor older people', Y12], bebes: [pN, 'babies a year', Y12], espera: [pN, 'on the waiting list', 'Older people waiting for help. ' + Y12], casas: [pN, 'homes to live in', F12], obra: [pN, 'new homes a year', Y12], altosC: [eM, 'paid by high salaries', Y12], altosT: [eM, 'paid by high incomes', Y12], cotizE: [eM, 'in contributions a year', Y12], servG: [eM, 'for services a year', Y12], cuidan: [pN, 'leave their job to provide care', Y12],
  hogar: [v => sg(v, 0) + ' €', 'a year per home', 'The cut shared among all occupied homes. ' + Y12], depE4: [v => sg(v, 0) + '%', 'energy from abroad', Y4], vidas: [pN, 'lives', 'Deaths avoided or added this year'], pibY: [eM, 'of wealth this year', 'What the country produces (GDP)'],
  ayudaY: [eM, 'for those laid off a year', 'For 3 years'], bono: [pN, 'young people get it', 'How far the money goes: 250 € a month, 12 months'], multa: [eM, 'in fines', 'Once only. It goes to the debt'], acoge: [pN, 'taken in', 'This year, compared with normal'], cotizY: [eM, 'in contributions a year', 'Next year, also counting changes in what is declared'], auton: [v => sg(Math.round(v / 10) * 10, 0) + ' €', 'a year per self-employed person', 'Shared among all self-employed people'],
  falta: [pN, 'homes missing', F12], llegadas: [pN, 'arrivals a year', Y12], fuga: [pN, 'leave a year', Y12], rural: [pN, 'residents in villages', F12],
  animoP: [pt(), 'mood of pensioners', 'Points out of 100. ' + Y4], animoW: [pt(), 'mood of workers', 'Points out of 100. ' + Y4], animoY: [pt(), 'mood of the young', 'Points out of 100. ' + Y4], clima: [pt(), 'social mood', 'Points out of 100. ' + Y4],
  gini: [pt('%'), 'inequality', Y12], precios: [pt('%'), 'prices', Y4], gestion: [pt('%'), 'good management', F12], servicios: [pt(), 'public services', 'Points. ' + Y12], prima: [v => sg(v, 2) + ' pts', 'interest on the debt', Y12],
  pension: [v => sg(v, 0) + ' €/month', 'new pension', F12], media: [v => sg(v, 0) + ' €/month', 'average pension', F12], minima: [v => sg(v, 0) + ' €/month', 'minimum pension', F12], privada: [v => sg(v, 0) + ' €/month', 'private pension', 'For someone retiring in 12 years'],
  nomina: [v => sg(v, 0) + ' €/month', 'on your payslip', 'For an average worker. ' + Y12], salarios: [v => sg(v, 0) + ' €/month', 'average salary', Y12], vida: [v => sg(v, 0) + (Math.abs(v) < 1.5 ? ' day' : ' days'), 'of life', 'Life expectancy. ' + Y12],
  depE: [v => sg(v, 0) + '%', 'energy from abroad', F12], depF: [v => sg(v, 0) + '%', 'food from abroad', F12], depT: [v => sg(v, 0) + '%', 'reliance on tourism', F12], depS: [v => sg(v, 0) + '%', 'industry from abroad', F12], depR: [v => sg(v, 0) + '%', 'risk if rates rise', F12],
};
const figsOf = o => cache('fig_' + o.id, () => { const [a, b] = RANGE[(o.ex || ['n'])[0]]; return E.chipVals(base({ decisions: G.decisions }), o.id, G.year, o.ch, (a + b) / 2, G.retired); });
const chipsOf = o => { if (!o.ch || !o.ch.length) return ''; const f = o.id && !o.id.startsWith('N:') && !inForce(o.id) ? figsOf(o) : []; return o.ch.map((c, i) => f[i] ? chipNum(c, f[i]) : D.CHF[o.id + '|' + c[2]] ? chipFix(c, D.CHF[o.id + '|' + c[2]]) : chipEf(c)).join(''); };
function chipNum(c, x) {
  const [f, n, d] = FIG[x.k], t = f(x.v);
  return `<span class="fig" ${tip(t + ' ' + n, d + '. Compared with doing nothing', x.good ? 'Better' : 'Worse')} data-e="${FX.EMO[c[0]] || ''}">${ic(c[0])} <span><b class="${x.good ? 'up' : 'dn'}">${t}</b> <small>${n}</small></span></span>`;
}
const chipFix = (c, [t, n, d]) => `<span class="fig" ${tip(t + ' ' + n, d, c[3] ? 'Better' : 'Worse')} data-e="${FX.EMO[c[0]] || ''}">${ic(c[0])} <span><b class="${c[3] ? 'up' : 'dn'}">${t}</b> <small>${n}</small></span></span>`;
function chipEf(c) {
  const good = c[3] === 1; const col = c[1] === '=' ? 'muted' : good ? 'up' : 'dn';
  return `<span ${tip(TX(c[2]), c[1] === '=' ? 'No change' : (c[1] === '▲' ? 'Up' : 'Down') + ' · ' + (good ? 'good for the country according to this proposal' : 'has a cost'), '')} data-e="${FX.EMO[c[0]] || ''}">${ic(c[0])} <b class="${col}">${c[1]}</b> ${esc(TX(c[2]))}</span>`;
}
function msgHTML(m, i, isNew) {
  const ch = D.CHARS[m.c]; const nm = m.c === 'L' ? esc(G.name) + ' (you)' : ch.n;
  const mine = m.c === 'L';
  return `<div class="msg ${mine ? 'mine' : ''} ${isNew ? 'new' : ''}" style="--i:${i || 0}"><div class="who em" style="background:${ch.col}" ${tip(nm, m.c === 'L' ? 'Your future self' : situation(m.c, G.year), '')}>${cem(m.c)}</div><div class="bub"><small>${nm} · ${m.y}</small>${esc(m.c === 'C' || (m.c === 'L' && !/tranquila|hija/.test(m.t)) ? gen(m.t) : m.t)}</div></div>`;
}

// ---------- Render principal ----------
// Lo que hay para gastar, debajo del nombre de la pestaña: tus ahorros en “Mi vida” y lo que sobra o falta al país en “Presupuesto”
function navMoney(t, h) {
  if (G.dead) return null;
  if (t === 'vida') { if (!G.me || !lifeHas('job') || !cashNow()) return null; const I = spInfo(), v = Math.abs(I.sav); return v < 500 ? ['You have nothing left', ''] : [(I.sav < 0 ? (I.raw < 0 ? 'You owe ' : 'You are over by ') : I.pend > 0 ? 'You have left ' : 'You have ') + eur(v), I.sav < 0 ? 'neg' : 'pos']; }
  if (t === 'presu') { const x = budLeft(budDraft(), h), m = M_(Math.abs(x), h); return Math.abs(x) < 0.05 ? ['Nothing over, nothing missing', ''] : x < 0 ? ['Missing ' + m, 'neg'] : h.resc ? ['Bailout: no spending', 'neg'] : ['Spare ' + m, 'pos']; }
  return null;
}
const navTag = (t, h) => { const m = navMoney(t, h); return m ? `<small class="nm ${m[1]}" id="nm-${t}">${m[0]}</small>` : ''; };
const navTip = t => t === 'vida' ? tip('Your money', 'Your savings to spend on a home, children, business or investments. What you chose this round is already taken off', '') : t === 'presu' ? tip('The country’s money', 'What is left over or missing each year. If there is a surplus, you can share it out in the bars; if there is a gap, it goes to debt or comes out of the fund', '') : '';
// Si una pestaña falla, se avisa en ella y el resto del juego sigue funcionando
function safe(f) { try { return f(); } catch (e) { console.error(e); return `<section class="card"><h2>${em('🛠️')} This tab has failed</h2><p class="b">Your game is fine and saved. You can go on playing in the other tabs.</p></section>`; } }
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
  $('#root').innerHTML = `<div id="app"><a class="skip" href="#main" data-skip="1">Skip to the game</a>
    <nav class="side" aria-label="Sections"><div class="logo"><span class="sun em">☀️</span><b>Until You<br>Retire</b></div>
    ${TABS.map((t, i) => `<button data-tab="${t[0]}" ${i > 3 ? 'class="ex" ' : ''}${navMoney(t[0], h) ? navTip(t[0]) : ''} ${tab === t[0] ? 'aria-current="page"' : ''}>${em(t[1])}<span>${t[2]}${navTag(t[0], h)}</span>${badge(t[0]) ? `<span class="badge"${badge(t[0]) === '!' ? ' role="img" aria-label="pendiente"' : ''}>${badge(t[0])}</span>` : ''}</button>`).join('')}
    <span class="grow"></span><button class="sec ex" data-act="fuentes">${em('📚')} Sources</button><button class="sec ex" data-act="ajustes">${em('⚙️')} Settings</button><button class="mo mas" data-act="mas" aria-expanded="false">${em('☰')}<span>More</span></button></nav>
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
    ms += `<span class="ms ${cls}" style="left:${pc(y)}%" ${tip((y > ret ? gen('🏖️ Retired · ') : 'Round ' + (i + 1) + ' · ') + y, y < G.year ? 'Already played' : y === G.year ? 'You are here' : 'Still to play', (y - G.birth) + ' years')}></span>`;
    if (i === 0 || (y < ret && (y - Y0) % 12 === 0 && ret - y > 6)) ms += `<span class="lbl" style="left:${pc(y)}%">${y}</span>`;
  });
  const left = Math.max(0, Math.ceil((ret - G.year) / 4));
  const cl = h.clima;
  return `<header class="hud">
   <div class="yr" ${tip('Year ' + G.year, 'Each voting round lasts 4 years', G.dead ? 'End of the game' : left ? 'Still ' + left + ' rounds until you retire' : gen('Retired: you play until the end of your life'))}><small>Round ${G.round}</small><b data-cnt="year" data-v="${G.year}" data-f="y">${G.year}</b></div>
   <div class="road" aria-label="The path of your life"><div class="rin"><div class="track"></div><div class="done" style="width:${pos}%"></div>${ms}
    <span class="me em" style="left:${pos}%" ${tip(G.name + ' · ' + (G.year - G.birth) + ' years', situation('L', G.year), G.retired ? 'You retired in ' + ret : 'You retire in ' + ret)}>${G.av}</span>
    <span class="retm em ${G.year >= ret ? 'got' : ''}" style="left:${pc(ret)}%" ${tip('Your retirement', 'In ' + ret + ', at ' + j.R + ' years old. The game goes on afterwards', G.retired ? 'Reached' : 'Under today’s laws')}>🏖️</span><span class="lbl" style="left:${pc(ret)}%">${ret}</span>
    <span class="goal em" ${G.dead ? tip('End of the road', 'In ' + G.year + ', at ' + (G.year - G.birth) + ' years', '') : tip('End of the road', 'The game ends when your character dies. Nobody knows the exact year: this is the average expected', 'Around ' + end + ', at ' + (end - G.birth) + ' years')}>🕊️</span></div></div>
   <div class="clima" ${metTip('clima', nf(cl) + ' out of 100')} data-act="sheet"><span class="face em">${FX.mood(cl)}</span>
    <div><div class="row sb"><b>${cl < 30 ? '🔥 Unrest' : cl < 40 ? '✊ Strikes' : cl < 45 ? '📣 Protests' : 'Social mood'}</b><b class="f" style="font-size:24px" data-cnt="clima" data-v="${cl}" data-f="0">${nf(cl)}</b></div>
    <div class="meter"><span style="width:${cl}%;background:${cl < 40 ? 'var(--mal)' : cl < 45 ? 'var(--aviso)' : 'var(--bien)'}"></span>${[30, 40, 45].map(t => `<i class="tk" style="left:${t}%"></i>`).join('')}</div>
    <div class="grps">${GRP.map(g => { const v = h[g.m], lk = isLocked(g); return `<button class="g ${lk ? 'lk' : v < 20 ? 'low' : ''}" data-act="sheet" data-k="${g.m}" data-e="${g.e}" ${tip('Mood of ' + g.los, lk ? 'At zero! You cannot vote for anything that harms them until it is back at ' + FREE : 'If it reaches 0 they dig in: you will not be able to vote for anything that harms them', nf(v) + ' out of 100')}>${em(lk ? '🔒' : g.e)}<b>${nf(v)}</b></button>`; }).join('')}</div></div></div>
   <button class="hudbtn" data-act="sound" ${tip('Sound', FX.on ? 'On' : 'Off', 'Tap to change')}>${em(FX.on ? '🔊' : '🔇')}</button>
  </header>`;
}

// ----- Panel derecho -----
// La nota (0-100) junta el país (la mitad), tu pensión (un cuarto) y la felicidad (un cuarto). 50 = la España que no hace nada.
const MEDALS = [[56, '🥉', 'bronze'], [64, '🥈', 'silver'], [72, '🥇', 'gold']];
const medalOf = s => [null, { e: '🥉', n: 'bronze' }, { e: '🥈', n: 'silver' }, { e: '🥇', n: 'gold' }, { e: '💎', n: 'diamond' }][s.medal];
const MEDTXT = 'Bronze 56, silver 64, gold 72. For silver or gold, none of the three parts may fall below 50. Diamond: 80 with no group living worse than if you did nothing';
const PIL = [['pen', '💶', 'Your pocket', 'A quarter of the score. Mostly what you collect in pension over your life; also what is left of your salary after paying for housing. It is compared with the same life without your votes'], ['pais', '🏛️', 'The country', 'Half the score. How you leave debt, cuts, public services, wealth, jobs, poverty and births'], ['feliz', '😊', 'Happiness', 'A quarter of the score. The average mood of pensioners, workers and young people over the whole game']];
const SCN = {
  debt: ['🏦', 'Debt', v => v < 0 ? 'zero · fund of ' + nf(-v) + '%' : nf(v) + '% of GDP'], serv: ['🏥', 'Public services', v => nf(v) + ' (today, 100)'], aust: ['✂️', 'Forced cuts', v => v < 0.05 ? 'none' : nf(v, 1) + '% of GDP'], gdppc: ['📈', 'Wealth per person', v => nf(Math.round(v / 100) * 100) + ' €'], u: ['👷', 'Unemployment', v => nf(v, 1) + '%'], poverty: ['🧓', 'Poverty among older people', v => nf(v) + '%'], births: ['👶', 'Births', v => nf(v / 1000) + ' thousand'],
  moodP: ['👴', 'Pensioners', v => nf(v)], moodW: ['💼', 'Workers', v => nf(v)], moodY: ['🎒', 'Young people', v => nf(v)],
};
const ptCol = p => p >= 56 ? 'var(--bien)' : p >= 45 ? 'var(--aviso)' : 'var(--mal)';
function medalBar(s) {
  const lo = 25, hi = 85; const p = v => (Math.max(lo, Math.min(hi, v)) - lo) / (hi - lo) * 100; const next = MEDALS.find(m => s.n < m[0]);
  return `<div class="nota" ${tip('Your score', 'The country counts for half; your pension and happiness, a quarter each. 50 is the country without your votes', s.n + ' out of 100')}><b>🏅 Score</b><b class="f"><span data-cnt="nota" data-v="${s.n}" data-f="0">${s.n}</span><small>/100</small></b></div>
   <div class="mbar" ${tip('On the way to the medal', MEDTXT, 'Score ' + s.n)}>
   <div class="fill" style="width:${p(s.n)}%"></div><i class="zero" style="left:${p(50)}%"></i>
   ${MEDALS.map((m, i) => `<span class="m ${s.medal > i ? 'got' : ''}" style="left:${p(m[0])}%">${em(m[1])}</span>`).join('')}</div>
   <p style="margin:6px 0 0;color:#C9CEDD;font-weight:700">${s.low.length && s.n >= 64 ? `⚠️ For silver or gold, raise <b style="color:#fff">${listTxt(s.low.map(k => lo(PIL.find(x => x[0] === k)[2])))}</b> to 50` : next ? `${next[0] - s.n === 1 ? (G.dead ? 'You were short by' : 'You’re short by') : G.dead ? 'You were short by' : 'You’re short by'} <b style="color:#fff">${next[0] - s.n} point${next[0] - s.n === 1 ? '' : 's'}</b> for ${next[1]} ${next[2]}` : s.medal === 4 ? '💎 Diamond level!' : 'Gold level! 💎 with 80 and no group losing out'}</p>
   <div class="minis pil">${PIL.map(x => `<div ${tip(x[2], x[3], nf(s[x[0]]) + ' out of 100' + (x[0] === 'pais' ? ' · ' + s.country.map(c => SCN[c.k][0] + nf(c.p)).join(' ') : x[0] === 'feliz' ? ' · ' + s.mood.map(c => SCN[c.k][0] + nf(c.p)).join(' ') : ''))}>${em(x[1])}<b data-cnt="p_${x[0]}" data-v="${s[x[0]]}" data-f="0">${nf(s[x[0]])}</b><i style="width:${s[x[0]]}%;background:${ptCol(s[x[0]])}"></i><span>${x[2]}</span></div>`).join('')}</div>`;
}
function meCard(h) {
  const j = jubNow(), r = jubRef(); const a = G.year - G.birth;
  return `<section class="me-card" aria-label="Your retirement"><div class="row"><span class="av em">${G.av}</span><div><h2 style="font-size:25px">Your retirement</h2><span style="color:#C9CEDD">${esc(G.name)} · ${G.dead ? G.birth + '-' + G.year : a + ' years · ' + situation('L', G.year)}</span></div></div>
   ${G.retired ? `<div class="big" ${tip(G.dead ? 'Total you have collected' : 'What you have already collected', 'Sum of the pensions you have actually received since ' + j.Y + ', in today’s euros', 'Doing nothing: ' + eur(r.got))}><span data-cnt="got" data-v="${j.got}" data-from="0" data-f="eur" data-float="1">${eur(j.got)}</span></div>
   <div style="color:#C9CEDD">${G.dead ? 'Collected over your whole life' : j.got ? 'Actually collected since ' + j.Y : 'You start from zero: what you collect adds up here'} · doing nothing, ${G.dead ? 'it would have been' : 'you would already have'} ${eur(r.got)}</div>
   ${G.dead ? '' : `<div class="b" style="color:#7FE0B0;font-size:16px;margin-top:4px" ${tip('What is expected in the end', 'What you have collected plus what is left, if you live to ' + nf(j.R + j.yearsColl) + ' years', eur(j.total))}>${em('🔮')} In the end, about ${eur(j.total)} if you live to ${nf(j.R + j.yearsColl)}</div>`}` : `<div class="big" ${tip('Total you will collect', 'Sum of all your pensions, in today’s euros, if you live as long as expected (to ' + nf(j.R + j.yearsColl) + ' years)', 'Doing nothing: ' + eur(r.total))}><span data-cnt="total" data-v="${j.total}" data-f="eur" data-float="1">${eur(j.total)}</span></div>
   <div style="color:#C9CEDD">Total forecast, in today’s euros · doing nothing: ${eur(r.total)}</div>`}
   <div class="minis"><div ${tip('Retirement age', 'Under the laws in force now', j.R + ' years old in ' + j.Y)}>${em('🎂')}<b data-cnt="jR" data-v="${j.R}" data-f="y">${j.R}</b><span>Age · ${j.Y}</span></div><div ${tip('Pension per month', 'In today’s euros, 14 payments a year' + (G.retired ? '. When you retired it was ' + nf(j.pen) + ' €' : ''), nf(j.nowPen) + ' €')}>${em('💶')}<b data-cnt="jP" data-v="${j.nowPen}" data-f="0">${nf(j.nowPen)}</b><span>€/month</span></div><div ${tip('Years collecting', G.dead ? gen('Those you lived in retirement') : 'According to simulated life expectancy. The real end is unknown', (G.dead ? '' : '≈ ') + nf(j.yearsColl))}>${em('⏳')}<b>${G.retired && !G.dead ? (G.year - j.Y) + '/≈' + nf(j.yearsColl) : (G.dead ? '' : '≈ ') + nf(j.yearsColl)}</b><span>Years collecting</span></div></div>
   ${lifePill(j)}${medalBar(scoreNow())}</section>`;
}
function alerts(h) {
  const A = [];
  for (const g of GRP) if (isLocked(g)) A.push(['🔒', cap(g.los) + ' have dug in: mood at zero', 'bad', g.m]); else if (h[g.m] < 15) A.push([g.e, cap(g.los) + ', at the limit: mood ' + nf(h[g.m]), '', g.m]);
  if (h.pay < 0.995) A.push(['🧓', `Only ${nf(h.pay * 100)}% of each pension is paid`, 'bad', null, 'presu']);
  else if (gapWarned() && !modNow() && h.penGap > GAP_WARN) A.push(['⚖️', `Pensions don’t add up: ${M_(h.penGap, h)} missing a year`, '', null, 'presu']);
  if (h.resc) A.push(['🚨', 'Country bailed out: you can’t spend more', 'bad', null, 'presu']);
  if (h.both > 0.5) A.push(['😠', 'They pay more tax and get less', 'bad', null, 'presu']);
  if (h.cut > 2.5) A.push(['📢', h.cutRich > 0.3 ? 'Protests: the country has savings and keeps cutting' : `Protests: your cuts add up to ${nf(h.cut, 1)} pts of GDP`, 'bad', null, 'presu']);
  if (h.aust > 0.5) A.push(['✂️', `Forced cuts: ${nf(h.aust, 1)} pts of GDP`, 'bad', null, 'presu']);
  else if (h.debt > E.CUTS_ON - 15) A.push(['🏦', `Debt at ${nf(h.debt)}%: at ${nf(E.CUTS_ON)}% cuts begin`, '', null, 'presu']);
  for (const s of [...new Set(roundWorld(G.year - 3, G.year).s)]) A.push([FX.EMO[D.SHM[s].ic] || '🌍', D.SHM[s].t, '', null, 'mundo']);
  if (h.clima < 45) A.push([FX.mood(h.clima), `Social mood ${nf(h.clima)}: ${h.clima < 30 ? 'social unrest' : h.clima < 40 ? 'huelgas' : 'protestas'}`, h.clima < 40 ? 'bad' : '', 'clima']);
  if (h.falta > 1.5e6 * E.cty().N) A.push(['🏠', `${nf(h.falta / 1e6, 1)} million homes missing`, '', 'falta']);
  if (h.waitlist > 300000 * E.cty().N) A.push(['🤲', `Waiting list for care: ${nf(h.waitlist / 1000)} thousand`, '', 'waitlist']);
  if (h.deficit > 3) A.push(['⭐', `Creditors are watching: deficit of ${nf(h.deficit, 1)}%`, '', 'deficit']);
  const due = G.balances.filter(b => b.due > G.year && b.due <= G.year + 4).length; if (due) A.push(['📋', `Results of ${due} ${due > 1 ? 'proposals' : 'proposal'} in the next round`, 'good', null, 'graficos']);
  return A.slice(0, 4);
}
function asideHTML(h) {
  let s = '';
  if (tab === 'presu') return budPrev();
  if (tab === 'decidir' && G.phase === 'topics' && ui.sel && !ui.sel.startsWith('N:')) s += previewCard(h);
  else if (tab === 'decidir' && G.phase === 'topics' && ui.sel) s += `<section class="card prev"><h2>${em('⏸️')} Leave it as it is</h2><p class="b">${esc(D.TOPIC[G.rt[G.ti]].nt)}</p><p class="muted">Everything stays as it is. Your retirement does not change because of this topic.</p></section>` + meCard(h);
  else s += meCard(h);
  const last = G.chat.slice(-3); const unseen = G.chat.length - (G.chatSeen || 0);
  if (tab !== 'familia') s += `<section class="card"><div class="row sb"><h2>${em('💬')} Family</h2><button class="pill" data-tab="familia">See chat ▸</button></div>${last.map((m, i) => msgHTML(m, i, i >= last.length - unseen)).join('')}</section>`;
  const al = alerts(h);
  if (al.length && tab !== 'decidir') s += `<section class="card"><h2>${em('🚨')} Alerts</h2>${al.map(a => `<button class="alert ${a[2]}" ${a[3] ? `data-act="sheet" data-k="${a[3]}"` : `data-tab="${a[4] || 'pais'}"`}>${em(a[0])} ${esc(a[1])}</button>`).join('')}</section>`;
  return s;
}
function previewCard(h) {
  const o = D.OPT[ui.sel]; const p = preview(ui.sel); const j = jubNow();
  const rows = [['deficit', '🏦', 'Country’s deficit', 2], ['penGap', '⚖️', 'Pension deficit', 2], ['u', '👷', 'Unemployment', 1], ['E', '🧑‍🏭', 'People working', 2], ['shadow', '🕶️', 'Shadow economy', 1], ['debt', '💳', 'Debt', 0], ['moodP', '👴', 'Mood of pensioners', 0], ['moodW', '💼', 'Mood of workers', 0], ['moodY', '🎒', 'Mood of the young', 0], ['clima', '🙂', 'Social mood', 0]];
  const cell = (k, d, gU) => { const b = p.b4[k], lo = Math.min(p.l4[k], p.h4[k]), hi = Math.max(p.l4[k], p.h4[k]); const f = v => nf(k === 'E' ? v / 1e6 : v, d), pc = k === 'E' ? ' M' : k === 'u' || k === 'shadow' || k === 'debt' ? '%' : ''; const mid = (lo + hi) / 2; const better = (mid - b) * gU > 0; const same = Math.abs(mid - b) < MET[k].sc / 3 || (f(lo) === f(b) && f(hi) === f(b)); return `<span class="muted">${f(b)}${pc}</span>${ic('arrow-right')}<b class="${same ? '' : better ? 'up' : 'dn'}">${f(lo) === f(hi) ? f(lo) : f(lo) + '–' + f(hi)}${pc}</b>`; };
  const jl = Math.min(p.jl.total, p.jh.total), jh = Math.max(p.jl.total, p.jh.total);
  const paid = G.retired ? j.got : 0, dl = jl - j.total, dh = jh - j.total; const good = (dl + dh) / 2 >= 0;
  const F = D.FAM[o.f];
  return `<section class="card prev" style="border-color:${F.c}"><h2>${em('🔮')} If you vote for: ${esc(o.ti)}</h2><p class="muted b" style="margin:6px 0 0">Forecast for ${p.y4} · range depends on how it is carried out. Deficits in % of GDP</p>
   ${rows.map(r => `<div class="prow" ${metTip(r[0], '')}>${em(r[1])}<span class="b">${r[2]}</span>${cell(r[0], r[3], MET[r[0]].g)}</div>`).join('')}
   ${lifeDelta(p)}
   ${p.zero.length ? `<div class="alert bad">${em('🔒')} May drop the mood to zero for ${listTxt(p.zero.map(g => g.los))}: they would dig in</div>` : ''}</section>
   <section class="me-card"><div class="row"><span class="av em">${G.av}</span><h2 style="font-size:25px">${G.retired ? 'What you still have to collect' : 'Your retirement'}</h2></div>
   ${G.retired ? `<div style="margin-top:8px;color:#C9CEDD;font-weight:700">${em('💰')} Already collected: ${eur(j.got)}. That does not change</div>` : ''}<div style="margin-top:14px;text-decoration:line-through;color:#C9CEDD;font-size:20px">${eur(j.total - paid)}</div>
   <div class="big" style="font-size:36px;margin-top:4px">${eur(jl - paid) === eur(jh - paid) ? eur(jl - paid) : nf(Math.round((jl - paid) / 1000) * 1000) + '–' + eur(jh - paid)}</div>
   <div class="b" style="color:${Math.max(Math.abs(dl), Math.abs(dh)) < 500 ? '#C9CEDD' : good ? '#7FE0B0' : '#FF9A88'};font-size:18px">${em(Math.max(Math.abs(dl), Math.abs(dh)) < 500 ? '➖' : good ? '📈' : '📉')} ${Math.abs(dh - dl) < 1000 ? sg(Math.round(dl / 1000) * 1000, 0) : sg(Math.round(dl / 1000) * 1000, 0) + ' to ' + sg(Math.round(dh / 1000) * 1000, 0)} € in total</div>
   <div class="nota" ${tip('Your score', 'How much your score would change in 4 years: pension, country and happiness. Slow effects show later', '')}><b>🏅 Score</b><b class="f" style="font-size:24px;color:${Math.max(...p.ds.map(Math.abs)) < 0.1 ? '#C9CEDD' : p.ds[0] + p.ds[1] > 0 ? '#7FE0B0' : '#FF9A88'}">${sg(p.ds[0], 1) === sg(p.ds[1], 1) ? sg(p.ds[0], 1) : sg(p.ds[0], 1) + ' to ' + sg(p.ds[1], 1)} pts</b></div></section>`;
}

// ----- Mi vida -----
const EDUN = { eso: ['📘', 'Upper secondary, then work', 'Upper secondary'], fp: ['🛠️', 'Higher vocational', 'Higher vocational'], uni: ['🎓', 'University degree', 'Degree'] };
const JOBN = { emp: ['🏢', 'Job in a company', 'in a company'], fun: ['🏛️', 'Civil service exam', 'civil service post'], aut: ['🧰', 'Work for yourself', 'for yourself'] };
const mhip = n => nf(n) + ' months';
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
  if (!r) return a < 18 ? 'in upper secondary' : !lifeHas('edu') ? 'studying' : l.edu === 'uni' ? 'at university' : 'in vocational training';
  if (r.st === 'opo') return 'preparing for the civil service exam';
  return r.st === 'est' ? 'works and studies' : { emp: 'works in a company', fun: 'works in the civil service', aut: ((jubNow().cash || { rows: [] }).rows.find(x => x.y === y) || {}).K > 0 ? 'works in their own business' : 'is self-employed' }[r.job];
}
function lifePill(j) {
  if (!j.life || G.retired) return ''; const r = lifeRow(j, G.year);
  return `<button class="wallet" data-tab="vida" ${tip('Your salary', r ? 'What reaches your bank each month, in 12 payments' : 'You don’t work yet', 'Tap to see your payslip')}>${em('👛')}<b>${r ? mes(r.net) + ' a month' : 'No salary yet'}</b><span>${j.life.got ? 'Earned: ' + eur(j.life.got) : cap(lifeSit(G.year))}</span></button>`;
}
// Cuánto cambiaría tu sueldo con una propuesta
function lifeDelta(p, pop) {
  const j = jubNow(); if (!j.life || G.retired) return '';
  let y = p.y4, b = lifeRow(j, y); if (!b || !b.net) { b = j.life.rows.find(r => r.y > y && r.net > 0); if (!b) return ''; y = b.y; }
  const d = [p.jl, p.jh].map(x => (lifeRow(x, y) || b).net - b.net).sort((m, n) => m - n).map(x => Math.round(x / 12));
  const t = d[0] === d[1] ? sg(d[0], 0) : sg(d[0], 0) + ' to ' + sg(d[1], 0), z = !d[0] && !d[1]; let hs = '';
  const cr = (x, q) => x.cash && x.cash.rows.find(r => r.y === q), hb = cr(j, y), hd = hb ? [p.jl, p.jh].map(x => Math.round(((cr(x, y) || hb).hc - hb.hc) / 12)).sort((m, n) => m - n) : [0, 0];
  if (!pop && Math.max(Math.abs(hd[0]), Math.abs(hd[1])) >= 3) hs = `<div class="prow" ${tip('Your home in ' + y, 'What you pay for it each month', mes(hb.hc) + ' without this proposal')}>${em('🏠')}<span class="b">Your home</span><span class="muted">${mes(hb.hc)}</span><span></span><b class="${hd[0] + hd[1] < 0 ? 'up' : 'dn'}">${hd[0] === hd[1] ? sg(hd[0], 0) : sg(hd[0], 0) + ' to ' + sg(hd[1], 0)} €</b></div>`;
  if (pop) return `<span>${em('👛')} Your net salary: ${z ? 'no change' : toned(t + ' €/month', d[0], d[1])} · in ${y}</span>`;
  return `<div class="prow" ${tip('Your net salary in ' + y, 'What would reach your bank each month, after tax and contributions', mes(b.net) + ' without this proposal')}>${em('👛')}<span class="b">Your salary${y !== p.y4 ? ' in ' + y : ''}</span><span class="muted">${mes(b.net)}</span><span></span><b class="${z ? '' : d[0] + d[1] > 0 ? 'up' : 'dn'}">${z ? SAME : t + ' €'}</b></div>${hs}`;
}
function lifeNews(y0, y1) {
  const l = jubNow().life; if (!l) return null;
  const R = l.rows.filter(r => r.y >= y0 && r.y < y1), net = R.reduce((s, r) => s + r.net, 0), paro = R.filter(r => r.st === 'paro').length, n = l.log.filter(e => e[0] > y0 && e[0] <= y1);
  if (!R.length && !n.length && !IVS.some(t => potRows(jubNow().cash.rows, t, y0).length) && !invRes(jubNow().cash.rows, y0) && !jubNow().cash.rows.some(q => q.bet && q.y >= y0 && q.y < y1)) return null;
  const ev = n.map(e => ({ start: 'you start working', opo: 'you prepare for the civil service exam', plaza: 'you pass the civil service exam!', job: 'you change jobs', est: 'you go back to studying', title: 'you finish your studies' }[e[1]]));
  const cs = jubNow().cash, bad = cs.rows.find(q => q.y > y0 && q.y <= y1 && q.forced); if (bad) ev.push(bad.forced === 'piso' ? 'you sell a flat because of debts' : bad.forced === 'empresa' ? 'you lose your company because of debts' : bad.forced === 'venta' ? 'you have to sell your home because of debts' : 'you move somewhere cheaper because you can’t afford it');
  const HR = cs.rows.filter(q => q.y > y0 && q.y <= y1), hs = HR.reduce((s, q) => s + q.her, 0), ht = HR.reduce((s, q) => s + q.herTax, 0), fn = cs.rows.filter(q => q.y >= y0 && q.y < y1).reduce((s, q) => s + q.fine, 0);
  if (hs) ev.push('one of your parents dies: you inherit ' + eur(hs) + (ht >= 500 ? ' and pay ' + eur(ht) + ' in inheritance tax' : ' with hardly any tax'));
  if (fn) ev.push('the tax office catches you and you pay ' + eur(fn));
  for (const q of cs.rows) if (q.bet && q.y >= y0 && q.y < y1) ev.push(betSay(q.bet));
  const s0 = cs.rows.find(q => q.y === y0 - 1), s1 = cs.last, kk = hNow().wage / E.W26; if (s1 && s1.K && E.stageOf(s1.K / kk)[0] > (s0 ? E.stageOf(s0.K / kk)[0] : 0)) ev.push('your company moves up a level: ' + E.stageOf(s1.K / kk)[2]);
  const iv = invRes(cs.rows, y0); const nk = cs.kids.filter(b => b > y0 && b <= y1).length; if (nk) ev.push('you have a child!');
  return { ic: 'briefcase', t: 'Your life: ' + (ev.length ? ev.join(' and ') : paro ? (paro === 1 ? 'one year' : paro + ' years') + ' unemployed' : y1 - y0 === 4 ? 'four years of work' : y1 - y0 === 1 ? 'one year of work' : (y1 - y0) + ' years of work'), s: (net ? 'You have earned ' + eur(net) + ' net in this time' : G.retired ? 'You live on your pension' : 'Still no salary') + (ev.length && paro ? ', at ' + (paro === 1 ? 'one year' : paro + ' years') + ' unemployed' : '') + '. Savings: ' + eur(cs.sav) + (iv ? '. With ' + INVN[iv.inv][1] + ' ' + (iv.e < 0 ? 'you have lost ' : 'you have gained ') + eur(Math.abs(iv.e)) : '') + IVS.map(t => { const L = cs.rows.filter(q => q.y >= y0 && q.y < y1 && q.p0[t] > 0), e = L.reduce((a, q) => a + q.pr[t], 0); return L.length ? '. With ' + INVN[t][1] + ' ' + (e < 0 ? 'you have lost ' : 'you have gained ') + eur(Math.abs(e)) : ''; }).join(''), good: cs.sav >= 0 && !bad ? 1 : 0, bad: cs.sav < 0 || bad ? 1 : 0 };
}
function lifeOpts(k) { // tres caminos con sus cifras, calculadas con la partida de ahora
  return cache('lo_' + k, () => (k === 'edu' ? ['eso', 'fp', 'uni'] : ['emp', 'fun', 'aut']).map(v => {
    const j = E.retirement(base({ decisions: G.decisions, me: [...(G.me || []), { y: G.year, k, v }] })), l = j.life, r = l.rows.find(x => x.a >= 40) || l.rows.at(-1);
    return { v, net: r.net, pen: j.pen, tot: l.total, start: l.start - G.birth, pu: r.pu || 0, first: l.rows.find(x => x.net > 0) };
  }));
}
function lifeAskHTML() {
  const k = lifeNeed(), edu = k === 'edu', L = lifeOpts(k), a = G.year - G.birth;
  const T = { eso: 'You start earning sooner, with the lowest salary and more risk of unemployment.', fp: 'Two years of study and a trade in demand.', uni: 'Four years without earning. Then the highest salary and less unemployment.',
    emp: 'You start right away. If the country does badly, you may lose your job.', fun: '1 to 3 years of study without pay; more if there are cuts. After that no unemployment, but State cuts lower your salary.', aut: 'It may go very well or very badly: time will tell. You pay the whole contribution yourself and, if it is the minimum, your pension will be low.' };
  const row = (e, l, v, t) => `<span class="lr" ${tip(l, t, '')}>${em(e)} ${l}<b>${v}</b></span>`;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="lt"><div class="modal narrow"><small class="b muted" style="font-size:15px">YOUR LIFE · ${G.year} · ${a} YEARS OLD</small>
   <h1 id="lt" style="font-size:34px;margin:6px 0">${edu ? '🎒 What are you going to study?' : '💼 What work will you do?'}</h1><p class="muted b" style="margin:0">Average figures under today’s laws, in today’s euros. Your votes will change them${edu ? '' : ', and you can change jobs later'}.</p>
   <div class="dopts">${L.map((o, i) => { const N = (edu ? EDUN : JOBN)[o.v]; return `<button class="dopt" style="--i:${i}" data-life="${o.v}"><span>${em(N[0])} ${N[1]}</span><small class="lx">${T[o.v]}</small>
     ${edu ? row('🎂', 'You start at age', o.start, 'Age at which you start working') : row('🥇', 'First salary', mes(o.first.net), 'Net per month, in ' + o.first.y)}${row('👛', 'At 40', mes(o.net) + '/month', 'Net salary per month, in 12 payments')}${row('👷', 'Unemployment risk', o.pu ? nf(o.pu * 100) + '%' : 'none', 'Chance of being unemployed each year, at 40')}${row('🏖️', 'Pension', nf(o.pen) + ' €/month', 'Your first pension, in 14 payments')}</button>`; }).join('')}</div></div></div>`;
}
function lifePick(v) {
  const k = lifeNeed(); if (!k) return; G.me = [...(G.me || []), { y: G.year, k, v }]; C = {}; FX.sfx('select');
  if (!lifeNeed()) G.phase = 'dilemma'; save(); render();
}
const lifeCan = () => !G.retired && !G.dead && lifeHas('job') && G.phase === 'topics' && G.lifeY !== G.year && !!lifeRow(jubNow(), G.year) && lifeRow(jubNow(), G.year).st !== 'opo' && lifeRow(jubNow(), G.year).st !== 'est' && !jubNow().life.opo;
function lifeChange(s) {
  if (!lifeCan()) return; const [k, v] = s.split(':'); G.me = [...G.me, { y: G.year, k, v }]; G.lifeY = G.year; C = {}; FX.sfx('stamp'); const au = k === 'job' && v === 'aut'; FX.toast(em(k === 'edu' ? EDUN[v][0] : JOBN[v][0]) + ' Done: you start in ' + (G.year + 1) + (au && !(cashNow() || {}).K ? '. You can now set up your business' : '')); save(); render(); if (au && $('#sp-neg')) $('#sp-neg').scrollIntoView({ block: 'start' });
}
// Gastar tu dinero
const HOMEN = { fam: ['👪', 'With your parents', 'Cheap, but no children'], hab: ['🛏️', 'Rented room', 'No children'], a2: ['🏢', 'Rent a small flat', '60 m² as a couple. Up to 1 child'], a3: ['🏠', 'Rent a large flat', '90 m² as a couple. Up to 3 children'], c2: ['🔑', 'Buy a small flat', '60 m² as a couple. Up to 1 child'], c3: ['🏡', 'Buy a large flat', '90 m² as a couple. Up to 3 children'] };
const STYN = { aus: ['🥫', 'Frugal', 'Just enough. You save more'], nor: ['🛒', 'Normal', 'What an average person spends'], gen: ['✈️', 'With treats', 'Trips, dinners and fun'] };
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
  if (!spOn()) return; let [k, v, c] = s.split(':'); if (k === 'madd') { const o = evNow('mag'); v = +v + (o && o.v > 0 ? o.v : 0); k = 'mag'; } const ia = /^ia([1-8])$/.exec(k); if (ia) { k = 'i' + ia[1]; const o = evNow(k); v = +v + (o && o.v > 0 ? o.v : 0); } const was = evNow(k); // “madd” e “ia” suma a lo ya invertido en esta ronda
  if (v === 'undo') G.me = G.me.filter(e => e !== was); else { if (was) G.me = G.me.filter(e => e !== was); G.me = [...G.me, Object.assign({ y: G.year, k, v: isNaN(+v) ? v : +v }, c ? { c: 1 } : null)]; if (k === 'home') G.me = G.me.filter(e => !(e.k === 'amo' && e.y === G.year)); }
  const mg = evNow('mag'), tot = x => myEv(x).reduce((a, e) => a + e.v, 0); // sin local o sin nadie contratado no hay empresa en la que invertir
  if ((k === 'biz' || k === 'emp' || k === 'neg') && mg && mg.v > 0 && !(cashNow() || {}).K && !evNow('neg') && (tot('biz') < 2 || tot('emp') < 1)) G.me = G.me.filter(e => e !== mg);
  C = {}; FX.sfx(v === 'undo' ? 'select' : 'stamp'); if (v !== 'undo') FX.toast({ kid: em('👶') + ' You’re having a child! Due in ' + (G.year + 1), home: em('🔑') + ' You move in ' + (G.year + 1) + (c ? ', with the home paid off' : ''), amo: em('🎉') + ' You pay off the whole mortgage', bet: em('🎲') + ' You bet the company. You will know in ' + (G.year + 3), mag: +v < 0 ? em('💰') + ' You sell part of your company' : em('🏭') + ' You invest in your company', p2: +v < 0 ? em('💰') + ' You sell a flat' : em('🏘️') + ' You buy a flat to let', emp: +v < 0 ? em('👋') + ' You lay off ' + (+v < -1 ? -v + ' people' : 'one person') : em('🤝') + ' You hire ' + (+v > 1 ? v + ' people' : 'one person'), neg: em('🏪') + ' You open your business in ' + (G.year + 1), inv: em('🚪') + ' You leave the investment' }[k] || (/^i[1-8]$/.test(k) ? (+v < 0 ? em('🚪') + ' You take your money out of ' : em('📈') + ' You invest in ') + INVN[+k[1]][1] : '') || em('✅') + ' Done: from ' + (G.year + 1));
  save(); const m = scr(), t = m ? m.scrollTop : 0; render(); if (scr()) scr().scrollTop = t;
}
function cashHTML(j, r) {
  const c = cashNow(), z = r.cash && r.cash.rows.find(x => x.y === G.year); if (!c || !z) return '';
  const L = (e, t, a, b, s, d) => { const x = Math.round((a - b) / 12), g = s ? -x : x; return `<div class="lrow" ${tip(t, d, '')}>${em(e)}<span>${t}</span><b>${s}${mes(a)}</b><small class="${!x ? 'muted' : g > 0 ? 'up' : 'dn'}">${!x ? '=' : sg(x, 0) + ' €'}</small></div>`; };
  const inc = lifeRow(j, G.year), I = inc ? inc.net : c.inc, zi = lifeRow(r, G.year), Z = zi ? zi.net : z.inc, sum = x => x.gen + x.hc + x.kc + x.carC + x.domC + x.segC + x.cc - x.fl - x.div, left = (inc ? c.self ? I * 0.9 : I : c.inc) - sum(c), zl = (zi ? z.self ? Z * 0.9 : Z : z.inc) - sum(z);
  return `<section class="card"><div class="row sb"><h2>${em('🧮')} Your month: what comes in and goes out</h2><small class="muted b">on the right, what your votes change</small></div>
   ${L('👛', G.retired ? 'Net pension' : 'Net salary', I, Z, '', 'Spread over 12 months')}${L(STYN[c.st][0], 'Everyday spending', c.gen, z.gen, '−', 'Food, clothes, transport and leisure. Lifestyle: ' + lo(STYN[c.st][1]) + (c.st !== c.style ? ', because you are in the red' : ''))}${L(HOMEN[c.home][0], (c.hip ? 'Mortgage and bills, still to go: ' + mhip(c.hm) : HOMEN[c.home][1]), c.hc, z.hc, '−', c.home === 'fam' ? 'What you chip in at home' : E.HOME[c.home].own ? 'Your half of the mortgage, power, building fees and taxes' : 'Your share of rent and bills')}${c.small ? L('👶', c.small === 1 ? 'One child' : c.small + ' hijos', c.kc, z.kc, '−', 'Your half of what it costs to raise them, up to 22') : ''}${c.car ? L(c.car === 1 ? '🚗' : '🔌', c.car === 1 ? 'Petrol car' : 'Electric car', c.carC, z.carC, '−', 'Insurance, repairs and ' + (c.car === 1 ? 'gasolina' : 'luz') + '. Goes up and down with energy') : ''}${c.dom ? L('🧹', 'Domestic help', c.domC, z.domC, '−', 'Your half. Changes with the minimum wage') : ''}${c.seg ? L('🩺', 'Health insurance', c.segC, z.segC, '−', 'More expensive with age') : ''}${c.cc || z.cc ? L('🤲', c.need === 'tu' ? 'Your care' : 'Care for your parents', c.cc, z.cc, '−', c.plaza ? 'With a public place: you pay part of it' : 'Without a public place: you pay for the care home') : ''}${c.nf2 ? L('🏘️', (c.nf2 === 1 ? 'Let flat' : c.nf2 + ' let flats') + (c.fm.length ? ': still ' + c.fm.map(n => nf(n)).join(' and ') + ' months of mortgage' : ''), c.fl, z.fl, '', 'What tenants pay you minus mortgage and costs') : ''}${c.div || z.div ? L('🏭', 'Your company pays you', c.div, z.div, '', '2% of what it is worth, every year') : ''}
   ${c.self ? `<div class="alert">${em('🤲')} Your parents need help and there is no public place. You care for them: you work less and earn 10% less.</div>` : c.need === 'tu' && !c.plaza && !c.cui ? `<div class="alert bad">${em('🤲')} You need care and are on the waiting list.</div>` : ''}
   <div class="lrow tot">${em(left >= 0 ? '🐷' : '🆘')}<span>${left >= 0 ? 'Left over' : 'You’re short by'}</span><b style="${left < 0 ? 'color:var(--mal)' : ''}">${mes(Math.abs(left))}</b><small class="${Math.abs(left - zl) < 6 ? 'muted' : left > zl ? 'up' : 'dn'}">${Math.abs(left - zl) < 6 ? '=' : sg(Math.round((left - zl) / 12), 0) + ' €'}</small></div>
   ${j.cash.sav < 0 ? `<div class="alert bad">${em('🆘')} You owe ${eur(-j.cash.sav)}. You live on the bare minimum and pay 7% interest. If the debt grows, you will have to move somewhere cheaper.</div>` : ''}</section>`;
}
function rentaHTML(j, r) { // la declaración del último año
  const f = x => x && x.cash && x.cash.rows.find(q => q.y === G.year - 1), c = f(j), z = f(r); if (!c || !z || !c.decl || (!c.decl.held && !c.decl.res)) return '';
  const d = c.decl, e = z.decl, res = d.res - c.hid, rz = e.res - z.hid, k = hNow().wage / E.W26, y = v => nf(Math.round(v)) + ' €';
  const L = (i, t, a, b, s, tx) => `<div class="lrow" ${tip(t, tx, '')}>${em(i)}<span>${t}</span><b>${s}${y(a)}</b><small class="${Math.abs(a - b) < 5 ? 'muted' : (a - b) * (s ? 1 : -1) > 0 ? 'up' : 'dn'}">${Math.abs(a - b) < 5 ? '=' : sg(Math.round(a - b), 0) + ' €'}</small></div>`;
  const has = c.nf2 || (lifeRow(j, G.year) || {}).job === 'aut', ev = evNow('fis'), can = spOn();
  return `<section class="card"><div class="row sb"><h2>${em('📝')} Tax return for ${G.year - 1}</h2><small class="muted b">on the right, what your votes change</small></div>
   ${L('💼', G.retired ? 'Tax on your pension' : 'Tax on your work', d.work, e.work, '', 'Income tax for the whole year')}${d.rTax || e.rTax ? L('🏘️', 'On your rents', d.rTax, e.rTax, '', 'Half of what you earn from letting is tax-free') : ''}${d.sTax || e.sTax ? L('📈', 'On your savings and company', d.sTax, e.sTax, '', '19% to 30% of what you gained') : ''}${d.kid ? L('👶', 'Child allowance', d.kid, e.kid, '−', 'Your half of the allowance for children') : ''}${c.hid ? L('🙈', 'What you hid', c.hid, z.hid, '−', 'If they inspect you, you pay double') : ''}${L('🏦', 'Already taken off', d.held, e.held, '−', 'What the company and the bank already paid for you')}
   <div class="lrow tot">${em(res <= 0 ? '🎉' : '💸')}<span>${Math.abs(res) < 1 ? 'Nothing to pay, nothing back' : res < 0 ? 'The tax office refunds you' : 'You have to pay'}</span><b style="${res > 0 ? 'color:var(--mal)' : ''}">${y(Math.abs(res))}</b><small></small></div>
   ${c.fine > 0 ? `<div class="alert bad">${em('🕵️')} Inspection: the tax office claims ${eur(c.fine)} from you, hidden income plus fine.</div>` : ''}
   ${has && can ? `<div class="lch sp" style="margin-top:12px">${[[0, '✅', 'Declare everything', 'You sleep soundly'], [1, '🙈', 'Hide part of it', 'You pay less. Every year there is a ' + nf(c.pi * 100) + '% chance of inspection, and the fine is double']].map(o => { const on = c.fis === o[0] && !ev, p = ev && ev.v === o[0]; return `<button data-sp="${p ? 'fis:undo' : 'fis:' + o[0]}" class="${on ? 'on' : p ? 'pend' : ''}" ${on ? 'disabled' : ''}>${em(o[1])}<b>${o[2]}</b><small>${o[3]}</small><i>${on ? 'Now' : p ? 'From ' + (G.year + 1) + ' · undo' : ''}</i></button>`; }).join('')}</div>` : ''}</section>`;
}
const BETN = { ext: ['🌍', 'Expand abroad', 'You open in half the world'], ia: ['🤖', 'Bet on robots and artificial intelligence', 'Eat the market or be eaten'], coh: ['🚀', 'Build rockets', 'Madness. It is the way to the very top'] };
const rich = (K, k) => { if (K < 1e5 * k) return ''; const f = v => { const r = v * k / K; return r <= 1 ? '✅ beaten' : 'multiply yours by ' + nf(r, r < 10 ? 1 : 0); }; return `<p class="small muted b" style="margin:10px 0 0">${em('👑')} ${E.cty().es ? 'Amancio Ortega, the richest person in Spain' : 'The largest fortune in Spain, as a reference'} (in ${G.year} it would be ${eur(1.252e11 * k)}): ${f(1.252e11)}<br>${em('🚀')} Elon Musk, the richest person in the world (in ${G.year} it would be ${eur(8.8e11 * k)}): ${f(8.8e11)}</p>`; };
const betSay = b => (b.m < 1 ? 'your bet: ' : 'it pays off: ') + { ext: 'expanding abroad', ia: 'robots', coh: 'rockets' }[b.v] + (b.m < 1 ? ' fails and the company loses ' + nf((1 - b.m) * 100) + '%' : ' and the company multiplies by ' + nf(b.m, b.m % 1 ? 1 : 0) + '!');
const betOpen = () => (G.me || []).find(e => e.k === 'bet' && e.y < G.year && e.y + 3 >= G.year); // aún sin resultado
function stageHTML(j, I) {
  const c = I.c, K = j.cash.K, x = K / I.k, st = E.stageOf(x), i = E.STAGE.indexOf(st), nx = E.STAGE[i + 1], gp = j.cash.last ? j.cash.last.g : 0;
  return `<div class="mag"><span class="em">${st[1]}</span><div><small>Your company’s level</small><b>${TX(st[2])}</b><div class="magb"><i style="width:${nx ? Math.max(3, Math.min(100, (Math.log10(Math.max(1e3, x)) - Math.log10(Math.max(1e3, st[0]))) / (Math.log10(nx[0]) - Math.log10(Math.max(1e3, st[0]))) * 100)) : 100}%"></i></div><small>${nx ? 'Next: ' + TX(nx[2]) + ', at ' + eur(nx[0] * I.k) : 'There is nobody above'}</small></div><div><b>${eur(K)}</b><small class="${gp >= 0 ? 'up' : 'dn'}">${K ? 'Last year: ' + sg(gp * 100, 0) + '%' : 'Starts this year'}</small></div></div><p class="small muted b" style="margin:10px 0 0">${em('💶')} You have put in ${eur(j.cash.kin)} and now it is worth ${eur(K)}: ${toned((K >= j.cash.kin ? '+' : '−') + eur(Math.abs(K - j.cash.kin)), K - j.cash.kin, K - j.cash.kin)}. ${I.row && I.row.job === 'aut' ? 'You run it.' : 'A manager runs it: it grows 3 points less a year than if you ran it.'}</p>${rich(K, I.k)}`;
}
const INVN = [['🏦', 'the bank account'], ['🧺', 'the quiet fund'], ['📈', 'the stock market'], ['🎰', 'cryptocurrency'], ['🧾', 'one-year bonds'], ['🏛️', 'government bonds'], ['🐂', 'the national stock market'], ['🗽', 'the S&amp;P 500'], ['🪙', 'bitcoin']];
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
  const cl = v => v > 0 ? 'up' : v < 0 ? 'dn' : '', pc = v => sg(v * 100, 0) + '%', E_ = v => (v > 0 ? '+' : v < 0 ? '−' : '') + eur(Math.abs(v)), O = invRes(j.cash.rows), l = j.cash.last;
  const box = (t, L, put, val, btn) => { const N = INVN[t], z = L.at(-1), d = val - put; return `<div class="invr"><div class="row sb"><b>${em(N[0])} Your money in ${N[1]}</b><span>since ${L.length ? L[0].y : G.year}</span></div>
   <div class="ir2 ir3"><div><small>You have invested</small><b>${eur(put)}</b></div><div><small>Now worth</small><b>${eur(val)}</b></div><div><small>${d < 0 ? 'You lose' : 'You gain'}</small><b class="${cl(d)}">${E_(d)}</b><span class="${cl(d)}">${put > 0 ? pc(d / put) : ''}</span></div></div>
   ${z ? `<div class="iry">${L.slice(-10).map(x => `<span class="${cl(x.r)}" ${tip('Year ' + x.y, 'What your investment did that year', E_(x.e))}><small>${x.y}</small><b>${pc(x.r)}</b></span>`).join('')}</div>` : ''}<div class="lch sp" style="margin-top:12px">${btn}</div></div>`; };
  let o = ''; if (l && l.inv && O) { const v = Math.max(0, j.cash.sav - j.cash.pt.reduce((x, y) => x + y, 0)); o += box(l.inv, O.L, Math.max(0, v - O.e), v, B('inv:0:1', '🚪', 'Leave the investment', 'Everything goes back to your bank account', { p: 'You take out ' + eur(v), pd: 'Taken out today' })); }
  for (const t of IVS) { const v = j.cash.pt[t]; if (v < 1) continue; const ex = evNow('i' + t), no = ex && ex.v > 0 ? 'First undo what you invested today' : '';
    o += box(t, potRows(j.cash.rows, t), j.cash.pn[t], v, B('i' + t + ':-1', '🚪', 'Leave the investment', 'Everything goes back to your bank account', { p: 'You take out ' + eur(v), pd: 'Taken out today', no }) + B('i' + t + ':-0.5', '✂️', 'Take out half', 'The rest stays invested', { p: 'You take out ' + eur(v / 2), pd: 'Taken out today', no })); }
  return o + '<p class="small muted b" style="margin:10px 0 0">Each year it goes up or down at random, with averages similar to the real ones and price rises already taken off. The past does not guarantee the future. Taxes are paid each year in your tax return, so leaving costs nothing.</p>';
}
function spendHTML(j, q) {
  if (!G.me || !lifeHas('job') || !cashNow()) return ''; if (!spOn()) return `<section class="card"><h2>${em('💸')} Spend your money</h2><p class="muted b" style="margin:4px 0 0">You can do this when it is time to vote.</p></section>`;
  const I = spInfo(), c = I.c, inc = (q ? q.net : c.inc), cost = (x) => eur(x * I.k);
  const B = (key, e, t, s, o = {}) => { const [k] = key.split(':'), sel = o.sel, ev = evNow(k), mine = ev && key === k + ':' + ev.v + (ev.c ? ':1' : ''); return `<button data-sp="${mine ? k + ':undo' : key}" class="${sel ? 'on' : mine ? 'pend' : o.no ? 'no' : ''}" ${o.no && !mine ? `data-why="${esc(o.no)}" aria-disabled="true"` : ''} ${sel ? 'disabled' : ''}>${em(e)}<b>${t}</b><small>${s}</small><i>${sel ? 'Now' : mine ? (o.pd || 'From ' + (G.year + 1)) + ' · undo' : o.no ? em('🔒') + ' ' + o.no : o.p || ''}</i></button>`; };
  const ph = evNow('home'), hQ = ph && E.HOME[ph.v].own ? I.q[ph.v] : null, have = I.sav + (ph ? (hQ ? (ph.c ? hQ.price * 1.1 : hQ.entry) : 0) : (c.own || 0) * 0.95); // dinero para una casa, contando la que vendes
  const homes = Object.keys(HOMEN).map(v => { const x = I.q[v], own = E.HOME[v].own; let no = '', p = '';
    if (own) { p = 'Deposit ' + eur(x.entry) + ' · ' + mes(x.pay + x.bills) + '/month for ' + mhip(x.n * 12); if (I.a > 65) no = 'The bank won’t give you a mortgage any more'; else if (have < x.entry) no = 'You’re short by ' + eur(x.entry - have) + ' for the deposit'; else if (x.pay > inc * 0.35) no = 'The payment is over 35% of your salary'; }
    else p = mes(x.cost) + '/month'; if (!no && c.small > E.HOME[v].k) no = 'You don’t all fit'; if (!no && v === 'fam' && I.a > 40) no = 'You’re too old for this'; if (!no && v !== 'fam' && !inc) no = 'You can’t without a salary';
    return B('home:' + v, HOMEN[v][0], HOMEN[v][1], HOMEN[v][2] + (c.home === v && own ? (c.hm ? '. You have left ' + mhip(c.hm) + ' of mortgage (' + c.hm / 12 + ' years). You owe ' + eur(c.owe) : '. Already paid off') : own ? '. ' + p : ''), { sel: c.home === v, no, p: own ? '' : p }); });
  const cash = ['c2', 'c3'].filter(v => v !== c.home).map(v => { const x = I.q[v], t = x.price * 1.1; return B('home:' + v + ':1', '💶', v === 'c2' ? 'Small flat, in cash' : 'Large flat, in cash', 'No mortgage. Your half with taxes and costs: ' + eur(t) + '. After that, only ' + mes(x.bills) + '/month in bills', { p: eur(t), no: c.small > E.HOME[v].k ? 'You don’t all fit' : have < t ? 'You’re short by ' + eur(t - have) : '' }); });
  if (c.owe > 500 && c.hip && !ph) cash.unshift(B('amo:1', '🎉', 'Pay off the whole mortgage', 'You owe ' + eur(c.owe) + ' and still have ' + mhip(c.hm) + '. You get rid of a payment of ' + mes(c.hip) + ' a month', { p: eur(c.owe), no: !evNow('amo') && I.sav < c.owe ? 'You’re short by ' + eur(c.owe - I.sav) : '' }));
  const cap = E.HOME[(evNow('home') || { v: c.home }).v].k, nk = j.cash.kids.filter(b => b <= G.year).length;
  const kid = B('kid:1', '👶', nk ? 'Have another child' : 'Have a child', 'Children: ' + nk + '. Your home fits ' + cap, { p: 'About ' + mes(3600 * I.k) + '/month until they are 22', no: I.a > 45 ? 'You’re too old for this' : cap === 0 ? 'You need a flat of your own' : nk >= cap ? (cap < 3 ? 'You need a bigger home' : 'No room for more') : '' });
  const sty = Object.keys(STYN).map(v => B('life:' + v, STYN[v][0], STYN[v][1], STYN[v][2], { sel: c.style === v, p: mes(9390 * I.k * E.STYLE[v] * (c.home === 'fam' ? 0.55 : 1)) + '/month' }));
  const on = E.lawOn(j.run.eff, G.year), Y = E.yearly(hNow(), on, I.a), FQ = E.flatQuote(hNow(), on), kids = j.cash.kids.map(b => G.year - b);
  const need = x => I.sav < x * I.k ? 'You’re short by ' + eur(x * I.k - I.sav) : '';
  const oth = [], old = c.inv && !(evNow('inv') || {}).c, inv = []; const IVT = [[4, '🧾', 'One-year bonds', 'You lend money to the country for a year. It is the quietest option, but barely beats rising prices', 'In Spain, from 1976 to 2025 it returned <b>+1% a year</b>. Between 2006 and 2025, −1%'], [5, '🏛️', '10-year bonds', 'Bonds for 10 years. If your votes push up the country’s debt and interest rates rise, your bonds fall; in later years they pay more', 'In Spain, from 1976 to 2025 it returned <b>+2.6% a year</b>. Between 2006 and 2025, +1.3%'], [6, '🐂', 'National stock market', 'The largest companies on the national market', 'From 1976 to 2025 the Spanish market returned <b>+4.9% a year</b>. In 2008 it lost 36.5% and in 2025 it gained almost 50% (before inflation)'], [7, '🗽', 'S&amp;P 500', 'The 500 largest companies in the United States', 'From 1900 to 2025 the US market returned <b>+6.6% a year</b>. In 2008 it lost 36.6% and in 2024 it gained 24.9% (before inflation)'], [8, '🪙', 'Bitcoin', 'There is nothing behind it that earns profits: it is worth what others will pay', 'In 2018 it lost 73.5%, in 2020 it gained <b>305 %</b>, in 2022 it lost 64.4% and in 2026 it stood at −49.4% (15 December). Nobody knows what it will do: in the game, in the long run you win half the time']], ivt = ui.ivt || 4, IV = IVT.find(x => x[0] === ivt), ivE = evNow('i' + ivt), ivA = [];
  if (ivE && ivE.v > 0) ivA.push(B('i' + ivt + ':' + ivE.v, IV[1], 'You invest ' + eur(ivE.v * I.k), 'Tap another amount to add more', { pd: 'From today' }));
  { const T = Math.floor(I.sav / I.k / 1000), am = [0.25, 0.5, 1].map(f => Math.floor(T * f) * 1000), no = old ? 'First leave your investment above' : ivE && ivE.v < 0 ? 'You have just taken money out of here' : '';
    am.forEach((v, i) => { if (v >= 1000 && am.indexOf(v) === i) ivA.push(B('ia' + ivt + ':' + v, ['🌱', '🪴', '🌳'][i], 'Invest ' + eur(v * I.k) + (ivE && ivE.v > 0 ? ' more' : ''), ['A quarter of what you have left', 'Half of what you have left', 'Everything you have left'][i], { p: 'From today', no })); });
    if (!ivA.length) ivA.push(B('ia' + ivt + ':0', '🌱', 'Invest', 'Put your savings to work', { no: 'You need at least ' + cost(1000) + ' libres' })); }
  const loanOk = (FQ.pay * (c.nf2 + 1) + c.hip) <= (inc + FQ.rent * (c.nf2 + 1) * 0.8) * 0.4;
  inv.push(B('p2:1', '🏘️', 'Buy a flat to let', 'Each month you keep ' + mes(FQ.rent - FQ.pay) + ' with the mortgage (' + mhip(300) + ') and ' + mes(FQ.rent) + ' once it is paid. Rent caps lower it', { p: 'Deposit ' + eur(FQ.entry) + ' · you have ' + c.nf2, no: c.nf2 >= 3 ? 'You already have 3' : I.a > 65 ? 'The bank won’t give you a mortgage any more' : I.sav < FQ.entry ? 'You’re short by ' + eur(FQ.entry - I.sav) : loanOk ? '' : 'The bank won’t lend you that much' }));
  const p2 = evNow('p2'), hv = I.sav + (p2 && p2.v > 0 ? (p2.c ? FQ.price * 1.1 : FQ.entry) : 0), fc = FQ.price * 1.1;
  inv.push(B('p2:1:1', '💶', 'Buy it in cash, with no mortgage', 'You have left ' + mes(FQ.rent) + ' a month from day one', { p: eur(fc) + ' · you have ' + c.nf2, no: c.nf2 >= 3 ? 'You already have 3' : hv < fc ? 'You’re short by ' + eur(fc - hv) : '' }));
  if (c.nf2) inv.push(B('p2:-1', '💰', 'Sell a let flat', 'You get its price minus the mortgage', { p: 'On average, about ' + eur(c.feq / c.nf2 * 0.95) }));
  const car = [[0, '🚌', 'No car', 'Bus, train and on foot', '0 €'], [1, '🚗', 'Petrol car', 'About ' + mes(Y.car1) + '/month. Rises if energy gets expensive', eur(Y.buy1)], [2, '🔌', 'Electric car', 'About ' + mes(Y.car2) + '/month. Energy affects it less', eur(Y.buy2)]].map(o => B('car:' + o[0], o[1], o[2], o[3], { sel: c.car === o[0], p: o[4], no: o[0] && I.sav < Y['buy' + o[0]] ? 'You’re short by ' + eur(Y['buy' + o[0]] - I.sav) : '' }));
  const dom = [[0, '🧽', 'You do the cleaning', 'Free, but tiring', '0 €/month'], [1, '🧹', 'Help 4 hours a week', 'More free time. Your half', mes(Y.dom1) + '/month'], [2, '🛎️', 'Someone all week', 'Full time. Your half', mes(Y.dom2) + '/month']].map(o => B('dom:' + o[0], o[1], o[2], o[3], { sel: c.dom === o[0], p: o[4], no: o[0] && c.home === 'fam' ? 'First, move out' : o[0] && c.home === 'hab' ? 'You need a flat' : '' }));
  const sv = Math.round(hNow().serv), sal = [c.seg ? B('seg:0', '🏥', 'Drop the health insurance', 'Public health care only', { p: 'You save ' + mes(Y.seg) + '/month' }) : B('seg:1', '🩺', 'Private health insurance', 'Protects you if public health care gets worse. Services today are at ' + sv + '%', { p: mes(Y.seg) + '/month, and it rises with age' })];
  const nd = c.need, cu = nd === 'padres' ? 'Your parents need help' + (c.plaza ? ' and have a public place' : ' and there is no place') : nd === 'tu' ? 'You need help' + (c.plaza ? ' and have a public place' : ' and there is no place') : 'For your parents, and for you when older, if there is no public place';
  sal.push(c.cui ? B('cui:0', '🤲', 'Do not pay for care', 'If there is no place, wait', { p: 'Free' }) : B('cui:1', '🤲', 'Pay for care if there is no place', cu + '. Today, ' + nf(hNow().waitlist / 1000) + ' thousand people are waiting', { p: mes(Y.care / 2) + '/month for your parents, ' + mes(Y.care) + ' for you' }));
  const hij = []; if (kids.length) { const a1 = kids.filter(a => a >= 16 && a < 25).length, a2 = kids.filter(a => a >= 24).length, n1 = myEv('ayc').filter(e => e.y < G.year).length, n2 = myEv('aye').filter(e => e.y < G.year).length;
    hij.push(B('ayc:1', '🎓', 'Pay for a child’s degree', 'Four years studying away. Your half', { p: cost(20000), no: n1 >= kids.length ? 'You have already paid for it' : !a1 ? (kids.some(a => a < 16) ? 'Still too young' : 'Already finished') : need(20000) }), B('aye:1', '🗝️', 'Help with the deposit on their home', 'They move out sooner', { p: cost(20000), no: n2 >= kids.length ? 'You have already helped' : !a2 ? 'Still young' : need(20000) })); }
  if (!G.retired && q && q.job !== 'aut') oth.push(B('cur:1', '📜', 'Do a master’s or a course', 'Salary 5% higher. Only once', { sel: myEv('cur').some(e => e.y < G.year), p: cost(E.COSTS.cur), no: need(E.COSTS.cur) }));
  oth.push(B('sol:1', '☀️', 'Install solar panels', 'You save about ' + mes(480 * I.k) + ' a month on electricity', { sel: !!c.sol, p: cost(E.COSTS.sol), no: !E.HOME[c.home].own ? 'You need a home of your own' : need(E.COSTS.sol) }));
  // En el mismo turno: lo que ya has elegido hoy (hacerte autónomo, local, contratar) cuenta para lo siguiente
  const pj = evNow('job'), pb = evNow('biz'), pe = evNow('emp'), pm = evNow('mag'), autN = pj ? pj.v === 'aut' : q && q.job === 'aut', BC = E.COSTS.biz, sumB = L => L.reduce((s, e) => s + e.v, 0);
  let canInv = c.K > 0 ? 1 : 0; const biz = []; if (q && autN) { const lv0 = sumB(myEv('biz').filter(e => e.y < G.year)), lv = lv0 + (pb ? pb.v : 0), bk = !pb ? 0 : pb.v === 2 ? BC[0] + BC[1] : BC[Math.min(1, lv0)], needB = x => need(x - bk), n = Math.max(0, myEv('emp').filter(e => e.y < G.year).reduce((s, e) => s + e.v, 0)), t = q.team;
    biz.push(lv0 < 2 ? B('biz:1', lv0 ? '🏪' : '💻', lv0 ? 'Open premises' : 'Website and tools only', lv0 ? 'You earn 10% more' : 'You earn 6% more', { p: cost(BC[lv0]), no: needB(BC[lv0]) }) : B('biz:x', '🏪', 'Website, tools and premises', 'Your business is complete', { sel: true }));
    if (!lv0) biz.push(B('biz:2', '🏬', 'Set it all up: website, tools and premises', 'You earn 16% more', { p: cost(BC[0] + BC[1]), no: needB(BC[0] + BC[1]) }));
    const gn = t ? t.gain : I.team.gain; for (let i = 1; i <= Math.max(1, 3 - n); i++) biz.push(B('emp:' + i, i === 1 ? '🤝' : i === 2 ? '👥' : '👨‍👩‍👦', i === 1 ? 'Hire one person' : 'Hire ' + i + ' people', 'Wages and Social Security: ' + mes(I.team.cost * i) + '/month. ' + (t ? 'Now ' + (gn >= 0 ? 'they bring in ' : 'they cost ') : 'If business is normal, ' + (i > 1 ? 'they bring in ' : 'this brings in ')) + mes(Math.abs(gn * i)) + ' a month before tax; if it goes badly, you lose', { p: 'You have ' + n + ' of 3', no: n >= 3 ? 'You already have 3' : I.sav < 3000 * i * I.k ? 'First have ' + cost(3000 * i) + ' saved' : '' }));
    const nE = n + (pe ? pe.v : 0);
    if (c.K > 0 || (lv >= 2 && nE > 0)) canInv = 1;
    else biz.push(B('mag:0', '🎩', 'Turn it into a big company', 'Invest in it and become a tycoon', { no: lv < 2 ? 'First open premises' : 'First hire someone' }));
    if (n) biz.push(B('emp:-1', '👋', 'Lay off one person', 'Severance pay', { p: cost(E.COSTS.emp) }));
    if (n > 1) biz.push(B('emp:-' + n, '👋', 'Lay off all ' + n + ' people', 'Severance pay', { p: cost(E.COSTS.emp * n) })); }
  const pn = evNow('neg'); if (pn) canInv = 1;
  if (!c.K && (!autN || pn)) [[10000, '💻', 'Online shop'], [40000, '🥐', 'Bar or local shop'], [120000, '🏭', 'Workshop or small factory']].forEach(o => { const no = I.sav + (pn ? pn.v * I.k1 : 0) < o[0] * I.k1 ? 'You’re short by ' + eur(o[0] * I.k1 - I.sav - (pn ? pn.v * I.k1 : 0)) : ''; biz.push(B('neg:' + o[0], o[1], 'Set up: ' + lo(o[2]), 'Without leaving what you do: a manager runs it and it pays you 2% of its value a year', { p: eur(o[0] * I.k1), no })); });
  if (c.K > 0 && !G.retired && !(q && q.job === 'aut')) { const jn = pj && pj.v === 'aut', no = jn ? '' : pj || G.lifeY === G.year ? 'You have already made a change this round' : !lifeCan() ? 'First finish your studies or exam' : '';
    biz.push(`<button ${jn ? 'disabled class="pend"' : no ? `class="no" aria-disabled="true" data-why="${esc(no)}" data-sp="neg:x"` : 'data-lch="job:aut"'}>${em('🙋')}<b>Join your business</b><small>You leave your job and run it yourself: it grows 3 points more each year. You start with clients already<br><b>${jobCmp(j, 'aut')}</b></small><i>${jn ? 'You join in ' + (G.year + 1) : no ? em('🔒') + ' ' + no : 'From ' + (G.year + 1)}</i></button>`); }
  if (canInv) { // seguir metiendo ahorros: vale con cualquier trabajo y también de jubilado, y se puede pulsar varias veces
    const put = [], T = Math.floor(I.sav / I.k1 / 1000), am = [0.25, 0.5, 1].map(f => Math.floor(T * f) * 1000);
    if (pm && pm.v > 0) put.push(B('mag:' + pm.v, '🏭', 'You are about to invest ' + eur(pm.v * I.k1), 'Tap another amount to add more'));
    am.forEach((v, i) => { if (v >= 1000 && am.indexOf(v) === i) put.push(B('madd:' + v, ['🌱', '🏗️', '🚀'][i], 'Invest ' + eur(v * I.k1) + (pm && pm.v > 0 ? ' more' : ''), ['A quarter of what you have left', 'Half of what you have left', 'Everything you have left. If the company falls, you have no cushion'][i], { p: 'Your company becomes worth' })); });
    if (!put.length) put.push(B('madd:0', '🏭', 'Invest in your company', 'Put savings into it whenever you like', { no: 'You need at least ' + cost(1000) + ' saved' }));
    biz.unshift(...put); }
  const bets = []; if (c.K > 0) { const op = betOpen(), kx = j.cash.K / I.k; for (const id in E.BETS) { const o = E.betOdds(id, hNow(), on), mn = E.BETS[id][0];
    bets.push(B('bet:' + id, BETN[id][0], BETN[id][1], BETN[id][2] + '. ' + o.map(x => nf(x[0] * 100) + '%: ' + (x[1] < 1 ? 'you lose ' + (x[1] === 0.5 ? 'half' : (LANG === 'es' ? 'el ' : '') + nf((1 - x[1]) * 100) + '%') : '×' + nf(x[1], x[1] % 1 ? 1 : 0))).join(' · '), { p: 'You bet the whole company', no: op ? 'The result is not known yet for your bet of ' + op.y : kx < mn ? 'Your company must be worth ' + cost(mn) : '' })); } }
  if (c.K > 0) biz.push(B('mag:-0.5', '💰', 'Sell half your company', 'Goes to your savings, minus 20% tax', { p: 'About ' + eur(j.cash.K * 0.4) }), B('mag:-1', '🏖️', 'Sell your whole company', 'No more risk', { p: 'About ' + eur(j.cash.K * 0.8) }));
  const S = (e, t, L, x = '') => `<h3 class="sph">${em(e)} ${t}${x ? ' <small class="muted">' + x + '</small>' : ''}</h3><div class="lch sp">${L.join('')}</div>`;
  return `<section class="card" id="spc"><div class="row sb spbar"><h2>${em('💸')} Spend your money</h2><span class="pill ${I.sav < 0 ? 'neg' : ''}">${em('🐷')} ${I.sav < 0 ? (I.raw < 0 ? 'You owe' : 'You are over by') : I.pend > 0 ? 'You have left' : 'You have'} ${eur(Math.abs(I.sav))}${I.put >= 500 ? ' · ' + eur(I.put) + ' invested' : ''}</span></div><p class="muted b" style="margin:4px 0 0">Choose what you like. Everything starts next year and you can undo it until you cast the last vote.</p>
   ${S('🏠', 'Home', homes) + S('💶', 'Pay in cash', cash, 'with your savings') + S('☀️', 'Improvements', oth.filter(x => x.includes('sol:1')))  + (G.retired ? '' : S('👶', 'Children', [kid, ...hij])) + (G.retired && hij.length ? S('👶', 'Children', hij) : '') + S('🩺', 'Health and care', sal) + `<div id="sp-neg"></div>` + (bets.length ? S('🎲', 'Bets to reach the very top', bets, 'known after 3 years; the country’s science and jobs improve your luck') : '') + (biz.length ? S('🏪', 'Your business', biz) : '') + S('🛒', 'Lifestyle', sty) + S('🚗', 'Car', car) + S('🧹', 'Domestic help', dom) + `<h3 class="sph">${em('💼')} Your investments</h3>` + invHTML(j, B) + `<h3 class="sph">${em('📈')} Invest more <small class="muted">choose where and how much</small></h3><div class="spts" style="margin:0 0 6px">${IVT.map(t => `<button class="pill spt" data-ivt="${t[0]}" aria-pressed="${ivt === t[0]}">${em(t[1])} ${t[2]}</button>`).join('')}</div><p class="small muted b" style="margin:0 0 10px">${IV[3]}. Money you don’t invest stays in the bank: it neither rises nor falls.<br>${em('📜')} <span style="color:var(--tinta)">In real life: ${IV[4]}.</span></p><div class="lch sp">${ivA.join('')}</div>` + S('🏘️', 'Flats', inv.filter(x => x.includes('"p2:'))) + (oth.some(x => x.includes('cur:')) ? S('📜', 'In yourself', oth.filter(x => x.includes('cur:'))) : '')}</section>`;
}
function lifeSvg(j, r) {
  const A = j.life.rows, B = r.life.rows; if (A.length < 2) return ''; const w = FX.mob ? 400 : 760, h = 230, x0 = A[0].y, x1 = A.at(-1).y, mx = Math.max(...A.map(x => x.net), ...B.map(x => x.net)) / 12 * 1.08;
  const X = y => 52 + (y - x0) / (x1 - x0) * (w - 64), Y = v => h - 28 - v / 12 / mx * (h - 42), P = L => L.map((q, i) => (i ? 'L' : 'M') + X(q.y).toFixed(1) + ' ' + Y(q.net).toFixed(1)).join('');
  const past = A.filter(q => q.y <= G.year), fut = A.filter(q => q.y >= G.year), stp = mx > 3000 ? 1000 : 500; let o = '';
  for (let v = 0; v <= mx; v += stp) o += `<line x1="52" x2="${w - 12}" y1="${Y(v * 12)}" y2="${Y(v * 12)}" stroke="var(--linea)"/><text x="46" y="${Y(v * 12) + 5}" text-anchor="end">${nf(v)}</text>`;
  for (let y = Math.ceil(x0 / 10) * 10; y <= x1; y += 10) o += `<text x="${X(y)}" y="${h - 6}" text-anchor="middle">${y}</text>`;
  return `<svg class="lsvg" viewBox="0 0 ${w} ${h}" role="img" aria-label="Your net salary per month, year by year">${o}<path d="${P(B)}" fill="none" stroke="#9AA1B8" stroke-width="2.5" stroke-dasharray="6 5"/>${fut.length > 1 ? `<path d="${P(fut)}" fill="none" stroke="#F5B700" stroke-width="3.5" opacity=".45"/>` : ''}${past.length > 1 ? `<path d="${P(past)}" fill="none" stroke="#F5B700" stroke-width="4" stroke-linejoin="round"/>` : ''}${A.filter(q => q.st === 'paro').map(q => `<circle cx="${X(q.y)}" cy="${Y(q.net)}" r="6" fill="var(--mal)" stroke="var(--sup)" stroke-width="2"><title>${q.y}: unemployed</title></circle>`).join('')}${lifeRow(j, G.year) ? `<circle cx="${X(G.year)}" cy="${Y(lifeRow(j, G.year).net)}" r="7" fill="#F5B700" stroke="var(--tinta)" stroke-width="2"/>` : ''}</svg>`;
}
function negHTML(j, q) { // resumen de tu negocio, debajo de la nómina
  const c = cashNow(), own = q && q.job === 'aut'; if (!c || !(j.cash.K > 0 || own)) return ''; const I = spInfo(), K = j.cash.K, t = q && q.team, sumE = k => myEv(k).filter(e => e.y < G.year).reduce((s, e) => s + e.v, 0), lv = sumE('biz'), n = t ? t.n : 0, b = betOpen();
  const L = (e, a, v, d) => `<div class="lrow w3" ${tip(a, d, '')}>${em(e)}<span>${a}</span><b>${v}</b></div>`;
  return `<section class="card"><h2>${em('🏪')} Your business</h2>${K > 0 ? stageHTML(j, I) : ''}<div style="margin-top:10px">${K > 0 ? L('🙋', 'Who runs it', own ? 'You' : 'A manager', 'If you run it, it grows 3 points more each year') + L('💶', 'It pays you', mes(c.div) + '/month', '2% of what it is worth, every year') : ''}${own ? L('👛', 'What you earn working in it', mes(q.net) + '/month', 'After tax and self-employed contributions') + L('🤝', 'People hired', n ? n + ' · ' + (t.gain >= 0 ? 'they bring in ' : 'they cost you ') + mes(Math.abs(t.gain) * n) + '/month' : 'None', 'What they bring in minus what they cost, before tax') + L('🧰', 'Website, tools and premises', lv >= 2 ? 'All set up' : lv ? 'Premises missing' : 'Not set up', 'The website adds 6% and the premises 10%') : ''}${K > 0 ? L('💰', 'If you sell it today', eur(K * 0.8), 'With 20% tax already taken off') : ''}${b ? L('🎲', 'Bet under way: ' + lo(BETN[b.v][1]), 'Result in ' + (b.y + 3), 'You bet the whole company') : ''}</div></section>`;
}
function jobCmp(j, v) { // tu nómina de ahora frente a la que tendrías con otro trabajo
  return cache('jc_' + v, () => { const rows = me => E.working(base({ me }), j.preR, G.birth, j.Y).rows, M = G.me.filter(e => !(e.k === 'job' && e.y === G.year)), a = rows(M).find(r => r.y === G.year + 1), b = rows([...M, { y: G.year, k: 'job', v }]).find(r => r.y > G.year && r.job === v && r.g > 0);
    if (!a || !b || !a.net) return ''; const d = Math.round((b.net - a.net) / 12); return `Payslip: ${mes(a.net)} → ${mes(b.net)} a month (${toned(sg(d, 0) + ' €', d, d)})${b.y > G.year + 1 ? ' since ' + b.y : ''}`; });
}
function vidaHTML() {
  const j = jubNow(), r = jubRef(), l = j.life, cNow = j.cash && j.cash.rows.find(x => x.y === G.year);
  if (!l) return `<section class="card"><h2>${em('👛')} My life</h2><p class="b">${G.retired ? 'This game started before working life existed. In the next one you can choose studies and work.' : 'In the next round you will choose your studies and your job.'}</p></section>`;
  const q = lifeRow(j, G.year), z0 = lifeRow(r, G.year), z = z0 || q, N = q ? q.edu : l.edu, own = q && q.job === 'aut';
  const line = (e, t, a, b, s, d) => `<div class="lrow" ${tip(t, d, '')}>${em(e)}<span>${t}</span><b>${s}${mes(a)}</b><small class="${Math.abs(a - b) < 6 ? 'muted' : (a - b) * (s ? -1 : 1) > 0 ? 'up' : 'dn'}">${Math.abs(a - b) < 6 ? '=' : sg(Math.round((a - b) / 12), 0) + ' €'}</small></div>`;
  // Coste para quien te paga; en autónomos, lo que cuestan tus empleados
  const flat = (e, t, a, b, s, d) => line(e, t, a, b, s, d).replace(/<small class="(up|dn)">/, '<small class="muted">');
  const tm = x => x && x.team && x.team.n ? x.team.n * x.team.cost : 0, adm = q && q.job === 'fun', bruto = q ? (own ? tm(q) : q.er || 0) : 0;
  const boss = !q || !q.g || !bruto ? '' : own ? flat('🏪', 'What your business brings in', q.g + tm(q), z.g + tm(z), '', 'Before paying your employees') + line('🤝', q.team.n === 1 ? 'Your employee: wages and contributions' : 'Your ' + q.team.n + ' employees: wages and contributions', tm(q), tm(z), '−', 'Each one costs ' + mes(q.team.cost) + ' a month: ' + mes(q.team.w) + ' in wages and ' + mes(q.team.cost - q.team.w) + ' in Social Security')
    : flat('🏢', adm ? 'What you cost the State' : 'What you cost the company', q.g + q.er, z.g + (z.er || 0), '', 'Your gross salary plus what is paid for you to Social Security') + line('🏦', adm ? 'State’s contribution' : 'Company’s contribution', q.er, z.er || 0, '−', 'It is ' + nf(q.er / q.base * 100, 1) + '% of your contribution base. It is not part of your gross salary');
  const all = q && q.g ? q.g + bruto : 0, share = own || !all ? '' : `<p class="small muted b" style="margin:10px 0 0">Of every 100 € ${adm ? 'paid' : 'the company pays'} for you: ${nf((q.net - q.rb) / all * 100)} € reach you, ${nf((q.er + q.ss) / all * 100)} € go to Social Security${q.plan ? ', ' + nf(q.plan / all * 100) + ' € to your pension plan' : ''} and ${nf(q.tax / all * 100)} € are income tax.</p>`;
  const slip = q && q.g ? `<section class="card"><div class="row sb"><h2>${em('🧾')} Your payslip for ${G.year}</h2><small class="muted b">${z0 ? 'on the right, what your votes change' : 'without your votes, you would already be retired'}</small></div>
    ${boss}${line('💼', own ? 'What you earn' : 'Gross salary', q.g, z.g, '', 'Before tax, spread over 12 months')}${line('🧓', own ? 'Self-employed contribution' : 'Social Security: your part', q.ss, z.ss, '−', own ? 'You pay the whole contribution yourself, on the minimum base of your bracket' : 'Your part. The company’s part is above')}${line('🏛️', 'IRPF', q.tax, z.tax, '−', 'The tax on your salary. Average: ' + nf(q.tax / q.g * 100, 1) + '% of gross')}${q.plan || z.plan ? line('🐷', 'Pension plan', q.plan, z.plan, '−', '3% goes into your workplace plan: you will collect it when you retire') : ''}${q.rb || z.rb ? line('🤲', 'Basic income', q.rb, z.rb, '', 'Every adult gets it') : ''}
    <div class="lrow tot">${em('👛')}<span>Reaches your bank</span><b>${mes(q.net)}</b><small class="${Math.abs(q.net - z.net) < 6 ? 'muted' : q.net > z.net ? 'up' : 'dn'}">${Math.abs(q.net - z.net) < 6 ? '=' : sg(Math.round((q.net - z.net) / 12), 0) + ' €'}</small></div>${share}</section>`
    : `<section class="card"><h2>${em(G.retired ? '🏖️' : '🎒')} ${G.retired ? 'You no longer work' : cap(lifeSit(G.year))}</h2><p class="b">${G.retired ? 'You now live on your pension: ' + nf(j.nowPen) + ' € a month.' : q ? 'While you prepare for the civil service exam you have no salary.' : 'You will start working in ' + l.start + '.'}</p></section>`;
  const why = q && q.g ? E.LIFELAW.concat('presu').map(id => ({ id, d: q.net - (E.working(base({}), j.preR, G.birth, j.Y, id).rows.find(x => x.y === G.year) || q).net })).filter(x => Math.abs(x.d) >= 12).sort((a, b) => Math.abs(b.d) - Math.abs(a.d)) : [];
  const rest = q && z && q.g ? q.net - z.net - why.reduce((s, x) => s + x.d, 0) : 0;
  const wr = (i, t, d) => `<div class="lrow w3">${i}<span>${esc(t)}</span><b class="${d > 0 ? 'up' : 'dn'}">${sg(Math.round(d / 12), 0)} €/month</b></div>`;
  const can = lifeCan(), job = q && q.job, ch = [];
  if (can) { for (const v of ['emp', 'fun', 'aut']) if (v !== job) ch.push(['job:' + v, JOBN[v][0], v === 'fun' ? 'Try for the civil service' : v === 'emp' ? 'Look for a job in a company' : cNow && cNow.K > 0 ? 'Join your business' : 'Become self-employed', v === 'fun' ? 'You keep working while you study, 1 to 3 years' : v === 'emp' ? 'More pension than self-employed, with a risk of unemployment' + (cNow && cNow.K > 0 ? '. Your business goes on, with a manager' : '') : cNow && cNow.K > 0 ? 'You leave your job and run it yourself: your company grows 3 points more each year' : 'More risk and a lower pension, but it can go very well. You can set up your business this same turn']);
    for (const v of ['fp', 'uni']) if (N === 'eso' || (N === 'fp' && v === 'uni')) ch.push(['edu:' + v, EDUN[v][0], 'Study ' + (v === 'fp' ? 'FP' : 'a degree'), (v === 'fp' ? '2' : '4') + ' years on half days and half pay. After that you earn more']); }
  const ev = l.log.filter(e => e[0] <= G.year).map(e => [e[0], { start: '💼', opo: '📚', plaza: '🏛️', job: '🔁', est: '🎒', title: '🎓' }[e[1]], { start: 'You start working', opo: 'You prepare for the civil service exam', plaza: 'You get a civil service post', job: 'You now work ' + (JOBN[e[2]] || ['', '', ''])[2], est: 'You go back to studying', title: 'You finish ' + (e[2] === 'uni' ? 'your degree' : 'your vocational course') }[e[1]]]).concat(j.cash.kids.filter(b => b <= G.year).map(b => [b, '👶', 'A child is born']), myEv('home').filter(e => e.y < G.year).map(e => [e.y + 1, HOMEN[e.v][0], { fam: 'You move back in with your parents', hab: 'You rent a room' }[e.v] || (E.HOME[e.v].own ? 'You buy a flat:' : 'You rent a flat:') + (/3/.test(e.v) ? ' large' : ' small')]), j.cash.rows.filter(x => x.her && x.y <= G.year).map(x => [x.y, '📜', 'You inherit ' + eur(x.her) + (x.herTax >= 500 ? ' (' + eur(x.herTax) + ' in tax)' : '')]), j.cash.rows.filter(x => x.fine && x.y < G.year).map(x => [x.y, '🕵️', 'Inspection: you pay ' + eur(x.fine)]), myEv('p2').filter(e => e.y < G.year).map(e => [e.y + 1, '🏘️', e.v > 0 ? 'You buy a flat to let' : 'You sell a let flat']), j.cash.rows.filter(x => x.bet && x.y < G.year).map(x => [x.y, BETN[x.bet.v][0], cap(betSay(x.bet))]), myEv('mag').filter(e => e.y < G.year).map(e => [e.y + 1, '🏭', e.v > 0 ? 'You invest in your company' : 'You sell part of your company']), j.cash.rows.filter(x => x.forced && x.y <= G.year).map(x => [x.y, '🆘', x.forced === 'piso' ? 'You sell a flat because of debts' : x.forced === 'empresa' ? 'You lose your company because of debts' : x.forced === 'venta' ? 'You sell your home because of debts' : 'You move: you can’t make ends meet']), myEv('emp').filter(e => e.y < G.year).map(e => [e.y + 1, e.v > 0 ? '🤝' : '👋', e.v > 0 ? 'You hire one person' : 'You lay off one person'])).concat(l.rows.filter(x => x.st === 'paro').map(x => [x.y, '📦', 'One year unemployed'])).sort((a, b) => a[0] - b[0]);
  const kp = (e, t, v, d) => `<div ${tip(t, d, '')}>${em(e)}<b>${v}</b><span>${t}</span></div>`;
  return `<section class="card"><div class="row"><span class="av em">${G.av}</span><div><h2 style="font-size:28px">${esc(G.name)}, ${G.year - G.birth} years old</h2><span class="muted b">${em(EDUN[N][0])} ${lifeHas('edu') ? EDUN[N][2] : 'Studies not chosen yet'}${job ? ' · ' + em(JOBN[job][0]) + ' ' + cap(lifeSit(G.year)) : ''}</span></div></div>
    <div class="minis dark">${kp('👛', 'Net earnings', eur(l.got), 'All your salaries up to today, after tax and contributions. Without your votes: ' + eur(r.life.got))}${kp('🐷', 'Savings', eur(j.cash.sav), 'What you have left after all your spending, including investments. Without your votes: ' + eur(r.cash.sav))}${j.cash.K + j.cash.feq + j.cash.own > 0 ? kp('💎', 'Wealth', eur(j.cash.sav + j.cash.own + j.cash.feq + j.cash.K), 'Savings ' + eur(j.cash.sav) + ' · your home ' + eur(j.cash.own) + ' · let flats ' + eur(j.cash.feq) + ' · company ' + eur(j.cash.K)) : ''}${kp('🌈', 'Wellbeing', nf(cNow ? cNow.wb : 50) + ' / 100', 'What your money does for your life: home, children, treats and peace of mind. It does not count for the score')}${kp('🏛️', 'Income tax paid', eur(l.tax), 'Without your votes: ' + eur(r.life.tax))}${kp('🧓', 'Contributed', eur(l.ss), 'What you have paid into Social Security yourself. Without your votes: ' + eur(r.life.ss))}${kp('👶', 'Children', nf(j.cash.kids.filter(b => b <= G.year).length), 'How many fit depends on your home')}</div></section>
   ${slip}
   ${negHTML(j, q)}
   ${cashHTML(j, r)}
   ${rentaHTML(j, r)}
   ${spendHTML(j, q)}
   ${q && q.g ? `<section class="card"><h2>${em('🗳️')} Which votes change your salary</h2>${why.map(x => x.id === 'presu' ? wr(em('💰'), 'Taxes in your budget', x.d) : wr(ic(decIcon({ id: x.id })), D.OPT[x.id].ti, x.d)).join('')}${Math.abs(rest) >= 6 ? wr(em('📈'), 'How the economy does with your decisions', rest) : ''}${!why.length && Math.abs(rest) < 6 ? '<p class="muted b">None so far. You are mostly affected by proposals on taxes, contributions and wages.</p>' : ''}</section>` : ''}
   <section class="card"><h2>${em('📈')} Your net salary per month, all your life</h2>${lifeSvg(j, r)}<p class="small muted b" style="margin:6px 0 0">Yellow: your life; lighter, what is expected · grey: the same life without your votes · red: years unemployed</p></section>
   ${ch.length ? `<section class="card"><h2>${em('🔁')} Change your life</h2><p class="muted b" style="margin:4px 0 12px">One change per round. It starts next year.</p><div class="lch">${ch.map(c => `<button data-lch="${c[0]}">${em(c[1])}<b>${c[2]}</b><small>${c[3]}${c[0].startsWith('job:') ? '<br><b>' + jobCmp(j, c[0].slice(4)) + '</b>' : ''}</small></button>`).join('')}</div></section>` : !G.retired && lifeHas('job') && q ? `<section class="card"><h2>${em('🔁')} Change your life</h2><p class="muted b" style="margin:4px 0 0">${G.lifeY === G.year ? 'You have already made a change this round.' : l.opo || q.st === 'opo' ? 'First, the civil service exam: you are preparing for it now.' : q.st === 'est' ? 'First, finish your studies.' : 'You can do this when it is time to vote.'}</p></section>` : ''}
   ${ev.length ? `<section class="card"><h2>${em('🧵')} Your working life</h2><ol class="tl">${ev.map(x => `<li><b>${x[0]}</b><span class="em">${x[1]}</span><p>${x[2]}</p></li>`).join('')}</ol></section>` : ''}`;
}

// ----- País -----
const pyrSay = (yy, g) => { const s = (a, b) => g.slice(a, b).reduce((t, x) => t + x[0] + x[1], 0), T = s(0, 21), p = v => nf(v / T * 100) + ' out of 100'; return 'Population pyramid for ' + yy + '. Under 20: ' + p(s(0, 4)) + '. 20 to 64: ' + p(s(4, 13)) + '. 65 or over: ' + p(s(13, 21)); };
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
    const t = tip(`${i === myG ? '⭐ Your generation · ' : ''}${lab} years old · ${yy}`, `👨 ${nf(g[i][0] / 1000)} thousand men · 👩 ${nf(g[i][1] / 1000)} thousand women`, `Doing nothing: ${nf((gr[i][0] + gr[i][1]) / 1000)} thousand`);
    rows += `<div class="rw" ${t}><div class="m ${me}"><span style="width:${w(g[i][0])}"></span><span class="gh" style="width:${w(gr[i][0])}"></span></div><div class="age ${i >= ra ? 'ret' : ''}">${i === 20 ? '100+' : i * 5}</div><div class="w ${me}"><span style="width:${w(g[i][1])}"></span><span class="gh" style="width:${w(gr[i][1])}"></span></div></div>`;
  }
  const tot = r.H[yy - Y0].tot;
  return `<section class="card" id="pyrcard"><div class="row sb"><h2>${em('👥')} Population pyramid <span class="muted" style="font-size:18px">· ${nf(tot / 1e6, 1)} M</span></h2>
    <div class="legend"><span><i class="sw" style="background:var(--hombres)"></i>Men</span><span><i class="sw" style="background:var(--mujeres)"></i>Women</span><span><i class="sw" style="border:1.5px dashed var(--fantasma)"></i>Doing nothing</span></div></div>
    <div class="pyr" role="img" aria-label="${pyrSay(yy, g)}">${rows}</div>
    <div class="row" style="margin-top:12px"><button class="play em" data-act="pyrplay" ${tip('Play', 'Watch the country age year by year', '')}>${ui.playing ? '⏸️' : '▶️'}</button><b>${Y0}</b><input type="range" id="pyrY" min="${Y0}" max="${G.year}" value="${yy}" aria-label="Year of the pyramid" style="flex:1;min-width:180px"><b class="f" style="font-size:22px">${yy}</b>
    <span class="pill" style="background:var(--sol-bg)">${G.av} You · ${yy - G.birth} years old</span><span class="pill">🏖️ ${jubNow().R}+</span></div></section>`;
}
function balanzaSVG(h) {
  const inc = h.contrib + h.huchaUse, sp = h.penSpend; const ang = Math.max(-14, Math.min(14, (sp - inc) * 3.2));
  const rad = ang * Math.PI / 180, cx = 300, cy = 96, L = 210;
  const x1 = cx - L * Math.cos(rad), y1 = cy - L * Math.sin(rad), x2 = cx + L * Math.cos(rad), y2 = cy + L * Math.sin(rad);
  const tI = tip('Pension income', `Contributions ${nf(h.contrib, 1)}% of GDP${h.huchaUse > 0 ? ' + pot ' + nf(h.huchaUse, 2) : ''}`, nf(inc, 1) + '% of GDP');
  const tG = tip('Pension spending', `${nf(h.penCount / 1e6, 2)} M pensions · average ${nf(h.avgPen)} €/month`, nf(sp, 1) + '% of GDP');
  return `<svg class="bal" viewBox="0 0 600 310" style="width:100%;max-height:330px" role="img" aria-label="Scales: income ${nf(inc, 1)}% and spending ${nf(sp, 1)}% of GDP">
   <rect x="290" y="${cy}" width="20" height="176" rx="6" fill="var(--fantasma)"/><rect x="200" y="266" width="200" height="24" rx="12" fill="var(--fantasma)"/>
   <line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="var(--tinta)" stroke-width="14" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="17" fill="var(--sol)"/>
   <line x1="${x1}" y1="${y1}" x2="${x1}" y2="${y1 + 60}" stroke="var(--tinta)" stroke-width="3"/><line x1="${x2}" y1="${y2}" x2="${x2}" y2="${y2 + 60}" stroke="var(--tinta)" stroke-width="3"/>
   <g ${tI}><path d="M${x1 - 74} ${y1 + 60} h148 a74 50 0 0 1 -148 0z" fill="var(--sol)"/><text x="${x1}" y="${y1 + 96}" text-anchor="middle" font-family="Fredoka" font-size="30" font-weight="600" fill="#1E2A4A">${nf(inc, 1)}%</text><text x="${x1}" y="${y1 + 50}" text-anchor="middle" font-size="34" class="em">👷💶</text></g>
   <g ${tG}><path d="M${x2 - 74} ${y2 + 60} h148 a74 50 0 0 1 -148 0z" fill="var(--mal)"/><text x="${x2}" y="${y2 + 96}" text-anchor="middle" font-family="Fredoka" font-size="30" font-weight="600" fill="#fff">${nf(sp, 1)}%</text><text x="${x2}" y="${y2 + 50}" text-anchor="middle" font-size="34" class="em">👴👵</text></g>
   <text x="${x1}" y="${y1 - 22}" text-anchor="middle" font-size="21" font-weight="800" fill="var(--tinta)" font-family="Nunito">Income</text><text x="${x2}" y="${y2 - 22}" text-anchor="middle" font-size="21" font-weight="800" fill="var(--tinta)" font-family="Nunito">Spending</text></svg>`;
}
// Viviendas: cuántas hay para vivir, qué suma y qué resta este año, y cuántas faltan
function vivCard(h) {
  const v = h.viv, k = x => nf(Math.round(x)) + ' thousand', mx = Math.max(v.vivir, v.hog), f = h.falta, ley = v.aFuera;
  const it = (e, x, n, d) => Math.abs(x) < 0.5 ? '' : `<div class="vi" ${tip(n, d, (x > 0 ? '+' : '−') + k(Math.abs(x)) + ' homes')} data-e="${e}">${em(e)}<b class="${x > 0 ? 'up' : 'dn'}">${x > 0 ? '+' : '−'}${k(Math.abs(x))}</b><small>${n}</small></div>`;
  return `<section class="card viv"><div class="row sb"><h2>${em('🏠')} Homes</h2><span class="pill" ${tip('All the homes in the country', 'Includes occupied, empty, second and tourist homes', nf(v.tot / 1000, 1) + ' M')}>${nf(v.tot / 1000, 1)} million in total</span></div>
   <div class="vg"><div><span class="f vn">${nf(v.vivir / 1000, 2)} M</span><small>homes to live in</small></div>
   <div class="vb"><div ${tip('Homes to live in', 'All except empty, second homes (' + nf(v.vac / 1000, 1) + ' M) and tourist ones (' + k(v.tur) + ')', nf(v.vivir / 1000, 2) + ' M')}><i style="width:${v.vivir / mx * 100}%;background:var(--bien)"></i><span>Homes</span></div><div ${tip('Households that need a home', 'Also counts those who want to move out and can’t', nf(v.hog / 1000, 2) + ' M')}><i style="width:${v.hog / mx * 100}%;background:var(--mal)"></i><span>Households</span></div></div>
   <button class="vf ${f > 0 ? 'dn' : 'up'}" ${metTip('falta', ppl(Math.abs(f)))} data-act="sheet"><span class="f vn">${ppl(Math.abs(f))}</span><small>${f > 0 ? 'homes missing' : 'homes to spare'}</small></button></div>
   <div class="vr"><span class="muted b">This year</span>${it('🏗️', v.hecho, 'new', 'Finished homes. They rise with the housing budget and your laws')}${it('🔑', v.mov, 'empty ones now occupied', 'Empty or second homes that become main homes')}${it('🏚️', -v.viejas, 'old', 'Homes that fall apart or are knocked down. More and more, as those from 1960 to 1980 age')}${it('🧳', -v.aTur, v.aTur > 0 ? 'to tourist lets' : 'no longer tourist lets', 'There are now ' + k(v.tur) + ' tourist flats')}${it('📜', -ley, ley > 0 ? 'leave the rental market' : 'return to the rental market', 'Because of the laws you voted for')}</div></section>`;
}
function paisHTML(h) {
  const p = hAt(G.year - 4); const y = ui.pyrYear && ui.pyrYear <= G.year ? ui.pyrYear : G.year;
  const gap = h.penGap - h.huchaUse;
  const sem = (v, a, b, inv) => { const bad = inv ? v < a : v > b, mid = inv ? v < b : v > a; return bad ? 'red' : mid ? 'amb' : 'ok'; };
  const SC = { red: 'var(--mal)', amb: 'var(--aviso)', ok: 'var(--bien)' };
  const sys = [
    ['🤲', 'Care', nf(h.waitlist / 1000) + ' k waiting', sem(h.waitlist, 200000, 350000), 'waitlist', 'Older people waiting for care support'],
    ['⭐', 'Creditors', ['Red light', 'Amber light', 'Green light'][h.credib], ['red', 'amb', 'ok'][h.credib], 'deficit', 'Those who lend money to the country watch your deficit and debt'],
    ['⚖️', 'Inequality', 'Gini ' + nf(h.gini, 2), sem(h.gini, 0.31, 0.34), 'gini', 'How evenly wealth is shared'],
    ['🌳', 'Territory', nf(h.rural) + '% rural', sem(h.rural, 12, 14, true), null, 'People living in villages'],
    ['🕶️', 'Shadow', nf(h.shadow) + '% of GDP', sem(h.shadow, 14, 18), 'shadow', 'Work that pays no contributions'],
    ['🤖', 'Technology', 'Wages ' + nf(h.ws * 100) + '% GDP', sem(h.ws * 100, 45, 46.5, true), null, 'Share of wealth that goes to wages'],
    ['🌡️', 'Climate', '+' + nf(h.temp, 1) + ' °C', sem(h.temp, 1.7, 2.1), null, 'Global warming and its damage'],
  ];
  return `<div class="kpis">
   ${kpi('births', '👶', nf(h.births / 1000) + ' k', 'Births a year', h.births - p.births, true, `data-cnt="kb" data-v="${h.births}" data-f="k"`)}
   ${kpi('u', '👷', nf(h.u, 1) + '%', 'Unemployment', h.u - p.u, false, `data-cnt="ku" data-v="${h.u}" data-f="pct1"`)}
   ${h.fund > 0.5 ? kpi('debt', '🌱', nf(h.fund) + '%', 'Savings fund', h.fund - p.fund, true, `data-cnt="kf" data-v="${h.fund}" data-f="pct0"`) : kpi('debt', '🏦', nf(h.debt) + '%', 'Debt of GDP', h.debt - p.debt, false, `data-cnt="kd" data-v="${h.debt}" data-f="pct0"`)}
   ${kpi('hucha', '🐷', nf(h.hucha) + ' bn', 'Pot', h.hucha - p.hucha, true, '')}
   ${kpi('infl', '🛒', nf(h.infl, 1) + '%', 'Inflation', h.infl - p.infl, false, `data-cnt="ki" data-v="${h.infl}" data-f="pct1"`)}
   ${kpi('afil', '👥', nf(h.afil, 2), 'Contributors per pensioner', h.afil - p.afil, true, `data-cnt="ka" data-v="${h.afil}" data-f="2"`)}</div>
  ${vivCard(h)}
  <div class="split">${pyrCard(y)}
   <section class="card"><h2>${em('⚖️')} Pension scales</h2>${balanzaSVG(h)}
    <p class="row" style="justify-content:center;font-size:19px;margin:6px 0">${em(gap > 0 ? '📉' : '📈')} ${gap > 0 ? 'Missing' : 'Spare'} <b class="f ${gap > 0 ? 'dn' : 'up'}" style="font-size:26px">${nf(Math.abs(gap), 1)} pts of GDP = ${Meur(Math.abs(gap) * h.gdp / 100 / 1e6)}</b></p>
    <p style="text-align:center;margin:0"><span class="pill" style="background:var(--bien-bg);color:var(--bien)" ${metTip('hucha', Meur(h.hucha * 1000))}>${em('🐷')} Pot: ${h.huchaUse > 0 ? 'covers ' + nf(h.huchaUse, 2) + ' pts this year' : G.year < 2033 ? 'cannot be used yet' : 'unused'}</span></p></section></div>
  <div class="sys">${sys.map(s => `<button class="kpi" ${tip(s[1], s[5], s[2])} data-e="${s[0]}" ${s[4] ? `data-act="sheet" data-k="${s[4]}"` : ''}><span class="dot ${s[3]}" style="background:${SC[s[3]]}"></span>${em(s[0])}<span class="v">${s[1]}</span><span class="l">${s[2]}</span></button>`).join('')}</div>`;
}

// ----- Presupuesto -----
// [clave, emoji, nombre, qué pasa si subes, qué pasa si bajas, a quién perjudica bajarla (en impuestos, subirla)]
const BROWS = [
  ['pen', '👵', 'Pensions', 'All pensions rise, yours too', 'All pensions fall, yours too', 'P'],
  ['san', '🏥', 'Health', 'People live longer and mood improves', 'Waiting lists, shorter lives and worse mood', 'PW'],
  ['edu', '🎓', 'Education', 'More wealth in 10 or 15 years and happier young people', 'Not noticed at first; later the country is poorer', 'Y'],
  ['dep', '🤲', 'Long-term care', 'Fewer older people waiting for help', 'More waiting, and families who stop working to provide care', 'P'],
  ['par', '👷', 'Unemployment benefits', 'Those who lose their job live better; unemployment rises slightly', 'Less spending and slightly less unemployment, with angry workers', 'W'],
  ['viv', '🏠', 'Housing', 'More public homes: about 100,000 a year for each point of GDP', 'Less is built and more homes are missing', 'Y'],
  ['ayu', '👶', 'Family and poverty', 'Less poverty and a few more births', 'More poverty and young people worse off', 'Y'],
  ['car', '🛣️', 'Roads and trains', 'More jobs and wealth in about 5 years', 'Quick savings; then the country gets stuck', 'W'],
  ['cie', '🔬', 'Science, energy and business', 'More wealth in about 10 years', 'The country produces less over time', 'Y'],
  ['seg', '👮', 'Police, fire service and courts', 'People feel safer', 'Worse mood', 'PW'],
  ['def', '🛡️', 'Defence', 'Gives some protection against supply crises', 'Saves money, with a bit more risk abroad', ''],
  ['amb', '🌳', 'Environment', 'Less climate damage', 'More damage from heat, drought and floods', ''],
  ['adm', '🏛️', 'Administration and other', 'Laws and works are carried out better and there is less fraud', 'Saves money, but everything is carried out worse', ''],
];
const BNAME = Object.fromEntries(BROWS.map(r => [r[0], r[2]])); BNAME.imp = 'Taxes';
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
  render(); FX.sfx(moved ? 'coin' : 'alarm'); if (!moved) FX.toast(em('🪙') + ' Not enough to spare to raise another bar');
}
function budLim(k) { // hasta dónde deja mover la barra: rescate y grupos plantados
  const L = E.BUD[k], cur = budLast()[k] || 0, lk = lockedGroups().map(g => g.k).join(''); let lo = L.min, hi = budTopOf(k), why = '';
  const hurt = [...(k === 'imp' ? 'WY' : BROWS.find(r => r[0] === k)[5])].filter(c => lk.includes(c));
  if (hurt.length) { if (k === 'imp') hi = Math.min(hi, cur); else lo = Math.max(lo, cur); why = 'Harms ' + listTxt(GRP.filter(g => hurt.includes(g.k)).map(g => g.los)) + ', whose mood is at zero'; }
  if (inRescue() && k !== 'imp') { hi = Math.min(hi, 0); lo = Math.min(lo, hi); why = 'Country bailed out: spending cannot rise'; }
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
  return `<div class="btot"><div ${tip('Income', 'Taxes ' + nf(t.imp, 1) + ' · contributions ' + nf(t.cot, 1) + ' · other ' + nf(t.oth, 1) + (h.fundUse > 0.05 ? ' · fund ' + nf(h.fundUse, 1) : '') + ' (in % of GDP)', M_(t.i, h))}><b>${em('🪙')} Income</b><span class="f">${M_(t.i, h)}</span><i style="width:${t.i / mx * 100}%;background:var(--bien)"></i></div>
   <div ${tip('Spending', 'All items, interest and the laws voted for, minus forced cuts', nf(t.g, 1) + '% of GDP')}><b>${em('💸')} Spending</b><span class="f">${M_(t.g, h)}</span><i style="width:${t.g / mx * 100}%;background:var(--mal)"></i></div>
   <div class="gap ${gap > 0 ? 'dn' : 'up'}"><b>${gap > 0 ? 'Missing each year' : 'To spare each year'}</b><span class="f">${M_(Math.abs(gap), h)}</span><small>${nf(Math.abs(gap), 1)}% of GDP${gap > 0 ? (h.fund > 0 ? ' · comes out of the fund' : ' · goes to the debt') : (h.debt > 0 ? ' · lowers the debt' : ' · goes to the savings fund')}</small></div></div>${t.leak > 0.5 ? `<p class="small b" style="margin:10px 0 0">${em('🕳️')} With this much surplus another ${M_(t.leak, h)} a year is lost: less tax comes in and people demand lower taxes. If you spend it in the bars, it is not lost.</p>` : ''}${-gap > 0.05 && budOn() && !h.resc ? `<div class="left"><span>${em('🪙')} You can share out <b>${M_(-gap + t.leak, h)}</b> a year without ${h.debt > 0 ? 'raising the debt' : 'borrowing'}${h.debt > 100 ? '. With this much debt, it is wise to keep part of it' : ''}</span><button class="btn pri" data-act="budspread" ${tip('Share out the surplus', 'Raises all spending bars equally until this year’s surplus is used. You can then adjust them', '')}>Share out in the bars</button></div>` : ''}`;
}
function budRow(r, d, h) {
  const k = r[0], L = E.BUD[k], v = d[k] || 0, a = budAmt(k, v, h), lim = budLim(k), mx = budTopOf(k), rng = mx - L.min, on = budOn(), cur = budLast()[k] || 0;
  return `<div class="brow ${lim.why ? 'lk' : ''}" data-row="${k}"><span class="bi em">${r[1]}</span><div class="bn" ${tip(r[2], '▲ ' + r[3] + '. ▼ ' + r[4], lim.why ? '🔒 ' + lim.why : 'Today: ' + nf(a, 1) + '% of GDP')} data-e="${r[1]}"><b>${r[2]}${lim.why ? ' 🔒' : ''}</b><small data-ba="${k}">${M_(a, h)}</small></div>
   ${on ? `<button class="mo bst" data-bst="-5" aria-label="Lower ${r[2]}">−</button><button class="mo bst b2" data-bst="5" aria-label="Raise ${r[2]}">+</button>` : ''}<div class="bs"><i class="z" style="left:${-L.min / rng * 100}%"></i>${cur ? `<i class="z c" style="left:${(cur - L.min) / rng * 100}%"></i>` : ''}<input type="range" min="${L.min}" max="${mx}" step="5" value="${v}" data-bud="${k}" aria-label="${r[2]}: change in %" aria-valuetext="${budSay(k, v, a, h)}" ${on ? '' : 'disabled'} style="--p:${(v - L.min) / rng * 100}%;--z:${-L.min / rng * 100}%"></div>
   <span class="bp f ${budCls(k, v)}" data-bp="${k}">${v ? sg(v, 0) + '%' : '='}</span>${k === 'viv' ? casasRow(d) : ''}</div>`;
}
const budSay = (k, v, a, h) => (v ? sg(v, 0) + '%' : 'as usual') + ', ' + M_(a, h);
const budCls = (k, v) => !v ? 'muted' : (k === 'imp' ? v > 0 : v < 0) ? 'dn' : 'up';
function presuHTML(h) {
  const d = budDraft(), on = budOn();
  const fix = (e, n, v, t, c = '') => `<div class="brow fx ${c}" ${tip(n, t, nf(Math.abs(v), 1) + '% of GDP')} data-e="${e}"><span class="bi em">${e}</span><div class="bn"><b>${n}</b><small>${v < 0 ? '−' : ''}${M_(Math.abs(v), h)}</small></div><div class="fxb"><i style="width:${Math.min(100, Math.abs(v) / 20 * 100)}%"></i></div><span class="bp muted">🔒</span></div>`;
  const dp = x => Math.min(100, x / (E.DEFAULT_AT * 1.04) * 100);
  return `<section class="card"><div class="row sb"><h2>${em('💰')} Budget · ${CN()} · ${G.year}</h2><span class="pill">${on ? 'Move the bars and tap “Approve”' : G.phase === 'dilemma' ? 'First, the dilemma' : 'Just to look'}</span></div>
    <div id="btop">${budTop(d, h)}</div>
    <div class="dmet" ${tip('Debt: ' + nf(h.debt) + '% of GDP', 'At ' + nf(E.CUTS_ON) + '% forced cuts begin, at ' + nf(E.RESC_ON) + '% the bailout comes and at ' + nf(E.DEFAULT_AT) + '% the country goes bankrupt', 'Interest: ' + nf(h.i, 1) + '%')} data-e="🏦"><b>${em('🏦')} Debt ${nf(h.debt)}%</b><div class="dbar"><span style="width:${dp(h.debt)}%;background:${h.debt > E.RESC_ON ? 'var(--mal)' : h.debt > E.CUTS_ON ? 'var(--aviso)' : 'var(--bien)'}"></span>${[[E.CUTS_ON, '✂️', 'Cuts'], [E.RESC_ON, '🚨', 'Bailout'], [E.DEFAULT_AT, '💥', 'Bankrupt']].map(x => `<i style="left:${dp(x[0])}%"></i><em style="left:${dp(x[0])}%">${x[1]} ${nf(x[0])}</em>`).join('')}</div></div></section>
   ${on ? `<button class="mo vprev" data-act="verprev"><span>${em('🔮')}<small>See what changes</small></span></button>` : ''}
   ${h.fund > 0.5 ? `<div class="fundb" ${tip('Savings fund', 'With debt at zero, whatever is left over is saved and grows 3% a year on top of prices. If money runs short one year, it comes from here before borrowing', M_(h.fund, h))} data-e="🌱">${em('🌱')}<div><b>Savings fund: ${M_(h.fund, h)}</b><span>It is ${nf(h.fund)}% of GDP. This year it puts ${M_(h.fundUse, h)} into pensions. While there is a fund, the spending bars go further.</span></div></div>` : ''}
   ${h.resc ? `<div class="lockb">${em('🚨')}<div><b>The country is bailed out</b><span>Spending increases do not count and expensive laws run at half strength. Bring debt below ${nf(E.RESC_OFF)}% to decide again.</span></div></div>` : ''}
   ${modCard()}
   <section class="card"><h2 style="font-size:21px">${em('🪙')} Where the money comes from</h2><div class="bgrid one">${budRow(['imp', '🧾', 'Taxes', 'More money comes in, but it angers everyone, especially workers, and slows the economy', 'People are happier, but less money comes in', ''], d, h)}${fix('👷', 'Contributions', h.contrib + h.meiRev, 'What workers and companies pay for pensions. Changes with employment and your votes')}${h.fund > 0.5 ? fix('🌱', 'Savings fund', h.fundUse, 'Each year it puts 3% of what is saved into paying pensions. Saved so far: ' + M_(h.fund, h)) : ''}</div></section>
   <section class="card"><h2 style="font-size:21px">${em('💸')} What it is spent on</h2><div class="bgrid">${BROWS.map(r => budRow(r, d, h)).join('')}${fix('🏦', 'Interest on the debt', h.interest, 'Cannot be touched: it only falls if debt falls. Average interest: ' + nf(h.i, 1) + '%')}${fix('📜', 'Laws you voted for', h.laws, h.laws < 0 ? 'Your votes save money' : 'What your votes in Decide cost')}${h.aust > 0.05 ? fix('✂️', 'Forced cuts', -h.aust, 'With this much debt, all bars fall by themselves by about ' + nf(1.6 * h.aust) + '%', 'cut') : ''}</div>
    <p class="small muted" style="margin:12px 0 0">${window.INICIO[WORLD.me] && !'GBR USA CAN MEX CHL BRA MAR CHN IND JPN KOR AUS TUR'.includes(WORLD.me) || E.cty().es ? 'Starting point: the country’s real spending in 2024. <a href="https://ec.europa.eu/eurostat/databrowser/view/gov_10a_exp/default/table" target="_blank" rel="noopener">Eurostat</a>.' : 'Starting point: the country’s spending, approximate.'} The line marks “as usual”. Changes take 3 years to apply.</p></section>`;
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
  const rows = [['🏦', 'Debt', h => h.debt, 0, -1, '%'], ['✂️', 'Forced cuts', h => h.aust, 1, -1, ''], ['👷', 'Unemployment', h => h.u, 1, -1, '%'], ['📈', 'Wealth per person', pc, 1, 1, ' k€'], ['🏠', 'Homes missing', h => Math.max(0, h.falta / 1e6), 2, -1, ' M'], ['❤️', 'Life expectancy', e0, 1, 1, ''], ['🧓', 'Poverty among older people', h => h.poverty, 0, -1, '%'], ['👴', 'Mood of pensioners', h => h.moodP, 0, 1, ''], ['💼', 'Mood of workers', h => h.moodW, 0, 1, ''], ['🎒', 'Mood of the young', h => h.moodY, 0, 1, '']];
  if ([...p.a, ...p.b].some(x => x.fund > 0.5)) rows.splice(1, 0, ['🌱', 'Savings fund', h => h.fund, 0, 1, '%']);
  const cell = (r, i) => { const x = r[2](p.a[i]), y = r[2](p.b[i]); const same = nf(x, r[3]) === nf(y, r[3]); return `<b class="${same ? '' : (y - x) * r[4] > 0 ? 'up' : 'dn'}">${nf(y, r[3])}${r[5]}</b>`; };
  const dj = p.j1.total - p.j0.total, ds = p.s1 - p.s0; const resc = p.b.some(h => h.resc) && !p.a.some(h => h.resc);
  return `<section class="card prev bprev"><h2>${em('🔮')} ${dirty ? 'If you approve it' : 'If you change nothing'}</h2>
    <div class="btab"><span></span><span class="muted">${p.y4}</span><span class="muted">${p.y12}</span>${rows.map(r => `<span>${em(r[0])} ${r[1]}</span>${cell(r, 0)}${cell(r, 1)}`).join('')}</div>
    ${resc ? `<div class="alert bad">${em('🚨')} This budget leads to a bailout</div>` : ''}
    ${p.b[1].txUp > 1 ? `<div class="alert bad"><span style="flex:none">${em('😠')}</span><span>${p.b[1].both > 0.5 ? 'People pay more and get less: everyone gets angry' : 'People pay more tax: mood falls'}, and the economy slows down</span></div>` : ''}
    ${p.b[1].cut > 2.5 ? `<div class="alert bad"><span style="flex:none">${em('📢')}</span><span>Your cuts add up to ${nf(p.b[1].cut, 1)} points of GDP: unemployment at first and protests while they last</span></div>` : ''}
    ${dirty ? `<p class="small muted" style="margin:8px 0 0">In colour, what changes compared with touching nothing.</p>` : ''}</section>
   <section class="me-card"><h2 style="font-size:23px">${em('🏖️')} ${G.retired ? 'What you still have to collect' : 'Your retirement'}</h2><div class="big" style="font-size:36px">${eur(p.j1.total - (G.retired ? p.j1.got : 0))}</div>
    <div class="b" style="color:${Math.abs(dj) < 500 ? '#C9CEDD' : dj > 0 ? '#7FE0B0' : '#FF9A88'};font-size:18px">${Math.abs(dj) < 500 ? 'No change' : sg(Math.round(dj / 1000) * 1000, 0) + ' €'}</div>
    <div class="nota" ${tip('Your score', 'How much your score would change in 12 years', '')}><b>🏅 Score in ${p.y12}</b><b class="f" style="font-size:24px;color:${Math.abs(ds) < 0.1 ? '#C9CEDD' : ds > 0 ? '#7FE0B0' : '#FF9A88'}">${sg(ds, 1)} pts</b></div></section>
   ${on ? `<div class="bbtn"><button class="btn pri" data-act="budok" ${dirty ? '' : 'disabled'}>${em('✅')} Approve budget</button><button class="btn" data-act="budback" ${dirty ? '' : 'disabled'}>Undo</button><button class="btn" data-act="budzero">Everything as usual</button></div>` : ''}`;
}
// Casas que consigue la barra de vivienda dentro de 12 años, frente a dejarla como siempre
function budCasas(d) {
  const y = G.year + 12, go = v => E.run(base({ decisions: G.decisions, budget: budWith(Object.assign({}, d, { viv: v })), until: y, noCrisis: true })).H[y - Y0], b = go(d.viv || 0);
  return { y, n: d.viv ? Math.round((b.viv.vivir - go(0).viv.vivir) / 5) * 5000 : 0, falta: b.falta };
}
const casitas = n => { const k = Math.min(14, Math.max(n ? 1 : 0, Math.round(Math.abs(n) / 50000))); return Array(k).fill(`<i class="em">${n > 0 ? '🏠' : '🏚️'}</i>`).join(''); };
function casasRow(d) {
  const c = budCasas(d); ui.casas = c.n;
  return `<div class="cas" ${tip('Homes thanks to this bar', 'Difference compared with leaving it as usual. Each little house is about 50,000. Building takes time: the number is for ' + c.y, '')} data-e="🏠"><span class="cn f ${c.n > 0 ? 'up' : c.n < 0 ? 'dn' : 'muted'}" id="casN">${sg(c.n, 0)}</span><span class="b"> homes in <span id="casY">${c.y}</span></span><span class="ci" id="casI" aria-hidden="true">${casitas(c.n)}</span><small id="casF">${casasF(c)}</small></div>`;
}
const casasF = c => c.falta > 0 ? 'Missing would be ' + ppl(c.falta) : 'No homes would be missing any more';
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
  const p = document.querySelector(`[data-bp="${k}"]`); p.textContent = v ? sg(v, 0) + '%' : '='; p.className = 'bp f ' + budCls(k, v); el.setAttribute('aria-valuetext', budSay(k, v, budAmt(k, v, h), h));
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
  if (modNow()) return 'You already made the big reform in ' + modNow().year; if (!budOn() && G.phase !== 'crisis') return G.phase === 'dilemma' ? 'First, solve the dilemma' : 'It cannot be changed now';
  const bk = forced() ? [] : modCalm() ? lockedGroups() : blockers(m); if (bk.length) return 'Harms ' + listTxt(bk.map(g => g.los)) + ', whose mood is at zero';
  if (inRescue() && m.id !== 'mod_noc') return 'The country is bailed out: it cannot pay for this change'; return '';
}
function modProj(id) {
  const m = cache('mp', () => ({})); if (m[id]) return m[id];
  const j = id === modCur().id ? jubNow() : E.retirement(base({ decisions: [...G.decisions, modDec(id)] })), y1 = Math.min(G.year + 12, j.H.at(-1).y), y2 = Math.min(G.year + 40, j.H.at(-1).y);
  return m[id] = { j, y1, y2, a: j.H[y1 - Y0], b: j.H[y2 - Y0] };
}
function modCard() {
  const c = modCur(), n = modNow();
  return `<section class="card modc"><span class="em big">${c.em}</span><div><h2 style="font-size:21px">Pension model: ${c.ti}</h2><p>${n ? `You changed it in ${n.year}. The new model takes decades to arrive in full.` : 'It is the same as ever. You can switch it for another country’s, only once in the whole game.'}</p></div><button class="btn${n ? '' : ' pri'}" data-act="modelo">${n ? 'See the models' : 'Change the model'}</button></section>`;
}
function modeloHTML() {
  const c = modCur(), id = ui.ms || c.id, m = modOf(id), p = modProj(id), q = modProj(c.id), same = id === c.id, why = same ? '' : modWhy(m);
  const row = (e, n, f, d, good, un) => { const cell = (x, y) => `<b class="${same || nf(x, d) === nf(y, d) ? '' : (x - y) * good > 0 ? 'up' : 'dn'}">${nf(x, d)}${un}</b>`; return `<span>${em(e)} ${n}</span>${cell(f(p.a), f(q.a))}${cell(f(p.b), f(q.b))}`; };
  const dp = p.j.pen - q.j.pen;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="mh"><div class="modal"><div class="row sb"><h1 id="mh" style="font-size:32px">${em('🏛️')} The big reform</h1><button class="q" data-act="closemodal" aria-label="Close">✕</button></div>
   <p style="margin:6px 0 16px">Four ways to pay for pensions. Tap one to see where it came from, what happened and what it would do here. You can only change once.</p>
   ${modNow() ? '' : `<div class="modm ${modCalm() ? 'a' : 'g'}">${G.phase === 'crisis' ? em('🚨') + ' <b>In the middle of a crisis:</b> people understand it and get half as angry, but there is less money to pay for it.' : modCalm() ? em('😠') + ' <b>The problem is not visible yet:</b> if you change now, all three groups get angrier. In exchange, the model has more years to work.' : em('⚖️') + ' <b>Pensions don’t add up:</b> people can already see that change is needed.'}</div>`}
   <div class="mods" role="radiogroup" aria-label="Models">${D.MODELS.map(x => `<button class="mod" role="radio" aria-checked="${x.id === id}" data-mod="${x.id}"><span class="em">${x.em}</span><b>${x.ti}</b><small>${x.pa}${x.id === c.id ? ' · in force' : ''}</small></button>`).join('')}</div>
   <div class="modg"><div><h2>${m.ti} · ${m.pa}</h2><p style="font-size:18px">${m.x}</p>
     <h3>${em('🌱')} Why it was born: ${lo(m.why)}</h3><p>${m.or}</p>
     <h3>${em('🌍')} What really happened</h3><p>${m.re}${m.es ? ' ' + m.es : ''}</p>
     <p class="small muted">${m.src.map(s => `<a href="${s[1]}" target="_blank" rel="noopener">${s[0]}</a>`).join(' · ')}</p></div>
    <div class="modr"><h2 style="font-size:21px">${same ? 'If you go on as now' : 'If the country changes now'}</h2>
     ${m.ch ? `<ul>${m.ch.map(t => `<li class="${t[0] === '▲' ? 'up' : 'dn'}">${t}</li>`).join('')}</ul>` : ''}
     <div class="btab"><span></span><span class="muted">${p.y1}</span><span class="muted">${p.y2}</span>${row('🧓', 'Pension spending', h => h.penSpend, 1, -1, '%')}${row('👷', 'Contributions', h => h.contrib, 1, 1, '%')}${row('🏦', 'Debt', h => h.debt, 0, -1, '%')}${row('✂️', 'Forced cuts', h => h.aust, 1, -1, '')}${row('👵', 'Poverty among older people', h => h.poverty, 0, -1, '%')}</div>
     <div class="modp"><span>${em('🏖️')} Your first pension</span><b class="f">${nf(p.j.pen)} €</b><small>${G.retired ? 'You are already retired: your pension does not change model' : same ? 'a month' : `a month · <span class="${dp > 0 ? 'up' : 'dn'}">${sg(Math.round(dp), 0)} €</span>${p.j.privSup > 1 ? ` · ${nf(p.j.privSup)} € come from your savings` : ''}`}</small></div>
     <p class="small muted">Spending, contributions and debt, in % of GDP. Estimate by the game.</p>
     ${same ? '' : `<button class="btn pri" data-act="modok" ${why ? 'disabled' : ''}>${em('🏛️')} Approve the big reform</button>${why ? `<p class="small" style="margin:8px 0 0">${em('🔒')} ${why}</p>` : ''}`}</div></div></div></div>`;
}
function modApprove() {
  const m = modOf(ui.ms); if (!m || !m.ef || modWhy(m)) return;
  const cr = G.phase === 'crisis'; G.decisions.push(modDec(m.id)); C = {}; ui.modal = null; ui.ms = null; save(); FX.sfx('stamp'); if (cr) crisisEnd(); else render();
  FX.toast(em(m.em) + ' Big reform approved: ' + m.ti + '. It will take decades to arrive in full');
}
function budApprove() {
  if (!budOn() || !budDirty()) return; const d = budDraft(); G.budget = budWith(d); C = {}; ui.bud = null; save(); FX.sfx('stamp'); render();
  FX.toast(em('💰') + ' Budget approved: it shows little by little over 3 years');
}

// ----- Decidir -----
function decidirHTML(h) {
  if (G.phase !== 'topics') return `<section class="card"><h2>${em('🗳️')} Citizens’ vote</h2><p class="b">${G.phase === 'dilemma' ? 'First, the round’s dilemma.' : 'The round is over. Go on in the open window.'}</p></section>`;
  const d = D.DILEMMAS.find(x => x.id === G.dil); const dc = G.choice[G.dil];
  const tid = G.rt[G.ti]; const tp = D.TOPIC[tid];
  const stp = [`<span class="st done" ${tip('Dilemma solved', d.t, d.o[dc] ? d.o[dc].ti : '')}>${em('⚡')} Dilemma</span>`];
  G.rt.forEach((t, i) => { const c = D.CATS[D.TOPIC[t].cat]; stp.push(`<span class="ln ${i <= G.ti ? 'on' : ''}"></span><span class="st ${i < G.ti ? 'done' : i === G.ti ? 'now' : ''}" ${tip('Topic ' + (i + 1) + ': ' + c[0], D.TOPIC[t].t, i < G.ti ? 'Voted: ' + voteName(t) : '')}>${i < G.ti ? em('✅') : ic(c[1])} ${esc(c[0])}</span>`); });
  stp.push(`<span class="ln"></span><span class="st" ${tip('The Daily', 'Once you vote on the three topics, 4 years go by and the newspaper arrives', '')}>${em('📰')} ${nextYear()}</span>`);
  const opts = tp.o.filter(o => !(o.id === 'capitaliza' && modNow())).sort((a, b) => D.FAM[a.f].pos - D.FAM[b.f].pos);
  opts.push({ id: 'N:' + tid, f: 'N', ti: 'Leave it as is', de: tp.nt, ch: [['scales', '=', tp.nt, 0]], ex: ['n'], ef: [] });
  const fk = fresh('t' + G.round + '-' + G.ti);
  return `<div class="steps">${stp.join('')}</div>
   <section class="ask${fk}">${ic(D.CATS[tp.cat][1])}<div><small>CITIZENS’ VOTE · TOPIC ${G.ti + 1} OF ${G.rt.length} · ${esc(D.CATS[tp.cat][0].toUpperCase())}</small><h1>The parties ask you: ${esc(tp.t)}</h1><p>${subline(tid, h)}</p></div></section>
   ${lockBanner()}
   <div class="opts" role="radiogroup" aria-label="Proposals">${opts.map((o, i) => optCard(o, i, fk)).join('')}</div>
   <div class="split2">${marchaHTML()}<button class="mo vprev" data-act="verprev" ${ui.sel ? '' : 'disabled'}>${prevBtn()}</button><button class="vote" data-act="vote" ${ui.sel ? '' : 'disabled'}>${em('🗳️')}<span>Vote and go on<small>Your vote counts: 100% · ${G.ti + 1}/${G.rt.length}</small></span></button></div>`;
}
const prevBtn = () => { // móvil: resumen de lo que cambia, junto al botón de votar
  if (!ui.sel) return `<span>${em('👆')} Choose<small>a proposal</small></span>`;
  if (ui.sel.startsWith('N:')) return `<span>${em('⏸️')} Same<small>See details</small></span>`;
  const d = preview(ui.sel).ds, m = (d[0] + d[1]) / 2; return `<span><b class="${Math.abs(m) < 0.05 ? '' : m > 0 ? 'up' : 'dn'}">🏅 ${Math.abs(m) < 0.05 ? '=' : sg(m, 1)}</b><small>See what changes</small></span>`;
};
function lockBanner() {
  const L = lockedGroups(); const rb = inRescue() ? `<div class="lockb">${em('🚨')}<div><b>The country is bailed out</b><span>Debt is ${nf(hNow().debt)}% of GDP. You cannot approve anything that costs money until it falls below ${nf(E.RESC_OFF)}%. Look at the budget.</span></div><button class="btn" style="flex:none;white-space:nowrap;color:var(--tinta)" data-tab="presu">See budget</button></div>` : '';
  if (!L.length) return rb;
  return rb + `<div class="lockb">${em('🔒')}<div><b>${cap(listTxt(L.map(g => g.los)))} can’t take any more</b><span>Their mood has hit zero. You cannot vote for anything that harms them until it is back at ${FREE}.</span></div><span class="lg">${L.map(g => em(g.e) + '<b>' + nf(hNow()[g.m]) + '</b>').join('')}</span></div>`;
}
function voteName(t) { const v = G.votes.find(x => x.topic === t && x.year === G.year); if (!v) return ''; return v.opt.startsWith('N:') ? 'leave it' : D.OPT[v.opt].ti.toLowerCase(); }
function subline(tid, h) {
  const tp = D.TOPIC[tid];
  if (tp.cat === 'pen' || tid === 'como_pagar' || tid === 'mei') return `⚖️ Pension deficit: ${nf(h.penGap, 1)} pts of GDP = ${Meur(h.penGap * h.gdp / 100 / 1e6)} a year`;
  if (tp.cat === 'tra') return `👷 Unemployment: ${nf(h.u, 1)}% = ${ppl(h.u / 100 * h.L)} people`;
  if (tid === 'vivienda' || tid === 'alquiler') return `🏠 ${nf(h.viv.vivir / 1000, 1)} million homes to live in · ${h.falta > 0 ? 'missing ' + ppl(h.falta) : 'no homes missing'}`;
  if (tp.cat === 'fam') return `👶 Births: ${ppl(h.births)} a year · ${nf(h.icf, 2)} children per woman`;
  if (tp.cat === 'inm') return `🛬 Net migration: ${sg(h.mig, 0)} thousand people a year`;
  if (tp.cat === 'esc') return `🛒 Inflation: ${nf(h.infl, 1)}% · dependence on others: ${h.dep.map(x => nf(x, 1)).join(' · ')}`;
  if (tid === 'cuidados') return `🤲 Waiting list: ${ppl(h.waitlist)} people`;
  return `🏦 Public deficit: ${nf(h.deficit, 1)}% of GDP · debt ${nf(h.debt)}%`;
}
function knownHidden(oid) { const L = []; for (const k in G.disc) if (k.startsWith(oid + '@')) { const i = +k.split('#')[1]; const h = (D.OPT[oid].hid || [])[i]; if (h) L.push(h.t); } return [...new Set(L)]; }
function optCard(o, i, fk) {
  const F = o.f === 'N' ? { n: 'Leave it as is', c: '#B8BCC8', bg: '#F0F1F4' } : D.FAM[o.f]; const sel = ui.sel === o.id; const t = (o.ex || ['n'])[0]; const risk = { n: 1, g: 2, a: 2, i: 3 }[t];
  const lag = lagOf(o); const kh = o.id.startsWith('N:') ? [] : knownHidden(o.id); const on = inForce(o.id), bk = o.f === 'N' || on ? [] : blockers(o), rs = !on && !bk.length && o.f !== 'N' && rescued(o.id), co = o.f === 'N' || on ? 0 : costOf(o.id);
  return `<div class="opt${fk}${bk.length || on || rs ? ' locked' : ''}" role="radio" tabindex="0" aria-checked="${sel}" ${bk.length || on || rs ? 'aria-disabled="true"' : ''} data-sel="${o.id}" style="--c:${F.c};--bg:${F.bg};--i:${i}">
   <div class="hd"><span class="fam">${F.n}</span>${o.f !== 'N' ? `<button class="q" data-q="${o.id}" aria-label="What is it? ${esc(o.ti)}" aria-expanded="false">?</button>` : ''}</div>
   <h3>${esc(o.ti)}</h3><div class="efs">${chipsOf(o)}</div>
   ${on ? `<div class="lockt on" ${tip('Already in force', 'You approved it before and it still works', 'Repeating it adds nothing')} data-e="✅">${em('✅')} Already in force</div>` : ''}
   ${bk.length ? `<div class="lockt" ${tip('Blocked', 'Harms ' + listTxt(bk.map(g => g.los)) + ', whose mood is at zero', 'Unlocks when it is back at ' + FREE)} data-e="🔒">${em('🔒')} Harms ${listTxt(bk.map(g => g.los))}</div>` : ''}
   ${rs ? `<div class="lockt" ${tip('Country bailed out', 'It costs money and nobody lends us more', 'Unlocks when debt falls below ' + nf(E.RESC_OFF) + '%')} data-e="🚨">${em('🚨')} No money: country bailed out</div>` : ''}
   ${o.f === 'N' || on ? '' : `<div class="cost ${co > 0.02 ? 'dn' : co < -0.02 ? 'up' : ''}" ${tip(co > 0.02 ? 'What it costs' : co < -0.02 ? 'How much it improves the accounts' : 'Almost free', 'Yearly average over the next 12 years. Also counts changes in taxes and jobs', sg(co, 2) + ' pts of GDP')} data-e="💸">${co > 0.02 ? em('💸') + ' Costs ' + Meur(co * hNow().gdp / 100 / 1e6) + '/year' : co < -0.02 ? em('🪙') + ' Saves ' + Meur(-co * hNow().gdp / 100 / 1e6) + '/year' : em('🪙') + ' Hardly costs anything'}</div>`}
   ${kh.length ? `<div class="known" ${tip('Effect discovered', kh[0], 'You have already seen it happen in this game')}>${em('🔍')} ${esc(kh[0])}</div>` : o.f !== 'N' && topHid(o) ? `<div class="hidw" ${tip('What goes unsaid', 'It is not certain to happen. Tap ? to see what happened elsewhere', nf(topHid(o).p * 100) + '% probability in the game')} data-e="🕵️">${em('🕵️')} It may happen: ${esc(lo1(topHid(o).t))}</div>` : ''}
   <div class="ft"><span ${tip('Delay', 'Years until the full effect shows', lag ? lag + ' years' : 'immediate')} data-e="⏳">${em('⏳')} ${lag ? lag + ' year' + (lag > 1 ? 's' : '') : '—'}</span>
   <span class="risk" ${tip('Risk in carrying it out', 'Approving is not delivering: works and management fail more than a law', ['', 'Low', 'Medium', 'High'][risk])} data-e="🔨">${em('🔨')} ${o.f === 'N' ? '—' : '●'.repeat(risk)}</span>
   ${o.legal ? `<span ${tip('It may be challenged in court', 'It may clash with the Constitution or the EU. Every year it can be struck down', '12% a year')} data-e="🧑‍⚖️">${em('🧑‍⚖️')}</span>` : ''}</div></div>`;
}
const REALK = { corto: ['📉', 'It fell short', 'aviso'], bien: ['✅', 'It went as expected', 'bien'], mejor: ['🌟', 'It went better than expected', 'bien'], mixto: ['⚖️', 'Mixed result', 'gris'], caro: ['💸', 'It cost more than expected', 'mal'], marcha: ['⏳', 'No final result yet', 'gris'], sin: ['❔', 'No real case evaluated', 'gris'] };
const OCK = { m: ['📏', 'Measured'], d: ['⚖️', 'Disputed'], i: ['🧩', 'Only hints'], n: ['❔', 'No evidence'] };
// El efecto oculto de una propuesta (antes los malos; de ellos, el más probable), para avisar en la tarjeta
const topHid = o => (o.hid || []).slice().sort((a, b) => b.p + (b.s === '-') - a.p - (a.s === '-'))[0];
const realLinks = r => r.u.map((x, i) => `<a href="${esc(x)}" target="_blank" rel="noopener">${r.u.length > 1 ? 'Source ' + (i + 1) : 'Source'}</a>`).join(' · ');
function realHTML(oid) {
  const r = D.REAL[oid]; if (!r) return ''; const K = REALK[r.k];
  return `<section class="real ${K[2]}"><div class="row sb"><b>${em('🌍')} In real life</b><span class="rk">${em(K[0])} ${K[1]}</span></div>
   ${r.d ? `<div class="rd">${esc(r.d)}</div>` : ''}${r.a ? `<div><b>${/\d/.test(r.a) || ['recortes', 'regulariza', 'guarde'].includes(oid) ? 'Expected' : 'Aim'}:</b> ${esc(r.a)}</div>` : ''}<div>${r.a ? '<b>What happened:</b> ' : ''}${esc(r.r)}</div>
   ${r.o ? `<div class="ro ${r.o.n}"><b>${em('🕵️')} What went unsaid:</b> ${esc(r.o.t)}.${r.o.n === 'n' ? '' : ` <span class="ok">${em(OCK[r.o.n][0])} ${OCK[r.o.n][1]}</span>`}${r.o.u.length && r.o.u !== r.u ? ` <span class="small">${realLinks(r.o)}</span>` : ''}</div>` : ''}
   ${r.j ? `<div class="rj">${em('🎮')} In the game: ${esc(lo1(r.j))}</div>` : ''}${r.u.length ? `<div class="small">${realLinks(r)}</div>` : ''}</section>`;
}
function popHTML(oid) {
  const o = D.OPT[oid]; const p = preview(oid); const F = D.FAM[o.f];
  const rows = topMetrics(p.bz, p.lz, p.hzH, 3);
  const j0 = jubNow(); const dl = Math.min(p.jl.total, p.jh.total) - j0.total, dh = Math.max(p.jl.total, p.jh.total) - j0.total;
  const dpl = Math.min(p.jl.pen, p.jh.pen) - j0.pen, dph = Math.max(p.jl.pen, p.jh.pen) - j0.pen;
  const kh = knownHidden(oid);
  return `<div class="row"><span class="fam" style="--c:${F.c};--bg:${F.bg}">${F.n}</span><h3 style="font-size:22px">${esc(o.ti)}</h3><button class="q" data-act="closepop" aria-label="Close" style="margin-left:auto;width:36px;height:36px">✕</button></div>
   <p style="font-size:17px">${esc(o.x)}${!E.cty().es && / € | €\.|^€/.test(o.x) ? ' <small class="muted">(Example with figures from Spain)</small>' : ''}</p>
   <div class="num">${rows.length ? rows.map(r => `<span>${ic(MET[r.k].ic)} ${MET[r.k].n}: ${rangeCol(r.k, r.lo, r.hi, p.bz)} · in ${p.hz}</span>`).join('') : '<span>Small effect on the big figures</span>'}
   <span>${em('🏖️')} ${G.retired ? 'What you still have to collect' : 'Your retirement'}: ${toned(Math.abs(dh - dl) < 1000 ? sg(Math.round(dl / 1000) * 1000, 0) + ' €' : sg(Math.round(dl / 1000) * 1000, 0) + ' to ' + sg(Math.round(dh / 1000) * 1000, 0) + ' €', Math.round(dl / 1000), Math.round(dh / 1000))} in total (${sg(dpl, 0)} to ${sg(dph, 0)} €/month)</span>${lifeDelta(p, 1)}</div>
   ${kh.map(t => `<p class="known">${em('🔍')} Known effect: ${esc(t)}</p>`).join('')}
   <div>${em('👍')} ${esc(o.pro)}</div><div style="margin-top:6px">${em('👎')} ${esc(o.con)}</div>
   ${realHTML(oid)}
   ${D.CAL[oid] ? `<p class="small" style="margin-bottom:0">${em('📏')} <b>The fact:</b> ${esc(D.CAL[oid].t)} · <a href="${D.CAL[oid].u}" target="_blank" rel="noopener">See</a></p>` : ''}
   <p class="small muted" style="margin-bottom:0">${em('📜')} Origin: ${esc(o.or)} · <a href="${esc(o.url)}" target="_blank" rel="noopener">Source</a>${o.legal ? ' · 🧑‍⚖️ It may be challenged in court' : ''}</p>`;
}
function marchaHTML() {
  const eff = runNow().eff.filter(e => { const t = (e.opt.ex || ['n'])[0]; return t !== 'n' && G.year - e.dec.year <= lagOf(e.opt) + e.delay + 1; });
  if (!eff.length) return `<section class="card"><h2 style="font-size:20px">${em('🏗️')} Under way</h2><p class="muted b" style="margin:8px 0 0">There are no works or plans to carry out yet. Investments take years and may be delayed.</p></section>`;
  return `<section class="card"><h2 style="font-size:20px">${em('🏗️')} Under way · ${eff.length}</h2><div class="bars">${eff.slice(0, 4).map(e => {
    const tot = Math.max(1, lagOf(e.opt)); const el = Math.min(1, (G.year - e.dec.year) / tot); const real = Math.min(1, Math.max(0, (G.year - e.dec.year - e.delay) / tot)) * (e.ex || 0.8);
    const st = e.delay ? `🐌 Delay: ${e.delay} yr${e.delay > 1 ? 's' : ''}` : (e.ex || 1) < 0.7 ? `⚠️ ${nf((e.ex || 0) * 100)}% carried out` : '✅ As planned';
    const col = e.delay || (e.ex || 1) < 0.7 ? 'var(--aviso)' : 'var(--bien)';
    return `<div ${tip(e.opt.ti, 'The black line shows where it should be; the bar, what has really been done', nf(real * 100) + '% done')}><b>${esc(e.opt.ti)} (${e.dec.year})</b><div class="bar"><span style="width:${real * 100}%;background-color:${col}"></span><em style="left:${el * 100}%"></em></div><small style="color:${col};font-weight:800">${st}</small></div>`;
  }).join('')}</div></section>`;
}

// ----- Gráficos -----
const CHARTS = [['poblacion', '👥', 'Population'], ['pensiones', '⚖️', 'Pensions'], ['deuda', '🏦', 'Debt'], ['animo', '🙂', 'Mood'], ['nacimientos', '👶', 'Births'], ['inflacion', '🛒', 'Inflation'], ['vivienda', '🏠', 'Housing'], ['dependencias', '🛡️', 'Dependencies']];
const CK = { poblacion: 'tot', pensiones: 'penGap', deuda: 'debt', animo: 'clima', nacimientos: 'births', inflacion: 'infl', vivienda: 'falta', dependencias: null };
function graficosHTML() {
  const k = CK[ui.chart];
  let why = '';
  if (k && G.year > Y0) {
    const ex = explain(k, Y0, G.year); const mx = Math.max(...ex.parts.map(p => Math.abs(p.v)), 1e-9);
    why = `<section class="card"><h2>${em('🔍')} ${ex.total >= 0 ? `Why it goes up: ${lo(MET[k].n)}` : `Why it goes down: ${lo(MET[k].n)}`}</h2><p class="muted b" style="margin:6px 0 0">${Y0} → ${G.year}: <b class="${ex.total * MET[k].g > 0 ? 'up' : 'dn'}">${fmtDelta(k, ex.total)}</b></p>
     <div class="contrib">${ex.parts.map(p => { const good = p.v * (MET[k].g || 1) > 0; const w = Math.abs(p.v) / mx * 50; return `${ic(p.ic)}<span ${tip(p.l, good ? 'It has helped' : 'It has made the figure worse', partTxt(k, p))}>${esc(p.l)}</span><b class="${good ? 'up' : 'dn'}">${partTxt(k, p).replace(p.fz ? '' : MET[k].u, '')}</b><div class="cb"><em></em><span style="${p.v >= 0 ? 'left:50%' : 'right:50%'};width:${w}%;background:${good ? 'var(--bien)' : 'var(--mal)'}"></span></div>`; }).join('')}</div></section>`;
  } else if (k) why = `<section class="card"><h2>${em('🔍')} Why does it change?</h2><p class="muted b">Play the first round and you will see here what is due to your decisions, the world and the trend.</p></section>`;
  return `<div class="chips">${CHARTS.map(c => `<button class="chip ${ui.chart === c[0] ? 'now' : ''}" data-chart="${c[0]}">${em(c[1])} ${c[2]}</button>`).join('')}</div>
   <section class="card"><svg id="chart" class="chart" role="img" aria-label="Chart of ${ui.chart}"></svg><div id="charttb" class="sr"></div><div id="chartev" class="row small muted b" style="margin-top:8px"></div></section>
   <div class="split2">${why}${propuestasHTML()}</div>`;
}
function propuestasHTML() {
  const L = G.balances;
  return `<section class="card"><h2>${em('📋')} My proposals</h2>${L.length ? L.map((b, i) => { const o = D.OPT[b.id]; const F = D.FAM[o.f];
    const st = b.data ? b.data.stamp : ['⏳ Results in ' + b.due, 'var(--suave)'];
    return `<button class="mp" ${b.data ? `data-bal="${i}"` : ''} ${tip(o.ti, F.n + ' · voted in ' + b.year, b.data ? 'Tap to see the results' : 'It is too soon to judge')}><span class="row" style="gap:8px"><i style="width:12px;height:12px;border-radius:50%;background:${F.c};display:inline-block"></i><b>${esc(o.ti)} (${b.year})</b></span><b style="color:${st[1]}">${st[0]}</b></button>`; }).join('') : '<p class="muted b">When you vote for proposals they will appear here with their results.</p>'}</section>`;
}
function drawChart() {
  const svg = $('#chart'); if (!svg) return;
  const S = { poblacion: [['Population (M)', h => h.tot / 1e6, '#0072B2']], pensiones: [['Spending', h => h.penSpend, '#E0533D'], ['Income', h => h.contrib, '#F5B700']], deuda: [['Debt % GDP', h => h.debt, '#1E2A4A']],
    animo: [['Pensioners', h => h.moodP, '#7E6BB5'], ['Workers', h => h.moodW, '#0072B2'], ['Young people', h => h.moodY, '#D55E00'], ['Social mood', h => h.clima, '#F5B700']],
    nacimientos: [['Births (k)', h => h.births / 1000, '#2E9E6A'], ['Deaths (k)', h => h.deaths / 1000, '#E0533D']],
    inflacion: [['IPC', h => h.infl, '#E0533D'], ['Pension rise', h => h.infl + (h.rv - 1) * 100, '#F5B700'], ['Pay rise', h => h.infl + h.realWageG * 100, '#0072B2']],
    vivienda: [['Homes (M)', h => h.viv.vivir / 1000, '#2E9E6A'], ['Households (M)', h => h.viv.hog / 1000, '#E0533D']],
    dependencias: [['Energy', h => h.dep[0], '#E0533D'], ['Food', h => h.dep[1], '#F28C28'], ['Trade', h => h.dep[2], '#7E6BB5'], ['Supplies', h => h.dep[3], '#2F7F8C'], ['Rates', h => h.dep[4], '#1E2A4A']] }[ui.chart];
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
  let o = `<rect x="${X(G.year)}" y="${pt}" width="${X(x1) - X(G.year)}" height="${Ht - pt - pb}" fill="var(--sup2)" rx="8"/><text x="${(X(G.year) + X(x1)) / 2}" y="${(pt + Ht - pb) / 2}" text-anchor="middle" style="font-size:22px;font-family:Fredoka;fill:var(--fantasma)">${G.dead ? '' : '🔮 Future still to play'}</text>`;
  for (let i = 0; i <= 4; i++) { const v = mn + (hi - mn) * i / 4; o += `<line x1="${pl}" x2="${Wd - pr}" y1="${Yv(v)}" y2="${Yv(v)}" stroke="var(--linea)"/><text x="${pl - 10}" y="${Yv(v) + 5}" text-anchor="end">${nf(v, hi - mn < 5 ? 1 : 0)}</text>`; }
  for (let y = x0; y <= x1; y += mb ? 20 : 10) o += `<text x="${X(y)}" y="${Ht - pb + 26}" text-anchor="middle">${y}</text>`;
  if (ghost) { let d = ''; for (let y = x0; y <= x1; y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Yv(ghost[1](rf[y - Y0])).toFixed(1); o += `<path d="${d}" fill="none" stroke="var(--suave)" stroke-width="3" stroke-dasharray="8 7"/>`; }
  if (ghost && G.year < x1) { let d = ''; for (let y = G.year; y <= Math.min(x1, pj.length + Y0 - 1); y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Yv(S[0][1](pj[y - Y0])).toFixed(1); o += `<path d="${d}" fill="none" stroke="${S[0][2]}" stroke-width="2.5" stroke-dasharray="2 6" opacity=".8"/>`; }
  S.forEach(s => { let d = ''; for (let y = x0; y <= G.year; y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Yv(s[1](now[y - Y0])).toFixed(1); const lv = s[1](now[G.year - Y0]); o += `<path class="ln" d="${d}" fill="none" stroke="${s[2]}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="${X(G.year)}" cy="${Yv(lv)}" r="7" fill="${s[2]}"/><text x="${X(G.year) + 12}" y="${Yv(lv) + 6}" style="fill:${s[2]};font-family:Fredoka;font-size:19px">${nf(lv, 1)}</text>`; });
  o += `<g transform="translate(${mb ? 12 : pl},20)">${S.map((s, i) => `<rect x="${lg(i)[0]}" y="${lg(i)[1] - 8}" width="22" height="6" rx="3" fill="${s[2]}"/><text x="${lg(i)[0] + 28}" y="${lg(i)[1]}" style="fill:var(--tinta)">${s[0]}</text>`).join('')}${ghost ? `<line x1="${lg(ny - 1)[0]}" x2="${lg(ny - 1)[0] + 22}" y1="${lg(ny - 1)[1] - 5}" y2="${lg(ny - 1)[1] - 5}" stroke="var(--suave)" stroke-width="3" stroke-dasharray="5 4"/><text x="${lg(ny - 1)[0] + 28}" y="${lg(ny - 1)[1]}" style="fill:var(--tinta)">Doing nothing</text>` : ''}</g>`;
  svg.setAttribute('aria-label', 'Chart of ' + lo(CHARTS.find(c => c[0] === ui.chart)[2]) + '. ' + S.map(s => `${s[0]}: ${nf(s[1](now[0]), 1)} in ${Y0} and ${nf(s[1](now[G.year - Y0]), 1)} in ${G.year}`).join('. ') + (ghost ? `. Doing nothing, ${lo(ghost[0])}: ${nf(ghost[1](rf[G.year - Y0]), 1)} in ${G.year}` : ''));
  { const ys = []; for (let y = x0; y <= G.year; y += 4) ys.push(y); const tb = $('#charttb'); if (tb) tb.innerHTML = `<table><caption>Chart data, every four years</caption><tr><th>Year</th>${S.map(s => `<th>${s[0]}</th>`).join('')}${ghost ? '<th>Doing nothing</th>' : ''}</tr>${ys.map(y => `<tr><th>${y}</th>${S.map(s => `<td>${nf(s[1](now[y - Y0]), 1)}</td>`).join('')}${ghost ? `<td>${nf(ghost[1](rf[y - Y0]), 1)}</td>` : ''}</tr>`).join('')}</table>`; }
  const evs = []; for (let y = x0; y <= G.year; y++) { for (const s of W[y].shocks) evs.push([y, D.SHM[s]]); for (const e of W[y].events) evs.push([y, D.EVM[e]]); }
  o += `<g class="xh" id="xh" style="display:none"><line id="xhl" y1="${pt}" y2="${Ht - pb}" stroke="var(--tinta)" stroke-width="1.5" stroke-dasharray="3 3"/><g id="xhd"></g><rect id="xhb" rx="10" fill="#1E2A4A" opacity=".95"/><text id="xht" style="fill:#fff;font-size:14px"></text></g><rect id="xhz" x="${pl}" y="${pt}" width="${Wd - pl - pr}" height="${Ht - pt - pb}" fill="transparent"/>`;
  { const yr = jubNow().Y; if (yr <= x1) o += `<line x1="${X(yr)}" x2="${X(yr)}" y1="${pt}" y2="${Ht - pb}" stroke="var(--sol)" stroke-width="2" stroke-dasharray="4 5" pointer-events="none"/><text x="${X(yr)}" y="${pt - 4}" text-anchor="middle" class="em" style="font-size:22px;cursor:help" data-tip="${esc(yr + ' · Your retirement|The game goes on afterwards|')}">🏖️</text>`; }
  evs.forEach(([y, s]) => { o += `<text x="${X(y)}" y="${Ht - pb + 4}" text-anchor="middle" style="font-size:20px;cursor:help" class="em" data-tip="${esc(y + ' · ' + s.t + '|Shock or surprise that moved the figures|')}">${FX.EMO[s.ic] || '⚠️'}</text>`; });
  svg.setAttribute('viewBox', `0 0 ${Wd} ${Ht}`); svg.innerHTML = o;
  svg.querySelectorAll('path.ln').forEach(p => { const L = p.getTotalLength(); p.style.strokeDasharray = L; p.style.strokeDashoffset = L; p.animate([{ strokeDashoffset: L }, { strokeDashoffset: 0 }], { duration: 1100, easing: 'cubic-bezier(.3,.7,.4,1)', fill: 'forwards' }); });
  const ev = $('#chartev'); if (ev) ev.innerHTML = evs.slice(-4).map(([y, s]) => `<span class="pill">${ic(s.ic)} ${y} · ${esc(s.t)}</span>`).join('');
  // Cruz interactiva al pasar el ratón
  const z = $('#xhz');
  z.addEventListener('mousemove', e => {
    const r = svg.getBoundingClientRect(); const vx = (e.clientX - r.left) / r.width * Wd;
    const y = Math.max(x0, Math.min(x1, Math.round(x0 + (vx - pl) / (Wd - pl - pr) * (x1 - x0))));
    $('#xh').style.display = ''; $('#xhl').setAttribute('x1', X(y)); $('#xhl').setAttribute('x2', X(y));
    const past = y <= G.year; const lines = [`${y}${past ? '' : ' · forecast'}`];
    let dots = '';
    S.forEach(s => { const h = past ? now[y - Y0] : (ghost && s === S[0] ? pj[y - Y0] : null); if (!h) return; const v = s[1](h); dots += `<circle cx="${X(y)}" cy="${Yv(v)}" r="6" fill="${s[2]}" stroke="#fff" stroke-width="2"/>`; lines.push(`● ${s[0]}: ${nf(v, 1)}`); });
    if (ghost && rf[y - Y0]) lines.push(`┄ Doing nothing: ${nf(ghost[1](rf[y - Y0]), 1)}`);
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
  const lvl = d => d <= 0.8 ? 'low' : d >= 1.2 ? 'high' : 'medium';
  const cards = [['🛢️', 'Oil and gas', nf(w.oil), w.oil - p.oil, h.dep[0], 'World price of energy (100 = normal)'], ['🌾', 'Food', nf(w.food), w.food - p.food, h.dep[1], 'World price of food (100 = normal)'], ['🚢', 'World trade', nf(w.trade), w.trade - p.trade, h.dep[2], 'How much the world trades (100 = normal)'], ['📦', 'Supplies', w.supply < 0.6 ? 'Normal' : w.supply < 1.4 ? 'Strain' : 'Broken', w.supply - p.supply, h.dep[3], 'Chips, parts and shipping'], ['💶', 'Interest rates', nf(w.ecb, 1) + '%', w.ecb - p.ecb, h.dep[4], 'The price of money set by the central bank']];
  const news = []; for (let y = G.year; y >= Y0 && news.length < 6; y--) { for (const s of W[y].shocks) news.push((FX.EMO[D.SHM[s].ic] || '🌍') + ' ' + y + ': ' + D.SHM[s].t); for (const e of W[y].events) news.push((FX.EMO[D.EVM[e].ic] || '📰') + ' ' + y + ': ' + D.EVM[e].t); }
  news.push(`💶 The central bank sets rates at ${nf(w.ecb, 2)}%`, `🛢️ Oil and gas: index ${nf(w.oil)}`, `🌾 Food: index ${nf(w.food)}`);
  const parts = [['🎯', 'Target', 2, '#B8BCC8'], ['🛢️', 'Energy', h.iE, '#E0533D'], ['🌾', 'Food', h.iF, '#F28C28'], ['🚢', 'Trade', h.iT, '#7E6BB5'], ['📦', 'Supplies', h.iS, '#2F7F8C'], ['🏠', 'Domestic', h.iI, '#1E2A4A']];
  const worst = cards.map((c, i) => [c, c[4] * Math.max(0, i === 2 ? -c[3] : c[3])]).sort((a, b) => b[1] - a[1])[0];
  const who = [['👴', 'Pensioners', (h.rv - 1) * 100], ['💼', 'Workers', h.realWageG * 100], ['🎒', 'Young people', h.realWageG * 100 - 0.3 - Math.max(0, h.infl - 3) * 0.2]];
  const esc0 = D.TOPICS.filter(t => t.cat === 'esc').flatMap(t => t.o.filter(o => o.ef.some(f => f[0].startsWith('dep') && f[1] < 0))).slice(0, 6);
  return `<div class="ticker" aria-label="Breaking"><span class="lb">🔴 Breaking</span><div class="mv">${[...news, ...news].map(n => `<span>${esc(n)}</span>`).join('<span>·</span>')}</div></div>
   <h1 style="font-size:32px">${em('🌍')} You don’t control the world. You do control your shield.</h1>
   <div class="world">${cards.map((c, i) => { const up = c[3] > 0.01, dn = c[3] < -0.01; const bad = i === 2 ? dn : up; const sg5 = segs(c[4]); return `<div class="kpi${fresh('w' + i)}" style="--i:${i}" ${tip(c[1], c[5], 'Long-term care ' + nf(c[4], 1) + ' · shield ' + sg5 + '/5')} data-e="${c[0]}"><div class="row sb">${em(c[0])}<b class="${bad ? 'dn' : up || dn ? 'up' : 'muted'}" style="font-size:20px">${up ? '▲' : dn ? '▼' : '='}</b></div><b style="font-size:18px">${c[1]}</b><span class="v">${c[2]}</span><hr style="border:0;border-top:1px dashed var(--linea);width:100%"><span class="l">Your shield</span><div class="seg">${em('🛡️')}${Array.from({ length: 5 }, (_, k) => `<span style="${k < sg5 ? `background:${c[4] >= 1.2 ? 'var(--mal)' : c[4] <= 0.8 ? 'var(--bien)' : 'var(--aviso)'}` : ''}"></span>`).join('')}</div><small class="b" style="color:${c[4] >= 1.2 ? 'var(--mal)' : 'light-dark(#B5520B,#FFB26B)'}">Dependence ${nf(c[4], 1)} · ${lvl(c[4])}</small></div>`; }).join('')}</div>
   <div class="split2"><section class="card"><div class="row sb"><h2>${em('🛒')} Where does inflation come from?</h2><b class="f" style="font-size:34px">${nf(h.infl, 1)}%</b></div>
    <div class="stack">${parts.filter(x => x[2] > 0.05).map(x => `<span style="flex:${x[2]};background:${x[3]}" ${tip(x[1], 'Points of inflation that come from here', nf(x[2], 1) + ' pts')} data-e="${x[0]}">${x[2] > 0.4 ? em(x[0]) : ''}</span>`).join('')}</div>
    <div class="legend" style="margin-top:12px">${parts.map(x => `<span><i class="sw" style="background:${x[3]}"></i>${x[1]} ${sg(x[2], 1).replace('+', '')}</span>`).join('')}</div>
    ${worst[1] > 2 ? `<div class="alert bad">${em('🛡️')} Weak shield in ${lo(worst[0][1])}: dependence ${nf(worst[0][4], 1)}. This blow costs you inflation and jobs.</div>` : `<div class="alert good">${em('🛡️')} No serious blow from abroad this year.</div>`}</section>
   <section class="card"><h2>${em('💸')} Who pays for it?</h2>${who.map(w => `<div class="row sb" style="font-size:19px;margin-top:14px" ${tip(w[1], 'Change in buying power this year: how much more (or less) they can buy', sg(w[2], 1) + '%')}><span class="row">${em(w[0])} <b>${w[1]}</b></span><b class="${w[2] < -0.05 ? 'dn' : w[2] > 0.05 ? 'up' : 'muted'}">${w[2] < -0.05 ? '▼' : w[2] > 0.05 ? '▲' : '='} ${nf(Math.abs(w[2]), 1)}%</b></div>`).join('')}<p class="muted b">Buying power this year</p></section></div>
   <section class="card"><h2>${em('🛡️')} Strengthen a shield</h2><p class="muted b" style="margin:4px 0 8px">Proposals that may come up in Decide</p><div class="split2" style="gap:10px">${esc0.map(o => `<div class="row sb" style="background:var(--sup2);border-radius:14px;padding:12px 16px" ${tip(o.ti, o.x, D.FAM[o.f].n)}><b>${esc(o.ti)}</b><span class="fam" style="--c:${D.FAM[o.f].c};--bg:${D.FAM[o.f].bg}">${D.FAM[o.f].n}</span></div>`).join('')}</div></section>`;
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
const RKT = ['tot', '🏆', 'Overall score', ' / 100', 0, 0, 100, 'The average of the other sections, all with the same weight'];
const rkV = (p, v) => p[0] === 'ener' && v < 0 ? 'Sells' : nf(v, p[4]) + p[3];
const ord = n => LANG === 'es' ? n + '.ª' : LANG === 'fr' ? n + (n === 1 ? 're' : 'e') : LANG === 'de' ? 'Platz ' + n : n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const mvt = (a, b) => a === b ? '<span class="muted">=</span>' : a > b ? `<span class="up">▲ ${a - b}</span>` : `<span class="dn">▼ ${b - a}</span>`;
function rankingHTML() {
  const A = rkAll(), Y = G.year, n = Object.keys(WORLD.C).length, e0 = rkEs(Y0), e1 = rkEs(Y), T = [RKT, ...WORLD.P], sel = T.find(p => p[0] === ui.rk) || RKT;
  const p0 = rkPos('tot', Y0), p1 = rkPos('tot'), pr = rkPos('tot', Y, true), first = Y === Y0;
  const L = WORLD.rank(A, e1, Y, sel[0]), L0 = WORLD.rank(A, e0, Y0, sel[0]);
  const ev = Object.keys(A).flatMap(id => A[id].ev.filter(e => e[0] <= Y && e[0] > Y - 9).map(e => [e[0], id, e[1]])).sort((a, b) => b[0] - a[0]).slice(0, 7);
  return `<h1 style="font-size:32px">${em('🏆')} ${CN()} in the world</h1>${CLA ? `<button class="btn jugb" data-act="jug">${em('🌍')} Player leaderboard</button>` : ''}
  <section class="rkh"><div class="big">${ord(p1)}<small> of ${n}</small></div><div><div class="tri">
   <div ${tip('In ' + Y0, 'The position in which you receive the country, with real data', '')}><small>You started</small><b>${ord(p0)}</b></div>
   <div ${tip('Without your votes', 'The position the country would have this year if you had changed nothing', '')}><small>Without your votes</small><b>${ord(pr)}</b></div>
   <div ${tip('Overall score', RKT[7], '')}><small>Score</small><b>${nf(e1.tot)} / 100</b></div></div>
   <p class="b" style="margin:12px 0 0;font-size:17px">${first ? 'This is how you receive the country. Come back each round to see if it rises or falls.' : p1 < p0 ? 'The country has gone up ' + (p0 - p1) + (p0 - p1 === 1 ? ' place' : ' places') + ' since ' + Y0 + '.' : p1 > p0 ? 'The country has gone down ' + (p1 - p0) + (p1 - p0 === 1 ? ' place' : ' places') + ' since ' + Y0 + '.' : 'The country is in the same position as in ' + Y0 + '.'}${first || p1 === pr ? '' : p1 < pr ? ' Your votes leave it better than doing nothing.' : ' Without your votes it would be better.'}</p></div></section>
  <div class="split" style="grid-template-columns:1fr 1.1fr"><section class="card"><h2>${em('📋')} By section</h2><p class="muted b" style="margin:4px 0 8px">Tap one to see every country</p>
   ${T.map(p => { const a = rkPos(p[0], Y0), b = rkPos(p[0]); return `<button class="rkp" data-rk="${p[0]}" aria-pressed="${p === sel}" ${tip(p[2], p[7], '')}>${em(p[1])}<span><b>${p[2]}</b><small>${first ? rkV(p, e1[p[0]]) : rkV(p, e0[p[0]]) + ' → ' + rkV(p, e1[p[0]])}</small></span><span class="ps">${ord(b)}</span><span class="mv">${first ? '' : mvt(a, b)}</span></button>`; }).join('')}</section>
   <section class="card"><h2>${em(sel[1])} ${sel[2]} in ${Y}</h2><p class="muted b" style="margin:4px 0 8px">${sel[7]}</p>
   ${L.map(x => { const o = L0.find(q => q.id === x.id), s = sel === RKT ? x.v : WORLD.pt(sel, x.v); return `<div class="rkl ${x.id === WORLD.me ? 'es' : ''}"><span>${x.pos}</span>${flag(x.id)}<span>${WORLD.C[x.id][0]}</span><span class="bar"><i style="width:${Math.max(2, s)}%"></i></span><span class="vv">${rkV(sel, x.v).replace('% GDP', '%').replace(' / 100', '').replace(' / 10', '')}</span><span class="mm">${first ? '' : mvt(o.pos, x.pos)}</span></div>`; }).join('')}
   ${sel[0] === 'u' ? `<p class="small b">${em('💡')} To lower it: vote in “how do we lower unemployment?”, back training, raise the Education bar and do not cut suddenly. The best countries are around 3 or 4%: it takes several measures at once.</p>` : ''}
   ${L.length < n ? '<p class="small muted">Brazil, China, India and Morocco are not shown: they have no comparable figure.</p>' : ''}</section></div>
  ${first ? '' : `<div class="split" style="grid-template-columns:1.1fr 1fr;align-items:start"><section class="card"><h2>${em('📈')} Your position, year by year</h2>${rkSvg(n)}</section><section class="card"><h2>${em('📰')} What the others are doing</h2>${ev.map(e => `<div class="rkn"><b class="muted">${e[0]}</b> ${flag(e[1])} ${em(WORLD.EV[e[2]][0])} <span><b>${WORLD.C[e[1]][0]}</b> ${WORLD.EV[e[2]][1]}</span></div>`).join('') || '<p class="muted b">Quiet years in the rest of the world.</p>'}</section></div>`}
  <p class="small muted">The starting data are real, the latest published. What happens later in other countries is a simulation, not a forecast.</p>`;
}
function rkSvg(n) {
  const w = FX.mob ? 380 : 620, h = 260, l = 44, r = 14, t = 14, b = 30, X = y => l + (y - Y0) / Math.max(1, G.year - Y0) * (w - l - r), Q = p => t + (p - 1) / (n - 1) * (h - t - b), D2 = ref => { let d = ''; for (let y = Y0; y <= G.year; y++) d += (d ? 'L' : 'M') + X(y).toFixed(1) + ' ' + Q(rkPos('tot', y, ref)).toFixed(1); return d; };
  return `<svg viewBox="0 0 ${w} ${h}" style="width:100%" role="img" aria-label="The country’s position each year">${[1, 5, 10, 15, 20, 26].map(p => `<line x1="${l}" x2="${w - r}" y1="${Q(p)}" y2="${Q(p)}" stroke="var(--linea)"/><text x="${l - 8}" y="${Q(p) + 5}" text-anchor="end" font-size="14" font-weight="700" fill="var(--suave)">${LANG === 'es' ? p + '.ª' : p}</text>`).join('')}<text x="${l}" y="${h - 6}" font-size="14" font-weight="700" fill="var(--suave)">${Y0}</text><text x="${w - r}" y="${h - 6}" text-anchor="end" font-size="14" font-weight="700" fill="var(--suave)">${G.year}</text>
   <path d="${D2(true)}" fill="none" stroke="var(--suave)" stroke-width="2.500" stroke-dasharray="5 6"/><path d="${D2(false)}" fill="none" stroke="#E0533D" stroke-width="4" stroke-linejoin="round"/><circle cx="${X(G.year)}" cy="${Q(rkPos('tot'))}" r="7" fill="#E0533D"/></svg><p class="small b"><span style="color:#E0533D">━ With your votes</span> &nbsp; <span class="muted">┅ Without your votes</span></p>`;
}
function rankEndHTML() { // resumen al morir
  const n = Object.keys(WORLD.C).length, p0 = rkPos('tot', Y0), p1 = rkPos('tot'), pr = rkPos('tot', G.year, true), D3 = WORLD.P.map(p => [p, rkPos(p[0], Y0), rkPos(p[0])]);
  return `<h2 style="font-size:22px;margin-top:20px">${em('🏆')} ${CN()} in the world: ${p1 < p0 ? 'better' : p1 > p0 ? 'worse' : 'same'} than at the start</h2>
  <section class="rkh" style="margin-top:8px"><div class="big">${ord(p0)} → ${ord(p1)}<small> of ${n}</small></div><p class="b" style="margin:0;font-size:17px">Without your votes it would have ended ${ord(pr)}.</p></section>
  <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px">${D3.map(([p, a, b]) => `<div class="row sb" style="background:var(--sup2);border-radius:14px;padding:10px 14px" ${tip(p[2], p[7], '')}><span>${em(p[1])} <b>${p[2]}</b></span><span class="b">${ord(a)} → ${ord(b)} ${mvt(a, b)}</span></div>`).join('')}</div>`;
}

// ----- Familia -----
function familiaHTML(h) {
  const people = ['C', 'J', 'E', 'L', 'A']; if (G.nora) people.push('N');
  const pr = profile();
  let lastY = 0; const body = G.chat.map(m => { let s = ''; if (m.y !== lastY) { s += `<span class="yb">📅 ${m.y}</span>`; lastY = m.y; } return s + msgHTML(m, 0, false); }).join('');
  return `<h1 style="font-size:34px">${em('🏡')} The García family</h1>
  <div class="split" style="grid-template-columns:1fr 1.15fr"><div class="fam-l">${people.map((c, i) => {
    const ch = D.CHARS[c]; const alive = c === 'L' ? !G.dead : isAlive(c, G.year); const m = moodOf(c, h); const a = age(c, G.year);
    const nm = c === 'L' ? esc(G.name) + ' (you)' : ch.n;
    return `<div class="card person ${c === 'L' ? 'you' : ''}${fresh('p' + c)}" style="--i:${i}" ${tip(nm, alive ? 'Their mood depends on how your votes treat them' : 'In our memory', alive ? 'Mood ' + nf(m) + ' ' + FX.mood(m) : '🕊️')} data-e="${cem(c)}"><div class="face" style="background:${ch.col}">${alive ? em(cem(c)) + `<span class="md em">${FX.mood(m)}</span>` : em('🕊️')}</div>
     <div><h3 style="font-size:22px">${nm}</h3><span class="muted b">${alive ? `${a} years old · ${situation(c, G.year)}` : `In our memory (${c === 'L' ? G.birth : ch.b}-${c === 'L' ? G.year : deathYear(c)})`}</span></div>
     ${alive ? `<div class="row"><div class="meter" style="flex:1"><span style="width:${m}%;background:${moodCol(m)}"></span></div><b>${nf(m)}</b></div>` : ''}</div>`;
  }).join('')}</div>
  <section class="chat"><header>${em('💬')}<b class="f" style="font-size:22px">Family</b><span style="color:#C9CEDD">${['C', 'J', 'E', 'L', 'N', 'A'].filter(c => isAlive(c, G.year)).map(cem).join(' ')}</span></header><div class="body" id="chatbody">${body}</div></section></div>
  <section class="card"><h2>${em('🧭')} Your political profile</h2><p class="muted b" style="margin:6px 0">${G.votes.length} decisions · updated every round</p>
   ${pr ? `<div class="spec" ${tip('Your position', 'Average of the families of the proposals you voted for', '')}><span class="em" style="left:${(pr.avg + 2) / 4 * 100}%">${G.av}</span></div><div class="row small b muted sb"><span>Left</span><span>Centre</span><span>Right</span></div>
   <p class="b">Your decisions match best with…</p>${pr.parties.map(p => `<div class="pbar"><span>${p.n}</span><div class="meter"><span style="width:${p.pct}%;background:${p.c}"></span></div><span>${nf(p.pct)}%</span></div>`).join('')}
   <p class="small muted">Compares your votes with what each political position would choose. It does not stand for any real party and is not voting advice. It never leaves your device.</p>` : '<p class="b">Not enough decisions yet: 3 votes for proposals are needed.</p>'}</section>`;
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
  const line = { C: 'And how does this affect us older people, dear?', J: 'Whatever you decide, someone will pay for it.', E: 'I see it every day at the hospital…', L: 'No option is free, you know.', A: 'Back home they fixed this differently, but here I don’t know.', N: 'You vote, but I’ll live with this for more years than you.' }[who];
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="dt"><div class="modal narrow" style="--c:var(--aviso)">
   <div class="dil"><div><small class="b" style="color:var(--aviso);font-size:15px">⚡ DILEMMA OF THE ROUND · CANNOT BE SKIPPED</small><h1 id="dt" style="font-size:34px;margin-top:8px;display:flex;align-items:center">${ic(d.ic)} ${esc(d.t)}</h1></div>
   ${G.timerOff ? '' : `<div class="ring" id="ring" role="timer" style="--p:100" aria-label="Time left"><b id="secs">60</b></div>`}</div>
   ${msgHTML({ c: who, t: line, y: G.year })}
   <div class="dopts">${d.o.map((o, k) => { const lk = !open.includes(k), bk = blockers(o); return `<button class="dopt${lk ? ' locked' : ''}" ${lk ? 'aria-disabled="true"' : ''} style="--i:${k}" data-dil="${k}">${esc(o.ti)}<span class="efs" style="font-size:15px">${chipsOf(o)}</span>${bk.length ? `<span class="lockt">${em(lk ? '🔒' : '⚠️')} ${lk ? 'Harms ' + listTxt(bk.map(g => g.los)) : 'They all harm someone at the limit: this one harms least'}</span>` : ''}</button>`; }).join('')}</div>
   <p class="small muted b" style="margin-bottom:0">${G.timerOff ? 'Untimed mode is on.' : '⏱️ If time runs out, it stays unsolved: “' + esc(d.o[def].ti) + '”.'}</p></div></div>`;
}
function startTimer() {
  if (G.timerOff || ui.timer) return; let t = 60;
  ui.timer = setInterval(() => {
    t--; const r = $('#ring'), s = $('#secs'); if (r) { r.style.setProperty('--p', t / 60 * 100); r.classList.toggle('hot', t <= 10); } if (s) s.textContent = t; if (t === 30 || t === 10) FX.say('Still ' + t + ' seconds');
    if (t <= 10 && t > 0) FX.sfx('tick');
    if (t <= 0) { const d = D.DILEMMAS.find(x => x.id === G.dil); chooseDilemma(dilDef(d)); FX.toast(em('⏱️') + ' Time’s up: unsolved', '', 'alarm'); }
  }, 1000);
}
function travelHTML() {
  const a = hAt(G.travelFrom);
  return `<div class="travel" role="status"><div><div class="cal em">📅</div><div class="ty" id="tvY">${G.travelFrom}</div><div class="f" style="font-size:28px;margin-top:6px">⏩ The years go by…</div>
   <div class="tb"><span></span></div>
   <div class="stats"><div>👥 Population<b id="tvP">${nf(a.tot / 1e6, 2)} M</b></div><div>👶 Births<b id="tvB">${nf(Math.round(a.births / 1000))} k</b></div><div>🏦 Debt<b id="tvD">${nf(a.debt)}%</b></div></div></div></div>`;
}
function newsHTML() {
  const n = G.news;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="nh"><div class="modal paper">
   <div class="mast">📰 The ${n.y1} Daily</div><div class="date">${n.y0 + 1}-${n.y1} · Edition of round ${G.round - 1} · 1 €</div>
   <h1 class="hl" id="nh">${em(n.e || '📰')} ${esc(n.head)}</h1>
   <div class="why"><b>${em('🔍')} Why it happened</b> <span class="muted">(total change: ${n.tone ? `<b class="${n.tone}">${n.total}</b>` : n.total})</span>${n.why.map(w => `<div class="wr" ${tip(w.l, w.good ? 'Pushed it for the better' : 'Pushed it for the worse', w.v)}>${ic(w.ic)}<span>${esc(w.l)}</span><div class="wb"><span style="width:${w.w}%;background:${w.good ? 'var(--bien)' : 'var(--mal)'}"></span></div><b class="n ${w.good ? 'up' : 'dn'}">${w.v}</b></div>`).join('')}</div>
   ${n.harvest.length ? `<div class="alert good" style="font-size:18px">${em('🌱')} Your decision bears fruit: ${esc(n.harvest.join(' · '))}. See its results.</div>` : ''}
   <div class="cols">${n.sec.map((s, i) => `<div style="--i:${i}"><h3>${ic(s.ic)} ${esc(s.t)}</h3><span class="muted b">${esc(s.s)}</span></div>`).join('') || '<div style="--i:0"><h3>😌 Four quiet years in the world</h3><span class="muted">No world shocks or surprises.</span></div>'}</div>
   <div class="btns"><button class="btn pri" data-act="afternews">Go on ▸</button></div></div></div>`;
}
function balanceHTML(b, archived) {
  const o = D.OPT[b.id]; const F = D.FAM[o.f]; const r = b.data; const h = r.h1;
  const mk = { ok: ['✅ As expected', 'muted'], up: ['🚀 Better than expected', 'up'], dn: ['❌ Worse than expected', 'dn'], hid: ['🔍 Hidden', 'risk'] };
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="bt"><div class="modal" style="--c:${F.c}">
   <span class="stamp" style="color:${r.stamp[1]}">${r.stamp[0]}</span>
   <div class="row" style="align-items:flex-start">${em('📋')}<div><small class="muted b">RESULTS OF YOUR PROPOSAL · ${r.years} YEARS LATER</small><h1 id="bt" style="font-size:34px">${esc(o.ti)}</h1><span class="fam" style="--c:${F.c};--bg:${F.bg};font-size:15px;display:inline-block;margin-top:6px">${F.n} · voted in ${b.year}</span></div></div>
   <table class="bt"><thead><tr><th>Effect</th><th>Planned</th><th>Actual</th><th>Was it met?</th></tr></thead><tbody>${r.rows.map((x, i) => `<tr style="--i:${i}"><td>${ic(MET[x.k].ic)} <b>${MET[x.k].n}</b></td><td class="muted">${x.f ? rangeTxt(x.k, x.f.lo, x.f.hi, h) : 'not planned'}</td><td><b>${rangeCol(x.k, x.real, x.real, h)}</b>${thumb(x.real, MET[x.k].g)}</td><td class="b ${!x.f && x.mark === 'ok' ? 'muted' : mk[x.mark][1]}">${!x.f && x.mark === 'ok' ? '➕ Not foreseen' : mk[x.mark][0]}</td></tr>`).join('')}
    <tr style="--i:${r.rows.length}"><td>${em('🏖️')} <b>Your retirement</b></td><td class="muted">${Math.abs((b.jhi || 0) - (b.jlo || 0)) < 1000 ? sg(Math.round((b.jlo || 0) / 1000) * 1000, 0) : sg(Math.round((b.jlo || 0) / 1000) * 1000, 0) + ' to ' + sg(Math.round((b.jhi || 0) / 1000) * 1000, 0)} € in total</td><td><b>${toned(sg(Math.round(r.jd / 100) * 100, 0) + ' € in total', Math.round(r.jd / 100), Math.round(r.jd / 100))}</b>${thumb(Math.round(r.jd / 100))} <span class="muted">(starting pension ${sg(r.jPen, 2)} €/month)</span></td><td></td></tr></tbody></table>
   <p class="small muted b" style="margin:10px 0 0"><span class="up">Green</span>: good. <span class="dn">Red</span>: bad. The + or − sign only says whether the figure rises or falls: a rising deficit is bad and falling unemployment is good.</p>
   <div class="sum"><div class="pub ${r.pub < 0 ? 'neg' : ''}"><small class="b">${em('🏦')} Balance for the public accounts</small><b class="${r.pub < 0 ? 'dn' : 'up'}">${sgM(r.pub)} a year</b><small>Difference in the total deficit compared with not having voted for it</small></div>
    <div class="mine"><small class="b">${em('🏖️')} Your retirement</small><b class="${toneOf(Math.round(r.jd / 1000), Math.round(r.jd / 1000))}">${sg(Math.round(r.jd / 1000) * 1000, 0)} €</b><small>Starting pension ${sg(r.jPen, 2)} €/month · sum of ≈ ${nf(jubNow().yearsColl)} years collecting${r.jd < 0 && r.jPen > 0 ? ': it starts higher, but loses buying power every year' : ''}</small></div></div>
   <div class="tags">${r.groups.map(g => `<span class="tag ${g[2] > 0.5 ? 'g' : g[2] < -0.5 ? 'r' : ''}" ${tip(g[1], 'Change in mood because of this proposal', sg(g[2], 1))}>${ic(g[0])} ${g[1]} ${g[2] > 0.5 ? '+' : g[2] < -0.5 ? '−' : '='}${Math.abs(g[2]) > 0.5 ? nf(Math.abs(g[2])) : ''}</span>`).join('')}</div>
   <hr style="border:0;border-top:1px solid var(--linea);margin:20px 0">
   <p style="font-size:18px">${em('🧑‍⚖️')} <b>Verdict:</b> ${esc(r.verdict)}${r.hid.length ? ' ' + esc(r.hid[0]) + '.' : ''}</p><p style="font-size:18px">${em('💡')} <b>Lesson:</b> ${esc(r.lesson)}</p>
   <div class="btns">${archived ? '' : '<button class="btn" data-act="tograf">📋 See in “My proposals”</button>'}<button class="btn pri" data-act="${archived ? 'closemodal' : 'nextbal'}">${archived ? 'Close' : 'Go on ▸'}</button></div></div></div>`;
}
function retireHTML() {
  const j = jubNow();
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow" style="text-align:center"><div class="medal reveal em">${G.av}🏖️</div><h1 style="font-size:46px;margin:12px 0">🎉 ${esc(G.name)} retires</h1><p style="font-size:20px">It is ${G.year}. You are ${G.year - G.birth} and your first pension is <b>${nf(j.pen)} € a month</b>.${j.life ? ` You have worked ${j.life.rows.filter(r => r.job && r.st !== 'paro').length} years and earned <b>${eur(j.life.got)} net</b>.` : ''}</p>
   <div class="how" style="text-align:left"><div style="--i:0"><span class="em">🗳️</span><b>You keep voting</b> until the end of your life, now as a pensioner.</div><div style="--i:1"><span class="em">💶</span><b>Your pension is now fixed</b>, but your votes decide whether it rises with prices. The counter starts from zero and adds up what you actually collect.</div><div style="--i:2"><span class="em">🎒</span><b>Others pay for it</b>: the country and other people’s happiness count for three quarters of your score.</div><div style="--i:3"><span class="em">🕊️</span><b>Nobody knows when</b> the game ends. You are expected to live to ${nf(j.R + j.yearsColl)}.</div></div>
   <div class="btns" style="justify-content:center"><button class="btn pri" data-act="live">▶️ Go on living</button></div></div></div>`;
}
function deathHTML() {
  const j = jubNow(); const fam = ['J', 'E', 'A', 'N'].filter(c => isAlive(c, G.year));
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow" style="text-align:center"><div class="medal reveal em">🕊️</div><h1 style="font-size:44px;margin:12px 0">Goodbye, ${esc(G.name)}</h1><p style="font-size:20px">${G.birth}-${G.year} · You lived ${G.year - G.birth} years.${fam.includes('N') ? ' Nora and your family were with you.' : ''}</p>
   <div class="minis dark"><div>${em('🗳️')}<b>${G.votes.length + G.decisions.filter(d => d.dil).length}</b><span>Decisions</span></div><div>${em('⏳')}<b>${nf(j.yearsColl)}</b><span>${gen('Years retired')}</span></div><div>${em('💶')}<b>${eur(j.total)}</b><span>Collected in pensions</span></div></div>
   <p style="font-size:18px">The country you voted for goes on without you.</p><div class="btns" style="justify-content:center"><button class="btn pri" data-act="toend">${em('🏅')} See my result</button></div></div></div>`;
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
  const a = `Dear ${esc(G.name)} of ${Y0}: `, lo = k => s.low.includes(k);
  if (!s.low.length) return a + (s.n >= 64 ? 'thank you. I had a good pension and I leave a country where people can live. The hard decisions were worth it.' : 'not bad. I leave things a bit better than they would have been. We keep learning.');
  if (s.low.length === 3) return a + 'the country, its people and my pension ended up worse than if I had done nothing. Some decisions looked good in the short run and were paid for later.';
  if (lo('pais') && !lo('pen')) return a + (lo('feliz') ? 'my pension was good, but others paid for it. I leave a poorer and sadder country.' : 'we lived happily and I was paid well, but I leave the bill to those who come next.');
  if (lo('pen') && !lo('pais')) return a + (lo('feliz') ? 'I leave the accounts in order, but at the expense of my pension and people’s mood. I don’t know if I would do it the same way again.' : 'my pension was smaller than it should have been. In exchange, I leave a better country to those who come next.');
  if (lo('feliz')) return a + 'the numbers worked out, but people lived worse. A country is not just a spreadsheet.';
  return a + 'I wanted to keep everyone happy, but neither the accounts nor my pension held up.';
}
function pilCard(x, s, rows, foot) {
  const v = s[x[0]];
  return `<section class="pilc" style="--pc:${ptCol(v)}"><div class="row sb"><h2 style="font-size:21px">${em(x[1])} ${x[2]} <small class="muted" style="font-size:14px">${x[0] === 'pais' ? 50 : 25}%</small></h2><b class="f" style="font-size:30px;color:var(--pc)">${nf(v)}</b></div><div class="meter"><span style="width:${v}%;background:var(--pc)"></span><i class="tk" style="left:50%;background:var(--tinta)"></i></div>${rows}${foot ? `<small class="muted b">${foot}</small>` : ''}</section>`;
}
function timeline(j, imp) { // lo más importante de tu vida, en orden
  const L = [], H = j.H, add = (y, e, t, p, c) => L.push({ y, e, t, p, c }), used = new Set();
  if (j.life) { const s = j.life.log[0]; if (s && s[0] >= Y0) add(s[0], '💼', s[1] === 'opo' ? 'You prepare for the civil service exam' : 'Your first job, ' + JOBN[s[2]][2], 8); }
  add(Y0, '🗳️', 'You start voting at ' + (Y0 - G.birth) + ' years', 9);
  if (j.Y <= G.year) add(j.Y, '🏖️', gen('You retire') + ' on ' + nf(j.pen) + ' € a month', 9);
  add(G.year, '🕊️', 'You say goodbye at ' + (G.year - G.birth) + ' years', 9);
  const m = modNow(); if (m) { used.add(m); add(m.year, D.OPT[m.id].em, 'Big reform: ' + lo(D.OPT[m.id].ti) + (m.cri ? ', in the middle of a crisis' : ''), 8, 'g'); }
  for (const c of G.crisis || []) { const d = G.decisions.find(x => x.year === c.y && x.cri); if (d) used.add(d); if (d === m && m) continue;
    add(c.y, '🏛️', { impago: 'The country goes bankrupt and does not pay pensions in full', rescate: 'The country, bailed out', agujero: 'Pensions don’t add up' }[c.k] + '. ' + (d ? { cri_rec: 'You cut pensions', cri_imp: 'You raise contributions and taxes' }[d.id] : 'You decide to hold on'), 7, 'b'); }
  for (let i = 1; i < H.length && H[i].y <= G.year; i++) { const a = H[i - 1], b = H[i];
    if (b.fund > 0.5 && a.fund <= 0.5 && !L.some(x => x.k === 'f')) { add(b.y, '🌱', 'Debt at zero: the savings fund is born', 6, 'g'); L.at(-1).k = 'f'; }
    if (b.aust > 1 && a.aust <= 1 && !L.some(x => x.k === 'a')) { add(b.y, '✂️', 'Forced cuts begin', 5, 'b'); L.at(-1).k = 'a'; } }
  for (const x of imp.filter(x => !x.bud && !used.has(x.d) && Math.abs(x.p) >= 1).slice(0, 3)) add(x.d.year, FX.EMO[decIcon(x.d)] || '🗳️', D.OPT[x.d.id].ti + ' (' + sg(x.p, 1) + ' pts)', 6, x.p > 0 ? 'g' : 'b');
  const seen = {}; for (let y = Y0 + 1; y <= G.year; y++) for (const e of (W[y] || { events: [] }).events) if (!seen[e]) { seen[e] = 1; add(y, FX.EMO[D.EVM[e].ic] || '🌍', D.EVM[e].t, 2); }
  return L.sort((a, b) => b.p - a.p || a.y - b.y).slice(0, 12).sort((a, b) => a.y - b.y || b.p - a.p);
}
// Tu posición política en el resumen final: aquella con la que más coinciden tus votos y las otras cuatro
function polHTML() {
  const pr = profile(), head = `<small class="muted b">${em('🧭')} YOUR POLITICAL POSITION</small>`;
  if (!pr) return `<section class="polc" style="--c:var(--suave)"><div>${head}<h2>No clear position</h2><p class="muted b">At least 3 votes for proposals are needed to know.</p></div></section>`;
  const P = pr.parties, tie = P.filter(p => Math.round(p.pct) === Math.round(P[0].pct)), n = {}; for (const v of G.votes) { const f = v.opt.startsWith('N:') ? 'N' : D.OPT[v.opt].f; n[f] = (n[f] || 0) + 1; }
  return `<section class="polc" style="--c:${P[0].c}"><div>${head}<h2>${tie.map(p => p.n).join(' and ')}</h2><p class="b">Among the options available, you match ${nf(P[0].pct)}%</p>
    <div class="spec" ${tip('Your position', 'Average of the proposals you voted for', '')}><span class="em" style="left:${(pr.avg + 2) / 4 * 100}%">${G.av}</span></div><div class="row small b muted sb"><span>Left</span><span>Centre</span><span>Right</span></div></div>
   <div>${P.map(p => `<div class="pbar"><span>${p.n}</span><div class="meter"><span style="width:${p.pct}%;background:${p.c}"></span></div><span>${nf(p.pct)}%</span></div>`).join('')}
    <p class="small muted b" style="margin:12px 0 0">You voted for: ${['EI', 'I', 'T', 'D', 'ED', 'N'].filter(f => n[f]).map(f => n[f] + ' ' + (f === 'N' ? '“Leave it”' : (f === 'T' ? (n[f] > 1 ? 'cross-party' : 'cross-party') : (LANG === 'es' ? 'of ' : '') + lo(D.FAM[f].n)))).join(' · ')}. This is not voting advice.</p></div></section>`;
}
function endHTML() {
  const { j, r, s, imp, med } = endData();
  const diff = j.total - r.total; const best = bestGet(), bk = G.birth + (G.quick ? 'c' : '') + (G.cty && G.cty !== 'ESP' ? G.cty : ''); const prevBest = best[bk];
  if (!G.recorded) { G.recorded = 1; if (prevBest == null || s.n > prevBest) { best[bk] = s.n; bestSet(best); } achCheck(true); save(); }
  const good = s.n >= 50; const top = imp.filter(x => good ? x.p > 0 : x.p < 0).slice(0, 3);
  const row = c => `<div class="prr" ${tip(SCN[c.k][1], 'Your game: ' + SCN[c.k][2](c.v) + ' · doing nothing: ' + SCN[c.k][2](c.ref), nf(c.p) + ' points out of 100')} data-e="${SCN[c.k][0]}">${em(SCN[c.k][0])}<span>${SCN[c.k][1]}</span><b style="color:${ptCol(c.p)}">${SCN[c.k][2](c.v)}</b></div>`;
  const prow = (e, l, v, t) => `<div class="prr" ${tip(l, t, '')} data-e="${e}">${em(e)}<span>${l}</span><b>${v}</b></div>`;
  return `<div class="ov" role="dialog" aria-modal="true" aria-labelledby="et"><div class="modal">
   <div class="split" style="grid-template-columns:1.1fr 1fr"><div><small class="muted b">${G.quick ? 'SHORT GAME RESULT' : 'GAME RESULT'} · ${G.year}</small><h1 id="et" style="font-size:38px;margin:4px 0">The life of ${esc(G.name)} ${em(G.av)}</h1><p class="muted b" style="margin:0">${G.birth}-${G.year} · ${G.year - G.birth} years, ${nf(j.yearsColl)} of them ${gen('retired')}</p></div>
    <div class="me-card endn"><span class="medal reveal em" ${tip(med ? 'Medal: ' + med.n : 'No medal', MEDTXT, 'Score ' + s.n)}>${med ? med.e : '🎗️'}</span><div><b>${med ? 'Medal: ' + med.n : 'No medal'}</b><div class="big" style="font-size:54px;margin:0"><span data-cnt="endnota" data-from="0" data-dur="2200" data-v="${s.n}" data-f="0">0</span><small style="font-size:24px"> / 100</small></div><span style="color:#C9CEDD">${s.low.length && s.n >= 64 ? `⚠️ No silver or gold: <b style="color:#FF9A88">${listTxt(s.low.map(k => lo(PIL.find(x => x[0] === k)[2])))}</b> below 50` : '50 = doing nothing'}${prevBest != null ? ' · 🏆 record: ' + Math.max(prevBest, s.n) : ''}</span></div></div></div>
   ${pubHTML()}
   ${polHTML()}
   <div class="pilg">
    ${pilCard(PIL[0], s, (j.life ? prow('🌈', 'Wellbeing in your life', nf(j.cash.wb || 50) + ' / 100', 'Home, children, treats and peace of mind, averaged over your whole life. It does not count for the score') + prow('🎁', j.cash.kids.length ? 'You leave your children' : 'You leave behind', eur(legacy(j).net), 'Savings ' + eur(j.cash.sav) + ' · home ' + eur(j.cash.own) + ' · flats ' + eur(j.cash.feq) + ' · company ' + eur(j.cash.K) + '. Inheritance tax already taken off: ' + eur(legacy(j).tax)) + (legacy(j).tax >= 500 ? prow('📜', 'Inheritance tax', eur(legacy(j).tax), 'What your heirs pay under the laws you voted for') : '') + prow('👛', 'Net salaries', eur(j.life.got), 'Everything you earned working, after tax and contributions. Without your votes: ' + eur(r.life.got)) : '') + prow('💰', j.life ? 'Pensions' : 'Total collected', eur(j.total), 'Sum of all your pensions, in today’s euros. Doing nothing: ' + eur(r.total)) + prow(diff >= 0 ? '📈' : '📉', j.life ? 'Pension without your votes' : 'Compared with doing nothing', j.life ? eur(r.total) : `<span class="${diff >= 0 ? 'up' : 'dn'}">${diff >= 0 ? '+' : '−'}${eur(Math.abs(diff))}</span>`, 'The difference your votes made') + prow('💶', 'Per month when you retired', nf(j.pen) + ' €', nf(j.repl * 100) + '% of your last salary' + (j.privSup > 1 ? ', at ' + nf(j.privSup) + ' € from private savings' : '')) + prow('🎂', 'Retirement age', j.R + ' years', 'In ' + j.Y) + prow('🛒', 'Buying power at the end', nf(j.power * 100) + '%', 'What you could buy at the end compared with the first year'))}
    ${pilCard(PIL[1], s, s.country.map(row).join(''))}
    ${pilCard(PIL[2], s, s.mood.map(row).join(''), 'Average mood over the whole game, from 0 to 100')}</div>
   <div class="split" style="grid-template-columns:1.1fr 1fr;margin-top:18px"><div><h2 style="font-size:22px">${em('⭐')} ${good ? 'The 3 decisions that helped you most' : 'The 3 decisions that hurt you most'}</h2>
    ${top.map(x => `<div class="row sb" style="padding:9px 0;border-bottom:1px solid var(--linea)" ${tip(decLabel(x.d), 'Effect on the final score and on what you collected', sg(x.p, 1) + ' points · ' + sg(Math.round(x.v / 1000) * 1000, 0) + ' €')}><span>${ic(decIcon(x.d))} <b>${esc(decLabel(x.d))}</b></span><b class="${x.p >= 0 ? 'up' : 'dn'}">${sg(x.p, 1)} pts</b></div>`).join('') || '<p class="muted">No decision changed your score much.</p>'}</div>
    <div><div class="card" style="background:var(--sol-bg);box-shadow:none"><b>${em('✉️')} The last letter from your older self</b><p style="margin:8px 0 0;font-size:17px">${gen(letterOf(s))}</p></div></div></div>
   ${rankEndHTML()}
   <h2 style="font-size:22px;margin-top:20px">${em('🧵')} Your story</h2>
   <ol class="tl">${timeline(j, imp).map(x => `<li class="${x.c || ''}"><b>${x.y}</b><span class="em">${x.e}</span><p>${esc(x.t)}</p></li>`).join('')}</ol>
   <div class="tags" style="margin-top:14px">${D.ACH.map(a => `<span class="tag ${G.ach[a.id] ? 'g' : ''}" ${tip(a.t, a.d, G.ach[a.id] ? '✅ Achieved' : '🔒 Pending')}>${G.ach[a.id] ? ic(a.ic) : em('🔒')} ${a.t}</span>`).join('')}</div>
   <div class="btns stick"><button class="btn" data-act="closeend">🌍 See the country</button><button class="btn pri" data-act="again">🔁 Play again</button></div></div></div>`;
}
// ---------- Clasificación mundial de jugadores (ver clasificacion.js) ----------
const CLA = !!window.HTJ_CLASIF, jugUUID = () => { const b = crypto.getRandomValues(new Uint8Array(16)); return [...b].map(x => x.toString(16).padStart(2, '0')).join(''); };
function pubHTML() {
  if (!CLA) return ''; const p = G.pub || {}, send = p.st === 'send';
  return `<section class="pub" id="pub"><h2>${em('🌍')} World player leaderboard</h2>${p.st === 'ok' ? `<p class="b" role="status">🎉 You are in position <b class="f">${nf(p.pos)}</b> of ${nf(p.total)}</p><div class="pubr"><button class="btn pri" data-act="jug">See the leaderboard</button></div>`
    : `<p>Publish your score with a nickname. The country, date and game version will also be shown.</p><div class="pubr"><label class="sr" for="apodo">Your nickname</label><input id="apodo" maxlength="20" autocomplete="off" value="${esc(p.n || G.name)}" ${send ? 'disabled' : ''}><button class="btn pri" data-act="pub" ${send ? 'disabled' : ''}>${send ? 'Sending…' : 'Publish my score'}</button><button class="btn" data-act="jug">See the leaderboard</button></div><small class="${p.st === 'err' ? 'dn' : 'muted'} b" role="status">${p.st !== 'err' ? 'Use a nickname, not your full name.' : p.e === 'nombre' ? 'That nickname can’t be published. Try another one.' : 'It could not be sent. Try again.'}</small>`}</section>`;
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
  const J = ui.jug; if (!J) return '<p class="b" role="status">Loading…</p>'; if (!J.ok) return '<p class="b dn" role="status">It could not be loaded. Try again later.</p>';
  const L = J.top.filter(x => WORLD.C[x[1]] && (!ui.jc || x[1] === ui.jc)); if (!L.length) return '<p class="b">Nobody here yet. Be the first!</p>';
  const pb = (G && G.pub) || {}; let pos = 0; const f = d => { const [y, m, a] = String(d).split('-'); return new Date(+y, m - 1, +a).toLocaleDateString(LOC, { day: '2-digit', month: '2-digit', year: 'numeric' }); };
  return `<p class="muted b">Published games: ${nf(J.total)}</p><ol class="jugt">${L.map((x, i) => { if (!i || L[i - 1][2] !== x[2]) pos = i + 1; return i < (ui.jn || 50) ? `<li class="${pb.st === 'ok' && x[0] === pb.n && +x[2] === pb.p ? 'yo' : ''}"><b class="f">${pos <= 3 ? em(['🥇', '🥈', '🥉'][pos - 1]) : pos}</b>${flag(x[1])}<span><b>${esc(x[0])}</b><small>${WORLD.C[x[1]][0]} · ${f(x[5])} · ${x[4] === 'corta' ? 'Short game' : 'Full game'} · v${esc(x[3])}</small></span><b class="f pt">${nf(+x[2])}</b></li>` : ''; }).join('')}</ol>${L.length > (ui.jn || 50) ? '<div class="btns"><button class="btn" data-act="jugmas">Show more</button></div>' : ''}`;
}
function jugHTML() {
  const L = Object.keys(WORLD.C).sort((a, b) => WORLD.C[a][0].localeCompare(WORLD.C[b][0], LOC));
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow"><h1 style="font-size:32px">${em('🌍')} World player leaderboard</h1><select id="jugc" aria-label="Country"><option value="">All countries</option>${L.map(id => `<option value="${id}" ${ui.jc === id ? 'selected' : ''}>${WORLD.C[id][0]}</option>`).join('')}</select><div id="jugl">${jugList()}</div><div class="btns stick"><button class="btn pri" data-act="closemodal">Close</button></div></div></div>`;
}
function fuentesHTML() {
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow"><h1 style="font-size:34px">${em('📚')} Sources and model</h1>
   <p>The starting data are real. Official forecasts do not agree: the game uses a middle scenario. <b>The figures are approximate</b>: it is an educational model, not a forecast.</p>
   ${D.SOURCES.map(s => `<div style="padding:10px 0;border-bottom:1px solid var(--linea)"><b>${esc(s[0])}</b><br><span class="muted">${esc(s[1])} · <a href="${s[2]}" target="_blank" rel="noopener">${esc(s[2].replace('https://', ''))}</a></span></div>`).join('')}
   <h2 style="font-size:24px;margin-top:26px">${em('🌍')} The proposals in real life</h2><p>What was expected of each measure where it was tried and what really happened. It says “aim” if we found no forecast with figures. One country is not another: it is a hint, not proof. Below, <b>what went unsaid</b>: ${['m', 'd', 'i', 'n'].map(k => `${em(OCK[k][0])} ${lo(OCK[k][1])}: ${Object.values(D.REAL).filter(r => r.o.n === k).length}`).join(' · ')}.</p>
   ${D.TOPICS.map(t => t.o.map(o => `<details class="rl"><summary>${em(REALK[D.REAL[o.id].k][0])} <b>${esc(o.ti)}</b> <span class="muted">${REALK[D.REAL[o.id].k][1]}</span></summary>${realHTML(o.id)}</details>`).join('')).join('')}
   <p class="small muted">The starting pyramid is an approximation that respects the official population totals. ${E.cty().es ? '' : 'Every country starts with the same proposals and a pay-as-you-go system. Your taxes, rent and support follow Spain’s rules, scaled to each country’s wages, and some budget and housing figures are approximate. Everything is counted in euros so it can be compared.'} The proposals cite their real origin; the political profile compares your votes with political positions, not with real parties.</p>
   <div class="btns"><button class="btn pri" data-act="closemodal">Close</button></div></div></div>`;
}
function ajustesHTML() {
  const th = document.documentElement.dataset.theme || '';
  return `<div class="ov" role="dialog" aria-modal="true"><div class="modal narrow"><h1 style="font-size:34px">${em('⚙️')} Settings</h1>
   <label class="row" style="margin-top:20px;font-size:19px;font-weight:800"><input type="checkbox" id="optTimer" ${G && G.timerOff ? 'checked' : ''} style="width:24px;height:24px"> ⏱️ Dilemmas with no countdown (accessibility)</label>
   <label class="row" style="margin-top:14px;font-size:19px;font-weight:800"><input type="checkbox" id="optSound" ${FX.on ? 'checked' : ''} style="width:24px;height:24px"> 🔊 Sounds</label>
   <div class="row" style="margin-top:20px"><b>Language:</b>${langBtns()}</div>
   <div class="row" style="margin-top:20px"><b>Theme:</b>${[['', '🌗 Automatic'], ['light', '☀️ Light'], ['dark', '🌙 Dark']].map(t => `<button class="btn ${th === t[0] ? 'pri' : ''}" data-theme="${t[0]}">${t[1]}</button>`).join('')}</div>
   <div class="btns"><button class="btn" data-act="reset">🔁 Start a new game</button><button class="btn pri" data-act="closemodal">Close</button></div></div></div>`;
}
function sheetHTML(k) {
  const m = MET[k]; if (!m) return '';
  const h = hNow(); const ex = G.year > Y0 ? explain(k, Y0, G.year) : { total: 0, parts: [] };
  return `<div class="ov" data-act="closemodal" style="background:rgba(20,25,44,.35)"></div><div class="drawer" role="dialog" aria-modal="true" aria-labelledby="sh">
   <div class="row sb"><h2 id="sh" style="font-size:28px">${ic(m.ic)} ${m.n}</h2><button class="q" data-act="closemodal" aria-label="Close">✕</button></div><p style="font-size:17px">${esc(m.a)}.</p>
   <div class="f" style="font-size:44px;color:var(--sol)">${m.pp ? ppl(h[k]) : nf(h[k], m.d)}</div>
   ${G.year > Y0 ? spark(k, 500, 160, true) + '<p class="small muted b">Yellow: your game · dashed grey: the country doing nothing</p>' : ''}
   ${ex.parts.length ? `<h3 style="margin-top:18px">${em('🔍')} Where does it come from? ${Y0} → ${G.year}: ${toned(fmtDelta(k, ex.total), ex.total, ex.total, m.g)}</h3>
   <div class="contrib">${ex.parts.map(p => `${ic(p.ic)}<span>${esc(p.l)}</span><b class="${p.v * (m.g || 1) > 0 ? 'up' : 'dn'}">${partTxt(k, p)}</b>`).join('')}</div>` : '<p class="muted b">Play a round to see what moves it.</p>'}</div>`;
}

// ---------- Inicio (4 pasos) ----------
const langBtns = () => `<div class="langs" role="radiogroup" aria-label="Language">${LANGS.map(l => `<button data-lang="${l[0]}" lang="${l[0]}" role="radio" aria-checked="${l[0] === LANG}">${l[1]}</button>`).join('')}</div>`;
function countryStep() {
  const c = WORLD.C[ui.cty], L = Object.keys(WORLD.C).sort((a, b) => WORLD.C[a][0].localeCompare(WORLD.C[b][0], LOC)), z = E.cty();
  return `<h1><span class="em">☀️</span> Until You Retire</h1>${langBtns()}
      <div class="field" style="margin-top:18px"><h2 style="font-size:24px">Which country do you want to play?</h2><div class="ctys" role="radiogroup">${L.map(id => `<button data-cty="${id}" role="radio" aria-checked="${id === ui.cty}">${flag(id)}<span>${WORLD.C[id][0]}</span></button>`).join('')}</div>
      <p class="ctyi"><b>${c[0]}</b><span>${em('🎂')} Retirement: ${nf(z.ret, z.ret % 1 ? 1 : 0)}</span><span>${em('👷')} Unemployment: ${nf(c[2], 1)}%</span><span>${em('🏦')} Debt: ${nf(c[3])}% of GDP</span></p>${CLA ? `<button class="btn jugb" data-act="jug">${em('🌍')} Player leaderboard</button>` : ''}</div>`;
}
function startHTML() {
  const st = ui.step;
  const prog = `<div class="prog">${[0, 1, 2, 3].map(i => `<span class="${i <= st ? 'on' : ''}"></span>`).join('')}</div>`;
  const yrs = []; for (let y = 2006; y <= 2014; y++) yrs.push(y);
  const has = load();
  const fl = ['👶', '👵', '💶', '🏦', '🐷', '🗳️', '📈', '🏖️', '👷', '🌍', '⚖️', '🎂'];
  const floaty = `<div class="floaty" aria-hidden="true">${fl.map((e, i) => `<span class="em" style="left:${(i * 8.3 + 3) % 98}%;animation-duration:${14 + (i * 7) % 11}s;animation-delay:-${(i * 3.7) % 14}s">${e}</span>`).join('')}</div>`;
  const body = st === 0 ? countryStep() : st === 1 ? `<h1><span class="em">👋</span> Who are you?</h1><p style="font-size:19px;font-weight:600">The parties ask you and you decide. Every vote changes the country you will live in… and the pension you will collect.</p>
      <div class="field"><label for="nm">What is your name?</label><input id="nm" value="${esc(ui.name)}" maxlength="20" autocomplete="off"></div>
      <div class="field"><span>Choose your character</span><div class="avs" role="radiogroup">${AVS.map(a => `<button class="em" data-av="${a}" aria-pressed="${ui.av === a}" aria-label="Character ${a}">${a}</button>`).join('')}</div></div>`
    : st === 2 ? `<h1><span class="em">🎂</span> When were you born?</h1><p style="font-size:19px;font-weight:600">Your generation will shine in the pyramid. You will play your whole life: you will work, retire and keep voting until the end.</p><div class="years" role="radiogroup">${yrs.map(y => `<button data-by="${y}" aria-pressed="${ui.birth === y}">${y}</button>`).join('')}</div>
      <div class="field"><span>How long do you want to play?</span><div class="lens" role="radiogroup"><button data-len="1" role="radio" aria-checked="${!!ui.quick}"><span class="em">⚡</span><b>Short game</b><small>One vote per round. About 35 decisions</small></button><button data-len="0" role="radio" aria-checked="${!ui.quick}"><span class="em">🗳️</span><b>Full game</b><small>Three votes per round. More than 70 decisions</small></button></div></div>`
    : `<h1><span class="em">🎮</span> How to play</h1><div class="how">
      <div style="--i:0"><span class="em">⚡</span><b>One dilemma</b> each round, with 60 seconds to decide.</div>
      <div style="--i:1"><span class="em">🗳️</span><b>${ui.quick ? 'One vote' : 'Three votes'}</b>: choose between proposals from each political family or “leave it”.</div>
      <div style="--i:2"><span class="em">📰</span><b>Four years later</b>, the newspaper tells you what happened and why.</div>
      <div style="--i:3"><span class="em">🏅</span><b>Your score</b>: half is the country you leave; the rest, your pocket (pension and salary) and the groups’ happiness.</div>
      <div style="--i:4"><span class="em">🔒</span><b>Look after people’s mood</b>: if a group hits zero, you will not be able to vote for anything that harms it.</div>
      <div style="--i:5"><span class="em">👆</span><b>${FX.mob ? 'Tap' : 'Move the mouse'}</b> ${FX.mob ? '' : 'over '}any emoji or number to see what it means.</div>
      </div>`;
  return `<div class="start">${floaty}<div class="box">${prog}${body}<div class="btns">${has && st === 0 ? '<button class="btn" data-act="continue">▶️ Continue game</button>' : ''}${st > 0 ? '<button class="btn" data-act="back">◂ Back</button>' : ''}<button class="btn pri" data-act="${st < 3 ? 'next' : 'begin'}">${st < 3 ? 'Next ▸' : '🚀 Start in 2027'}</button></div></div></div>`;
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
  if (G.year === Y0) { FX.toast(em('▶️') + ' Play a round to see the years go by'); return; }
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
