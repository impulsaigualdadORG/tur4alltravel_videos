# Registro de cambios

Cada agente (Claude, Codex, ChatGPT) añade aquí una entrada por sesión de trabajo: fecha, agente, rama, qué cambió, por qué y qué queda pendiente. Las entradas más recientes van arriba.

## 09/12/2026 — Claude (Claude Code en la web) — rama `claude/separar-marcas`

Qué cambió
- Integrada la rama `assets/identidad-impulsa-tur4all` (manuales, SVG de IMPULSA IGUALDAD, `docs/RECURSOS_DE_MARCA.md`, `docs/CONTEXTO_PARA_CLAUDE.md`), que no estaba en `main`.
- Marcas separadas: `docs/brand/impulsa-igualdad/` y `docs/brand/tur4all-travel/`, cada una con su manual y una ficha nueva (`MARCA_IMPULSA_IGUALDAD.md`, `MARCA_TUR4ALL_TRAVEL.md`). Logotipos en `public/brand/impulsa-igualdad/` (antes `public/brand/impulsa/`) y `public/brand/tur4all-travel/`.
- `docs/RECURSOS_DE_MARCA.md` pasa a ser índice: normas de lenguaje comunes, regla de separación y ubicación de fuentes locales.
- Incorporados los logotipos de TUR4all Travel aportados al proyecto de Claude: color (400 × 330 px) y blanco (1080 × 1080 px).
- Las nueve skills, subidas a la raíz como `SKILL (n).md`, se colocan en `.claude/skills/<nombre>/SKILL.md`, donde las esperan `CLAUDE.md` y `AGENTS.md`. Las dos de marca remiten ahora a su ficha.
- Este registro se mueve de la raíz a `docs/`, la ruta que citan `CLAUDE.md` y `AGENTS.md`.
- `.gitignore` excluye también las carpetas `fonts-local/` de cada marca.

Por qué
- Petición de Jesús de diferenciar las marcas de IMPULSA IGUALDAD y TUR4all Travel.

Conflictos detectados, sin resolver
- Beige de IMPULSA IGUALDAD: el manual confirma #D6D4AE; las instrucciones de la organización en Claude dicen #D6D4A5. Las fichas usan el valor del manual.
- El logotipo de TUR4all Travel dice «travel agency»; el nombre escrito de la marca es TUR4all Travel. No se ha tocado el logotipo.
- «Inclusión» figura como valor en el manual de IMPULSA IGUALDAD y la norma de lenguaje pide evitarla.

Pendiente
- Quien tenga fuentes en `public/brand/fonts-local/` debe mover Raleway y Bebas Neue a la carpeta `fonts-local/` de su marca.
- Logotipo de TUR4all Travel en vectorial o en color de mayor resolución.
- Integrar esta rama en `main` cuando la responsable lo apruebe.

## 13/11/2026 — Claude (Cowork) — rama `claude/skills-produccion-video`

Qué cambió
- Añadidas nueve skills en `.claude/skills/`. Ocho proceden del paquete `skills_TUR4all_Travel_para_Claude.zip` aportado por Jesús, revisadas; la novena, `impulsa-igualdad-brand`, es nueva.
- Añadido `CLAUDE.md` para que Claude Code lea las mismas reglas que Codex.
- Añadida en `AGENTS.md` una sección que remite a las skills y a este registro. El resto de `AGENTS.md` no se ha tocado.
- Creado este registro.

Por qué
- Que Claude Code, Claude (Cowork) y Codex trabajen con los mismos criterios desde el repositorio.

Cambios respecto al ZIP original
- No se ha sustituido `AGENTS.md` por el del ZIP, que era más breve.
- Descripciones de las skills reescritas para indicar cuándo usarlas.
- Eliminado el bloque de método repetido en las ocho; ahora está en `CLAUDE.md`.
- La skill de marca remite a los colores ya documentados en `docs/RECURSOS_DE_MARCA.md`.

Conflictos detectados, sin resolver
- Música al 30 %: el ZIP la da como «mezcla aprobada»; `AGENTS.md` como «sujeta a validación auditiva». Se mantiene como PENDIENTE.
- Beige de IMPULSA IGUALDAD: #D6D4AE en `docs/RECURSOS_DE_MARCA.md` y #D6D4A5 en las instrucciones de la organización en Claude.
- Portada 4:5 para el grid: aparece solo en el ZIP. Recogida como criterio por confirmar.
- Voz aprobada: sigue sin determinarse entre las dos referencias documentadas.

