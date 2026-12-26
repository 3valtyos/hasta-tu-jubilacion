/** @OnlyCurrentDoc */ // solo puede tocar esta hoja, ninguna otra de la cuenta
// Clasificación mundial de «Hasta tu jubilación». Se pega en una hoja de cálculo de Google (Extensiones > Apps Script).
// Cada fila es una partida terminada. Para borrar a alguien, se borra su fila en la hoja.
const HOJA = 'Partidas', CABECERA = ['Fecha', 'Nombre', 'País', 'Puntos', 'Versión', 'Idioma', 'Partida', 'Id'], MAXIMO = 500, POR_MINUTO = 60;
const PAISES = 'ESP DEU FRA ITA PRT GRC GBR SWE DNK NLD POL FIN NOR CHE USA CAN MEX CHL BRA MAR CHN IND JPN KOR AUS TUR'.split(' ');
const FEAS = /put[ao]s?\b|mierda|cabr[oó]n|maric[oó]n|polla|\bco[nñ]o\b|fuck|shit|cunt|nigg|fagg|hitler|\bnazi|salope|encul|arschl|hurens|fotze/i;

function hoja() {
  const L = SpreadsheetApp.getActiveSpreadsheet(); let h = L.getSheetByName(HOJA);
  if (!h) { h = L.insertSheet(HOJA); h.getRange('A:H').setNumberFormat('@'); h.appendRow(CABECERA); h.setFrozenRows(1); }
  return h;
}
const fecha = d => Utilities.formatDate(d, 'Europe/Madrid', 'yyyy-MM-dd HH:mm:ss');
function filas() { const v = hoja().getDataRange().getValues().slice(1).filter(f => f[7] !== ''); return v.map(f => ({ d: f[0] instanceof Date ? fecha(f[0]) : String(f[0]), n: String(f[1]), c: String(f[2]), p: Number(f[3]), v: String(f[4]), m: String(f[6]), id: String(f[7]) })).sort((a, b) => b.p - a.p || (a.d < b.d ? -1 : a.d > b.d ? 1 : 0)); }
const puesto = (L, id) => { const f = L.find(x => x.id === id); return f ? 1 + L.filter(x => x.p > f.p).length : 0; }; // con la misma nota, el mismo puesto
const responder = o => ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);

// Limpia el nombre: solo letras, cifras y algún signo; sin direcciones, correos ni fórmulas
function limpiar(n) {
  n = String(n || '').normalize('NFC').replace(/[^\p{L}\p{M}\p{N} ._'’-]/gu, '').replace(/\s+/g, ' ').replace(/^[^\p{L}\p{N}]+/u, '').trim().slice(0, 20).trim();
  return !n || FEAS.test(n) || /www\.|https?|\.(com|net|org|es|io)\b/i.test(n) || /\d{7,}/.test(n.replace(/[ .-]/g, '')) ? '' : n;
}
function doPost(e) {
  let x; try { x = JSON.parse(e.postData.contents); } catch (er) { return responder({ error: 'datos' }); }
  const id = String(x.id || ''), p = Number(x.p), n = limpiar(x.n);
  if (!n) return responder({ error: 'nombre' });
  if (!/^[\w-]{16,40}$/.test(id) || !Number.isInteger(p) || p < 0 || p > 100 || !PAISES.includes(x.c) || !/^\d{1,2}\.\d{1,2}$/.test(x.v) || !['es', 'en', 'fr', 'de'].includes(x.l) || !['corta', 'completa'].includes(x.m)) return responder({ error: 'datos' });
  const llave = LockService.getScriptLock(); if (!llave.tryLock(15000)) return responder({ error: 'ocupado' });
  try {
    let L = filas();
    if (!L.some(f => f.id === id)) { // si se envía dos veces la misma partida, solo cuenta una
      const c = CacheService.getScriptCache(), k = 'min' + Math.floor(Date.now() / 60000), u = Number(c.get(k) || 0);
      if (u >= POR_MINUTO) return responder({ error: 'ocupado' });
      c.put(k, String(u + 1), 120);
      const h = hoja(); h.getRange(h.getLastRow() + 1, 1, 1, 8).setNumberFormat('@').setValues([[fecha(new Date()), n, x.c, String(p), x.v, x.l, x.m, id]]); // como texto, para que Google no lo cambie
      SpreadsheetApp.flush(); c.remove('lista'); L = filas();
    }
    return responder({ ok: 1, n, pos: puesto(L, id), total: L.length });
  } finally { llave.releaseLock(); }
}
function doGet() {
  const c = CacheService.getScriptCache(); let t = c.get('lista');
  if (!t) { const L = filas(); t = JSON.stringify({ ok: 1, total: L.length, top: L.slice(0, MAXIMO).map(f => [f.n, f.c, f.p, f.v, f.m, f.d.slice(0, 10)]) }); try { c.put('lista', t, 60); } catch (er) {} }
  return ContentService.createTextOutput(t).setMimeType(ContentService.MimeType.JSON);
}
