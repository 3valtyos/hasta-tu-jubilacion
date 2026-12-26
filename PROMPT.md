# PROMPT — «Hasta tu jubilación»: el juego completo

> Este documento describe el juego entero: reglas, cifras, textos, datos y fuentes. Con él, una persona o una IA puede entenderlo, seguir mejorándolo o construirlo desde cero **sin ningún otro archivo**. Los anexos llevan el catálogo completo de propuestas, los dilemas, las crisis, los modelos de pensiones, los países y las fuentes. Corresponde a la versión de este repositorio (diciembre de 2026).

Eres el desarrollador principal de un juego web educativo en español de España. Lee el documento entero antes de escribir código. Si algo no está claro, elige la opción más sencilla que respete el espíritu del juego, anótala en un registro de decisiones y sigue sin pararte a preguntar. Toda cifra que no venga de una fuente se marca como **supuesto del juego**. Nunca se inventa una cifra para rellenar un hueco: si no hay dato, se deja la palabra.

### Glosario rápido
- **Ronda:** un turno del juego; equivale a 4 años.
- **Consulta:** un tema que se vota en la ronda, con las propuestas de cada familia política más «No tocar».
- **«Sin hacer nada» (la España de referencia):** la misma partida, con la misma suerte, pero sin ninguna decisión del jugador. Se dibuja siempre en gris punteado y es la vara de medir (nota 50).
- **Semilla:** número que fija toda la suerte de una partida (choques, imprevistos, sorpresas, muerte del personaje). Con la misma semilla y las mismas decisiones, sale siempre lo mismo.
- **Contrafactual:** repetir la partida igual pero quitando una decisión, para medir su efecto real.
- **pts PIB:** puntos de porcentaje del PIB (1 punto ≈ 17.000 M€ al principio).
- **Cotizaciones:** lo que pagan trabajadores y empresas a la Seguridad Social por cada nómina.
- **MEI (Mecanismo de Equidad Intergeneracional):** recargo sobre la nómina que va a la hucha; sube hasta 1,2 puntos en 2029.
- **Hucha (Fondo de Reserva):** ahorro de la Seguridad Social; por ley no se puede usar hasta 2033.
- **Destope:** cotizar por todo el sueldo, no solo hasta la base máxima.
- **Tasa de sustitución:** qué parte de tu último sueldo es tu primera pensión.
- **Revalorización:** cuánto suben las pensiones cada año (hoy, con el IPC).
- **SMI:** salario mínimo interprofesional.
- **Recortes forzosos, rescate, quiebra:** las tres consecuencias de una deuda demasiado alta (§7.2).
- **Ánimo:** el humor de cada grupo (0-100). **Clima social:** la media ponderada de los tres.
- **Dependencias exteriores / escudos:** cuánto le afecta a España cada indicador mundial (energía, alimentos, comercio, suministros, tipos).

---

## 1. Qué es el juego

- **Nombre:** «Hasta tu jubilación».
- **Género:** simulador por turnos, educativo, para una persona, **para ordenador y móvil** (con la misma dirección).
- **Premisa:** el jugador es **la ciudadanía de España** (el 100 % del voto). Desde **2027** hasta **que muere su personaje**, decide cómo sale adelante el país. Los partidos no gobiernan: **proponen y preguntan**, y el ciudadano vota. Cada decisión cambia el país entero (población, economía, cuentas, ánimo) y también **la vida de su propio personaje**: sus estudios, su trabajo, su sueldo, su casa, sus hijos, su negocio y su pensión.
- **Público:** estudiantes de secundaria y bachillerato, y adultos curiosos.
- **Idioma y tono:** español de España, cercano, claro, frases cortas, sin tecnicismos. Si aparece un término técnico, lleva burbuja de ayuda.
- **Objetivo pedagógico:** entender que las pensiones dependen de la demografía, el empleo, la productividad, la deuda y las decisiones políticas, y que **toda decisión tiene ganadores y perdedores**, entre generaciones y entre grupos. Gestionar bien importa tanto como decidir bien.
- **Neutralidad política (obligatoria):** el juego no premia ninguna ideología por su etiqueta. Las propuestas de todas las familias se presentan con el mismo cuidado, con pros y contras igual de serios, y sus efectos salen de estimaciones publicadas y de lo que pasó de verdad, nunca del color. No aparecen políticos con nombre ni partidos reales. El juego mide resultados y deja que el jugador saque conclusiones.
- **Partida:** completa (3 votos por ronda) o corta (1 voto por ronda). Una vida dura unas 18 rondas.

---

## 2. Tecnología

- **HTML + JavaScript sin compilar**, sin frameworks ni paso de build: se abre con doble clic en el navegador. Archivos, en su orden de carga: `fx.js`, `clasificacion.js`, `data.js`, `engine.js`, `inicio.js`, `paises.js`, `ui.js` y `movil.js`. Los textos se escriben en español; `idiomas/construir.mjs` crea con el diccionario las copias de `en/`, `fr/` y `de/`:
  - **Datos:** temas y propuestas, dilemas, choques, imprevistos, personajes, mensajes de chat, logros, fuentes, modelos de pensiones, mesa de crisis, casos reales y efectos no contados (todo lo de los anexos).
  - **Motor:** la simulación. **No debe depender del navegador**, para poder ejecutarla sola (pruebas, calibración, medir el equilibrio) y pasarla a TypeScript sin tocar la lógica.
  - **Países:** los 26 países de la clasificación (`paises.js`) y los datos con los que empieza cada uno (`inicio.js`).
  - **Interfaz** y **efectos** (sonido, animaciones, escalado).
  - **Aviso para navegadores internos** (`movil.js`): si se abre dentro de TikTok, Instagram o Facebook, recomienda copiar el enlace y abrirlo en el navegador para no perder la partida.
- **Guardado** en el almacenamiento local del navegador (clave `htj-partida-v2`): partida en curso, récord por año de nacimiento y modo, tema claro u oscuro y sonido. La partida no sale del dispositivo, salvo la nota si la persona decide publicarla. Lo único que se descarga de fuera son las letras (Google Fonts) y los iconos (unpkg). Si se añaden datos nuevos, una partida guardada antes debe seguir cargando.
- **Tipografías:** Fredoka (títulos, 500-700) y Nunito (texto, 400-900). **Noto Color Emoji** para que los emojis se vean igual en todos los sistemas.
- **Determinismo:** todo se simula con una **semilla**. La partida se re-simula desde 2027 con la semilla y la lista de decisiones; así los contrafactuales son exactos. Una vida entera debe calcularse en décimas de segundo.
- **Efectos de una propuesta** (forma de guardarlos): variable, cantidad, años hasta que empieza, años hasta llegar al máximo y duración (permanente si no se dice). Ánimo inmediato: tres números (pensionistas, trabajadores, jóvenes). Sorpresa oculta: texto, variable, cantidad, probabilidad, años hasta que aparece y si es buena o mala.

---

## 3. Estilo visual: «Solar», ordenador y móvil

- **Diseño fijo a 1600 px de ancho**, escalado con `zoom` para llenar cualquier ventana. En el ordenador, siempre con **tres columnas**: menú (izquierda), juego (centro) y «Tu jubilación» / nota (derecha).
- **Versión móvil** (ventana de menos de 800 px, o un teléfono tumbado): `FX.fit()` pone la clase `mob` y no reduce nada. Todos sus estilos empiezan por `.mob`, así que el ordenador no cambia.
  - Una sola columna que se desplaza entera; el panel derecho queda debajo del contenido.
  - Menú fijo abajo: País, Decidir, Mi vida, Presupuesto y Más (Gráficos, Mundo, Clasificación, Familia, Fuentes y Ajustes).
  - Cabecera pequeña y fija: año, clima social, los tres ánimos y el sonido. El camino de la vida es una línea fina debajo.
  - En Decidir y Presupuesto, botones fijos sobre el menú: «Ver qué cambia» y «Votar y seguir» o «Aprobar presupuesto».
  - Lo que en el ordenador sale al pasar el ratón, aquí sale al tocar. En el presupuesto hay botones de − y + de 44 px.
  - Las ventanas son hojas que suben desde abajo. Se propone la partida corta.
- **Paleta (claro / oscuro):**
  - Fondo `#F4EFE6` / `#111522`; superficie `#FFFFFF` / `#1C2134`; tinta `#1E2A4A` / `#EEF0F6`; texto suave `#6B7390`.
  - Sol (acento) `#F5B700`; bien `#2E9E6A`; mal `#E0533D`; aviso `#F28C28`; hombres `#0072B2`; mujeres `#D55E00`; fantasma «sin hacer nada» `#B8BCC8` (gris punteado); navy `#1E2A4A`.
  - Familias: extrema izquierda `#A8432E`, izquierda `#D9775E`, transversal `#7E6BB5`, derecha `#2F7F8C`, extrema derecha `#1D4F5A`, «No tocar» `#B8BCC8`.
  - Tarjetas redondeadas (radio 22 px) con sombras suaves.
- **Modo oscuro** opcional (automático, claro u oscuro).
- **Accesibilidad:** se juega con teclado. Al repintar se conserva el foco; cada ventana lo lleva a su título y al cerrarla vuelve donde estaba; lo de detrás queda desactivado (`inert`). Tienen texto para lector de pantalla las burbujas, los avisos de tiempo (30 y 10 s), las barras, los gráficos (con tabla de datos) y la pirámide. Se respeta la opción de reducir movimiento.
- **Se ve, no se lee:** casi todo son **emojis** (👶 nacimientos, 🏦 deuda, 🐷 hucha, 🛢️ petróleo, 👵👨‍🔧👩‍⚕️ familia, 🗳️ votar…). **Todo emoji, número, barra de la pirámide o punto de gráfico tiene burbuja de información** al pasar el ratón o al hacer clic: qué es y su valor. Los indicadores principales añaden un **minigráfico de tu partida frente a «sin hacer nada»** y un botón «Ver de dónde viene».
- **Regla de color:** el color dice si algo es **bueno o malo**; el signo solo dice si sube o baja. Que suba el déficit es rojo aunque lleve «+»; que baje el paro es verde aunque lleve «−». Un rango que puede salir bien o mal, o un cambio cero, va sin color. En tablas de balance se añade 👍/👎 para no depender solo del color.

---

## 4. Estructura de la pantalla

- **Arriba (HUD):** un **camino** desde 2027 hasta tu jubilación 🏖️ (y después hasta el final de la vida) con tu personaje avanzando; el **clima social** con una cara que cambia; los **tres ánimos** siempre visibles (👴 pensionistas, 💼 trabajadores, 🎒 jóvenes); botón de sonido 🔊.
- **Menú izquierdo: 8 pestañas**
  1. 🏠 **País**: pirámide de población con tu generación resaltada (punto brillante que sube cada año) y botón ▶️ que reproduce cómo envejece el país; balanza de las pensiones; los 7 sistemas en fichas plegables con semáforo; tarjeta «🏠 Viviendas».
  2. 🗳️ **Decidir**: dilema y consultas de la ronda.
  3. 👛 **Mi vida**: tu vida personal (estudios, trabajo, nómina, gastos, casa, hijos, negocio, inversiones, herencias, renta).
  4. 💰 **Presupuesto**: barras de gasto e impuestos, fondo de ahorro, gran reforma de pensiones.
  5. 📈 **Gráficos**: las curvas del país, cada una con «¿Por qué sube?», y el archivo «Mis propuestas» con todos los balances.
  6. 🌍 **Mundo**: noticias internacionales, los 5 indicadores globales, los 5 escudos (dependencias), de dónde viene la inflación y quién la paga.
  7. 🏆 **Clasificación**: España frente a otros 25 países.
  8. 💬 **Familia**: chat de la familia García y «Tu perfil político».
- **Avisos de dinero en el menú:**
  - 👛 Mi vida: «Tienes 129.000 €», «Te quedan 100.000 €» (si ya has elegido gastos esta ronda), «Te pasas en…» o «Debes…». Aparece cuando ya has elegido trabajo.
  - 💰 Presupuesto: lo que sobra o falta al país cada año («Faltan 107.700 M€»), que cambia al mover las barras; con rescate, «Rescate: sin gasto».
  - Verde si hay dinero, rojo si falta; en la pestaña activa, azul oscuro sobre amarillo.
- **Columna derecha:** tarjeta «Tu jubilación» (ver §16) y la **nota de 0 a 100 con sus tres partes**, siempre visible, con la barra de progreso hacia 🥉 🥈 🥇 💎.
- **Si una pestaña falla, solo falla esa**: nunca debe bloquear el resto del juego.

---

## 5. Flujo de una partida

### 5.1. Inicio (4 pasos)
0. **Idioma** (español, inglés, francés o alemán) y **país** entre los 26 de la clasificación (§ países). Por defecto, los del navegador. Cambiar de idioma no borra la partida. Cada país arranca con sus datos reales (población, paro, deuda, gasto en pensiones, edad de jubilación, sueldo…); las propuestas, el sistema de reparto y las reglas de impuestos y alquiler son las de España, ajustadas al sueldo del país. Todo se cuenta en euros.
1. **Nombre** (por defecto uno del país; en España «Lucía») y **personaje** entre 8 emojis: 👩 🧑 👨 👩🏽 🧑🏾 👨🏻 👧 🧒. Si el personaje no es femenino, los textos van en masculino.
2. **Año de nacimiento** entre 2006 y 2014 (por defecto 2010) y **modo**: partida completa o ⚡ partida corta. Opción de jugar sin cuenta atrás (accesibilidad).
3. **Explicación** breve del juego. Suena una fanfarria.

### 5.2. Cada ronda (4 años)
1. **Dilema obligatorio** con cuenta atrás de 60 s (§9).
2. **Consultas ciudadanas:** 3 temas (1 en la partida corta), cada uno con las propuestas de las familias y «No tocar» (§8).
3. Opcional, en la misma ronda: **Presupuesto** (un presupuesto por ronda), **Mi vida** (elecciones personales), **gran reforma** (una vez por partida).
4. Botón **«🗳️ Votar y avanzar»**: la papeleta vuela a la urna con sonido; «Tu voto pesa: 100 %».
5. **Viaje en el tiempo**: pantalla con los años pasando.
6. **«El Diario de 20XX»**: el periódico entra girando (la pantalla tiembla si hay crisis) (§13).
7. **Balances** de las propuestas que cumplen plazo (§14).
8. Logros que se desbloquean, con aviso a mitad de partida.

### 5.3. Jubilación
- Pantalla de fiesta («🎉 Lucía se jubila») con el botón **«Seguir viviendo»**.
- La **pensión inicial queda fijada ese día** con las leyes vigentes. Los votos posteriores solo cambian su revalorización, la salud y el país.
- El contador de la tarjeta «Tu jubilación» **se pone a 0 €** y suma solo lo que cobras de verdad cada año.

### 5.4. Muerte y final
- **La partida acaba al morir, no al jubilarse.** El año de muerte sale de la semilla y de la mortalidad simulada, normalmente **entre los 80 y los 101 años**; nadie muere antes de cobrar 3 años de pensión. No se enseña: solo la esperanza de vida. Es la **misma suerte** en tu partida y en la de referencia, para que la nota sea justa.
- Despedida y **pantalla final** (§20).
- **Clasificación mundial de jugadores:** en la pantalla final se puede publicar la nota con un apodo. Se guardan fecha, apodo, país, puntos, versión, idioma y tipo de partida, y solo si se pulsa el botón. Se consulta desde el inicio, la pestaña de clasificación y el final, con filtro por país. Va en una hoja de cálculo de Google (`clasificacion/`); sin dirección en `clasificacion.js`, no se enseña.

---

## 6. Motor demográfico

- Estado: `pop[sexo][edad]`, de 0 a 100 años (la última acumula). Paso anual; cada ronda, 4 pasos. Proyección hasta al menos **2110**.
- **Pirámide inicial aproximada** (`aproximada: true`): curva suave ajustada a ~49,9 millones y a la forma del INE (pico del baby boom a los 45-55 años en 2026).
- **Mortalidad** Gompertz-Makeham escalada para que la esperanza de vida coincida con la objetivo: 81,47 (hombres) y 86,53 (mujeres) en 2025, con +5,6 y +3,5 años en 50 años. La sanidad, las pandemias y el calor la modifican.
- **Natalidad:** fecundidad base 1,10 → 1,22 (2050) → 1,28 (2076), perfil por edad con pico en 32,6 años, 105,5 niños por cada 100 niñas. El indicador es **endógeno**: lo mueven vivienda, guarderías, permisos, ayudas, la falta de casas y el ánimo de los jóvenes (límites 0,9-2,1, efectos con retraso de 2 a 6 años).
- **Migración neta:** escenario intermedio (600.000 en 2027 → ~300.000 desde 2040), modificada por las decisiones de inmigración, el paro y la **fuga de jóvenes** si su ánimo baja de 40. Perfil de edad centrado en 30 años.
- **Calibración del escenario «sin hacer nada»:** ~53-54 millones a mitad de siglo y ~51,5 millones en 2076 (el objetivo del INE era 53; queda algo bajo). Gasto en pensiones con pico ~17 % del PIB hacia 2055.

---

## 7. Motor económico, cuentas y ánimo

### 7.1. Economía y pensiones
- Empleo = población × actividad por edad y sexo × (1 − paro). Paro de partida 10,5 % en 2026 (cerca del 10,9 % en 2027), con **suelo del 2,5 %** (paro friccional: el paro 0 es imposible).
- Productividad: +0,8 % al año de base; la suben educación, I+D y formación con retraso; la frena una deuda muy alta.
- PIB = ocupados × productividad. Salarios ≈ 47 % del PIB (baja con la automatización).
- Cotizaciones ≈ 10,7 % del PIB al principio; cambian con cotizaciones, destope, MEI.
- Pensionistas ≈ 10,6 millones en 2027. Pensión media 1.516 €/mes en 14 pagas. Pensión máxima 3.481 €/mes. Edad legal 67.
- Pensión media = antiguas revalorizadas según la regla votada + nuevas (salario de su generación × tasa de sustitución), con mínimo y máximo.
- **Hucha** (Fondo de Reserva): recibe el MEI y cubre déficit si la ley lo permite.
- **Gasto público por funciones** (ver §10): la sanidad crece con los mayores de 65 y la educación con la población de 3 a 22 años.
- El motor calcula en **euros corrientes** con índice de precios; la interfaz enseña **euros de hoy**.

### 7.2. Deuda y sus consecuencias (gastar tiene precio)
- `deuda(t+1) = deuda(t) × (1 + r − g) + déficit`. Los intereses se cuentan **una sola vez**.
- **El interés sube con la deuda**, hasta un 9 %.
- **Deuda > 125 % del PIB → ✂️ recortes forzosos:** bajan todas las partidas de gasto a la vez (un 1,6 % por cada punto de PIB de ajuste) y las pensiones, y sube el paro. Recortar duele más cuanto más se recorta.
- **Deuda > 180 % → 🚨 rescate:** se anulan las subidas de gasto del presupuesto, las leyes que gastan van a la mitad y no se puede votar nada que cueste más de 0,1 puntos de PIB al año. Acaba al bajar del 165 %.
- **Deuda > 250 % → 💥 quiebra:** la deuda baja al 170 %, con 8 años de paro alto, pensiones más bajas, mal ánimo e **impago parcial de pensiones** (§11).
- Cada propuesta enseña **lo que cuesta o ahorra al año** (media de 12 años, sin crisis).

**Recortar tiene precio.** Se suman los recortes de todas las barras de gasto, en puntos del PIB. El primer punto no trae protestas. A partir de ahí, por cada punto de más:
- el ánimo de los tres grupos baja 1,6, con otro golpe de 1,2 en el momento de recortar;
- la economía pierde un 0,5 % mientras dure, y cortar de golpe añade paro y caída de productividad unos años;
- con un fondo de ahorro grande, recortar enfada todavía más (hasta 10 puntos): hay dinero y no se usa;
- una pensión rebajada no se olvida, y recortar Educación enfada ya a jóvenes y trabajadores, aunque el daño a la economía llegue años después.

**Subir impuestos también.** Por cada punto del PIB de subida con la barra de impuestos:
- el ánimo baja 1,4 (pensionistas), 4 (trabajadores) y 2,8 (jóvenes) mientras sigan altos, más un golpe inicial de 1, 2,6 y 1,8;
- la economía pierde algo más de un 1 % entre lo permanente (0,7) y lo pasajero (0,6), y el paro sube un poco al principio;
- **pagar más y recibir menos a la vez** añade un enfado propio.

Base: Ponticelli y Voth, sobre recortes y protestas en Europa (1919-2008), y Alesina, Favero y Giavazzi, sobre impuestos y economía (el juego usa menos que su 2 %, porque otros economistas lo discuten). El tamaño exacto de los enfados es un supuesto del juego. Presupuesto y Alertas avisan **antes** de aprobar.

**Lo que mejora despacio.** La pobreza de mayores recorre cada año un 12 % de lo que le falta para mejorar y un 35 % para empeorar. De lo que sobra cada año en las cuentas, a partir de 1 punto del PIB solo se aprovecha una cuarta parte; el resto se pierde en recaudación y rebajas de impuestos, y Presupuesto lo enseña.

### 7.3. Ánimo de la gente y clima social
- Tres grupos con ánimo de 0 a 100: **👴 pensionistas** (empieza en 60), **💼 trabajadores** 30-66 (50) y **🎒 jóvenes** 16-29 (45). Cada año vuelven un 8 % hacia 55 (la gente se acostumbra). Las decisiones tienen un golpe inmediato y otro gradual (si hay golpe inmediato, el efecto permanente en ese grupo cuenta la mitad, para no sumarlo dos veces).
- **Clima social** = media ponderada por el peso de cada grupo en la población adulta (los mayores pesan más con el tiempo). Por debajo de 45: protestas y algo menos de productividad; de 40: emigran jóvenes, nacen menos niños, sube la economía sumergida; de 30: estallido social (año de crisis y dilema extra).
- **Hartazgo:** un golpe duele más cuanto más bajo está el ánimo del grupo (hasta ×2,5).
- **Ánimo a cero = el grupo se planta:** las propuestas, dilemas y barras que le perjudican salen con 🔒 (carta rayada, aviso) y **no se pueden votar hasta que ese ánimo vuelva a 10**. «No tocar» siempre está disponible. Si todas las opciones de un dilema perjudican, queda abierta la menos dañina. **Excepción:** con rescate o quiebra, en la mesa de crisis se puede elegir aunque perjudique a un grupo a cero.
- Bucles obligatorios: ánimo joven bajo → menos hijos y más emigración → menos cotizantes → peores cuentas.

### 7.4. Los 7 sistemas del país (pestaña País)
Dependencia y cuidados (lista de espera, cuidadoras familiares que dejan de trabajar), reglas fiscales de la UE (semáforo de Bruselas, fondos, prima de riesgo), desigualdad (Gini, brecha de género, pobreza de mayores), despoblación, economía sumergida (crece con cotizaciones e impuestos altos, baja con control), automatización e IA (sube la productividad y **baja la parte del PIB que va a salarios**, y con ella las cotizaciones) y clima (olas de calor, sequías, DANA). Cada uno tiene semáforo, alertas en el panel principal y temas propios (como mucho 1 por ronda).

### 7.5. Ejecución real
Cada medida tiene un **grado de ejecución** (0-100 %) que multiplica sus efectos, según su tipo (normativa casi 100 %; gestión, inversión o autonómica, con más riesgo), la **capacidad administrativa** (empieza en 0,7), la saturación de medidas y los recursos judiciales. Puede retrasarse 1 o 2 años. Cada carta muestra su riesgo de ejecución.

---

## 8. Las consultas: temas y propuestas

### 8.1. Mecánica
- **25 temas y 94 propuestas reales** (catálogo completo en el Anexo A), en 8 categorías: Pensiones, Cotizaciones e impuestos, Trabajo, Familia y vivienda, Inmigración, Estado, Escudos exteriores y Sistemas del país.
- Cada ronda salen **3 temas de categorías distintas** (1 en la partida corta), según el estado del país y sin repetir un tema hasta pasadas 2 rondas.
- Cada tema: «🗳️ Consulta ciudadana · Los partidos te preguntan: ¿…?». Muestra las propuestas de las familias que tienen una **propuesta real y distinta**, **en orden del espectro**, mismo tamaño, ninguna destacada, más **«No tocar»** (que explica lo que pasa si no se toca: «El déficit sigue subiendo», «67 años, como ahora»…).
- **Familias (etiqueta en la propuesta, no en un partido):** ⏪🔴 Extrema izquierda · 🔴 Izquierda · 🟣 Transversal · 🔵 Derecha · 🔵⏩ Extrema derecha.
- **Nunca se inventa una propuesta para rellenar un hueco.**
- **Leyes en vigor:** repetir una ley ya aprobada no suma («✅ Ya está en vigor»), y una ley nueva del mismo grupo sustituye a la anterior. Grupos que se sustituyen entre sí: jubilación a los 65 / ligar la edad a la esperanza de vida · fondo soberano / usar la hucha · 32 h / 37,5 h / 40 h con bolsa flexible · SMI al 60 % / congelar el SMI / SMI por sectores · ampliar topes / eliminar topes al alquiler. Las demás propuestas son leyes únicas que no se repiten.
- **⚖️ Podría ser recurrida:** las propuestas que chocan con la Constitución o el derecho de la UE (expropiar uso de pisos vacíos, natalidad solo para españoles, prioridad nacional en vivienda, recentralizar…) tienen **un 12 % al año** de que un tribunal las anule, y sale en el periódico.
- Tras la gran reforma de pensiones, «Capitalización individual privada» ya no sale; si estaba votada, el nuevo modelo la sustituye.

### 8.2. La tarjeta de cada propuesta
- Título, frase corta, familia, origen real.
- **Chips de efecto con cifra e icono** en lugar de palabras: «⚖️ +3.200 M€ de ingresos al año», «🏭 −7.900 M€ de riqueza al año», «👷 −58.000 parados», «🏠 +170.000 casas». La cifra sale de **simular el país con y sin la propuesta desde la situación actual** (por eso cambia entre 2027 y 2060). Plazos: media de los próximos 12 años; ánimos y precios, media de 4 años; deuda, hucha y pensiones, dentro de 12 años (se dice en la burbuja). Lleva una palabra de unidad («parados», «de gasto al año»). Verde/rojo según sea bueno o malo. Si el juego no calcula ese dato o el efecto es casi cero, **se queda la palabra**. Algunas cifras no se simulan y vienen de estudios o de reglas del juego: −5 % de alquiler con topes (frente a no tener tope), 8.549 avales, bono de alquiler (+440.000 jóvenes; el casero se queda 115-195 € de 250), +190 € al año por autónomo, etc.
- **Coste al año** para las cuentas públicas.
- Aviso **«🕵️ Puede pasar…»** con el efecto no anunciado más probable; si ya ocurrió en la partida, «efecto descubierto».
- Si un grupo está a cero y le perjudica: 🔒.

### 8.3. El botón «?» (ficha)
- Al pasar el ratón sale como burbuja grande; al hacer clic se queda fija.
- **Qué es, en sencillo** (≤ 40 palabras, con ejemplo cotidiano), cifras aproximadas, a favor 👍 y en contra 👎, origen y enlace.
- **«En la vida real»:** dónde se aplicó, **qué se esperaba** (si había previsión) o **qué se buscaba** (si solo había objetivo), **qué pasó**, **qué hace el juego**, y enlaces.
- **«Lo que no se contó»:** el efecto que nadie anunció, con su **nivel de prueba** (medido · discutido · solo indicios · sin pruebas) y enlaces. Si no hay nada medido, se dice.
- Las fuentes de parte interesada se señalan como tales.

### 8.4. Panel «Si votas…» (antes de confirmar)
Tabla con el efecto previsto de lo marcado, **en este orden**: 🏦 **déficit del país** (primero, % del PIB), déficit de las pensiones (% del PIB), paro, personas trabajando, economía sumergida, deuda, ánimos, **tu sueldo**, **tu jubilación** y **puntos de nota** que ganarías o perderías. Es la vista previa: no incluye efectos ocultos.

### 8.5. Efectos ocultos
- ~70 efectos con base en estudios (más los históricos). Tienen probabilidad (con la semilla), tardan años y aparecen en el periódico como **«🔍 Sorpresa»**. Son **pequeños a propósito**: los estudios dicen la dirección, casi nunca el tamaño en España.
- Recuento de pruebas: medido 62 · discutido 7 · indicios 9 · sin pruebas 16.

---

## 9. Dilemas

- **20 dilemas** (Anexo B), situaciones humanas concretas con **2 o 3 opciones, todas con coste**. Nunca hay una buena y otra mala. Condicionados al estado del país y encadenados (aceptar la fábrica en un dilema hace que años después «La fábrica amenaza con irse»).
- **60 segundos.** En los últimos 10 la cuenta se pone roja y hace tic-tac. Si se acaba el tiempo, se aplica la opción por defecto (la que deja el problema sin resolver).
- Cada opción enseña sus chips con cifra y un personaje de la familia opina en el chat.
- Cuentan para «tus decisiones clave» y para tu nómina si te afectan (p. ej. congelar la cuota de autónomos).

---

## 10. Presupuesto (pestaña 💰)

### 10.1. Barras
- **13 barras** que se mueven en % sobre el gasto real de España en 2024 (Eurostat `gov_10a_exp`), en % del PIB:

| Barra | Base (% PIB) | Rango |
|---|---|---|
| Impuestos | 24,4 (ingresos) | ±15 % |
| Pensiones | 13,1 | ±20 % |
| Sanidad | 6,5 | ±30 % |
| Educación | 4,1 | ±30 % |
| Dependencia | 0,75 | ±40 % |
| Ayudas al paro | 1,5 | ±40 % |
| Familia y pobreza | 1,7 | ±40 % |
| Vivienda | 0,5 | −60 % a +100 % |
| Carreteras y trenes | 1,8 | ±40 % |
| Ciencia y empresas | 3,8 | ±40 % |
| Policía y justicia | 1,8 | ±30 % |
| Defensa | 0,9 | −40 % a +140 % (llegar al 2 % del PIB) |
| Medio ambiente | 1,0 | ±40 % |
| Administración y otros | 5,4 | ±20 % |

- **Con candado** (no se mueven): cotizaciones, intereses de la deuda, lo que cuestan las leyes votadas y los recortes forzosos.
- Arriba: ingresos, gastos, lo que falta o sobra al año y un medidor de la deuda.
- A la derecha, **en directo mientras mueves**: deuda, paro, riqueza, ánimos, tu jubilación y tu nota dentro de 4 y 12 años.
- Un presupuesto por ronda: «Aprobar» y se aplica poco a poco en **3 años**.
- Cada barra tiene su efecto y su plazo (educación y ciencia >10 años; carreteras ~5; sanidad ~3). Subir rinde algo menos de lo que duele bajar. Si un grupo está a cero no se puede bajar lo que le perjudica.
- **Barra «Vivienda» en directo:** enseña cuántas casas consigues dentro de 12 años frente a dejarla como está («+190.000» con +60 %), el número corre en verde o rojo, sale una 🏠 por cada 50.000 casas (🏚️ si recortas) y cuántas faltarían ese año.

### 10.2. Fondo de ahorro y lo que sobra
- Con la **deuda a cero**, lo que sobra se guarda en un **🌱 fondo de ahorro** con la **regla de Noruega**: gana un 3 % al año además de los precios y pone cada año ese 3 % para pagar pensiones. Si un año falta dinero, sale del fondo antes de pedir prestado. Cuenta como deuda negativa en la nota. **Tope: 300 % del PIB**; lo que pase de ahí se devuelve en impuestos.
- El presupuesto dice cuánto puedes gastar de más sin endeudarte. Botón **«🪙 Repartir en las barras»** (sube todas de 5 en 5 hasta gastarlo) o hacerlo a mano. Mientras hay fondo, las barras de gasto llegan **al doble** (Defensa e impuestos no).

---

## 11. Gran reforma de pensiones y mesa de crisis

### 11.1. Cambiar de modelo
- En Presupuesto → «Cambiar de modelo». **Una vez por partida**, en cualquier ronda después del dilema. Botón de aprobar siempre visible.
- **4 modelos** (detalle y efectos en el Anexo D) con ficha de **por qué nació**, **qué pasó** y **qué haría en España**, con enlaces:
  - 🤝 **Reparto (España, hoy):** nació como un arreglo (ley de 1963 que unificó las mutualidades). Paga cerca del 80 % del sueldo, de lo más alto de la OCDE, pero el gasto crece.
  - 📒 **Cuentas nocionales (Suecia):** respuesta a un problema; pactado por cinco partidos en los 90. Gasto estable, pero las pensiones bajaron en 2010-2011. En España: pensión inicial −12 % y 0,6-1,7 puntos menos de gasto en 2050 (Fedea 2025). **Sirve de rescate.**
  - 🧩 **Mixto (Países Bajos):** nació por capas (ayuda urgente de 1947 → pensión pública de 1957, más planes de empresa). Cobran ~96 % del sueldo neto, pero los grandes fondos pasaron más de diez años sin subirlas. Primero cuesta dinero.
  - 🐷 **Capitalización (Chile):** impuesta por decreto en 1980 (los militares conservaron el suyo). Costó al Estado un 5,7 % del PIB al año hasta 2004; reformada en 2025. Al principio **empeora** el déficit (~3 puntos a los 12 años). De 30 países que privatizaron, 18 dieron marcha atrás en 2018.
