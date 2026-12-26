// Motor de simulación de «Hasta tu jubilación». Puro: no toca la interfaz.
// Todo se recalcula desde 2027 con la semilla y la lista de decisiones (determinista).
(function (G) {
'use strict';
const Y0 = 2027, MAXA = 100;

// ---------- Azar determinista ----------
function hash(...a) {
  let h = 2166136261 >>> 0;
  for (const x of a) { const s = String(x); for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } h ^= 0x9e37; h = Math.imul(h, 2246822507) >>> 0; }
  h ^= h >>> 13; h = Math.imul(h, 3266489909) >>> 0; h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
}
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * clamp(t, 0, 1);

// ---------- Población inicial (1-1-2027, aproximada: aproximada:true) ----------
// Forma de la pirámide española (pico del baby boom 45-55 en 2026), escalada a 49,57 M + un año de crecimiento.
const KNOTS = [[0,318],[4,340],[9,425],[14,505],[19,500],[24,525],[29,585],[34,640],[39,725],[44,825],[48,850],[52,815],[57,750],[62,660],[67,560],[72,470],[77,405],[82,305],[87,210],[92,100],[96,34],[99,10]];
// País de la partida. Z son sus datos de partida; con España, los de siempre. Se elige con setCountry antes de simular.
// N: tamaño frente a España · u0: paro normal · D: cuánto más alto está el listón de la deuda · pk, rk: escala de las pensiones y de la primera pensión
const ESPZ = { id: 'ESP', es: 1, N: 1, gdp: 1.7e12, u0: 10.5, uMin: 2.5, debt: 100, D: 0, ret: 67, e0ref: 84, pov: 15, povMax: 40, gini: 0.315, gMin: 0.22, gMax: 0.45, icfMin: 0.9, con: 10.7, k0: -2.45, pk: 1, rk: 1, hz: 1, ez: 1, dz: 1, eF: 1, adj: 0 };
let Z = ESPZ;
function pyramid(I) { // de grupos de 5 años a edades de una en una
  const one = (g, tot) => {
    const v = [], c = g.slice(0, 16).map((x, i) => [i * 5 + 2, x / 5]);
    for (let a = 0; a < 80; a++) { let i = 0; while (i < 14 && c[i + 1][0] <= a) i++; const p = c[i], q = c[i + 1]; v.push(Math.max(0.01, p[1] + (q[1] - p[1]) * clamp((a - p[0]) / 5, -0.4, 1.4))); }
    for (let i = 0; i < 16; i++) { const t = v.slice(i * 5, i * 5 + 5).reduce((x, y) => x + y, 0); for (let j = 0; j < 5; j++) v[i * 5 + j] *= g[i] / t; }
    let w = 0; for (let a = 80; a <= MAXA; a++) w += Math.pow(0.87, a - 80); for (let a = 80; a <= MAXA; a++) v.push(g[16] * Math.pow(0.87, a - 80) / w);
    const n = v.reduce((x, y) => x + y, 0), o = v.map(x => x / n * tot * 1e6); o.unshift(o[0]); o[MAXA] += o.pop(); return o; // un año más: los datos son de 2025
  };
  return [one(I.m, I.tm), one(I.f, I.tf)];
}
function initPop() {
  if (Z.P) return Z.P.map(x => x.slice());
  const tot = []; let s = 0;
  for (let a = 0; a <= MAXA; a++) {
    let v;
    if (a >= 99) v = a === MAXA ? 22 : 10;
    else { let k = 0; while (KNOTS[k + 1][0] < a) k++; const [a0, v0] = KNOTS[k], [a1, v1] = KNOTS[k + 1]; v = v0 + (v1 - v0) * (a - a0) / (a1 - a0); }
    tot.push(v); s += v;
  }
  const scale = 49.9e6 / (s * 1000);
  const m = [], f = [];
  for (let a = 0; a <= MAXA; a++) {
    const t = tot[a] * 1000 * scale;
    const ms = a < 50 ? 0.508 : a < 65 ? 0.49 : a < 80 ? 0.455 : a < 90 ? 0.38 : 0.28;
    m.push(t * ms); f.push(t * (1 - ms));
  }
  return [m, f];
}

// ---------- Mortalidad: Gompertz-Makeham calibrado a la esperanza de vida ----------
const GB = 0.12;
function qx(A, a, x) { if (x === 0) return 0.0028; return clamp(0.00012 + A * Math.exp(GB * x), 0, 1); }
function e0Of(A) { let l = 1, e = 0; for (let x = 0; x < 120; x++) { const q = qx(A, x === 0 ? 0 : 1, Math.min(x, 119)); const d = l * q; e += l - d / 2; l -= d; if (l < 1e-6) break; } return e; }
const ATAB = []; for (let i = 0; i <= 520; i++) { const A = 1e-6 * Math.pow(10, i / 160); ATAB.push([A, e0Of(A)]); }
function aForE0(e) { // e0 decrece con A
  for (let i = 1; i < ATAB.length; i++) if (ATAB[i][1] <= e) { const [A0, e0] = ATAB[i - 1], [A1, e1] = ATAB[i]; return A0 + (A1 - A0) * (e0 - e) / (e0 - e1); }
  return ATAB[ATAB.length - 1][0];
}
function remLife(A, age) { let l = 1, e = 0; for (let x = age; x < 125; x++) { const q = qx(A, 1, x); const d = l * q; e += l - d / 2; l -= d; if (l < 1e-5) break; } return e; }

// ---------- Fecundidad por edad (pico en la edad media a la maternidad) ----------
const ASFR = (() => { const w = []; let s = 0; for (let a = 15; a <= 49; a++) { const v = Math.exp(-0.5 * ((a - 32.6) / 5.4) ** 2); w.push(v); s += v; } return w.map(v => v / s); })();
const MIGP = (() => { const w = []; let s = 0; for (let a = 0; a <= MAXA; a++) { const v = Math.exp(-0.5 * ((a - 30) / 9) ** 2) + (a < 15 ? 0.12 : 0); w.push(v); s += v; } return w.map(v => v / s); })();

// Tasas de actividad (EPA aproximada) para menores de 55
function actBase(a, sex) {
  if (a < 16) return 0;
  const T = [[16,0.08],[20,0.42],[25,0.80],[30,0.89],[45,0.89],[50,0.86],[55,0.78]];
  let k = 0; while (k < T.length - 1 && T[k + 1][0] <= a) k++;
  const v = k >= T.length - 1 ? T[T.length - 1][1] : T[k][1] + (T[k + 1][1] - T[k][1]) * (a - T[k][0]) / (T[k + 1][0] - T[k][0]);
  return sex === 0 ? Math.min(0.96, v * 1.05) : v * 0.95;
}

// ---------- Senda base (escenario INE intermedio) ----------
const icfBase = y => !Z.es ? Z.fert + (1.42 - Z.fert) * (1 - Math.exp(-0.012 * (y - 2026))) : y <= 2026 ? 1.10 : y <= 2050 ? lerp(1.10, 1.22, (y - 2026) / 24) : lerp(1.22, 1.28, (y - 2050) / 26);
// Saldo migratorio (miles): dato real 2026-27 y senda intermedia entre INE y AIReF (ver DECISIONES.md)
const migBase = y => !Z.es ? Z.mig : y <= 2027 ? 600 : y <= 2040 ? lerp(430, 300, (y - 2028) / 12) : y <= 2050 ? lerp(300, 290, (y - 2040) / 10) : 290;
const e0Base = (y, s) => { const t = y - 2025; if (!Z.es) { const g = (s === 0 ? 5.6 : 3.5) * Z.e0k; return Z.e0[s] + g * Math.min(t, 50) / 50 + (t > 50 ? g * 0.4 * (t - 50) / 50 : 0); } const g = s === 0 ? 5.6 : 3.5; return (s === 0 ? 81.47 : 86.53) + g * Math.min(t, 50) / 50 + (t > 50 ? g * 0.4 * (t - 50) / 50 : 0); };

// ---------- Mundo exterior (con semilla) ----------
// world[y] = {oil, food, trade, supply, ecb, shocks:[ids], events:[ids]}
function buildWorld(seed, D) {
  const W = {}; let oil = 104, food = 100, trade = 100, supply = 0.2, ecb = 2.25, pe = 2.6;
  const active = []; // {id, until}
  for (let y = Y0; y <= 2140; y++) {
    const r = (k) => hash(seed, 'w', y, k);
    const shocks = [], events = [];
    if (y < 2130 && (y - Y0) % 4 === 0) {
      // 0-2 choques por ronda y 50 % de imprevisto español
      const n = r('n') < 0.35 ? 0 : r('n') < 0.85 ? 1 : 2;
      for (let i = 0; i < n; i++) { const sh = D.SHOCKS[Math.floor(r('s' + i) * D.SHOCKS.length)]; const yy = y + Math.floor(r('sy' + i) * 4); active.push({ sh, from: yy, until: yy + sh.dur - 1 }); }
      if (r('ev') < 0.5) { const ev = D.EVENTS[Math.floor(r('e') * D.EVENTS.length)]; const yy = y + Math.floor(r('ey') * 4); active.push({ ev, from: yy, until: yy + (ev.dur || 1) - 1 }); }
    }
    let tO = 100, tF = 100, tT = 100, tS = 0.2;
    for (const a of active) if (a.sh && y >= a.from && y <= a.until) { tO += a.sh.oil || 0; tF += a.sh.food || 0; tT += a.sh.trade || 0; tS += a.sh.supply || 0; if (y === a.from) shocks.push(a.sh.id); }
    for (const a of active) if (a.ev && y === a.from) events.push(a.ev.id);
    const nz = k => (r(k) - 0.5) * 2;
    oil = oil + 0.45 * (tO - oil) + 6 * nz('o');
    food = food + 0.5 * (tF - food) + 3 * nz('f');
    trade = trade + 0.5 * (tT - trade) + 2 * nz('t');
    supply = clamp(supply + 0.6 * (tS - supply) + 0.1 * nz('u'), 0, 3);
    W[y] = { oil: Math.max(30, oil), food: Math.max(50, food), trade: clamp(trade, 40, 130), supply, shocks, events, evActive: active.filter(a => a.ev && y >= a.from && y <= a.until).map(a => a.ev.id) };
  }
  // BCE: regla de Taylor con 1 año de retraso sobre la inflación de la zona euro
  let prevOil = 100, prevFood = 100, prevTrade = 100;
  for (let y = Y0; y <= 2140; y++) {
    const w = W[y];
    const eur = 2 + 0.04 * (w.oil - prevOil) + 0.03 * (w.food - prevFood) + 0.03 * (prevTrade - w.trade) + 0.8 * w.supply - 0.16;
    w.euroInfl = eur; ecb = clamp(2 + 1.3 * (pe - 2) + 0.15, 0, 6); w.ecb = y === Y0 ? 2.25 : ecb; pe = eur;
    w.dOil = w.oil - prevOil; w.dFood = w.food - prevFood; w.dTrade = prevTrade - w.trade;
    prevOil = w.oil; prevFood = w.food; prevTrade = w.trade;
  }
  return W;
}
// Mundo «en calma» a partir de un año (para proyecciones: no se conocen los choques futuros)
function calmWorld(W, from) {
  if (W['calm' + from]) return W['calm' + from];
  const C = {}; const b = W[from];
  let oil = b.oil, food = b.food, trade = b.trade, supply = b.supply, ecb = b.ecb, po = b.oil, pf = b.food, pt = b.trade;
  for (let y = from + 1; y <= 2140; y++) {
    oil += 0.45 * (100 - oil); food += 0.5 * (100 - food); trade += 0.5 * (100 - trade); supply += 0.6 * (0.2 - supply); ecb += 0.5 * (2.25 - ecb);
    C[y] = { oil, food, trade, supply, ecb, shocks: [], events: [], evActive: [], dOil: oil - po, dFood: food - pf, dTrade: pt - trade };
    po = oil; pf = food; pt = trade;
  }
  W['calm' + from] = C; return C;
}

// ---------- Efectos de las decisiones ----------
// Una decisión aprobada: {id (opción), topic, year, kind:'tema'|'dilema'|'evento', fam}
// Efecto: [variable, delta, retraso, rampa] → aporta delta·ejecución·rampa(t)
function execOf(dec, opt, adminCap, seed) {
  const t = (opt.ex && opt.ex[0]) || 'n';
  const base = { n: 0.97, g: 0.8, i: 0.72, a: 0.75 }[t];
  const sens = t === 'n' ? 0 : 1;
  const noise = (hash(seed, 'ex', dec.id, dec.year) - 0.5) * (t === 'n' ? 0.06 : 0.35);
  return clamp(base + sens * (adminCap - 0.7) * 0.9 + noise, 0.15, 1.05);
}
function delayOf(dec, opt, seed) { const t = (opt.ex && opt.ex[0]) || 'n'; if (t === 'n') return 0; const r = hash(seed, 'dl', dec.id, dec.year); return r < 0.55 ? 0 : r < 0.85 ? 1 : 2; }
function ramp(t, lag, rp) { if (t < lag) return 0; if (!rp) return 1; return clamp((t - lag + 1) / rp, 0, 1); }

// Prepara la lista de efectos activos con ejecución, retraso y efectos ocultos tirados con la semilla
function prepare(decisions, D, seed, opts) {
  const out = [];
  const mult = (opts && opts.mult) || {};
  const law = {}; // última ley en vigor de cada grupo
  for (const dec of decisions) {
    const opt = D.OPT[dec.id]; if (!opt) continue;
    const g = (D.LAW || {})[dec.id], prev = g ? law[g] : null;
    const e = { dupOf: prev && prev.dec.id === dec.id ? prev : null, end: null, dec, opt, mult: mult[dec.id + '@' + dec.year] != null ? mult[dec.id + '@' + dec.year] : null,
      hidden: (opt.hid || []).map((h, i) => ({ h, on: !(opts && opts.noHid === dec.id + '@' + dec.year) && hash(seed, 'hid', dec.id, dec.year, i) < h.p, k: 0.6 + 0.8 * hash(seed, 'hk', dec.id, dec.year, i) })),
      delay: delayOf(dec, opt, seed), annulled: null };
    if (g) { if (prev && !e.dupOf) prev.end = dec.year; law[g] = e; }
    out.push(e);
  }
  return out;
}

// Hartazgo: un golpe duele más cuanto más bajo está ya el ánimo del grupo
const TIRED = 1.5;
const tired = (m, mood) => m < 0 ? m * (1 + TIRED * Math.max(0, 50 - mood) / 50) : m;

// ¿Cuenta este efecto? No si otra ley lo ha sustituido o si repite una que sigue en vigor
const counts = (e, y) => !(e.end != null && y >= e.end) && !(e.dupOf && e.dupOf.annulled == null && counts(e.dupOf, y));
const inForce = (eff, id, y, D) => !!D.LAW[id] && eff.some(e => e.dec.id === id && e.annulled == null && counts(e, y));

// ---------- Presupuesto ----------
// cfg.budget: [{year, b: {partida: % de cambio frente a lo normal}, post?}]. Vale el último; el cambio tarda 3 años.
// base: % del PIB en 2024 (Eurostat, gov_10a_exp). v: rapidez con la que se nota (1 = al momento).
// w: cuánto se lleva de los recortes forzosos (1 = como la media).
const BUD = {
  pen: { base: 13.1, min: -20, max: 20, v: 1, w: 0 }, san: { base: 6.5, min: -30, max: 30, v: 0.3, w: 1 }, edu: { base: 4.1, min: -30, max: 30, v: 0.08, w: 1 },
  dep: { base: 0.75, min: -40, max: 40, v: 0.5, w: 1 }, par: { base: 1.5, min: -40, max: 40, v: 0.5, w: 1 }, ayu: { base: 1.7, min: -40, max: 40, v: 0.4, w: 1 }, viv: { base: 0.5, min: -60, max: 100, v: 0.25, w: 1 },
  car: { base: 1.8, min: -40, max: 40, v: 0.15, w: 1.5 }, cie: { base: 3.8, min: -40, max: 40, v: 0.1, w: 1.3 }, seg: { base: 1.8, min: -30, max: 30, v: 0.4, w: 0.6 },
  def: { base: 0.9, min: -40, max: 140, v: 0.4, w: 0.6 }, amb: { base: 1.0, min: -40, max: 40, v: 0.15, w: 1.2 }, adm: { base: 5.4, min: -20, max: 20, v: 0.4, w: 0.8 },
  imp: { base: 24.4, min: -15, max: 15, v: 0.5, w: 0 },
};
// Recortar muchas barras a la vez: los primeros 2 puntos de PIB no traen protestas; a partir de ahí, cada punto pesa
const CUT = { free: 1, u: 0.4, prod: 0.4, wear: 0.5, mood: 1.6, rich: 10, pen: 60, now: 1.2 };
// Subir impuestos: enfado de cada grupo por punto de PIB (P, W, Y), golpe del momento y freno a la economía. both: pagar más y recibir menos a la vez
const TAXUP = { mood: [1.4, 4, 2.8], now: [1, 2.6, 1.8], prod: 0.7, shock: 0.6, u: 0.35, both: 3 };
const BKEYS = Object.keys(BUD), BRAMP = 3, BES = Object.fromEntries(Object.keys(BUD).map(k => [k, BUD[k].base]));
const topOf = k => k === 'imp' || k === 'def' ? BUD[k].max : BUD[k].max * 2; // sin deuda, las barras de gasto llegan al doble
function budgetPlan(list) {
  const L = (list || []).slice().sort((a, b) => a.year - b.year), P = [];
  const at = (k, y) => { let v = 0; for (const p of P) { if (y < p.year) break; v = p.from[k] + (p.to[k] - p.from[k]) * clamp((y - p.year + 1) / BRAMP, 0, 1); } return v; };
  for (const e of L) { const from = {}, to = {}; for (const k of BKEYS) { from[k] = P.length ? at(k, e.year - 1) : 0; to[k] = clamp(+(e.b[k] || 0), BUD[k].min, topOf(k)); } P.push({ year: e.year, from, to }); }
  return at;
}
// Superávit grande: a partir de 1 punto de PIB solo se aprovecha una cuarta parte. El resto se va en rebajas de impuestos y en lo que se deja de recaudar.
// Base: en 54 países (1974-2013) solo hubo 3 casos de superávit primario del 5 % o más durante 10 años (Eichengreen y Panizza)
const leakOf = s => 0.75 * Math.max(0, s - 1);
const FUND_MAX = 300; // tope del fondo, en % del PIB: lo que pase de ahí se devuelve en impuestos
const FUND_RET = 0.03; // fondo de ahorro: gana un 3 % real y pone cada año ese 3 % para pensiones (regla de Noruega)
const RESC_ON = 180, RESC_OFF = 165, DEFAULT_AT = 250; // rescate: con esa deuda no se puede gastar más hasta que baje

// ---------- Viviendas (en miles) ----------
// Punto de partida: 27,1 M de viviendas (2025), 19,6 M habitadas, 341.000 turísticas; en 2025 se terminaron 92.000 y faltaban 750.000.
const VIV = { tot: 27190, tur: 345, vac: 6990, falta: 880, hecho: 100, perPIB: 100 }; // perPIB: miles de casas al año por cada punto de PIB (unos 170.000 € por casa)
function hogares(pop) { let n = 0; for (let a = 25; a <= MAXA; a++) n += (pop[0][a] + pop[1][a]) * (a < 35 ? 0.4 : a < 65 ? 0.53 : a < 80 ? 0.6 : 0.62); return n / 1000 / Z.N; }
function casas(s, M, X, u, y) {
  const v = s.viv || (s.viv = { tot: VIV.tot, vac: VIV.vac, tur: VIV.tur, h0: s.h0, hecho: VIV.hecho, falta: VIV.falta });
  if (!v.vivir0) v.vivir0 = v.tot - v.vac - v.tur;
  // Se construye más cuando faltan casas, menos cuando hay paro; las obras públicas y las leyes suman
  const hogY = hogares(s.pop), mas = Z.es ? 0 : clamp(hogY - (v.hogY || s.h0) - 60, -40, 900) * 0.9; v.hogY = hogY; // en países que crecen se construye más
  const obj = (clamp(80 + 45 * v.falta / 1000, 40, 220) + mas) * clamp(1 - 0.03 * (u - Z.u0), 0.5, 1.15);
  v.hecho += (obj - v.hecho) * 0.25;
  const pub = X.viv > 0 ? VIV.perPIB * X.viv : 30 * X.viv, hecho = Math.max(20, v.hecho + (M.build || 0) + pub);
  const viejas = v.tot * lerp(0.001, 0.0022, (y - Y0) / 40); // casas que se caen de viejas o se derriban: más cuando envejezcan las del boom de 1960-1980
  const mov = Math.max(0, 0.02 * (v.vac - 4500)) * clamp(v.falta / 800, 0, 1.3); // vacías y segundas residencias que pasan a habitarse
  const tur = Math.max(30, VIV.tur * Math.pow(1.015, y - Y0) * Math.max(0.1, 1 + (M.tur || 0)));
  const fuera = -(M.casas || 0), turAntes = v.tur, fueraAntes = v.fuera || 0;
  v.tot += hecho - viejas; v.vac -= mov; v.tur = tur; v.fuera = fuera;
  const vivir = v.tot - v.vac - v.tur - fuera, hog = hogares(s.pop);
  const falta = VIV.falta + (hog - v.h0) - (vivir - v.vivir0); v.falta = falta;
  const o = { tot: v.tot, vivir, hog: v.vivir0 + VIV.falta + hog - v.h0, falta, hecho, viejas, mov, tur, vac: v.vac, fuera, aTur: tur - turAntes, aFuera: fuera - fueraAntes };
  if (!Z.es) for (const k in o) o[k] *= Z.N;
  return o;
}

// ---------- Paso de simulación ----------
function emptyMods() { return {}; }
function addMod(M, k, v) { M[k] = (M[k] || 0) + v; }

function run(cfg) {
  // cfg: {seed, D, decisions, until, known (año hasta el que se conoce el mundo real), hist:true}
  const { seed, D } = cfg;
  const W = cfg.world || buildWorld(seed, D);
  const known = cfg.known != null ? cfg.known : 9999;
  const calm = known < 2140 ? calmWorld(W, Math.max(Y0, known)) : null;
  const noShocks = cfg.noShocks;
  const eff = prepare(cfg.decisions || [], D, seed, cfg);
  const bAt = budgetPlan(cfg.budget);
  const pop = initPop();
  const birth = cfg.birth || 2010;
  const s = { y: Y0 - 1, pop, moodP: 60, moodW: 50, moodY: 45, u: Z.u0, P0: 0, infl: 3.5, priceIdx: 1, debt: Z.debt, hucha: 15.3 * Z.gdp / 1.7e12, i: 2.4,
    avgPen: 1516 * Z.pk, minPen: 1, gdpPrev: 0, bs: {}, penK: 1, resc: 0, fund: 0, retAge: Z.ret, mei: 0.9, credib: 0.6, waitAccum: 0, prevPenCount: 0, crisisYears: 0, annulled: {} };
  s.h0 = hogares(pop);
  const H = [];
  const deathsAt = {};
  for (let y = Y0; y <= cfg.until; y++) {
    const w0 = noShocks ? null : (y <= known || !calm ? W[y] : calm[y]);
    const w = w0 || { oil: 100, food: 100, trade: 100, supply: 0.2, ecb: 2.25, dOil: 0, dFood: 0, dTrade: 0, shocks: [], events: [], evActive: [] };
    // ---- Modificadores activos ----
    const M = {}; const admin = 0.7 + (s.Madmin || 0);
    for (const e of eff) {
      const { dec, opt } = e;
      if (y < dec.year) continue;
      if (e.annulled != null && y >= e.annulled) continue;
      if (!counts(e, y)) continue;
      if (opt.legal && cfg.noTc !== dec.id + '@' + dec.year && e.annulled == null && y > dec.year && hash(seed, 'tc', dec.id, dec.year, y) < 0.12) { e.annulled = y; s.annulled[dec.id + '@' + dec.year] = y; continue; }
      if (e.ex == null) e.ex = execOf(dec, opt, admin, seed);
      const ex = e.mult != null ? e.mult : e.ex;
      const t = y - dec.year;
      for (const f of opt.ef || []) {
        const isFlow = f[0][0] === '!'; // efecto de un solo año
        const k = isFlow ? f[0].slice(1) : f[0];
        const lag = (f[2] || 0) + (k.startsWith('mood') ? 0 : e.delay);
        if (isFlow) { if (t === lag) addMod(M, k, f[1] * ex); continue; }
        if (f[4] && t >= lag + f[4]) continue; // duración
        const r = ramp(t, lag, f[3] || 0);
        if (r > 0) addMod(M, k, f[1] * ex * r);
      }
      for (const hh of e.hidden) if (hh.on) { const r = ramp(t, hh.h.lag || 1, 3); if (r > 0) addMod(M, hh.h.v, hh.h.d * hh.k * r * ex); }
    }
    for (const evId of w.evActive || []) { const ev = D.EVM[evId]; for (const f of ev.ef) addMod(M, f[0], f[1]); }
    // Presupuesto: B = % decidido, X = lo que llega de verdad en puntos de PIB (los recortes forzosos bajan todas las barras a la vez)
    const B = {}, X = {}; const au = s.aust || 0;
    for (const k of BKEYS) { B[k] = bAt(k, y); if (s.resc && k !== 'imp') B[k] = Math.min(0, B[k]); /* el rescate anula las subidas */ const t = B[k] - 1.6 * au * BUD[k].w; s.bs[k] = (s.bs[k] || 0) + (t - (s.bs[k] || 0)) * BUD[k].v; X[k] = s.bs[k] * BUD[k].base / 100; X[k] *= k === 'imp' ? 1 : X[k] > 0 ? 0.8 : 1 + Math.abs(s.bs[k]) / 25; } // subir rinde algo menos; recortar duele más cuanto más se recorta
    const SV = ['san', 'edu', 'dep', 'par', 'ayu', 'car', 'seg'], svB = SV.reduce((t, k) => t + BUD[k].base, 0);
    const serv = 100 + SV.reduce((t, k) => t + s.bs[k] * BUD[k].base, 0) / svB + ((M.health || 0) + (M.edu || 0)) / svB * 100; // servicios públicos: 100 = como hoy
    addMod(M, 'e0', 0.35 * X.san); addMod(M, 'prod', 1.1 * X.edu + 1.0 * X.car + 0.7 * X.cie - 0.3 * Math.min(0, X.imp));
    addMod(M, 'coverage', 0.79 * 0.8 * s.bs.dep / 100); addMod(M, 'unemp', -0.25 * X.edu + 0.25 * X.par - 0.2 * X.car + 0.08 * X.imp + 0.12 * au + 0.35 * clamp(au - (s.austPrev || 0), -2, 4) + 2 * s.resc);
    const def = s.defY != null && y - s.defY <= 8 ? 1 - (y - s.defY) / 9 : 0; // la quiebra se nota 8 años, cada vez menos
    if (def > 0) { addMod(M, 'unemp', 6 * def); addMod(M, 'prod', -7 * def); addMod(M, 'moodPf', -4 * def); addMod(M, 'moodWf', -4 * def); addMod(M, 'moodYf', -4 * def); }
    if (s.resc && M.spend > 0) M.spend *= 0.5; // y recorta a la mitad las leyes que más gastan
    if (s.resc) { addMod(M, 'prod', -3); addMod(M, 'moodP', -6); addMod(M, 'moodW', -6); addMod(M, 'moodY', -6); }
    addMod(M, 'icf', 0.02 * X.ayu); addMod(M, 'poverty', -1.2 * X.ayu); addMod(M, 'gini', -0.006 * X.ayu - 0.004 * X.par);
    addMod(M, 'climDmg', -0.25 * X.amb); addMod(M, 'heat', -0.2 * X.amb); addMod(M, 'depS', -0.1 * X.def); addMod(M, 'rural', 0.4 * X.car); addMod(M, 'admin', 0.03 * X.adm); addMod(M, 'shadow', -0.6 * X.adm);
    const eduF = Math.min(X.edu, B.edu < 0 ? B.edu * BUD.edu.base / 100 * (1 + Math.abs(B.edu) / 25) : X.edu); // el recorte en colegios enfada ya, aunque a la economía le llegue años después
    addMod(M, 'moodP', 2.6 * X.san + 2 * X.seg + 6 * X.dep); addMod(M, 'moodW', 2.2 * X.san + 4 * X.par + 1.6 * X.seg + 1.6 * X.car - 2.2 * Math.min(0, X.imp)); addMod(M, 'moodY', 4 * eduF + 3.5 * X.ayu + 1.5 * X.par + X.cie - 1.2 * Math.min(0, X.imp)); addMod(M, 'moodW', 1.5 * Math.min(0, eduF));
    const bSpend = BKEYS.reduce((t, k) => k === 'imp' || k === 'pen' || k === 'dep' || k === 'par' ? t : t + B[k] * BUD[k].base / 100, 0), bTax = B.imp * BUD.imp.base / 100;
    s.austPrev = au; const penKPrev = s.penK; s.penK = 1 + B.pen / 100;
    // Recortes votados en las barras: cut = puntos de PIB recortados entre todas. Cortar de golpe trae recesión; mantener el recorte, protestas
    const cut = BKEYS.reduce((t, k) => k === 'imp' ? t : t + Math.max(0, -B[k]) * BUD[k].base / 100, 0);
    s.cutShock = (s.cutShock || 0) * 0.75 + Math.max(0, cut - (s.cutPrev || 0)); s.cutPrev = cut;
    const many = Math.max(0, cut - CUT.free), rich = many > 0 ? clamp((s.fund - 20) / 60, 0, 1) * Math.min(1, many / 5) : 0; // rich: hay dinero de sobra y aun así se recorta
    addMod(M, 'unemp', CUT.u * s.cutShock); addMod(M, 'prod', -CUT.prod * s.cutShock - CUT.wear * many);
    for (const k of ['moodP', 'moodW', 'moodY']) addMod(M, k, -CUT.mood * many - CUT.rich * rich);
    const tx = Math.max(0, X.imp), txNew = Math.max(0, tx - (s.txPrev || 0)), cutNew = Math.max(0, cut - (s.cutMax || 0)), both = Math.min(tx, many); s.txPrev = tx; s.cutMax = cut;
    s.txShock = (s.txShock || 0) * 0.75 + txNew;
    addMod(M, 'prod', -TAXUP.prod * tx - TAXUP.shock * s.txShock); addMod(M, 'unemp', TAXUP.u * s.txShock);
    ['moodP', 'moodW', 'moodY'].forEach((k, i) => { addMod(M, k, -TAXUP.mood[i] * tx - TAXUP.both * both); addMod(M, k + 'f', -TAXUP.now[i] * txNew - CUT.now * cutNew); });
    addMod(M, 'moodP', -CUT.pen * Math.max(0, 1 - s.penK)); // una pensión más baja no se olvida
    s.Madmin = M.admin || 0;
    // ---- Demografía ----
    const youngMood = s.moodY;
    const heat = Math.max(0, (1.5 + 0.028 * (y - Y0)) - 1.5) * 0.25 * (1 + (M.heat || 0));
    const pand = (w.evActive || []).includes('pandemia') || (w.shocks || []).includes('pandemia') ? 0.9 : 0;
    const e0m = e0Base(y, 0) + (M.e0 || 0) - heat - pand, e0f = e0Base(y, 1) + (M.e0 || 0) - heat - pand;
    const Am = aForE0(e0m), Af = aForE0(e0f);
    let deaths = 0;
    const [pm, pf] = s.pop;
    const nm = new Array(MAXA + 1).fill(0), nf = new Array(MAXA + 1).fill(0);
    for (let a = 0; a <= MAXA; a++) {
      const dm = pm[a] * qx(Am, 1, a), df = pf[a] * qx(Af, 1, a); deaths += dm + df;
      const to = Math.min(a + 1, MAXA); nm[to] += pm[a] - dm; nf[to] += pf[a] - df;
    }
    const pres = clamp(((s.viv ? s.viv.falta : VIV.falta) - 1000) / 500, -2, 3); // presión de la vivienda: cada 500.000 casas que faltan de más
    let icf = icfBase(y) + (M.icf || 0) - 0.015 * pres + 0.004 * (youngMood - 50) + (s.clima < 40 ? -0.05 : 0);
    icf = clamp(icf, Z.icfMin, Z.es ? 2.1 : 2.6);
    let births = 0; for (let a = 15; a <= 49; a++) births += pf[a] * ASFR[a - 15] * icf * 0.93;
    const bM = births * 105.5 / 205.5; nm[0] = bM * (1 - 0.0028); nf[0] = (births - bM) * (1 - 0.0028); deaths += births * 0.0028;
    // Migración
    let emig = 0; if (youngMood < 40) emig = clamp(20 + (40 - youngMood) * 6, 20, 80); emig = Math.max(0, emig + (M.emig || 0)) * Z.N * (Z.es ? 1 : 0.5);
    let mig = migBase(y) + ((M.mig || 0) - 15 * (s.u - Z.u0)) * Z.N; mig = Math.max(Z.es ? -150 : Math.min(-150 * Z.N, Z.mig * 1.5), mig);
    for (let a = 0; a <= MAXA; a++) { nm[a] += mig * 1000 * MIGP[a] * 0.5; nf[a] += mig * 1000 * MIGP[a] * 0.5; }
    for (let a = 22; a <= 35; a++) { nm[a] -= emig * 1000 / 28; nf[a] -= emig * 1000 / 28; }
    for (let a = 0; a <= MAXA; a++) { nm[a] = Math.max(0, nm[a]); nf[a] = Math.max(0, nf[a]); }
    s.pop = [nm, nf];
    let tot = 0, p65 = 0, p1664 = 0, p322 = 0, p80 = 0, p6579 = 0;
    for (let a = 0; a <= MAXA; a++) { const t = nm[a] + nf[a]; tot += t; if (a >= 65) p65 += t; if (a >= 16 && a < 65) p1664 += t; if (a >= 3 && a <= 22) p322 += t; if (a >= 80) p80 += t; else if (a >= 65) p6579 += t; }
    // ---- Edad de jubilación ----
    const e0avg = (e0m + e0f) / 2;
    let retAge = Z.ret + (M.retAge || 0) + ((M.retLink || 0) > 0 ? Math.max(0, (e0avg - Z.e0ref)) * 0.66 * Math.min(1, M.retLink) : 0);
    retAge = clamp(Math.round(retAge * 2) / 2, Z.ret - 4, Z.ret + 5);
    const effRet = Z.ret - 1.7 + 0.7 * Math.min(1, (y - Y0) / 15) + (retAge - Z.ret) * 0.7 + (M.effRet || 0);
    // ---- Cuidados (dependencia) ----
    const dependents = p80 * 0.27 + p6579 * 0.045;
    const coverage = clamp(0.79 - 0.002 * (y - Y0) + (M.coverage || 0) * (0.85 + 0.3 * (admin - 0.7)), 0.4, 0.99);
    const waitlist = dependents * (1 - coverage);
    const carersOut = waitlist * 0.22 * (1 - clamp(M.carers || 0, 0, 0.8));
    // ---- Empleo ----
    let L = 0, Lyoung = 0, women4564 = 0;
    for (let a = 16; a <= Math.min(MAXA, 75); a++) for (let sx = 0; sx < 2; sx++) {
      const p = s.pop[sx][a]; let act;
      if (a < 55) act = actBase(a, sx);
      else if (a < effRet) act = lerp(0.78, 0.5, (a - 55) / Math.max(1, effRet - 55)) * (sx === 0 ? 1.05 : 0.93);
      else if (a < retAge) act = 0.16; else act = 0.04;
      if (a >= 55) act = clamp(act + (M.act || 0) / 100, 0, 0.95);
      const tr = Math.min(1, (y - Y0) / 25); // tendencia: más actividad femenina y de mayores (EPA, AIReF)
      if (a >= 16 && a < 55) act = clamp(act + ((M.actAll || 0) + (sx === 1 ? 5 : 1.5) * tr) / 100, 0, 0.97);
      else if (a >= 55 && a < effRet) act = clamp(act + 7 * tr / 100, 0, 0.95);
      L += p * act; if (a < 30) Lyoung += p * act; if (sx === 1 && a >= 45 && a < 65) women4564 += p * act;
    }
    L -= carersOut;
    // Paro
    const eF = Z.eF, cyc = 6 * (w.trade < 100 ? (100 - w.trade) / 100 : 0) * (1 + (M.depT || 0)) + 3 * eF * Math.max(0, w.dOil) / 100 * (1 + (M.depE || 0)) + 0.8 * w.supply * (1 + (M.depS || 0)) * 0.5;
    let u = lerp(Z.u0, Z.u0 * 8.5 / 10.5, (y - Y0) / 12) - 1.5 * Z.u0 / 10.5 * clamp((y - 2039) / 21, 0, 1) /* con menos gente en edad de trabajar, el paro sigue bajando hasta 2060 */ + (M.unemp || 0) + cyc + (s.clima < 30 ? 1.5 : 0) + (M.autoU || 0);
    u = clamp(u, Z.uMin, 30);
    const E = L * (1 - u / 100);
    const viv = casas(s, M, X, u, y);
    // Productividad
    const autom = (y - Y0) * 1 + (M.autom || 0);
    const debtDrag = s.debt > 120 + Z.D ? Math.min(0.03, (s.debt - 120 - Z.D) * 0.0004) : 0;
    const worldDrag = 0.03 * eF * (1 + (M.depE || 0)) * Math.max(0, (w.oil - 100) / 100) + 0.05 * (1 + (M.depT || 0)) * Math.max(0, (100 - w.trade) / 100) + 0.012 * (1 + (M.depS || 0)) * w.supply;
    const climDmg = clamp(0.08 + 0.012 * (y - Y0) * (1 + (M.climDmg || 0)), 0, 2) * ((w.evActive || []).includes('dana') ? 3 : 1);
    if (!s.P0) s.P0 = Z.gdp / E;
    s.prodTrend = (s.prodTrend || 1) * (1.008 + 0.002 * autom / 50) * (1 - debtDrag * 0.1); if (!Z.es) s.prodTrend *= 1 + 0.007 * Math.log(49318 / (Z.pc * s.prodTrend)); // los países pobres crecen más deprisa, como en la clasificación
    const P = s.P0 * s.prodTrend * (s.clima < 45 ? 0.996 : 1) * (1 + (M.prod || 0) / 100) * (1 - worldDrag) * (1 - climDmg / 100);
    const gdp = E * P;
    const g = s.gdpPrev ? gdp / s.gdpPrev - 1 : 0.02;
    // Economía sumergida
    const shadow = clamp(15 + (M.shadow || 0) + 1.6 * Math.max(0, (M.contrib || 0) + 0.5 * (M.tax || 0)) + (s.clima < 40 ? 1 : 0), 4, 30);
    const declared = (1 - shadow / 100) / 0.85;
    // Inflación (viene de fuera, filtrada por las dependencias)
    const dE = clamp(1 + (M.depE || 0), 0.4, 1.6), dF = clamp(1 + (M.depF || 0), 0.4, 1.6), dT = clamp(1 + (M.depT || 0), 0.4, 1.6), dS = clamp(1 + (M.depS || 0), 0.4, 1.6), dR = clamp(1 + (M.depR || 0), 0.4, 1.6);
    const iE = 0.04 * eF * dE * w.dOil, iF = 0.03 * dF * w.dFood, iT = 0.03 * dT * w.dTrade, iS = 0.5 * dS * (w.supply - 0.2), iI = clamp((M.ipc || 0) + 0.1 * (Z.u0 - u) / 2, -0.5, 0.5);
    let infl = y === Y0 ? 3.0 : 2 + iE + iF + iT + iS + iI;
    infl = clamp(infl, -1.5, 14);
    s.priceIdx *= 1 + infl / 100;
    // Salarios (participación salarial; la automatización la reduce)
    const ws = clamp(0.47 + (M.wshare || 0) - 0.0005 * autom, 0.35, 0.55);
    const wage = ws * gdp / E * 0.78; // salario bruto medio anual (euros de hoy)
    const lagLoss = clamp((infl - s.infl) * 0.6, -3, 6) / 100; // los salarios van 1 año por detrás
    const realWageG = (s.wagePrev ? wage / s.wagePrev - 1 : 0) - lagLoss;
    // ---- Pensiones ----
    let cnt = 0; for (let a = 0; a <= MAXA; a++) { const t = s.pop[0][a] + s.pop[1][a]; if (a >= effRet) cnt += t * 0.95; else if (a >= 40) cnt += t * 0.06; }
    cnt *= 0.995;
    const newcomers = (s.pop[0][Math.floor(effRet)] + s.pop[1][Math.floor(effRet)]) * 0.95;
    const careerAvg = 1;
    const repl = clamp(0.82 * (1 + (M.repl || 0)), 0.3, 1.1) * Z.rk;
    const maxPen = 3481 * Z.pk * (1 + (M.maxPen || 0)) * Math.pow(1.004, y - Y0);
    const minPenV = 900 * Z.pk * (1 + (M.minPen || 0));
    const newPen = clamp(wage / 14 * repl * careerAvg, minPenV, maxPen);
    // Revalorización real
    let rv;
    if ((M.irp || 0) > 0.5) rv = (s.penGap > 0.5 ? 1.0025 : 1 + (infl + 0.5) / 100) / (1 + infl / 100);
    else rv = 1 + (M.reval || 0) / 100;
    if (s.aust > 0.5) rv *= 1 - Math.min(0.02, 0.002 * s.aust);
    if (def > 0) rv *= 1 - 0.03 * def;
    if ((M.ndc || 0) > 0.5 && s.penGap > 1) rv *= 1 - Math.min(0.002, 0.0008 * (s.penGap - 1)); // cuentas nocionales: freno automático, como en Suecia
    if (y === Y0) rv = 1;
    const prevCnt = s.prevPenCount || cnt;
    const stay = Math.max(0, prevCnt - Math.max(0, prevCnt + newcomers - cnt));
    s.avgPen = y === Y0 ? 1516 * Z.pk : (stay * s.avgPen * rv + Math.max(0, cnt - stay) * newPen) / cnt;
    // Impago: tras una quiebra se paga solo una parte de cada pensión (75 % el primer año, 5 puntos más cada año)
    const dt = s.defY != null ? y - s.defY : 99, pay = (dt >= 1 && dt <= 5 ? 0.7 + 0.05 * dt : 1) * (1 + Math.max(-0.3, M.penCut || 0));
    const payPrev = s.pay || 1; s.pay = pay;
    const minLift = (M.minPen || 0) * 0.32 * 900 * Z.pk / s.avgPen; // las mínimas suben el gasto
    const penSpend = cnt * s.avgPen * s.penK * pay * (1 + minLift) * 14 / gdp * 100 + (M.pgasto || 0);
    const contrib = (ws / 0.47) * Z.con * declared + (M.contrib || 0);
    // MEI → hucha
    const mei = Math.max(0, (y <= 2029 ? lerp(0.9, 1.2, (y - 2026) / 3) : 1.2) + (M.mei || 0));
    const meiRev = mei * 0.3 * declared; // % del PIB
    const penGapRaw = penSpend - contrib;
    let huchaUse = 0;
    if ((y >= 2033 || (M.huchaOpen || 0) > 0.5) && !(M.huchaLock > 0.5) && penGapRaw > 0) huchaUse = Math.min(penGapRaw * 0.35, s.hucha * 1e9 / gdp * 100, 0.4);
    s.hucha = Math.max(0, s.hucha * (1 + 0.004 + (M.huchaRet || 0) / 100) + (meiRev - huchaUse) * gdp / 100 / 1e9);
    // ---- Resto del presupuesto ----
    if (!s.base) s.base = { s65: p65 / tot, s322: p322 / tot, dep: dependents };
    const health = 6.6 * Z.hz * (0.6 + 0.4 * (p65 / tot) / s.base.s65) + (M.health || 0);
    const edu = 4.3 * Z.ez * (p322 / tot) / s.base.s322 + (M.edu || 0);
    const depSpend = 0.75 * Z.dz * (dependents * coverage) / (s.base.dep * 0.79) * (1 - (M.copago || 0));
    const interest = s.debt * s.i / 100;
    // Crisis de deuda: saltan los recortes y las subidas de impuestos automáticos
    const jobless = 1.5 * u / Z.u0 * (1 + B.par / 100);
    const otherPrimary = Z.k0 - Z.adj * Math.min(1, (y - Y0) / 30) + (health - 6.6 * Z.hz) + (edu - 4.3 * Z.ez) + (depSpend - 0.75 * Z.dz) + (M.spend || 0) - (M.tax || 0) + bSpend - bTax + 1.5 * u / Z.u0 * B.par / 100 - (meiRev - 0.27) - 0.6 * (declared - 1) * 30 + climDmg * 0.5 + 0.12 * (u - Z.u0) + (s.clima < 30 ? 0.6 : 0);
    const prim = (penGapRaw - huchaUse) + otherPrimary; // déficit antes de intereses y de recortes forzosos
    const defPre = prim + interest;
    // Con mucha deuda nadie presta sin condiciones: saltan recortes forzosos, más duros cuanto mayor es la deuda
    const press = clamp((s.debt - 125 - Z.D) / 45, 0, 1);
    const tgt = clamp(press * (defPre - 2) + 0.04 * Math.max(0, s.debt - 150 - Z.D), 0, s.resc ? 26 : 18);
    s.aust = Math.max(0, (s.aust || 0) + clamp((tgt - (s.aust || 0)) * 0.3, s.debt < 150 + Z.D ? -2.5 : -0.8, 3));
    if (cfg.noCrisis) s.aust = 0; // para medir lo que cuesta una ley sin mezclarlo con la crisis
    let broke = 0; if (s.debt > DEFAULT_AT + Z.D && !cfg.noCrisis) { s.debt = 170 + Z.D; s.defY = y; s.defN = (s.defN || 0) + 1; broke = 1; } // quiebra: no se paga parte de la deuda
    if (s.debt > RESC_ON + Z.D || broke) s.resc = cfg.noCrisis ? 0 : 1; else if (s.debt < RESC_OFF + Z.D) s.resc = 0;
    const fundUse = FUND_RET * s.fund;
    const defRaw = defPre - s.aust - fundUse, leak = leakOf(-defRaw), deficit = defRaw + leak;
    // Prima de riesgo: el interés sube con la deuda, sin tope barato
    const prem = 0.015 * Math.max(0, s.debt - 100 - Z.D) + 0.02 * Math.max(0, s.debt - 150 - Z.D) + (s.clima < 30 ? 1 : 0) + (deficit > 4 ? 0.3 : 0);
    const newCost = w.ecb * dR + 0.8 + prem;
    s.i += (newCost - s.i) / (7 * dR); s.i = clamp(s.i, 0.5, 9);
    // El déficit ya incluye los intereses: no se vuelven a sumar aquí
    // Con la deuda a cero, lo que sobra va al fondo; si vuelve a faltar dinero, se gasta el fondo antes de pedir prestado
    const net = s.debt / ((1 + g) * (1 + infl / 100)) + deficit + (M.debt || 0) - (s.fund * (1 + FUND_RET) / (1 + g) - fundUse);
    s.debt = Math.max(0, net); s.fund = clamp(-net, 0, FUND_MAX);
    // ---- Desigualdad, pobreza, territorio, clima ----
    const gini = clamp(Z.gini + (M.gini || 0) + 0.002 * (u - Z.u0), Z.gMin, Z.gMax);
    s.realPenIdx = (s.realPenIdx || 1) * rv;
    const povGoal = clamp(Z.pov - 30 * (M.minPen || 0) - 25 * (s.penK * pay - 1) + 40 * (1 - s.realPenIdx) * 0.5 + (M.poverty || 0) + 0.4 * (u - Z.u0), 3, Z.povMax);
    s.pov = s.pov == null ? povGoal : s.pov + (povGoal - s.pov) * (povGoal < s.pov ? 0.12 : 0.35); const poverty = s.pov; // mejora poco a poco, en 10 o 15 años; empeora más deprisa
    const rural = clamp(15 - 0.07 * (y - Y0) + (M.rural || 0), 5, 25);
    const temp = 1.5 + 0.028 * (y - Y0);
    // ---- Ánimo de los grupos ----
    const dU = u - (s.uPrev != null ? s.uPrev : u);
    const inflHit = 0.6 * Math.max(0, infl - 3);
    const imm = { p: 0, w: 0, y: 0 };
    // sin problema a la vista, la gran reforma enfada más; en plena crisis se entiende mejor
    for (const e of eff) if (e.dec.year === y && e.annulled == null && counts(e, y)) { let m = e.opt.mo || [0, 0, 0]; if (e.opt.mod) m = m.map(x => e.dec.cri ? (x < 0 ? x / 2 : x) : e.dec.calm ? x - 4 : x); const pol = e.opt.f === 'EI' || e.opt.f === 'ED' ? 1.5 : e.opt.f === 'T' ? 0 : 0.5; imm.p += tired(m[0], s.moodP) - pol; imm.w += tired(m[1], s.moodW) - pol; imm.y += tired(m[2], s.moodY) - pol; }
    s.moodP += 0.08 * (55 + (M.moodP || 0) - 0.5 * (s.aust || 0) - s.moodP) + 70 * (rv - 1) + 90 * (s.penK - penKPrev) + 60 * (pay - payPrev) + imm.p - inflHit * 0.5 - (waitlist - (s.waitPrev || waitlist)) / 4e4 / Z.N + (M.moodPf || 0);
    s.moodW += 0.08 * (55 + (M.moodW || 0) - 0.5 * (s.aust || 0) - 0.9 * (retAge - Z.ret) - s.moodW) + 60 * realWageG - 1.5 * dU + imm.w - inflHit - 0.5 * ((M.tax || 0) + (M.contrib || 0) > 0.3 ? 1 : 0) + (M.moodWf || 0);
    s.moodY += 0.08 * (55 - 2 * pres + (M.moodY || 0) - 0.5 * (s.aust || 0) - 0.04 * Math.min(150, Math.max(0, s.debt - 110 - Z.D)) - s.moodY) - 2.5 * dU + imm.y - inflHit * 0.8 + (M.moodYf || 0);
    s.moodP = clamp(s.moodP, 0, 100); s.moodW = clamp(s.moodW, 0, 100); s.moodY = clamp(s.moodY, 0, 100);
    let a1829 = 0, a3066 = 0, a67 = 0; for (let a = 18; a <= MAXA; a++) { const t = s.pop[0][a] + s.pop[1][a]; if (a < 30) a1829 += t; else if (a < retAge) a3066 += t; else a67 += t; }
    s.clima = (a1829 * s.moodY + a3066 * s.moodW + a67 * s.moodP) / (a1829 + a3066 + a67);
    // ---- Guardar ----
    s.waitPrev = waitlist; s.uPrev = u; s.prevPenCount = cnt; s.gdpPrev = gdp; s.wagePrev = wage; s.infl = infl; s.penGap = penGapRaw - huchaUse; s.y = y;
    const rec = { y, tot, births, deaths, mig: mig - emig, emig, icf, e0m, e0f, Am, Af, p65s: p65 / tot, depRatio: p65 / p1664, retAge, effRet,
      L, E, u, gdp, g, wage, realWageG, ws, autom, shadow, infl, iE, iF, iT, iS, iI, ecb: w.ecb, priceIdx: s.priceIdx, rv,
      penCount: cnt, avgPen: s.avgPen, newPen, penSpend, contrib, penGap: penGapRaw, huchaUse, hucha: s.hucha, mei,
      deficit, leak, serv, laws: M.spend || 0, taxes: BUD.imp.base + (M.tax || 0) + bTax, meiRev, prim, interest, jobless, B, resc: s.resc, cut, cutRich: rich, both, txUp: tx, broke, defN: s.defN || 0, penK: s.penK, pay, fund: s.fund, fundUse, debt: s.debt, aust: s.aust, i: s.i, prem, health, edu, depSpend, dependents, waitlist, coverage, carersOut,
      viv, falta: viv.falta * 1000, gini, poverty, rural, temp, climDmg, admin, dep: [dE, dF, dT, dS, dR], moodP: s.moodP, moodW: s.moodW, moodY: s.moodY, clima: s.clima, bTax,
      world: w, afil: E / cnt, priv: M.priv || 0, repl, minPenV, maxPen, shocks: w.shocks, events: w.events, annulled: Object.assign({}, s.annulled), credib: deficit < 3 && s.debt < 120 + Z.D ? 2 : deficit < 4 ? 1 : 0 };
    if (cfg.pyr && (cfg.pyr === true || cfg.pyr.includes(y))) rec.pop = [nm.slice(), nf.slice()];
    H.push(rec);
  }
  return { H, W, eff };
}

// Coste de una propuesta: cuánto empeora (+) o mejora (−) las cuentas al año, en puntos de PIB, de media en los 12 años siguientes
function costOf(cfg, id, year, post) {
  const go = ds => { const H = run(Object.assign({}, cfg, { decisions: ds, until: year + 12, noCrisis: true, noTc: id + '@' + year })).H; let s = 0; for (let y = year + 1; y <= year + 12; y++) s += H[y - Y0].prim; return s / 12; };
  const ds = cfg.decisions || [];
  return go([...ds, Object.assign({ id, year }, post ? { post: 1 } : null)]) - go(ds);
}

// ---------- Cifras de las etiquetas de cada propuesta ----------
// Qué dato de la simulación hay detrás de cada etiqueta. Las que no están aquí no tienen dato y se quedan con su palabra.
// [dato, sentido bueno (+1 sube, −1 baja)]
const CHIP = {
  gasto: ['Gasto', 'Gasto hoy', 'Coste hoy', 'Gasto futuro', 'bank|Inversión'], ingresos: ['Ingresos'], impuestos: ['Impuestos'], cobro: ['Ingreso hoy'], cotiz: ['Cotizaciones', 'Seg. Social'],
  deficit: ['Déficit', 'Déficit hoy', 'Déficit transición', 'Margen'], deuda: ['Deuda'], parados: ['Paro', 'Paro joven'], ocup: ['Trabajadores', 'Cotizantes', 'Empleo mayor', 'Empleo', 'Sin empleos nuevos'],
  pib: ['Productividad', 'PIB', 'Producción', 'Crecimiento', 'Economía', 'factory|Inversión', 'robot|Inversión', 'Turismo'], animoP: ['person-simple-cane|Ánimo'], animoW: ['briefcase|Ánimo'], animoY: ['Ánimo joven'], clima: ['Ánimo', 'Clima social'],
  pobres: ['Pobreza'], gini: ['Desigualdad'], oculta: ['Sumergida', 'Fraude futuro'], bebes: ['Nacimientos'], hucha: ['Hucha', 'Rentabilidad'], pension: ['Pensión nueva'], media: ['Poder de compra'], minima: ['Mínimas'], privada: ['Tu pensión', 'Cuenta propia'],
  espera: ['Lista de espera', 'Cobertura', 'Cuidados', 'Plazas', 'Cuidadoras'], vida: ['Esperanza de vida', 'Vida', 'Vidas'], precios: ['Precios hoy', 'Precio comida'], depE: ['lightning|Dependencia'], depF: ['grains|Dependencia'], depT: ['boat|Dependencia'], depS: ['package|Dependencia'], depR: ['percent|Dependencia'],
  llegadas: ['Llegadas', 'airplane-landing|Trabajadores', 'Acogida', 'Médicos', 'Enfermeras'], fuga: ['Fuga'], rural: ['Zonas rurales', 'Escuelas rurales'], danos: ['Daños', 'Daños clima'], nomina: ['Nómina'], servicios: ['Servicios'], prima: ['Prima', 'Prima de riesgo'], gestion: ['Gestión', 'Ejecución'], salarios: ['Salarios % PIB', 'Sueldos'],
  casas: ['Vivienda', 'Oferta', 'Alquiler social'], falta: ['Alquiler'], obra: ['Obra nueva'],
};
const CHIPOF = {}; for (const k in CHIP) for (const n of CHIP[k]) CHIPOF[n] = k;
// Etiquetas que necesitan un dato propio en esa propuesta
const CHIPID = {
  'destope|Sueldos altos': 'altosC', 'irpf_prog|Rentas altas': 'altosT', 'activa|Cotizaciones': 'cotizE', 'recortes|Servicios': 'servG', 'reducir_deuda|Servicios': 'servG', 'dil_bruselas_0|Servicios': 'servG',
  'cuidadoras|Cuidadoras': 'cuidan', 'carburantes|Precios hoy': 'hogar', 'dil_gas_luz_0|Dependencia': 'depE4', 'dil_pandemia_0|Vidas': 'vidas', 'dil_pandemia_1|Vidas': 'vidas', 'dil_pandemia_0|PIB': 'pibY', 'dil_pandemia_1|Economía': 'pibY',
  'dil_ia_salto_1|Ingresos': 'ayudaY', 'dil_huelga_jov_1|Ayuda': 'bono', 'dil_bruselas_2|Sanción': 'multa', 'dil_enfermeras_0|Sanidad': 'vida', 'dil_ola_migr_0|Acogida': 'acoge', 'dil_ola_migr_1|Acogida': 'acoge',
  'dil_autonomos_0|Cotizaciones': 'cotizY', 'dil_autonomos_0|Autónomos': 'auton', 'dil_autonomos_1|Autónomos': 'auton', 'dil_colegios_0|Educación': 'pib',
};
const AUTONOMOS = 3.4e6;
const M1 = f => (a, b) => (f(a) - f(b)) * b.gdp / 100 / 1e6; // puntos de PIB → millones de euros
// dato: [cálculo, ventana ('m' media de los 12 años, 'f' al cabo de 12 años, 'c' media de los 4 primeros), sentido bueno, mínimo para enseñarlo]
const CHV = {
  gasto: [(a, b) => ((a.penSpend + a.depSpend) * a.gdp - (b.penSpend + b.depSpend) * b.gdp + (a.health + a.edu + a.laws - b.health - b.edu - b.laws) * b.gdp) / 100 / 1e6, 'm', -1, 50],
  impuestos: [M1(h => h.taxes), 'm', 0, 50], cobro: [(a, b) => (b.debt - a.debt) * b.gdp / 100 / 1e6, 'y', 1, 100], media: [(a, b) => a.avgPen - b.avgPen, 'f', 1, 1], ingresos: [M1(h => h.taxes + h.contrib + h.meiRev), 'm', 1, 50], cotiz: [M1(h => h.contrib + h.meiRev), 'm', 1, 50],
  deficit: [M1(h => h.prim), 'm', -1, 50], deuda: [M1(h => h.debt - h.fund), 'f', -1, 500], parados: [(a, b) => a.u / 100 * a.L - b.u / 100 * b.L, 'm', -1, 500], ocup: [(a, b) => a.E - b.E, 'm', 1, 500],
  pib: [(a, b) => (a.gdp - b.gdp) / 1e6, 'm', 1, 200], animoP: [(a, b) => a.moodP - b.moodP, 'c', 1, 0.15], animoW: [(a, b) => a.moodW - b.moodW, 'c', 1, 0.15], animoY: [(a, b) => a.moodY - b.moodY, 'c', 1, 0.15], clima: [(a, b) => a.clima - b.clima, 'c', 1, 0.15],
  pobres: [(a, b) => (a.poverty * a.p65s * a.tot - b.poverty * b.p65s * b.tot) / 100, 'm', -1, 500], gini: [(a, b) => (a.gini / b.gini - 1) * 100, 'm', -1, 0.1], oculta: [(a, b) => (a.shadow - b.shadow) * b.gdp / 100 / 1e6, 'm', -1, 100], bebes: [(a, b) => a.births - b.births, 'm', 1, 100],
  hucha: [(a, b) => (a.hucha - b.hucha) * 1000, 'f', 1, 100], pension: [(a, b) => a.newPen - b.newPen, 'f', 1, 1], minima: [(a, b) => a.minPenV - b.minPenV, 'f', 1, 1], privada: [(a, b) => a.priv - b.priv, 'f', 1, 1], espera: [(a, b) => a.waitlist - b.waitlist, 'm', -1, 200],
  vida: [(a, b) => (a.e0m + a.e0f - b.e0m - b.e0f) / 2 * 365, 'm', 1, 1], precios: [(a, b) => (a.priceIdx / b.priceIdx - 1) * 100, 'c', -1, 0.15], ...Object.fromEntries(['depE', 'depF', 'depT', 'depS', 'depR'].map((k, i) => [k, [(a, b) => (a.dep[i] / b.dep[i] - 1) * 100, 'f', -1, 0.5]])),
  llegadas: [(a, b) => (a.mig + a.emig - b.mig - b.emig) * 1000, 'm', 0, 300], fuga: [(a, b) => (a.emig - b.emig) * 1000, 'm', -1, 200], rural: [(a, b) => (a.rural * a.tot - b.rural * b.tot) / 100, 'f', 1, 500], danos: [(a, b) => (a.climDmg - b.climDmg) * b.gdp / 100 / 1e6, 'm', -1, 20],
  casas: [(a, b) => (a.viv.vivir - b.viv.vivir) * 1000, 'f', 1, 1000], falta: [(a, b) => a.falta - b.falta, 'f', -1, 1000],
  obra: [(a, b) => (a.viv.hecho - b.viv.hecho) * 1000, 'm', 1, 200],
  altosC: [M1(h => h.contrib), 'm', 0, 50], altosT: [M1(h => h.taxes), 'm', 0, 50], cotizE: [(a, b) => (a.contrib * a.gdp - b.contrib * b.gdp) / 100 / 1e6, 'm', 1, 50], servG: [M1(h => h.laws), 'm', 0, 50], cuidan: [(a, b) => a.carersOut - b.carersOut, 'm', -1, 100],
  hogar: [(a, b) => (a.taxes - b.taxes) * b.gdp / 100 / (b.viv.vivir * 1000), 'm', -1, 1], depE4: [(a, b) => (a.dep[0] / b.dep[0] - 1) * 100, 'c', -1, 0.5], vidas: [(a, b) => b.deaths - a.deaths, 'y', 1, 50], pibY: [(a, b) => (a.gdp - b.gdp) / 1e6, 'y', 1, 100],
  ayudaY: [M1(h => h.laws), 'y', 1, 50], bono: [(a, b) => (a.laws - b.laws) * b.gdp / 100 / 3000, 'y1', 1, 1000], multa: [M1(h => h.debt), 'y1', -1, 50], acoge: [(a, b) => (a.mig + a.emig - b.mig - b.emig) * 1000, 'y', 0, 300], cotizY: [M1(h => h.contrib), 'y1', 1, 50], auton: [(a, b) => (b.contrib - a.contrib) * b.gdp / 100 / (AUTONOMOS * Z.N), 'y1', 1, 1],
  nomina: [(a, b) => -((a.contrib + a.taxes) - (b.contrib + b.taxes) + (a.mei - b.mei) * 0.3) * b.gdp / 100 / b.E / 12, 'm', 1, 1], servicios: [(a, b) => a.serv - b.serv, 'm', 1, 0.1], prima: [(a, b) => a.i - b.i, 'm', -1, 0.01], gestion: [(a, b) => (a.admin / b.admin - 1) * 100, 'f', 1, 0.5], salarios: [(a, b) => (a.wage - b.wage) / 14, 'm', 1, 1],
};
function chipVals(cfg, id, year, chips, mult, post) {
  const mk = id + '@' + year, ds = cfg.decisions || [], go = (d, x) => run(Object.assign({}, cfg, { decisions: d, until: year + 12, noCrisis: true }, x)).H;
  const A = go([...ds, Object.assign({ id, year }, post ? { post: 1 } : null)], { mult: { [mk]: mult }, noHid: mk, noTc: mk }), B = go(ds), at = y => [A[y - Y0], B[y - Y0]];
  return chips.map(c => {
    if (c[1] === '=' || (c[2] === 'Alquiler' && id.startsWith('topes'))) return null; // el precio del alquiler no se calcula
    const k = CHIPID[id + '|' + c[2]] || CHIPOF[c[0] + '|' + c[2]] || CHIPOF[c[2]]; if (!k) return null; const [f, w, g, min] = CHV[k]; let v = 0;
    if (id === 'auto_enrol' && k === 'nomina') v = -0.03 * B[year + 1 - Y0].wage / 14; // el 3 % del sueldo que va al plan
    else if (k === 'auton') v = (id === 'dil_autonomos_0' ? 1 : -1) * 0.0004 * mult * B[year + 1 - Y0].gdp / (AUTONOMOS * Z.N); // la cuota sola, sin el efecto del fraude
    else if (w === 'y') v = f(...at(year)); else if (w === 'y1') v = f(...at(year + 1)); else if (w === 'f') v = f(...at(year + 12)); else { const n = w === 'c' ? 4 : 12; for (let i = 1; i <= n; i++) v += f(...at(year + i)) / n; }
    return Math.abs(v) < min ? null : { k, v, good: g ? v * g > 0 : c[3] === 1 };
  });
}

// ---------- Tu vida laboral: estudios, trabajo, sueldo e impuestos ----------
// Reglas de 2026 (Agencia Tributaria y Seguridad Social) en euros de hoy; los tramos suben con los sueldos.
// cfg.me: tus elecciones [{ y, k: 'edu' | 'job', v }]. Lo ya vivido sale de la semilla; el futuro es lo que se espera de media.
const EDU = { eso: { at: 18, w: 0.784, u: 1.25, pub: 1.15 }, fp: { at: 20, w: 1, u: 0.95, pub: 1.08, yrs: 2 }, uni: { at: 22, w: 1.36, u: 0.65, pub: 0.98, yrs: 4 } };
const AGEW = [[18, 0.52], [20, 0.575], [30, 0.893], [40, 1.006], [50, 1.086], [60, 1.124], [80, 1.124]]; // sueldo según la edad, INE 2024
const W26 = 27001, CAP26 = 61214.4, SMI26 = 17094;
const RETA = [[670, 653.59], [900, 718.95], [1166.7, 849.67], [1300, 950.98], [1700, 960.78], [1850, 1143.79], [2030, 1209.15], [2330, 1274.51], [2760, 1356.21], [3190, 1437.91], [3620, 1519.61], [4050, 1601.31], [6000, 1732.03], [Infinity, 1928.1]];
const IRPF = [[12450, 0.19], [20200, 0.24], [35200, 0.3], [60000, 0.37], [300000, 0.45], [Infinity, 0.47]];
const ageW = a => { for (let i = 1; i < AGEW.length; i++) if (a <= AGEW[i][0]) { const p = AGEW[i - 1], q = AGEW[i]; return p[1] + (q[1] - p[1]) * clamp((a - p[0]) / (q[0] - p[0]), 0, 1); } return 1.124; };
const scale = b => { let t = 0, lo = 0; for (const [hi, r] of IRPF) { if (b <= lo) break; t += (Math.min(b, hi) - lo) * r; lo = hi; } return t; };
// Propuestas que cambian tu nómina de forma directa. Las demás te llegan por los sueldos y el paro del país.
const LIFELAW = ['irpf_baja', 'irpf_prog', 'tipo_unico', 'renta_basica', 'destope', 'seguro_dep', 'mei_sube', 'mei_quitar', 'auto_enrol', 'smi_sube', 'smi_cong', 'smi_sector', 'fpdual', 'menos_control', 'factura_e', 'recortes', 'reducir_deuda', 'dil_autonomos_0', 'dil_bruselas_1', 'cri_imp'];
// Una nómina de un año. g: bruto; job: emp, fun o aut; on(id): años que lleva en vigor esa propuesta, o -1
function payslip(g, job, h, on, dole) {
  const k = h.wage / W26, r = { g, ss: 0, tax: 0, plan: 0, rb: 0, base: 0 };
  const meiPt = h.mei + (on.skip === 'mei_sube' && on.raw('mei_sube') >= 0 ? -0.8 : 0) + (on.skip === 'mei_quitar' && on.raw('mei_quitar') >= 0 ? 1.2 : 0);
  const x = g / k; let red;
  if (job === 'aut') {
    r.base = RETA.find(t => x / 12 <= t[0])[1] * 12 * k;
    const fz = on('dil_autonomos_0'); r.ss = r.base * (0.306 + Math.max(0, meiPt) / 100) * (fz >= 0 && fz < 2 ? 0.97 : 1);
    red = Math.min(2000, x * 0.05);
  } else {
    r.base = on('destope') >= 0 ? g : Math.min(g, CAP26 * k);
    if (!dole) r.ss = r.base * (0.0635 + Math.max(0, meiPt) / 600);
    const n = x - r.ss / k; red = 2000 + (n <= 14852 ? 7302 : n <= 17673.52 ? 7302 - 1.75 * (n - 14852) : n < 19747.5 ? 2364.34 - 1.14 * (n - 17673.52) : 0);
  }
  r.er = job === 'aut' || dole ? 0 : r.base * (0.3135 + Math.max(0, meiPt) / 120 - (on('bajar_cot') >= 0 ? 0.01 : 0)); // lo que paga la empresa por ti, además del sueldo
  if (!dole && on('seguro_dep') >= 0) r.ss += r.base * 0.003;
  if (!dole && on('cri_imp') >= 0) r.ss += r.base * 0.005;
  const b = Math.max(0, x - r.ss / k - red);
  let t = on('tipo_unico') >= 0 ? Math.max(0, b - 5550) * 0.21 : Math.max(0, scale(b) - scale(5550));
  if (on('irpf_prog') >= 0 && b > 100000) t += (b - 100000) * 0.05;
  if (on('irpf_baja') >= 0) t -= 600 * clamp((x - 16000) / 4000, 0, 1) * clamp((60000 - x) / 10000, 0, 1);
  let f = 1 + (on.skip === 'presu' ? 0 : (h.bTax || 0) / BUD.imp.base);
  if (on('dil_bruselas_1') >= 0) f += 0.033;
  if (on('cri_imp') >= 0) f += 0.04;
  if (on('renta_basica') >= 0) { f += x > 40000 ? 0.25 : 0.05; r.rb = 6000 * Math.min(1, (on('renta_basica') + 1) / 3); }
  r.tax = Math.max(0, t * f) * k;
  if (on('auto_enrol') >= 0 && job !== 'aut' && !dole) r.plan = g * 0.03;
  r.net = g - r.ss - r.tax - r.plan + r.rb;
  return r;
}
// Contratar a una persona: lo que cuesta al año y lo que deja. t: cómo va el negocio (1,1 es lo normal).
function staff(h, on, t) {
  const k = h.wage / W26, w = 19000 * k * (1 + (on('smi_sube') >= 0 ? 0.05 : 0) - (on('smi_cong') >= 0 ? 0.03 : 0) - (on('smi_sector') >= 0 ? 0.05 : 0));
  const cost = w * (1 + 0.3135 + Math.max(0, h.mei) / 120 - (on('bajar_cot') >= 0 ? 0.01 : 0)), hrs = on('j32') >= 0 ? 0.86 : on('j375') >= 0 ? 0.96 : 1;
  const rev = 25500 * k * 1.15 * t * hrs * (1 - 1.5 * (h.u - Z.u0 + 0.5) / 100);
  return { w, cost, rev, gain: rev - cost };
}

// ---------- Tus gastos: día a día, casa, hijos y ahorro ----------
// Precios de 2026 en euros de hoy: alquiler y venta por m² (Idealista), gasto por persona sin vivienda (INE), crianza (Save the Children).
// Si tienes casa propia o alquilas un piso entero, se cuenta tu mitad: vives en pareja.
const HOME = { fam: { k: 0 }, hab: { k: 0 }, a2: { m: 60, k: 1 }, a3: { m: 90, k: 3 }, c2: { m: 60, k: 1, own: 1 }, c3: { m: 90, k: 3, own: 1 } };
const RENT = 15.3, SALE = 2823, ROOM = 430, LIVE = 9390, KID = 3600, HYP = 0.0303, STYLE = { aus: 0.75, nor: 1, gen: 1.35 };
const COSTS = { biz: [6000, 20000], cur: 6000, sol: 4000, emp: 1500 };
function lawOn(eff, y) { return id => { let v = -1; for (const e of eff) if (e.dec.id === id && e.annulled == null && y > e.dec.year && counts(e, y)) v = Math.max(v, y - e.dec.year - 1); return v; }; }
function homeQuote(h, v, age, on) { // al año, tu parte
  const T = HOME[v], k = h.wage / W26, P = k * clamp(1 + 0.15 * (h.falta / Z.N - 1.01e6) / 1e6, 0.7, 1.6);
  if (v === 'fam') return { cost: 1800 * k };
  const cap = (on('topes_mas') >= 0 ? 0.95 : 1) * (on('topes_fuera') >= 0 ? 1.05 : 1), bono = age <= 35 && on('dil_huelga_jov_1') >= 0 && on('dil_huelga_jov_1') < 4;
  const less = r => bono ? Math.max(r * 0.4, r - 3000) : r, bills = 1080 * k;
  if (v === 'hab') return { cost: less(ROOM * 12 * P * cap) };
  if (!T.own) { const r = less(T.m * RENT * 12 * P * cap / 2); return { rent: r, cost: r + bills }; }
  const price = T.m * SALE * P / 2, aval = age <= 35 && on('avales') >= 0, n = clamp(75 - age, 5, 25), loan = price * (aval ? 1 : 0.8);
  return { price, aval, n, loan, entry: price - loan + price * 0.1, pay: loan * HYP / (1 - Math.pow(1 + HYP, -n)), bills: bills * 2 };
}
const penTax = (g, h) => { const k = h.wage / W26, x = g / k; return Math.max(0, scale(Math.max(0, x - 2000 - (x <= 14852 ? 7302 : x <= 17673.52 ? 7302 - 1.75 * (x - 14852) : x < 19747.5 ? 2364.34 - 1.14 * (x - 17673.52) : 0))) - scale(5550)) * k; };
// Impuesto de sucesiones: tarifa estatal (Ley 29/1987). Hoy casi todas las comunidades perdonan gran parte: se quita el 75 % (supuesto).
const ISD = [[7993, 0.0765], [15981, 0.085], [23968, 0.0935], [31956, 0.102], [39943, 0.1105], [47931, 0.119], [55918, 0.1275], [63906, 0.136], [71893, 0.1445], [79881, 0.153], [119758, 0.1615], [159635, 0.187], [239389, 0.2125], [398778, 0.255], [797555, 0.2975], [Infinity, 0.34]];
function inheritTax(x, h, on) {
  if (on('tipo_unico') >= 0 || x <= 0) return 0; const k = h.wage / W26, b = Math.max(0, x / k - 15957); let t = 0, lo = 0;
  for (const [hi, r] of ISD) { if (b <= lo) break; t += (Math.min(b, hi) - lo) * r; lo = hi; }
  return t * k * (on('fortunas') >= 0 ? 1.2 : 0.25);
}
const CAREFEE = 25842, STAGE = [[0, '🔨', 'Taller'], [1e5, '🏭', 'Pyme'], [1e6, '🏢', 'Empresa mediana'], [5e6, '🏙️', 'Gran empresa'], [2.5e7, '🎩', 'Magnate'], [1e9, '🦄', 'Milmillonario'], [1e10, '🌐', 'Gigante mundial'], [1.252e11, '👑', 'Número 1 del país'], [8.8e11, '🚀', 'Número 1 del mundo']];
// Apuestas de empresa: te juegas la empresa entera y el resultado se sabe a los 3 años. [valor mínimo, [[probabilidad, por cuánto se multiplica]…]]. Supuesto del juego
const BETS = { ext: [3e5, [[0.45, 0.5], [0.4, 2], [0.15, 3.5]]], ia: [1e6, [[0.5, 0.2], [0.3, 3], [0.2, 10]]], coh: [1e7, [[0.6, 0.1], [0.2, 5], [0.17, 20], [0.03, 100]]] };
function betOdds(id, h, on) { // tus votos mueven la suerte: ciencia y menos trámites ayudan; mucho paro, estorba
  const b = 1 + clamp(h.B.cie / 200 + (on('menos_control') >= 0 ? 0.05 : 0) - Math.max(0, h.u - Z.u0 - 0.5) * 0.03, -0.25, 0.25), L = BETS[id][1].slice(1).map(x => [x[0] * b, x[1]]);
  return [[1 - L.reduce((s, x) => s + x[0], 0), BETS[id][1][0][1]], ...L];
}
function betRoll(O, r) { let c = 0; for (const x of O) { c += x[0]; if (r < c) return x[1]; } return O[O.length - 1][1]; }
const stageOf = K => { let s = STAGE[0]; for (const x of STAGE) if (K >= x[0]) s = x; return s; };
// Precio de llevar un coche: gasolina o luz según lo que dependemos de la energía de fuera y cómo esté el mundo
const fuelK = (h, on) => clamp((0.55 + 0.45 * h.dep[0]) * (1 + 0.3 * h.iE) * (on('carburantes') >= 0 ? 0.9 : 1), 0.5, 2.2);
const smiK = on => 1 + (on('smi_sube') >= 0 ? 0.07 : 0) - (on('smi_cong') >= 0 ? 0.05 : 0) - (on('smi_sector') >= 0 ? 0.08 : 0);
function yearly(h, on, age) { const k = h.wage / W26, f = fuelK(h, on), s = smiK(on); // al año
  return { car1: (1400 + 1200 * f) * k, car2: (1200 + 400 * f) * k, buy1: 20000 * k, buy2: 28000 * k, dom1: 1350 * s * k, dom2: 11300 * s * k, seg: 888 * k * (age < 40 ? 0.8 : age < 55 ? 1 : age < 65 ? 1.5 : age < 75 ? 2.2 : 3), care: CAREFEE * k }; }
function flatQuote(h, on) { const k = h.wage / W26, P = k * clamp(1 + 0.15 * (h.falta / Z.N - 1.01e6) / 1e6, 0.7, 1.6), cap = (on('topes_mas') >= 0 ? 0.95 : 1) * (on('topes_fuera') >= 0 ? 1.05 : 1), price = 60 * SALE * P;
  return { price, entry: price * 0.3, loan: price * 0.8, pay: price * 0.8 * HYP / (1 - Math.pow(1 + HYP, -25)), rent: 60 * RENT * 12 * P * cap * 0.92 * 0.85 }; }
const BOSS = 0.03; // si no trabajas en tu negocio lo lleva un encargado: crece 3 puntos menos al año (supuesto)
const INV = [[0, 0], [0.03, 0.24], [0.045, 0.4], [0, 1.5]]; // cuenta, fondo, bolsa, cripto: media y vaivén (solo partidas antiguas)
// Inversiones reales: [lo que rinden al año ya quitada la inflación, vaivén, cuánto se mueven con las bolsas]. 4 Letras, 5 deuda de España, 6 Ibex 35, 7 S&P 500, 8 bitcoin
// Medias: UBS Yearbook 2026 (España 1976-2025; EE. UU. 1900-2025). Vaivén: aproximado. Bitcoin: ni gana ni pierde a la larga, es un supuesto
const RET = { 4: [0.01, 0.015, 0], 5: [0.026, 0.07, 0], 6: [0.049, 0.22, 0.8], 7: [0.066, 0.19, 0.8], 8: [0, 0.6, 0.4] };
const gauss = (seed, t) => clamp(Math.sqrt(-2 * Math.log(Math.max(1e-6, hash(seed, t, 'a')))) * Math.cos(2 * Math.PI * hash(seed, t, 'b')), -2.5, 2.5);
function invRate(t, y, seed, past, h, h1) { // h, h1: este año y el anterior
  if (t < 4) return Math.max(-0.7, INV[t][0] + (past ? (hash(seed, 'bolsa' + y) - 0.5) * INV[t][1] : 0));
  const [m, sd, c] = RET[t], z = past ? clamp(c * gauss(seed, 'mundo' + y) + Math.sqrt(1 - c * c) * gauss(seed, 'inv' + t + y), -2.2, 2.2) : 0;
  const cy = t === 5 ? (h.i - 2.5) * 0.006 - (h.i - h1.i) * 0.05 : t === 4 ? (h.i - 2.5) * 0.003 : 0; // si sube el interés que paga el país, sus bonos caen ese año y luego rinden más
  return Math.exp(Math.log(1 + m) + sd * z) - 1 + cy;
}
function growth(h, on, t, K) { // cuánto crece tu empresa en un año
  let g = 0.03 + (t - 0.9) * 0.22 - 0.01 * (h.u - Z.u0 + 0.5) + (on('menos_control') >= 0 ? 0.01 : 0) + (on('bajar_cot') >= 0 ? 0.005 : 0) - (on('j32') >= 0 ? 0.03 : on('j375') >= 0 ? 0.008 : 0) - (on('smi_sube') >= 0 ? 0.003 : 0);
  if (g > 0 && K > 1e5) g /= 1 + 0.35 * Math.log10(K / 1e5); return g; // cuanto más grande, más cuesta crecer
}
function family(seed) { const c = 50 + Math.floor(hash(seed, 'padres') * 9), n = 3 + Math.floor(hash(seed, 'cuida') * 4), H = 30000 + 270000 * Math.pow(hash(seed, 'herencia'), 1.5); return { care: c, end: c + n, own: 83 + Math.floor(hash(seed, 'mayor') * 6), gifts: [[c - 2, H / 3], [c + n, H * 2 / 3]] }; }
// Declaración de la renta: lo que ya te quitaron del sueldo, más alquileres y ahorro, menos los hijos (Ley 35/2006)
const SAVT = [[6000, 0.19], [50000, 0.21], [200000, 0.23], [300000, 0.27], [Infinity, 0.3]], KIDMIN = [2400, 2700, 4000];
function taxReturn(h, on, o) { // o: work (ya retenido), gross, rent (neto), gain, div, ages
  const k = h.wage / W26, b = Math.max(0, o.gross / k - 4000), r = Math.max(0, o.rent / k) * 0.5, flat = on('tipo_unico') >= 0;
  const rTax = (flat ? r * 0.21 : scale(b + r) - scale(b)) * k, base = Math.max(0, o.gain + o.div) / k;
  let sTax = 0, lo = 0; for (const [hi, t] of SAVT) { if (base <= lo) break; sTax += (Math.min(base, hi) - lo) * t; lo = hi; } sTax *= k;
  let kid = 0; o.ages.forEach((a, i) => { kid += (KIDMIN[Math.min(2, i)] + (a < 3 ? 2800 : 0)) * 0.19 / 2; }); kid = Math.min(kid * k, o.work + rTax + sTax);
  const held = o.work + base * 0.19 * k; return { work: o.work, rTax, sTax, kid, held, res: o.work + rTax + sTax - kid - held, extra: rTax + sTax - kid };
}
function money(cfg, life, R, birth, Y, pens) {
  const H = R.H, now = cfg.now || Y0, me = cfg.me, at = y => H[clamp(y - Y0, 0, H.length - 1)], rows = [], kids = [];
  let home = 'fam', style = 'nor', inv = 0, sol = 0, sav = 0, hyp = null, nb = 0, broke = 0, free = 0, nf = 0, wbS = 0, wbN = 0;
  let K = 0, kin = 0, nego = 0, pt = Array(9).fill(0), pn = Array(9).fill(0), car = 0, carY = 0, dom = 0, seg = 0, cui = 0, flats = [], fis = 0, black = 0, nc = 0, ne = 0; const fam = family(cfg.seed), tOf = y => y < now ? life.luck : life.luckNow;
  const fdebt = (f, y) => { const t = y - f.y, q = Math.pow(1 + HYP, 25); return t >= 25 ? 0 : f.loan * (q - Math.pow(1 + HYP, t)) / (q - 1) / Math.pow(1.02, t); };
  const debt = y => { if (!hyp || y - hyp.y >= hyp.n) return 0; const t = y - hyp.y; return hyp.loan * (Math.pow(1 + HYP, hyp.n) - Math.pow(1 + HYP, t)) / (Math.pow(1 + HYP, hyp.n) - 1) / Math.pow(1.02, t); };
  for (let y = Math.max(Y0, life.start); y < Y + pens.length; y++) {
    const h = at(y), a = y - birth, on = lawOn(R.eff, y), k = h.wage / W26, w = life.rows.find(r => r.y === y), ev = me.filter(e => e.y + 1 === y);
    let inc = w ? (y < now ? w.net : w.e) : (p => p - penTax(p, h))(pens[y - Y] || 0);
    let one = 0, forced = '';
    const F = flatQuote(h, on), sellF = () => { const f = flats.shift(); return F.price * 0.95 - fdebt(f, y); };
    if (broke) { // el banco corta: vendes lo que tengas y, si no, la casa o te mudas a algo más barato
      if (flats.length) { one -= sellF(); forced = 'piso'; } else if (K > 0) { one -= K * 0.7; K = kin = nego = 0; forced = 'empresa'; }
      else if (HOME[home].own) { one -= homeQuote(h, home, a, on).price * 0.95 - debt(y); hyp = null; home = 'a2'; forced = 'venta'; }
      else if (home === 'a3' || home === 'a2') { home = home === 'a3' || kids.length ? 'a2' : 'hab'; forced = 'mudanza'; }
      broke = 0;
    }
    for (const e of ev) {
      if (e.k === 'home') { if (HOME[home].own) { const p = homeQuote(h, home, a, on).price; one -= p * 0.95 - debt(y); hyp = null; } home = e.v; if (HOME[home].own) { const q = homeQuote(h, home, a, on); one += e.c ? q.price * 1.1 : q.entry; hyp = e.c ? null : { y, n: q.n, loan: q.loan, pay: q.pay }; } }
      else if (e.k === 'amo') { one += debt(y); hyp = null; } // pagas de golpe lo que queda de hipoteca
      else if (e.k === 'kid') { if (kids.length < HOME[home].k) kids.push(y); }
      else if (e.k === 'p2') { if (e.v > 0) { if (flats.length < 3) { one += e.c ? F.price * 1.1 : F.entry; flats.push({ y, loan: e.c ? 0 : F.loan, pay: e.c ? 0 : F.pay }); } } else if (flats.length) one -= sellF(); }
      else if (e.k === 'mag' || e.k === 'neg') { if (e.v > 0) { one += e.v * k; K += e.v * k; kin += e.v * k; if (e.k === 'neg') nego = 1; } else { const f = e.v === -1 ? 1 : 0.5, s = K * f; K -= s; kin *= 1 - f; one -= s * 0.8; if (f === 1) nego = 0; } }
      else if (e.k === 'car') { car = e.v; if (car) { carY = y; one += (car === 1 ? 20000 : 28000) * k; } }
      else if (e.k === 'dom') dom = e.v; else if (e.k === 'seg') seg = e.v; else if (e.k === 'cui') cui = e.v; else if (e.k === 'fis') fis = e.v;
      else if (e.k === 'ayc') { nc++; one += 20000 * k; } else if (e.k === 'aye') { ne++; one += 20000 * k; }
      else if (e.k === 'life') style = e.v; else if (e.k === 'inv') inv = e.v;
      else if (e.k === 'cur') one += COSTS.cur * k; else if (e.k === 'sol') { sol = 1; one += COSTS.sol * k; }
      else if (e.k === 'biz') { for (let i = 0; i < e.v; i++) one += COSTS.biz[Math.min(1, nb++)] * k; } else if (e.k === 'emp' && e.v < 0) one -= COSTS.emp * k * e.v;
    }
    if (car && y > carY && (y - carY) % 14 === 0) one += (car === 1 ? 20000 : 28000) * k; // el coche se cambia cada 14 años
    const need = a >= fam.care && a < fam.end ? 'padres' : a >= fam.own ? 'tu' : '', plaza = need && hash(cfg.seed, 'plaza' + need) < h.coverage;
    const C = yearly(h, on, a), cc = !need ? 0 : plaza ? C.care * (on('copago') >= 0 ? 0.4 : 0.3) * (need === 'padres' ? 0.5 : 1) : cui ? C.care * (need === 'padres' ? 0.5 : 1) : 0;
    const self = need === 'padres' && !plaza && !cui; if (self && w) inc *= 0.9; // cuidas tú: trabajas menos horas
    let her = 0, herTax = 0; for (const [ga, gv] of fam.gifts) if (a === ga) { her = gv * k; herTax = inheritTax(her, h, on); one -= her - herTax; }
    const carC = car ? C['car' + car] : 0, domC = dom ? C['dom' + dom] : 0, segC = seg ? C.seg : 0;
    const be = y < now && K > 0 ? me.find(e => e.k === 'bet' && e.y + 3 === y) : null, bet = be ? { v: be.v, m: betRoll(betOdds(be.v, at(be.y), lawOn(R.eff, be.y)), hash(cfg.seed, 'bet' + be.v + be.y)) } : null; if (bet) K *= bet.m;
    let g = 0, div = 0; if (K > 0) { g = clamp(growth(h, on, tOf(y), K / k) + (y < now ? (hash(cfg.seed, 'emp' + y) - 0.5) * 0.3 : 0), -0.45, 0.6) - (!(w && w.job === 'aut') && (nego || y > (cfg.gf == null ? Infinity : cfg.gf)) ? BOSS : 0); K *= 1 + g; if (nego || K > 3e5 * k) { div = K * 0.02; K -= div; } }
    let fl = 0; for (const f of flats) fl += F.rent - (y - f.y < 25 ? f.pay / Math.pow(1.02, y - f.y) : 0);
    const T = HOME[home], stud = home === 'fam' && !inc, red = sav < 0, st = red ? 'aus' : style;
    const gen = stud ? 0 : LIVE * k * STYLE[st] * (home === 'fam' ? 0.55 : 1), q = homeQuote(h, home, a, on);
    const hip = hyp && y - hyp.y < hyp.n ? hyp.pay / Math.pow(1.02, y - hyp.y) : 0;
    const hc = stud ? 0 : T.own ? hip + q.bills - (sol ? 480 * k : 0) : q.cost;
    let kc = 0; for (const b of kids) if (y - b < 22) kc += Math.max(0, KID * k - (on('guarde') >= 1 && y - b < 3 ? 2400 : 0) - (on('cheque_hijo') >= 0 && y - b < 18 ? 600 : 0));
    const rate = t => invRate(t, y, cfg.seed, y < now, h, at(y - 1)), sum = L => L.reduce((a, b) => a + b, 0);
    const ir = inv && !me.some(e => e.k === 'inv' && e.c && e.y === y) ? rate(inv) : 0;
    // Inversiones con cantidad propia (i1 fondo, i2 bolsa, i3 criptomonedas): entras y sales el mismo día que lo eliges
    const fit = () => { const t = sum(pt), f = t > 0 ? clamp(sav / t, 0, 1) : 1; if (f < 1) for (let i = 1; i < 9; i++) { pt[i] *= f; pn[i] *= f; } };
    for (const e of me) if (e.y === y && /^i[1-8]$/.test(e.k)) { const i = +e.k[1]; if (e.v > 0) { pt[i] += e.v * k; pn[i] += e.v * k; } else { pt[i] *= 1 + e.v; pn[i] *= 1 + e.v; } }
    fit(); const p0 = pt.slice(), pr = Array(9).fill(0), pq = Array(9).fill(0); let pS = 0; for (let i = 1; i < 9; i++) if (pt[i] > 0) { pq[i] = rate(i); pr[i] = pt[i] * pq[i]; pS += pr[i]; pt[i] += pr[i]; }
    // Lo que eliges comprar se aparta ese mismo día: ya no sube ni baja con la bolsa o las criptomonedas
    let ap = 0; if (inv) for (const e of me) if (e.y === y) {
      if (e.k === 'home' && HOME[e.v].own) { const z = homeQuote(h, e.v, a, on); ap += e.c ? z.price * 1.1 : z.entry; } else if (e.k === 'amo') ap += debt(y);
      else if (e.k === 'p2' && e.v > 0) ap += e.c ? F.price * 1.1 : F.entry; else if ((e.k === 'mag' || e.k === 'neg') && e.v > 0) ap += e.v * k;
      else if (e.k === 'car' && e.v) ap += (e.v === 1 ? 20000 : 28000) * k; else if (e.k === 'biz') ap += (e.v === 2 ? 26000 : COSTS.biz[Math.min(1, nb)]) * k;
      else if (e.k === 'ayc' || e.k === 'aye') ap += 20000 * k; else if (e.k === 'cur' || e.k === 'sol') ap += COSTS[e.k] * k; }
    const ret = pS + (sav > 0 ? Math.max(0, sav - sum(p0) - Math.max(0, one) - ap * 1.03) * ir : sav * 0.07); // lo ya gastado no está invertido
    const left = inc - gen - hc - kc - carC - domC - segC - cc + fl + div; sav += left + ret - one;
    const pg = w ? w.g : pens[y - Y] || 0, wk = w ? w.tax : penTax(pg, h);
    let rn = 0; for (const f of flats) rn += Math.max(0, F.rent - fdebt(f, y) * HYP);
    const decl = taxReturn(h, on, { work: wk, gross: pg, rent: rn, gain: Math.max(0, ret), div, ages: kids.filter(b => y - b < 25).map(b => y - b) });
    // Ocultar una parte: pagas menos, pero si te pillan devuelves lo de 4 años y otro tanto de multa
    let hid = 0, fine = 0; const pi = clamp(0.06 + (on('inspectores') >= 1 ? 0.08 : 0) + (on('factura_e') >= 1 ? 0.05 : 0) - (on('menos_control') >= 1 ? 0.03 : 0), 0.02, 0.5);
    if (fis) { hid = decl.rTax * 0.4 + (w && w.job === 'aut' ? w.tax * 0.25 : 0); black = Math.min(black + hid, hid * 4 + black * 0.75); }
    if (black > 0) { if (on('amnistia') === 0) black = 0; if (y < now) { if (hash(cfg.seed, 'insp' + y) < pi) { fine = black * 2; black = 0; } } else { fine = black * 2 * pi; black *= 1 - pi; } }
    sav -= decl.extra - hid + fine;
    let feq = 0; for (const f of flats) feq += Math.max(0, F.price - fdebt(f, y + 1));
    const own0 = T.own ? Math.max(0, q.price - debt(y + 1)) : 0, rich = Math.max(0, sav + own0 + feq + K - 3.7e6 * k), wt = on('tipo_unico') >= 0 ? 0 : rich * (on('fortunas') >= 0 ? 0.03 : 0.01);
    if (sav > wt) sav -= wt; else K = Math.max(0, K - wt);
    let help = 0; if (sav < -10000 * k) { if (flats.length || K > 0 || HOME[home].own || home === 'a3' || (home === 'a2' && !kids.length)) broke = 1; if (sav < -20000 * k) { help = -20000 * k - sav; sav = -20000 * k; } }
    fit(); // si no llega el dinero, se vende parte de lo invertido
    const own = T.own ? Math.max(0, q.price - debt(y + 1)) : 0;
    // Bienestar (0-100): lo que el dinero compra en tu vida. No cuenta para la nota
    const wb = clamp(50 + { aus: -12, nor: 0, gen: 9 }[st] + { fam: a < 27 ? 0 : -8, hab: -8, a2: 3, a3: 5, c2: 9, c3: 12 }[home] + Math.min(3, kids.length) * 5 + (w && w.st === 'paro' ? -14 : 0) + (w && w.st === 'opo' ? -5 : 0) + (sav < 0 ? -14 : sav > inc * 0.5 && inc ? 5 : 0) + (sol ? 1 : 0) + (car ? 3 : 0) + (dom === 2 ? 6 : dom ? 3 : 0) + Math.min(8, (nc + ne) * 3) + (K > 1e7 * k ? 6 : K > 1e6 * k ? 3 : 0)
      - Math.min(12, Math.max(0, 100 - h.serv) * (a >= 65 ? 0.5 : 0.35)) * (seg ? 0.25 : 1) - (need && !plaza && !cui ? 12 : 0), 0, 100);
    if (y < now) { wbS += wb; wbN++; } if (w) { free += inc - hc; nf++; }
    rows.push({ kin, nego, p0, pr, pq, pt: pt.slice(), pn: pn.slice(), hm: hyp && y - hyp.y < hyp.n ? (hyp.n - y + hyp.y) * 12 : 0, fm: flats.filter(f => f.pay && y - f.y < 25).map(f => (25 - y + f.y) * 12), ir, owe: T.own ? debt(y + 1) : 0, bet, decl, hid, fine, fis, pi, carC, domC, segC, cc, need, plaza: plaza ? 1 : 0, self: self ? 1 : 0, her, herTax, K, g, div, fl, nf2: flats.length, feq, wt, car, dom, seg, cui, y, a, inc, gen, hc, hip, kc, one, ret, left, sav, help, forced, own, wb, home, style, st, inv, sol, nk: kids.length, small: kids.filter(b => y - b < 22).length });
  }
  const past = rows.filter(r => r.y < now), L = past.at(-1);
  return { rows, kids, sav: L ? L.sav : 0, own: L ? L.own : 0, K: L ? L.K : 0, kin: L ? L.kin : 0, pt: L ? L.pt : Array(9).fill(0), pn: L ? L.pn : Array(9).fill(0), feq: L ? L.feq : 0, nc, ne, fam, last: L, wb: wbN ? wbS / wbN : null, free: free / Math.max(1, nf) };
}

function working(cfg, R, birth, Y, skip) {
  const H = R.H, me = cfg.me, now = cfg.now || Y0, rows = [], log = [], seed = cfg.seed;
  const e0 = me.find(e => e.k === 'edu'), j0 = me.find(e => e.k === 'job');
  let edu = e0 ? e0.v : 'fp', job = 'emp', opo = 0, est = 0, nextEdu = null, first = true, biz = 0, seen = 0;
  const luckB = 0.6 + hash(seed, 'negocio'); // cómo te irá el negocio (media 1,1): tarda unos 8 años en verse; el futuro cuenta con lo que ya sabes
  const at = y => H[clamp(y - Y0, 0, H.length - 1)], start = birth + EDU[edu].at;
  const opoN = y => 1 + Math.floor(hash(seed, 'opo' + y) * 3) + (at(y).aust > 0.5 ? 2 : 0);
  const S = { got: 0, tax: 0, ss: 0, total: 0, all: 0, bases: [], yrs: 0, worked: 0, paro: 0 };
  for (let y = start; y < Y; y++) {
    const h = at(y), a = y - birth;
    const raw = id => { let v = -1; for (const e of R.eff) if (e.dec.id === id && e.annulled == null && y > e.dec.year && counts(e, y)) v = Math.max(v, y - e.dec.year - 1); return v; };
    const on = id => id === skip ? -1 : raw(id); on.skip = skip; on.raw = raw;
    if (first) { first = false; if (j0 && j0.v === 'fun') { opo = y + opoN(y); job = null; } else if (j0) job = j0.v; log.push([y, job ? 'start' : 'opo', job]); }
    for (const e of me) if (e !== e0 && e !== j0 && (e.k === 'edu' || e.k === 'job') && e.y + 1 === y) {
      if (e.k === 'job') { if (e.v === 'fun') { opo = y + opoN(y); log.push([y, 'opo', null]); } else { job = e.v; opo = 0; log.push([y, 'job', job]); } }
      else { nextEdu = e.v; est = y + EDU[e.v].yrs; log.push([y, 'est', e.v]); }
    }
    if (opo && y >= opo) { opo = 0; job = 'fun'; log.push([y, 'plaza', 'fun']); }
    if (nextEdu && y >= est) { edu = nextEdu; nextEdu = null; log.push([y, 'title', edu]); }
    const past = y < now, cnt = k => me.reduce((n, e) => n + (e.k === k && e.y < y ? e.v : 0), 0);
    let team = null; const n0 = me.filter(e => e.k === 'neg' && e.y < y).at(-1), old = n0 && !me.some(e => e.k === 'mag' && e.v === -1 && e.y > n0.y && e.y < y) ? y - 1 - n0.y : 0;
    if (!job) { rows.push({ y, a, st: 'opo', edu, job, g: 0, ss: 0, tax: 0, plan: 0, rb: 0, net: 0, e: 0 }); continue; }
    let g = h.wage * EDU[edu].w * ageW(a);
    if (edu === 'fp' && on('fpdual') >= 3) g *= 1.03;
    if (job === 'fun') { g *= EDU[edu].pub * (1 - Math.min(0.06, h.aust * 0.006)); if (on('recortes') >= 0) g *= 0.96; if (on('reducir_deuda') >= 0) g *= 0.97; }
    if (job === 'aut') { g *= (0.85 + (1.1 + (luckB - 1.1) * Math.min(1, seen / 8) - 0.85) * Math.min(1, Math.max(biz, old) / 8)) * (1 - 1.5 * (h.u - Z.u0 + 0.5) / 100); biz++; if (y < now) seen++; if (on('menos_control') >= 0) g *= 1.03; if (on('factura_e') >= 0) g *= 0.99;
      const lv = cnt('biz'); g *= 1 + (lv > 0 ? 0.06 : 0) + (lv > 1 ? 0.1 : 0);
      const n = clamp(cnt('emp'), 0, 3);
      if (n) { team = staff(h, on, 0.85 + (1.1 + (luckB - 1.1) * Math.min(1, seen / 8) - 0.85) * Math.min(1, Math.max(biz, old) / 8)); team.n = n; g = Math.max(g + n * team.gain, 1000); } }
    if (job === 'emp') {
      let s = 1; if (on('smi_sube') >= 0) s += 0.07 * Math.min(1, (on('smi_sube') + 1) / 2); if (on('smi_cong') >= 0) s -= Math.min(0.12, 0.01 * (on('smi_cong') + 1)); if (on('smi_sector') >= 0) s -= 0.08;
      g = Math.max(g, SMI26 / W26 * h.wage * s);
    }
    if (job !== 'aut' && cnt('cur')) g *= 1.05;
    const half = nextEdu ? 0.5 : 1; g *= half;
    const pu = job === 'emp' && S.worked ? clamp(h.u / 100 * EDU[edu].u * (a < 30 ? 1.6 : 1), 0, 0.6) : 0;
    let sl, st = nextEdu ? 'est' : 'work', e;
    const dole = () => payslip(Math.min(g * 0.6, 19000 * h.wage / W26), 'emp', h, on, true);
    if (past) {
      if (hash(seed, 'paro' + y) < pu) { sl = dole(); st = 'paro'; }
      else sl = payslip(job === 'aut' ? g * (0.8 + 0.4 * hash(seed, 'aut' + y)) : g, job, h, on);
      e = sl.net;
    } else { sl = payslip(g, job, h, on); e = pu ? sl.net * (1 - pu) + dole().net * pu : sl.net; }
    rows.push(Object.assign({ y, a, st, edu, job, e, pu, team }, sl));
    S.bases.push((st === 'paro' ? Math.min(g, CAP26 * h.wage / W26) : sl.base) / (h.wage * 1.04));
    S.yrs += st === 'paro' ? 0.5 : past ? 1 : 1 - pu * 0.5; S.worked++;
    if (y >= Y0) { S.total += e; if (past) { S.got += sl.net; S.tax += sl.tax; S.ss += sl.ss; if (st === 'paro') S.paro++; } }
  }
  const L = S.bases.slice(-25);
  return { luck: luckB, luckNow: 1.1 + (luckB - 1.1) * Math.min(1, seen / 8), rows, log, edu, job, opo, est: nextEdu ? est : 0, start, got: S.got, tax: S.tax, ss: S.ss, total: S.total, mean: S.total / Math.max(1, rows.filter(x => x.y >= Y0).length), paro: S.paro, yrs: S.yrs, ratio: L.length ? L.reduce((s, x) => s + x, 0) / L.length : 0.5 };
}

// ---------- Tu jubilación y tu vida (resultado de la partida) ----------
// La jubilación queda fijada con las leyes del día en que te jubilas; las decisiones posteriores
// (marcadas con post) solo cambian la revalorización, la salud y el país.
// cfg.luck: suerte vital (0-1, sale de la semilla y es la misma en la partida y en la referencia).
// cfg.now: año actual. cfg.dead: true si ya has muerto (cuenta lo cobrado de verdad, no lo esperado).
let preMemo = { k: '', r: null };
function preRun(cfg, decs, bud) {
  const k = JSON.stringify([Z.id, cfg.seed, cfg.known, cfg.birth, cfg.mult, cfg.noHid, cfg.noTc, cfg.noShocks, decs, bud]);
  if (preMemo.k !== k) preMemo = { k, r: run(Object.assign({}, cfg, { decisions: decs, budget: bud, until: cfg.birth + 75 })) };
  return preMemo.r;
}
function retirement(cfg) {
  const birth = cfg.birth, all = cfg.decisions || [];
  const r = run(Object.assign({}, cfg, { until: Math.min(2140, birth + 110) }));
  const H = r.H; const at = y => H[Math.min(y - Y0, H.length - 1)];
  const bud = cfg.budget || [];
  const preR = all.some(d => d.post) || bud.some(d => d.post) ? preRun(cfg, all.filter(d => !d.post), bud.filter(d => !d.post)) : r;
  const pre = preR.H;
  let Y = null;
  for (const h of pre) if (h.y - birth >= h.retAge) { Y = h.y; break; }
  if (!Y) Y = birth + Math.round(Z.ret);
  const R = Y - birth;
  const hy = pre[Y - Y0];
  // Carrera de cotización: de los 23 años a la jubilación, menos el paro que te tocó
  let yrs = 0;
  for (let y = birth + 23; y < Y; y++) { const h = pre[Math.max(0, y - Y0)]; yrs += 1 - h.u / 100 * 1.1; }
  const life = cfg.me ? working(cfg, preR, birth, Y) : null;
  if (life) yrs = life.yrs;
  const career = yrs >= 37 ? 1 : clamp(0.5 + 0.5 * (yrs - 15) / 22, 0.3, 1);
  const lastWage = hy.wage * 1.04 * (life ? life.ratio : 1); // con vida laboral propia, según lo que has cotizado en tus últimos 25 años; sueldo de tu generación al final de la carrera
  let pen = clamp(lastWage / 14 * hy.repl * career, hy.minPenV, hy.maxPen);
  const privSup = hy.priv * (R - 21) / 46; // ahorro complementario (€/mes)
  pen += privSup;
  // Edad de muerte: supervivencia año a año desde los 60 con la mortalidad simulada
  let S = 1, deathAge = 108; const luck = cfg.luck != null ? cfg.luck : 0.5;
  for (let a = 60; a < 108; a++) {
    const h = at(birth + a), q = (qx(h.Am, 1, a) + qx(h.Af, 1, a)) / 2, S2 = S * (1 - q);
    if (S2 <= luck) { deathAge = a + Math.log(luck / S) / Math.log(1 - q); break; }
    S = S2;
  }
  deathAge = Math.max(deathAge, R + 3);
  // Años cobrando: los reales si ya has muerto; si no, los esperados a tu edad actual
  const now = cfg.now || Y0, ageNow = Math.max(R, now - birth), hn = at(birth + ageNow);
  const yearsColl = cfg.dead ? deathAge - R : (ageNow - R) + (remLife(hn.Am, ageNow) + remLife(hn.Af, ageNow)) / 2;
  let total = 0, got = 0, p = pen, nowPen = pen; const pens = [];
  for (let k = 0; k < Math.ceil(yearsColl); k++) {
    const h = at(Y + k), frac = Math.min(1, yearsColl - k);
    if (k > 0) p = Math.max(p * h.rv, h.minPenV);
    const pk = p * h.penK * h.pay; // el presupuesto de pensiones sube o baja todas a la vez
    total += pk * 14 * frac; pens.push(pk * 14);
    if (Y + k < now || cfg.dead) got += pk * 14 * frac;
    if (Y + k <= now) nowPen = pk;
  }
  const cash = life ? money(cfg, life, r, birth, Y, pens) : null;
  return { cash, Y, R, pen, nowPen, privSup, yearsColl, total, got, deathAge, deathY: birth + Math.floor(deathAge), endY: birth + R + yearsColl, repl: pen / (lastWage / 14), lastWage, life, preR, endPen: p, power: p / pen, career, yrs, H, run: r };
}

// ---------- Nota de la partida (0-100; 50 = igual que la España que no hace nada) ----------
// El país que dejas pesa la mitad; tu pensión y la felicidad de los tres grupos, un cuarto cada una.
// Cada fila: [clave, diferencia con la referencia, diferencia que da 100 puntos, sentido bueno]
const SC_MOOD = 25, SC_PEN = 30, SC_NET = 15;
const pts = (d, full) => clamp(50 + 50 * d / full, 0, 100);
function score(j, r, y) {
  const years = y - Y0 + 1, a = j.H[y - Y0], b = r.H[y - Y0];
  const pc = h => h.gdp / h.tot;
  const country = [
    { k: 'debt', v: a.debt - a.fund, ref: b.debt - b.fund, p: pts(b.debt - a.debt + a.fund - b.fund, 40) },
    { k: 'aust', v: a.aust, ref: b.aust, p: pts(b.aust - a.aust, 8) }, // recortes forzosos: disimulan la deuda, así que también cuentan
    { k: 'serv', v: a.serv, ref: b.serv, p: pts(a.serv - b.serv, 25) },
    { k: 'gdppc', v: pc(a), ref: pc(b), p: pts((pc(a) / pc(b) - 1) * 100, 30) },
    { k: 'u', v: a.u, ref: b.u, p: pts(b.u - a.u, 3) },
    { k: 'poverty', v: a.poverty, ref: b.poverty, p: pts(b.poverty - a.poverty, 15) },
    { k: 'births', v: a.births, ref: b.births, p: pts((a.births / b.births - 1) * 100, 50) },
  ];
  // Felicidad: media de toda la partida, para que cuente cómo ha vivido la gente y no solo el último año
  const avg = (H, k) => { let s = 0; for (let i = 0; i < years; i++) s += H[i][k]; return s / years; };
  const mood = ['moodP', 'moodW', 'moodY'].map(k => { const v = avg(j.H, k), ref = avg(r.H, k); return { k, v, ref, p: pts(v - ref, SC_MOOD) }; });
  const mean = L => L.reduce((s, x) => s + x.p, 0) / L.length;
  // Tu bolsillo: dos tercios la pensión y un tercio lo que te queda del sueldo después de pagar la casa, frente a la misma vida sin tus votos
  const penP = pts((j.total / r.total - 1) * 100, SC_PEN), netP = j.cash && r.cash && r.cash.free > 1000 ? pts((j.cash.free / r.cash.free - 1) * 100, SC_NET) : null;
  const pen = netP == null ? penP : (penP * 2 + netP) / 3, pais = mean(country), feliz = mean(mood);
  const total = pais / 2 + pen / 4 + feliz / 4, n = Math.round(total);
  // Plata, oro y diamante piden equilibrio: ninguna de las tres partes peor que sin hacer nada (50)
  const low = ['pen', 'pais', 'feliz'].filter(k => ({ pen, pais, feliz })[k] < 49.5);
  let medal = n >= 80 && mood.every(m => m.p >= 50) ? 4 : n >= 72 ? 3 : n >= 64 ? 2 : n >= 56 ? 1 : 0;
  if (low.length) medal = Math.min(medal, 1);
  return { pen, pais, feliz, total, n, medal, low, country, mood };
}

// Cambia de país. C: fila de paises.js; I: datos de inicio.js. Sin datos (o con España) deja el motor como siempre.
const MADE = {};
function setCountry(id, C, I) {
  if (!I || !C) { Z = ESPZ; for (const k of BKEYS) BUD[k].base = BES[k]; return; }
  for (const k of BKEYS) BUD[k].base = I.b[k];
  if (MADE[id]) { Z = MADE[id]; return; }
  const N = (I.tm + I.tf) / 49.9, e = (I.e0[0] + I.e0[1]) / 2;
  Z = { id, N, gdp: I.gdp * 1e12, pc: C[1], u0: C[2], uMin: Math.min(2.5, C[2] - 0.5), debt: C[3], D: Math.max(0, C[3] - 100), ret: I.ret, e0: I.e0, e0k: clamp((90.5 - e) / 6.5, 0.8, 2.2), e0ref: e, pov: (C[5] == null ? 13.1 : C[5]) * 15 / 13.1, povMax: 65,
    gini: C[6] * 0.315 / 33.4, gMin: 0.18, gMax: 0.6, icfMin: 0.6, fert: C[8], mig: I.mig, con: 10.7 / 13.1 * I.b.pen, k0: 0, pk: 1, rk: 1, hz: I.b.san / BES.san, ez: I.b.edu / BES.edu, dz: I.b.dep / BES.dep, eF: clamp(C[9] / 77, 0.2, 1.2), adj: 0, P: pyramid(I) };
  // Ajuste: el primer año cuadra con el gasto en pensiones del país y con hacia dónde va su deuda según el FMI
  const go = () => run({ seed: 1, D: { OPT: {}, EVM: {}, LAW: {} }, decisions: [], until: Y0, noShocks: true, noCrisis: true, world: {} }).H[0];
  let h = go(); Z.pk = I.b.pen / 100 * h.gdp / (h.penCount * 14 * 1516);
  h = go(); const zz = Z; Z = ESPZ; const h0 = go(); Z = zz; Z.rk = (Z.pk * 1516 / h.wage) / (1516 / h0.wage);
  h = go(); Z.k0 = clamp((C[4] - C[3]) / 3, -1.2, 1.2) - (h.debt - C[3]);
  // Reformas que ya están en marcha en los países más envejecidos: sin tocar nada y sin choques, la deuda de 2070 no pasa de 150 (más su listón)
  const far = () => run({ seed: 1, D: { OPT: {}, EVM: {}, LAW: {} }, decisions: [], until: 2070, noShocks: true, noCrisis: true, world: {} }).H[2070 - Y0].debt;
  if (far() > 150 + Z.D) { let a = 0, b = 16; for (let i = 0; i < 9; i++) { Z.adj = (a + b) / 2; if (far() > 150 + Z.D) a = Z.adj; else b = Z.adj; } }
  MADE[id] = Z;
}
const cty = () => Z;

G.Engine = { setCountry, cty, get RESC_ON() { return RESC_ON + Z.D; }, get RESC_OFF() { return RESC_OFF + Z.D; }, get DEFAULT_AT() { return DEFAULT_AT + Z.D; }, get CUTS_ON() { return 125 + Z.D; }, leakOf, CUT, chipVals, BUD, topOf, BKEYS, budgetPlan, costOf, score, inForce, Y0, hash, clamp, lerp, run, retirement, working, homeQuote, staff, lawOn, yearly, flatQuote, growth, inheritTax, stageOf, STAGE, BETS, betOdds, HOME, COSTS, STYLE, W26, EDU, LIFELAW, buildWorld, calmWorld, initPop, remLife };
})(typeof window !== 'undefined' ? window : globalThis);
