// Efectos de juego: escala de pantalla PC, emojis, sonido sintetizado, contadores animados, avisos y partículas.
(function (G) {
'use strict';
const FX = {};

// ---------- Pantalla de PC: el juego se diseña a 1600 px y se escala para llenar la ventana ----------
FX.W = 1600; FX.z = 1; FX.k = 1;
FX.fit = function () {
  // Móvil: pantalla estrecha, o teléfono tumbado. No se encoge: cambia la disposición (estilos .mob de index.html)
  FX.mob = innerWidth < 800 || (innerHeight < 500 && matchMedia('(pointer:coarse)').matches);
  document.documentElement.classList.toggle('mob', FX.mob);
  const z = FX.mob ? 1 : Math.max(0.5, Math.min(1.35, innerWidth / FX.W));
  FX.z = z;
  document.documentElement.style.zoom = z;
  // Calibra cómo traduce el navegador las coordenadas con zoom
  const p = document.createElement('div'); p.style.cssText = 'position:fixed;left:100px;top:0;width:1px;height:1px';
  document.body.appendChild(p); FX.k = p.getBoundingClientRect().left / 100 || 1; p.remove();
  document.documentElement.style.setProperty('--H', Math.floor(innerHeight / FX.k) + 'px');
  FX.vw = innerWidth / FX.k; FX.vh = innerHeight / FX.k;
};
FX.rect = el => { const r = el.getBoundingClientRect(), k = FX.k; return { left: r.left / k, top: r.top / k, right: r.right / k, bottom: r.bottom / k, width: r.width / k, height: r.height / k }; };

// ---------- Emojis que sustituyen a los iconos ----------
FX.EMO = {
  'person-simple-cane': '👴', coins: '🪙', 'hard-hat': '👷', house: '🏠', 'airplane-landing': '🛬', bank: '🏦', shield: '🛡️', 'gear-six': '⚙️',
  scales: '⚖️', factory: '🏭', briefcase: '💼', receipt: '🧾', 'piggy-bank': '🐷', warning: '⚠️', 'chart-line-up': '📈', hammer: '🔨',
  'graduation-cap': '🎓', baby: '👶', gavel: '🧑‍⚖️', tree: '🌳', mask: '🕶️', 'hand-heart': '🤲', 'airplane-takeoff': '🛫', 'first-aid-kit': '🩺',
  lightning: '⚡', 'shopping-cart': '🛒', 'thermometer-hot': '🌡️', boat: '🚢', package: '📦', percent: '💶', robot: '🤖', heartbeat: '💓',
  'smiley-sad': '😟', star: '⭐', backpack: '🎒', virus: '🦠', drop: '💧', grains: '🌾', megaphone: '📣', smiley: '🙂', 'smiley-meh': '😐', fire: '🛢️',
  sun: '☀️', 'trend-down': '📉', 'trend-up': '📈', 'cloud-rain': '🌧️', 'users-three': '👥', 'archive-box': '🗳️', 'book-open-text': '📚', cake: '🎂',
  'chats-circle': '💬', 'check-circle': '✅', clipboard: '📋', 'clipboard-text': '📋', compass: '🧭', 'currency-eur': '💶', 'envelope-simple': '✉️', eye: '🔮',
  hourglass: '⏳', lightbulb: '💡', 'magnifying-glass': '🔍', medal: '🏅', newspaper: '📰', 'person-simple-walk': '🚶', plant: '🌱', record: '👉',
  'shield-check': '🛡️', 'thumbs-up': '👍', 'thumbs-down': '👎', trophy: '🏆', 'dots-three': '➕', 'globe-hemisphere-west': '🌍', 'flower-lotus': '🕊️',
};
FX.em = (e, c = '') => `<span class="em ${c}" aria-hidden="true">${e}</span>`;
FX.ic = (n, c = '') => FX.EMO[n] ? FX.em(FX.EMO[n], c) : `<i class="ph-bold ph-${n} ${c}" aria-hidden="true"></i>`;
FX.mood = m => m >= 70 ? '😄' : m >= 58 ? '🙂' : m >= 45 ? '😐' : m >= 30 ? '😟' : '😡';

// ---------- Sonido sintetizado (sin archivos) ----------
let ctx = null;
FX.on = true; try { FX.on = localStorage.getItem('htj-sonido') !== '0'; } catch (e) {}
FX.setSound = v => { FX.on = v; try { localStorage.setItem('htj-sonido', v ? '1' : '0'); } catch (e) {} };
function ac() { if (!ctx) { try { ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return null; } } if (ctx.state === 'suspended') ctx.resume(); return ctx; }
function tone(f, t0, d, type = 'sine', g = 0.1, f2) {
  const c = ac(); if (!c || !FX.on) return;
  const t = c.currentTime + t0, o = c.createOscillator(), v = c.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
  v.gain.setValueAtTime(0.0001, t); v.gain.exponentialRampToValueAtTime(g, t + 0.012); v.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(v).connect(c.destination); o.start(t); o.stop(t + d + 0.03);
}
function noise(t0, d, g = 0.08, hp = 800) {
  const c = ac(); if (!c || !FX.on) return;
  const b = c.createBuffer(1, Math.floor(c.sampleRate * d), c.sampleRate), a = b.getChannelData(0);
  for (let i = 0; i < a.length; i++) a[i] = (Math.random() * 2 - 1) * (1 - i / a.length);
  const s = c.createBufferSource(), f = c.createBiquadFilter(), v = c.createGain(); s.buffer = b; f.type = 'highpass'; f.frequency.value = hp; v.gain.value = g;
  s.connect(f).connect(v).connect(c.destination); s.start(c.currentTime + t0);
}
const SFX = {
  click: () => tone(720, 0, 0.05, 'triangle', 0.05),
  hover: () => tone(1100, 0, 0.025, 'sine', 0.015),
  select: () => { tone(523, 0, 0.08, 'triangle', 0.08); tone(784, 0.06, 0.12, 'triangle', 0.08); },
  vote: () => { noise(0, 0.12, 0.08, 300); tone(150, 0, 0.2, 'square', 0.06, 70); tone(880, 0.16, 0.1, 'triangle', 0.09); tone(1319, 0.24, 0.18, 'triangle', 0.08); },
  coin: () => { tone(988, 0, 0.07, 'square', 0.04); tone(1319, 0.07, 0.28, 'square', 0.04); },
  down: () => { tone(392, 0, 0.12, 'triangle', 0.07); tone(294, 0.11, 0.25, 'triangle', 0.07); },
  whoosh: () => { noise(0, 0.5, 0.06, 1500); tone(180, 0, 0.5, 'sine', 0.05, 900); },
  tick: () => tone(1400, 0, 0.03, 'square', 0.035),
  alarm: () => { tone(660, 0, 0.18, 'square', 0.05); tone(495, 0.2, 0.25, 'square', 0.05); },
  stamp: () => { noise(0, 0.15, 0.12, 200); tone(90, 0, 0.18, 'square', 0.1, 50); },
  fanfare: () => [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone(f, i * 0.11, i === 5 ? 0.5 : 0.16, 'triangle', 0.09)),
  pop: () => tone(600, 0, 0.08, 'sine', 0.08, 1200),
  page: () => noise(0, 0.25, 0.05, 2500),
  year: () => tone(1046, 0, 0.04, 'triangle', 0.03),
};
FX.sfx = n => { try { SFX[n] && SFX[n](); } catch (e) {} };

// ---------- Números animados ----------
const nf = (x, d = 0) => new Intl.NumberFormat({ en: 'en-GB', fr: 'fr-FR', de: 'de-DE' }[window.HTJ_LANG] || 'es-ES', { minimumFractionDigits: d, maximumFractionDigits: d, useGrouping: 'always' }).format(x);
FX.fmt = (f, v) => f === 'eur' ? nf(Math.round(v / 1000) * 1000) + ' €' : f === 'y' ? String(Math.round(v)) : f === 'k' ? nf(v / 1000) + ' k' : f === 'pct1' ? nf(v, 1) + '%' : f === 'pct0' ? nf(v) + '%' : f === '2' ? nf(v, 2) : f === '1' ? nf(v, 1) : nf(v);
FX.last = {};
FX.count = function (root) {
  (root || document).querySelectorAll('[data-cnt]').forEach(el => {
    const key = el.dataset.cnt, v = +el.dataset.v, f = el.dataset.f;
    const from = key in FX.last ? FX.last[key] : (el.dataset.from != null ? +el.dataset.from : v);
    FX.last[key] = v;
    if (from === v || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = FX.fmt(f, v); return; }
    const t0 = performance.now(), dur = +(el.dataset.dur || 900);
    el.classList.add(v > from ? 'cnt-up' : 'cnt-dn');
    if (el.dataset.float && Math.abs(v - from) >= 500) FX.float(el, (v > from ? '+' : '−') + FX.fmt(f, Math.abs(v - from)), v > from);
    const step = now => { const p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3); el.textContent = FX.fmt(f, from + (v - from) * e); if (p < 1) requestAnimationFrame(step); else setTimeout(() => el.classList.remove('cnt-up', 'cnt-dn'), 400); };
    requestAnimationFrame(step);
  });
};
FX.float = function (el, txt, good) {
  const r = FX.rect(el), d = document.createElement('div');
  d.className = 'float ' + (good ? 'g' : 'r'); d.textContent = txt;
  d.style.left = (r.left + r.width / 2) + 'px'; d.style.top = r.top + 'px';
  document.body.appendChild(d); setTimeout(() => d.remove(), 1800);
  FX.sfx(good ? 'coin' : 'down');
  if (good) FX.burst(r.left + r.width / 2, r.top + 20, ['💶', '🪙', '✨'], 10);
};

// ---------- Partículas de emojis ----------
FX.burst = function (x, y, set, n = 14) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'em particle'; s.textContent = set[i % set.length];
    const a = Math.random() * Math.PI * 2, dist = 60 + Math.random() * 110;
    s.style.left = x + 'px'; s.style.top = y + 'px';
    document.body.appendChild(s);
    s.animate([{ transform: 'translate(-50%,-50%) scale(.4)', opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * dist}px), calc(-50% + ${Math.sin(a) * dist + 60}px)) scale(1.2) rotate(${Math.random() * 360 - 180}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.4,1)' }).onfinish = () => s.remove();
  }
};
FX.rain = function (set, n = 60) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  for (let i = 0; i < n; i++) {
    const s = document.createElement('span'); s.className = 'em particle'; s.textContent = set[i % set.length];
    s.style.left = Math.random() * FX.vw + 'px'; s.style.top = '-40px'; s.style.fontSize = (22 + Math.random() * 22) + 'px';
    document.body.appendChild(s);
    s.animate([{ transform: 'translateY(0) rotate(0)' }, { transform: `translateY(${FX.vh + 80}px) rotate(${Math.random() * 720 - 360}deg)` }], { duration: 2200 + Math.random() * 2200, delay: Math.random() * 1200, easing: 'ease-in' }).onfinish = () => s.remove();
  }
};

