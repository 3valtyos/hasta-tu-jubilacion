// Generado por idiomas/construir.mjs a partir de ../movil.js. No editar.
// Navegadores internos de TikTok, Instagram y Facebook: la partida se guarda solo ahí dentro. Se avisa al empezar.
(() => {
  if (!/musical_ly|BytedanceWebview|TikTok|Instagram|FBAN|FBAV/i.test(navigator.userAgent)) return;
  try { if (localStorage.getItem('htj-aviso-app')) return; } catch {}
  const d = document.createElement('div');
  d.setAttribute('role', 'note');
  d.style.cssText = 'position:fixed;left:10px;right:10px;top:calc(10px + env(safe-area-inset-top));z-index:90;background:#FFF4CC;color:#1E2A4A;border-radius:16px;padding:12px 14px;font:700 15px/1.35 Nunito,sans-serif;box-shadow:0 10px 26px rgba(0,0,0,.35)';
  const b = 'border-radius:12px;padding:11px 14px;font:800 15px Nunito,sans-serif;';
  d.innerHTML = `Du kannst hier spielen. Damit dein Spiel nicht verloren geht, öffne es besser im Browser.<div style="display:flex;gap:8px;margin-top:10px"><button data-m="copiar" style="${b}background:#F5B700;flex:1">📋 Link kopieren</button><button data-m="cerrar" style="${b}background:#fff">Hier spielen</button></div>`;
  d.addEventListener('click', async e => {
    const t = e.target.closest('[data-m]'); if (!t) return; e.stopPropagation();
    if (t.dataset.m === 'cerrar') { d.remove(); try { localStorage.setItem('htj-aviso-app', '1'); } catch {} return; }
    try { await navigator.clipboard.writeText(location.href); t.textContent = '✅ Kopiert'; } catch { t.textContent = location.href; }
  });
  document.body.appendChild(d);
})();
