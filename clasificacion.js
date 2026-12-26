// Clasificación mundial de jugadores. Sin dirección, el juego no la enseña. Cómo se crea: clasificacion/LEEME.md
window.HTJ_VERSION = '2.0';
window.HTJ_CLASIF = 'https://script.google.com/macros/s/AKfycbwuzdcQJqn8jpap2_kJmmP5E9xLGBuCkPzMkjGiuNp4Tkdtn232zxddhsqTxJ0TCQl-/exec';
// Envía una partida terminada, o pide la lista si no se le da ninguna
window.clasif = async p => {
  const c = new AbortController(), t = setTimeout(() => c.abort(), 20000);
  try { const r = await fetch(window.HTJ_CLASIF, p ? { method: 'POST', body: JSON.stringify(p), signal: c.signal } : { signal: c.signal }); return await r.json(); } catch (e) { return { error: 'red' }; } finally { clearTimeout(t); }
};