- Antes de aprobar ves cómo cambian gasto, deuda, recortes, pobreza y tu pensión. El cambio llega en 20-42 años; quien ya está jubilado conserva su pensión.
- **Ánimo:** sin problema a la vista, 4 puntos más de enfado en cada grupo; en la mesa de crisis, la mitad. Con el país rescatado **solo se puede elegir el sueco**. Probabilidad de mala racha: 50 % en el mixto, 60 % en capitalización (supuestos).

### 11.2. Aviso, mesa de crisis e impago
1. ⚠️ **Aviso** «Las pensiones no cuadran»: cuando faltan más de **4,5 puntos del PIB** al año para pagarlas.
2. 🏛️ **Mesa de crisis** (el juego se para): si faltan más de **6 puntos con deuda > 130 %** (una sola vez), con **rescate** (como mucho cada 12 años) o con **quiebra** (siempre). Opciones: ✂️ recortar todas las pensiones un 8 %, 🧾 subir cotizaciones e impuestos, cambiar de modelo, o aguantar (no con quiebra). Cada una dice cómo deja las cuentas en 4 y en 30 años.
3. 💥 **Impago:** tras una quiebra se cobra el **75 % de cada pensión** el primer año (también la tuya y la de la abuela) y 5 puntos más cada año hasta el 100 % a los cinco años. Referencia: Grecia (recortes del 15 % al 40 %, permanentes).

---

## 12. El mundo exterior

- **5 indicadores globales** con proceso aleatorio y choques: petróleo y gas, alimentos, comercio mundial, cadenas de suministro y tipos del BCE (regla de Taylor con 1 año de retraso).
- **Inflación** = 2 % + traspaso de cada indicador × la **dependencia** de España + pequeño componente interno. La deuda nueva cuesta tipo del BCE × dependencia de tipos + prima de riesgo.
- **5 escudos** (dependencias de energía, alimentos, comercio, suministro y tipos), de 0,4 a 1,6, empiezan en 1,0. Los mueven los temas de «Escudos exteriores». Reducir dependencia cuesta ahora y protege después.
- **8 choques mundiales** (0-2 por ronda) y **8 imprevistos en España** (50 % por ronda): Anexo C.
- Pestaña Mundo: noticias, escudos, de dónde viene la inflación y **quién la paga** (pensionistas, trabajadores). Gráfico «Inflación y pensiones».

---

## 13. El periódico: «El Diario de 20XX»

- Cada noticia tiene 4 o 5 titulares distintos, que no se repiten hasta agotarlos. Si el mismo tema ya abrió el periódico anterior y otro es al menos la mitad de grande, abre el otro.
- Titular principal (el cambio más grande), recuadro **«Por qué ha pasado»** con las 2-3 causas mayores en frases cortas con cifras, titulares secundarios, choques mundiales, imprevistos, sorpresas descubiertas, leyes anuladas por los tribunales, resultado de tus inversiones y de tus apuestas de empresa.
- **Causas contrafactuales reales:** se calculan repitiendo la partida sin cada decisión. Si en una crisis las leyes se mezclan y el reparto no cuadra (lo no explicado es más del triple del cambio y de la mayor causa), se enseñan **solo las causas que van en la misma dirección, sin cifra**, y se añade «varias cosas a la vez». Nunca cifras absurdas como «Tendencia de fondo −77».
- **La cosecha:** «🌱 Tu decisión de 2031 da fruto: …».

---

## 14. Balance de tus propuestas

- Cuando vence el plazo de una propuesta (y de nuevo a los 8 y 16 años si sus efectos siguen creciendo) sale **«📋 Balance de tu propuesta»**. Se archivan en «Mis propuestas».
- Efecto real = diferencia con la misma partida **sin esa propuesta** (incluye ejecución, efectos ocultos e imprevistos).
- **Tabla de 4 columnas:** efecto · **Previsto** (en gris) · **Real** (verde 👍 si es bueno, rojo 👎 si es malo) · **¿Se cumplió?** («Mejor de lo previsto», «Peor de lo previsto», «Como se preveía» o «No se había previsto»). Compara con la promesa: una cifra roja puede ser «Mejor de lo previsto». Una línea debajo explica los colores.
- Cifras absolutas con su unidad (M€, parados, niños, € al mes), nunca un porcentaje suelto.
- **Sello** animado: ✅ CUMPLIDO · ❌ POR DEBAJO · 🚀 SUPERADO.

---

## 15. Viviendas

- Punto de partida real: **27,1 millones** de viviendas, **19,6 millones** habitadas (2025), **341.000** turísticas, **92.000** terminadas al año y **750.000** de déficit.
- Casas para vivir = todas − vacías y segundas − turísticas − las que salen del alquiler. Casas que faltan = hogares que necesitan casa − casas para vivir.
- **Suben:** obra nueva (más cuando faltan casas, menos con mucho paro), vacías que se ocupan, parque público, más suelo, expropiación de uso, plan joven, barra «Vivienda» (~170.000 € por casa pública, supuesto).
- **Bajan:** casas viejas (0,1 %-0,22 % al año, cada vez más), pisos turísticos (+1,5 % al año), topes al alquiler.
- **Consecuencia:** por cada 500.000 casas que faltan por encima de un millón, el ánimo joven tiende a −2 y nacen 0,015 hijos menos por mujer. Hacia 2060 suelen sobrar casas porque baja la población.
- Tarjeta «🏠 Viviendas» en País, curva en Gráficos, alertas y titulares.

---

## 16. Tu jubilación (columna derecha)

- **Antes de jubilarte:** previsión de **todo lo que cobrarás** (pensión × 14 pagas × años), edad y año de jubilación, pensión mensual en euros de hoy, tasa de sustitución, y comparación con «sin hacer nada».
- **Al jubilarte:** el contador empieza en **0 €** y sube cada año con lo cobrado de verdad (nunca baja). Debajo, en pequeño: «Al final, unos 522.000 € si vives hasta los 92». «Sin hacer nada» compara con lo que llevarías cobrado ese mismo año. Al votar ya jubilado se enseña lo que te queda por cobrar.
- Los números cuentan hacia arriba o abajo, sale un «+12.000 €» flotante y saltan monedas.

---

## 17. Mi vida (pestaña 👛)

### 17.1. Organización
- **Una sola página con scroll** (sin botones de sección tipo «Casa», «Familia»…), con una **barra fija** que siempre muestra **«Te quedan … €»**.
- Debajo de la nómina, el **resumen de tus negocios**.
- Las opciones van **de menor a mayor** (la mejor después de la peor).
- Lo que eliges **se aparta el mismo día** (una caída de la bolsa no te arruina con dinero ya gastado) y todo lo comprado empieza al año siguiente. Se puede deshacer antes de votar la última consulta.

### 17.2. Estudios y trabajo
- A partir de los 16: **Bachillerato** (78 % del sueldo medio, INE), **FP superior** (100 %) o **carrera** (136 %; el reparto entre FP y carrera es estimado).
- **Trabajo:** empresa (riesgo de paro según estudios y edad; paro al 60 % del sueldo), **funcionario por oposición** (1-3 años sin sueldo si es lo primero, 2 más con recortes; extra de sueldo de −2 % con carrera a +15 % con Bachillerato; sin paro) o **autónomo** (suerte del negocio del 60 % al 160 %, tarda 8 años en verse; pensión baja). Se puede cambiar una vez por ronda o volver a estudiar cobrando medio sueldo.
- Sueldo = sueldo medio del país en la partida × curva por edad (INE, EPA 2024) × estudios.

### 17.3. Nómina
- Reglas de 2026: **IRPF** con tramos (19-24-30-37-45-47 %), mínimo personal y reducción por trabajo (Agencia Tributaria); cotización del trabajador 6,35 % + MEI; tabla de autónomos por ingresos con base mínima (Seguridad Social). Los tramos suben con los sueldos.
- Arriba: **lo que cuestas a la empresa** (bruto + 29,9 % + 1,45 % de accidentes + MEI; baja 1 punto con «Bajar las cotizaciones»). Abajo: de cada 100 € que paga la empresa, cuántos te llegan (p. ej. 54 €). Simplificación: el funcionario cotiza igual que en empresa.
- Qué votos te suben o bajan el sueldo (~20 propuestas directas: IRPF, tipo único, MEI, SMI, recortes, renta básica, cotizaciones…) y la barra de impuestos.
- Lo ganado y pagado en toda tu vida, y gráfico de tu vida laboral.
- **Declaración de la renta anual:** trabajo, alquileres, ahorro (19-30 %), mínimo por hijos. Si eres autónomo o alquilas pisos puedes **ocultar una parte** con riesgo de **inspección** (sube con más inspectores y factura electrónica, baja con menos controles; la amnistía borra lo ocultado).

### 17.4. Gastos y casa
- **Día a día:** 9.390 € al año por persona (INE 2025 sin vivienda), con ritmo **austero (×0,75), normal o con caprichos (×1,35)**. Sube con los sueldos.
- **Casa:** con tus padres, habitación, o piso de 60 o 90 m², alquilado (15,3 €/m² al mes, Idealista 2026) o comprado (2.823 €/m²). **Hipoteca** al 3,03 % a **25 años** (menos si tienes más de 50), 20 % de entrada y 10 % de gastos; la cuota no puede pasar del 35 % del sueldo. Se ven los **meses** («602 €/mes durante 300 meses», «Te quedan 264 meses»). Se puede **comprar de golpe** (precio + 10 %) o **pagar de una vez la hipoteca**.
- **En pareja:** en piso propio o alquilado entero se cuenta tu mitad (también de los hijos).
- **Hijos según la casa:** ninguno con tus padres o en habitación, 1 en 60 m², hasta 3 en 90 m², hasta los 45 años. 300 € al mes por hijo (tu mitad; Save the Children).
- **Deudas:** 7 % de interés y ritmo austero obligado. Con más de 10.000 € vendes pisos y empresa antes que tu casa, y luego la casa o te mudas; la familia tapa lo que pase de 20.000 €.
- **Bienestar** (0-100): casa, hijos, tranquilidad. No cuenta para la nota.

### 17.5. Más formas de gastar
- **Curso** (+5 % de sueldo) y **placas solares**.
- **Hijos:** pagarles la carrera fuera o la entrada de su casa (20.000 € cada una, tu mitad).
- **Cuidados:** tus padres los necesitan 3-6 años cuando tienes ~50-60; tú, desde los 83-88. Si hay plaza pública (según la cobertura de la partida) pagas el 30 % (40 % con copago); si no, residencia a 2.153 €/mes o cuidas tú y **ganas un 10 % menos**.
- **Pisos para alquilar:** hasta 3; los topes y la falta de casas cambian lo que cobras.
- **Coche** de gasolina o eléctrico; su gasto sigue a la energía, el petróleo y la rebaja de carburantes.
- **Seguro médico privado:** 74 €/mes, más caro con la edad; quita casi todo el malestar de una sanidad pública peor.
- **Servicio doméstico** por horas o a jornada completa (sigue al SMI).

### 17.6. Inversiones (datos reales, ya quitada la inflación)
- Eliges **cuánto** metes; ves lo invertido, lo que vale y lo que ganas o pierdes; botones **🚪 «Salir de la inversión»** y **✂️ «Sacar la mitad»** (el dinero vuelve ese día). Cada año: cuánto subió o bajó, total, y qué sería hoy de 1.000 €. También en el periódico.
- **Letras del Tesoro** ~1 %, **deuda de España** ~2,6 %, **Ibex 35** ~4,9 % (España 1976-2025) y **S&P 500** ~6,6 % (EE. UU. 1900-2025), según el anuario de UBS 2026, con vaivén anual aproximado y topes parecidos a los peores y mejores años reales; sin tipo de cambio.
- **Bitcoin:** supuesto de rentabilidad media nula a largo plazo, con años de −73 % a +270 %.
- **La deuda de España depende de tus votos:** si sube el interés que paga el país, los bonos bajan ese año y luego rinden más.

### 17.7. Negocio y empresa
- **Autónomo:** en el mismo turno puedes hacerte autónomo, **montarlo todo de una vez** (web y herramientas +6 % y local +10 %: 26.000 €), **contratar 1, 2 o 3 personas a la vez** (19.000 € de sueldo + cotizaciones cada una, ~2.215 €/mes en 2035; despedirlas juntas) e invertir. Lo que deja cada empleado depende del negocio y del país: se puede perder dinero.
- **Negocio con cualquier trabajo** (también funcionario o jubilado): **tienda por internet** 10.000 €, **bar** 40.000 €, **taller** 120.000 € de hoy. Lo lleva un encargado, te paga un 2 % de su valor al año y crece 3 puntos menos.
- **🙋 Unirte a tu negocio:** dejas tu trabajo, pasas a autónomo, el negocio **crece 3 puntos más** al año y empiezas con clientela. Antes de decidir se compara **tu nómina actual con la posible**.
- **Invertir en tu empresa** siempre, con cualquier trabajo o jubilado, varias veces por ronda o todo lo que queda. Crecer cuesta más cuanto mayor es la empresa.
- **Niveles:** taller → pyme → mediana (1 M€) → grande (5 M€) → magnate (25 M€) → 🦄 milmillonario (1.000 M€) → 🌐 gigante mundial (10.000 M€) → 👑 número 1 de España (125.200 M€, Amancio Ortega) → 🚀 número 1 del mundo (880.000 M€, fortuna de Elon Musk según Forbes en euros). Suben con los sueldos. La pantalla dice por cuánto te falta multiplicar.
- **Apuestas** (una cada vez, te juegas la empresa entera, se sabe a los 3 años):

| Apuesta | Valor mínimo | Sale mal | Sale bien |
|---|---|---|---|
| 🌍 Salir a otros países | 300.000 € | 45 %: pierdes la mitad | ×2 (40 %) o ×3,5 (15 %) |
| 🤖 Robots e IA | 1 M€ | 50 %: pierdes el 80 % | ×3 (30 %) o ×10 (20 %) |
| 🚀 Cohetes | 10 M€ | 60 %: pierdes el 90 % | ×5 (20 %), ×20 (17 %) o ×100 (3 %) |

- **Tus votos mueven la suerte** hasta un 25 %: ayudan la ciencia y menos trámites; estorba un paro de más del 11 %. Medido: ~1 de cada 73 vidas «a por todas» llega a número 1 del mundo (1 de cada 21 con mucha ciencia y menos trámites); ~1 de cada 9, a milmillonario. Probabilidades supuestas y más generosas que la realidad. **Ser rico no cambia la nota** ni la economía del país.

### 17.8. Herencias y patrimonio
- Al morir tus padres heredas de 30.000 a 300.000 € en dos veces (supuesto) y pagas **sucesiones** (tarifa estatal del BOE con una rebaja media del 75 %; «grandes fortunas» quita la rebaja y sube un 20 %; el tipo único la elimina). Al final, tus hijos pagan lo mismo por lo que dejas.
- **Patrimonio:** 1 % al año de lo que pase de 3,7 M€; 3 % con «grandes fortunas»; nada con el tipo único.

---

## 18. La familia García (pestaña 💬)

- Chat de grupo «Familia 👵👨👧» con mensajes de plantillas según lo que más les afecta, y reacciones a dilemas, crisis e impagos (ejemplos en el Anexo F). Cada personaje tiene su propio humor: Carmen sigue al ánimo de los pensionistas y a la pobreza de los mayores; Javier, al de los trabajadores y al paro; Elena, al de los trabajadores y a la lista de espera sanitaria; Amina, a trabajadores y jóvenes; tú y Nora, al de los jóvenes.
  - 👵 **Abuela Carmen** (1948): jubilada, viuda, pensión mínima. Fallece entre los 88 y 95 años, con despedida respetuosa.
  - 👨‍🔧 **Javier** (1974, padre): autónomo con clientes en la industria.
  - 👩‍⚕️ **Elena** (1977, madre): enfermera en la sanidad pública.
  - **Tú**.
  - 👩🏽‍⚕️ **Amina** (1996, vecina): cuidadora, enfermera en su país; reacciona a inmigración y empleo.
  - **Nora**: niña que nace durante la partida (hija tuya o sobrina de Amina, según la natalidad), voz joven de las últimas décadas.
  - Javier y Elena también mueren de mayores.
- **Tu perfil político (informativo):** compara tus votos con **cinco posiciones** (extrema izquierda, izquierda, centro, derecha, extrema derecha), barra de colores con punto, lista ordenada por coincidencia con porcentaje. Desde 3 temas votados. **No son partidos reales** ni consejo de voto, y no cuenta para la nota.

---

## 19. Clasificación mundial (pestaña 🏆)

- **26 países** (datos de partida en el Anexo G), **9 apartados** y una nota global (media sin pesos): riqueza, paro, deuda, pobreza de mayores, desigualdad, años de vida, hijos por mujer (más puntúa mejor), energía comprada fuera y felicidad.
- Datos de partida reales (último año publicado: FMI/DBnomics para deuda, OCDE para pobreza de mayores, Our World in Data/Banco Mundial para el resto). España parte de ellos y cambia con la partida.
- Los demás países se simulan: envejecen según la ONU, sufren los mismos choques mundiales y toman decisiones al azar con la semilla («Francia recorta las pensiones»).
- Se ve dónde empezaste, dónde estás, dónde estaría España sin tus votos, la lista por apartado y un gráfico de tu puesto año a año. España empieza la **17.ª**; sin votar cae hacia la 23.ª; jugando muy bien, 12.ª-15.ª.
- Brasil, China, India y Marruecos no tienen dato de pobreza de mayores (nota con 8 apartados). No cuenta para la nota.

---

## 20. La nota, las medallas y la pantalla final

### 20.1. Nota de 0 a 100 (50 = la España que no hace nada)
- 🏛️ **El país (50 %)**, el último año: deuda (el fondo cuenta como deuda negativa), recortes forzosos, riqueza por persona, paro, pobreza de mayores, nacimientos y servicios públicos (100 = como hoy).
- 💶 **Tu bolsillo (25 %)**: dos tercios **tu pensión** (lo cobrado en toda la vida; +30 % sobre la referencia = 100) y un tercio **tu sueldo neto medio por año después de pagar la casa**. Se compara con **tu misma vida sin tus votos** (elegir carrera no da puntos por sí solo). En vida usa la previsión; al morir, lo cobrado de verdad.
- 😊 **Felicidad (25 %)**: ánimo medio de los tres grupos en **toda** la partida.
- Durante la partida, la nota y sus partes siempre a la vista; antes de votar, cuántos puntos ganas o pierdes.

### 20.2. Medallas y récord
- 🥉 bronce 56 · 🥈 plata 64 · 🥇 oro 72 · 💎 diamante 80 (y ningún grupo peor que sin hacer nada). **Para plata u oro, ninguna parte puede bajar de 50** (no vale contentar a todos a base de deuda).
- Récord en puntos, por año de nacimiento y por modo (completa/corta).

### 20.3. Pantalla final
- Medalla con lluvia de emojis, nota y desglose de cada parte con su peso.
- **🧭 Tu posición política** arriba, en grande y con su color (si hay empate, las dos; con menos de 3 votos, «Sin posición clara»), tu personaje en la barra izquierda-derecha, el % de cada posición y cuántas propuestas de cada lado votaste.
- Total cobrado frente a «sin hacer nada», las **3 decisiones que más ayudaron y las 3 que más perjudicaron** (incluidos dilemas y presupuesto).
- **🧵 Tu historia:** hasta 12 momentos en orden (inicio, gran reforma, crisis, recortes forzosos, fondo de ahorro, jubilación con su pensión, decisiones clave en verde o rojo, imprevistos, despedida).
- **Carta de tu yo de mayor** que cambia según lo que descuidaste. Ejemplos: «Vivimos contentos y cobré bien, pero la factura se la dejo a los que vienen detrás» (mucha deuda); «El país, su gente y mi pensión acabaron peor que si no hubiera hecho nada» (todo por debajo de la referencia).
- Cómo recibiste y cómo dejas el país en la clasificación, apartado por apartado.
- Herencia que dejas a tus hijos, logros y récord.

### 20.4. Logros
Ver Anexo E. Aviso en cuanto se consiguen.

---

## 21. Rigor y fuentes

- Sección **«Fuentes»** dentro del juego con todas las referencias (Anexo H y los enlaces de cada propuesta en el Anexo A) y la explicación de que las previsiones oficiales (Gobierno, AIReF, Banco de España, Fedea) no coinciden y el juego usa un escenario intermedio.
- Las 94 propuestas tienen ficha real: se quedó corto 28 · mixto 27 · como se esperaba 17 · en marcha 8 · sin caso evaluado 7 · mejor de lo esperado 4 · costó más 3. Cuando lo que pasó no coincidió con lo previsto, el efecto en el juego se corrige.
- Cifras contrastadas clave: índice de revalorización (AIReF, 2,7 pts del PIB en 2050), factor de sostenibilidad (0,85), toda la vida laboral (−10 % de pensión nueva), bajar 1 punto de cotizaciones (+0,2 % de empleo), 37,5 horas (−1,2 % PIB, +1,1 de paro), 32 horas (−4,2 % PIB), SMI (+0,2 de paro), pensión mínima = SMI (0,9 pts), grandes fortunas (0,2 pts), renta básica (gasto 3,8 e impuestos 3 pts), reducir deuda (+0,18 de paro 3 años), subir la edad (jóvenes −3).
- Siempre se distingue **dato real** de **supuesto del juego**.
- Las cartas describen políticas, nunca ataques a colectivos; mismo trato para los dos extremos.

---

## 22. Sensación de juego (game feel)

- Sonidos sintetizados con Web Audio (sin archivos; se quitan con 🔊 o en Ajustes): fanfarria, papeleta, monedas, tic-tac, sellos.
- Contadores animados, «+12.000 €» flotantes, monedas que saltan, papeleta que vuela a la urna, viaje en el tiempo, periódico que entra girando, pantalla que tiembla en crisis, sellos en balances, avisos de logros, barra de progreso hacia la medalla, lluvia de emojis al final, casitas 🏠 que aparecen con la barra de vivienda, la pirámide que se anima.

---

## 23. Equilibrio de referencia (para comprobar que el juego sigue siendo justo)

Notas medidas con el motor actual, con votantes automáticos. Son orientativas: dependen de la semilla.

| Forma de jugar | Nota |
|---|---|
| Propuestas moderadas, cuidando las cuentas con impuestos | ~74 |
| Propuestas moderadas, sin tocar el presupuesto | ~72 |
| Izquierda moderada, cuidando las cuentas | ~56 |
| Izquierda | ~51 |
| No hacer nada | 50 (es la referencia) |

- **Gana quien mezcla.** Ninguna estrategia pura domina. La derecha saca 60-65 en el país pero poco en bolsillo y felicidad; la izquierda, al revés.
- **Deuda 0 es posible** (impuestos +15 %, administración −20 %: entre 2041 y 2056). **Paro 0 no** (suelo del 2,5 %; lo mejor visto, 2,9 %).
- Si un cambio mueve estas notas más de unos puntos, hay que revisarlo y documentarlo.

---

## 24. Cómo probarlo

- Jugar partidas automáticas completas (hasta la muerte del personaje) revisando todas las pestañas, las burbujas y la pantalla final, sin errores en la consola.
- Probar los casos extremos: un grupo con el ánimo a cero, rescate, quiebra, impago, deuda cero y fondo de ahorro, gran reforma con los cuatro modelos, partida corta, autónomo con una empresa enorme, deudas personales y una partida guardada de antes de un cambio.
- **Pruebas del motor:** `node test/motor.js` (16 comprobaciones, unos segundos) tiene que decir «Todo bien» después de cada cambio.
- Comprobar que las barras al mínimo, al máximo o con los impuestos altos no dan una partida perfecta ni una población contenta.
- Medir el equilibrio por estilos de voto en varias semillas después de cada cambio del motor (tabla del §23).
- Al probar, no borrar la partida guardada de quien juega.
- Anotar cada decisión y supuesto en el registro de decisiones.

---

## 25. Limitaciones conocidas y mejoras posibles

- La pirámide inicial es una curva aproximada a la del INE, no la serie exacta por edad. La población en 2076 sale algo baja (~51,5 M frente a 53 del INE) y el pico de gasto en pensiones algo tardío (~17 % hacia 2055).
- No aparecen partidos reales: solo cinco posiciones genéricas.
- El tamaño de muchos efectos (sobre todo en el ánimo) es un supuesto del juego: las fuentes suelen dar la dirección, no la cifra para España.
- Las fuentes del tema «¿cómo bajamos el paro?» se han leído en resúmenes, no enteras.
- No se ha probado con un lector de pantalla real (NVDA, VoiceOver).
- Ideas no hechas: comparar dos vidas en el mismo país, que suban los alquileres en los pueblos vecinos sin tope, y revisar cuánto acorta la vida recortar la sanidad.

---

# ANEXOS

## Anexo A. Catálogo completo: 25 temas y 94 propuestas

Cada propuesta indica: familia, qué es, origen, tipo de ejecución, **efectos en el modelo** (cuánto, desde cuándo y cuánto tarda en llegar al máximo; si no se dice, son permanentes), ánimo inmediato de los tres grupos (👴 pensionistas, 💼 trabajadores, 🎒 jóvenes), etiquetas de la tarjeta (con ▲▼ antes de calcular su cifra), a favor y en contra, sorpresas ocultas, qué pasó en la vida real, lo que no se contó y enlaces. «pts PIB» = puntos de porcentaje del PIB. Los tamaños son aproximaciones educativas: la dirección sale de estudios; el tamaño exacto, muchas veces, es un supuesto del juego.

### Cotizaciones e impuestos · ¿cómo pagamos las pensiones?
«No tocar»: El déficit sigue subiendo.

- **Impuesto alto a grandes fortunas y herencias** — ⏪🔴 Extrema izquierda. Tipos muy altos a patrimonios y herencias grandes.
  - Qué es: Quien tiene un patrimonio de muchos millones paga cada año un porcentaje alto, y las herencias grandes tributan más. Una familia con piso y ahorros normales no paga.
  - Origen: España, impuesto temporal de solidaridad (2022). Ejecución: normativa (se cumple casi entera).
  - Efectos: impuestos +0,2 pts PIB de ingresos (empieza 1 año después, al máximo en 2 años); productividad −0,5 % (empieza 1 año después, al máximo en 4 años). Ánimo inmediato 👴 +1 · 💼 +1 · 🎒 +2.
  - Etiquetas: ▲ Ingresos, ▼ Inversión.
  - 👍 Recauda de quien más tiene sin tocar a los trabajadores. 👎 Los patrimonios se pueden mover a otros países.
  - Sorpresas posibles: Parte del patrimonio se va fuera y se recauda menos (malo; 70 % de probabilidad; tarda 2 años; impuestos −0,09 pts PIB de ingresos).
  - En la vida real: *Se quedó corto* (España, 2023). Se esperaba o se buscaba: Recaudar unos 1.500 M€ al año. Pasó: 623 M€ el primer año, el 40 %. En 2024 bajó a 38 M€, porque las comunidades recuperaron su impuesto de patrimonio. En el juego: Más probable que recaude menos.
  - Lo que no se contó: (medido) Los muy ricos de Madrid, donde no se pagaba, crecieron un 7,5 %; en el resto bajaron cerca de un 2 %. Según el estudio, pesó más el cambio de domicilio en el papel que la mudanza de verdad.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2022-22128> <https://www.elindependiente.com/economia/2023/09/20/el-impuesto-a-las-grandes-fortunas-recauda-623-millones-un-40-de-lo-previsto/amp/> <https://elderecho.com/la-recaudacion-del-impuesto-a-grandes-fortunas-cae-casi-un-95-en-2024> <https://www.aeaweb.org/doi/10.1257/app.20220615> <https://www.cesifo.org/DocDL/cesifo1_wp11048.pdf>
- **Acelerar el destope** — 🔴 Izquierda. Cotizar por todo el sueldo, sin tope máximo.
  - Qué es: Hoy se cotiza hasta un tope de unos 5.100 € al mes. Con el destope, por todo el sueldo. Quien gana 90.000 € pagaría unos 1.400 € más al año.
  - Origen: En vigor de forma gradual en España (RDL 2/2023). Ejecución: normativa (se cumple casi entera).
  - Efectos: cotizaciones +0,3 pts PIB (al máximo en 2 años); paro +0,15 pts (empieza 1 año después, al máximo en 2 años); pensión máxima +3 % (empieza 2 años después, al máximo en 6 años). Ánimo inmediato 👴 0 · 💼 −2 · 🎒 0.
  - Etiquetas: ▲ Ingresos, ▼ Sueldos altos.
  - 👍 Ingresos rápidos y fáciles de recaudar. 👎 Encarece contratar perfiles cualificados.
  - Sorpresas posibles: Algunos sueldos altos pasan a cobrar en especie (malo; 40 % de probabilidad; tarda 2 años; economía sumergida +0,6 pts PIB).
  - En la vida real: *En marcha* (España, 2024-2050). Se esperaba o se buscaba: Subir la base máxima cada año con los precios y 1,2 puntos más, hasta 2050. Pasó: Acaba de empezar: aún no hay resultado.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido. El aviso de la tarjeta es una suposición del juego.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2023-6967> <https://boe.es/buscar/act.php?id=BOE-A-2023-6967>
- **Viudedad y no contributivas con impuestos** — 🟣 Transversal. El Estado paga estas pensiones, no las cotizaciones.
  - Qué es: Las pensiones que no salen de lo cotizado (viudedad, no contributivas) pasan a pagarse con impuestos generales. La Seguridad Social cuadra mejor, pero el gasto total no cambia.
  - Origen: Recomendación del Pacto de Toledo. Ejecución: normativa (se cumple casi entera).
  - Efectos: cotizaciones +0,6 pts PIB; gasto público +0,6 pts PIB.
  - Etiquetas: ▲ Seg. Social, ▲ Deuda.
  - 👍 Cuentas más claras: cada cosa con su dinero. 👎 No ahorra nada: el agujero pasa al Estado.
  - En la vida real: *Mixto* (España, 2025). Se esperaba o se buscaba: Que la Seguridad Social cuadre al pagar el Estado lo que no es contributivo. Pasó: El déficit bajó al 0,4 % del PIB, el menor desde 2011, pero con 52.990 M€ del Estado: el gasto total no cambia. En el juego: Igual: cuadra una caja y carga la otra.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.congreso.es/> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/Paginas/2026/310326-seguridad-social-deficit-pib.aspx>
