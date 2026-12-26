// Aviso para móviles: el juego está pensado para ordenador
(() => {
  const VIDEO = 'https://youtu.be/4sfiEMsbR_M'; // enlace del vídeo; vacío, el botón no sale
  if (Math.min(screen.width, innerWidth) >= 800) return;
  const d = document.createElement('div'), z = +getComputedStyle(document.documentElement).zoom || 1;
  d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Mejor en el ordenador');
  d.style.cssText = `position:fixed;inset:0;zoom:${1 / z};z-index:9999;background:#1E2A4A;color:#fff;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:28px;text-align:center;font:700 18px Nunito,sans-serif`;
  const b = 'display:block;width:100%;padding:15px;border:0;border-radius:16px;font:800 18px Nunito,sans-serif;text-decoration:none;cursor:pointer;box-sizing:border-box;';
  d.innerHTML = `<div style="font-size:64px">💻</div><h1 style="font:700 30px Fredoka,sans-serif;margin:0">Este juego es para ordenador</h1><p style="margin:0 0 8px;color:#C9CEDD">Guárdate el enlace y ábrelo en tu ordenador. Es gratis y no se instala nada.</p>
    <button data-m="copiar" style="${b}background:#F5B700;color:#1E2A4A">📋 Copiar el enlace</button>${VIDEO.startsWith('http') ? `<a href="${VIDEO}" style="${b}background:#E0533D;color:#fff">🎬 Ver el vídeo</a>` : ''}<button data-m="seguir" style="${b}background:#2A3963;color:#fff">Probar aquí de todos modos</button>`;
  d.addEventListener('click', async e => { const t = e.target.closest('[data-m]'); if (!t) return; e.stopPropagation(); if (t.dataset.m === 'seguir') { d.remove(); return; } try { await navigator.clipboard.writeText(location.href); t.textContent = '✅ Copiado'; } catch { t.textContent = location.href; } });
  document.body.appendChild(d);
})();
