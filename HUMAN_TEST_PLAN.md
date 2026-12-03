# Plan de prueba humana — Adaptive Language Tutor

**Alcance vigente — 27-11-2026:** aplicación español (`es-CL`) → italiano (`it-IT`). La UI activa contiene Teoría y Estadísticas. Unidades 1–3 tienen contenido desarrollado; Unidades 4–6 conservan títulos y jerarquía, con cuerpos vacíos. Ruta, Entrenamiento y tutor IA permanecen en espera, sin formar parte de la aceptación visual actual.

## 1. Preparación

1. Usar la rama `feature/mobile-bottom-navigation`.
2. Confirmar que Render Preview está LIVE y corresponde al último commit funcional.
3. Ejecutar `npm run check`, `npm test` y `npm run test:e2e` en CI.
4. Abrir [Render Preview](https://adaptive-language-tutor-preview-5b3d.onrender.com/) en Android y escritorio.

## 2. Idioma y navegación

- [ ] El selector ofrece únicamente Italiano.
- [ ] La bandera visible es 🇮🇹 y el alcance se identifica como Español → Italiano.
- [ ] No aparecen selectores de idioma personalizado ni catálogos de otras lenguas.
- [ ] La navegación inferior mantiene las secciones y estados establecidos en PRODUCT_SPEC.md.
- [ ] Al salir de Teoría y volver a seleccionarla, se muestra la jerarquía con todas las unidades colapsadas; volver desde el detalle de un subtema sin cambiar de sección conserva la unidad expandida.
- [ ] Al cambiar de pantalla o volver desde un detalle, se conserva la navegación prevista y se detiene el audio anterior.

## 3. Teoría — Unidades 1 a 3

- [ ] Unidades 1 y 2 conservan sus ocho subtemas y contenido aprobado sin regresiones.
- [ ] Unidad 3 presenta sus nueve subtemas desarrollados: Familia, Profesiones, Rutinas y lugares, Días y fechas, Presente habitual, Pasado (passato prossimo), Futuro simple, Rutinas diarias y La hora.
- [ ] Todos los subtemas desarrollados usan la misma estructura: introducción breve, bloques de referencia agrupados y ejemplos aplicados cuando corresponda.
- [ ] Todos los subtemas desarrollados aplican la jerarquía: título de sección Teoría 24 px; ruta 12 px; categoría 11 px; título de subtema 22 px; títulos internos/ejemplos 17 px; contenido (introducción, explicaciones, reglas, listas y celdas de tablas) 15 px; encabezados de tablas 14 px, tanto en móvil como en escritorio.
- [ ] Los títulos de sección se ven idénticos en tamaño, peso, color, interlineado, espaciado y alineación: Teoría en la jerarquía, Teoría dentro del subtema y Estadísticas.
- [ ] El contador de posición (por ejemplo, 3/4) aparece al extremo derecho de la misma fila que la ruta Etapa > Unidad; no aparece junto al título del subtema.
- [ ] Introducciones, párrafos explicativos, reglas y contenido de celdas mantienen exactamente 15 px; solo los encabezados de tabla usan un tamaño diferente.
- [ ] Las tablas usan padding 8 px vertical × 4 px horizontal y márgenes 3,5 px superior / 6 px inferior.
- [ ] Todas las tablas de Teoría usan columnas automáticas y proporcionales al contenido, padding horizontal de 4 px y vertical de 8 px. Ninguna palabra se divide. Si la tabla no cabe, solo ella se desplaza horizontalmente; el viewport permanece fijo y el texto completo se puede leer.
- [ ] Los encabezados, columnas, traducciones y ejemplos mantienen la jerarquía definida en PRODUCT_SPEC.md.
- [ ] En Profesiones, las formas de la columna Femenino (por ejemplo, «la medica», «la studentessa») están identificadas visualmente como italiano, se pueden tocar y pronuncian cada forma por separado con locale `it-IT`.
- [ ] El texto español y las notas dentro de las celdas tienen peso regular; solo el italiano pronunciable aparece en negrita.
- [ ] Todo fragmento italiano es pronunciable al tocar el propio texto y utiliza locale `it-IT`; no aparecen botones Play ni iconos de altavoz en Teoría. En prosa y títulos las expresiones italianas están en negrita y cursiva sin comillas angulares; en tablas, en negrita sin cursiva.
- [ ] En formas separadas por /, guion o raya, cada variante se pronuncia por separado y se ve un solo separador «/» (nunca «//»); guiones y rayas originales se conservan.
- [ ] La traducción española aparece en su columna/contexto de explicación y nunca se reproduce con voz italiana.
- [ ] En Países e idiomas, la traducción española entre paréntesis aparece solo junto al país; gentilicio e idioma no repiten traducciones.
- [ ] La navegación Anterior/Siguiente y el retorno mantienen el subtema y la unidad correctos. Al llegar al final de un tema, queda un margen visible suficiente antes de los botones; el último texto no queda cubierto por ellos.

## 4. Teoría — Unidades 4 a 6

- [ ] Se mantienen los títulos y subtemas previstos.
- [ ] Al abrir cualquier subtema, se muestra su título, categoría y ruta de navegación.
- [ ] El cuerpo permanece completamente vacío: sin párrafos, tablas, ejemplos, texto de relleno ni datos residuales.
- [ ] La navegación Anterior/Siguiente no introduce contenido no desarrollado.
- [ ] Ningún cambio de estilo o navegación modifica las Unidades 1–3.

## 5. Estadísticas y persistencia

- [ ] Sin sesiones italianas, se muestra un estado vacío real, sin datos ficticios.
- [ ] Las estadísticas visibles corresponden únicamente a Italiano.
- [ ] Los registros históricos de idiomas retirados no se muestran como idiomas disponibles ni contaminan las métricas actuales.
- [ ] Recargar la página conserva la selección, el audio y los datos italianos guardados.
- [ ] Los registros antiguos no italianos se mantienen en almacenamiento local sin mostrarse; no se borran automáticamente durante esta limpieza.

## 6. Validación técnica y módulos en espera

- [ ] `/api/health` responde correctamente.
- [ ] `/.env`, `/package.json`, `/server/provider.js` y `/tests/api.test.js` no son accesibles desde el servidor estático.
- [ ] Se mantienen las cabeceras de seguridad definidas en el backend.
- [ ] Si se modifica o reactiva Ruta, Entrenamiento o tutor IA, comprobar que el origen sea español y el destino italiano; estas pruebas no son criterio de aceptación de la UI activa mientras sigan bloqueados.

## 7. Registro de resultados

| Campo | Resultado |
|---|---|
| Commit probado | |
| Deploy LIVE de Render | |
| Dispositivo y navegador | |
| Escenario | |
| Resultado (aprobado / fallido) | |
| Pasos para reproducir | |
| Captura o log sin datos personales | |
| Severidad | |

**Criterio de salida:** no declarar aceptada una versión si falla una prueba de navegación, contenido, persistencia o pronunciación de las Unidades 1–3, o si aparece contenido dentro de Unidades 4–6.


### Ajuste de separación de tablas (30-11-2026)

- [ ] En los subtemas desarrollados, el espacio inmediatamente anterior a cada tabla se percibe reducido a la mitad (margen superior 3,5 px).
- [ ] El espacio inmediatamente posterior a cada tabla se percibe reducido a la mitad (margen inferior 6 px).
- [ ] La separación entre párrafo y tabla, y entre encabezado y tabla, se mantiene compacta sin que el texto se adhiera visualmente a la tabla.


## Revisión visual — espaciado y columnas de Teoría (30-11-2026)
- En Unidad 2, revisar «Artículos y concordancia» y «Artículos y adjetivos»: separación entre introducción, encabezados y tablas; confirmar que los bloques tabulares no dejan huecos mayores que otros subtemas.
- En «Artículos y adjetivos», comprobar las tres tablas y el espacio antes/después de cada una.
- En Unidad 3, subtema «Pasado (passato prossimo)», comprobar que las columnas se dimensionan según el contenido, que ninguna palabra se parte y que la tabla se desliza horizontalmente si no cabe.
- Verificar en Android en orientación vertical; revisar también escritorio/responsive si se dispone de navegador.


## Reinicio del estado al seleccionar secciones
- [ ] Expandir una unidad en Teoría, cambiar a Estadísticas y volver a Teoría: la jerarquía aparece colapsada.
- [ ] Seleccionar una vista de idioma en Estadísticas, cambiar a Teoría y volver a Estadísticas: el gráfico vuelve a «Global».
- [ ] Abrir un subtema y usar su flecha de retorno sin cambiar de sección: se conserva la unidad expandida.

## Tablas responsive y posición de títulos (30-11-2026)
- [ ] En «Futuro simple», las frases se ajustan en renglones adicionales y las columnas se distribuyen proporcionalmente; deslizar la tabla solo si una palabra indivisible no cabe; ninguna palabra se divide.
- [ ] Repetir la comprobación en todas las tablas de los subtemas desarrollados de Unidades 1–3: frases envueltas en renglones, columnas proporcionales, palabras completas y scroll horizontal solo para desbordamiento de palabras indivisibles; viewport fijo.
- [ ] Al alternar entre Teoría y Estadísticas, el título principal permanece en la misma coordenada vertical y ocupa la misma franja de 42 px.
- [ ] La cabecera «Teoría» del detalle del subtema conserva la misma línea superior.
- [ ] Verificar también en Android, orientación vertical, con el área segura del dispositivo.


## Apariencia alternativa «Verde» (30-11-2026)
- [ ] El selector «Apariencia» ofrece «Estándar» y «Verde» sin desplazar ni ocultar controles principales.
- [ ] «Verde» aplica título #245F59, subtema #39877A, fondo #EAF3F0, italiano #B66A32, activo #DCECE7 y texto #263B38.
- [ ] El estado activo de la unidad expandida y la navegación seleccionada usa #DCECE7; el texto conserva contraste legible.
- [ ] Las expresiones italianas pronunciables se distinguen con #B66A32, tanto en párrafos como en tablas, y mantienen TTS it-IT.
- [ ] Cambiar a «Estándar» restaura la apariencia anterior; la elección activa persiste después de recargar.
- [ ] Repetir en Android vertical y escritorio, incluyendo jerarquía, detalle de subtema y Estadísticas.


## Ajuste responsive — Pasado/Futuro y navegación inferior (30-11-2026)
- [ ] En «Pasado (passato prossimo)», revisar las tres tablas: formación del participio con más espacio para Ejemplo; elección del auxiliar con más espacio para el ejemplo italiano; participios frecuentes con columnas equilibradas.
- [ ] En «Futuro simple», comprobar que Persona sea más estrecha que las tres columnas de conjugación y que la tabla completa permanezca dentro del ancho disponible.
- [ ] Desplazarse hasta el final de «Futuro simple»: el último párrafo y el bloque de ejemplos deben poder leerse completos sin quedar detrás de «Anterior» o «Siguiente».
- [ ] Comprobar el desplazamiento con Android en orientación vertical, incluyendo el área segura inferior y distintos tamaños de pantalla.


## Corrección de recorte — tablas y lectura de Teoría (01-12-2026)
- [ ] Confirmar que encabezados de tablas Pasado/Futuro muestran palabras completas, con saltos solo entre palabras.
- [ ] Revisar todas las celdas de Pasado y Futuro: sin letras cortadas, texto superior ni inferior oculto.
- [ ] Desplazarse hasta el final de Futuro simple y comprobar que el último texto queda por encima de Anterior/Siguiente.
- [ ] Repetir en Android vertical y en pantalla de escritorio; verificar también otras tablas de Teoría para evitar regresiones globales.


## Ajuste de columnas proporcionales y espacio final (01-12-2026)
- [ ] En todas las tablas de Teoría, comprobar que las columnas se distribuyen según el contenido: etiquetas cortas ocupan menos espacio y frases largas reciben más ancho.
- [ ] En Pasado y Futuro, confirmar que no se aplican porcentajes fijos por columna, que los encabezados se leen completos y que el texto se ajusta entre palabras.
- [ ] Comprobar que el espacio después del último contenido es aproximadamente 45 px, más el área segura inferior del dispositivo, y que Anterior/Siguiente no cubren el texto.
- [ ] Repetir en Android vertical y escritorio; validar especialmente el final de Futuro simple.


- [ ] Comprobar que los objetivos italianos largos dentro de celdas se ajustan primero en espacios y solo usan salto de emergencia cuando no caben; nunca deben desbordar la tabla ni provocar que se corten encabezados.


## Padding horizontal y ajuste de palabras en Pasado/Futuro (01-12-2026)
- [ ] Confirmar que las tres tablas de Pasado y la tabla de Futuro mantienen columnas proporcionales según el contenido con padding horizontal de 4 px por lado y 8 px vertical.
- [ ] Comprobar que ninguna palabra se parte, ni siquiera en tokens indivisibles; si no cabe, la tabla completa se desliza horizontalmente dentro de su propio contenedor.
- [ ] Verificar que encabezados y celdas permanecen íntegros, que el desplazamiento horizontal ocurre solo dentro de la tabla y que la pantalla no se desplaza lateralmente.
- [ ] Revisar Android vertical y escritorio; confirmar que el texto final de Futuro no queda detrás de Anterior/Siguiente.


## Regla global de tablas sin división de palabras (01-12-2026)
- [ ] Revisar todos los subtemas desarrollados de Unidades 1–3, no solo Pasado/Futuro: ninguna palabra se corta ni se guiona.
- [ ] Cada tabla usa primero el ancho disponible: columnas proporcionales y frases envueltas en renglones; padding horizontal 4 px, vertical 8 px.
- [ ] Confirmar que una tabla sin palabras indivisibles demasiado largas no activa scroll horizontal. Solo activarlo si el ancho mínimo de palabras completas supera el viewport; el viewport permanece fijo.
- [ ] Confirmar que el scroll horizontal no se propaga a la página ni interfiere con el scroll vertical del contenido.


## Corrección de prioridad: ajuste de frases antes del scroll (01-12-2026)
- [ ] En todas las tablas de todos los subtemas de Unidades 1–3, confirmar que las frases se envuelven en renglones adicionales y las columnas se reparten proporcionalmente dentro del ancho disponible.
- [ ] Verificar que tablas con frases largas, pero palabras individuales que sí caben, no muestran desplazamiento horizontal.
- [ ] Verificar que el scroll horizontal aparece únicamente cuando una o más palabras/etiquetas indivisibles no caben completas ni con 4 px de padding horizontal.
- [ ] Confirmar que ninguna palabra se divide o guiona y que el scroll, si aparece, queda contenido en la tabla afectada.
- [ ] Repetir en Android vertical y escritorio, incluyendo subtemas de vocabulario, gramática, conjugación y ejemplos.


## Selector de color por icono (01-12-2026)
- En encabezado global, comprobar que el icono de paleta está visible y abre el diálogo «Combinación de colores».
- Cambiar Estándar ↔ Verde; confirmar que el tema se aplica inmediatamente y se conserva al recargar.
- En el detalle de Teoría, confirmar que la paleta queda inmediatamente a la izquierda del audio y que ambos controles abren/actúan de forma independiente.


- En Android, comprobar que el encabezado global permite tocar la paleta sin que el título de sección se superponga; en el detalle de Teoría verificar que paleta y audio tienen espacios separados, sin solaparse.


## Paleta multicolor y proporciones específicas de tablas (01-12-2026)
- [ ] El icono de paleta muestra cuatro manchas de pintura claramente diferenciadas (rojo, amarillo, azul y verde) en encabezado global y detalle de Teoría.
- [ ] En «Edad y procedencia», Italiano/Español se distribuyen en dos columnas equilibradas; las frases se envuelven por espacios, sin saltos manuales innecesarios ni palabras partidas, y el texto de cada fila comienza alineado arriba.
- [ ] En la segunda tabla de «Passato prossimo» («Elección del auxiliar»), la columna Auxiliar es compacta (aprox. 23 %) y el ejemplo utiliza el espacio restante (aprox. 77 %), sin margen vacío excesivo a la derecha.
- [ ] Las otras tablas y subtemas mantienen la regla global: frases se envuelven dentro del viewport; scroll horizontal solo para palabras/etiquetas indivisibles que no caben.


## Cabecera de Teoría al entrar a un subtema
- [ ] Confirmar que el título «Teoría» permanece exactamente centrado en pantalla al abrir y cambiar entre subtemas.
- [ ] Confirmar que el icono de paleta conserva su posición fija a la izquierda del audio, sin desplazamiento horizontal o vertical.
- [ ] Confirmar que Volver permanece anclado al extremo izquierdo y que ningún control se solapa en anchos móviles.
- [ ] Verificar que la paleta de pintor muestra claramente sus cuatro manchas de color en el Preview publicado.


## Reequilibrio de la segunda tabla de Passato prossimo (01-12-2026)
- [ ] Confirmar que «Auxiliar» ocupa aproximadamente el 30 % y «Ejemplo en italiano» el 70 % del ancho de la tabla.
- [ ] Confirmar que las dos celdas comienzan alineadas arriba y que ejemplos largos usan renglones adicionales sin desbordar.
- [ ] Revisar en Android vertical que la proporción se percibe equilibrada y no activa scroll horizontal innecesario.


## Presente habitual — terminaciones agrupadas (01-12-2026)
- [ ] En apariencia clásica/Estándar, confirmar que «Terminaciones» agrupa visualmente `-are`, `-ere` y `-ire`, y que «Pronombre» ocupa las dos filas del encabezado.
- [ ] Comprobar que las celdas compartidas están realmente combinadas: `-o`, `-i`, `-iamo` (tres columnas), `-e` y `-ono` (dos columnas).
- [ ] Verificar que las terminaciones distintas (`-a`, `-ate`, `-ete`, `-ite`, `-ano`) conservan celdas independientes.
- [ ] Confirmar que los seis ejemplos aparecen debajo en tarjetas compactas de dos columnas, sin recorte ni scroll horizontal innecesario.
- [ ] Tocar infinitivos, pronombres y formas conjugadas de los ejemplos; cada fragmento italiano debe pronunciarse individualmente con voz it-IT.
- [ ] Confirmar que la nota de verbos `-ire` diferencia el modelo `dormire` de los verbos que incorporan `-isc-`.
- [ ] Repetir en Android vertical y escritorio; comprobar que la disposición se mantiene legible en la paleta clásica y en Verde.


## Futuro simple — terminaciones compartidas (01-12-2026)
- [ ] Confirmar que la tabla muestra una sola columna «Terminación», ya que las formas son idénticas para -are, -ere e -ire.
- [ ] Comprobar las seis terminaciones (-ò, -ai, -à, -emo, -ete, -anno) y su correspondencia con los pronombres.
- [ ] Verificar seis ejemplos de aplicación debajo de la tabla, en tarjetas con el mismo estilo que Presente habitual.
- [ ] Confirmar la explicación de la raíz: se elimina la -e final y -are cambia -a- por -e- (parlare → parler-).
- [ ] Revisar pronunciación táctil individual y legibilidad en Android vertical, escritorio y paleta clásica/Estándar.


## Regla estricta global de tablas y ejemplos de conjugación (02-12-2026)
- [ ] Revisar varias tablas de Teoría, incluidas Edad y procedencia y Passato prossimo: ninguna palabra se corta, se guiona ni se sale de su celda.
- [ ] Confirmar que las columnas usan distribución automática proporcional al contenido de toda la tabla y que el conjunto minimiza los renglones; no hay porcentajes fijos ni layout fijo.
- [ ] Confirmar que las frases se ajustan solo entre palabras y que el scroll horizontal aparece únicamente cuando una palabra/etiqueta indivisible no cabe completa dentro del viewport.
- [ ] Cuando sea necesario, el scroll queda dentro del contenedor de esa tabla; la página y la pantalla no se desplazan horizontalmente.
- [ ] Verificar padding de 4 px horizontal y 8 px vertical, márgenes de 3,5 px superior y 6 px inferior.
- [ ] En Presente habitual, los seis ejemplos de aplicación aparecen en una tabla Italiano / Español, no en tarjetas; tocar cada forma italiana y comprobar pronunciación it-IT.
- [ ] En Futuro simple, los seis ejemplos de aplicación aparecen en la misma tabla Italiano / Español; comprobar traducciones, pronunciación y ausencia de cortes/desbordamiento.
- [ ] Repetir en Android vertical y escritorio, en paleta Estándar y Verde.


## Opción A — separadores de terminaciones en Presente habitual (02-12-2026)
- [ ] Confirmar que las columnas -are / -ere / -ire se distinguen por separadores verticales discretos, manteniendo el mismo fondo y color de texto.
- [ ] Confirmar que las celdas combinadas para terminaciones compartidas siguen unificadas y no muestran divisiones internas falsas.
- [ ] Confirmar que la tabla de Futuro conserva exactamente su formato visual anterior.
- [ ] Tras elegir el tratamiento visual de las tablas de ejemplos, comprobarlo en Presente habitual y Futuro sin alterar las tablas normales de referencia.


## Corrección visible de terminaciones y esquema 1 global para ejemplos (03-12-2026)
- [ ] Presente habitual: comprobar que los separadores entre las terminaciones diferenciadas se ven claramente (3 px, sólidos) y que no aparecen divisiones dentro de celdas combinadas.
- [ ] Futuro: confirmar que la tabla de terminaciones conserva exactamente su aspecto anterior.
- [ ] En todos los subtemas de todas las unidades, revisar las tablas de ejemplos: acento lateral de 4 px y alternancia sutil de filas.
- [ ] Confirmar que las tablas normales de referencia no adquieren el acento ni la alternancia.
- [ ] Repetir en paletas Estándar y Verde, escritorio y Android vertical.

## 03-12-2026 — Revisión visual de tablas (pendiente de publicación)
- Verificar Presente habitual: todas las celdas de terminaciones con el mismo fondo; encabezados con la misma tipografía que las tablas de referencia; separadores verticales conservados.
- Verificar ejemplos de aplicación de Presente y Futuro: sin tarjeta exterior de fondo tenue, padding o borde redondeado; título y nota conservados; esquema 1 visible directamente en la tabla.
- Verificar ejemplos de adjetivos: sin tarjeta exterior redundante.
- Pendiente: revisar la versión LIVE de Render y hacer prueba visual en móvil después del despliegue.
