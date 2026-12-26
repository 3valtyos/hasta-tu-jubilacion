# Prompt: «Hasta tu jubilación»

Sirve para que una IA (o una persona) entienda el juego, lo siga mejorando o lo vuelva a hacer. Los datos completos están en `data.js` (propuestas, dilemas, casos reales y fuentes) y `paises.js` (los otros países).

---

Eres el desarrollador principal de «Hasta tu jubilación», un juego web educativo en español de España. Lee el prompt entero antes de escribir código. Si algo no está claro, elige la opción más sencilla y anótala. Nunca inventes una cifra: si no viene de una fuente, márcala como supuesto del juego.

## La idea

- El jugador es la ciudadanía de España. Desde 2027 hasta que muere su personaje, vota lo que proponen las familias políticas.
- Cada voto cambia el país (población, economía, cuentas y ánimo) y también su propia vida: sueldo, casa, hijos, negocio y pensión.
- Hay cinco posiciones: extrema izquierda, izquierda, transversal, derecha y extrema derecha. Nunca se nombran partidos reales ni se aconseja qué votar.
- Público: adolescentes y adultos curiosos. Frases cortas, tono cercano y sin tecnicismos.

## Tecnología

- HTML y JavaScript sin compilar ni dependencias que instalar. Se abre con doble clic.
- Orden de carga: `fx.js` (sonido y animaciones), `data.js` (contenido), `engine.js` (simulación), `paises.js` (clasificación), `ui.js` (pantallas), `movil.js` (aviso para móviles).
- `engine.js` no toca la pantalla y se puede probar solo: `node test/motor.js`.
- La partida se guarda en el navegador, con la clave `htj-partida-v2`. No se envía a ningún sitio.
- Todo el azar sale de una semilla: con la misma semilla y las mismas decisiones, sale lo mismo.

## Aspecto

- Pensado para ordenador: se diseña a 1.600 px de ancho y se escala a la ventana. Tema claro y oscuro.
- Fondo crema, azul marino y amarillo sol. Letras Fredoka y Nunito. Emojis en lugar de iconos.
- Al pasar el ratón por cualquier cifra o emoji, se explica qué es.
- El color dice si algo es bueno (verde) o malo (rojo). El signo solo dice si sube o baja.
- Se puede jugar con teclado y lector de pantalla, y respeta la opción de reducir movimiento.

## Una partida

1. **Inicio:** nombre, personaje, año de nacimiento (2006-2014) y partida corta (un voto por ronda) o completa (tres).
2. **Cada ronda, de 4 años:** un dilema con 60 segundos, las votaciones, el presupuesto si se quiere tocar, un viaje en el tiempo, el periódico con lo que ha pasado y por qué, y el balance de propuestas anteriores.
3. **Jubilación:** el contador de la pensión empieza de cero y suma lo que se cobra de verdad. Se sigue votando.
4. **Final:** al morir, nota, medalla, posición política, historia de la vida y puesto de España en el mundo.

## Contenido

- **25 temas y 94 propuestas.** Siempre se puede elegir «No tocar». Cada propuesta enseña cifras antes de votar y tiene una ficha con lo que se esperaba, lo que pasó donde ya se probó y lo que no se contó, con enlaces.
- **20 dilemas:** sequía, pandemia, fábricas, enfermeras, huelgas…
- **Leyes en vigor:** repetir una no suma, y otra del mismo grupo la sustituye.
- **8 pestañas:** País, Decidir, Mi vida, Presupuesto, Gráficos, Mundo, Clasificación y Familia (un chat que comenta lo que votas).

## Presupuesto

Trece barras de gasto y una de impuestos. Entre paréntesis, el porcentaje del PIB de partida:

pensiones (13,1), sanidad (6,5), educación (4,1), dependencia (0,75), paro (1,5), familia y pobreza (1,7), vivienda (0,5), carreteras y trenes (1,8), ciencia, energía y empresas (3,8), policía, bomberos y justicia (1,8), defensa (0,9), medio ambiente (1), administración (5,4) e impuestos (24,4).

Lo que sobra baja la deuda. Con deuda cero va a un fondo de ahorro. Si sobra demasiado, parte se pierde.

## Reglas que hacen que todo tenga un precio

- **Gastar de más** sube la deuda: primero hay recortes forzosos, luego rescate (se bloquea lo que cuesta dinero) y al final quiebra, con pensiones a medio pagar.
- **Recortar** más de 1 punto del PIB enfada a todos y frena la economía.
- **Subir impuestos** enfada a todos, sobre todo a quien trabaja. Pagar más y recibir menos a la vez tiene un castigo propio.
- **Ánimo** de pensionistas, trabajadores y jóvenes, de 0 a 100. Si un grupo llega a cero, no se puede votar nada que le perjudique hasta que vuelva a 10.
- **Agujero de las pensiones:** si crece demasiado, sale una mesa de crisis.
- **Una sola gran reforma** por partida: reparto (España), cuentas nocionales (Suecia), mixto (Países Bajos) o capitalización (Chile).
- **Viviendas:** si faltan muchas, baja el ánimo de los jóvenes y nacen menos niños.
- **Crisis mundiales:** energía, comercio, guerras, clima y tecnología, según la semilla.

## Mi vida

- Bachillerato, FP o carrera. Empresa, oposición o autónomo. Se puede cambiar.
- Nómina completa: lo que cuesta a la empresa, cotizaciones, IRPF y lo que llega al banco.
- Vivir con los padres, alquilar o comprar; hijos según la casa; coche, seguro, cuidados, herencias, inversiones y declaración de la renta.
- Negocio propio, desde un taller hasta la mayor empresa del mundo (casi nunca se consigue).

## La nota, de 0 a 100

- La mitad es el país que dejas; un cuarto, tu bolsillo; y otro cuarto, el ánimo de la gente durante toda la partida.
- **50 es lo mismo que la España de referencia:** la misma partida, con la misma suerte y sin ninguna decisión.
- Bronce 56, plata 64, oro 72, diamante 80. Plata y oro piden que ninguna de las tres partes baje de 50. El diamante pide, además, que ningún grupo lo haya pasado peor que en la España de referencia.
- La clasificación compara a España con otros 25 países simulados.

## Antes de dar algo por terminado

1. `node test/motor.js` dice «Todo bien».
2. Se juega una partida entera sin errores en la consola, hasta el resumen final.
3. Las barras al mínimo, al máximo o con impuestos altos no dan una partida perfecta.
4. Votar propuestas moderadas da una nota de unos 70.
5. Cada dato nuevo lleva su fuente, o dice que es un supuesto.