Pendiente
- Todo lo listado en `docs/ESTADO_Y_PENDIENTES.md` sigue vigente.
- Integrar esta rama cuando la responsable lo apruebe.

## 21/12/2026 — Claude — rama `claude/ruta-tur4all-2026`

Qué cambió
- Nueva composición `Ruta2026` (reel «Nuestro viaje 2026» de TUR4all, 90 s, 30 fps) en `src/ruta2026/`. Ficha en `docs/producciones/RUTA2026.md`.
- Añadidos los logotipos originales de TUR4all en `public/brand/tur4all/` y las fotos del equipo, reducidas, en `public/ruta2026/fotos/`.
- Copia técnica del logotipo blanco de IMPULSA IGUALDAD sin el rectángulo negro de fondo en `public/brand/impulsa-igualdad/derivados/`.
- Dependencias nuevas: d3-geo, topojson-client, world-atlas y @fontsource/nunito.
- Scripts `render:draft:ruta2026` y `still:ruta2026`.

Por qué
- Petición del equipo de TUR4all (Paula Sande y María Hernández) de un resumen visual del año, a partir del Excel «Ruta TUR4all 2026».

Conflictos detectados, sin resolver
- Colores de TUR4all: el logotipo usa #FF0000, #00BDD6, #00695D, #9BCA5E y #E4ED98; el manual da #D52B1E, #006D55, #7AB800 y #00AFD8. Se usan los del logotipo por indicación de Jesús.
- El SVG blanco de IMPULSA IGUALDAD incluye un rectángulo negro de fondo: conviene pedir un original limpio.
- La composición usa 30 fps; el vídeo 01 está documentado a 60 fps.

Pendiente
- Lo listado en `docs/producciones/RUTA2026.md`. Nada está aprobado.

## 21/12/2026 (tarde) — Claude — rama `claude/ruta-tur4all-2026`

Qué cambió
- Borrador v02: fotos nuevas de Bucaramanga, Marbella, Perú (famtrip y entrega de distintivos), Comunitat Valenciana (imagen generada con IA, rotulada) y V Congreso.
- Perú queda como un solo destino; se retira la escala «Innovación Turística Perú» y la foto del MINCETUR Lab.
- Cifras provisionales: 29 paradas y 23 escalas.

Por qué
- Indicaciones del equipo de TUR4all (María Triñanes y Miguel Carrasco) transmitidas por Jesús.

Pendiente
- Foto de TUR4all Connect (archivos de más de 10 MB), música, tipografía y validación de cifras.

## 21/12/2026 (tarde, v03) — Claude — rama `claude/ruta-tur4all-2026`

Qué cambió
- Rediseño completo de `Ruta2026` tras la revisión de Jesús: fondo blanco con mapa plano gris claro (se retira el globo rojo), cabecera roja fija, un momento cada vez con pin, línea guía y tarjeta tipo billete con el mismo texto.
- Paradas y escalas se distinguen por forma (círculo y rombo) y por palabra, no solo por color.
- Se eliminan los parpadeos entre tramos: no hay fundidos a vacío; el mes cambia deslizándose.
- Cámara: solo se mueve al cambiar de región; los saltos intercontinentales se alejan y vuelven a acercarse.
- Escalas del mismo mes y región agrupadas en un solo momento. Duración: 107 s.
- Foto de TUR4all Connect incorporada (aportada en el chat).
- Archivos retirados: `Globe.tsx` y `camera.ts`. Nuevos: `timeline.ts` y `MapLayer.tsx`.

Por qué
- El globo rojo no se distinguía, los nombres no coincidían con las fotos y sellos, había parpadeos y faltaba criterio de accesibilidad visual.

Pendiente
- Aprobación del diseño, tipografía, música, cifras y duración.
- Render con `--concurrency=1`: con concurrencia 2 aparecían fotogramas con la cabecera en mosaico (el fallo que Jesús vio en «Junio»).

