// Crea las versiones en inglés, francés y alemán a partir del original en español.
// Uso: npm i acorn acorn-walk  y  node idiomas/construir.mjs   (con «lista» al final, escribe los textos que faltan por traducir)
// Diccionario: idiomas/textos*.txt, una línea por texto: español ¦ inglés ¦ francés ¦ alemán. {0}, {1}… son los huecos donde el juego pone cifras.
import * as acorn from 'acorn'; import * as walk from 'acorn-walk'; import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const HERE = path.dirname(fileURLToPath(import.meta.url)), DIR = path.join(HERE, '..'), FILES = ['data.js', 'paises.js', 'ui.js', 'movil.js'], LANGS = ['en', 'fr', 'de'];
const LET = /[A-Za-zÁÉÍÓÚÑáéíóúñ]{2,}/, strip = s => s.replace(/&[a-z]+;|&#\d+;/g, ' ').replace(/\{\d+\}/g, ' ');
// ¿Texto para personas? Fuera: ids, clases, colores, estilos, direcciones y dibujos
const WORDS = new Set(fs.readFileSync(path.join(HERE, 'palabras.txt'), 'utf8').split(/\s+/).filter(Boolean)); // palabras sueltas en minúscula que sí se ven
const human = raw => { const s = raw.trim(), t = strip(s).trim(), w = t.replace(/^[^\p{L}/]+|[^\p{L}/]+$/gu, ''); if (/^\s|\s$/.test(raw) && WORDS.has('_' + w)) return true; if (WORDS.has(w)) return true; if (!LET.test(t) || /^use strict$|prefers-reduced|^data-|^class=|^role=|^aria-|^\w+ class=|^[a-z]{2} f$/.test(t)) return false; if (/^(https?:|data:|mailto:|[#.][\w-]+$|--)/.test(s) || /^[MLZ][\d\s.LMZ-]+$/.test(s) || /[{;]\s*[a-z-]+:|^[a-z-]+:[^ ]|var\(--/.test(s)) return false;
  if (/^[\w$|:.#\-/[\]=()*>~,+]+$/.test(t.replace(/\s/g, '')) && !/\s/.test(t) && !/^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]+[.:,]?$/.test(t) && !WORDS.has(t)) return false; return true; };
const TAG = /<!--[\s\S]*?-->|<\/?[a-zA-Z](?:"[^"]*"|'[^']*'|[^>"'])*>?/g, ATTR = /(aria-label|placeholder|title|alt)="([^"]*)"/g;
const dict = {}; for (const f of fs.readdirSync(HERE).filter(f => /^textos.*\.txt$/.test(f)).sort()) for (const l of fs.readFileSync(path.join(HERE, f), 'utf8').split('\n')) { const p = l.split(' ¦ '); if (p.length === 4) dict[p[0]] = p.slice(1).map(x => x.trim()); }
const miss = new Map(), labels = new Set(), used = new Set();
let L = 0;
// Traduce un trozo respetando los espacios de los lados
function tr(s) { if (!human(s)) return s; const [, a, k, b] = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); used.add(k); const d = dict[k]; if (!d) { miss.set(k, (miss.get(k) || 0) + 1); return s; } return a + (L < 0 ? k : d[L]) + b; }
function text(s) { let out = '', i = 0; const tag = h => h.replace(ATTR, (m, n, v) => `${n}="${tr(v)}"`).replace(/\{(\d+)\}/g, '\u0001$1\u0002'); for (const m of s.matchAll(TAG)) { out += tr(s.slice(i, m.index)) + tag(m[0]); i = m.index + m[0].length; } return out + tr(s.slice(i)); }
function build(file) {
  const code = fs.readFileSync(path.join(DIR, file), 'utf8'), ast = acorn.parse(code, { ecmaVersion: 2023 }), N = [];
  walk.fullAncestor(ast, (n, _s, anc) => {
    const p = anc.at(-2), g = anc.at(-3), gg = anc.at(-4);
    if (anc.some(a => a.type === 'VariableDeclarator' && /^(NAMES|FLG|LANGS|ISO|names)$/.test(a.id.name)) || anc.some(a => a.type === 'FunctionDeclaration' && a.id.name === 'names')) return;
    if (n.type === 'Literal' && typeof n.value === 'string') {
      if ((p.type === 'BinaryExpression' && /^[=!]=/.test(p.operator)) || p.type === 'SwitchCase' || (p.type === 'MemberExpression' && p.property === n) || (p.type === 'Property' && p.key === n)) return;
      if (p.type === 'CallExpression' && /^(querySelector|querySelectorAll|closest|matches|getItem|setItem|removeItem|createElement|setAttribute|getAttribute|sfx|\$|addEventListener|includes|startsWith|indexOf|split|join|getElementById|cache)$/.test(p.callee.name || p.callee.property?.name || '')) { if (!((p.callee.property?.name === 'join' || p.callee.property?.name === 'setAttribute') && / /.test(n.value))) return; }
      if (p.type === 'ArrayExpression' && g?.type === 'ArrayExpression' && gg?.type === 'Property' && gg.key.name === 'ch') { if (p.elements[2] === n) labels.add(n.value); return; } // etiquetas que el motor usa como clave
      N.push(n);
    } else if (n.type === 'TemplateLiteral') N.push(n);
  });
  N.sort((a, b) => a.start - b.start || b.end - a.end);
  const esc = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
  const range = (a, b) => { let out = '', i = a; for (const n of N) { if (n.start < i || n.end > b || n.start < a) continue; out += code.slice(i, n.start) + node(n); i = n.end; } return out + code.slice(i, b); };
  const node = n => {
    if (n.type === 'Literal') { const t = text(n.value).replace(/\u0001(\d+)\u0002/g, '{$1}'); return t === n.value ? code.slice(n.start, n.end) : "'" + t.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/\n/g, '\\n') + "'"; }
    const src = n.quasis.map((q, i) => q.value.cooked + (i < n.expressions.length ? '{' + i + '}' : '')).join(''), t = text(src);
    return '`' + esc(t).replace(/\u0001(\d+)\u0002/g, (_, i) => '${' + range(n.expressions[i].start, n.expressions[i].end) + '}') + '`';
  };
  return range(0, code.length);
}
// Los huecos se numeran desde 0 dentro de cada trozo, para que el diccionario no dependa del resto de la plantilla
{ const base = tr; tr = function (s) { if (!human(s)) return s.replace(/\{(\d+)\}/g, '\u0001$1\u0002'); const ids = []; const loc = s.replace(/\{(\d+)\}/g, (_, i) => { ids.push(i); return '{' + (ids.length - 1) + '}'; }); return base(loc).replace(/\{(\d+)\}/g, (m, i) => ids[i] == null ? m : '\u0001' + ids[i] + '\u0002'); }; }
const STAGE = [...fs.readFileSync(path.join(DIR, 'engine.js'), 'utf8').match(/STAGE = \[(.*?)\]\];/)[1].matchAll(/'[^']*', '([^']+)'/g)].map(m => m[1]);
// Comillas y % según el idioma, en lo que queda pegado a un hueco
const LARGAS = [['Arbeits', 'losigkeit'], ['Arbeitslosen', 'geld'], ['Schatten', 'wirtschaft'], ['Groß', 'britannien'], ['Beitrags', 'zahler'], ['Lebens', 'erwartung']]; // alemán: por dónde partir las palabras largas
const quotes = (c, l) => { if (l === 2) for (const [a, b] of LARGAS) c = c.replaceAll(a + b, a + '\u00ad' + b); return quotes1(c, l); };
const quotes1 = (c, l) => l === 1 ? c.replace(/«(?=[^\s ])/g, '«\u00a0').replace(/([^\s ])»/g, '$1\u00a0»') : (c = c.replace(/«/g, l ? '„' : '“').replace(/»/g, l ? '“' : '”'), l ? c : c.replace(/\} %/g, '}%').replace(/' %/g, "'%"));
if (process.argv[2] === 'lista') {
  L = -1; for (const f of FILES) build(f); for (const s of [...labels, ...STAGE]) if (human(s) && !dict[s]) miss.set(s, 1);
  fs.writeFileSync(process.argv[3] || 'faltan.txt', [...miss.keys()].join('\n')); console.log('Por traducir:', miss.size, 'textos,', [...miss.keys()].join('').length, 'letras. Sobran en el diccionario:', Object.keys(dict).filter(k => !used.has(k) && !labels.has(k) && !STAGE.includes(k)).length);
} else for (L = 0; L < 3; L++) {
  const out = path.join(DIR, LANGS[L]); fs.mkdirSync(out, { recursive: true }); miss.clear();
  for (const f of FILES) { let c = '// Generado por idiomas/construir.mjs a partir de ../' + f + '. No editar.\n' + quotes(build(f), L); if (f === 'data.js') { const o = {}; for (const s of [...labels, ...STAGE]) o[s] = dict[s] ? dict[s][L] : (miss.set(s, 1), s); c = 'window.LBL = ' + JSON.stringify(o) + ';\n' + c; } acorn.parse(c, { ecmaVersion: 2023 }); fs.writeFileSync(path.join(out, f), c); }
  console.log(LANGS[L], 'sin traducir:', miss.size, [...miss.keys()].slice(0, 5));
}