- **Bajar las cotizaciones 1 punto** — 🔵 Derecha. Contratar sale más barato a las empresas.
  - Qué es: La empresa paga un punto menos por cada nómina. Por un sueldo de 2.000 € al mes, ahorra unos 280 € al año.
  - Origen: Propuesta recurrente de la patronal (CEOE). Ejecución: normativa (se cumple casi entera).
  - Efectos: cotizaciones −0,4 pts PIB; paro −0,25 pts (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 −1 · 💼 +2 · 🎒 +2.
  - Etiquetas: ▼ Paro, ▼ Ingresos.
  - 👍 Abarata crear empleo, sobre todo con paro alto. 👎 Entra menos dinero para pagar pensiones.
  - Sorpresas posibles: Parte de la rebaja va a beneficios, no a empleo (malo; 60 % de probabilidad; tarda 2 años; paro +0,1 pts) · Aflora empleo sumergido por la rebaja (bueno; 40 % de probabilidad; tarda 2 años; economía sumergida −0,5 pts PIB) · Las empresas que más ahorran suben sueldos a toda la plantilla (bueno; 40 % de probabilidad; tarda 2 años; ánimo de trabajadores (tendencia) +1).
  - En la vida real: *Mixto* (España, tarifa plana de 2014). Se esperaba o se buscaba: Crear empleo fijo. Pasó: 161.497 personas la usaron en 9 meses, pero los expertos avisan de que muchas habrían sido contratadas igual. En el juego: Más probable que no cree tanto empleo.
  - Lo que no se contó: (medido) Suecia bajó las cotizaciones solo a los jóvenes. Las empresas que más se ahorraron crecieron y subieron el sueldo a toda la plantilla, no solo a ellos.
  - Fuentes: <https://www.ceoe.es/> <https://www.inclusion.gob.es/en/w/161.497-personas-se-han-beneficiado-de-la-tarifa-plana-de-100-euros-para-la-contratacion-indefinida> <https://revistas.cef.udima.es/index.php/rtss/article/view/2986> <https://cepr.org/article/effects-employer-payroll-tax-cuts>
- **IRPF de tipo único y sin sucesiones** — 🔵⏩ Extrema derecha. Mismo porcentaje para todos y sin impuesto de herencias.
  - Qué es: Todo el mundo paga el mismo porcentaje de su renta, ganando poco o mucho, y desaparecen los impuestos de patrimonio y sucesiones.
  - Origen: Programas de extrema derecha; tipo único en Estonia. Ejecución: normativa (se cumple casi entera).
  - Efectos: impuestos −0,6 pts PIB de ingresos (empieza 1 año después, al máximo en 2 años); productividad +0,1 % (empieza 1 año después, al máximo en 5 años); desigualdad (Gini) +0,015 (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 −1 · 💼 +3 · 🎒 +1.
  - Etiquetas: ▼ Impuestos, ▲ Desigualdad.
  - 👍 Sencillo; en Rusia hizo que se declarara más. 👎 Quien gana más paga menos proporcionalmente; recauda menos.
  - Sorpresas posibles: Más gente declara lo que gana: baja el fraude (bueno; 50 % de probabilidad; tarda 1 año; economía sumergida −0,6 pts PIB) · Se reparten más dividendos, pero no se invierte más (malo; 50 % de probabilidad; tarda 2 años; desigualdad (Gini) +0,004).
  - En la vida real: *Mixto* (Rusia, 2001). Se esperaba o se buscaba: Más trabajo, más inversión y más recaudación. Pasó: El IRPF recaudó un 26 % más al año siguiente, pero el FMI lo atribuye a que se declaró más, no a que se trabajara más. En el juego: Menos crecimiento; ahora puede aflorar dinero oculto.
  - Lo que no se contó: (medido) Francia puso en 2018 un tipo único a los dividendos: se repartieron un 15,3 % más, y los autores no esperan más inversión.
  - Fuentes: <https://www.oecd.org/tax/> <https://www.imf.org/external/pubs/ft/wp/2005/wp0516.pdf> <https://halshs.archives-ouvertes.fr/halshs-02515994v1/file/n46-notesIPP-october2019.pdf>

### Pensiones · ¿cómo suben las pensiones cada año?
«No tocar»: Siguen subiendo con el IPC.

- **Pensión mínima igual al SMI** — ⏪🔴 Extrema izquierda. Nadie cobra menos que el salario mínimo.
  - Qué es: Las pensiones más bajas suben hasta el salario mínimo: unos 1.200 € en 14 pagas. Afecta a uno de cada cuatro pensionistas.
  - Origen: Reivindicación de partidos de extrema izquierda y movimientos de pensionistas. Ejecución: normativa (se cumple casi entera).
  - Efectos: pensión mínima +38 % (al máximo en 3 años); ánimo de pensionistas (tendencia) +3 (al máximo en 3 años). Ánimo inmediato 👴 +6 · 💼 −1 · 🎒 0.
  - Etiquetas: ▲ Mínimas, ▲ Gasto.
  - 👍 Saca de la pobreza a muchos mayores. 👎 Muy caro y quita incentivo a cotizar.
  - Sorpresas posibles: Muchos autónomos cotizan lo mínimo: total, cobrarán igual (malo; 40 % de probabilidad; tarda 3 años; cotizaciones −0,12 pts PIB).
  - En la vida real: *Sin caso evaluado*. Pasó: No hemos encontrado un país que haya igualado la pensión mínima y el salario mínimo con una evaluación.
  - Lo que no se contó: (solo indicios) Un trabajo universitario sobre España apunta que asegurar una pensión mínima quita al autónomo motivos para cotizar más. Es una prueba débil.
  - Fuentes: <https://www.seg-social.es/> <https://diposit.ub.edu/dspace/handle/2445/167038>
- **Acelerar la subida de las mínimas** — 🔴 Izquierda. Llevarlas antes al 75 % del umbral de pobreza.
  - Qué es: Las pensiones mínimas y no contributivas suben más deprisa que el resto. Una mínima de 900 € pasaría a unos 1.030 €.
  - Origen: Senda de convergencia en vigor en España hasta 2027. Ejecución: normativa (se cumple casi entera).
  - Efectos: pensión mínima +15 % (al máximo en 2 años); ánimo de pensionistas (tendencia) +1,5 (al máximo en 2 años). Ánimo inmediato 👴 +3 · 💼 0 · 🎒 0.
  - Etiquetas: ▲ Mínimas, ▲ Gasto.
  - 👍 Baja la pobreza en la vejez. 👎 Cuesta dinero y no premia lo cotizado.
  - Sorpresas posibles: Algunos autónomos cotizan lo mínimo: total, cobrarán parecido (malo; 35 % de probabilidad; tarda 3 años; cotizaciones −0,05 pts PIB).
  - En la vida real: *Mixto* (Portugal, complemento para mayores). Se esperaba o se buscaba: Reducir la pobreza de los mayores. Pasó: Pasó de 140.000 a 245.500 beneficiarios entre 2024 y 2026. No hemos encontrado cuánto bajó la pobreza.
  - Lo que no se contó: (solo indicios) Un trabajo universitario sobre España apunta que asegurar una pensión mínima quita al autónomo motivos para cotizar más. Es una prueba débil.
  - Fuentes: <https://www.seg-social.es/> <https://portugal.gov.pt/gc25/comunicacao/comunicados/csi-chega-a-mais-100-mil-idosos-em-pouco-mais-de-dois-anos> <https://diposit.ub.edu/dspace/handle/2445/167038>
- **Índice de revalorización** — 🔵 Derecha. Suben según las cuentas del sistema, mínimo 0,25 %.
  - Qué es: Si el sistema tiene déficit, las pensiones suben solo un 0,25 % aunque los precios suban más. Con inflación del 3 %, una pensión de 1.500 € pierde 41 € al mes de poder de compra.
  - Origen: España, Ley 23/2013 (aplicada 2014-2017, derogada). Ejecución: normativa (se cumple casi entera).
  - Efectos: revalorización por índice (mín. 0,25 %) activa; ánimo de pensionistas (tendencia) −3 (al máximo en 2 años). Ánimo inmediato 👴 −6 · 💼 0 · 🎒 +1.
  - Etiquetas: ▼ Déficit, ▼ Poder de compra.
  - 👍 Ajusta solo el gasto a lo que hay. 👎 Los pensionistas pierden poder de compra con la inflación.
  - Sorpresas posibles: Los más mayores se empobrecen poco a poco (malo; 60 % de probabilidad; tarda 5 años; pobreza de mayores +0,4 pts).
  - En la vida real: *Se quedó corto* (España, 2014-2017). Se esperaba o se buscaba: Ahorrar 574 M€ en 2014 y más de 1.000 M€ en 2017. Pasó: Las pensiones subieron un 0,25 % al año y perdieron poder de compra en 2016 y 2017. Tras las protestas de 2018 hubo subidas extra y luego se derogó. En el juego: Igual: fuerte enfado de los mayores.
  - Lo que no se contó: (solo indicios) El recorte se nota más cuantos más años pasan. En los países ricos ya son pobres el 16,6 % de los mayores de 76 años, frente al 11,4 % de toda la población.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2013-13617> <https://www.ultimahora.es/noticias/nacional/2014/05/02/123225/gobierno-preve-subir-pensiones-anual-hasta-2017.html> <https://www.eldebate.com/economia/20260728/sanchez-vuelve-atribuir-rajoy-congelacion-pensiones-aprobo-zapatero_444526_amp.html> <https://www.oecd.org/en/publications/pensions-at-a-glance-2023_678055dd-en/full-report/component-5.html>

### Pensiones · ¿a qué edad nos jubilamos?
«No tocar»: 67 años, como ahora.

- **Jubilación a los 65 con el 100 %** — ⏪🔴 Extrema izquierda. Volver a los 65 años sin recortes.
  - Qué es: Todo el mundo podría jubilarse a los 65 con la pensión entera. Más años cobrando y menos años cotizando.
  - Origen: Programas de partidos de extrema izquierda. Ejecución: normativa (se cumple casi entera).
  - Efectos: edad legal de jubilación −2 años (al máximo en 2 años). Ánimo inmediato 👴 +1 · 💼 +7 · 🎒 +1.
  - Etiquetas: ▲ Ánimo, ▲ Gasto.
  - 👍 Descanso antes, sobre todo en trabajos duros. 👎 Muchos más pensionistas y menos cotizantes.
  - Sorpresas posibles: Más mujeres se quedan en la pensión mínima (malo; 50 % de probabilidad; tarda 4 años; pobreza de mayores +0,3 pts).
  - En la vida real: *Como se esperaba* (Polonia, 2017). Se esperaba o se buscaba: Un coste de 10.000 millones de zlotys en 2018, un 0,5 % del PIB. Pasó: Casi todas las personas que podían jubilarse antes lo hicieron. En el juego: Igual: casi todo el mundo se jubila antes.
  - Lo que no se contó: (solo indicios) Polonia volvió a bajar la edad en 2017. La OCDE calcula que las mujeres, que se jubilan a los 60, cobrarán el 31,8 % de su sueldo; los hombres, a los 65, el 40,6 %. Avisó de que habrá más mayores pobres.
  - Fuentes: <https://www.seg-social.es/> <https://link.springer.com/chapter/10.1007/978-3-030-40985-2_28> <https://wol.iza.org/news/poland-bucks-european-trend-by-lowering-its-retirement-age> <https://www.oecd.org/en/publications/pensions-at-a-glance-2025-country-notes_8a53ef12-en/poland_33765ee7-en.html> <https://www.oecd.org/en/publications/oecd-economic-surveys-poland-2018_eco_surveys-pol-2018-en/full-report/component-3.html>
- **Anticipada sin recorte con carrera larga** — 🔴 Izquierda. Quien cotizó 44 años se jubila antes sin perder.
  - Qué es: Quien empezó a trabajar muy joven y lleva 44 años cotizados puede jubilarse antes sin recorte.
  - Origen: Alemania, «Rente mit 63» (2014). Ejecución: normativa (se cumple casi entera).
  - Efectos: edad real de jubilación −0,6 años (al máximo en 2 años). Ánimo inmediato 👴 +1 · 💼 +4 · 🎒 0.
  - Etiquetas: ▲ Ánimo, ▼ Trabajadores.
  - 👍 Premia a quien empezó a trabajar muy joven. 👎 Se van antes trabajadores con experiencia.
  - Sorpresas posibles: Se jubilan antes más trabajadores cualificados de lo previsto (malo; 50 % de probabilidad; tarda 2 años; actividad de mayores de 55 −1 pts).
  - En la vida real: *Mixto* (Alemania, 2014). Se esperaba o se buscaba: Entre 200.000 y 240.000 jubilados el primer año, de gente con trabajos duros. Pasó: 206.000 solicitudes. Una parte considerable venía de trabajos poco exigentes. En el juego: Igual: puede salir gente cualificada.
  - Lo que no se contó: (medido) Se vendió para quien tenía trabajos duros, y una parte considerable de quienes la pidieron venía de trabajos poco exigentes.
  - Fuentes: <https://www.oecd.org/pensions/> <https://dserver.bundestag.de/btd/18/054/1805475.pdf> <https://www.diw.de/de/diw_01.c.928147.de/rente_nach_45_jahren__auch_personen_mit_geringer_arbeitsbelastung_gehen_fruehzeitig_abschlagsfrei_in_ruhestand.html>
- **Jubilación activa: cobrar y trabajar** — 🟣 Transversal. Cobrar parte de la pensión y seguir trabajando.
  - Qué es: Al jubilarte puedes seguir trabajando y cobrar a la vez una parte de tu pensión, que sube cuanto más tarde lo hagas.
  - Origen: Ampliada en España en 2025. Ejecución: normativa (se cumple casi entera).
  - Efectos: actividad de mayores de 55 +3 pts (al máximo en 4 años). Ánimo inmediato 👴 +2 · 💼 +1 · 🎒 0.
  - Etiquetas: ▲ Trabajadores, ▲ Cotizaciones.
  - 👍 Más cotizantes sin obligar a nadie. 👎 Beneficia más a profesiones cómodas.
  - Sorpresas posibles: Muchos más mayores siguen trabajando de lo esperado (bueno; 45 % de probabilidad; tarda 3 años; actividad de mayores de 55 +1,5 pts).
  - En la vida real: *Mixto* (España, 2019-2026). Se esperaba o se buscaba: Que la gente se jubile más tarde. Pasó: La edad real de jubilación pasó de 64,4 a 65,4 años. El Banco de España calcula que ahorra solo décimas, y Fedea avisa de que los premios por retrasarla pueden incluso subir el gasto.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido. El aviso de la tarjeta es una suposición del juego.
  - Fuentes: <https://www.seg-social.es/> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/Paginas/2026/250226-pension-media.aspx> <https://www.bbvamijubilacion.es/blog/jubilacion-demorada-espana-longevidad/> <https://forbes.es/economia/454356/el-banco-de-espana-avisa-premiar-la-demora-de-la-jubilacion-solo-reducira-unas-decimas-el-gasto-en-pensiones/>
- **Ligar la edad a la esperanza de vida** — 🔵 Derecha. Si vivimos más, nos jubilamos más tarde.
  - Qué es: La edad de jubilación sube sola cuando sube la esperanza de vida. Si vivimos un año más, trabajamos unos 8 meses más.
  - Origen: Dinamarca: 70 años en 2040 (aprobado en 2025). Ejecución: normativa (se cumple casi entera).
  - Efectos: edad ligada a la esperanza de vida activa (2/3 de cada año ganado por encima de 84); edad legal de jubilación +1 año (empieza 2 años después, al máximo en 6 años). Ánimo inmediato 👴 0 · 💼 −7 · 🎒 −3.
  - Etiquetas: ▼ Déficit, ▼ Ánimo.
  - 👍 Ajusta el sistema sin decidir cada vez. 👎 Penaliza a quien vive menos o hace trabajos duros.
  - Sorpresas posibles: Suben las bajas por incapacidad de los mayores (malo; 50 % de probabilidad; tarda 4 años; gasto en pensiones +0,12 pts PIB) · Las empresas contratan menos porque los mayores tardan más en irse (malo; 55 % de probabilidad; tarda 2 años; paro +0,15 pts).
  - En la vida real: *Mixto* (Reino Unido y Alemania). Se esperaba o se buscaba: Más gente trabajando y menos gasto. Pasó: Trabajan más: 11 puntos más entre las británicas de 60 a 64. Pero quien ya no tenía empleo cobró 81 libras menos a la semana, y en Alemania empeoró la salud. En el juego: Igual: pueden subir las bajas.
  - Lo que no se contó: (medido) Italia: por cada cinco mayores que tuvieron que seguir un año más, su empresa contrató a un joven menos.
  - Fuentes: <https://www.oecd.org/pensions/> <https://ifs.org.uk/sites/default/files/2025-09/IFS-Report-when-state-pension-age-rises.pdf> <https://www.diw.de/de/diw_01.c.855907.de/publikationen/wochenberichte/2022_41_1/anhebung_des_renteneintrittsalters_hat_negative_konsequenzen_fuer_die_gesundheit.html> <https://cepr.org/article/retirement-age-reform-and-jobs-europes-lost-generation>

### Pensiones · ¿cómo se calcula tu pensión?
«No tocar»: 25 años de cálculo, en transición a 29.

- **Rellenar lagunas con bases más altas** — 🔴 Izquierda. Los años sin cotizar cuentan más para las mujeres.
  - Qué es: Los huecos en la vida laboral (por cuidar a hijos o mayores) se rellenan con bases de cotización más altas al calcular la pensión.
  - Origen: Reforma española de 2023. Ejecución: normativa (se cumple casi entera).
  - Efectos: pensión nueva (tasa de sustitución) +2 % (empieza 2 años después, al máximo en 6 años); desigualdad (Gini) −0,004 (empieza 2 años después, al máximo en 4 años). Ánimo inmediato 👴 +2 · 💼 +1 · 🎒 0.
  - Etiquetas: ▼ Brecha de género, ▲ Gasto.
  - 👍 Reduce la brecha de las pensiones de las mujeres. 👎 Sube el gasto a largo plazo.
  - En la vida real: *En marcha* (España, desde 2023). Se esperaba o se buscaba: Mejorar la pensión de quien tiene huecos, sobre todo mujeres. Pasó: Aún sin evaluación publicada que hayamos encontrado.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2023-6967> <https://boe.es/buscar/act.php?id=BOE-A-2023-6967>
- **Premio por retrasar la jubilación** — 🟣 Transversal. Un 4 % más de pensión por cada año extra.
  - Qué es: Si trabajas más allá de tu edad de jubilación, tu pensión sube un 4 % por año o cobras un cheque único.
  - Origen: En vigor en España desde la reforma de 2021. Ejecución: normativa (se cumple casi entera).
  - Efectos: actividad de mayores de 55 +2,5 pts (al máximo en 3 años); edad real de jubilación +0,4 años (empieza 1 año después, al máximo en 4 años); pensión nueva (tasa de sustitución) +1 % (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 0.
  - Etiquetas: ▲ Trabajadores, ▼ Déficit.
  - 👍 Voluntario y mejora las cuentas. 👎 Lo aprovecha sobre todo quien ya está bien.
  - Sorpresas posibles: El premio lo cobra mucha gente que iba a esperar igual (malo; 50 % de probabilidad; tarda 5 años; gasto en pensiones +0,08 pts PIB).
  - En la vida real: *En marcha* (España, 2019-2026). Se esperaba o se buscaba: Que un 30 % de las nuevas jubilaciones se retrasen en 2035 (AIReF). Pasó: Han pasado del 4,8 % al 11,6 %. Va por buen camino, pero lejos.
  - Lo que no se contó: (medido) Fedea calcula que esta reforma y la de los autónomos, juntas, ahorran al principio, pero desde 2050 cuestan más de lo que ahorran.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2021-21652> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/Paginas/2026/250226-pension-media.aspx> <https://www.bbvamijubilacion.es/blog/jubilacion-demorada-espana-longevidad/> <https://www.bolsamania.com/noticias_amp/economia/economialaboral--saiz-destaca-que-las-jubilaciones-demoradas-ya-suponen-el-11-de-las-nuevas-altas-de-jubilacion--19804824.html> <https://documentos.fedea.net/pubs/eee/2023/eee2023-11.pdf>
- **Calcular con toda la vida laboral** — 🔵 Derecha. La pensión sale de todos los años cotizados.
  - Qué es: Hoy cuentan los últimos años, que suelen ser los mejores. Con toda la vida laboral cuentan también los primeros sueldos, más bajos.
  - Origen: Recomendación de la OCDE (2025). Ejecución: normativa (se cumple casi entera).
  - Efectos: pensión nueva (tasa de sustitución) −10 % (empieza 1 año después, al máximo en 8 años). Ánimo inmediato 👴 0 · 💼 −3 · 🎒 −1.
  - Etiquetas: ▼ Déficit, ▼ Pensión nueva.
  - 👍 Más justo con lo cotizado y ahorra. 👎 Baja las pensiones nuevas, sobre todo con carreras irregulares.
  - Sorpresas posibles: Compensa declarar todos los años: baja el empleo sumergido (bueno; 40 % de probabilidad; tarda 3 años; economía sumergida −0,5 pts PIB) · Pierden sobre todo las mujeres y quien tuvo carreras cortas (malo; 55 % de probabilidad; tarda 4 años; desigualdad (Gini) +0,003).
  - En la vida real: *Como se esperaba* (España, de 15 a 25 años). Se esperaba o se buscaba: Bajar el gasto. Pasó: El Banco de España calcula que la pensión inicial baja un 5 %: un 5,4 % las mujeres y un 4,8 % los hombres. En el juego: Igual: baja la pensión nueva.
  - Lo que no se contó: (medido) Un estudio de la reforma a 28 años ve el total casi neutro, pero pierden las carreras cortas y sale peor a las mujeres.
  - Fuentes: <https://www.oecd.org/pensions/> <https://okdiario.com/economia/banco-espana-alerta-extender-periodo-calculo-25-35-anos-reduciria-pension-82-9667029> <https://repositorio.bde.es/bitstream/123456789/23128/1/do2219.pdf> <https://www.uv.es/pensiones/docs/pensiones-jubilacion/BR30_28+.pdf>
- **Factor de sostenibilidad** — 🔵 Derecha. La pensión inicial baja si vivimos más años.
  - Qué es: Como cobrarás más años, tu pensión de cada mes se reparte entre más tiempo y empieza algo más baja.
  - Origen: España, Ley 23/2013 (no llegó a aplicarse); Portugal. Ejecución: normativa (se cumple casi entera).
  - Efectos: pensión nueva (tasa de sustitución) −10 % (empieza 2 años después, al máximo en 15 años). Ánimo inmediato 👴 −1 · 💼 −4 · 🎒 −1.
  - Etiquetas: ▼ Déficit, ▼ Pensión nueva.
  - 👍 Ajuste automático y gradual. 👎 Las pensiones nuevas pierden valor año tras año.
  - En la vida real: *Mixto* (Portugal, desde 2007). Se esperaba o se buscaba: Ajustar las pensiones a la esperanza de vida. Pasó: Hoy solo recorta las jubilaciones anticipadas: un 17,63 % en 2026.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2013-13617> <https://www.rtp.pt/noticias/economia/corte-nas-pensoes-antecipadas-pelo-fator-de-sustentabilidade-sobe-para-17-63-em-2026_n1701119>

### Cotizaciones e impuestos · ¿qué hacemos con la hucha de las pensiones?
«No tocar»: MEI del 1,2 % y hucha cerrada hasta 2033.

- **Subir el recargo para la hucha** — 🔴 Izquierda. El MEI sube del 1,2 % al 2 % de la nómina.
  - Qué es: Un pequeño recargo en cada nómina va directo a la hucha. Para un sueldo de 2.000 €, son unos 16 € más al mes entre empresa y trabajador.
  - Origen: MEI en vigor en España (Ley 21/2021). Ejecución: normativa (se cumple casi entera).
  - Efectos: recargo MEI +0,8 pts de nómina (al máximo en 3 años); paro +0,18 pts (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 +1 · 💼 −2 · 🎒 0.
  - Etiquetas: ▲ Hucha, ▼ Nómina.
  - 👍 Ahorra para los años de los baby boomers. 👎 Encarece el trabajo.
  - Sorpresas posibles: Las empresas contratan algo menos para pagar el recargo (malo; 50 % de probabilidad; tarda 2 años; paro +0,08 pts).
  - En la vida real: *Como se esperaba* (España, 2025). Se esperaba o se buscaba: Recaudar 4.403 M€. Pasó: Unos 3.970 M€ hasta noviembre, y 4.307 M€ contando lo que rindió la hucha, que acabó 2025 con más de 14.000 M€. En el juego: Igual.
  - Lo que no se contó: (medido) Noruega, 2004: al subir las cotizaciones en algunas zonas, las empresas recortaron sobre todo empleo y casi no tocaron los sueldos.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2021-21652> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/Paginas/2025/101225-fondo-reserva-seguridad-social.aspx> <https://www.pressdigital.es/articulo/economia/2025-01-01/5124045-gobierno-preve-ingresar-ano-177314-millones-cotizaciones-sociales-65> <https://cepr.org/article/place-based-payroll-taxes-and-regional-employment>
- **Usar la hucha ya** — 🟣 Transversal. Abrirla antes de 2033 para tapar el déficit.
  - Qué es: La hucha solo se puede usar a partir de 2033. Abrirla antes alivia el déficit ahora, pero quedará menos para cuando haya más jubilados.
  - Origen: Debate del Pacto de Toledo sobre el Fondo de Reserva. Ejecución: normativa (se cumple casi entera).
  - Efectos: hucha abierta antes de 2033. Ánimo inmediato 👴 +1 · 💼 0 · 🎒 −1.
  - Etiquetas: ▼ Déficit hoy, ▼ Hucha.
  - 👍 Alivia la deuda hoy. 👎 Menos colchón para los peores años.
  - En la vida real: *Se quedó corto* (España, 2012-2018). Se esperaba o se buscaba: Cubrir el déficit mientras durase la crisis. Pasó: De 66.815 M€ en 2011 a 5.043 M€ en 2018. El déficit seguía ahí. En el juego: Igual: alivia ahora y se vacía.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.seg-social.es/> <https://www.inclusion.gob.es/w/el-fondo-de-reserva-de-la-seguridad-social-alcanzo-66.814-99-millones-de-euros-en-2011> <https://www.wikipedia.com/wiki/Social_Security_Reserve_Fund_(Spain)>
- **Fondo soberano que invierte la hucha** — 🟣 Transversal. Invertir la hucha en todo el mundo, no solo en deuda.
  - Qué es: La hucha deja de comprar solo deuda española y se invierte en empresas de todo el mundo, como hace Noruega con su fondo.
  - Origen: Noruega, fondo soberano. Ejecución: de gestión (riesgo medio).
  - Efectos: rentabilidad de la hucha +2,5 pts/año (empieza 1 año después, al máximo en 3 años); hucha blindada. Ánimo inmediato 👴 0 · 💼 0 · 🎒 +1.
  - Etiquetas: ▲ Rentabilidad, ▲ Riesgo.
  - 👍 A largo plazo rinde mucho más. 👎 Puede perder valor en una crisis.
  - Sorpresas posibles: Malos años en bolsa: la hucha rinde menos (malo; 35 % de probabilidad; tarda 3 años; rentabilidad de la hucha −1,5 pts/año) · Un Gobierno usa el fondo para salvar bancos (malo; 20 % de probabilidad; tarda 6 años; rentabilidad de la hucha −1 pts/año).
  - En la vida real: *Como se esperaba* (Noruega, 1998-2025). Se esperaba o se buscaba: Que el petróleo pague pensiones futuras. Pasó: Ha ganado de media un 4,3 % al año, ya descontados precios y gastos. En el juego: Algo más prudente: un 2,9 %.
  - Lo que no se contó: (medido) Irlanda tenía un fondo así. En 2009 el Gobierno cambió la ley y puso 7.000 M€ en dos bancos en crisis.
  - Fuentes: <https://www.nbim.no/> <https://www.nbim.no/en/news-and-insights/reports/2025/annual-report-2025/web-report-annual-report-2025/> <https://www.audit.gov.ie/media/lrygycs5/2010-annual-report-chapter-08-national-pensions-reserve-fund.pdf>
- **Suprimir el recargo MEI** — 🔵 Derecha. Quitar el recargo de las nóminas.
  - Qué es: Se elimina el recargo que va a la hucha. Las nóminas cuestan algo menos y la hucha deja de crecer.
  - Origen: Propuestas de partidos de derecha y de la patronal. Ejecución: normativa (se cumple casi entera).
  - Efectos: recargo MEI −1,2 pts de nómina; paro −0,27 pts (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +1.
  - Etiquetas: ▲ Nómina, ▼ Hucha.
  - 👍 Abarata contratar. 👎 La hucha se queda casi vacía.
  - En la vida real: *Sin caso evaluado*. Pasó: No hemos encontrado un país que haya quitado un recargo así y lo haya evaluado.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.ceoe.es/>

### Trabajo · ¿cuántas horas trabajamos?
«No tocar»: 40 horas a la semana.

- **Semana de 32 horas por ley** — ⏪🔴 Extrema izquierda. Cuatro días a la semana sin bajar el sueldo.
  - Qué es: La semana laboral pasa a 32 horas, por ejemplo de lunes a jueves, cobrando lo mismo que con 40.
  - Origen: Programas de extrema izquierda; pruebas en Valencia y en Islandia. Ejecución: normativa (se cumple casi entera).
  - Efectos: productividad −2 % (empieza 1 año después, al máximo en 3 años); paro +2 pts (empieza 1 año después, al máximo en 2 años); ánimo de trabajadores (tendencia) +2,5 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +7 · 🎒 +4.
  - Etiquetas: ▲ Ánimo, ▼ PIB, ▲ Paro.
  - 👍 Más tiempo libre y más reparto del trabajo. 👎 Sube mucho el coste por hora para las pymes.
  - Sorpresas posibles: La productividad por hora sube en muchos sectores (bueno; 40 % de probabilidad; tarda 2 años; productividad +0,9 %) · Pierden empleo quienes tienen menos estudios (malo; 60 % de probabilidad; tarda 2 años; desigualdad (Gini) +0,004) · Hospitales y policía deben contratar para cubrir los turnos (malo; 60 % de probabilidad; tarda 2 años; gasto público +0,15 pts PIB).
  - En la vida real: *Se quedó corto* (Comunitat Valenciana, 2021-2023). Se esperaba o se buscaba: Que muchas empresas probaran la semana de 4 días. Pasó: Solo 3 empresas en la primera convocatoria y 18 en 2023, con casi la mitad del dinero sin gastar.
  - Lo que no se contó: (medido) Francia, 35 horas: perdió empleo la gente con menos estudios y ganaron los directivos. Los hospitales acumularon más de 2 millones de días sin devolver.
  - Fuentes: <https://www.oecd.org/employment/> <https://valenciaplaza.com/ateneo-mercantil-empresas-ayuda-jornada-laboral-4-dias> <https://valenciaplaza.com/nomdedeu-ayudas-jornada-cuatro-dias-sin-ejecucion> <https://news.cornell.edu/stories/2026/11/frances-shorter-work-week-hit-lower-skilled-workers-harder> <https://www.npr.org/2012/01/18/145363019/french-dilemma-how-to-burn-off-all-that-overtime>
- **37,5 horas sin bajar el sueldo** — 🔴 Izquierda. Dos horas y media menos a la semana.
  - Qué es: La jornada máxima baja de 40 a 37,5 horas semanales sin rebajar el salario.
  - Origen: Proyecto de ley en España (2025). Ejecución: normativa (se cumple casi entera).
  - Efectos: productividad −0,2 % (empieza 1 año después, al máximo en 2 años); paro +1 pts (empieza 1 año después, al máximo en 2 años); ánimo de trabajadores (tendencia) +1,5 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +4 · 🎒 +2.
  - Etiquetas: ▲ Ánimo, ▼ Producción, ▲ Paro.
  - 👍 Mejor conciliación para millones de personas. 👎 Más coste para sectores con márgenes bajos.
  - Sorpresas posibles: La productividad por hora compensa parte de las horas (bueno; 50 % de probabilidad; tarda 2 años; productividad +0,4 %) · Algunas pymes contratan menos (malo; 35 % de probabilidad; tarda 2 años; paro +0,2 pts) · Los hospitales deben contratar para cubrir los turnos (malo; 50 % de probabilidad; tarda 2 años; gasto público +0,05 pts PIB).
  - En la vida real: *Se quedó corto* (Francia, 35 horas). Se esperaba o se buscaba: Que repartir horas creara empleo; en 2002 el Gobierno calculó unos 300.000. Pasó: Un estudio reciente no ve cambio en el empleo, y solo gracias a rebajas de impuestos: sin ellas habría caído cerca de un 4 %. En el juego: Igual: sin ayudas, sube el paro.
  - Lo que no se contó: (medido) Francia, 35 horas: perdió empleo la gente con menos estudios y ganaron los directivos. Los hospitales acumularon más de 2 millones de días sin devolver.
  - Fuentes: <https://www.congreso.es/> <https://www.eurofound.europa.eu/en/publications/all/government-issues-assessment-35-hour-week-legislation> <https://www.nber.org/papers/w35917> <https://news.cornell.edu/stories/2026/11/frances-shorter-work-week-hit-lower-skilled-workers-harder> <https://www.npr.org/2012/01/18/145363019/french-dilemma-how-to-burn-off-all-that-overtime>
- **Reducción pactada por sectores** — 🟣 Transversal. Registro horario digital y acuerdos sector a sector.
  - Qué es: Se controla de verdad cuánto se trabaja con un registro digital, y cada sector pacta cuándo y cuánto bajar la jornada.
  - Origen: Recomendación de expertos y diálogo social. Ejecución: de gestión (riesgo medio).
  - Efectos: productividad +0,15 % (empieza 1 año después, al máximo en 3 años); ánimo de trabajadores (tendencia) +0,75 (al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +1.
  - Etiquetas: ▲ Ánimo, ▲ Gestión.
  - 👍 Se adapta a cada sector. 👎 Lento y depende de los acuerdos.
  - En la vida real: *Mixto* (España, registro horario de 2019). Se esperaba o se buscaba: Acabar con las horas extra sin pagar. Pasó: Bajaron un 24 % al principio, pero siguen siendo 2,5 millones a la semana, según CCOO.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.oecd.org/employment/> <https://www.eldiario.es/economia/pagadas-desploma-minimos-registro-jornada_1_1292622.amp.html> <https://www.ccoo.es/dc838838f559574d5410f05584a2bf86000001.pdf>
- **40 horas con bolsa flexible** — 🔵 Derecha. Las empresas reparten las horas a lo largo del año.
  - Qué es: Se mantienen las 40 horas, pero la empresa puede concentrarlas cuando hay más trabajo y dar más descanso después.
  - Origen: Propuestas de partidos de derecha y de la patronal. Ejecución: normativa (se cumple casi entera).
  - Efectos: productividad +0,35 % (al máximo en 2 años); ánimo de trabajadores (tendencia) −1 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 −2 · 🎒 −1.
  - Etiquetas: ▲ Producción, ▼ Ánimo.
  - 👍 Ayuda a empresas con picos de trabajo. 👎 Menos control del propio horario.
  - Sorpresas posibles: En los meses malos se recortan horas y no empleos (bueno; 40 % de probabilidad; tarda 2 años; paro −0,1 pts) · Más horas en temporada alta: sube el cansancio (malo; 45 % de probabilidad; tarda 2 años; ánimo de trabajadores (tendencia) −2).
  - En la vida real: *Como se esperaba* (Alemania, crisis de 2009). Se esperaba o se buscaba: Ajustar horas en vez de despedir. Pasó: Las empresas gastaron las horas guardadas y despidieron menos. En el juego: Ahora puede salvar empleos.
  - Lo que no se contó: (medido) En Estados Unidos, los horarios cambiantes van unidos a dormir peor, más que tener un niño pequeño o un turno de noche fijo.
  - Fuentes: <https://www.ceoe.es/> <https://www.nber.org/papers/W17187> <https://pmc.ncbi.nlm.nih.gov/articles/PMC7644775>

### Trabajo · ¿qué hacemos con el salario mínimo?
«No tocar»: Sube con el IPC.

- **Salario mínimo al 60 % del medio** — 🔴 Izquierda. El SMI sube hasta el 60 % del salario medio.
  - Qué es: Quien cobra el mínimo gana unos 100 € más al mes, según la Carta Social Europea.
  - Origen: Carta Social Europea; subidas del SMI en España (2019-2025). Ejecución: normativa (se cumple casi entera).
  - Efectos: desigualdad (Gini) −0,01 (al máximo en 2 años); paro +0,2 pts (empieza 1 año después, al máximo en 2 años); cotizaciones +0,05 pts PIB (al máximo en 2 años); ánimo de jóvenes (tendencia) +1 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +3 · 🎒 +3.
  - Etiquetas: ▼ Desigualdad, ▲ Paro joven.
  - 👍 Sube los sueldos más bajos y las cotizaciones. 👎 Puede frenar contrataciones de jóvenes.
  - Sorpresas posibles: El empleo aguanta mejor de lo previsto (bueno; 60 % de probabilidad; tarda 2 años; paro −0,1 pts) · A muchos jóvenes les recortan horas (malo; 50 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) −1).
  - En la vida real: *Mejor de lo esperado* (España, 2019, y Alemania, 2015). Se esperaba o se buscaba: Perder 125.000 empleos según el Banco de España, y hasta 900.000 en Alemania. Pasó: Entre 45.000 y 54.000 en España según la AIReF, y ningún efecto visible en Alemania. En el juego: Más probable que el empleo aguante.
  - Lo que no se contó: (medido) España, 2019: a quien cobraba el mínimo le subió 1,7 puntos la probabilidad de perder el empleo. A los jóvenes les bajaron las horas.
  - Fuentes: <https://www.boe.es/> <https://euribor.com.es/2019/02/02/el-banco-de-espana-estima-que-el-alza-del-salario-minimo-podria-destruir-125-000-empleos/> <https://www.elespanol.com/invertia/economia/empleo/20260530/subidas-salario-minimo-causaron-destruccion-empleos-airef/1003744266056_0.html> <https://ideas.repec.org/p/crm/wpaper/2007.html> <https://www.wiwiss.fu-berlin.de/fachbereich/vwl/schoeb/forschung/Gutachten/Gutachten_SMWA_Mindestlohn_Jul-2014.pdf> <https://link.springer.com/article/10.1007/s13209-023-00291-1>
- **Congelar el salario mínimo** — 🔵 Derecha. El SMI no sube unos años.
  - Qué es: El salario mínimo se queda como está y pierde poder de compra con la inflación.
  - Origen: Propuestas de partidos de derecha y de la patronal. Ejecución: normativa (se cumple casi entera).
  - Efectos: desigualdad (Gini) +0,006 (al máximo en 2 años); paro −0,15 pts (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 −3 · 🎒 −2.
  - Etiquetas: ▼ Paro, ▲ Desigualdad.
  - 👍 Ayuda a contratar en zonas y sectores pobres. 👎 Quien cobra el mínimo pierde poder de compra.
  - Sorpresas posibles: Más gente trabaja y sigue siendo pobre (malo; 50 % de probabilidad; tarda 4 años; pobreza de mayores +0,4 pts).
  - En la vida real: *Sin caso evaluado*. Pasó: No hemos encontrado una evaluación de congelarlo. El juego usa la misma cifra que al subirlo, al revés.
  - Lo que no se contó: (solo indicios) Estados Unidos no lo sube desde 2009. Según un centro de estudios progresista, en 2019 ya valía un 17 % menos por la subida de los precios.
  - Fuentes: <https://www.ceoe.es/> <https://www.epi.org/172974/pre/0650d87a33f6406ef22132c6249b6ed1010e072c0c5fd2985c69a4769b99ba56/>
- **Salario mínimo por sectores** — 🔵⏩ Extrema derecha. Sin SMI estatal: cada sector pacta el suyo.
  - Qué es: Desaparece el salario mínimo para todo el país y cada sector negocia el suyo, como en Italia o Suecia.
  - Origen: Programas de extrema derecha; modelo de Italia y Suecia. Ejecución: normativa (se cumple casi entera).
  - Efectos: desigualdad (Gini) +0,015 (al máximo en 3 años); paro −0,15 pts (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 −4 · 🎒 −3.
  - Etiquetas: ▼ Paro, ▲ Desigualdad.
  - 👍 Se adapta a cada sector y región. 👎 En sectores débiles los sueldos pueden bajar.
  - Sorpresas posibles: Aparecen convenios pirata que pagan menos (malo; 50 % de probabilidad; tarda 3 años; parte del PIB que va a salarios −0,4 pts).
  - En la vida real: *Se quedó corto* (Italia). Se esperaba o se buscaba: Que cada sector fije sueldos dignos. Pasó: A finales de 2024 había caducado el 62 % de los convenios. Los sueldos pactados valen un 1,3 % menos que en 2000. En el juego: Baja menos el paro que antes.
  - Lo que no se contó: (discutido) Italia: aparecen «convenios pirata», firmados por sindicatos sin peso, que pagan menos. La patronal del comercio cuenta más de 200, con unos 160.000 empleados.
  - Fuentes: <https://www.oecd.org/employment/> <https://www.bollettinoadapt.it/i-numeri-del-lavoro-come-stanno-cambiando-contratti-e-retribuzioni-in-italia> <https://www.bancaditalia.it/pubblicazioni/qef/2026-1070/QEF_1070_26_IT.pdf> <https://www.milanofinanza.it/news/lavoro-in-italia-e-allarme-contratti-pirata-salari-piu-bassi-e-meno-diritti-per-160-mila-lavoratori-202510011100177055>

### Trabajo · ¿cómo bajamos el paro?
«No tocar»: El paro baja solo, pero muy despacio.

- **Trabajo garantizado por el Estado** — ⏪🔴 Extrema izquierda. Un empleo público para quien lleve un año en paro.
  - Qué es: Quien lleva más de un año buscando trabajo puede pedir uno al ayuntamiento: cuidados, limpieza de montes, reparaciones. Es voluntario.
  - Origen: Propuestas de partidos de izquierda; prueba de Marienthal (Austria). Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: gasto público +0,6 pts PIB (al máximo en 3 años); paro −1,2 pts (empieza 1 año después, al máximo en 4 años); pobreza de mayores −0,3 pts (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +3.
  - Etiquetas: ▼ Paro, ▲ Gasto.
  - 👍 Casi acaba con el paro de larga duración. 👎 Cuesta dinero cada año y nadie lo ha probado en un país entero.
  - Sorpresas posibles: Muchos se quedan en el empleo público y no pasan a uno normal (malo; 50 % de probabilidad; tarda 3 años; productividad −0,3 %).
  - En la vida real: *Como se esperaba* (Marienthal (Austria), 2020-2024). Se esperaba o se buscaba: Dar empleo a todos los que llevaban más de un año en paro en un pueblo. Pasó: Casi acabó con el paro de larga duración allí, sin quitar empleo a otros. Participar también mejoró el ánimo. En el juego: Menos fuerte que en el pueblo: nadie lo ha probado en un país entero.
  - Lo que no se contó: (medido) Al revisar muchos programas de empleo, los de trabajo público son los que menos suelen ayudar a encontrar después un empleo normal.
  - Fuentes: <https://docs.iza.org/dp16088.pdf> <https://www.nber.org/papers/w16173>
- **Contrato fijo como norma** — 🔴 Izquierda. Contratos temporales solo en casos contados.
  - Qué es: La empresa tiene que hacer contrato fijo salvo en sustituciones o picos de trabajo.
  - Origen: Reforma laboral de España (2021). Ejecución: de gestión (riesgo medio).
  - Efectos: paro −0,2 pts (empieza 1 año después, al máximo en 3 años); productividad +0,3 % (empieza 2 años después, al máximo en 5 años); ánimo de jóvenes (tendencia) +1,5 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +3.
  - Etiquetas: ▲ Ánimo, ▼ Paro.
  - 👍 Más jóvenes con contrato fijo. 👎 Baja poco el paro: cambia el tipo de contrato, no el número de empleos.
  - Sorpresas posibles: Muchos contratos fijos nuevos no llegan al año (malo; 50 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) −1).
  - En la vida real: *Mixto* (España, 2021). Se esperaba o se buscaba: Menos contratos temporales y más empleo estable. Pasó: Los temporales pasaron del 29,7 % (media 2014-2019) al 12,7 % en 2024. Al principio no cambió el número total de empleos.
  - Lo que no se contó: (medido) Los fijos nuevos duran menos: al año sigue en pie el 48 %, frente al 52,5 % de antes. Parte del ir y venir pasó a los contratos fijos.
  - Fuentes: <https://www.esade.edu/ecpol/es/publicaciones/esta-reduciendo-la-temporalidad-la-reforma-laboral-de-2021-una-primera-evaluacion/> <https://www.caixabankresearch.com/es/economia-y-mercados/mercado-laboral-y-demografia/estabilidad-del-empleo-mejora-espana>
- **Un orientador para cada parado** — 🟣 Transversal. Ayuda personal para buscar empleo y cursos a medida.
  - Qué es: Cada persona en paro tiene a alguien que la sigue, le busca ofertas y le propone cursos.
  - Origen: Modelo de los países nórdicos. Ejecución: de gestión (riesgo medio).
  - Efectos: gasto público +0,2 pts PIB (al máximo en 2 años); paro −0,8 pts (empieza 2 años después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +2.
  - Etiquetas: ▼ Paro, ▲ Gasto.
  - 👍 Funciona sobre todo con quien lleva mucho en paro. 👎 Tarda 2 o 3 años en notarse.
  - Sorpresas posibles: Unos encuentran trabajo a costa de otros (malo; 45 % de probabilidad; tarda 3 años; paro +0,35 pts).
  - En la vida real: *Mixto* (Más de 200 estudios de varios países). Se esperaba o se buscaba: Que los parados encuentren trabajo antes. Pasó: Al principio casi no se nota; a los 2 o 3 años, sí. Ayuda más a las mujeres y a quien lleva mucho en paro.
  - Lo que no se contó: (medido) Francia: parte de los empleos que consiguieron los jóvenes ayudados los perdieron otros sin ayuda, sobre todo donde había poco trabajo. El beneficio total fue muy pequeño.
  - Fuentes: <https://www.nber.org/papers/w21431> <https://www.nber.org/papers/w18597>
- **Reforma del empleo a la alemana** — 🔵 Derecha. Miniempleos, menos ayudas y más control al parado.
  - Qué es: Es más fácil contratar por pocas horas, y la ayuda larga por desempleo baja y exige aceptar ofertas.
  - Origen: Reformas Hartz de Alemania (2003-2005). Ejecución: de gestión (riesgo medio).
  - Efectos: paro −1,4 pts (empieza 1 año después, al máximo en 5 años); desigualdad (Gini) +0,012 (empieza 1 año después, al máximo en 4 años); ánimo de trabajadores (tendencia) −2 (al máximo en 2 años); ánimo de jóvenes (tendencia) −1 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 −5 · 🎒 −3.
  - Etiquetas: ▼ Paro, ▲ Desigualdad.
  - 👍 Es la que más baja el paro. 👎 Muchos de los empleos son de pocas horas y sueldo bajo.
  - Sorpresas posibles: Muchos empleos nuevos son de pocas horas y sueldo bajo (malo; 50 % de probabilidad; tarda 3 años; parte del PIB que va a salarios −0,4 pts) · Hay más gente que trabaja y sigue siendo pobre (malo; 40 % de probabilidad; tarda 5 años; pobreza de mayores +0,4 pts).
  - En la vida real: *Mixto* (Alemania, 2003-2005). Se esperaba o se buscaba: Bajar mucho el paro. Pasó: El paro bajó unos 5 puntos en los años siguientes, pero no todo es por la reforma: según el estudio, la parte de las ayudas quitó entre 0,1 y 2,8 puntos.
  - Lo que no se contó: (medido) Muchos de los empleos nuevos fueron temporales o de pocas horas y no bastaban para salir de la pobreza.
  - Fuentes: <https://www.imf.org/en/publications/wp/issues/2016/12/31/macroeconomic-evaluation-of-labor-market-reform-in-germany-40318> <https://www.tresor.economie.gouv.fr/Articles/2013/03/20/tresor-economics-no-110-how-have-the-hartz-reforms-shaped-the-german-labour-market> <https://newsroom.iza.org/en/archive/research/what-was-the-effect-of-hartz-iv-on-german-unemployment>
- **Bajar la prestación por desempleo** — 🔵 Derecha. A partir del sexto mes, se cobra menos.
  - Qué es: Desde el sexto mes en paro se cobra el 50 % del sueldo en vez del 60 %.
  - Origen: Recorte de España (2012). Ejecución: normativa (se cumple casi entera).
  - Efectos: gasto público −0,15 pts PIB (al máximo en 2 años); paro −0,4 pts (empieza 1 año después, al máximo en 2 años); desigualdad (Gini) +0,004 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 −4 · 🎒 −2.
  - Etiquetas: ▼ Paro, ▼ Gasto.
  - 👍 Se encuentra trabajo antes y el Estado ahorra. 👎 Quien no encuentra trabajo vive con menos.
  - Sorpresas posibles: Quien no encuentra trabajo vive con menos (malo; 50 % de probabilidad; tarda 2 años; pobreza de mayores +0,2 pts).
  - En la vida real: *Como se esperaba* (España, 2012). Se esperaba o se buscaba: Que se busque trabajo antes y gastar menos. Pasó: El tiempo en paro bajó 5,7 semanas, un 14 %, y el gasto en prestaciones, un 16 %.
  - Lo que no se contó: (medido) Solo la mitad del ahorro vino de que la gente encontrara trabajo antes. El resto salió de pagar menos a quien seguía en paro.
  - Fuentes: <https://jhr.uwpress.org/content/55/1/119.full> <https://econpapers.repec.org/RePEc:iza:izadps:dp10044>

### Trabajo · ¿cómo ganamos productividad?
«No tocar»: Crecemos un 0,8 % al año.

- **I+D hasta el 2 % del PIB** — 🟣 Transversal. Más inversión en investigación y empresas innovadoras.
  - Qué es: El Estado invierte en investigación y ayuda a las empresas que innovan. El efecto tarda unos 6 a 10 años en notarse.
  - Origen: Objetivo de la UE (Estrategia de Lisboa). Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: gasto público +0,4 pts PIB (al máximo en 2 años); productividad +3 % (empieza 6 años después, al máximo en 6 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +2.
  - Etiquetas: ▲ Productividad, ▲ Gasto hoy.
  - 👍 Sueldos más altos a largo plazo. 👎 Cuesta ya y el fruto llega tarde.
  - Sorpresas posibles: Parte del dinero va a gastos que no eran investigación (malo; 50 % de probabilidad; tarda 6 años; productividad −0,6 %).
  - En la vida real: *Se quedó corto* (España). Se esperaba o se buscaba: Acercarse a la media de la UE, un 2,2 % del PIB. Pasó: Del 1,23 % en 2018 al 1,50 % en 2024.
  - Lo que no se contó: (medido) China premió con impuestos bajos a quien investigara: el 24,2 % de la investigación declarada eran otros gastos con otro nombre.
  - Fuentes: <https://ec.europa.eu/> <https://www.ine.es/dyngs/Prensa/es/IMASD2024.htm> <https://www.aeaweb.org/doi/10.1257/aer.20191758>
- **FP dual y formación de parados** — 🟣 Transversal. Formación pagada dentro de las empresas.
  - Qué es: Los estudiantes de FP aprenden la mitad del tiempo en empresas y los parados reciben cursos útiles.
  - Origen: Modelo alemán; Ley de FP de España (2022). Ejecución: de gestión (riesgo medio).
  - Efectos: gasto público +0,15 pts PIB; paro −0,5 pts (empieza 2 años después, al máximo en 3 años); productividad +0,4 % (empieza 3 años después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +3.
  - Etiquetas: ▼ Paro, ▲ Formación.
  - 👍 Baja el paro juvenil. 👎 Depende de que las empresas participen.
  - Sorpresas posibles: A los mayores con un oficio antiguo les cuesta reciclarse (malo; 45 % de probabilidad; tarda 12 años; actividad de mayores de 55 −0,6 pts).
  - En la vida real: *Mixto* (Madrid, primeras promociones). Se esperaba o se buscaba: Más y mejor empleo. Pasó: En dos años, un 25 % más de días trabajados y un 42 % más de ingresos, pero no mejores empleos. En el juego: Menos productividad que antes.
  - Lo que no se contó: (medido) Ayuda a empezar, pero la ventaja se pierde con la edad: al cambiar los oficios, cuesta más adaptarse.
  - Fuentes: <https://www.todofp.es/> <https://documentos.fedea.net/documento/eee2023-34/texto> <https://hanushek.stanford.edu/publications/general-education-vocational-education-and-labor-market-outcomes-over-life-cycle>
- **Incentivos para mantener a mayores de 55** — 🟣 Transversal. Ayudas a empresas que no despidan a mayores.
  - Qué es: Las empresas pagan menos cotización por los trabajadores mayores de 55 años que mantienen en plantilla.
  - Origen: Recomendación de la OCDE y del FMI. Ejecución: de gestión (riesgo medio).
  - Efectos: actividad de mayores de 55 +2 pts (empieza 1 año después, al máximo en 3 años); gasto público +0,06 pts PIB. Ánimo inmediato 👴 0 · 💼 +2 · 🎒 0.
  - Etiquetas: ▲ Empleo mayor, ▲ Gasto.
  - 👍 Menos prejubilaciones forzosas. 👎 Puede pagarse empleo que ya existía.
  - Sorpresas posibles: Gran parte de la ayuda paga empleos que ya existían (malo; 55 % de probabilidad; tarda 2 años; actividad de mayores de 55 −0,8 pts).
  - En la vida real: *Se quedó corto* (España, 2018). Se esperaba o se buscaba: Más contratación gracias a las bonificaciones. Pasó: Costaron unos 2.000 M€ (de todas las edades). La AIReF dice que no sustituyen a las reformas de fondo. En el juego: Menos efecto que antes.
  - Lo que no se contó: (medido) Las ayudas se van en parte a contratos que se habrían hecho igual, o quitan el puesto a otros. Sirven más para no jubilarse antes que para contratar.
  - Fuentes: <https://www.oecd.org/employment/> <https://elderecho.com/la-airef-senala-los-incentivos-la-contratacion-no-pueden-sustituir-las-reformas-estructurales-combatir-la-temporalidad-desempleo> <https://wol.iza.org/articles/effects-of-wage-subsidies-for-older-workers/long>

### Familia y vivienda · ¿cómo ayudamos a tener hijos?
«No tocar»: Las ayudas actuales.

- **Escuela infantil 0-3 gratis** — 🟣 Transversal. Plaza pública gratis para todos los bebés.
  - Qué es: Todas las familias tienen plaza gratis para sus hijos de 0 a 3 años. Ahorran unos 400 € al mes y las madres vuelven antes al trabajo.
  - Origen: Recomendación de la UE (Garantía Infantil); varias comunidades. Ejecución: autonómica (resultado más variable).
  - Efectos: gasto público +0,3 pts PIB (al máximo en 2 años); hijos por mujer +0,06 (empieza 2 años después, al máximo en 4 años); actividad de 16 a 54 años +1,4 pts (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +3.
  - Etiquetas: ▲ Nacimientos, ▲ Gasto.
  - 👍 Ayuda a conciliar y a trabajar a las madres. 👎 Hay que construir plazas y contratar.
  - Sorpresas posibles: Se abrieron plazas deprisa y con poca calidad: se nota al crecer los niños (malo; 35 % de probabilidad; tarda 12 años; productividad −0,3 %).
  - En la vida real: *Mejor de lo esperado* (Quebec (Canadá)). Se esperaba o se buscaba: Un estudio de 2008 decía que los impuestos quedarían muy lejos de pagar el coste. Pasó: A largo plazo trabajan de 7 a 10 puntos más madres y se recupera entre el 75 y el 117 % del coste. En el juego: Más madres trabajando que antes.
  - Lo que no se contó: (medido) Quebec: al crecer, esos niños tuvieron peor salud y más delitos, sobre todo los chicos. Fue una red barata y rápida, así que la calidad pesa mucho.
  - Fuentes: <https://ec.europa.eu/> <https://www.nber.org/papers/w35514> <https://www.nber.org/digest/202610/subsidized-childcare-and-mothers-labor-outcomes-quebec> <https://www.aeaweb.org/doi/10.1257/pol.20170603>
- **Ayuda mensual por hijo** — 🟣 Transversal. 100 € al mes por cada hijo hasta los 18.
  - Qué es: Cada familia recibe 100 € al mes por hijo hasta que cumple 18 años, como en Francia.
  - Origen: Francia (prestaciones familiares); Hungría. Ejecución: normativa (se cumple casi entera).
  - Efectos: gasto público +0,45 pts PIB; hijos por mujer +0,04 (empieza 2 años después, al máximo en 4 años); pobreza de mayores −0,5 pts (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +2.
  - Etiquetas: ▲ Nacimientos, ▲ Gasto.
  - 👍 Ayuda directa y sencilla. 👎 Cara y con efecto discutido en la natalidad.
  - Sorpresas posibles: La natalidad responde más de lo esperado (bueno; 25 % de probabilidad; tarda 3 años; hijos por mujer +0,04) · La natalidad sube menos de lo esperado (malo; 50 % de probabilidad; tarda 3 años; hijos por mujer −0,03) · Algunas madres tardan más en volver al trabajo (malo; 35 % de probabilidad; tarda 2 años; actividad de 16 a 54 años −0,2 pts).
  - En la vida real: *Se quedó corto* (Hungría y España). Se esperaba o se buscaba: Hungría: llegar a 2,1 hijos por mujer en 2030. Pasó: Subió de 1,23 a 1,61 y ha vuelto a 1,38, gastando un 5 % del PIB. En España, el cheque bebé dio un 6 % más de nacimientos, y a la larga solo un 3 %. En el juego: Más probable que se quede corta.
  - Lo que no se contó: (medido) El cheque bebé también redujo los abortos, y las madres tardaron más en volver al trabajo.
  - Fuentes: <https://www.oecd.org/social/family/> <https://www.osw.waw.pl/en/publikacje/osw-commentary/2025-04-14/hungarys-ongoing-demographic-decline-increase-birth-rates-only> <https://www.estrategiasdeinversion.com/actualidad/noticias/empresas/las-ayudas-economicas-impulsan-la-natalidad-a-n-920803> <https://ideas.repec.org/a/aea/aejpol/v5y2013i3p160-88.html>
- **Ampliar el permiso de nacimiento** — 🟣 Transversal. Permiso pagado de 20 a 26 semanas.
  - Qué es: Madres y padres tienen más semanas de permiso pagado al nacer su hijo.
  - Origen: España lo amplió en 2025. Ejecución: normativa (se cumple casi entera).
  - Efectos: gasto público +0,08 pts PIB. Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +2.
  - Etiquetas: ▲ Conciliación, ▲ Gasto.
  - 👍 Barato y mejora la conciliación. 👎 No sube los nacimientos: en 2007 el segundo hijo llegó más tarde.
  - Sorpresas posibles: El segundo hijo llega más tarde (malo; 60 % de probabilidad; tarda 2 años; hijos por mujer −0,01) · Más madres conservan su empleo (bueno; 55 % de probabilidad; tarda 2 años; actividad de 16 a 54 años +0,3 pts).
  - En la vida real: *Se quedó corto* (España, permiso de paternidad: de 2 semanas en 2007 a 16 en 2021). Se esperaba o se buscaba: Conciliar mejor y animar a tener hijos. Pasó: En 2007, los padres con permiso tardaron más en tener otro hijo. Un estudio de 2026 mira todas las ampliaciones: no cambian los nacimientos ni el reparto de las tareas de casa. En el juego: Ya no suben los nacimientos.
  - Lo que no se contó: (medido) Tras el permiso, los hombres querían menos hijos. Y más madres siguieron trabajando.
  - Fuentes: <https://www.boe.es/> <https://docs.iza.org/dp12023.pdf> <https://docs.iza.org/dp19129.pdf> <https://www.weforum.org/stories/2019/05/after-men-in-spain-got-paternity-leave-they-wanted-fewer-kids/>
- **Ayudas a la natalidad solo para españoles** — 🔵⏩ Extrema derecha. Cheque por hijo reservado a familias españolas.
  - Qué es: Solo las familias con nacionalidad española cobran la ayuda por hijo.
  - Origen: Programas de partidos de extrema derecha. Ejecución: normativa (se cumple casi entera). ⚖️ Podría ser recurrida.
  - Efectos: gasto público +0,22 pts PIB; hijos por mujer +0,025 (empieza 2 años después, al máximo en 4 años); inmigración neta −15 mil/año (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▲ Nacimientos, ▲ Recurso.
  - 👍 Más barata que una ayuda para todos. 👎 Choca con la igualdad de la Constitución y la UE.
  - Sorpresas posibles: Las ayudas acaban en el precio de la vivienda (malo; 45 % de probabilidad; tarda 3 años; ánimo de jóvenes (tendencia) −1,5).
  - En la vida real: *Sin caso evaluado*. Pasó: No hemos encontrado una ayuda solo para nacionales con evaluación. Lo más parecido, Hungría, se quedó lejos de su meta.
  - Lo que no se contó: (solo indicios) Hungría: desde que empezaron las ayudas para comprar casa, los precios se triplicaron (de 2015 a 2024). No está separado cuánto fue por las ayudas.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229> <https://www.osw.waw.pl/en/publikacje/osw-commentary/2025-04-14/hungarys-ongoing-demographic-decline-increase-birth-rates-only> <https://www.euronews.com/business/2025/05/15/european-property-market-where-have-housing-costs-soared-the-most> <https://www.portfolio.hu/en/property/20240415/what-have-family-support-schemes-brought-to-the-hungarian-housing-market-680495>

### Familia y vivienda · ¿cómo bajamos el precio de la vivienda?
«No tocar»: Sigue la Ley de Vivienda de 2023.

- **Expropiar el uso de pisos vacíos** — ⏪🔴 Extrema izquierda. Pisos vacíos de grandes propietarios, a alquiler social.
  - Qué es: Los pisos vacíos de bancos y grandes propietarios pasan a alquilarse a precio social durante años, a cambio de una compensación.
  - Origen: Programas de extrema izquierda; ley catalana 24/2015. Ejecución: autonómica (resultado más variable). ⚖️ Podría ser recurrida.
  - Efectos: casas disponibles para vivir +70 mil (empieza 1 año después, al máximo en 3 años); ánimo de jóvenes (tendencia) +1,5 (empieza 1 año después, al máximo en 3 años); hijos por mujer +0,01 (empieza 2 años después, al máximo en 4 años); productividad −0,25 % (empieza 1 año después, al máximo en 2 años); gasto público +0,1 pts PIB. Ánimo inmediato 👴 0 · 💼 −1 · 🎒 +5.
  - Etiquetas: ▲ Alquiler social, ▲ Recurso.
  - 👍 Pisos rápido sin construir. 👎 Riesgo legal y menos inversión en vivienda.
  - Sorpresas posibles: Menos pisos en alquiler: los propietarios retiran oferta (malo; 50 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) −2) · Los dueños esquivan la norma declarando el piso como segunda casa (malo; 50 % de probabilidad; tarda 2 años; casas disponibles para vivir −25 mil).
  - En la vida real: *Se quedó corto* (Barcelona). Se esperaba o se buscaba: Usar los pisos vacíos de los bancos. Pasó: Al estrenar la medida: un piso y siete expedientes más. El banco recurrió. En el juego: Bastante menos efecto que antes.
  - Lo que no se contó: (medido) Vancouver puso un impuesto a los pisos vacíos: bajaron 1,5 puntos, pero el alquiler no bajó.
  - Fuentes: <https://www.boe.es/> <https://www.eldiario.es/catalunya/ayuntamiento-barcelona-expropia-primera-banco_1_1496019.amp.html> <https://cdhowe.org/publication/ripple-effects-impact-empty-homes-tax-housing-market/>
- **Parque público de alquiler** — 🔴 Izquierda. Construir mucha vivienda pública, como en Viena.
  - Qué es: El Estado construye y alquila viviendas a precio asequible. En Viena vive así casi la mitad de la gente.
  - Origen: Modelo de Viena. Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: casas nuevas +30 mil/año (empieza 2 años después, al máximo en 4 años); gasto público +0,3 pts PIB (al máximo en 2 años); hijos por mujer +0,05 (empieza 3 años después, al máximo en 6 años); ánimo de jóvenes (tendencia) +1,5 (empieza 3 años después, al máximo en 6 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +3.
  - Etiquetas: ▲ Vivienda, ▲ Gasto.
  - 👍 Baja el alquiler para siempre. 👎 Tarda años y cuesta mucho.
  - Sorpresas posibles: Se hacen menos pisos privados: compiten por el suelo (malo; 45 % de probabilidad; tarda 3 años; casas nuevas −12 mil/año).
  - En la vida real: *Como se esperaba* (Viena). Se esperaba o se buscaba: Alquiler asequible para muchos. Pasó: Cerca del 45 % vive en vivienda social, y donde hay más, también es más fácil que baje el alquiler privado.
  - Lo que no se contó: (discutido) Francia: según un borrador, cada vivienda social desplazó entre 0,8 y 1,5 privadas, porque compiten por el suelo. En Estados Unidos otro estudio ve un efecto menor: dos privadas menos por cada tres con ayuda.
  - Fuentes: <https://www.wien.gv.at/> <https://collections.fes.de/publikationen/download/pdf/1962520> <https://repositum.tuwien.at/handle/20.500.12708/80288?mode=full> <https://www.tresor.economie.gouv.fr/Articles/29de1e68-feb9-4f53-bbce-c2348133ba9a/files/ec7f2a78-a34e-445c-9d4b-e9685b62a5fd> <https://www.nber.org/papers/w8709>
- **Avales para la primera vivienda** — 🟣 Transversal. El Estado avala la entrada de la hipoteca joven.
  - Qué es: Los jóvenes no necesitan ahorrar el 20 % de entrada: el Estado avala esa parte ante el banco.
  - Origen: España, línea de avales ICO (2023). Ejecución: de gestión (riesgo medio).
  - Efectos: gasto público +0,01 pts PIB; ánimo de jóvenes (tendencia) +0,4 (al máximo en 2 años); hijos por mujer +0,003 (empieza 2 años después, al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +3.
  - Etiquetas: ▲ Compra joven, ▲ Precios.
  - 👍 Ayuda a comprar sin ahorros previos. 👎 Llega a poca gente y puede subir los precios.
  - Sorpresas posibles: Los precios suben y se comen parte de la ayuda (malo; 35 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) −1).
  - En la vida real: *Se quedó corto* (España, avales ICO). Se esperaba o se buscaba: Unas 50.000 compras. Pasó: 8.549 hasta octubre de 2025, con 207 M€ de los 2.500 previstos. En el juego: Mucho menos efecto que antes.
  - Lo que no se contó: (medido) Reino Unido: en Londres subieron los precios sin construirse más, y ganaron más las promotoras.
  - Fuentes: <https://www.ico.es/> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/vivienda-agenda-urbana/paginas/2024/210524-rodriguez-santander-convenio-mivau-ico.aspx> <https://www.boe.es/boe/dias/2026/07/02/pdfs/BOE-A-2026-14404.pdf> <https://eprints.lse.ac.uk/120627>
- **Más suelo para construir** — 🔵 Derecha. Liberar suelo y acelerar licencias.
  - Qué es: Más terrenos pueden urbanizarse y las licencias se conceden más deprisa, para que haya más pisos.
  - Origen: Propuestas de partidos de derecha; reforma de la ley del suelo. Ejecución: autonómica (resultado más variable).
  - Efectos: casas nuevas +25 mil/año (empieza 2 años después, al máximo en 5 años); ánimo de jóvenes (tendencia) +1,5 (empieza 3 años después, al máximo en 5 años); productividad +0,2 % (empieza 2 años después, al máximo en 3 años); hijos por mujer +0,02 (empieza 4 años después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▲ Oferta, ▼ Suelo libre.
  - 👍 Más oferta baja los precios. 👎 Tarda años y ocupa territorio.
  - Sorpresas posibles: Se construye en zonas inundables (malo; 35 % de probabilidad; tarda 4 años; daños climáticos +30 %) · Demasiado crédito al ladrillo: pincha la burbuja (malo; 30 % de probabilidad; tarda 7 años; productividad −0,4 %).
  - En la vida real: *Como se esperaba* (Auckland (Nueva Zelanda), 2016). Se esperaba o se buscaba: Construir más y frenar los precios. Pasó: Récord de construcción. A los 6 años, el alquiler de 3 habitaciones era entre un 22 y un 35 % menor de lo que habría sido, aunque no todos los cálculos lo confirman. En el juego: Más efecto que antes.
  - Lo que no se contó: (solo indicios) La ley española de 1998 también quería abaratar la vivienda, y llegó una burbuja alimentada por el crédito. No se sabe cuánto pesó la ley.
  - Fuentes: <https://www.boe.es/> <https://ideas.repec.org/p/cyc/wpaper/016.html> <https://economics.yale.edu/research/cfp-1863-impact-upzoning-housing-construction-auckland> <https://recyt.fecyt.es/index.php/CyTET/article/download/118153/85022/501182>
- **Prioridad nacional en vivienda pública** — 🔵⏩ Extrema derecha. Los españoles, primero en la vivienda pública.
  - Qué es: En las listas de vivienda pública tienen preferencia las personas con nacionalidad española.
  - Origen: Programas de partidos de extrema derecha. Ejecución: autonómica (resultado más variable). ⚖️ Podría ser recurrida.
  - Efectos: ánimo de jóvenes (tendencia) +0,5 (al máximo en 2 años); inmigración neta −20 mil/año (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +1.
  - Etiquetas: ▲ Para españoles, ▲ Recurso.
  - 👍 Prioriza a quien lleva más tiempo esperando. 👎 Choca con la igualdad ante la ley y la UE.
  - Sorpresas posibles: Familias extranjeras con niños quedan en la pobreza (malo; 50 % de probabilidad; tarda 3 años; pobreza de mayores +0,4 pts).
  - En la vida real: *Sin caso evaluado*. Pasó: No hemos encontrado una evaluación de esta medida.
  - Lo que no se contó: (medido) Dinamarca recortó ayudas a los refugiados: trabajaron más solo al principio. Sus hijos estudiaron menos y casi doblaron los delitos.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229> <https://www.aeaweb.org/doi/10.1257/pol.20220062> <https://docs.iza.org/dp17244.pdf>

### Familia y vivienda · ¿ponemos tope al precio del alquiler?
«No tocar»: Topes solo donde los piden las comunidades.

- **Ampliar los topes al alquiler** — 🔴 Izquierda. Más zonas con precio máximo de alquiler.
  - Qué es: En las zonas caras, el alquiler no puede pasar de un precio de referencia.
  - Origen: España, Ley de Vivienda (2023). Ejecución: autonómica (resultado más variable).
  - Efectos: casas disponibles para vivir −60 mil (empieza 1 año después, al máximo en 4 años); casas nuevas −8 mil/año (empieza 1 año después, al máximo en 4 años); economía sumergida +0,12 pts PIB (al máximo en 3 años); ánimo de jóvenes (tendencia) +2 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +3.
  - Etiquetas: ▼ Alquiler, ▲ Pisos baratos, ▼ Contratos, ▼ Oferta, ▲ Sumergida, ▼ Obra nueva.
  - 👍 Alivio rápido para quien ya alquila. 👎 Desaparecen pisos del alquiler: se venden, pasan a temporada o se pagan en negro. Quien busca piso lo tiene más difícil y los caseros gastan menos en cuidarlos.
  - Sorpresas posibles: Cuesta mucho más encontrar piso: decenas de personas por anuncio (malo; 75 % de probabilidad; tarda 3 años; ánimo de jóvenes (tendencia) −5) · Muchos pisos pasan a alquilarse por temporada para esquivar el tope (malo; 60 % de probabilidad; tarda 2 años; casas disponibles para vivir −25 mil).
  - En la vida real: *Mixto* (Cataluña y Berlín). Se esperaba o se buscaba: Alquileres más baratos. Pasó: Cataluña, 2020-2022: un 5 % más baratos de media que sin tope, por la bajada de los caros (los baratos subieron), y un 10 % menos de contratos; otro estudio no ve menos oferta. Con el tope de 2024 subieron un 5,7 %, frente al 8,5 % de Madrid, y hubo un 20,5 % menos de anuncios. Berlín: bajó el precio, pero la oferta cayó hasta un 60 %. En el juego: Más probable que falten pisos.
  - Lo que no se contó: (medido) Lo que no se dijo: menos anuncios y pisos que pasan a temporada. Subieron los más baratos, así que ganó quien alquilaba caro.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2023-12203> <https://www.esade.edu/ecpol/es/publicaciones/los-efectos-de-la-limitacion-de-precios-de-los-alquileres-en-cataluna/> <https://documentos.fedea.net/pubs/ap/2026/ap2026-15.pdf> <https://ideas.repec.org/p/ieb/wpaper/doc2022-02.html> <https://www.ifo.de/en/node/69033>
- **Eliminar los topes al alquiler** — 🔵 Derecha. El precio lo fija el mercado.
  - Qué es: Desaparecen los precios máximos y cada propietario fija el alquiler.
  - Origen: Propuestas de partidos de derecha. Ejecución: normativa (se cumple casi entera).
  - Efectos: casas disponibles para vivir +50 mil (empieza 1 año después, al máximo en 4 años); casas nuevas +6 mil/año (empieza 1 año después, al máximo en 4 años); economía sumergida −0,09 pts PIB (al máximo en 3 años); ánimo de jóvenes (tendencia) −1,5 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 −2.
  - Etiquetas: ▲ Oferta, ▲ Alquiler, ▼ Sumergida, ▲ Obra nueva.
  - 👍 Más pisos en alquiler a medio plazo. 👎 Subidas para los inquilinos ahora, sobre todo en los pisos caros.
  - Sorpresas posibles: Vuelven pisos al alquiler (bueno; 60 % de probabilidad; tarda 3 años; ánimo de jóvenes (tendencia) +3).
  - En la vida real: *Mixto* (Argentina, 2023). Se esperaba o se buscaba: Más pisos y precios más bajos. Pasó: En la ciudad de Buenos Aires, el alquiler bajó un 33 % descontada la inflación. Pero otro índice dice que en el área metropolitana subió más que los precios. En el juego: Algo más probable que vuelvan pisos.
  - Lo que no se contó: (discutido) Los dos índices no coinciden: donde uno ve bajar el alquiler, el otro lo ve subir más que los precios.
  - Fuentes: <https://www.congreso.es/> <https://chequeado.com/el-explicador/alquileres-en-argentina-que-paso-con-los-precios-y-la-oferta-despues-de-la-derogacion-de-la-ley/>

### Inmigración · ¿cuánta inmigración para trabajar?
«No tocar»: Entradas según la senda prevista.

- **Regularización extraordinaria** — 🔴 Izquierda. Papeles para quien ya vive y trabaja aquí.
  - Qué es: Unas 500.000 personas que ya viven aquí sin papeles pueden trabajar legalmente y cotizar.
  - Origen: España, regularización de 2026. Ejecución: de gestión (riesgo medio).
  - Efectos: cotizaciones +0,15 pts PIB (al máximo en 2 años); economía sumergida −0,6 pts PIB (al máximo en 2 años); inmigración neta +15 mil/año (empieza 1 año después, al máximo en 3 años).
  - Etiquetas: ▲ Cotizantes, ▼ Sumergida.
  - 👍 Más cotizantes y menos economía sumergida. 👎 Miedo a que lleguen más, aunque en 2005 no pasó.
  - Sorpresas posibles: Llegan más personas en los años siguientes (malo; 10 % de probabilidad; tarda 2 años; inmigración neta +40 mil/año) · Pierden el empleo algunos trabajadores sin contrato (malo; 50 % de probabilidad; tarda 2 años; paro +0,1 pts).
  - En la vida real: *Mejor de lo esperado* (España, 2005). Se esperaba o se buscaba: Se temía un efecto llamada. Pasó: No lo hubo. Cada persona aportó unos 4.000 € al año en cotizaciones. En el juego: Mucho menos probable que lleguen más.
  - Lo que no se contó: (medido) España, 2005: cada persona regularizada aportó unos 4.000 € más en impuestos y no hubo efecto llamada. Pero se perdió empleo sin contrato entre la gente con pocos estudios, de aquí y de fuera.
  - Fuentes: <https://www.inclusion.gob.es/> <https://www.esade.edu/ecpol/es/la-nueva-regularizacion-de-inmigrantes-en-espana-que-nos-dice-la-evidencia/> <https://elobservatoriosocial.fundacionlacaixa.org/en/-/regularising-the-situation-of-the-immigrant-population-does-not-result-in-a-call-ef-fect-> <https://ideas.repec.org/a/ucp/jlabec/doi10.1086-730122.html>
- **Visados por puntos y homologación rápida** — 🟣 Transversal. Trabajadores para sectores que no encuentran gente.
  - Qué es: Se da visado a quien tiene la formación que falta (enfermería, construcción, campo) y se homologan sus títulos en meses, no años.
  - Origen: Canadá; catálogo de ocupaciones de difícil cobertura. Ejecución: de gestión (riesgo medio).
  - Efectos: inmigración neta +55 mil/año (empieza 1 año después, al máximo en 2 años); productividad +0,3 % (empieza 2 años después, al máximo en 3 años); gasto público +0,02 pts PIB.
  - Etiquetas: ▲ Trabajadores, ▲ Alquiler.
  - 👍 Cubre empleos vacantes y suma cotizantes. 👎 Presiona la vivienda y los servicios.
  - Sorpresas posibles: Sube el alquiler en las ciudades (malo; 55 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) −2) · Muchos titulados acaban en trabajos por debajo de sus estudios (malo; 50 % de probabilidad; tarda 3 años; productividad −0,12 %).
  - En la vida real: *Como se esperaba* (Canadá). Se esperaba o se buscaba: Atraer a gente cualificada. Pasó: Quien entra por puntos gana unos 62.800 dólares al año siguiente, frente a unos 43.000 del sueldo mediano del país.
  - Lo que no se contó: (medido) Canadá: el 25,2 % de los inmigrantes trabaja por debajo de sus estudios, frente al 19,1 % de los nacidos allí.
  - Fuentes: <https://www.canada.ca/en/immigration-refugees-citizenship.html> <https://www.canada.ca/en/immigration-refugees-citizenship/corporate/transparency/committees/cimm-oct-30-2025/levels.html> <https://www150.statcan.gc.ca/n1/pub/71-222-x/71-222-x2026002-eng.htm>
- **Endurecer entrada y reagrupación** — 🔵 Derecha. Más requisitos para venir y traer familia.
  - Qué es: Para venir a trabajar o traer a la familia hacen falta más ingresos, contrato previo e idioma.
  - Origen: Dinamarca y Reino Unido tras el Brexit. Ejecución: de gestión (riesgo medio).
  - Efectos: inmigración neta −60 mil/año (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 +1 · 💼 0 · 🎒 0.
  - Etiquetas: ▼ Llegadas, ▼ Cotizantes.
  - 👍 Inmigración más ordenada y seleccionada. 👎 Menos cotizantes en un país que envejece.
  - Sorpresas posibles: Entra menos gente de Europa, pero más de otros países (malo; 40 % de probabilidad; tarda 2 años; inmigración neta +60 mil/año) · Faltan trabajadores en campo y cuidados (malo; 50 % de probabilidad; tarda 3 años; productividad −0,3 %) · Se modera el alquiler en las ciudades (bueno; 40 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) +1,5) · Faltan cuidadores y nadie ocupa esos puestos (malo; 50 % de probabilidad; tarda 2 años; cobertura pública de dependencia −2 pts).
  - En la vida real: *Se quedó corto* (Reino Unido, tras el Brexit). Se esperaba o se buscaba: Bajar la inmigración. Pasó: Subió hasta el récord de 906.000 en 2023: vino menos gente de Europa y mucha más de fuera. Bajó a la mitad tras endurecer otra vez en 2024. En el juego: Ahora puede fallar y entrar más gente.
  - Lo que no se contó: (medido) Reino Unido cerró en 2025 el visado de cuidadores con 111.000 puestos sin cubrir. El año anterior ya había 30.000 cuidadores británicos menos.
  - Fuentes: <https://www.oecd.org/migration/> <https://www.gov.uk/government/publications/migration-advisory-committee-report-on-net-migration/net-migration-report-accessible> <https://centreforcare.ac.uk/wp-content/uploads/2026/04/Crisis-to-chronic-shortage-WP7-April-2026-FINAL.pdf> <https://www.kingsfund.org.uk/insight-and-analysis/blogs/overseas-recruitment-short-term-fix-end>
- **Inmigración casi cero y deportaciones** — 🔵⏩ Extrema derecha. Cerrar casi todas las entradas y expulsar irregulares.
  - Qué es: Casi nadie puede venir a trabajar y se expulsa a quien no tiene papeles.
  - Origen: Programas de partidos de extrema derecha. Ejecución: de gestión (riesgo medio). ⚖️ Podría ser recurrida.
  - Efectos: inmigración neta −240 mil/año (al máximo en 2 años); productividad −0,8 % (empieza 1 año después, al máximo en 3 años); cobertura pública de dependencia −5 pts (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 +2 · 💼 −1 · 🎒 −1.
  - Etiquetas: ▼ Llegadas, ▼ Cuidados.
  - 👍 Menos presión en vivienda y servicios. 👎 Faltan cuidadoras y cotizantes; choca con tratados.
  - Sorpresas posibles: Muchas madres dejan de trabajar: no hay quien cuide (malo; 65 % de probabilidad; tarda 2 años; actividad de 16 a 54 años −0,5 pts) · Los mayores reciben menos cuidados y enferman antes (malo; 40 % de probabilidad; tarda 3 años; esperanza de vida −0,1 años).
  - En la vida real: *En marcha* (Estados Unidos, 2025-2026). Se esperaba o se buscaba: Más empleo para los nacidos allí. Pasó: Las llegadas netas caen de 2,7 millones a unas 321.000. En la construcción, el empleo de los nacidos allí bajó un 3 %. En el juego: Igual: menos crecimiento.
  - Lo que no se contó: (medido) Estados Unidos: con más deportaciones hubo un 7,5 % menos de cuidadores a domicilio y los mayores con sanidad para pobres tuvieron un 23 % menos de probabilidad de recibir cuidado profesional en casa. También trabajaron menos las madres nacidas allí con más estudios.
  - Fuentes: <https://www.oecd.org/migration/> <https://fortune.com/2026/05/05/ice-deportations-us-born-job-losses-study/> <https://www.equitablegrowth.org/?p=8587> <https://hrs.isr.umich.edu/bibcite/reference/20008> <https://docs.iza.org/dp15821.pdf>

### Inmigración · ¿cómo recuperamos a los jóvenes que se fueron?
«No tocar»: Sin plan propio.

- **Rebaja fiscal a jóvenes que vuelvan** — 🟣 Transversal. Menos IRPF unos años a quien vuelva.
  - Qué es: Quien vuelve a España tras trabajar fuera paga mucho menos IRPF durante 5 años.
  - Origen: Portugal («IRS Jovem»); Plan Retorno de España. Ejecución: normativa (se cumple casi entera).
  - Efectos: emigración de jóvenes −12 mil/año (al máximo en 2 años); impuestos −0,05 pts PIB de ingresos. Ánimo inmediato 👴 0 · 💼 0 · 🎒 +3.
  - Etiquetas: ▼ Fuga, ▼ Impuestos.
  - 👍 Recupera talento formado aquí. 👎 Trato distinto a quien nunca se fue.
  - Sorpresas posibles: El descuento lo cobra también quien iba a volver igual (malo; 60 % de probabilidad; tarda 3 años; impuestos −0,05 pts PIB de ingresos).
  - En la vida real: *Se quedó corto* (Portugal). Se esperaba o se buscaba: Frenar la marcha de los jóvenes. Pasó: Costó 693 M€ en 2026 y el FMI pide quitarlo: no hay prueba clara de que retenga a nadie. El plan de retorno suma 36.000 personas desde 2019. En el juego: La mitad de efecto que antes.
  - Lo que no se contó: (medido) Italia: volvió un 27 % más de gente, y un estudio ve que puede pagarse solo si se dirige a jóvenes con estudios. El Gobierno lo recortó en 2024: costaba unos 1.300 M€ al año.
  - Fuentes: <https://www.oecd.org/migration/> <https://eco.sapo.pt/2026/05/06/fmi-pede-que-governo-reverta-irs-jovem-aumenta-custos-e-cria-distorcoes/> <https://eco.sapo.pt/2025/07/18/mais-de-36-mil-emigrantes-usaram-o-programa-regressar/> <https://docs.iza.org/dp17224.pdf> <https://www.swissinfo.ch/eng/analysis-tax-break-clampdown-adds-to-italian-brain-drain-fears/72893097>
- **Homologación rápida e integración** — 🟣 Transversal. Títulos reconocidos en meses y clases de idioma.
  - Qué es: Los títulos de fuera se reconocen en pocos meses. Una enfermera extranjera trabaja de enfermera, no de limpiadora.
  - Origen: Recomendación de la OCDE. Ejecución: de gestión (riesgo medio).
  - Efectos: productividad +0,3 % (empieza 2 años después, al máximo en 3 años); gasto público +0,03 pts PIB; cobertura pública de dependencia +2 pts (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +1.
  - Etiquetas: ▲ Títulos, ▲ Gestión.
  - 👍 Aprovecha la formación que ya existe. 👎 Exige más personal en la administración.
  - Sorpresas posibles: Médicos con título aprobado que no pueden ejercer su especialidad (malo; 45 % de probabilidad; tarda 2 años; cobertura pública de dependencia −1 pts).
  - En la vida real: *Se quedó corto* (España, norma de 2022). Se esperaba o se buscaba: Resolver cada título en 6 meses. Pasó: El plazo no se cumple de forma general. En 2025 se resolvieron 85.564, el doble que en 2024, y quedaban 79.280. En el juego: Tarda un año más en notarse.
  - Lo que no se contó: (medido) En 2025 se aprobaron 30.303 títulos de medicina, pero sin la especialidad reconocida no se puede trabajar de especialista en la sanidad pública.
  - Fuentes: <https://www.oecd.org/migration/> <https://www.ciencia.gob.es/Noticias/2026/abril/Morant-presenta-informe-homologaciones-2025.html> <https://valenciaplaza.com/gobierno-nueva-norma-simplificar-homologacion-titulos> <https://maldita.es/prebunking/20260427/homologacion-titulos-medicina-extranjeros/> <https://www.elespanol.com/invertia/observatorios/sanidad/20260430/espana-unico-pais-ue-no-exige-examen-clinico-supervision-medicos-extranjeros/1003744229003_0.html>

### Estado · ¿qué hacemos con el gasto público?
«No tocar»: Gasto como ahora.

- **Renta básica universal** — ⏪🔴 Extrema izquierda. Un ingreso para todos, sin condiciones.
  - Qué es: Toda persona adulta cobra unos 500 € al mes, trabaje o no. Se paga con más impuestos a las rentas altas.
  - Origen: Programas de extrema izquierda; ensayo en Finlandia (2017). Ejecución: de gestión (riesgo medio).
  - Efectos: gasto público +3,8 pts PIB (al máximo en 3 años); impuestos +3 pts PIB de ingresos (al máximo en 3 años); desigualdad (Gini) −0,05 (al máximo en 3 años); pobreza de mayores −4 pts (al máximo en 3 años); actividad de 16 a 54 años −1 pts (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 +2 · 💼 −3 · 🎒 +5.
  - Etiquetas: ▼ Pobreza, ▲ Impuestos.
  - 👍 Acaba con la pobreza extrema. 👎 Muy cara; puede reducir horas trabajadas.
  - Sorpresas posibles: Más gente de la prevista deja de trabajar (malo; 55 % de probabilidad; tarda 2 años; actividad de 16 a 54 años −0,7 pts).
  - En la vida real: *Mixto* (Finlandia, 2017-2018). Se esperaba o se buscaba: Que los parados trabajaran más. Pasó: Casi no cambió el empleo, pero vivían mejor. Fue una prueba con 2.000 parados: nadie la ha aplicado a todo un país. En el juego: Se deja de trabajar menos que antes.
  - Lo que no se contó: (medido) Ensayo en Estados Unidos con 1.000 dólares al mes: se trabajó 1,3 horas menos a la semana, y la mejora del ánimo se apagó tras el primer año.
  - Fuentes: <https://www.kela.fi/> <https://stm.fi/en/-/perustulokokeilun-tulokset-tyollisyysvaikutukset-vahaisia-toimeentulo-ja-psyykkinen-terveys-koettiin-paremmaksi> <https://www.nber.org/system/files/working_papers/w32719/w32719.pdf>
- **Reforzar la sanidad pública** — 🔴 Izquierda. Más médicos, enfermeras y prevención.
  - Qué es: Se contratan más profesionales y se invierte en prevención. Las listas de espera bajan y se vive más.
  - Origen: Propuestas de partidos de izquierda y sindicatos. Ejecución: autonómica (resultado más variable).
  - Efectos: gasto público +0,4 pts PIB (al máximo en 2 años); esperanza de vida +0,4 años (empieza 3 años después, al máximo en 8 años); ánimo de pensionistas (tendencia) +1,5 (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 +3 · 💼 +2 · 🎒 0.
  - Etiquetas: ▲ Esperanza de vida, ▲ Gasto.
  - 👍 Más salud y menos bajas laborales. 👎 Más gasto y más años de pensión.
  - Sorpresas posibles: Más dinero y más personal, pero las listas casi no bajan (malo; 50 % de probabilidad; tarda 4 años; esperanza de vida −0,15 años).
  - En la vida real: *Mixto* (España, recortes de 2010-2014). Se esperaba o se buscaba: Aquí sirve el caso contrario: recortar sin dañar la salud. Pasó: El gasto sanitario bajó un 14 %. La salud empeoró poco, y crecieron las listas de espera. En el juego: Alarga la vida menos que antes.
  - Lo que no se contó: (medido) Reino Unido: con más dinero y más personal que en 2019, se atendió a menos pacientes por trabajador y las listas apenas bajaron.
  - Fuentes: <https://www.sanidad.gob.es/> <https://mpra.ub.uni-muenchen.de/79736/> <https://pmc.ncbi.nlm.nih.gov/articles/PMC6603467> <https://ifs.org.uk/publications/fiscal-implications-public-service-productivity> <https://ifs.org.uk/articles/why-isnt-hospital-productivity-growth-bringing-down-waiting-list-more-quickly>
- **Digitalizar la administración** — 🟣 Transversal. Trámites online y menos papeleo.
  - Qué es: La administración trabaja en digital. Las medidas se aplican mejor y a largo plazo se ahorra dinero.
  - Origen: Plan de Digitalización de las AA. PP. (fondos europeos). Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: capacidad administrativa +0,12 (empieza 1 año después, al máximo en 4 años); gasto público +0,05 pts PIB; gasto público −0,25 pts PIB (empieza 4 años después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▲ Ejecución, ▼ Gasto futuro.
  - 👍 Todas las demás medidas funcionan mejor. 👎 Cuesta al principio y tarda en dar fruto.
  - Sorpresas posibles: Muchos mayores no consiguen cita ni saben hacer el trámite (malo; 60 % de probabilidad; tarda 1 año; ánimo de pensionistas (tendencia) −1,5).
  - En la vida real: *Mixto* (Estonia). Se esperaba o se buscaba: Ahorrar tiempo y dinero. Pasó: El Gobierno dice que la firma digital ahorra un 2 % del PIB al año, pero sale de suponer que cada persona se ahorra 5 días de trabajo.
  - Lo que no se contó: (solo indicios) Muchos mayores se quedan fuera. En 2022 el Defensor del Pueblo actuó por las citas de la Seguridad Social, y Hacienda tuvo que atender en persona a los mayores de 65.
  - Fuentes: <https://administracionelectronica.gob.es/> <https://www.itu.int/en/ITU-D/Regional-Presence/AsiaPacific/Documents/Events/2017/Sep-SCEG2017/SESSION-1_Estonia_Mr_Hannes_Astok.pdf> <https://www.defensordelpueblo.es/noticias/inicia-dos-actuaciones-oficio/> <https://www.defensordelpueblo.es/noticias/afecta-arrendatarios-inmuebles-sujetos-iva/>
- **Recortes generales del gasto** — 🔵 Derecha. Bajar el gasto un 1 % del PIB.
  - Qué es: Se recorta un 1 % del PIB en gasto público: unos 17.000 M€ al año en personal, obras y subvenciones.
  - Origen: Grecia y Portugal (2011-2014). Ejecución: normativa (se cumple casi entera).
  - Efectos: gasto público −1 pts PIB (al máximo en 2 años); esperanza de vida −0,2 años (empieza 2 años después, al máximo en 5 años); paro +0,3 pts (dura 3 años); capacidad administrativa −0,04 (al máximo en 2 años). Ánimo inmediato 👴 −4 · 💼 −3 · 🎒 −3.
  - Etiquetas: ▼ Deuda, ▼ Servicios.
  - 👍 Baja la deuda y la prima de riesgo. 👎 Peores servicios y más paro a corto plazo.
  - Sorpresas posibles: Más listas de espera y bajas cuestan dinero en otra partida (malo; 50 % de probabilidad; tarda 3 años; gasto público +0,3 pts PIB) · Crece el enfado con la política (malo; 60 % de probabilidad; tarda 2 años; ánimo de trabajadores (tendencia) −1,5).
  - En la vida real: *Se quedó corto* (Europa, 2010-2012). Se esperaba o se buscaba: Que recortar apenas frenara la economía. Pasó: El FMI admitió que se había subestimado el daño: hasta 1,6 € menos de PIB por euro recortado. En el juego: Sube el paro unos años; la vida se acorta menos que antes.
  - Lo que no se contó: (medido) Europa: por cada 1 % que una región recorta, los partidos extremos ganan unos 3 puntos y vota menos gente.
  - Fuentes: <https://www.imf.org/> <https://www.imf.org/en/publications/wp/issues/2016/12/31/growth-forecast-errors-and-fiscal-multipliers-40200> <https://euobserver.com/economic/118644> <https://cepr.org/voxeu/columns/political-disruptions-fiscal-austerity>
- **Recentralizar el Estado** — 🔵⏩ Extrema derecha. Suprimir competencias autonómicas para ahorrar.
  - Qué es: Sanidad, educación y otras competencias vuelven al Estado central para evitar duplicidades.
  - Origen: Programas de partidos de extrema derecha. Ejecución: normativa (se cumple casi entera). ⚖️ Podría ser recurrida.
  - Efectos: gasto público −0,2 pts PIB (empieza 2 años después, al máximo en 4 años); paro +0,12 pts (empieza 2 años después, dura 3 años); capacidad administrativa −0,05 (al máximo en 3 años). Ánimo inmediato 👴 −1 · 💼 −2 · 🎒 −2.
  - Etiquetas: ▼ Gasto, ▲ Reforma constitucional.
  - 👍 Ahorra estructuras duplicadas. 👎 Exige reformar la Constitución; años de transición.
  - Sorpresas posibles: Los pueblos pierden voz y servicios (malo; 50 % de probabilidad; tarda 2 años; población rural −0,4 pts).
  - En la vida real: *Se quedó corto* (Dinamarca, fusión de municipios de 2007 (lo más parecido)). Se esperaba o se buscaba: Ahorrar al unir administraciones. Pasó: Ahorraron en oficinas y carreteras, pero ese dinero se gastó en otras cosas: el total no bajó. En el juego: La mitad de ahorro que antes.
  - Lo que no se contó: (medido) Dinamarca: al fusionar municipios, la gente sintió que contaba menos. Otro estudio ve que el malestar casi desapareció en 14 años.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229> <https://tidsskrift.dk/politik/article/view/27404> <https://doaj.org/article/232b64797b044a67a99841ff4a3a6e6c> <https://cambridge.org/core/journals/american-political-science-review/article/jurisdiction-size-and-local-democracy-evidence-on-internal-political-efficacy-from-large-scale-municipal-reform/6C7167E8E634CE75B8C4EC4D81B333B6> <https://ecpr.eu/Events/Event/PaperDetails/64303>

### Pensiones · ¿añadimos ahorro privado a la pensión?
«No tocar»: Solo pensión pública.

- **Planes de empresa automáticos** — 🟣 Transversal. Te apuntan a un plan; puedes salirte.
  - Qué es: Cada mes, un 3 % de tu sueldo va a un plan de pensiones de empresa. Si no quieres, te sales.
  - Origen: Reino Unido (2012); recomendado por la OCDE. Ejecución: de gestión (riesgo medio).
  - Efectos: ahorro privado para la pensión +140 (pensión complementaria) (al máximo en 6 años); impuestos −0,05 pts PIB de ingresos; ánimo de trabajadores (tendencia) −0,5. Ánimo inmediato 👴 0 · 💼 −1 · 🎒 0.
  - Etiquetas: ▲ Tu pensión, ▼ Nómina.
  - 👍 Ahorro sin esfuerzo para millones. 👎 Menos sueldo disponible hoy.
  - Sorpresas posibles: Parte del ahorro se compensa con más deudas (malo; 55 % de probabilidad; tarda 3 años; ahorro privado para la pensión −25 (pensión complementaria)).
  - En la vida real: *Como se esperaba* (Reino Unido, desde 2012). Se esperaba o se buscaba: Que casi todo el mundo ahorrara. Pasó: Solo un 9 % se sale del plan.
  - Lo que no se contó: (medido) Reino Unido: quien ahorra a la fuerza también se endeuda más, unas 7 libras al mes por cada 33 a 39 que guarda.
  - Fuentes: <https://www.oecd.org/pensions/> <https://www.gov.uk/government/publications/automatic-enrolment-evaluation-report-2019/automatic-enrolment-evaluation-report-2019> <https://nber.org/papers/w32100>
- **Mochila austriaca** — 🔵 Derecha. Un fondo por trabajador que va contigo.
  - Qué es: La empresa aporta cada mes a un fondo a tu nombre. Si te despiden o cambias de trabajo, el dinero va contigo.
  - Origen: Austria (2003). Ejecución: de gestión (riesgo medio).
  - Efectos: ahorro privado para la pensión +90 (pensión complementaria) (al máximo en 6 años); paro −0,05 pts (empieza 1 año después, al máximo en 2 años); cotizaciones −0,1 pts PIB (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▲ Tu pensión, ▼ Cotizaciones.
  - 👍 Facilita cambiar de trabajo y ahorrar. 👎 Resta dinero a la caja común.
  - Sorpresas posibles: Cambiar de empleo es más fácil: menos paro (bueno; 40 % de probabilidad; tarda 3 años; paro −0,1 pts).
  - En la vida real: *Mixto* (Austria, 2003). Se esperaba o se buscaba: Facilitar el cambio de empleo y dar una rentabilidad del 6 %. Pasó: Ya al aprobarla se esperaba que rindiera menos. No hemos encontrado un efecto claro en el paro.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido. El aviso de la tarjeta es una suposición del juego.
  - Fuentes: <https://www.oecd.org/pensions/> <https://www.eurofound.europa.eu/en/publications/all/parliament-passes-reform-severance-pay> <https://ideas.repec.org/a/ces/ifodic/v5y2007i04p41-48.html>
- **Capitalización individual privada** — 🔵⏩ Extrema derecha. Cada uno se paga su pensión con una cuenta privada.
  - Qué es: Las cotizaciones de los jóvenes van a una cuenta privada a su nombre. Mientras, alguien tiene que seguir pagando a los jubilados de hoy.
  - Origen: Chile (1981). Ejecución: de gestión (riesgo medio).
  - Efectos: ahorro privado para la pensión +380 (pensión complementaria) (al máximo en 25 años); cotizaciones −1,4 pts PIB (al máximo en 10 años); pensión nueva (tasa de sustitución) −15 % (empieza 4 años después, al máximo en 25 años). Ánimo inmediato 👴 −1 · 💼 +2 · 🎒 +1.
  - Etiquetas: ▲ Cuenta propia, ▲ Déficit transición.
  - 👍 Cada uno ve y es dueño de su ahorro. 👎 Transición muy cara y comisiones altas.
  - Sorpresas posibles: Las comisiones de las gestoras se comen el ahorro (malo; 55 % de probabilidad; tarda 4 años; ahorro privado para la pensión −120 (pensión complementaria)) · Las mujeres, con carreras más cortas, ahorran mucho menos (malo; 60 % de probabilidad; tarda 5 años; desigualdad (Gini) +0,005).
  - En la vida real: *Se quedó corto* (Chile, 1981). Se esperaba o se buscaba: Pensiones suficientes con el ahorro de cada uno. Pasó: Al trabajador medio que se jubiló en 2015 le tocaba cerca del 38 % de su sueldo. En 2025 hubo que reformar el sistema. En el juego: Igual: las comisiones se comen parte.
  - Lo que no se contó: (medido) De 30 países que privatizaron, 18 dieron marcha atrás. No cotizó más gente, y las mujeres salieron peor.
  - Fuentes: <https://www.oecd.org/pensions/> <https://www.imf.org/-/media/files/publications/wp/2021/english/wpiea2021232-print-pdf.pdf.md> <https://www.oecd.org/en/publications/pensions-at-a-glance-2025-country-notes_8a53ef12-en/chile_99e9160c-en.html> <https://www.ilo.org/publications/reversing-pension-privatizations-rebuilding-public-pension-systems-eastern>

### Escudos exteriores · ¿cómo nos protegemos de la energía cara?
«No tocar»: Calendario actual: cierre nuclear 2027-2035.

- **Empresa pública de energía** — ⏪🔴 Extrema izquierda. Nacionalizar las grandes eléctricas.
  - Qué es: El Estado compra o controla las grandes eléctricas y fija precios.
  - Origen: Programas de extrema izquierda. Ejecución: de inversión (riesgo alto, puede retrasarse). ⚖️ Podría ser recurrida.
  - Efectos: dependencia energética −0,15 (empieza 2 años después, al máximo en 4 años); gasto público +0,35 pts PIB (al máximo en 3 años); productividad −0,2 % (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 +2 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▼ Dependencia, ▲ Gasto.
  - 👍 Precios más estables para las familias. 👎 Muy caro y riesgo de recursos de los accionistas.
  - Sorpresas posibles: La empresa pública pierde dinero y hay que cubrirlo (malo; 30 % de probabilidad; tarda 3 años; gasto público +0,15 pts PIB).
  - En la vida real: *Se quedó corto* (Nottingham (Reino Unido), 2015-2020). Se esperaba o se buscaba: Luz más barata con una empresa municipal. Pasó: Quebró en 5 años y costó al menos 38 millones de libras. Era una comercializadora pequeña. En el juego: Ahora puede dar pérdidas.
  - Lo que no se contó: (medido) Francia obligó a su eléctrica pública a vender barato a la competencia. Hoy arrastra una gran deuda y necesita unos 460.000 M€ hasta 2040.
  - Fuentes: <https://www.boe.es/> <https://westbridgfordwire.com/?p=168525> <https://en.wikipedia.org/wiki/Robin_Hood_Energy> <https://www.publicsenat.fr/actualites/economie/endettee-et-face-a-un-mur-dinvestissements-la-cour-des-comptes-alerte-sur-la-sante-financiere-dedf>
- **Acelerar renovables y baterías** — 🟣 Transversal. Más sol, viento y almacenamiento.
  - Qué es: Más parques solares y eólicos, baterías y bombeo. España depende menos del gas que compra fuera.
  - Origen: Plan Nacional Integrado de Energía y Clima (PNIEC). Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: dependencia energética −0,35 (empieza 3 años después, al máximo en 5 años); productividad +0,3 % (empieza 3 años después, al máximo en 5 años); gasto público +0,2 pts PIB (al máximo en 3 años); daños climáticos −10 % (empieza 4 años después, al máximo en 6 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +2.
  - Etiquetas: ▼ Dependencia, ▲ Inversión.
  - 👍 Energía propia y más barata a largo plazo. 👎 Inversión grande y redes por construir.
  - Sorpresas posibles: Sobra luz al mediodía y falta red: se tira energía y se quema gas (malo; 60 % de probabilidad; tarda 3 años; dependencia energética +0,08) · Con la luz regalada a ratos, algunos inversores se retiran (malo; 35 % de probabilidad; tarda 4 años; productividad −0,1 %).
  - En la vida real: *Como se esperaba* (España, 2019-2024). Se esperaba o se buscaba: Bajar el precio de la luz. Pasó: En la primera mitad de 2024, la luz al por mayor costó hasta un 40 % menos de lo que habría costado sin las nuevas placas y molinos, según el Banco de España. En el juego: Ahora también ayuda a crecer.
  - Lo que no se contó: (medido) España: 397 horas con la luz a precio negativo a comienzos de 2026. Se desperdicia más energía limpia: del 1,8 % al 7,2 % en los tres meses tras el apagón de 2025, y se quema más gas para dar estabilidad.
  - Fuentes: <https://www.miteco.gob.es/> <https://www.energias-renovables.com/panorama/el-banco-de-espaa-estima-una-20240904> <https://repositorio.bde.es/bitstream/123456789/37593/1/be2403-art09.pdf> <https://www.pv-magazine.com/2026/06/17/spain-records-397-hours-of-negatives-prices-in-q1/> <https://ember-energy.org/es/analisis/desligados-como-espana-rompio-el-vinculo-entre-el-gas-y-el-precio-de-la-electricidad-gracias-a-las-energias-renovables/> <https://www.woodmac.com/press-releases/spains-renewable-sector-has-lost-140-million-to-grid-constraints-as-curtailment-remains-elevated-since-april-2025-blackout/>
- **Alargar las nucleares** — 🔵 Derecha. Mantenerlas abiertas más allá de 2035.
  - Qué es: Las centrales nucleares siguen funcionando 10 o 20 años más en lugar de cerrar.
  - Origen: Bélgica alargó dos reactores (2023). Ejecución: normativa (se cumple casi entera).
  - Efectos: dependencia energética −0,15 (empieza 1 año después, al máximo en 2 años); gasto público +0,03 pts PIB. Ánimo inmediato 👴 0 · 💼 +1 · 🎒 0.
  - Etiquetas: ▼ Dependencia, ▲ Residuos.
  - 👍 Energía estable sin emisiones. 👎 Residuos y coste de mantenerlas.
  - Sorpresas posibles: Se instalan menos renovables de lo previsto (malo; 35 % de probabilidad; tarda 5 años; dependencia energética +0,05).
  - En la vida real: *Costó más* (Alemania, que hizo lo contrario). Se esperaba o se buscaba: Dejar atrás el riesgo nuclear. Pasó: Quemó más carbón: entre 3.000 y 8.000 M€ de coste social al año, sobre todo por aire sucio.
  - Lo que no se contó: (discutido) Dos estudios coinciden en que abarata la luz de 2028 a 2030. Uno, pagado por Greenpeace, calcula que después la encarece, porque frena hasta 26.130 M€ en renovables.
  - Fuentes: <https://www.iaea.org/> <https://researchonline.lse.ac.uk/id/eprint/113634> <https://www.eldebate.com/economia/20260209/informes-contra-nucleares-estrategas-moncloa-admiten-extender-almaraz-reduciria-precio-luz_382636.html> <https://www.elsaltodiario.com/energia-nuclear/prorroga-almaraz-estudio-alivio-momentaneo-dano-estructural> <https://theobjective.com/economia/energia/2026-02-03/prorrogar-almaraz-factura/>
- **Bajar impuestos a los carburantes** — 🟣 Transversal. Gasolina y gasóleo más baratos.
  - Qué es: Se bajan los impuestos de la gasolina y el gasóleo. Llenar el depósito cuesta unos 10 € menos.
  - Origen: Bonificación de 20 céntimos, España (2022). Ejecución: normativa (se cumple casi entera).
  - Efectos: dependencia energética +0,12; impuestos −0,15 pts PIB de ingresos; ánimo de trabajadores cada año +1 (dura 2 años). Ánimo inmediato 👴 +2 · 💼 +3 · 🎒 +2.
  - Etiquetas: ▼ Precios hoy, ▲ Dependencia.
  - 👍 Alivio inmediato para todos. 👎 Se sigue consumiendo igual: más dependencia.
  - Sorpresas posibles: La ayuda se la llevan sobre todo quienes más conducen: los de más renta (malo; 70 % de probabilidad; tarda 0 años; desigualdad (Gini) +0,002).
  - En la vida real: *Se quedó corto* (España, 2022). Se esperaba o se buscaba: Rebajar 20 céntimos por litro. Pasó: En el diésel llegaron unos 14. Las petroleras se quedaron 723 M€, según un estudio. En el juego: Alivia menos que antes.
  - Lo que no se contó: (medido) España, 2022: el tercio más rico se llevó casi el 40 % del dinero, porque conduce más.
  - Fuentes: <https://www.boe.es/> <https://www.motorpasion.com/industria/cara-b-descuento-gobierno-para-gasolina-diesel-petroleras-retorcieron-para-llevarse-700-millones-estudio> <https://www.autofacil.es/gasolineras-ganaron-descuento-20-centimos/> <https://www.eldiario.es/1_b6996e>
- **Salir del Pacto Verde europeo** — 🔵⏩ Extrema derecha. Más gas y carbón para abaratar la energía.
  - Qué es: España deja de cumplir los objetivos climáticos de la UE para usar más gas y carbón.
  - Origen: Programas de partidos de extrema derecha. Ejecución: normativa (se cumple casi entera). ⚖️ Podría ser recurrida.
  - Efectos: dependencia energética +0,2 (al máximo en 2 años); productividad +0,1 % (al máximo en 2 años); daños climáticos +40 % (empieza 2 años después, al máximo en 6 años). Ánimo inmediato 👴 +1 · 💼 +2 · 🎒 −2.
  - Etiquetas: ▼ Precios hoy, ▲ Daños clima.
  - 👍 Energía más barata a corto plazo. 👎 Sanciones de la UE y más dependencia del gas.
  - Sorpresas posibles: El aire más sucio adelanta muertes (malo; 50 % de probabilidad; tarda 4 años; esperanza de vida −0,08 años).
  - En la vida real: *Se quedó corto* (Estados Unidos, 2017-2020). Se esperaba o se buscaba: Que volviera el carbón y su empleo. Pasó: Cerraron 79 centrales de carbón y se perdieron 13.000 empleos. En el juego: Menos crecimiento que antes.
  - Lo que no se contó: (discutido) Estados Unidos: el propio Gobierno calculó en 2018 hasta 1.400 muertes más al año por aire sucio. En el cálculo final cambió el método y ya no salían.
  - Fuentes: <https://ec.europa.eu/> <https://www.yahoo.com/news/trump-love-affair-dirty-coal-100000787.html> <https://eos.org/opinions/affordable-clean-energy-rule-threatens-progress-of-clean-air-act>

### Escudos exteriores · ¿cómo nos protegemos de las guerras comerciales?
«No tocar»: Exportar a los socios de siempre.

- **Diversificar exportaciones** — 🟣 Transversal. Vender a más países: Asia, América, África.
  - Qué es: Ayudas y acuerdos para que las empresas vendan en más países. Si un socio pone aranceles, duele menos.
  - Origen: Acuerdos de la UE con Japón y Mercosur; ICEX. Ejecución: de gestión (riesgo medio).
  - Efectos: dependencia comercial −0,3 (empieza 2 años después, al máximo en 4 años); gasto público +0,05 pts PIB. Ánimo inmediato 👴 0 · 💼 0 · 🎒 +1.
  - Etiquetas: ▼ Dependencia, ▲ Gestión.
  - 👍 Menos golpes por los aranceles de otros. 👎 Lento y exige esfuerzo de las pymes.
  - En la vida real: *Mixto* (Australia, aranceles de China de 2020). Se esperaba o se buscaba: Vender en otros países. Pasó: El carbón y la cebada encontraron comprador, a peor precio. El vino, no.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.icex.es/> <https://www.ussc.edu.au/chinas-trade-restrictions-on-australian-exports> <https://pc.gov.au/news-media/articles/our-trade-fortunes>
- **Fabricar aquí productos clave** — 🟣 Transversal. Chips, medicamentos y baterías, más cerca.
  - Qué es: Se ayuda a abrir fábricas en España de productos que faltaron en la pandemia.
  - Origen: PERTE de semiconductores; Ley Europea de Chips. Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: dependencia de suministros −0,2 (empieza 3 años después, al máximo en 4 años); gasto público +0,2 pts PIB (al máximo en 3 años); productividad +0,2 % (empieza 4 años después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▼ Dependencia, ▲ Gasto.
  - 👍 Menos parones si se rompen las cadenas. 👎 Producir aquí es más caro.
  - Sorpresas posibles: Las fábricas piden más ayudas para no irse (malo; 55 % de probabilidad; tarda 4 años; gasto público +0,1 pts PIB).
  - En la vida real: *Se quedó corto* (España, plan de chips). Se esperaba o se buscaba: Invertir 12.250 M€. Pasó: En abril de 2026 había adjudicados 2.513 M€. Los auditores europeos ven improbable la meta de la UE. En el juego: Menos efecto que antes.
  - Lo que no se contó: (medido) Estados Unidos: cada empleo de las fábricas de chips cuesta unos 185.000 dólares al año en ayudas, según el Instituto Peterson.
  - Fuentes: <https://ec.europa.eu/> <https://www.elindependiente.com/economia/2026/04/24/espana-queda-chips-pinchazo-fondos-europeos/amp/> <https://data.consilium.europa.eu/doc/document/ST-10046-2025-INIT/es/pdf> <https://www.piie.com/sites/default/files/2025-01/piieb25-1.pdf>
- **Especializarse en turismo y coches** — 🔵 Derecha. Apostar por lo que mejor sabemos hacer.
  - Qué es: Se concentran las ayudas en turismo y automoción, donde España ya es fuerte.
  - Origen: Debate de política industrial en España. Ejecución: normativa (se cumple casi entera).
  - Efectos: dependencia comercial +0,25 (al máximo en 2 años); productividad +0,2 % (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 0.
  - Etiquetas: ▲ Crecimiento, ▲ Dependencia.
  - 👍 Más crecimiento en los años buenos. 👎 Más golpe en las crisis.
  - Sorpresas posibles: Más pisos pasan a ser turísticos (malo; 60 % de probabilidad; tarda 2 años; casas disponibles para vivir −40 mil) · Vivir en zonas turísticas se pone más caro (malo; 50 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) −1,5).
  - En la vida real: *Mixto* (Municipios turísticos de Andalucía, 2022). Se esperaba o se buscaba: Más renta gracias al turismo. Pasó: Su renta es el 92,7 % de la media andaluza. En el juego: Menos crecimiento que antes.
  - Lo que no se contó: (discutido) Según un grupo ecologista, el turismo añadió 3.800 € al precio medio de una casa entre 2019 y 2025.
  - Fuentes: <https://www.oecd.org/> <https://www.publico.es/sociedad/oro-conil-turismo-lepe-fresa.html> <https://www.theolivepress.es/spain-news/2026/07/03/cheap-flights-and-mass-tourism-are-adding-e3800-to-the-cost-of-the-average-spanish-home-new-report-warns/>

### Escudos exteriores · ¿cómo nos protegemos de los tipos de interés?
«No tocar»: Deuda como ahora.

- **Alargar el plazo de la deuda** — 🟣 Transversal. Bonos a 10-30 años: las subidas tardan en llegar.
  - Qué es: El Tesoro pide prestado a más años. Si el BCE sube los tipos, la factura sube mucho más despacio.
  - Origen: Estrategia del Tesoro español desde 2012. Ejecución: normativa (se cumple casi entera).
  - Efectos: dependencia de los tipos −0,3 (al máximo en 3 años); gasto público +0,05 pts PIB.
  - Etiquetas: ▼ Dependencia, ▲ Coste hoy.
  - 👍 Protege de las subidas del BCE. 👎 Pagar a largo plazo cuesta algo más hoy.
  - En la vida real: *Como se esperaba* (España, 2014-2025). Se esperaba o se buscaba: Protegerse de las subidas de tipos. Pasó: La deuda pasó de 6,2 a 7,9 años de plazo, con un coste medio del 2,3 %. En el juego: Igual.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.tesoro.es/> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/economia-comercio-empresa/paginas/2025/280525-tesoro-publico.aspx>
- **Fomentar hipotecas a tipo fijo** — 🟣 Transversal. Ventajas a las hipotecas de cuota fija.
  - Qué es: Las familias con hipoteca fija pagan la misma cuota aunque suban los tipos.
  - Origen: En España son mayoría desde 2021. Ejecución: normativa (se cumple casi entera).
  - Efectos: dependencia de los tipos −0,15 (al máximo en 3 años); ánimo de jóvenes (tendencia) +0,5 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▼ Dependencia, ▲ Cuota estable.
  - 👍 Familias más protegidas. 👎 La cuota inicial suele ser más alta.
  - Sorpresas posibles: Nadie vende para no perder su hipoteca barata: menos casas en venta (malo; 50 % de probabilidad; tarda 4 años; ánimo de jóvenes (tendencia) −1,5).
  - En la vida real: *En marcha* (España, 2025). Se esperaba o se buscaba: Que las cuotas no salten con el euríbor. Pasó: El 61,3 % de las hipotecas nuevas ya es a tipo fijo. No hemos encontrado cuánto protegió.
  - Lo que no se contó: (medido) Estados Unidos: cuando suben los tipos, nadie quiere perder su hipoteca barata y no se muda. Hay menos casas en venta y los precios subieron un 8 %.
  - Fuentes: <https://www.bde.es/> <https://www.ine.es/dyngs/Prensa/es/H1025.htm> <https://www.federalreserve.gov/econres/feds/files/2024088r1pap.pdf>
- **Plan de reducción de la deuda** — 🔵 Derecha. Superávit para bajar la deuda año a año.
  - Qué es: Se gasta algo menos de lo que se ingresa para que la deuda baje poco a poco.
  - Origen: Reglas fiscales de la UE (2024). Ejecución: normativa (se cumple casi entera).
  - Efectos: gasto público −0,6 pts PIB (al máximo en 2 años); paro +0,18 pts (dura 3 años); dependencia de los tipos −0,1 (empieza 2 años después, al máximo en 4 años). Ánimo inmediato 👴 −2 · 💼 −2 · 🎒 −1.
  - Etiquetas: ▼ Deuda, ▼ Servicios.
  - 👍 Más margen para la próxima crisis. 👎 Menos gasto e inversión ahora.
  - Sorpresas posibles: Edificios y carreteras envejecen: se dejó de invertir (malo; 55 % de probabilidad; tarda 5 años; productividad −0,35 %).
  - En la vida real: *Mejor de lo esperado* (Portugal, 2020-2024). Se esperaba o se buscaba: Una deuda del 95,9 % del PIB y un superávit del 0,2 %. Pasó: 94,9 % y 0,7 %. Ayudó mucho que la economía creciera más de lo previsto.
  - Lo que no se contó: (medido) Portugal: la deuda bajó en parte por no invertir. Hospitales, escuelas y carreteras públicas se gastan más deprisa de lo que se renuevan.
  - Fuentes: <https://ec.europa.eu/> <https://www.cfp.pt/en/publications/budget-outturn/general-government-budget-outturn-in-2024> <https://portugaldecoded.substack.com/p/budget-surplus-exceedes-projections> <https://s3.amazonaws.com/real.stlouisfed.org/wp/2026/2026-016.pdf>
- **Plan fiscal más flexible con Bruselas** — 🔴 Izquierda. Más margen de gasto, más años para cumplir.
  - Qué es: España pide a la Comisión Europea un plan de 7 años en lugar de 4 para reducir el déficit.
  - Origen: Marco de gobernanza fiscal de la UE (2024). Ejecución: normativa (se cumple casi entera).
  - Efectos: gasto público +0,35 pts PIB; paro −0,1 pts (dura 3 años); dependencia de los tipos +0,1 (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 +1 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▲ Margen, ▲ Prima de riesgo.
  - 👍 Permite invertir ahora. 👎 Más deuda y más riesgo con los mercados.
  - En la vida real: *En marcha* (España, plan de 7 años). Se esperaba o se buscaba: Que el gasto no crezca más de un 3,7 % en 2025. Pasó: El Gobierno preveía un 4,1 %. En 2026 la UE le dejó desviarse por el gasto en defensa.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://ec.europa.eu/> <https://data.consilium.europa.eu/doc/document/ST-5014-2025-INIT/en/pdf> <https://www.lamoncloa.gob.es/lang/en/gobierno/news/paginas/2025/20250430-annual-progress-report.aspx>

### Sistemas del país · ¿quién cuida de los mayores dependientes?
«No tocar»: La lista de espera sigue.

- **Ampliar la Ley de Dependencia** — 🔴 Izquierda. Más dinero para plazas y ayudas.
  - Qué es: Más financiación para residencias, centros de día y ayudas a domicilio.
  - Origen: España, Ley 39/2006. Ejecución: autonómica (resultado más variable).
  - Efectos: cobertura pública de dependencia +12 pts (al máximo en 3 años); gasto público +0,25 pts PIB (al máximo en 2 años). Ánimo inmediato 👴 +4 · 💼 +2 · 🎒 0.
  - Etiquetas: ▼ Lista de espera, ▲ Gasto.
  - 👍 Menos espera y más mujeres pueden trabajar. 👎 Las comunidades tardan en ejecutarlo.
  - Sorpresas posibles: Listas de espera: la ayuda llega tarde a mucha gente (malo; 50 % de probabilidad; tarda 2 años; cobertura pública de dependencia −4 pts) · Menos mayores ingresan en el hospital sin necesidad (bueno; 55 % de probabilidad; tarda 3 años; gasto público −0,06 pts PIB) · Muchas cuidadoras dejan su empleo a cambio de una paga pequeña (malo; 40 % de probabilidad; tarda 2 años; actividad de 16 a 54 años −0,2 pts).
  - En la vida real: *Se quedó corto* (España, desde 2006). Se esperaba o se buscaba: Atender en menos de 180 días. Pasó: 341 días de media en 2025. Ese año murieron 32.704 personas en lista de espera. En el juego: Ahora puede haber listas de espera.
  - Lo que no se contó: (medido) Lo bueno que no se contó: menos ingresos evitables en el hospital. Lo malo: en Murcia, solo trabajaba el 21 % de quienes cobraban la paga por cuidar en casa.
  - Fuentes: <https://www.boe.es/buscar/act.php?id=BOE-A-2006-21990> <https://blogs.uned.es/catedraunedfuenlabrada/wp-content/uploads/sites/313/2026/07/XXVI-DICTAMEN-OBSERVATORIO-DE-LA-DEPENDENCIA.pdf> <https://sid-inico.usal.es/?p=331186> <https://documentos.fedea.net/pubs/fpp/2026/07/FPP2026-04.pdf> <https://recyt.fecyt.es/index.php/res/article/download/65520/39795/201012>
- **Seguro de dependencia con cotización** — 🟣 Transversal. Una cotización propia paga los cuidados.
  - Qué es: Cada nómina paga una pequeña cotización para un seguro que cubre los cuidados de larga duración.
  - Origen: Alemania (1995). Ejecución: de gestión (riesgo medio).
  - Efectos: cobertura pública de dependencia +16 pts (empieza 1 año después, al máximo en 3 años); gasto público +0,2 pts PIB (al máximo en 2 años); impuestos +0,2 pts PIB de ingresos; paro +0,1 pts (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 +3 · 💼 −1 · 🎒 0.
  - Etiquetas: ▼ Lista de espera, ▼ Nómina.
  - 👍 Financiación estable y propia. 👎 Otra cotización más en la nómina.
  - Sorpresas posibles: Los cuidados cuestan más de lo previsto (malo; 50 % de probabilidad; tarda 4 años; gasto público +0,1 pts PIB).
  - En la vida real: *Costó más* (Alemania). Se esperaba o se buscaba: Pagar los cuidados con una pequeña cotización. Pasó: Hubo que subirla al 3,6 % en 2025 para no quedarse sin dinero. En el juego: Ahora puede costar más.
  - Lo que no se contó: (medido) Japón: el gasto se dobló en 10 años.
  - Fuentes: <https://www.oecd.org/health/> <https://www.bundesgesundheitsministerium.de/presse/pressemitteilungen/bundesrat-billigt-stabilisierung-der-pflegefinanzen> <https://www.osipp.osaka-u.ac.jp/archives/DP/2014/DP2014E004.pdf>
- **Teleasistencia y cuidados en casa** — 🟣 Transversal. Atender en casa para retrasar la residencia.
  - Qué es: Más ayuda a domicilio y aparatos para pedir ayuda. Los mayores viven en su casa más tiempo.
  - Origen: Estrategia de cuidados en España; Dinamarca. Ejecución: autonómica (resultado más variable).
  - Efectos: cobertura pública de dependencia +7 pts (al máximo en 2 años); gasto público +0,07 pts PIB. Ánimo inmediato 👴 +2 · 💼 +1 · 🎒 0.
  - Etiquetas: ▲ Cobertura, ▲ Gasto.
  - 👍 Más barato que una residencia. 👎 No sirve para la dependencia grave.
  - En la vida real: *Se quedó corto* (Reino Unido, gran ensayo). Se esperaba o se buscaba: Menos ingresos en el hospital. Pasó: Ingresó el 46,8 % con teleasistencia y el 49,2 % sin ella: no es una diferencia segura, y salió cara. En el juego: Igual: cuida mejor, pero no ahorra.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.imserso.es/> <https://pmc.ncbi.nlm.nih.gov/articles/PMC3684109> <https://pmc.ncbi.nlm.nih.gov/articles/PMC4204660>
- **Cotizar por las cuidadoras familiares** — 🔴 Izquierda. Quien cuida a un familiar no pierde su pensión.
  - Qué es: El Estado paga la cotización de quien deja de trabajar para cuidar a un familiar, casi siempre una mujer.
  - Origen: España: convenio especial de cuidadores no profesionales. Ejecución: de gestión (riesgo medio).
  - Efectos: cuidadoras que no dejan su empleo +30 % (al máximo en 2 años); gasto público +0,08 pts PIB. Ánimo inmediato 👴 +2 · 💼 +2 · 🎒 0.
  - Etiquetas: ▲ Cuidadoras, ▲ Gasto.
  - 👍 Evita lagunas en su pensión. 👎 No crea plazas nuevas.
  - Sorpresas posibles: A muchas mujeres les cuesta volver a su empleo (malo; 45 % de probabilidad; tarda 3 años; actividad de 16 a 54 años −0,2 pts).
  - En la vida real: *Mixto* (España, 2012-2021). Se esperaba o se buscaba: Que quien cuida no pierda su pensión. Pasó: Había 179.829 cotizando. Al tener que pagarlo ellas, quedaron 7.304. Cuando volvió a pagar el Estado, subieron a 59.000. En el juego: Igual: funciona si paga el Estado.
  - Lo que no se contó: (solo indicios) El 87 % de quienes se apuntan son mujeres. Ayuda a su pensión, pero en Murcia solo trabajaba el 21 % de quienes cuidaban. No está probado que sea por la paga.
  - Fuentes: <https://www.imserso.es/> <https://www.inclusion.gob.es/ca/w/la-seguridad-social-registra-26.414-convenios-especiales-de-cuidadores-no-profesionales> <https://www.inclusion.gob.es/w/el-gobierno-mejora-la-cobertura-de-los-cuidadores-no-profesionales-de-personas-dependientes> <https://imserso.es/documents/20123/11151726/cecuidadores_20260731.pdf/b09c6113-c735-cfea-0f40-bb01a9673745> <https://recyt.fecyt.es/index.php/res/article/download/65520/39795/201012>
- **Copago más alto según renta** — 🔵 Derecha. Quien más tiene paga más por su plaza.
  - Qué es: Las personas con más pensión o patrimonio pagan una parte mayor de su residencia o ayuda.
  - Origen: Debate en el Consejo Territorial de Servicios Sociales. Ejecución: autonómica (resultado más variable).
  - Efectos: parte que paga el usuario en dependencia +12 % (al máximo en 2 años); cobertura pública de dependencia +3 pts (empieza 1 año después, al máximo en 2 años). Ánimo inmediato 👴 −3 · 💼 0 · 🎒 0.
  - Etiquetas: ▼ Gasto, ▼ Ánimo.
  - 👍 Ahorra y llega a más gente. 👎 Algunas familias renuncian a la ayuda.
  - Sorpresas posibles: Algunos mayores renuncian a cuidados y acaban en el hospital (malo; 50 % de probabilidad; tarda 2 años; esperanza de vida −0,08 años).
  - En la vida real: *Mixto* (España, copago de medicinas de 2012 (lo más parecido)). Se esperaba o se buscaba: Bajar el gasto. Pasó: En tres grupos de medicinas, el consumo cayó de golpe, pero luego volvió a crecer y compensó una parte.
  - Lo que no se contó: (medido) España, 2012: hasta un 7 % de los pensionistas dejó de tomar alguna medicina por el precio.
  - Fuentes: <https://www.imserso.es/> <https://pubmed.ncbi.nlm.nih.gov/27125567/> <https://www.saludyfarmacos.org/?p=50239>

### Sistemas del país · ¿cómo luchamos contra la economía sumergida?
«No tocar»: Controles como ahora.

- **Más inspectores de Trabajo y Hacienda** — 🔴 Izquierda. Doblar las inspecciones.
  - Qué es: Se contratan más inspectores que revisan empresas y contratos.
  - Origen: Plan Estratégico de la Inspección de Trabajo. Ejecución: de gestión (riesgo medio).
  - Efectos: economía sumergida −0,8 pts PIB (empieza 1 año después, al máximo en 3 años); gasto público +0,03 pts PIB.
  - Etiquetas: ▼ Sumergida, ▲ Gestión.
  - 👍 Recupera cotizaciones perdidas. 👎 Más cargas para las pymes.
  - Sorpresas posibles: Cierran pequeños negocios que vivían de no declarar (malo; 50 % de probabilidad; tarda 2 años; paro +0,06 pts) · Los inspeccionados siguen declarando más años después (bueno; 55 % de probabilidad; tarda 4 años; economía sumergida −0,3 pts PIB).
  - En la vida real: *Como se esperaba* (España, 2025). Se esperaba o se buscaba: Sacar a la luz empleo oculto. Pasó: Más de 122.000 empleos aflorados, un 0,6 % del total, con un 35 % más de personal en 5 años. En el juego: Aflora menos que antes.
  - Lo que no se contó: (medido) En Estados Unidos, tras una inspección cierran más pequeñas empresas (de 1,2 a 6 puntos más), sobre todo las que ocultaban ingresos. En Reino Unido, los inspeccionados declaran más durante 5 a 8 años.
  - Fuentes: <https://www.mites.gob.es/> <https://www.bolsamania.com/noticias/economia/economia--la-inspeccion-de-trabajo-afloro-mas-de-122000-empleos-en-2025-y-recupero-51-millones-de-euros-en-salarios--22024440.html> <https://pmc.ncbi.nlm.nih.gov/articles/PMC9485024> <https://warwick.ac.uk/fac/soc/economics/research/workingpapers/2019/twerp_1198_advani.pdf>
- **Factura electrónica obligatoria** — 🟣 Transversal. Todas las facturas, digitales y comprobables.
  - Qué es: Todas las empresas facturan con un programa que Hacienda puede comprobar.
  - Origen: Ley Crea y Crece y sistema Verifactu. Ejecución: de gestión (riesgo medio).
  - Efectos: economía sumergida −0,6 pts PIB (empieza 1 año después, al máximo en 4 años); capacidad administrativa +0,03 (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 −1 · 🎒 0.
  - Etiquetas: ▼ Sumergida, ▼ Papeleo.
  - 👍 Difícil esconder ventas. 👎 Cuesta adaptarse a los pequeños negocios.
  - Sorpresas posibles: Cierran algunos negocios pequeños que no se adaptan (malo; 45 % de probabilidad; tarda 1 año; paro +0,05 pts).
  - En la vida real: *Como se esperaba* (Italia, 2019). Se esperaba o se buscaba: Recuperar IVA que no se pagaba. Pasó: Entre 1.700 y 2.100 M€ más de IVA el primer año, un 0,1 % del PIB. En el juego: Bastante menos dinero que antes.
  - Lo que no se contó: (medido) Perú: algunas empresas cerraron nada más anunciarse, antes de que fuera obligatoria.
  - Fuentes: <https://sede.agenciatributaria.gob.es/> <https://link.springer.com/10.1007/s10797-023-09820-x> <https://www.ncbi.nlm.nih.gov/pmc/articles/PMC9168443/>
- **Menos controles a las pymes** — 🔵 Derecha. Menos burocracia para negocios pequeños.
  - Qué es: Los negocios pequeños tienen menos inspecciones y trámites.
  - Origen: Propuestas de partidos de derecha y de las asociaciones de autónomos. Ejecución: normativa (se cumple casi entera).
  - Efectos: economía sumergida +1 pts PIB (empieza 1 año después, al máximo en 2 años); productividad +0,25 % (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 0.
  - Etiquetas: ▼ Papeleo, ▲ Sumergida.
  - 👍 Más tiempo para trabajar y crecer. 👎 Más fácil no declarar.
  - En la vida real: *Mixto* (Dinamarca, desde 2006). Se esperaba o se buscaba: Menos papeleo para las pymes. Pasó: Un estudio pagado por la patronal de los auditores calcula 1.500 millones de coronas perdidas al año. El Gobierno no lo vio así: las empresas se ahorraron 1.600 y solo encontró más errores en el IVA. Se volvió atrás en parte. En el juego: Igual: se declara menos.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.ata.es/> <https://nyheder.tv2.dk/samfund/2018-12-07-advarede-forgaeves-regeringen-for-14-aar-siden-nu-mister-statskassen-halvanden-milliard-om-aaret> <https://em.dk/media/14585/undersoegelse-af-det-fremadrettede-behov-for-revisionspligt.pdf>
- **Amnistía fiscal** — 🔵 Derecha. Aflorar dinero oculto pagando un poco.
  - Qué es: Quien tenía dinero sin declarar puede regularizarlo pagando un impuesto bajo, sin sanción.
  - Origen: España (2012). Ejecución: normativa (se cumple casi entera).
  - Efectos: deuda (de golpe) −0,1 pts PIB (una vez); economía sumergida +1,2 pts PIB (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 −2 · 🎒 −1.
  - Etiquetas: ▲ Ingreso hoy, ▲ Fraude futuro.
  - 👍 Recauda algo de inmediato. 👎 Enseña que defraudar sale barato.
  - Sorpresas posibles: Quien se acogió paga menos después: espera otra amnistía (malo; 50 % de probabilidad; tarda 2 años; impuestos −0,06 pts PIB de ingresos).
  - En la vida real: *Se quedó corto* (España, 2012). Se esperaba o se buscaba: Recaudar 2.500 M€. Pasó: Unos 1.200 M€, la mitad. Salieron a la luz 40.000 M€, pero se pagó de media un 3 %, no el 10 % anunciado. El Tribunal Constitucional la anuló en 2017. En el juego: Recauda menos que antes.
  - Lo que no se contó: (medido) Toscana (Italia): quien se acogió a una amnistía pagó después un 5,3 % menos. Un experimento en Estados Unidos no vio ese efecto.
  - Fuentes: <https://www.boe.es/> <https://www.eldiario.es/papeles-castellana/amnistia-fiscal-rajoy-dinero-opaco_1_3959136.html> <https://www.idealista.com/news/node/570091> <https://link.springer.com/article/10.1007/s40888-023-00297-9>

### Sistemas del país · ¿qué hacemos con los robots y la IA?
«No tocar»: Dejar que avance sola.

- **Impuesto a los robots y la IA** — 🔴 Izquierda. Las máquinas que sustituyen empleo cotizan.
  - Qué es: Las empresas pagan una cotización por los robots o programas que hacen el trabajo de personas.
  - Origen: Propuesto en el Parlamento Europeo (2017, rechazado). Ejecución: normativa (se cumple casi entera).
  - Efectos: cotizaciones +0,2 pts PIB (empieza 1 año después, al máximo en 3 años); automatización −6 pts del índice (al máximo en 6 años); productividad −0,4 % (empieza 1 año después, al máximo en 4 años). Ánimo inmediato 👴 +1 · 💼 +1 · 🎒 0.
  - Etiquetas: ▲ Ingresos, ▼ Inversión.
  - 👍 Las pensiones no dependen solo de los salarios. 👎 Frena la modernización.
  - Sorpresas posibles: Fábricas sin robots pierden frente a las de fuera (malo; 50 % de probabilidad; tarda 4 años; paro +0,1 pts).
  - En la vida real: *Mixto* (Corea del Sur, 2018). Se esperaba o se buscaba: Frenar la automatización y proteger el empleo. Pasó: Se instalaron un 28 % menos de robots que en Japón, sin efecto claro en el empleo. En el juego: Igual: frena robots y crecimiento.
  - Lo que no se contó: (medido) España: las fábricas que pusieron robots crearon empleo. Lo perdieron las que no los pusieron, al no poder competir.
  - Fuentes: <https://www.europarl.europa.eu/> <https://itif.org/publications/2026/02/09/industries-impacted-by-quasi-robot-tax-south-korea-reduced-industrial-robot-installations/> <https://cepr.org/article/robots-and-firms>
- **Formación digital masiva** — 🟣 Transversal. Recualificar a quien pierda su empleo.
  - Qué es: Cursos para que quien pierda su trabajo por la automatización aprenda otro.
  - Origen: Plan Nacional de Competencias Digitales. Ejecución: de gestión (riesgo medio).
  - Efectos: gasto público +0,15 pts PIB (al máximo en 2 años); paro por automatización −0,6 pts (empieza 1 año después, al máximo en 3 años); productividad +0,5 % (empieza 2 años después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +2.
  - Etiquetas: ▼ Paro, ▲ Gasto.
  - 👍 Menos paro por la tecnología. 👎 No todos los cursos funcionan.
  - En la vida real: *Mixto* (Singapur y Francia). Se esperaba o se buscaba: Mejores empleos y sueldos. Pasó: Singapur: un curso corto subió el sueldo un 0,8 % y un título completo, un 5,8 %. Francia gastó 2.600 M€ en 2021, casi el doble de lo previsto, y tuvo fraudes.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.oecd.org/skills/> <https://sea.peoplemattersglobal.com/amp/news/employee-skilling/national-training-and-certification-system-wsq-helped-boost-wages-report-20871> <https://www.ccomptes.fr/system/files/2023-06/20230630-Formation-professionnelle-salaries.pdf>
- **Pensiones pagadas también con el capital** — 🔴 Izquierda. Impuestos a beneficios para la Seguridad Social.
  - Qué es: Una parte del impuesto de sociedades va a pagar pensiones, no solo las cotizaciones de las nóminas.
  - Origen: Propuestas sindicales y de partidos de izquierda. Ejecución: normativa (se cumple casi entera).
  - Efectos: cotizaciones +0,4 pts PIB (al máximo en 2 años); productividad −0,3 % (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 +1 · 💼 0 · 🎒 0.
  - Etiquetas: ▲ Ingresos, ▼ Inversión.
  - 👍 Protege las pensiones si bajan los salarios. 👎 Las empresas invierten algo menos.
  - Sorpresas posibles: Las empresas reparten menos dividendos y se recauda menos (malo; 55 % de probabilidad; tarda 2 años; cotizaciones −0,18 pts PIB).
  - En la vida real: *Sin caso evaluado* (Francia (CSG)). Se esperaba o se buscaba: Que también las rentas del capital paguen protección social. Pasó: Existe y se cobra a sueldos, pensiones y capital. No hemos encontrado una evaluación de su efecto en las pensiones.
  - Lo que no se contó: (medido) Francia subió en 2013 el impuesto a los dividendos: las empresas repartieron un 40 % menos y el Estado, que esperaba 400 M€ más, perdió 900. La inversión no cayó.
  - Fuentes: <https://www.ccoo.es/> <https://www.eurofound.europa.eu/en/publications/all/csg-tax-reform-or-social-insurance-reform> <https://halshs.archives-ouvertes.fr/halshs-02515994v1/file/n46-notesIPP-october2019.pdf>
- **Fomentar la IA en las empresas** — 🔵 Derecha. Ayudas fiscales para automatizar.
  - Qué es: Las empresas pagan menos impuestos si invierten en IA y robots.
  - Origen: Corea del Sur (incentivos 2010-2017); debate en la UE. Ejecución: normativa (se cumple casi entera).
  - Efectos: automatización +10 pts del índice (al máximo en 4 años); productividad +1 % (empieza 1 año después, al máximo en 4 años); paro por automatización +0,4 pts (al máximo en 3 años, dura 6 años); parte del PIB que va a salarios −1 pts (empieza 1 año después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 −1 · 🎒 +1.
  - Etiquetas: ▲ Productividad, ▼ Salarios % PIB.
  - 👍 Empresas más competitivas. 👎 Baja la parte del PIB que va a salarios.
  - Sorpresas posibles: Se contratan menos jóvenes para su primer empleo (malo; 50 % de probabilidad; tarda 2 años; ánimo de jóvenes (tendencia) −2).
  - En la vida real: *Se quedó corto* (Dinamarca, dos años después de adoptarla). Se esperaba o se buscaba: Un gran salto de productividad. Pasó: Sin efecto en sueldos ni horas: se descarta cualquier cambio mayor del 2 %. En el juego: Menos efecto que antes, en lo bueno y en lo malo.
  - Lo que no se contó: (discutido) Estados Unidos: en los empleos más expuestos a la IA hay un 19 % menos de jóvenes de 22 a 25 años de lo esperable. Los autores avisan de que no prueba que sea por la IA.
  - Fuentes: <https://www.oecd.org/digital/> <https://www.nber.org/papers/w33777> <https://digitaleconomy.stanford.edu/news/canariesaug26/>

### Sistemas del país · ¿cómo nos adaptamos al calor?
«No tocar»: Lo que hay.

- **Plan de adaptación al clima** — 🟣 Transversal. Proteger costas, ríos y ciudades.
  - Qué es: Obras y planes para que las DANA, sequías y olas de calor hagan menos daño.
  - Origen: España, PNACC 2021-2030. Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: daños climáticos −40 % (empieza 2 años después, al máximo en 6 años); gasto público +0,1 pts PIB (al máximo en 2 años); muertes por calor −30 % (empieza 2 años después, al máximo en 4 años). Ánimo inmediato 👴 +1 · 💼 0 · 🎒 +1.
  - Etiquetas: ▼ Daños, ▲ Gasto.
  - 👍 Ahorra reconstrucciones y vidas. 👎 Cuesta ahora y el ahorro no se ve.
  - Sorpresas posibles: Los barrios arreglados se encarecen (malo; 35 % de probabilidad; tarda 4 años; ánimo de jóvenes (tendencia) −0,8).
  - En la vida real: *Como se esperaba* (Europa). Se esperaba o se buscaba: Menos muertes por calor. Pasó: Sin la adaptación de este siglo, el calor de 2023 habría matado a un 80 % más de gente.
  - Lo que no se contó: (medido) Las calles más verdes y frescas pueden encarecerse y echar a los vecinos de siempre. En Barcelona, los barrios pobres están casi 1 °C más calientes.
  - Fuentes: <https://www.miteco.gob.es/> <https://sciencemediacentre.es/las-medidas-de-adaptacion-en-europa-evitaron-un-80-de-las-muertes-por-calor-en-2023> <https://climate-adapt.eea.europa.eu/es/news-archive/european-research-shows-heat-plans-save-lives> <https://ddd.uab.cat/pub/artpub/2025/338223/Anguelovski_NatCities.pdf> <https://igop.uab.cat/en/2026/06/29/the-heat-is-spreading-through-neighborhoods-the-most-disadvantaged-are-heating-up-1c-more-than-the-rest/>
- **Refugios climáticos para mayores** — 🟣 Transversal. Lugares frescos y avisos de calor.
  - Qué es: Bibliotecas y centros con aire acondicionado abiertos en olas de calor, y llamadas a mayores solos.
  - Origen: Barcelona; Plan de calor del Ministerio de Sanidad. Ejecución: autonómica (resultado más variable).
  - Efectos: muertes por calor −25 % (al máximo en 2 años); gasto público +0,02 pts PIB. Ánimo inmediato 👴 +2 · 💼 0 · 🎒 0.
  - Etiquetas: ▲ Vida, ▲ Gasto.
  - 👍 Barato y salva vidas. 👎 No evita los daños materiales.
  - Sorpresas posibles: Los más frágiles se quedan en casa y no llegan al refugio (malo; 45 % de probabilidad; tarda 2 años; muertes por calor +8 %).
  - En la vida real: *En marcha* (Barcelona). Se esperaba o se buscaba: Un lugar fresco cerca de cada casa. Pasó: Más de 500, a menos de 10 minutos a pie del 99 % de la gente. No hay estudio de vidas salvadas. Los planes de calor, en general, evitan un 25 % de las muertes extra. En el juego: Salva menos vidas que antes.
  - Lo que no se contó: (medido) España: lo que más ha bajado las muertes por calor es el aire acondicionado, no los avisos. Pero gasta luz y muchos inquilinos no pueden ponerlo.
  - Fuentes: <https://www.sanidad.gob.es/> <https://ajuntament.barcelona.cat/premsa/2026/06/16/barcelona-posa-en-marxa-mes-de-500-refugis-climatics-aquest-estiu-per-combatre-la-calor-prioritzant-els-barris-mes-vulnerables/> <https://climate-adapt.eea.europa.eu/es/news-archive/european-research-shows-heat-plans-save-lives> <https://www.eurekalert.org/news-releases/1029340> <https://igop.uab.cat/en/2026/06/29/the-heat-is-spreading-through-neighborhoods-the-most-disadvantaged-are-heating-up-1c-more-than-the-rest/>
- **Recortar el gasto en adaptación** — 🔵 Derecha. Ahorrar ahora en obras de adaptación.
  - Qué es: Se aplazan las obras de adaptación al clima para ahorrar.
  - Origen: Propuestas de recorte presupuestario. Ejecución: normativa (se cumple casi entera).
  - Efectos: gasto público −0,08 pts PIB; daños climáticos +40 % (empieza 3 años después, al máximo en 6 años); muertes por calor +20 % (empieza 2 años después, al máximo en 4 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 −1.
  - Etiquetas: ▼ Gasto, ▲ Daños.
  - 👍 Ahorro inmediato. 👎 Más daños y muertes por calor después.
  - En la vida real: *Sin caso evaluado*. Pasó: No hemos encontrado un recorte así evaluado. El juego supone lo contrario de adaptarse.
  - Lo que no se contó: No hemos encontrado ningún efecto oculto medido.
  - Fuentes: <https://www.imf.org/>

### Sistemas del país · ¿cómo frenamos la despoblación?
«No tocar»: Los pueblos siguen vaciándose.

- **Rebaja de cotizaciones en zonas vacías** — 🟣 Transversal. Contratar en provincias despobladas sale más barato.
  - Qué es: Las empresas de Soria, Cuenca o Teruel pagan menos cotización por cada empleado.
  - Origen: Soria, Cuenca y Teruel, desde 2022. Ejecución: normativa (se cumple casi entera).
  - Efectos: población rural +0,8 pts (empieza 1 año después, al máximo en 4 años); cotizaciones −0,03 pts PIB. Ánimo inmediato 👴 +1 · 💼 +1 · 🎒 0.
  - Etiquetas: ▲ Zonas rurales, ▼ Ingresos.
  - 👍 Ayuda a crear empleo en los pueblos. 👎 Efecto modesto y caro por empleo.
  - Sorpresas posibles: La rebaja va a sueldos y casi no crea empleo (malo; 50 % de probabilidad; tarda 2 años; población rural −0,25 pts).
  - En la vida real: *En marcha* (Soria, Cuenca y Teruel). Se esperaba o se buscaba: Unos 6.000 empleos si no se pagara nada de cotización. Pasó: La rebaja aprobada es mucho menor y aún no hay resultado medido.
  - Lo que no se contó: (medido) En los países nórdicos, estas rebajas acabaron en parte en sueldos algo más altos y crearon poco empleo.
  - Fuentes: <https://www.boe.es/> <https://sorianoticias.com/e-img/Informe_Ayudasfuncionamiento_Fase-2_8abril-2024_final.pdf> <https://ntnu.edu/documents/140152/1262212605/7_Stokke/07fcafc4-4627-4b6e-bf7e-9c90b22366f6>
- **Banda ancha y teletrabajo rural** — 🟣 Transversal. Internet rápido en todos los pueblos.
  - Qué es: Fibra y 5G en los pueblos para poder trabajar desde allí.
  - Origen: Plan de medidas ante el reto demográfico (2021). Ejecución: de inversión (riesgo alto, puede retrasarse).
  - Efectos: población rural +1 pts (empieza 2 años después, al máximo en 5 años); gasto público +0,05 pts PIB (al máximo en 2 años); productividad +0,1 % (empieza 2 años después, al máximo en 3 años). Ánimo inmediato 👴 +1 · 💼 +1 · 🎒 +1.
  - Etiquetas: ▲ Zonas rurales, ▲ Gasto.
  - 👍 Atrae a gente de las ciudades. 👎 Obras lentas en zonas remotas.
  - Sorpresas posibles: Las casas del pueblo se encarecen para los jóvenes de allí (malo; 40 % de probabilidad; tarda 3 años; ánimo de jóvenes (tendencia) −0,6).
  - En la vida real: *Mixto* (España). Se esperaba o se buscaba: Llevar fibra a los pueblos y frenar la despoblación. Pasó: La fibra ya llegaba al 60 % de las zonas rurales en 2020. Donde hay más, hay más población, pero puede ser al revés: se pone donde ya hay gente.
  - Lo que no se contó: (medido) Alemania: con internet rápido suben los precios de las casas en el campo. En España, los pueblos pequeños se encarecieron un 6,2 % tras la pandemia, frente al 1,2 % general.
  - Fuentes: <https://www.miteco.gob.es/> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/asuntos-economicos/Paginas/2021/190521-banda_ancha_rural.aspx> <https://repositorio.comillas.edu/bitstreams/ca093e0f-3aa0-4f90-8be5-decc4df010b1/download> <https://edoc.ub.uni-muenchen.de/35767/1/Krause_Simon.pdf> <https://www.theolivepress.es/spain-news/2021/11/04/analysis-how-the-pandemic-practice-of-working-from-home-is-driving-up-property-prices-in-rural-spain/>
- **Centralizar servicios en cabeceras** — 🔵 Derecha. Juntar consultorios y escuelas en la comarca.
  - Qué es: Los servicios de los pueblos pequeños se concentran en el pueblo principal de cada comarca.
  - Origen: Debate autonómico sobre mapa de servicios. Ejecución: autonómica (resultado más variable).
  - Efectos: gasto público −0,05 pts PIB (al máximo en 2 años); población rural −1 pts (empieza 1 año después, al máximo en 4 años). Ánimo inmediato 👴 −2 · 💼 0 · 🎒 0.
  - Etiquetas: ▼ Gasto, ▼ Zonas rurales.
  - 👍 Servicios mejores y más baratos. 👎 Acelera que se vacíen los pueblos.
  - Sorpresas posibles: Al cerrar la escuela, las familias se van (malo; 60 % de probabilidad; tarda 3 años; población rural −0,5 pts).
  - En la vida real: *Se quedó corto* (Dinamarca, fusión de municipios de 2007). Se esperaba o se buscaba: Ahorrar al concentrar servicios. Pasó: El gasto total no bajó. Los pueblos que perdieron su ayuntamiento perdieron vecinos. En el juego: La mitad de ahorro que antes.
  - Lo que no se contó: (medido) Dinamarca: al cerrar varias escuelas de pueblo en un municipio, esas zonas perdieron 7,6 puntos de población en 10 años.
  - Fuentes: <https://www.oecd.org/regional/> <https://tidsskrift.dk/politik/article/view/27404> <https://www.cbs.dk/en/articles/how-far-do-you-live-from-your-local-town-hall> <https://doi.org/10.1016/j.jrurstud.2021.09.016> <https://www.vive.dk/media/pure/4z6bg23v/31112133>

### Cotizaciones e impuestos · ¿quién paga más impuestos?
«No tocar»: IRPF como ahora.

- **Ampliar el ingreso mínimo vital** — 🔴 Izquierda. Más hogares pobres reciben una renta.
  - Qué es: Más familias sin ingresos suficientes cobran el ingreso mínimo, unos 600 € al mes por adulto.
  - Origen: España, ingreso mínimo vital (2020). Ejecución: de gestión (riesgo medio).
  - Efectos: gasto público +0,12 pts PIB (al máximo en 2 años); desigualdad (Gini) −0,006 (al máximo en 2 años); pobreza de mayores −0,6 pts (al máximo en 2 años). Ánimo inmediato 👴 +1 · 💼 0 · 🎒 +1.
  - Etiquetas: ▼ Pobreza, ▲ Gasto.
  - 👍 Reduce la pobreza infantil. 👎 Mucha gente con derecho no llega a pedirlo.
  - Sorpresas posibles: Algunos cobran en negro para no perder la ayuda (malo; 45 % de probabilidad; tarda 2 años; economía sumergida +0,12 pts PIB).
  - En la vida real: *Se quedó corto* (España, desde 2020). Se esperaba o se buscaba: Llegar a 850.000 hogares. Pasó: 284.000 en 2022 y 342.856 en 2023. Más de la mitad de quienes podían pedirlo no lo pidió. En el juego: Llega a menos gente que antes.
  - Lo que no se contó: (medido) Al principio, quien encontraba trabajo podía perder ayuda. En 2022 hubo que añadir un incentivo para que trabajar compensara, y en 2026 simplificarlo.
  - Fuentes: <https://www.seg-social.es/> <https://www.lamoncloa.gob.es/consejodeministros/paginas/enlaces/290520-enlace-imv.aspx> <https://theobjective.com/economia/2023-06-15/airef-ingreso-minimo-beneficiarios/> <https://www.diariodeleon.es/economia/240710/1575211/36-posibles-beneficiarios-cobraba-ingreso-minimo-2023.html> <https://www.lamoncloa.gob.es/serviciosdeprensa/notasprensa/inclusion/Paginas/2026/290426-incentivo-al-empleo.aspx>
- **IRPF más progresivo** — 🔴 Izquierda. Más impuestos a las rentas altas.
  - Qué es: Quien gana más de 100.000 € al año paga un tipo más alto.
  - Origen: Propuestas de partidos de izquierda. Ejecución: normativa (se cumple casi entera).
  - Efectos: impuestos +0,15 pts PIB de ingresos; desigualdad (Gini) −0,006 (al máximo en 2 años); productividad −0,15 % (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 0 · 💼 −1 · 🎒 0.
  - Etiquetas: ▲ Ingresos, ▼ Rentas altas.
  - 👍 Recauda de quien más gana. 👎 Algunos profesionales se van fuera.
  - Sorpresas posibles: Algunos ricos cambian de domicilio y pagan menos (malo; 50 % de probabilidad; tarda 2 años; impuestos −0,04 pts PIB de ingresos).
  - En la vida real: *Como se esperaba* (España, 2021 (más de 300.000 €)). Se esperaba o se buscaba: Recaudar 144 M€. Pasó: 131 M€, muy cerca. En el juego: Recauda menos que antes.
  - Lo que no se contó: (medido) España: por cada 0,75 puntos menos de impuesto, sube 2,25 puntos la probabilidad de que un rico que se muda elija esa comunidad.
  - Fuentes: <https://www.congreso.es/> <https://www.vozpopuli.com/economia/iva-irpf-hacienda-recaudacion.html> <https://ieb.ub.edu/wp-content/uploads/2018/07/2018-IEB-WorkingPaper-06.pdf>
- **Bajar el IRPF a rentas medias** — 🔵 Derecha. Menos impuestos a sueldos normales.
  - Qué es: Quien gana entre 20.000 y 50.000 € al año paga unos 600 € menos de IRPF.
  - Origen: Propuesta recurrente de partidos de derecha. Ejecución: normativa (se cumple casi entera).
  - Efectos: impuestos −0,45 pts PIB de ingresos; paro −0,1 pts (empieza 1 año después, al máximo en 2 años); ánimo de trabajadores (tendencia) +1,5 (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 +4 · 🎒 +1.
  - Etiquetas: ▼ Impuestos, ▲ Déficit.
  - 👍 Más dinero en el bolsillo de la mayoría. 👎 Recauda menos de lo que activa.
  - Sorpresas posibles: La rebaja cuesta más de lo previsto (malo; 40 % de probabilidad; tarda 1 año; impuestos −0,13 pts PIB de ingresos) · El consumo devuelve parte de lo rebajado (bueno; 40 % de probabilidad; tarda 2 años; impuestos +0,12 pts PIB de ingresos) · Algunos disfrazan el sueldo de ingreso de empresa (malo; 30 % de probabilidad; tarda 2 años; economía sumergida +0,15 pts PIB).
  - En la vida real: *Costó más* (España, 2015). Se esperaba o se buscaba: Costar 5.981 M€ entre 2015 y 2016. Pasó: 7.698 M€. Solo se recuperó una parte con más actividad. En el juego: Ahora puede costar más de lo previsto.
  - Lo que no se contó: (medido) Kansas (Estados Unidos), 2012: recaudó casi un 50 % menos de lo esperable en el IRPF y no creció más. Muchos disfrazaron su sueldo de ingreso de empresa.
  - Fuentes: <https://www.congreso.es/> <https://www.publico.es/economia/claves-cuarta-reforma-fiscal-quince-anos.html> <https://www.publico.es/economia/coste-rebaja-irpf-rajoy-7-698-millones.amp.html> <https://hayes.camden.rutgers.edu/files/kansas_paper.pdf> <https://econpapers.repec.org/RePEc:eee:pubeco:v:174:y:2019:i:c:p:53-75>

## Anexo B. Los 20 dilemas

La opción marcada con (*) se aplica si se acaba el tiempo. Entre paréntesis, quién de la familia opina.

1. **Ola de calor y no hay plazas en residencias** (Elena)
   - Pagar horas extra a las enfermeras: deuda (de golpe) +0,1 pts PIB (una vez); cobertura pública de dependencia +2 pts (dura 2 años). Ánimo inmediato 👴 +3 · 💼 +1 · 🎒 0. Elena: «¡Por fin nos pagan las horas extra! 💪»
   - Pedir a las familias que cuiden (*): cobertura pública de dependencia −3 pts (dura 4 años). Ánimo inmediato 👴 −3 · 💼 −2 · 🎒 0. Elena: «Tendré que pedir excedencia para cuidar a la abuela…»
2. **La crisis del gas dispara la factura de la luz** (Carmen)
   - Bonificar la factura a todos: gasto público +0,4 pts PIB (dura 2 años); dependencia energética +0,08 (dura 4 años); ánimo de pensionistas cada año +1,5 (dura 2 años); ánimo de trabajadores cada año +1,5 (dura 2 años). Ánimo inmediato 👴 +4 · 💼 +3 · 🎒 +2. Carmen: «Menos mal, este invierno pondré la estufa ☺️»
   - Ayudar solo a hogares vulnerables: gasto público +0,15 pts PIB (dura 2 años); pobreza de mayores −0,5 pts (dura 2 años). Ánimo inmediato 👴 +2 · 💼 −2 · 🎒 0. Javier: «A los autónomos no nos llega nada, como siempre.»
   - No hacer nada (*): pobreza de mayores +1,5 pts (dura 2 años). Ánimo inmediato 👴 −5 · 💼 −3 · 🎒 −2. Carmen: «Me abrigo con la manta, hija. No hay para más.»
3. **Una tecnológica abriría fábrica si no paga cotizaciones 5 años** (Javier)
   - Aceptar la exención: paro −0,25 pts (empieza 1 año después, al máximo en 2 años); productividad +0,4 % (empieza 1 año después, al máximo en 3 años); cotizaciones −0,06 pts PIB (dura 5 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +3. Javier: «Si la fábrica abre, igual me cae algún cliente.»
   - Rechazarla (*): Ánimo inmediato 👴 0 · 💼 −1 · 🎒 −2. tú: «Se irán a Portugal… era mucho empleo.»
4. **La fábrica amenaza con irse si no se renueva la exención** (Javier)
   - Renovar la exención 5 años más: cotizaciones −0,06 pts PIB (dura 5 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +1. Javier: «Mejor eso que cerrar, que dependen muchos.»
   - Dejar que se vaya (*): paro +0,3 pts (dura 3 años). Ánimo inmediato 👴 0 · 💼 −3 · 🎒 −2. Javier: «Tres clientes menos. Mal año para mí.»
5. **Bruselas exige un ajuste de 1 punto del PIB** (Javier)
   - Recortar el gasto: gasto público −0,8 pts PIB. Ánimo inmediato 👴 −3 · 💼 −3 · 🎒 −3. Elena: «Otra vez recortes en sanidad. Ya no llegamos.»
   - Subir los impuestos: impuestos +0,8 pts PIB de ingresos. Ánimo inmediato 👴 0 · 💼 −5 · 🎒 −1. Javier: «¿Más impuestos? Así no hay quien levante el negocio.»
   - Pedir una prórroga (*): dependencia de los tipos +0,1 (dura 4 años); deuda (de golpe) +0,4 pts PIB (una vez). tú: «Patada adelante… ya lo pagaremos nosotros.»
6. **Los médicos rurales se jubilan y nadie los sustituye** (Carmen)
   - Pagar más por ir a los pueblos: gasto público +0,06 pts PIB; población rural +0,4 pts (al máximo en 2 años). Ánimo inmediato 👴 +2 · 💼 0 · 🎒 0. Carmen: «Que vuelva el médico al pueblo, por favor.»
   - Telemedicina y cerrar consultorios (*): gasto público −0,03 pts PIB; población rural −0,6 pts (al máximo en 2 años). Ánimo inmediato 👴 −3 · 💼 0 · 🎒 0. Carmen: «¿El médico por la tableta? Si no sé ni encenderla.»
   - Médicos extranjeros con homologación rápida: inmigración neta +5 mil/año (dura 4 años); capacidad administrativa −0,01 (dura 3 años). Ánimo inmediato 👴 +1 · 💼 0 · 🎒 0. Amina: «Mi prima es médica en Marruecos. ¡Que venga!»
7. **Huelga de estudiantes por el precio del alquiler** (tú)
   - Plan de vivienda joven: casas nuevas +20 mil/año (empieza 1 año después, dura 6 años); gasto público +0,2 pts PIB (dura 6 años); ánimo de jóvenes cada año +1,5 (dura 3 años). Ánimo inmediato 👴 0 · 💼 −1 · 🎒 +6. tú: «¡Lo hemos conseguido! Igual me independizo antes de los 30.»
   - Bono de alquiler de 250 €: gasto público +0,08 pts PIB (dura 4 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +3. tú: «El casero ya me ha subido 100 € el alquiler…»
   - No ceder (*): Ánimo inmediato 👴 0 · 💼 +1 · 🎒 −5. tú: «Paso. Me voy a Berlín cuando acabe.»
8. **Una nueva pandemia llega a España** (Carmen)
   - Confinamiento estricto dos meses: productividad −2,5 % (dura 1 año); esperanza de vida +0,5 años (dura 1 año); deuda (de golpe) +0,6 pts PIB (una vez). Ánimo inmediato 👴 +3 · 💼 −4 · 🎒 −4. Carmen: «Encerrada otra vez… pero viva, que es lo que importa.»
   - Medidas suaves y vacunar mayores (*): esperanza de vida −0,5 años (dura 1 año); productividad −0,8 % (dura 1 año). Ánimo inmediato 👴 −3 · 💼 +1 · 🎒 +1. Elena: «El hospital está a reventar. No damos abasto.»
9. **El déficit se dispara: ¿rompemos la hucha antes de tiempo?** (Javier)
   - Usar la hucha ya: hucha abierta antes de 2033 (dura 4 años). Ánimo inmediato 👴 +1 · 💼 0 · 🎒 −1. tú: «Os la vais a gastar antes de que me toque a mí.»
   - Pedir prestado y no tocarla (*): deuda (de golpe) +0,3 pts PIB (una vez). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +1. Javier: «Eso es pan para hoy y hambre para mañana.»
10. **Suben las bajas de trabajadores de más de 63 años** (Elena)
   - Jornadas reducidas para mayores: actividad de mayores de 55 +1 pts; gasto público +0,05 pts PIB. Ánimo inmediato 👴 0 · 💼 +3 · 🎒 0. Elena: «Con media jornada sí aguanto hasta el final.»
   - Endurecer los controles de bajas (*): gasto en pensiones −0,05 pts PIB. Ánimo inmediato 👴 0 · 💼 −4 · 🎒 0. Elena: «Con la espalda rota y me mandan a trabajar…»
11. **Un salto de la IA amenaza 300.000 empleos de oficina** (Javier)
   - Formar a los afectados: gasto público +0,15 pts PIB (dura 4 años); paro por automatización −0,4 pts (empieza 1 año después, al máximo en 2 años, dura 4 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 +1. Javier: «A mis 60 aprendiendo a usar la IA. Pues vale.»
   - Subsidio temporal a los despedidos: gasto público +0,2 pts PIB (dura 3 años); paro por automatización +0,5 pts (dura 3 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 0. Javier: «Al menos no se quedan en la calle.»
   - Dejar que el mercado se ajuste (*): paro por automatización +1 pts (dura 3 años); productividad +0,5 % (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 −4 · 🎒 −2. Javier: «He perdido a mi mejor cliente. Lo hace una máquina.»
12. **Sequía histórica: no hay agua para todos los cultivos** (Carmen)
   - Restringir el riego (*): dependencia alimentaria +0,06 (dura 3 años); productividad −0,15 % (dura 2 años). Ánimo inmediato 👴 −1 · 💼 −1 · 🎒 0. Carmen: «El tomate está carísimo, hija.»
   - Desaladoras de urgencia: gasto público +0,1 pts PIB (dura 3 años); dependencia alimentaria −0,05 (empieza 1 año después, al máximo en 2 años). Javier: «Al menos el campo no para.»
13. **Los pisos turísticos vacían los barrios del centro** (tú)
   - Limitar los pisos turísticos: pisos turísticos −40 % (al máximo en 2 años); ánimo de jóvenes (tendencia) +2 (al máximo en 2 años); productividad −0,1 %. Ánimo inmediato 👴 0 · 💼 −1 · 🎒 +3. tú: «A ver si así encuentro piso en el centro.»
   - Dejarlo como está (*): pisos turísticos +25 % (al máximo en 5 años); ánimo de jóvenes (tendencia) −2 (al máximo en 2 años); productividad +0,1 %. Ánimo inmediato 👴 0 · 💼 +1 · 🎒 −3. Javier: «Mi cliente de reformas está encantado, eso sí.»
14. **Las enfermeras se van a trabajar a Reino Unido** (Elena)
   - Subir el sueldo en la sanidad pública: gasto público +0,15 pts PIB; esperanza de vida +0,1 años (empieza 2 años después, al máximo en 3 años). Ánimo inmediato 👴 +1 · 💼 +3 · 🎒 +1. Elena: «¡Por fin! Ya era hora de cuidar a quien cuida.»
   - Contratar enfermeras de fuera (*): inmigración neta +8 mil/año (dura 5 años); gasto público +0,02 pts PIB. Ánimo inmediato 👴 0 · 💼 −1 · 🎒 −1. Amina: «¡Mis compañeras de Marruecos podrán venir!»
15. **Los pensionistas protestan: piden una paga extra** (Carmen)
   - Paga extra única de 300 €: deuda (de golpe) +0,2 pts PIB (una vez); ánimo de pensionistas cada año +3 (dura 1 año). Ánimo inmediato 👴 +5 · 💼 −1 · 🎒 −1. Carmen: «Con esto pago el dentista. Gracias, de verdad.»
   - Explicar las cuentas y no pagar (*): Ánimo inmediato 👴 −3 · 💼 0 · 🎒 +1. Carmen: «Abuela, este año no ha habido paga extra…»
16. **Quiebra una gran empresa con 20.000 empleos** (Javier)
   - Rescatarla con dinero público: deuda (de golpe) +0,2 pts PIB (una vez); paro −0,15 pts (dura 3 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 0. Javier: «Bien, pero a mí nadie me rescata si cierro.»
   - Dejarla caer (*): paro +0,2 pts (dura 2 años). Ánimo inmediato 👴 0 · 💼 −3 · 🎒 −1. Javier: «Media comarca en el paro. Qué pena.»
17. **Estallido social: manifestaciones en todo el país** (tú)
   - Gran pacto social: sueldos y pensiones: gasto público +0,5 pts PIB (dura 4 años); ánimo de pensionistas cada año +2 (dura 2 años); ánimo de trabajadores cada año +2 (dura 2 años); ánimo de jóvenes cada año +2 (dura 2 años). Ánimo inmediato 👴 +5 · 💼 +5 · 🎒 +5. tú: «Parece que esta vez nos han escuchado.»
   - Mesa de diálogo sin dinero (*): Ánimo inmediato 👴 +1 · 💼 +1 · 🎒 +1. Javier: «Mucha mesa y poco dinero.»
18. **Miles de refugiados llegan huyendo de una guerra** (Amina)
   - Acoger y repartir por comunidades: gasto público +0,08 pts PIB (dura 3 años); inmigración neta +40 mil/año (dura 1 año). Ánimo inmediato 👴 0 · 💼 0 · 🎒 +1. Amina: «Yo también llegué así. Gracias por acogerlos.»
   - Acogida mínima y devolver a quien se pueda (*): inmigración neta −20 mil/año (dura 1 año). Ánimo inmediato 👴 0 · 💼 0 · 🎒 −1. Amina: «Me da mucha pena verlo en las noticias.»
19. **Los autónomos piden congelar su cuota** (Javier)
   - Congelar las cuotas 2 años: cotizaciones −0,04 pts PIB (dura 2 años); economía sumergida −0,2 pts PIB (dura 2 años). Ánimo inmediato 👴 0 · 💼 +2 · 🎒 0. Javier: «Un respiro, por fin. Gracias.»
   - Seguir con los tramos por ingresos (*): cotizaciones +0,04 pts PIB. Ánimo inmediato 👴 0 · 💼 −2 · 🎒 0. Javier: «Otra subida de cuota. Así no hay quien llegue.»
20. **Sobran aulas: nacen menos niños que hace 20 años** (tú)
   - Menos alumnos por clase, mismos profesores: gasto público +0,06 pts PIB; productividad +0,3 % (empieza 6 años después, al máximo en 6 años). Ánimo inmediato 👴 0 · 💼 +1 · 🎒 +2. tú: «Mi prima tendrá clases de 15. ¡Qué suerte!»
   - Cerrar aulas y ahorrar (*): gasto público −0,1 pts PIB; población rural −0,3 pts (al máximo en 2 años). Ánimo inmediato 👴 0 · 💼 0 · 🎒 −2. Carmen: «Cierran la escuela del pueblo. Era la última.»

## Anexo C. Choques mundiales e imprevistos

**Choques mundiales** (0-2 por ronda). Mueven los indicadores globales: petróleo y gas y alimentos (índice 100, en puntos), comercio (índice 100) y tensión de suministros:
- Una guerra dispara el precio del gas (como en 2022): petróleo +60, alimentos +12; 2 años.
- Embargo y recorte de la producción de petróleo (como en 1973): petróleo +45; 2 años.
- Guerra comercial: aranceles a los coches europeos (como en 2018 y 2025): comercio −18; 3 años.
- Una pandemia rompe las cadenas de suministro (como en 2020): comercio −8, suministros +1,8; 2 años.
- Sequía mundial: suben los alimentos (como en 2007-2008): alimentos +30; 2 años.
- Crisis financiera global (como en 2008): comercio −14, suministros +0,4; 2 años.
- Revolución tecnológica abarata la energía (baterías y solar baratas): petróleo −30; 3 años.
- Exceso de oferta: bajan los precios mundiales (como en 2015): petróleo −15, alimentos −12; 2 años.

**Imprevistos en España** (50 % por ronda):
- Recesión en España: paro +2,2 pts; productividad −1,5 %; ánimo de trabajadores cada año −1,5; 2 años.
- Años de bonanza económica: paro −1,2 pts; productividad +1 %; 2 años.
- Ola migratoria por una crisis en otro país: inmigración neta +180 mil/año; 1 año.
- Revolución tecnológica en las empresas: productividad +1,2 %; paro por automatización +0,8 pts; 4 años.
- Una DANA arrasa el este peninsular: gasto público +0,3 pts PIB; dependencia alimentaria +0,05; 1 año.
- Baby boom inesperado: hijos por mujer +0,12; 3 años.
- Crisis de la vivienda en las ciudades: ánimo de jóvenes cada año −2,5; hijos por mujer −0,04; 2 años.
- Avance médico: se vive más años: esperanza de vida +0,9 años; permanente.

## Anexo D. Modelos de pensiones y mesa de crisis

- 🤝 **Reparto** (España, hoy). Los que trabajan pagan a los jubilados de ahora. Cobras según tus últimos años de sueldo.
  - Por qué nació: *Un arreglo*. En 1919 España empezó con ahorro obligatorio. Cada gremio acabó con su propia caja, con desequilibrios y mucho lío. La ley de 1963 lo unificó todo y fijó el reparto.
  - Qué pasó: Paga de las pensiones más altas de la OCDE frente al sueldo: cerca del 80 %. Con menos trabajadores por jubilado, el gasto no deja de subir.
- 📒 **Cuentas nocionales** (Suecia). Sigue siendo reparto, pero cada uno tiene apuntado lo que cotiza. Cobras según eso y según los años que se espera que vivas. Si faltan cuentas, frena solo.
  - Por qué nació: *Respuesta a un problema*. El sistema de 1960 solo aguantaba si los sueldos crecían un 2 % al año. Con la crisis de los 90 no salían las cuentas. Cinco partidos, con el 80 % de los escaños, pactaron en 1994 y la ley salió en 1998.
  - Qué pasó: El gasto se mantuvo estable. A cambio, el freno saltó con la crisis: las pensiones bajaron en 2010 y 2011, y el Gobierno suavizó el golpe.
  - Qué haría en España: En España, Fedea calcula una pensión inicial un 12 % más baja y hasta un 40 % menos de gasto a largo plazo.
  - Efectos: pensión nueva (tasa de sustitución) −13 % (empieza 1 año después, al máximo en 20 años); cuentas nocionales activas (empieza 1 año después); edad real de jubilación +0,4 años (empieza 5 años después, al máximo en 20 años); economía sumergida −1 pts PIB (empieza 1 año después, al máximo en 10 años).
- 🧩 **Mixto** (Países Bajos). Una pensión pública básica, casi igual para todos, más un plan de empresa obligatorio que se ahorra durante toda la vida.
  - Por qué nació: *Nació por capas*. En 1947 se aprobó una ayuda urgente para mayores sin nada. Iba a durar tres años y acabó en la pensión pública de 1957. Desde 1949, si empresas y sindicatos lo piden, el plan de su sector es obligatorio.
  - Qué pasó: Los jubilados cobran cerca del 96 % de su sueldo neto y hay ahorrado más de un PIB entero. Pero los grandes fondos pasaron más de diez años sin subir las pensiones desde 2008, y ahora cambian las reglas antes de 2028.
  - Efectos: ahorro privado para la pensión +880 (pensión complementaria) (al máximo en 40 años); pensión nueva (tasa de sustitución) −30 % (empieza 5 años después, al máximo en 35 años); pensión mínima +5 % (empieza 3 años después, al máximo en 10 años); paro +0,8 pts (empieza 1 año después, al máximo en 4 años); ánimo de trabajadores (tendencia) −7 (dura 30 años); ánimo de jóvenes (tendencia) −4 (dura 25 años); impuestos −0,6 pts PIB de ingresos (empieza 1 año después, al máximo en 5 años); productividad +1 % (empieza 10 años después, al máximo en 25 años).
- 🐷 **Capitalización** (Chile). Cada uno ahorra en su propia cuenta, que lleva una empresa privada. El Estado solo pone un mínimo.
  - Por qué nació: *Un cambio impuesto*. La aprobó la dictadura en 1980, por decreto y sin un Parlamento que la votara. El viejo sistema ya tenía déficit. Los militares se quedaron en el suyo, de reparto.
  - Qué pasó: Pagar a los jubilados de antes le costó al Estado un 5,7 % del PIB al año entre 1981 y 2004. En 2015, la mitad de los jubilados cobraba un 34 % de su sueldo o menos, aunque ese cálculo se discute. En 2025 se reformó para subir las pensiones.
  - Qué haría en España: De 30 países que privatizaron sus pensiones, 18 habían dado marcha atrás en 2018, según la OIT.
  - Efectos: ahorro privado para la pensión +1150 (pensión complementaria) (al máximo en 42 años); cotizaciones −4,5 pts PIB (al máximo en 15 años); pensión nueva (tasa de sustitución) −55 % (empieza 3 años después, al máximo en 35 años); pobreza de mayores +4 pts (empieza 10 años después, al máximo en 25 años); desigualdad (Gini) +0,015 (empieza 5 años después, al máximo en 25 años); productividad +3 % (empieza 8 años después, al máximo en 25 años); economía sumergida −1 pts PIB (empieza 1 año después, al máximo en 10 años).

**Mesa de crisis:**
- ✂️ **Recortar todas las pensiones un 8 %**: Se ahorra desde el primer año. Lo pagan los jubilados de hoy y los de mañana. Efectos: todas las pensiones −8 % (empieza 1 año después). Ánimo inmediato 👴 −5 · 💼 0 · 🎒 +1.
- 🧾 **Subir cotizaciones e impuestos**: Entra dinero enseguida. Lo pagan quienes trabajan, y se crea algo menos de empleo. Efectos: cotizaciones +1 pts PIB (empieza 1 año después, al máximo en 2 años); impuestos +0,6 pts PIB de ingresos (empieza 1 año después, al máximo en 2 años); paro +0,5 pts (empieza 1 año después, al máximo en 3 años). Ánimo inmediato 👴 +2 · 💼 −7 · 🎒 −4.
- 🔄 **Cambiar de modelo** (con el país rescatado, solo el sueco).
- ⏳ **Aguantar** (no se puede con quiebra).

## Anexo E. Logros

- **Pirámide rejuvenecida**: Más nacimientos que la España de referencia.
- **Hucha llena**: La hucha supera los 60.000 M€.
- **Pleno empleo**: Paro por debajo del 6 %.
- **Ninguna generación olvidada**: Los tres grupos por encima de 55 al final.
- **Cuentas sanas**: Deuda por debajo del 90 % del PIB.
- **Como Noruega**: Fondo de ahorro de más del 25 % del PIB.
- **Milmillonario**: Tu empresa vale 1.000 millones de euros.
- **Número 1 del mundo**: Tu empresa vale más que toda la fortuna de Elon Musk.
- **Escudo de acero**: Las 5 dependencias por debajo de 0,8.

## Anexo F. Ejemplos de mensajes de la familia

Cada reacción se elige por etiquetas de la propuesta votada (pensiones ±, edad ±, impuestos, vivienda…) o por situaciones del país (inflación, paro…). Ejemplos:
- *pens+*: Carmen: «Gracias, hija. Con esto llego mejor a fin de mes.» / Carmen: «Eso mismo pedía tu abuelo en las manifestaciones.»
- *pens-*: Carmen: «Toda la vida trabajando para esto…» / Carmen: «Ya no me llega para la compra como antes.»
- *edad+*: Elena: «¿Enfermera de noche hasta los 69? No sé si llego.» / Javier: «Los autónomos ya trabajamos hasta que el cuerpo aguante.»
- *edad-*: Elena: «¡Ojalá me pille a mí! Estoy reventada.» / tú: «Genial para mamá. ¿Y para mí qué queda?»
- *imp+*: Javier: «A mí no me toca: no llego al tope.» / Javier: «Al final siempre pagamos los mismos.»
- *imp-*: Javier: «¡Por fin un respiro en la nómina!» / Elena: «Menos impuestos… ¿y luego quién paga el hospital?»
- *empresa*: Javier: «Oye, en esto te has puesto del lado de las empresas.» / Javier: «Esto a mis clientes les viene bien.»
- *jornada*: Elena: «Una guardia menos a la semana. ¡Me apunto!» / Javier: «Yo como autónomo trabajo igual, eso no va conmigo.»
- *trab+*: tú: «Mi sueldo de prácticas sube algo. ¡Algo es algo!» / Amina: «A mis compañeras de residencia les viene genial.»
- *inmig+*: Amina: «¡Por fin podré trabajar de enfermera!» / Amina: «Gracias. Así puedo cotizar como todo el mundo.»
- *inmig-*: Amina: «Mis amigas tienen miedo de no poder quedarse.» / Carmen: «Hija, ¿y quién nos va a cuidar a los viejos?»
- *vivienda*: tú: «A ver si así me puedo independizar algún día.» / Javier: «Ya veremos si se construye algo o se queda en promesa.»
- *familia*: tú: «¿Hijos? Primero un piso, luego ya veremos.» / Elena: «Cuando os tuve a vosotros no había nada de esto.»
- *sanidad+*: Elena: «Más compañeras en la planta. ¡Ya era hora!» / Carmen: «A ver si me dan cita antes de tres meses.»
- *sanidad-*: Elena: «Seguimos sin las enfermeras que prometieron.» / Carmen: «Tres meses para el especialista. Así no se puede.»

## Anexo G. Los 26 países de la clasificación (datos de partida)

Riqueza por persona (dólares de 2021 a igualdad de precios), paro %, deuda 2027 y 2030 (% PIB, FMI), pobreza de mayores de 65 % (OCDE), desigualdad (Gini ×100), esperanza de vida, hijos por mujer, energía importada % (negativo = exporta), felicidad (0-10), y mayores y niños por cada 100 en edad de trabajar en 2027/2040/2055/2070/2095 (ONU).

| País | Riqueza | Paro | Deuda 27→30 | Pobreza may. | Gini | Vida | Hijos | Energía imp. | Felicidad | Dependencia 2027…2095 |
|---|---|---|---|---|---|---|---|---|---|---|
| España | 49.318 | 10,4 | 97,6→93 | 13,1 | 33,4 | 83,7 | 1,21 | 77 | 6,54 | 53/72/92/85/92 |
| Alemania | 62.824 | 3,7 | 68,5→74,9 | 12,6 | 33,7 | 81,4 | 1,44 | 70,5 | 6,88 | 63/73/80/76/81 |
| Francia | 55.125 | 7,5 | 121,6→128,4 | 6,1 | 31,8 | 83,3 | 1,64 | 47,1 | 6,59 | 64/72/75/72/81 |
| Italia | 53.606 | 6,4 | 138,6→137,7 | 12 | 34,3 | 83,7 | 1,2 | 79,6 | 6,57 | 60/81/91/87/94 |
| Portugal | 42.577 | 6,2 | 84,7→75,8 | 11 | 34 | 82,4 | 1,51 | 77,2 | 6,03 | 62/78/85/79/80 |
| Grecia | 38.219 | 8,5 | 134,5→125,1 | 10 | 33,4 | 81,9 | 1,33 | 89,3 | 5,7 | 60/73/88/78/90 |
| Reino Unido | 53.993 | 4,8 | 106,1→106,1 | 15 | 32,4 | 81,3 | 1,56 | 44 | 6,69 | 58/62/67/70/80 |
| Suecia | 63.362 | 8,7 | 33,2→30,9 | 7,3 | 29,3 | 83,3 | 1,43 | 27,8 | 7,25 | 60/62/71/72/83 |
| Dinamarca | 72.723 | 5,5 | 25,7→25,4 | 5 | 29,9 | 81,9 | 1,51 | 43,8 | 7,54 | 59/67/68/74/80 |
| Países Bajos | 71.378 | 3,9 | 44,8→47,7 | 4,6 | 25,7 | 82,2 | 1,43 | 87 | 7,22 | 57/67/68/77/82 |
| Polonia | 46.925 | 3 | 65,7→67,7 | 12,8 | 28,5 | 78,6 | 1,3 | 48,8 | 6,77 | 55/58/85/87/98 |
| Finlandia | 55.735 | 9,5 | 88,6→90,5 | 4,8 | 27,4 | 81,9 | 1,28 | 30,3 | 7,76 | 63/65/72/76/85 |
| Noruega | 95.173 | 4,6 | 42→40 | 4,1 | 26,9 | 83,3 | 1,41 | -704 | 7,24 | 54/63/72/77/84 |
| Suiza | 85.732 | 4,9 | 35,1→32,4 | 18,8 | 33,4 | 84 | 1,43 | 51,7 | 7,02 | 56/68/81/78/83 |
| Estados Unidos | 76.931 | 4,2 | 124,9→128,2 | 22,9 | 41,8 | 79,3 | 1,62 | -9 | 6,82 | 56/61/65/68/74 |
| Canadá | 57.990 | 6,9 | 109,4→104,1 | 10,1 | 31,1 | 82,6 | 1,35 | -90 | 6,74 | 56/61/66/72/77 |
| México | 21.912 | 2,7 | 61,1→61,3 | 18,3 | 42,7 | 75,1 | 1,91 | 21,6 | 6,97 | 48/49/55/65/80 |
| Chile | 30.863 | 9 | 43,2→44,3 | 16,2 | 43 | 81,2 | 1,17 | 62,3 | 6,3 | 45/52/69/90/106 |
| Brasil | 20.025 | 6 | 98,1→99,4 | s.d. | 50,4 | 75,9 | 1,62 | -13,7 | 6,63 | 45/50/63/74/83 |
| Marruecos | 9495 | 9 | 66,8→65,1 | s.d. | 39,5 | 75,3 | 2,23 | 93,6 | 4,65 | 50/50/57/62/77 |
| China | 25.067 | 4,6 | 105,9→116 | s.d. | 36 | 78 | 1 | 24 | 6,07 | 42/56/80/90/118 |
| India | 10.039 | 4,2 | 78,8→75,8 | s.d. | 25,5 | 72 | 1,98 | 36,1 | 4,54 | 45/45/51/63/75 |
| Japón | 48.283 | 2,5 | 232,1→231,7 | 20 | 32,3 | 84,7 | 1,21 | 87,3 | 6,13 | 70/84/95/90/94 |
| Corea del Sur | 55.697 | 2,7 | 56,6→59,2 | 39,7 | 32,9 | 84,3 | 0,72 | 84,6 | 6,04 | 47/71/95/115/116 |
| Australia | 60.194 | 4,1 | 49,8→49 | 22,6 | 34,3 | 83,9 | 1,64 | -214 | 6,92 | 57/62/68/70/75 |
| Turquía | 37.301 | 8,5 | 27,1→25,8 | 11,9 | 44,5 | 77,2 | 1,63 | 72 | 5,3 | 46/48/63/77/94 |
## Anexo H. Fuentes generales del juego (sección «Fuentes»)

Además de los enlaces de cada propuesta (Anexo A), el juego enseña estas fuentes:

- Lo que rindieron en España la bolsa, los bonos y las Letras, ya quitada la inflación: 4,9 %, 2,6 % y 1 % al año (1976-2025) — UBS Global Investment Returns Yearbook 2026, en el diario Ara (https://es.ara.cat/economia/plazo-bolsa-gana_1_5671858.html)
- Bolsa de Estados Unidos: 6,6 % al año ya quitada la inflación (1900-2025) — UBS Global Investment Returns Yearbook 2026, en WealthBriefing (https://www.wealthbriefing.com/html/article.php/equities-have-beaten-bonds-since-1900--ubs-yearbook-)
- S&P 500 año a año, con dividendos: −36,6 % en 2008 y +24,9 % en 2024 — Aswath Damodaran, Universidad de Nueva York (https://pages.stern.nyu.edu/~adamodar/New_Home_Page/datafile/histretSP.html)
- La bolsa española perdió un 36,5 % en 2008, con dividendos — IESE (https://ideas.repec.org/p/ebg/iesewp/d-0786.html)
- Bitcoin año a año: −73,5 % en 2018, +305 % en 2020, −64,4 % en 2022 — SimianX, tabla de 2011 a 2026 (https://www.simianx.ai/stories/bitcoin-returns-by-year-every-year-2011-2026-table)
- Lo que cotiza la empresa por ti: 23,6 % + 5,5 % de paro + 0,2 % de FOGASA + 0,6 % de formación + 0,75 % de MEI, más accidentes (2026) — Asepeyo, tipos de cotización 2026 (https://www.asepeyo.es/wp-content/uploads/Bases-tipos-cotizacion-2026-ES.pdf)
- Mayor fortuna de España: Amancio Ortega, 125.200 M€ (2026) — Bankinter, con datos de Forbes (https://www.bankinter.com/blog/mercados/quienes-son-mas-ricos-espana)
- Mayor fortuna del mundo: Elon Musk, unos 944.000 millones de dólares, unos 880.000 M€ (diciembre de 2026) — Wikipedia, con datos de Forbes (https://en.wikipedia.org/wiki/Wealth_of_Elon_Musk)
- Clasificación mundial: deuda pública y previsión a 2030 (abril de 2025) — FMI, vía DBnomics (https://db.nomics.world/IMF/WEO:2025-04)
- Clasificación mundial: pobreza de mayores de 65 (2022 o último año), tabla 7.2 — OCDE, Pensions at a Glance 2025 (https://www.oecd.org/en/publications/2025/11/pensions-at-a-glance-2025_76510fe4/full-report/old-age-income-poverty_3cd946d7.html)
- Clasificación mundial: riqueza por persona (2025) — Banco Mundial, vía Our World in Data (https://ourworldindata.org/grapher/gdp-per-capita-worldbank)
- Clasificación mundial: paro (2025) — Banco Mundial y OIT, vía Our World in Data (https://ourworldindata.org/grapher/unemployment-rate)
- Clasificación mundial: desigualdad (2013 a 2024 según el país) — Banco Mundial, vía Our World in Data (https://ourworldindata.org/grapher/economic-inequality-gini-index)
- Clasificación mundial: esperanza de vida (2023) — ONU, vía Our World in Data (https://ourworldindata.org/grapher/life-expectancy)
- Clasificación mundial: hijos por mujer (2023) — ONU, vía Our World in Data (https://ourworldindata.org/grapher/children-per-woman-un)
- Clasificación mundial: energía importada (2023) — Banco Mundial, vía Our World in Data (https://ourworldindata.org/grapher/energy-imports-and-exports-energy-use)
- Clasificación mundial: felicidad (2025) — World Happiness Report, vía Our World in Data (https://ourworldindata.org/grapher/happiness-cantril-ladder)
- Clasificación mundial: envejecimiento previsto hasta 2095 — ONU, vía Our World in Data (https://ourworldindata.org/grapher/age-dependency-ratio-projected-to-2100)
- Residencia privada: 2.153 € al mes de media (2026) — Inforesidencias, vía Alimarket (https://www.alimarket.es/sanidad/noticia/430822/el-precio-medio-de-una-plaza-en-una-residencia-privada-se-situa-en-2-153---en-2026)
- Seguro médico completo: 74 € al mes de media (2025) — Rastreator (https://www.rastreator.com/sala-de-prensa/notas-de-prensa/aumento-primas-salud)
- Mantener un coche: entre 2.000 y 3.500 € al año (2026) — RACE, vía Motor16 (https://www.motor16.com/noticias/coste-mantener-coche-2026-race/)
- Servicio doméstico: mínimo de 10,06 € la hora desde enero de 2027 — Cuestiones Laborales (https://www.cuestioneslaborales.es/empleo-hogar-por-horas-salario-minimo-2027-10-06-euros-hora/)
- Estudiar la carrera fuera de casa: entre 8.000 y 15.000 € al año — Vozpópuli (https://www.vozpopuli.com/sociedad/el-alto-coste-de-estudiar-la-carrera-fuera-de-casahasta-15000-euros-en-universidades-publicas.html)
- Impuesto de sucesiones: tarifa estatal del 7,65 % al 34 % — BOE, Ley 29/1987 (https://www.boe.es/buscar/act.php?id=BOE-A-1987-28141)
- Renta: impuesto del ahorro (del 19 % al 30 %) y mínimo por hijos — BOE, Ley 35/2006 (https://www.boe.es/buscar/act.php?id=BOE-A-2006-20764)
- Alquiler: 15,3 € por m² al mes. Venta: 2.823 € por m² (junio de 2026) — Idealista, informes de precios (https://www.idealista.com/sala-de-prensa/informes-precio-vivienda/alquiler/report/)
- Una habitación en un piso compartido: 430 € al mes de media (principios de 2026) — Idealista (https://www.idealista.com/news/node/892181)
- Gasto medio por persona: 14.066 € al año; una tercera parte va a la vivienda (2025) — INE, Encuesta de Presupuestos Familiares (https://www.ine.es/dyngs/Prensa/EPF2025.htm)
- Hipotecas: 3,03 % de interés medio (octubre de 2026) — INE, Estadística de Hipotecas (https://www.ine.es/dyngs/Prensa/H1026.pdf)
- Criar a un hijo: 758 € al mes de media (2024), con su parte de vivienda — Save the Children (https://savethechildren.es/sites/default/files/2024-12/El_coste_de_la_crianza_2024_ok.pdf)
- Sueldos por edad y estudios en 2024: 1.595 € al mes con la ESO, 1.870 € con Bachillerato o FP media, 2.983 € con estudios superiores — INE, EPA. Decil de salarios del empleo principal (https://www.ine.es/dyngs/Prensa/es/dsEPA2024.htm)
- IRPF de 2026: tramos, mínimo personal y reducción por trabajo — Agencia Tributaria, algoritmo de retenciones (https://www3.agenciatributaria.gob.es/static_files/Sede/Programas_ayuda/Retenciones/2026/ALGORITMO_2026.pdf)
- Cotizaciones de 2026 y tabla de autónomos por ingresos — Seguridad Social (https://www.seg-social.es/wps/portal/wss/internet/Trabajadores/CotizacionRecaudacionTrabajadores/36537)
- Población a 1-1-2026: 49,57 M (pirámide aproximada) — INE, Estadística Continua de Población (https://www.ine.es/)
- Nacimientos 2025: 321.684 · fecundidad ≈ 1,10 — INE, Movimiento Natural de la Población (https://www.ine.es/)
- Viviendas en 2025: 27,1 M en total, 19,6 M habitadas — Ministerio de Vivienda, vía Idealista (https://www.idealista.com/news/node/851807)
- Faltan 750.000 viviendas; en 2025, 92.000 terminadas y 240.000 hogares nuevos — Banco de España, vía elDiario.es (https://www.eldiario.es/economia/banco-espana-eleva-750-000-viviendas-faltan-anticipa-deficit-agravara-proximos-anos_1_13313634.html)
- Pisos turísticos: 341.000 (mayo de 2026) — INE, vía Forbes (https://forbes.es/forbestravel/964774/la-vivienda-turistica-cae-un-107-y-marca-uno-de-los-mayores-retrocesos-historicos/)
- Ayudas al alquiler: el casero se queda entre 46 y 78 céntimos de cada euro — Estudios de Francia (2004) y EE. UU. (2018), vía Maldita (https://maldita.es/malditateexplica/20211014/ayudas-alquiler-aplicado-antes-resultados-paises/)
- Esperanza de vida 2025: 81,47 (H) · 86,53 (M) — INE, tablas de mortalidad (https://www.ine.es/)
- Saldo migratorio ≈ +615.000 → +285.000 en 2050 — INE, Proyecciones de población 2026-2076 (https://www.ine.es/)
- Pensión media 1.516 €/mes · 10,6 M de pensiones — Seguridad Social (https://www.seg-social.es/)
- Gasto en pensiones ≈ 13 % del PIB · cotizaciones ≈ 10,7 % — Seguridad Social, AIReF (https://www.airef.es/)
- Fondo de Reserva ≈ 15.300 M€ — Seguridad Social (https://www.seg-social.es/)
- Impago de pensiones: en Grecia bajaron entre un 15 % (las bajas) y un 40 % (las altas) — Ministerio de Trabajo de España (https://www.mites.gob.es/ficheros/ministerio/mundo/revista_ais/193/66.pdf)
- Deuda pública ≈ 100 % del PIB — Banco de España (https://www.bde.es/)
- AIReF: subir con los precios en vez de con este índice cuesta 2,7 puntos del PIB en 2050 — Índice de revalorización (https://theobjective.com/airef-gobierno-reforma-pensiones-escriva/)
- AIReF: quitarlo cuesta 0,8 puntos del PIB en 2050 — Factor de sostenibilidad (https://theobjective.com/airef-gobierno-reforma-pensiones-escriva/)
- Banco de España: pasar de 25 a 35 años baja la pensión inicial un 8,2 %; toda la vida, algo más — Calcular con toda la vida laboral (https://repositorio.bde.es/bitstream/123456789/23128/1/do2219.pdf)
- Funcas 2025: el 90 % de ellas y el 83 % de ellos rechazan subir la edad a 70, y las jóvenes, un 96 % — Ligar la edad a la esperanza de vida · Jubilación a los 65 con el 100 % (https://www.funcas.es/wp-content/uploads/2025/09/NOTAPRENSA-8.pdf)
- Banco de España: un punto más de cotización quita un 0,25 % del empleo en 4 años — Bajar las cotizaciones 1 punto · Acelerar el destope · Subir el recargo para la hucha · Suprimir el recargo MEI (https://repositorio.bde.es/bitstream/123456789/30273/1/IIPP-2023-05-25-gavilan.pdf)
- BBVA Research: 37,5 horas quitan un 2,6 % del PIB a largo plazo; si las empresas lo absorben, casi nada. El juego usa la mitad — 37,5 horas sin bajar el sueldo · Semana de 32 horas por ley (https://www.bbvaresearch.com/wp-content/uploads/2023/12/reduccion_jornada_laboral_dic23.pdf)
- AIReF: la subida del 22 % de 2019 costó entre 45.000 y 54.000 empleos — Salario mínimo al 60 % del medio · Congelar el salario mínimo (https://www.elespanol.com/invertia/economia/empleo/20260530/subidas-salario-minimo-causaron-destruccion-empleos-airef/1003744266056_0.html)
- FMI: recortar un 1 % del PIB sube el paro unas 3 décimas en dos años — Recortes generales del gasto · Plan de reducción de la deuda · Plan fiscal más flexible con Bruselas (https://www.imf.org/en/publications/wp/issues/2016/12/31/expansionary-austerity-new-international-evidence-25021)
- Fedea: subir las mínimas un 9 % y el complemento de brecha cuesta un 0,28 % del PIB en 2050 — Pensión mínima igual al SMI · Acelerar la subida de las mínimas (https://forbes.es/?p=264310)
- Hacienda: patrimonio y grandes fortunas recaudaron juntos unos 1.900 M€ en 2023, un 0,1 % del PIB — Impuesto alto a grandes fortunas y herencias (https://sede.agenciatributaria.gob.es/Sede/estadisticas/recaudacion-tributaria/informe-anual/ejercicio-2024/6-otros-impuestos.html)
- Un estudio la cifra en un 17 % del PIB neto con 625 € al mes. El juego cuenta solo la parte sin financiar y una subida fuerte de impuestos — Renta básica universal (https://www.vozpopuli.com/economia/costaria-aplicar-renta-basica-universal_0_1024697779.html)

## Anexo I. Datos reales de partida (2026-2027)

| Dato | Valor | Fuente |
|---|---|---|
| Población a 1-1-2026 | 49,57 millones (7,2 M extranjeros) | INE |
| Nacimientos 2025 | 321.684 | INE |
| Fecundidad | ≈ 1,10 hijos por mujer; edad media a la maternidad ≈ 32,6 | INE |
| Esperanza de vida 2025 | Hombres 81,47 · Mujeres 86,53 | INE |
| Saldo migratorio | ≈ +600.000 en 2027, ≈ +300.000 desde 2040 | INE (escenario intermedio) |
| Afiliados | ≈ 22,3 millones | Seguridad Social |
| Pensiones contributivas | ≈ 10,6 millones; media 1.516 €/mes × 14 | Seguridad Social |
| Gasto en pensiones | ≈ 13 % del PIB; cotizaciones ≈ 10,7 % | Seguridad Social, AIReF |
| Pensión máxima 2027 | 3.481 €/mes; revalorización 2027: 3,5 % | Gobierno |
| Edad de jubilación | 67 (65 con carrera larga) | Ley |
| Hucha | ≈ 15.300 M€, intocable hasta 2033; MEI 1,2 puntos en 2029 | Seguridad Social, ley |
| PIB y deuda | ≈ 1,7 billones €; deuda ≈ 100 % del PIB | INE, Banco de España |
| Gasto público 2024 | 45,5 % del PIB por funciones (ver §10) | Eurostat |
| Viviendas | 27,1 M; 19,6 M habitadas; 341.000 turísticas; 92.000 terminadas/año; déficit 750.000 | Idealista, Banco de España |
| Sueldos 2026 | Medio 27.001 €; base máxima 61.214 €; SMI 17.094 € | INE, Seguridad Social |
| Precios de vida | Alquiler 15,3 €/m²·mes; venta 2.823 €/m²; hipoteca 3,03 %; residencia 2.153 €/mes; hijo 758 €/mes (300 € tu mitad) | Idealista, INE, Alimarket, Save the Children |