## 21/12/2026 · Claude · Ruta TUR4all 2026: cinco propuestas de diseño y guion de locución
- Qué: nueva composición `Ruta2026Opciones` (`src/ruta2026/opciones/Opciones.tsx`) con cinco fotogramas fijos del mismo momento (febrero, Eje Cafetero): 1 tarjeta de embarque, 2 panel de salidas, 3 cuaderno de viaje, 4 foto a sangre, 5 mapa protagonista sin banda. Propuesta de guion de locución en `docs/producciones/RUTA2026_LOCUCION_PROPUESTA.md`.
- Por qué: Comunicación no quiere la banda roja lisa de la v03 y pide elegir diseño antes de volver a renderizar; también pide voz en off.
- Pendiente: elección de diseño (ninguna opción está aprobada), aprobación del guion, voz, música, cifras finales y posición de los subtítulos según el diseño elegido. No se ha hecho render completo.

## 21/12/2026 · Claude · Ruta TUR4all 2026: versiones 4 y 5 en vídeo completo
- Qué: composiciones `Ruta2026V4` (foto a sangre con mapa en círculo; las tarjetas sin foto llevan fondo verde con la forma de su tipo; cierre en mosaico de fotos) y `Ruta2026V5` (mapa protagonista sin banda, mes en número calado, foto en círculo unida al pin, tarjeta inferior; cierre con el mapa del mundo y logos en color). `MapLayer` y `timeline` aceptan ahora cualquier encuadre; `Intro` admite salida hacia arriba. Copia técnica `public/brand/impulsa-igualdad/derivados/IMP_IG_1_RGB_recortado.svg` (solo cambia el viewBox; el original no se toca).
- Por qué: Comunicación eligió probar las opciones 4 y 5 de las cinco propuestas.
- Pendiente: elegir versión; 19 tarjetas sin foto (pedidas a Comunicación); misma duración que la v03 (106,6 s); tipografía, música, voz, cifras y UCAM/Universidad de Murcia siguen pendientes. Son borradores, no exportaciones definitivas.

## 22/12/2026 · Claude · Ruta TUR4all 2026: fotos nuevas en las versiones 4 y 5
- Qué: 16 tarjetas reciben foto (14 de la carpeta de SharePoint «Ruta TUR4all 2026» y 4 subidas por Comunicación en el chat): FITUR4all, VisitFlandes, CEST 2026, Murcia/Gijón/Lanzarote (Lanzarote), DES 2026, ENAT, Spain Talks (sala con la presentación), Madrid Accessibility Week, Foro Internacional de Turismo (Roquetas), Convención Turespaña, Nueva York, INTUR (INTUR Talks), WTM (subida, etiquetada por error como «Chicago»), Bizkaia (famtrip ante el Teatro Arriaga, PENDIENTE de confirmar), Vera y Chicago. Alemania pasa a la foto del 15/10/2026 (la anterior venía de «Fotos Alemania 2025»). En la versión 4, las fotos horizontales se muestran enteras sobre un fondo desenfocado (`public/ruta2026/fotos/fondo/`, `src/ruta2026/fotosMeta.ts`). Los tiempos no cambian (106,6 s).
- Por qué: faltaban fotos y las disponibles son pequeñas y horizontales; a pantalla completa se recortaban y perdían nitidez.
- Pendiente: fotos de ANATO, ITB y GTM; confirmar Bizkaia; «Image.jpg» (panel del MINCETUR Lab, Perú) no se usa porque corresponde a la ponencia retirada. Elegir versión.

## 22/12/2026 (2) · Claude · Ruta TUR4all 2026: últimas fotos y tres guiones
- Qué: fotos de ANATO (anato_febrero (2), grupo en el estand de Bogotá), ITB (subida por Comunicación, estand de Ecuador) y GTM (GTM_abril): las 40 tarjetas tienen foto. Se descarta anato_febrero (4) porque en pantalla pone «Bogotá 2025». `RUTA2026_LOCUCION_PROPUESTA.md` recoge tres guiones alternativos (contado, Wrapped e institucional cálido).
- Pendiente: elegir versión (4 o 5) y guion; voz; música; cifras; confirmar Bizkaia. Sin render nuevo hasta la elección.

