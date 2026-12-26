// Generado por idiomas/construir.mjs a partir de ../paises.js. No editar.
// Clasificación mundial: 25 países simulados que compiten con el del jugador (me)
const WORLD = (() => {
const Y0 = 2027;
// Datos de partida reales, último año disponible (fuentes en data.js). Orden: riqueza por persona (dólares de 2021, igualando precios), paro, deuda 2027 y 2030 (FMI),
// pobreza de mayores de 65 (OCDE), desigualdad, esperanza de vida, hijos por mujer, energía importada %, felicidad, y niños y mayores por cada 100 en edad de trabajar en 2027/2040/2055/2070/2095 (ONU)
const C = {
  ESP: ['Spain', 49318, 10.4, 97.6, 93, 13.1, 33.4, 83.7, 1.21, 77, 6.54, [53, 72, 92, 85, 92]],
  DEU: ['Germany', 62824, 3.7, 68.5, 74.9, 12.6, 33.7, 81.4, 1.44, 70.5, 6.88, [63, 73, 80, 76, 81]],
  FRA: ['France', 55125, 7.5, 121.6, 128.4, 6.1, 31.8, 83.3, 1.64, 47.1, 6.59, [64, 72, 75, 72, 81]],
  ITA: ['Italy', 53606, 6.4, 138.6, 137.7, 12, 34.3, 83.7, 1.2, 79.6, 6.57, [60, 81, 91, 87, 94]],
  PRT: ['Portugal', 42577, 6.2, 84.7, 75.8, 11, 34, 82.4, 1.51, 77.2, 6.03, [62, 78, 85, 79, 80]],
  GRC: ['Greece', 38219, 8.5, 134.5, 125.1, 10, 33.4, 81.9, 1.33, 89.3, 5.7, [60, 73, 88, 78, 90]],
  GBR: ['United Kingdom', 53993, 4.8, 106.1, 106.1, 15, 32.4, 81.3, 1.56, 44, 6.69, [58, 62, 67, 70, 80]],
  SWE: ['Sweden', 63362, 8.7, 33.2, 30.9, 7.3, 29.3, 83.3, 1.43, 27.8, 7.25, [60, 62, 71, 72, 83]],
  DNK: ['Denmark', 72723, 5.5, 25.7, 25.4, 5, 29.9, 81.9, 1.51, 43.8, 7.54, [59, 67, 68, 74, 80]],
  NLD: ['Netherlands', 71378, 3.9, 44.8, 47.7, 4.6, 25.7, 82.2, 1.43, 87, 7.22, [57, 67, 68, 77, 82]],
  POL: ['Poland', 46925, 3, 65.7, 67.7, 12.8, 28.5, 78.6, 1.3, 48.8, 6.77, [55, 58, 85, 87, 98]],
  FIN: ['Finland', 55735, 9.5, 88.6, 90.5, 4.8, 27.4, 81.9, 1.28, 30.3, 7.76, [63, 65, 72, 76, 85]],
  NOR: ['Norway', 95173, 4.6, 42, 40, 4.1, 26.9, 83.3, 1.41, -704, 7.24, [54, 63, 72, 77, 84]],
  CHE: ['Switzerland', 85732, 4.9, 35.1, 32.4, 18.8, 33.4, 84, 1.43, 51.7, 7.02, [56, 68, 81, 78, 83]],
  USA: ['United States', 76931, 4.2, 124.9, 128.2, 22.9, 41.8, 79.3, 1.62, -9, 6.82, [56, 61, 65, 68, 74]],
  CAN: ['Canada', 57990, 6.9, 109.4, 104.1, 10.1, 31.1, 82.6, 1.35, -90, 6.74, [56, 61, 66, 72, 77]],
  MEX: ['Mexico', 21912, 2.7, 61.1, 61.3, 18.3, 42.7, 75.1, 1.91, 21.6, 6.97, [48, 49, 55, 65, 80]],
  CHL: ['Chile', 30863, 9, 43.2, 44.3, 16.2, 43, 81.2, 1.17, 62.3, 6.3, [45, 52, 69, 90, 106]],
  BRA: ['Brazil', 20025, 6, 98.1, 99.4, null, 50.4, 75.9, 1.62, -13.7, 6.63, [45, 50, 63, 74, 83]],
  MAR: ['Morocco', 9495, 9, 66.8, 65.1, null, 39.5, 75.3, 2.23, 93.6, 4.65, [50, 50, 57, 62, 77]],
  CHN: ['China', 25067, 4.6, 105.9, 116, null, 36, 78, 1, 24, 6.07, [42, 56, 80, 90, 118]],
  IND: ['India', 10039, 4.2, 78.8, 75.8, null, 25.5, 72, 1.98, 36.1, 4.54, [45, 45, 51, 63, 75]],
  JPN: ['Japan', 48283, 2.5, 232.1, 231.7, 20, 32.3, 84.7, 1.21, 87.3, 6.13, [70, 84, 95, 90, 94]],
  KOR: ['South Korea', 55697, 2.7, 56.6, 59.2, 39.7, 32.9, 84.3, 0.72, 84.6, 6.04, [47, 71, 95, 115, 116]],
  AUS: ['Australia', 60194, 4.1, 49.8, 49, 22.6, 34.3, 83.9, 1.64, -214, 6.92, [57, 62, 68, 70, 75]],
  TUR: ['Türkiye', 37301, 8.5, 27.1, 25.8, 11.9, 44.5, 77.2, 1.63, 72, 5.3, [46, 48, 63, 77, 94]],
};
// clave, icono, nombre, unidad, decimales, peor, mejor, explicación
const P = [
  ['gdp', '💶', 'Wealth per person', ' $', 0, 9000, 95000, 'What each person produces in a year, allowing for different living costs in each country'],
  ['u', '👷', 'Unemployment', '%', 1, 15, 2.5, 'Out of every 100 people who want to work, how many find no job'],
  ['debt', '🏦', 'Public debt', '% GDP', 0, 200, 30, 'What the State owes compared with what the country produces in a year'],
  ['pov', '👵', 'Poverty among older people', '%', 1, 35, 4, 'Out of every 100 people over 65, how many live on less than half the normal income'],
  ['gini', '⚖️', 'Inequality', ' / 100', 1, 48, 26, '0 = everyone earns the same, 100 = one person takes it all'],
  ['life', '❤️', 'Years of life', ' years', 1, 72, 90, 'How many years a person lives on average'],
  ['fert', '👶', 'Children per woman', '', 2, 0.8, 2.1, 'Here more is better: those children will pay the pensions. At 2.1 the population holds steady'],
  ['ener', '🔌', 'Energy from abroad', '%', 0, 100, 0, 'Out of every 100 units of energy the country uses, how many it has to buy abroad'],
  ['hap', '😊', 'Happiness', ' / 10', 2, 4.5, 7.8, 'The average score people give their life'],
];
let me = 'ESP';
const EV = { reforma: ['✂️', 'cuts pensions'], sube: ['👴', 'raises low pensions'], fam: ['👶', 'helps families with children'], sol: ['☀️', 'backs home-grown energy'], crisis: ['📉', 'falls into crisis'], deuda: ['🚨', 'cannot pay its debt and makes cuts'], auge: ['🚀', 'enjoys an economic boom'] };
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const H = (...a) => Engine.hash(...a);
const dep = (c, y) => { const X = [2027, 2040, 2055, 2070, 2095], v = c[11]; if (y >= 2095) return v[4]; let i = 0; while (y > X[i + 1]) i++; return v[i] + (v[i + 1] - v[i]) * (y - X[i]) / (X[i + 1] - X[i]); };
const pt = (p, v) => v == null ? null : clamp((p[0] === 'gdp' ? (Math.log(v) - Math.log(p[5])) / (Math.log(p[6]) - Math.log(p[5])) : (v - p[5]) / (p[6] - p[5])) * 100, 0, 100);
const total = o => { let s = 0, n = 0; for (const p of P) { const x = pt(p, o[p[0]]); if (x != null) { s += x; n++; } } return s / n; };
// Vida de un país. W: choques mundiales de la partida, los mismos que sufre el país del jugador
function sim(seed, id, W, end, quiet) {
  const c = C[id], out = [], ev = []; let [, gdp, u, debt, d30, pov, gini, life, fert, ener, hap] = c;
  const u0 = u, un = u, drift = clamp((d30 - debt) / 3, -2, 2.5), e0 = ener; let bump = 0, gb = 0, last = {};
  for (let y = Y0; y <= end; y++) {
    if (y > Y0) {
      const t = y - Y0, dd = dep(c, y) - dep(c, y - 1), dl = dep(c, y) - dep(c, Y0), w = W && W[y], r = k => quiet ? 0.5 : H(seed, id + k + y);
      const shock = w ? clamp((100 - w.trade) / 100, -0.05, 0.3) * 0.03 + clamp((w.oil - 100) / 100, -0.2, 1.5) * 0.004 * clamp(ener / 100, -1, 1) : 0;
      let e = null; const can = k => y - (last[k] || -99) > 12;
      if (!quiet) {
        if (debt > 185 && id !== 'JPN' && can('deuda') && r('d') < 0.2) { e = 'deuda'; debt -= 22; gb -= 0.03; bump += 3; if (pov) pov *= 1.12; }
        else if (can('crisis') && r('c') < 0.035) { e = 'crisis'; bump += 3.5; gb -= 0.035; debt += 7; }
        else if (can('auge') && r('a') < 0.025) { e = 'auge'; bump -= 1; gb += 0.03; debt -= 3; }
        else if (dl > 8 && can('reforma') && r('r') < 0.05) { e = 'reforma'; debt -= 5; if (pov) pov *= 1.08; }
        else if (pov > 12 && can('sube') && r('s') < 0.035) { e = 'sube'; debt += 4; pov *= 0.88; }
        else if (fert < 1.6 && can('fam') && r('f') < 0.03) { e = 'fam'; fert += 0.1; debt += 1.5; }
        else if (ener > 20 && can('sol') && r('e') < 0.025) { e = 'sol'; ener -= 9; debt += 1; }
        if (e) { last[e] = y; ev.push([y, e]); }
      }
      const g = 0.0048 + 0.007 * Math.log(95000 / gdp) - 0.0022 * dd - shock + gb * 0.5 + (r('g') - 0.5) * 0.016; gdp *= 1 + g; gb *= 0.5;
      u += (Math.max(2.5, un + (6.5 - un) * Math.min(0.4, t / 100)) + bump + shock * 60 - u) * 0.35 + (r('u') - 0.5) * 0.5; bump *= 0.6; u = clamp(u, 2, 25);
      debt = Math.max(8, debt + drift * Math.exp(-t / 8) + 0.06 * dl - 0.028 * (debt - c[3]) + 0.12 * (u - un) + (r('b') - 0.5) * 2);
      if (pov != null) pov = clamp(pov + 0.012 * (14.8 - pov) + 0.007 * dl + (r('p') - 0.5) * 0.4, 2, 50);
      gini = clamp(gini + 0.004 * (34 - gini) + (r('i') - 0.5) * 0.35, 22, 55);
      life += clamp(0.013 * (90.5 - life), 0.02, 0.2) + (r('l') - 0.5) * 0.08; fert = clamp(fert + 0.012 * (1.42 - fert) + (r('h') - 0.5) * 0.03, 0.6, 2.5);
      ener -= ener > 0 ? 0.12 : ener * 0.012;
      hap += ((c[10] + 0.5 * Math.log(gdp / c[1]) - 0.05 * (u - u0) - (pov != null ? 0.02 * (pov - c[5]) : 0.01 * dl * 0.15) - hap) * 0.3) + (r('z') - 0.5) * 0.08; hap = clamp(hap, 2.5, 8.3);
    }
    const o = { gdp, u, debt, pov, gini, life, fert, ener, hap }; o.tot = total(o); out.push(o);
  }
  return { out, ev };
}
// El país de la partida: parte del dato real y cambia lo que cambie el juego
function esp(h, h0) {
  const c = C[me], rich = (h.gdp / h.tot) / (h0.gdp / h0.tot), m = x => (x.e0m + x.e0f) / 2;
  const o = { gdp: c[1] * rich, u: h.u, debt: h.debt, pov: c[5] == null ? null : clamp(c[5] * h.poverty / h0.poverty, 1, 60), gini: c[6] * h.gini / h0.gini, life: c[7] + m(h) - m(h0), fert: Math.max(0.6, c[8] + h.icf - h0.icf), ener: c[9] > 0 ? c[9] * h.dep[0] : c[9] * (2 - h.dep[0]), hap: clamp(c[10] + 0.5 * Math.log(rich) + 0.03 * (h.clima - h0.clima), 2.5, 8.3) };
  o.tot = total(o); return o;
}
const all = (seed, W, end) => { const r = {}; for (const id in C) if (id !== me) r[id] = sim(seed, id, W, end); return r; };
// clasificación de un parámetro en un año ('tot' = media de todos)
function rank(S, es, y, k) {
  const L = Object.keys(C).map(id => { const o = id === me ? es : S[id].out[y - Y0]; return { id, v: o[k], s: k === 'tot' ? o.tot : o[k] }; }).filter(x => x.v != null);
  const p = P.find(q => q[0] === k), up = k === 'tot' || p[6] > p[5]; L.sort((a, b) => up ? b.v - a.v : a.v - b.v); L.forEach((x, i) => { x.pos = i + 1; }); return L;
}
const posOf = (S, es, y, k) => rank(S, es, y, k).find(x => x.id === me).pos;
return { C, get P() { return C[me][5] == null ? P.filter(p => p[0] !== 'pov') : P; }, get me() { return me; }, set me(id) { me = C[id] ? id : 'ESP'; }, EV, sim, esp, all, rank, posOf, pt, total, Y0 };
})();
if (typeof globalThis !== 'undefined') globalThis.WORLD = WORLD;