// ---------- Lector de pantalla ----------
// Lo que solo se veía en la burbuja también se lee: descripción en los botones y nombre en los iconos sueltos
const said = el => el.textContent && [...el.childNodes].some(n => n.nodeType === 3 ? /[\p{L}\d]/u.test(n.data) : n.nodeType === 1 && n.getAttribute('aria-hidden') !== 'true' && said(n));
FX.a11y = root => {
  const L = root.querySelectorAll ? [...(root.matches('[data-tip]') ? [root] : []), ...root.querySelectorAll('[data-tip]')] : [];
  for (const el of L) {
    if (el.closest('svg') || el.closest('[role=img]:not([data-tip])')) continue;
    const p = el.dataset.tip.split('|').filter(Boolean), act = el.matches('button,a,input,[tabindex],[role=radio]');
    if (!said(el)) { if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', act ? p[0] : p.join('. ')); if (!act && !el.hasAttribute('role')) el.setAttribute('role', 'img'); }
    else if (act) el.setAttribute('aria-description', p.join('. '));
  }
};
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && n.id !== 'say') FX.a11y(n); }).observe(document.documentElement, { childList: true, subtree: true });
FX.say = t => {
  let d = document.getElementById('say'); if (!d) { d = document.createElement('div'); d.id = 'say'; d.className = 'sr'; d.setAttribute('aria-live', 'polite'); document.body.appendChild(d); }
  d.textContent = ''; clearTimeout(FX.sayT); FX.sayT = setTimeout(() => { d.textContent = t; }, 120);
};