## 22/12/2026 (3) · Claude · Ruta TUR4all 2026: guion 3 y subtítulos
- Qué: Comunicación elige el guion 3 (institucional cálido). `src/ruta2026/locucion.ts` recoge cada frase con su entrada alineada con las tarjetas, el texto para ElevenLabs y si lleva subtítulo. Criterio acordado: solo se subtitula lo que la voz dice y no está ya escrito en pantalla (febrero, marzo y junio). `src/ruta2026/Subtitulos.tsx`: Nunito ExtraBold 46 px, blanco sobre negro al 85 % (contraste > 15:1), dos líneas como máximo con cortes a mano, ≤ 15 caracteres por segundo, sin parpadeo entre bloques. Versión 4: franja y 560; versión 5: franja y 462, con el mapa desplazado a y 625 y las fotos en círculo por debajo de la franja.
- Pendiente: los tiempos son provisionales hasta tener el audio real; voz (propuesta: Gabriel Blanco); elegir versión 4 o 5; música; cifras.

## 22/12/2026 (4) · Claude · Ruta TUR4all 2026: voz aprobada
- Qué: Comunicación aprueba la voz «Gabriel Blanco» (ElevenLabs) para la locución del guion 3. Anotado en `RUTA2026_LOCUCION_PROPUESTA.md`.
- Pendiente: archivo de locución (lo genera Comunicación); ajustar tiempos y subtítulos al audio real; elegir versión 4 o 5; música; cifras.

## 22/12/2026 (5) · Claude · Ruta TUR4all 2026: locución montada
- Qué: toma de ElevenLabs de Comunicación (voz «Daniel - Young, Incredibly Natural») montada frase a frase con `scripts/ruta2026_locucion.py`; entradas y subtítulos ajustados a las pausas reales de la voz (`src/ruta2026/locucion.ts`); `<Audio>` en las versiones 4 y 5; cierre de 7 s (total 107,6 s). Nueva foto de GTM (gtm_2, subida por Comunicación).
- Pendiente: música de Pixabay (la elige y descarga Comunicación); mezcla final a −14 LUFS; elegir versión 4 o 5; cifras.

## 22/12/2026 (6) · Claude · Ruta TUR4all 2026: música y mezcla
- Qué: música «Uplifting Acoustic Indie Folk (The Trip)» de MarkJuly (Pixabay, elegida y descargada por Comunicación) en `public/ruta2026/audio/`. `scripts/ruta2026_mezcla.py` la edita sobre su rejilla de compases (117 ppm): la banda entra al empezar el viaje (5,8 s), salta 7 compases en el segundo 62 (tramo sin voz) y el final de la canción cae en el cierre (100,5 s). La música baja 21 dB bajo la voz (queda unos 18–20 dB por debajo, criterio WCAG 1.4.7) y la mezcla se normaliza a −14 LUFS / −1 dBTP. Las versiones 4 y 5 usan la mezcla.
- Pendiente: revisión de Comunicación de las dos versiones; elegir una; validar cifras; exportación definitiva solo con aprobación expresa.

## 22/12/2026 (7) · Claude · Ruta TUR4all 2026: subtítulos abajo y logos centrados
- Qué (petición de Comunicación tras revisar): subtítulos anclados abajo, en la última franja de la zona segura (terminan en y 1250 y no pasan de x 850), Nunito ExtraBold 44 px con cortes de línea nuevos; título (v4) y tarjeta (v5) suben a y 1088 para dejarles sitio. En la v5 el mapa vuelve a y 480–870 y la foto en círculo pasa a 260 px. Cierre: logos y «Próximo destino: 2027» centrados en las dos versiones. En la v4 el degradado oscuro se limita a la zona del texto y por debajo de la zona segura se ve la foto.
- Pendiente: revisión de Comunicación; elegir versión; cifras; exportación definitiva con aprobación expresa.

## 22/12/2026 (8) · Claude · Ruta TUR4all 2026: más aire para los subtítulos
- Qué (petición de Comunicación): los subtítulos ya terminaban en el límite inferior de la zona segura de Meta para reels (14 % arriba, 35 % abajo, 40 % abajo a la derecha sobre el 21 % derecho), así que no bajan más; se suben la tarjeta (v5) y el título (v4) para que terminen en y 1000 y quede ~100 px de aire hasta los subtítulos (1105–1250). Reparto v5: cabecera 270–450 · mapa 480–800 · tarjeta · aire · subtítulos. Degradado de la v4 ajustado a la nueva altura del texto.
- Pendiente: revisión; elegir versión; cifras; exportación definitiva con aprobación expresa.

