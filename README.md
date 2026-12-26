# ☀️ Hasta tu jubilación

Un juego sobre tu país, tus votos y tu pensión. Eliges entre 26 países y 4 idiomas (español, inglés, francés y alemán), empiezas en 2027, decides cada cuatro años y juegas toda tu vida.

![Pantalla del juego](captura.png)

## ▶️ [Jugar ahora](https://3valtyos.github.io/hasta-tu-jubilacion/)

🕹️ [Jugar en itch.io](https://3valtyos.itch.io/hasta-tu-jubilacion) · 🎬 [Ver el vídeo](https://youtu.be/4sfiEMsbR_M) · 📺 [YouTube](https://www.youtube.com/@3valtyos) · 🎵 [TikTok](https://www.tiktok.com/@3valtyos) · 💬 [Cuéntame tu idea o un fallo](https://github.com/3valtyos/hasta-tu-jubilacion/issues)

Es gratis y se juega en el navegador, en el ordenador o en el móvil, sin instalar nada. También puedes descargar esta carpeta y abrir `index.html`.

## Qué puedes hacer

- 🗳️ Votar 94 propuestas y ver qué se prometió y qué pasó de verdad donde ya se probaron.
- 💰 Mover el presupuesto con barras: sanidad, educación, pensiones, impuestos…
- 👛 Vivir tu vida: estudios, trabajo, nómina, casa, hijos, inversiones y tu propio negocio.
- 🏆 Comparar tu país con otros 25.
- 🏅 Conseguir una nota de 0 a 100 al final.

## Es un juego, no una previsión

Los datos de partida son reales y tienen su fuente (botón «Fuentes»). Lo que pasa después es un modelo aproximado. No es un consejo de voto y no nombra partidos.

La partida se guarda solo en tu navegador. El juego descarga letras e iconos de Google Fonts y unpkg. Si hay clasificación de jugadores y pulsas «Publicar mi nota», se envían tu apodo, el país, la nota, la fecha, el idioma, el tipo de partida y la versión.

## Archivos

| Archivo | Qué hace |
|---|---|
| `index.html` | La página y el diseño |
| `data.js` | Propuestas, dilemas, casos reales y fuentes |
| `engine.js` | La simulación del país y de tu vida |
| `inicio.js` | Los datos con los que empieza cada país |
| `paises.js` | Los 26 países en la clasificación |
| `en/`, `fr/`, `de/` | Traducciones. No se editan: las crea `idiomas/construir.mjs` |
| `idiomas/` | Diccionario de textos y programa que crea las traducciones |
| `clasificacion.js`, `clasificacion/` | Clasificación mundial de jugadores y cómo ponerla en marcha |
| `ui.js` | Las pantallas |
| `fx.js` | Sonidos y animaciones |
| `movil.js` | Aviso para quien entra desde el navegador interno de TikTok, Instagram o Facebook |
| `test/motor.js` | Pruebas: `node test/motor.js` |
| `PROMPT.md` | El juego explicado para una IA |