// ---------- Avisos ----------
FX.toast = function (html, kind = '', snd) {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const d = document.createElement('div'); d.className = 'toast ' + kind; d.innerHTML = html; box.appendChild(d);
  if (snd) FX.sfx(snd);
  setTimeout(() => { d.classList.add('out'); setTimeout(() => d.remove(), 400); }, 2600);
};

// ---------- Vuelo de la papeleta a la urna ----------
FX.fly = function (from, to, done) {
  if (!from || !to || matchMedia('(prefers-reduced-motion: reduce)').matches) { done(); return; }
  const a = FX.rect(from), b = FX.rect(to), c = from.cloneNode(true);
  c.classList.add('flying'); Object.assign(c.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.appendChild(c);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  c.animate([{ transform: 'none', opacity: 1 }, { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 120}px) rotate(-14deg) scale(.6)`, opacity: 1, offset: 0.55 }, { transform: `translate(${dx}px, ${dy}px) rotate(8deg) scale(.08)`, opacity: 0.2 }], { duration: 620, easing: 'cubic-bezier(.4,0,.6,1)' }).onfinish = () => { c.remove(); FX.burst(b.left + b.width / 2, b.top + b.height / 2, ['✅', '⭐', '🗳️'], 12); done(); };
};

FX.shake = el => { if (!el) return; el.classList.remove('shake'); void el.offsetWidth; el.classList.add('shake'); };

G.FX = FX;
})(typeof window !== 'undefined' ? window : globalThis);