## 22/12/2026 (9) · Claude · Ruta TUR4all 2026: propuesta de guion 3 ampliado
- Qué: Comunicación pide menos silencio y subtítulos para toda la voz. Propuesta de 20 frases (antes 14) alineadas con las tarjetas, todas subtituladas, en `RUTA2026_LOCUCION_PROPUESTA.md`.
- Pendiente: aprobación del texto; nueva toma de ElevenLabs con la voz «Daniel - Young, Incredibly Natural»; volver a montar voz, subtítulos y mezcla.

## 22/12/2026 (10) · Claude · Ruta TUR4all 2026: locución ampliada (toma 2) y subtítulos completos
- Qué: toma 2 de ElevenLabs (20 frases, 90,7 s) montada con entradas ajustadas a las tarjetas; `locucion.ts` reescrito con bloques de subtítulo por frase y tiempos calculados de la toma; subtítulos en todas las frases salvo apertura y cifras finales (ya en pantalla), condensados donde hacía falta. Subtítulos por encima de todas las escenas. Filas de «Compañeros de viaje» más compactas (terminan en y 1076). Salto de la música en el segundo 62 (pausa entre septiembre y octubre).
- Pendiente: revisión de Comunicación; elegir versión; cifras; exportación definitiva con aprobación expresa.

## 23/12/2026 · Claude · Ruta TUR4all 2026: se trabaja solo la versión 5; subtítulos centrados y más bajos
- Qué: Comunicación decide seguir solo con la versión 5 (mapa protagonista). Subtítulos centrados en la pantalla (caja de 740 px) y más abajo: terminan en y 1400, dentro de la zona segura de contenido promocionable (420 px libres abajo) y lejos de la columna de botones. Instagram no publica márgenes propios para reels orgánicos; los de Meta (35 % abajo) son para anuncios. La versión 4 no se toca.
- Pendiente: revisión; cifras; exportación definitiva con aprobación expresa.

## 23/12/2026 (2) · Claude · Ruta TUR4all 2026 (v5): agradecimientos ampliados
- Qué: lista de entidades ampliada por Comunicación (20 nuevas, sin duplicados con las 7 anteriores) en `COMPANEROS_PAGINAS` (data.ts): «Colaboraciones y proyectos» en dos páginas (las 7 iniciales van en la segunda, PENDIENTE de confirmar), «Participación en FITUR4all o TUR4all Connect» y «Otros ayuntamientos con proyectos confirmados en 2026». El panel pasa de 6 a 12 s (3 páginas de ~4 s encadenadas); total 113,6 s. La frase final de la voz entra en 106,8 s y el salto de la música pasa a 4 compases para que el final de la canción caiga en el aterrizaje.
- Pendiente: confirmar el grupo de las 7 entidades iniciales; Universidad de Murcia o UCAM; pronunciación de «Debagoiena» (regenerar solo esa frase); cifras.

## 23/12/2026 (3) · Claude · Ruta TUR4all 2026 (v5): propuesta de agradecimientos con 75 entidades (vista previa)
- Qué: lista completa de Comunicación (75 entidades, sin duplicados) agrupada en 4 páginas de ~4 s: instituciones y organismos de turismo; destinos y ayuntamientos; internacional; ferias, congresos y redes + universidades y empresas. Nombres en etiquetas de 29 px que se reparten a lo ancho. Panel de 16 s (total 117,6 s); frase final de la voz en 110,8 s; salto de la música de 2 compases. Solo fotogramas de muestra; sin render.
- Pendiente: lista definitiva (Comunicación está recibiendo más nombres); aprobar la agrupación; grupo de SETUR y FUMDIR; Universidad de Murcia o UCAM; nueva toma de la frase de Debagoiena; rehacer voz y mezcla; render.

