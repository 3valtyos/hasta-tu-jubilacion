# Clasificación mundial de jugadores

Al acabar una partida, el juego ofrece publicar la nota con un apodo. Se guarda en una hoja de cálculo de Google: fecha, apodo, país, puntos, versión, idioma y tipo de partida. No se guarda nada si la persona no pulsa el botón.

## Ponerla en marcha

1. Crea una hoja de cálculo nueva en Google.
2. En la hoja, abre **Extensiones → Apps Script**, borra lo que haya y pega `servidor.gs`.
3. Pulsa **Implementar → Nueva implementación → Aplicación web**. En «Ejecutar como», tú. En «Quién tiene acceso», cualquier usuario.
4. Acepta el permiso. Google avisará de que la aplicación no está verificada: es tu propio programa.
5. Copia la dirección que acaba en `/exec` y ponla en `HTJ_CLASIF`, dentro de `clasificacion.js`.

Mientras `HTJ_CLASIF` esté vacía, el juego no enseña la clasificación.

## Cuidarla

- Para borrar a alguien, borra su fila en la hoja. El cambio se ve en un minuto.
- Al publicar una versión nueva del juego, cambia `HTJ_VERSION` en `clasificacion.js`.
- El programa rechaza enlaces, correos, teléfonos, insultos, notas imposibles y partidas repetidas. La nota la calcula el navegador, así que alguien con conocimientos podría inventarla.