## 23/12/2026 (4) · Claude · Ruta TUR4all 2026 (v5): agradecimientos en «tumulto» (vista previa)
- Qué: Comunicación pide no separar por instituciones y dar sensación de tumulto ocupando el máximo espacio. 78 entidades (se añaden Turgalicia, Belvera y Travelhub) mezcladas en 3 pantallas de ~4 s (26 por pantalla); etiquetas de tres estilos y tamaños según longitud (30/24/21 px); filas estiradas a todo el ancho seguro (65–1015 px) entre y 452 y 1150, fuera de la esquina de botones; llegada en desorden. Con 39 por pantalla haría falta letra de ~18 px (poco legible). Cierre de 12 s (total 113,6 s); frase final en 106,8 s; salto de música de 4 compases.
- Pendiente: lista definitiva; aprobación de la vista previa; voz de la frase de Debagoiena; render.

## 23/12/2026 (5) · Claude · Ruta TUR4all 2026 (v5): ajustes del «tumulto»
- Qué: a petición de Jesús, solo dos colores alternos (blanco y verde lima; fuera el estilo de contorno) y la nube cubre más espacio abajo. Las filas se calculan con el ancho real de cada nombre (`src/ruta2026/anchos.ts`, generado por `scripts/ruta2026_anchos.py` con la Nunito 800) y cada pantalla usa el mayor tamaño de letra que llena el hueco: de y 452 a 1164 a todo el ancho seguro, y una franja hasta y 1262 que se detiene antes de la columna de botones de Instagram (x 845). El subtítulo final queda debajo sin tocarse.
- Pendiente: al cambiar la lista, volver a ejecutar `python3 -I scripts/ruta2026_anchos.py`. Lista definitiva, aprobación, frase de Debagoiena y render.

## 23/12/2026 (6) · Claude · Ruta TUR4all 2026 (v5): agradecimientos ampliados y propuesta de toma 3
- Qué: se añaden IDT – Instituto Distrital de Turismo de Bogotá, Xunta de Galicia, Swiss Butter Restaurant, Universidad de Burgos, Cámara de la Diversidad de Colombia, Inteligencia Turística, Ayuntamiento de Lorca, Fundación ONCE y Ayuntamiento de Madrid; «Todo un país de turismo» pasa a «elDiario.es» (el foro sigue con su nombre en el mapa). 87 nombres en 3 pantallas. Propuesta de textos de la toma 3 en `docs/producciones/RUTA2026_LOCUCION_PROPUESTA.md` (Colombia, Alemania, Debagoyena, press trip, fam trip, promoción de destinos en Nueva York y Chicago, más énfasis al cruzar el Atlántico).
- Pendiente: decidir Gobierno de España o solo SETUR, HABI, Music for All, Divertia Gijón, Ayuntamiento de Gijón, Galiwonders y Universidad de Murcia o UCAM; nombre exacto de Swiss Butter y Lorca; aprobación de textos; audio de la toma 3 y reajuste de tiempos.

## 23/12/2026 (7) · Claude · Ruta TUR4all 2026: propuesta de estructura geográfica
- Qué: documento `docs/producciones/RUTA2026_ESTRUCTURA_GEOGRAFICA_PROPUESTA.md` con el orden España → Europa → al otro lado del Atlántico (escalas dentro de cada bloque) y la locución completa para ElevenLabs. No se ha tocado el vídeo.
- Pendiente: decisión entre orden por meses y orden geográfico; resto en el propio documento.

## 23/12/2026 (8) · Claude · Ruta TUR4all 2026: correcciones del equipo sobre viajes
- Qué: Perú pasa de «Famtrip» a «Trabajo técnico de campo» (data.ts). En las dos locuciones propuestas (orden por meses y orden geográfico): fam trip solo en Bizkaia, press trip en el Camino Portugués, jornada de testeo con personas con discapacidad en la Ribeira Sacra; Valencia no se menciona como viaje. La toma 3 por meses queda como texto completo. Se harán las dos versiones para elegir.
- Pendiente: audio de las dos locuciones; comprobar en fotograma que «Trabajo técnico de campo» cabe en la tarjeta de Perú.

## 23/12/2026 (9) · Claude · Ruta TUR4all 2026 (v5): dos versiones con la toma 3
- Qué: Comunicación generó dos tomas completas (A, por meses, 123 s; B, por territorio, 118 s), guardadas en `public/ruta2026/audio/locucion_toma3_a.mp3` y `_b.mp3`. Se montan dos versiones del reel V5, que se eligen con `src/ruta2026/variante.ts` (`sh scripts/ruta2026_variante.sh meses|territorio`).
  - `data.ts`: `BEATS_MESES` (orden de siempre) y `BEATS_TERRITORIO` (España → Europa → América; los momentos que juntaban sitios lejanos se reagrupan por zona, con las mismas fotos). Subtítulos de tarjeta actualizados: Ribeira Sacra «Jornada de testeo», Camino Portugués «Press trip», Bizkaia «Fam trip», Perú «Trabajo técnico de campo», Los Ángeles, Nueva York y Chicago «Promoción de destinos».
  - Cabecera de la versión por territorio: sin número de mes; el nombre del bloque (España, Europa, América) en grande.
  - Sincronía nueva: `scripts/ruta2026_guiones.py` (frases, subtítulos y en qué palabra entra cada tarjeta) y `scripts/ruta2026_sincroniza.py`, que reparte los tramos de voz entre las frases, coloca cada tarjeta justo antes de que la voz la nombre y, si dos tarjetas quedarían demasiado juntas, hace esperar a la voz en una pausa. Genera `src/ruta2026/sincro_<versión>.ts`. La toma 2 queda en `locucion_toma2.ts`.
  - `ruta2026_locucion.py` y `ruta2026_mezcla.py` aceptan `--sincro=`, y la mezcla `--corte=` y `--compases=` (negativo = repite compases). Música: corte en 60 s; meses repite 8 compases (la canción termina en 138,5 s), territorio repite 4 (termina en 130,5 s).
  - Duración: meses 139,5 s (2:20); territorio 132,9 s (2:13). La voz espera en las pausas cuando hace falta para que cada tarjeta entre a tiempo; en enumeraciones rápidas sin pausa (Andalucía, Colombia) alguna tarjeta llega hasta ~1 s después de nombrarse.
- Pendiente: elegir versión; revisar pronunciación de la toma 3 (Debagoyena, press trip, fam trip); lista definitiva de agradecimientos; cifras; aprobación antes de exportar.

## 27/12/2026 · Claude · Ruta TUR4all 2026 (v5): versiones 16:9 para LinkedIn y YouTube
- Aprobación: Jesús aprueba las dos versiones verticales (por meses y por territorio) y pide las dos en 16:9, con el mismo contenido.
- Qué: composición `Ruta2026H` (`src/ruta2026/v5/Ruta2026H.tsx`, 1920 × 1080, 30 fps). Mismos textos, fotos, tiempos, voz y música; cambia solo la disposición: texto a la izquierda, mapa en el centro, foto a la derecha y subtítulos abajo. La V5 vertical no cambia.
- Normas 16:9: márgenes de 96 px a los lados y nada importante por debajo de y 1004 (controles del reproductor); subtítulos de 56 px, incrustados, máximo dos líneas; tarjetas, foto y pines más grandes para el móvil; nombres de agradecimiento con cuerpo mínimo mayor; sin la Antártida en la vista mundial.
- Exportación: `scripts/ruta2026_exporta_16x9.sh` (un archivo por red). YouTube según su guía oficial de codificación; LinkedIn, MP4 H.264 a 1080p.
- Pendiente: revisión de Comunicación en las dos redes, descripciones y miniaturas.

## 28/12/2026 · Claude · Ruta TUR4all 2026: portadas (PROPUESTA)
- Qué: composiciones `PortadaRutaV` (1080 × 1920) y `PortadaRutaH` (1920 × 1080) en `src/ruta2026/Portadas.tsx`, exportadas en el fotograma 59. Fichas y rojo de la intro, logo TUR4all y tres fotos de la ruta (Perú, Cali y Lanzarote). Valen para las dos versiones del vídeo. En vertical, lo importante queda en la franja 3:4 de la cuadrícula. YouTube se entrega a 1280 × 720.
- Pendiente: aprobación de Comunicación.

## 28/12/2026 (2) · Claude · Ruta TUR4all 2026: portada vertical para el LinkedIn del director (PROPUESTA)
- Qué: composición `PortadaDirector` (1080 × 1920) en `src/ruta2026/Portadas.tsx`. Estilo editorial distinto del resto de portadas: foto de Castilla y León, fondo blanco y titular «Así avanza el turismo accesible». Texto y logo dentro de la franja central 4:5. El vídeo no cambia.
- Pendiente: aprobación del titular y de la foto.
