# Especificación de producto — Adaptive Language Tutor

Documento de referencia para reglas funcionales, UX, contenido y pedagogía. No es un registro de despliegues ni de pruebas técnicas.

## Cómo consultar esta especificación

- Identifica primero el área afectada en el índice del README.
- Lee solo la sección y subsecciones vinculadas a la tarea; amplía a secciones relacionadas cuando haya dependencias entre navegación, audio, contenido o persistencia.
- Ante una contradicción, prevalece la regla vigente de esta especificación frente a notas históricas. Si una instrucción nueva cambia una decisión, actualiza aquí la regla y registra la decisión en el README.
- No infieras que una función descrita como requisito está operativa: confirma su implementación en el código y su estado en PROJECT_STATUS.md.

## 2. Alcance vigente de la aplicación

La interfaz de trabajo actual prioriza Teoría y Estadísticas. Ruta y Entrenamiento conservan sus implementaciones en el repositorio, pero están temporalmente bloqueados desde la navegación.

La app abre directamente en Teoría; no hay pantalla de bienvenida ni sección de Configuración.

### Navegación inferior

La barra fija contiene cinco posiciones, en este orden:

1. Ruta — icono de mapa; bloqueada temporalmente.
2. Entrenamiento — icono de pesas; bloqueada temporalmente.
3. Idiomas — selector central elevado y destacado, con globo y bandera del idioma activo.
4. Teoría — disponible.
5. Estadísticas — disponible.

Reglas:
- La barra ocupa una sola fila en móvil. Los accesos de sección usan solo iconos, sin etiquetas debajo. Cada icono usa una caja estable de 32 px y los SVG internos un tamaño explícito de 26 px, sin depender de dimensiones intrínsecas del navegador.
- El selector central de idioma es visualmente mayor y destacado; no cuenta como una sección de contenido.
- No mostrar la barra inferior en actividades a pantalla completa.
- Ruta y Entrenamiento no deben abrirse desde la interfaz mientras estén bloqueados; no borrar sus módulos internos.
- El selector de idioma abre un diálogo/mosaico. En el alcance actual solo Italiano está disponible. Al confirmar o cancelar, regresar a la sección disponible actual.
- No añadir una sección Configuración.

### Cabecera y controles globales

- Los títulos de sección se mantienen centrados, salvo las jerarquías y rótulos internos definidos para Teoría.
- En pantallas principales se conserva un único selector de ajustes de audio por cabecera. Al desplegarlo muestra Volumen de música, Música, Lectura y Motor de voz. Edge MP3 es el motor inicial; «Voz del dispositivo» permanece disponible como fallback explícito. La música queda solicitada en ON por defecto e intenta iniciarse automáticamente; si el navegador bloquea autoplay, el selector conserva ON y se reintenta al primer gesto del usuario. OFF pausa la pista y se conserva al recargar.
- En el detalle de Teoría, la cabecera interna reúne retorno, título «Teoría» y el mismo selector unificado de ajustes de audio; no duplicar controles individuales.
- Los controles icon-only requieren nombre accesible, foco visible y área táctil suficiente.
- No mostrar estados internos de IA, mensajes de relleno ni subtítulos redundantes.

## 3. Idioma y audio

- Idioma de origen fijo: español (`es-CL`).
- Idioma objetivo activo y único: italiano (`it-IT`).
- La interfaz no ofrece selección de otros idiomas. No mantener catálogos, traducciones didácticas ni flujos paralelos para otras lenguas.
- La arquitectura base puede reutilizarse para otro par de idiomas, pero no se deben reutilizar sin adaptación los contenidos, ejemplos, reglas gramaticales ni traducciones italianas. Cada nuevo par define idioma de origen, idioma objetivo, locales TTS, interfaz/instrucciones, currículo y persistencia segregada. No reactivar catálogos antiguos: crear un paquete de contenido nuevo sobre la estructura común y validar el par completo.
- Las consignas auxiliares, reglas, traducciones y explicaciones se presentan en español. El contenido que se aprende, produce o escucha se presenta en italiano.
- En Teoría, la lectura automática está desactivada. El usuario activa la pronunciación manual del fragmento italiano.
- Edge MP3 es el motor TTS inicial: el navegador solicita cada segmento a `POST /api/tts` y reproduce el MP3 mediante un único elemento de audio. El backend usa `node-edge-tts`, sin cuenta, clave API ni variables de entorno; voces permitidas: italiano (`it-IT-IsabellaNeural`/`it-IT-ElsaNeural`) y español chileno (`es-CL-CatalinaNeural`). El endpoint limita el texto a 4.000 caracteres, la salida a 8 MB y las solicitudes a 30 por 10 minutos. La síntesis del servidor tiene un timeout de 30 segundos y el cliente espera hasta 35 segundos; el backend valida la firma MP3/ID3 o MPEG, registra diagnósticos seguros sin guardar el texto pronunciado y el cliente muestra el motivo del error. El smoke test real valida tanto el proveedor Edge como `POST /api/tts` en Render. La conexión depende de un protocolo online no oficial, sin SLA ni garantía de continuidad; el texto se envía al servicio remoto de Microsoft para sintetizarlo.
- La selección «Voz del dispositivo» activa el controlador Web Speech anterior como fallback explícito. No cambiar de motor silenciosamente durante una locución. Si Edge falla, informar el error y permitir que el usuario seleccione el fallback.
- Para Safari iOS, desbloquear el elemento MP3 durante el primer gesto del usuario. Edge MP3 debe intentar mezclarse con la música de fondo sin pausarla explícitamente; si Safari interrumpe el elemento musical, el controlador puede intentar recuperarlo mientras la página siga visible y Música continúe ON. El fallback «Voz del dispositivo» (Web Speech) conserva la pausa de música durante la locución y la reanudación al finalizar la frase/secuencia, porque ese motor puede monopolizar la sesión de audio. No mantener TTS ni música en segundo plano. El ajuste `navigator.audioSession.type = "playback"` y la velocidad 0.84/tono 1.0 se aplican solo al fallback Web Speech en Safari.
- Todo texto italiano visible en Teoría se pronuncia tocándolo directamente; no se muestran botones Play ni iconos de altavoz, tampoco en frases largas. Cada palabra o variante separada por «/», guion u otro separador es un objetivo táctil independiente y usa `it-IT`. El español solo se sintetiza cuando el segmento se marca explícitamente con `es-CL`; nunca se lee como italiano.
- No reproducir traducciones españolas como si fueran italiano ni sustituir la voz objetivo por una voz española.
- Al retroceder o cambiar de sección, detener TTS y cancelar locuciones pendientes.
- La música ambiental solo puede reproducirse mientras la aplicación está en primer plano. Al recibir `visibilitychange` con `document.hidden === true` o el evento `pagehide`, pausar inmediatamente la pista; nunca mantener audio en segundo plano. Al volver al primer plano, reanudar solo si Música sigue habilitada.
- La selección musical futura puede organizarse por idioma objetivo. Para italiano se priorizan piezas instrumentales italianas, tranquilas y sin voz: Vivaldi (Largo del Concierto para laúd RV 93; Largo de Invierno de Las cuatro estaciones), Boccherini (Minuetto del Quinteto Op. 11 n.º 5), Corelli (Pastorale del Concerto Grosso Op. 6 n.º 8) y una Tarantella napolitana para momentos más animados. Composición de dominio público no implica que cualquier grabación lo sea; verificar por separado la licencia del máster/interpretación.
- En los módulos futuros de Ruta y Entrenamiento, las consignas auxiliares usan `es-CL` y el contenido objetivo usa `it-IT`.
- Si no hay una voz compatible, no asignar la voz de otro idioma. En Android/Chrome, gestionar la carga de voces y validar el sonido real en dispositivo; una llamada TTS sin error no demuestra que se haya oído.

## 4. Teoría: jerarquía y navegación

Teoría es una sección independiente de consulta. Abrirla no inicia ejercicios ni una sesión IA.

### Jerarquía de contenido

La navegación vigente es:

**Nivel → Unidad → Tema**

- Gramática, Vocabulario y Expresiones son categorías de temas, no niveles de navegación.
- A1 se titula «Principiante». La jerarquía conserva seis unidades, en este orden:
  1. Primeros contactos
  2. Datos personales y entorno
  3. Rutinas y tiempo
  4. Comida y compras
  5. Viajes y orientación
  6. Números y cantidades
- En la lista, las unidades se numeran con números arábigos. Los temas no se numeran.
- Los temas se agrupan bajo su unidad y llevan un icono de categoría: Gramática, Vocabulario o Expresiones.
- Solo una unidad puede estar expandida a la vez. Al abrir otra, la anterior se colapsa. Tocar la unidad abierta la colapsa.
- La lista conserva las ramas abiertas, sin tarjetas altas ni conectores duplicados. Las unidades tienen un acento azul y una línea/borde lateral; los temas mantienen sangría e icono de categoría.
- El encabezado de Teoría permanece fijo al desplazarse por la lista. El nivel y las unidades se desplazan normalmente.
- El título de sección mantiene un formato único en todas sus ubicaciones: Teoría en la jerarquía, Teoría dentro del detalle y Estadísticas. Alinear tamaño (24 px), peso, color, interlineado, espaciado y centrado; el cambio a detalle no debe reducir ni alterar visualmente el título.
- Los títulos de etapa, unidad y tema mantienen una jerarquía tipográfica consistente; las filas son compactas, legibles y con área táctil adecuada.

### Detalle de tema

- La cabecera interna contiene retorno a la izquierda, «Teoría» centrado y el selector de ajustes de audio a la derecha. El desplegable ofrece Volumen de música, Música, Lectura y Motor de voz. Edge MP3 es la opción inicial y «Voz del dispositivo» el fallback explícito. El control «Lectura» habilita/deshabilita toda la salida TTS; en OFF, ningún toque ni flujo automático debe emitir voz. Al volver a ON, se habilita de nuevo la pronunciación táctil sin sustituir el toque sobre el texto italiano.
- Debajo de la cabecera, la ruta breve Nivel > Unidad ocupa una fila propia; el segmento de unidad comienza con su número (por ejemplo, «Nivel A1 > Unidad 2 · Datos personales y entorno»). El contador de temas (por ejemplo, 3/4) se alinea al extremo derecho de esa misma fila, no junto al título del tema. La categoría e icono aparecen debajo de la ruta y el título del tema en la línea siguiente.
- El bloque superior del detalle permanece fijo durante el desplazamiento; el contenido se desplaza debajo y no debe quedar oculto.
- La flecha de retorno es el único control de regreso del detalle. Devuelve al árbol y conserva expandida la unidad de origen.
- La navegación Anterior/Siguiente permanece disponible al final del contenido, con área táctil suficiente. El área desplazable reserva al menos 170 px de espacio inferior para que el último elemento no quede cubierto por los controles.
- El detalle no debe mostrar encabezados o controles de audio duplicados.

## 5. Teoría: reglas editoriales, contenido y presentación

### Criterios comunes

- El contenido debe ser real, correcto y pertinente al idioma objetivo. No mostrar textos genéricos como si fueran material desarrollado.
- Todos los temas desarrollados siguen la misma estructura visual y editorial: (1) introducción breve que sitúa el contenido; (2) uno o más bloques de referencia con regla/explicación antes de la tabla o lista; (3) ejemplos aplicados con traducción española cuando aporten valor. Si una sección no aplica, se omite su contenido, pero se conserva la misma jerarquía, espaciado y agrupación. No crear excepciones de maquetación por tema. Evitar redundancias, duplicación de reglas y párrafos extensos que puedan convertirse en una tabla o lista más clara.
- Explicar las reglas antes de la tabla correspondiente, nunca dentro de las celdas. Los ejemplos trabajados aparecen después de las reglas.
- Una regla por línea o elemento. Usar listas, subtítulos, tablas breves y sangría para expresar relaciones; una subregla se anida bajo su regla principal. Las excepciones forman un bloque separado y explican el caso, no son ejemplos sueltos.
- Mantener separado el contenido de tiempos verbales distintos. Una excepción del pasado no se coloca en el futuro, aunque el mismo verbo sea irregular en ambos.
- Los ejemplos corresponden al idioma activo y llevan traducción española cuando sea útil.
- **Norma obligatoria de concatenación gramatical (todos los temas pasados y futuros):** para cada tema, identificar y registrar todos los conceptos/reglas que necesita para comprenderlo y cada regla que introduce o aplica. Antes de darlo por desarrollado, comprobar que cada prerrequisito ya fue explicado en un tema anterior; si nace en el propio tema, explicarlo antes de su primera aplicación y antes de los ejemplos. La revisión incluye pronombres, artículos, género/número, concordancia, preposiciones, auxiliares, conjugaciones, tiempos verbales, construcciones, fórmulas de cortesía, números y cualquier forma incidental en tablas de vocabulario o expresiones. No basta con que una palabra aparezca antes: debe existir una explicación suficiente de su función y forma. Si falta un prerrequisito, reordenar temas cuando sea pedagógicamente coherente o desarrollar primero la explicación; no ocultar el vacío mediante referencias vagas. El registro técnico vive en `src/core/curriculum-concordance.js`, con tema, unidad, categoría, conceptos requeridos, conceptos introducidos y estado de auditoría. `validateCurriculumConcordance` compara el registro con el orden real de la aplicación y verifica que ningún concepto se aplique antes de introducirse. Todo tema nuevo debe añadirse al registro; los temas sin cuerpo desarrollado quedan `pending-content` y no se consideran auditados. Ejemplo de control: «Pronombres y ser/estar» debe preceder a «Decir el nombre», porque este último aplica pronombres; artículos y concordancia deben preceder a Familia y Profesiones.

- En títulos y explicaciones, las expresiones italianas se muestran en **negrita y cursiva**, sin delimitadores angulares; se añade la traducción española entre paréntesis cuando corresponda. En tablas se mantienen en **negrita sin cursiva**. Los encabezados de tablas no heredan ese formato. El resto del texto del cuerpo de las celdas (traducciones, notas y explicaciones en español) va en peso regular; solo las expresiones italianas pronunciables destacan en negrita.
- No modificar contenido ya aprobado por una tarea de estilo que no lo incluya expresamente.

### Tablas y ejemplos

- **Regla estricta y global de tablas (todas las unidades, presentes y futuras): ninguna palabra puede cortarse, dividirse, guionarse automáticamente ni desbordarse fuera de su celda o del viewport.** Las celdas se dimensionan con algoritmo automático e intrínseco (table-layout: auto): cada columna recibe espacio según el contenido de toda la tabla, procurando minimizar el número total de renglones usados por las celdas en conjunto, no optimizar cada columna de forma aislada. Las frases se ajustan solo entre palabras. Las palabras/etiquetas indivisibles conservan su ancho mínimo completo. Primero se aprovecha todo el ancho disponible y se distribuye proporcionalmente entre columnas; solo si el ancho mínimo intrínseco de la tabla supera el viewport, su contenedor individual activa scroll horizontal. Nunca se desplaza horizontalmente la página. No usar anchos porcentuales fijos ni layout fijo como excepción en tablas existentes. Ajustes secundarios: padding de 8 px en los cuatro lados; márgenes exteriores 3,5 px arriba y 6 px abajo. El scroll es el último recurso, no el comportamiento predeterminado. En Artículos y Artículos y adjetivos, el espacio entre bloques/tablas se compacta conforme al espaciado común.
- Jerarquía tipográfica común para todos los temas desarrollados: título de sección «Teoría» **24 px**; ruta **12 px**; categoría **11 px**; título del tema K **22 px**; títulos internos (sub-temas, ejemplos y similares) E/H **17 px** con margen superior de **4 px**; contenido —introducciones, explicaciones, reglas, listas y celdas del cuerpo de tablas— D/F/G **15 px**, idéntico en párrafos y tablas; encabezados de tablas **14 px**. El único tamaño de texto distinto dentro de una tabla es el encabezado. Padding de celdas G **8 px en los cuatro lados**; margen de tablas G **3,5 px superior y 6 px inferior**. Los mismos valores se aplican en móvil y escritorio, sin una escala tipográfica distinta por viewport.
- La regla estricta de tablas prevalece en todas las vistas: palabras completas, sin cortes ni desbordamiento; columnas automáticas proporcionales según el contenido global para reducir renglones totales; scroll horizontal individual solo cuando el mínimo intrínseco de palabras completas lo exija.
- Priorizar encabezados breves y columnas que reflejen las categorías relevantes. Usar tablas compactas frente a párrafos o listas extensas cuando la comparación sea más clara.
- Agrupar ejemplos por forma, terminación o categoría gramatical pertinente; no usar pronombres como eje si no representan la regla.
- Cada palabra, frase o variante italiana separada por «/», guion u otro separador debe tener pronunciación individual al tocar el propio texto. Si el contenido de origen trae «//» consecutivos, se normalizan visualmente a un único «/». No añadir botones Play, altavoces ni iconos de audio dentro de tablas o ejemplos; tampoco añadir etiquetas de género, traducciones ni puntuación auxiliar al fragmento pronunciado.
- Las capturas de referencia aportan estructura, no instrucciones para copiar fondos oscuros o tipografía ajena. Conservar la estética clara y tipografía base de la app.

### Temas desarrollados y distribución vigente

La distribución se reorganiza para reducir la concentración en «Rutinas y tiempo» y desarrollar de forma gradual las unidades que antes tenían muy pocos temas. Conteo actual: **4 / 6 / 6 / 4 / 5 / 4** (Unidades 1 a 6; 29 temas en total). El reparto prioriza coherencia con el título y prerrequisitos, no igualdad numérica artificial.

**Unidad 1 — Primeros contactos (4 temas)**
- Saludos y despedidas.
- Decir el nombre.
- Cómo estás.
- Decir el nombre: explicar el reflexivo chiamarsi y las formas io mi chiamo, tu ti chiami y Lei si chiama antes de los ejemplos.
- Cómo estás: aclarar el uso de stare y las formas tu stai, Lei sta e io sto antes de las expresiones.
- Pronombres y ser/estar: explica la omisión habitual del sujeto, el tratamiento formal «Lei» en tercera persona singular y el uso contextual de essere/stare, sin equivalencias automáticas.

**Unidad 2 — Datos personales y entorno (6 temas)**
- Familia: introduce mio/mia/miei/mie antes de aplicarlos.
- Profesiones: formas masculinas y femeninas, con pronunciación independiente y locale it-IT.
- Artículos y concordancia: reglas breves antes de tablas separadas de artículos definidos e indefinidos; género, plural y uso partitivo frecuente.
- Artículos y adjetivos: reglas -o/-a y -e, con aplicaciones de género y número.
- Avere: conjugación completa en presente, incluida la forma formal Lei; posesión, edad y referencia a su función auxiliar en passato prossimo.
- Edad y procedencia: avere debe estar explicado antes de las preguntas de edad; essere di se apoya en Unidad 1; venire da incluye la conjugación de venire antes de sus ejemplos. Distinguir hai/sei informal de ha/è formal.

**Unidad 3 — Rutinas y tiempo (6 temas)**
- Gramática, en orden: Presente habitual; Fare y andare: verbos frecuentes; Pasado (passato prossimo); Futuro simple.
- Vocabulario: Rutinas y lugares.
- Expresiones: Rutinas diarias.
- Las formas de presente y los verbos irregulares se explican antes de usarlos en rutinas. Svegliarsi se identifica como reflexivo y se explica mi sveglio antes de su aplicación. El pasado introduce auxiliares, participios y concordancia antes de los ejemplos; la tabla de participios incluye y traduce los infinitivos usados en sus ejemplos. El futuro se presenta como ampliación y distingue su uso del presente para planes inmediatos. La hora se reubica en Unidad 6 junto con fechas y cantidades.

**Unidad 4 — Comida y compras (4 temas)**
- Cantidades y artículos: introduce artículos partitivos (del/dello/della/dell’/dei/degli/delle) antes de aplicarlos.
- Números cardinales y ordinales: se adelantan desde Unidad 6 para introducir números antes de su aplicación en compras, medidas, fechas y precios; incluye concordancia masculina/femenina en singular/plural.
- Comida y productos.
- Pedir en un café: fórmulas de cortesía sin usar verbos aún no enseñados.

**Unidad 5 — Viajes y orientación (5 temas)**
- Países e idiomas: reubicado desde Unidad 2 porque contextualiza destinos, nacionalidades e idiomas; conserva su contenido aplicado.
- Ciudad y transporte.
- Preposiciones de lugar.
- Ubicación e indicaciones.
- Ayuda y necesidades.
- Los cuatro temas de viaje/orientación distintos de Países e idiomas mantienen sus cuerpos pendientes; al desarrollarlos, las preposiciones deben preceder a las expresiones que las aplican.

**Unidad 6 — Números y cantidades (4 temas)**
- Días y fechas.
- Medidas y cantidades.
- La hora: reubicada desde Unidad 3 para agrupar expresiones de tiempo con números y cantidades.
- Precios y pagos: mantiene el orden posterior a la introducción de números en Unidad 4; costare se conjuga antes de aplicar Quanto costa?
- El orden aplica primero los números en Unidad 4 y después los contextualiza en fechas, medidas, hora y precios en Unidad 6.

Los ejemplos mantienen traducción española cuando aporte valor y pronunciación táctil individual para cada forma italiana. Todas las unidades desarrolladas usan la estructura común: introducción y prerrequisitos, explicación/reglas, referencia y ejemplos aplicados. Las unidades 1–4 y 6 tienen contenido aplicado; en Unidad 5, Países e idiomas está desarrollado y los otros cuatro temas conservan sus cuerpos pendientes.

## 6. Estética general

- El selector ofrece dos paletas, en este orden: «Por defecto» y «Verde». «Por defecto» es la selección inicial para usuarios sin preferencia guardada. Naranjo y Naranjo monocolor se retiraron; las preferencias antiguas por cualquiera de ellas migran automáticamente a Por defecto.
- Jerarquía cromática común: título de sección y nivel usan el tono más oscuro; la celda del nivel tiene fondo oscuro y texto blanco; las unidades usan una superficie clara, numeración/flecha oscuras y título en tono medio; los temas mantienen el tono medio sin tarjeta de fondo. Por defecto: nivel #24476A, unidad #DCE8F5, número #24476A y títulos de unidad/tema #315F8C. Verde: fondo de nivel igual al fondo de pantalla #EAF3F0 con texto #245F59, unidad #DCECE7, número #245F59 y títulos de unidad/tema #39877A.
- Los iconos semánticos quedan excluidos de la transformación cromática: ABC mantiene a azul (#2F6E9E), b naranja (#D97736), c verde (#2E8B65); libro SVG rojo (#C62828) y globos SVG café (#795548).
- Apariencia «Verde»: título y nivel #245F59; unidad #DCECE7; título de unidad/tema #39877A; fondo #EAF3F0; italiano pronunciable #B66A32; texto general #263B38.
- La paleta Azul fue retirada; las preferencias guardadas con `azul` migran a Por defecto.
- Apariencia «Por defecto»: título de sección y nivel #24476A; unidades y títulos secundarios #315F8C; fondo #F3F6FA; estados activos #DCE8F5; texto #1D3048; encabezados de tablas azul claro #BFD3E8 con texto #24476A; filas alternas de ejemplos #E2ECF6 y filas base blancas, con acento #6688AD.
- Las dos paletas se aplican por función a todas las pantallas, niveles, unidades y temas, sin alterar jerarquía, tipografía ni contenido.
- Mobile-first, limpia, clara y minimalista. Evitar desplazamiento horizontal de página.
- Fondo claro, tipografía común y tamaños legibles; no copiar el tema oscuro de capturas de referencia.
- El texto italiano se distingue visualmente del español y se pronuncia tocando directamente cada fragmento; no se añaden controles de reproducción junto al texto.
- Los colores de jerarquía deben comunicar nivel/unidad/categoría sin crear tarjetas pesadas ni decoraciones innecesarias.
- Mantener espaciado suficiente entre unidades y temas sin huecos excesivos; no reducir áreas táctiles para compactar.
- Evitar textos cortados, palabras partidas, encabezados duplicados, controles repetidos y estilos contradictorios.
- En propuestas de interfaz solicitadas por el usuario, mostrar pantallas visuales con aspecto de app, no tablas comparativas ni diagramas ASCII. Representar cada sección/subsección afectada y sus estados relevantes; para alternativas A/B, mostrar la misma pantalla en cada variante. No introducir mockups si no fueron solicitados.

## 7. Estadísticas

- Estadísticas es la única sección disponible para métricas, historial y evolución.
- Mostrar únicamente datos reales guardados; sin sesiones, usar estado vacío y no datos ficticios.
- La tabla y los gráficos muestran únicamente actividad del idioma italiano. Los registros locales heredados de otros idiomas no se mezclan en las métricas actuales.
- Los gráficos deben priorizar el viewport móvil, usar el ancho disponible y evitar scroll horizontal de la página.
- No duplicar métricas en Teoría ni en pantallas de Ruta/Entrenamiento.

## 8. Requisitos conservados para Ruta y Entrenamiento

Estos módulos permanecen temporalmente inaccesibles desde la navegación y en espera de desarrollo. Se conserva solo la infraestructura que tenga utilidad para su futura reactivación; antes de habilitarlos, revisar el código y el estado técnico real. Su par lingüístico será español (`es-CL`) → italiano (`it-IT`).

### Ruta
- Ruta es el recorrido principal, no una sección adicional llamada «Modo historia».
- La jerarquía de aprendizaje usa unidades secuenciales y contenido definido por idioma, nivel y objetivo comunicativo; no muestra selectores de Entrenamiento ni métricas.
- El diseño pedagógico vigente contempla unidades con vocabulario/reglas y aplicación contextual, y calificación por estrellas según respuestas puntuables. Los umbrales y el contenido deben coincidir con el código validado y no alterarse sin una decisión explícita.
- El progreso confirmado de Ruta se guarda por idioma/unidad y permite reanudar desde la última respuesta guardada.
- Reiniciar Ruta requiere confirmación y afecta solo el progreso de Ruta del idioma activo; no borrar historial de Entrenamiento, vocabulario ni estadísticas generales.
- El resumen debe mostrar una calificación visible y una salida funcional: iniciar la unidad siguiente si está desbloqueada, repetir la actual si corresponde o volver al mapa. No desbloquear si falta una actividad integradora requerida.
- «Reforzar» solo incluye palabras/frases incorrectas con pronunciación y traducción; si no hay elementos pendientes, omitir el bloque.

### Entrenamiento
- La sección conserva los modos Ejercicios, Comprensión lectora y Repaso, en ese orden, cuando se reactive.
- La configuración de Ejercicios se mantiene dentro de la sección; Repaso inicia directamente. Comprensión lectora es una sesión separada y sus preguntas dependen del pasaje.
- En sesiones a pantalla completa, ocultar navegación inferior y conservar únicamente los controles de sesión definidos para el flujo activo. Cerrar una sesión de Ejercicios incompleta requiere confirmación y descarta su estado temporal; no borrar historial anterior.
- Las actividades deben tener respuestas cerradas y evaluables. Si una pregunta admite varias respuestas, declarar y probar las variantes aceptadas.
- Feedback correcto/incorrecto inmediato; avance explícito mediante Continuar. No mostrar respuestas antes de que corresponda ni avanzar automáticamente sin la acción del usuario.
- Las ayudas se limitan a los tipos de actividad que las admiten; no mostrar controles de pista/respuesta en selección múltiple.
- Comprensión lectora reproduce el pasaje con controles propios y locale objetivo. Todas sus preguntas dependen del texto; no mezclar preguntas generales en esa sesión. No repetir preguntas dentro de una sesión; si se agota el banco, finalizar.
- Repaso procesa tarjetas pendientes del idioma activo, persiste cada respuesta y permite reanudar la cola restante. Las incorrectas siguen pendientes para una pasada posterior, sin bucle infinito en la misma sesión. No mezclar tarjetas de patrones con palabras/frases.
- Separar el estado temporal de sesión del progreso histórico guardado. Cancelar solicitudes obsoletas al cambiar de actividad; errores o demoras de IA no deben bloquear la navegación. La IA es respaldo; usar contenido local cuando exista y sea suficiente.

## 9. Privacidad de contenido y derechos

- El contenido didáctico debe ser original, de dominio público verificado o contar con licencia compatible con el uso previsto.
- Registrar fuente, autoría, licencia, atribución requerida y fecha de verificación cuando corresponda.
- No reutilizar material protegido solo porque esté accesible públicamente. Noticias futuras deben enlazar fuentes y resumir hechos con redacción original, sin reproducir artículos.

## 12. Registro breve de decisiones vigentes

- **26-11-2026:** se fija el par español (`es-CL`) → italiano (`it-IT`) como único alcance activo. Las versiones anteriores de otros idiomas se descartan; si se amplía el producto, se reconstruirá desde el modelo italiano.
- **26-11-2026:** el usuario confirma que Render Preview funciona correctamente.
- **30-11-2026:** se sustituye la escala tipográfica anterior por la calibración común K 22 px, D 15 px, E/H 17 px, F/G 15 px, encabezados G 14 px, padding G 8 × 10 px y márgenes G 7/12 px.
- **26-11-2026:** tablas y ejemplos deben tener columnas proporcionadas al contenido, encabezados breves, reglas antes de tablas y TTS individual por variante italiana.
- **26-11-2026:** se confirma conservar `recovery/intermediate-theory-content` como rama destinada a guardar checkpoints; no eliminarla ni usarla para desarrollo cotidiano o despliegue. Rama activa: `feature/mobile-bottom-navigation`; Render canónico asociado a esta rama.
- **21-11-2026:** la app abre en Teoría; Ruta y Entrenamiento están temporalmente bloqueados; Italiano es la única opción de idioma habilitada.
- **27-11-2026:** se consolida la estructura común de todos los temas desarrollados (introducción, bloques de referencia y ejemplos cuando aporten valor). En Teoría, todo texto italiano se pronuncia al tocarlo, sin botones Play ni iconos de altavoz, incluso en fragmentos largos y variantes; cada variante separada es independiente. Unidad 3 queda desarrollada con nueve temas; Unidades 4–6 permanecen vacías. Esta decisión sustituye las reglas anteriores de Play para fragmentos largos y de Unidades 3–6 vacías.

### Historial resumido

- Se consolidaron las reglas de navegación, jerarquía de Teoría, estética, contenido, audio y validación que antes estaban repetidas en entradas cronológicas.
- Las decisiones históricas incompatibles se consideran reemplazadas por las reglas vigentes de este documento.
- Los detalles de commits, ejecuciones CI, deploys y diagnósticos de versiones anteriores se conservan en el historial de Git y en `PROJECT_STATUS.md`; no duplicarlos aquí salvo que sean necesarios para el estado actual.


### Estado de navegación por sección

- Cada vez que se selecciona una sección desde la navegación principal, se muestra su estado inicial. En Teoría, esto significa volver al menú de jerarquía con todas las unidades colapsadas y sin un tema abierto. En Estadísticas, se restablece el selector del gráfico a «Global». El retorno desde el detalle de un tema al menú, sin salir de Teoría, conserva la unidad expandida para mantener el contexto inmediato.

### Tablas — regla responsive vigente (01-12-2026)
- Todas las tablas mantienen columnas automáticas y proporcionales; las frases se envuelven en renglones adicionales dentro del viewport.
- Ninguna palabra se divide ni se guiona. El scroll horizontal propio solo se activa si palabras indivisibles no caben en el ancho mínimo disponible; no es el comportamiento predeterminado. La pantalla permanece fija.
- Los títulos principales de todas las secciones comparten una franja superior de 42 px, centrada y sticky, con el mismo desplazamiento vertical respecto al viewport y al área segura del dispositivo. La cabecera «Teoría» del detalle conserva esa misma línea.


### Tablas personales y paleta de color (01-12-2026)
- El icono de selección de tema representa una paleta de pintor con cuatro manchas de pintura diferenciadas por color; conserva su posición y comportamiento.
- En «Edad y procedencia», las dos columnas ocupan el mismo ancho disponible, las frases largas se envuelven por espacios y las celdas se alinean desde arriba.
- En la tabla de elección del auxiliar de «Passato prossimo», la columna «Auxiliar» ocupa aproximadamente el 23 % y la columna del ejemplo el 77 %, aprovechando el ancho completo sin cambiar la regla global de ajuste de frases antes del scroll.


- **Cabecera de detalle de Teoría:** al seleccionar o cambiar de tema, el título de sección debe permanecer centrado respecto del viewport; Volver queda anclado a la izquierda y paleta/audio conservan posiciones fijas en el extremo derecho dentro de una fila de 48 px. La transición de jerarquía a detalle no debe producir desplazamientos de los controles.


### Segunda tabla de Passato prossimo — elección del auxiliar (01-12-2026)
- La tabla ocupa el ancho disponible con dos columnas equilibradas funcionalmente: «Auxiliar» 30 % y «Ejemplo en italiano» 70 %.
- El texto de ambas celdas se alinea arriba; los ejemplos largos se ajustan en renglones adicionales dentro de la celda.
- Esta proporción es específica de esta tabla y no modifica la regla general de columnas automáticas y proporcionales del resto de Teoría.


### Presente habitual — tabla de terminaciones agrupadas (01-12-2026)
- La tabla de verbos regulares presenta un encabezado «Terminaciones» que agrupa las columnas `-are`, `-ere` y `-ire`; «Pronombre» ocupa las dos filas de encabezado.
- Las terminaciones idénticas se representan mediante celdas HTML realmente combinadas: `-o`, `-i` y `-iamo` abarcan las tres conjugaciones; `-e` y `-ono` abarcan `-ere/-ire`. Las formas diferentes permanecen separadas.
- Debajo se muestran seis ejemplos de aplicación infinitivo → pronombre + forma conjugada, con pronunciación táctil individual de cada fragmento italiano.
- El modelo `-ire` de la tabla es el tipo `dormire`; se aclara por separado que algunos verbos, como `finire`, incorporan `-isc-` en determinadas personas.
- La tabla de terminaciones conserva el estilo clásico/Estándar. Opción A añade separadores verticales discretos entre las columnas `-are`, `-ere` y `-ire`, sin cambiar sus fondos ni deshacer las celdas combinadas.


### Futuro simple — terminaciones compartidas (01-12-2026)
- La tabla muestra una única columna «Terminación» porque las seis terminaciones del futuro simple son iguales para `-are`, `-ere` y `-ire`.
- Seis ejemplos inferiores muestran cómo se aplica cada terminación a distintas raíces, en una tabla bilingüe Italiano / Español con pronunciación táctil individual. Una nota explica que se elimina la `-e` final del infinitivo y que `-are` cambia su `-a-` por `-e-` antes de añadir la terminación.
- Se conserva aparte la lista de raíces irregulares y los ejemplos de uso contextual.
- Futuro mantiene el formato tabular y el estilo visual vigente sin cambios; cualquier futura distinción estética se limitará a las tablas de ejemplos cuando se apruebe un esquema.


### Distinción visual entre tablas de referencia y tablas de ejemplos (02-12-2026)
- Las tablas normales de referencia conservan su presentación actual sin cambios.
- Las tablas de ejemplos siguen siendo tablas bilingües, no tarjetas. Su diferenciación visual se encuentra en revisión: se presentaron tres tratamientos posibles (acento lateral y bandas suaves; encabezado reforzado; separadores horizontales más marcados). No aplicar ninguno hasta que el usuario elija.


### Aplicación global del esquema visual 1 a ejemplos (03-12-2026)
- Todas las tablas generadas por el helper compartido de ejemplos (theory-examples-table) usan acento lateral azul grisáceo de 4 px y alternancia muy suave de filas. La tabla de ejemplos de adjetivos se incorpora también a la clase compartida.
- La tabla normal de referencia mantiene el estilo existente. Las tablas de terminaciones, incluida la del Futuro, no reciben el acento ni la alternancia de ejemplos.
- En Presente habitual, la opción A se refuerza con separadores verticales sólidos de 3 px entre las terminaciones diferenciadas; no se colorean las columnas ni se dividen las celdas combinadas.

### Ajuste visual de tablas de ejemplos y terminaciones (03-12-2026)
- La tabla de terminaciones del Presente habitual conserva separadores verticales entre conjugaciones, pero todas las celdas de terminaciones comparten un único fondo. Los encabezados usan la misma tipografía, tamaño, peso y transformación que las demás tablas de referencia.
- Los bloques semánticos de ejemplos de conjugación (Presente y Futuro) no deben renderizarse como tarjetas exteriores: el título, la nota y la tabla permanecen en el flujo normal; el esquema visual 1 se aplica directamente a la tabla.
- La sección de ejemplos de adjetivos tampoco añade una tarjeta exterior alrededor de su tabla.


### Conjugaciones frecuentes y coherencia tipográfica (03-12-2026)
- Los verbos que se aplican en los ejemplos y reglas deben contar con un desarrollo de conjugación cuando son foco didáctico: essere/stare en Unidad 1; avere en Unidad 2; fare/andare en Unidad 3. Los usos auxiliares de avere/essere en passato prossimo se explican y se remiten a sus temas.
- En tablas de Artículos y adjetivos, el cuerpo completo —incluidos párrafos o fragmentos anidados en celdas— usa 15 px, igual que el texto explicativo fuera de tablas; solo los encabezados conservan 14 px.
- Los separadores verticales de la tabla de terminaciones del presente son una sola línea sólida de 1 px, sin sombra interior.
- Las explicaciones de terminaciones de Presente habitual y Futuro simple se integran en sus introducciones cuando preparan la lectura de las tablas. No se presentan como tarjetas o notas sombreadas al pie.


### Consolidación y rotulación de ejemplos (03-12-2026)
- Cada tema presenta como máximo una tabla bilingüe de ejemplos; cuando existen ejemplos de aplicación y ejemplos contextuales, se combinan en una única tabla.
- El título de la sección debe ser exactamente «Ejemplos». Evitar variantes como «Ejemplos de aplicación», «Ejemplos de rutina», «Ejemplos de uso» o «Ejemplos de fecha».
- Los encabezados de columna usan «Ejemplo» en singular cuando corresponde, no «Ejemplo aplicado».
- Presente habitual: una tabla de nueve filas que reúne seis aplicaciones de conjugación y tres ejemplos de rutina.
- Futuro simple: una tabla de nueve filas que reúne seis aplicaciones de terminaciones y tres ejemplos contextuales, manteniendo aparte la tabla de terminaciones y la explicación de raíces irregulares.
- El cuerpo de las tablas de Artículos y adjetivos y de Avere debe usar el mismo tamaño tipográfico de 15 px; sus encabezados conservan 14 px.


### Passato prossimo y expresiones: ubicación y formato de ejemplos (03-12-2026)
- La explicación para elegir entre los auxiliares `avere` y `essere` forma parte de la introducción del tema «Pasado (passato prossimo)»; no se presenta como un bloque separado entre las tablas.
- La tabla que ilustra ambos auxiliares se integra en la sección «Ejemplos», junto con los ejemplos contextuales, en una sola tabla bilingüe con columnas Italiano / Español y el esquema visual 1 de ejemplos.
- Todos los temas desarrollados de la categoría Expresiones usan el esquema visual 1 en su tabla «Ejemplos».
- En «La hora», las formas básicas de decir la hora y los ejemplos contextualizados se reúnen en una única tabla bilingüe de diez filas bajo el título «Ejemplos»; no se conserva una tabla de referencia separada.


### Introducciones de los temas (03-12-2026)
- Cada tema desarrollado comienza con una introducción breve, directa y ordenada, idealmente centrada en el concepto y la regla que ayudan a leer las tablas.
- Evitar repeticiones, comentarios sobre el currículo o el nivel (por ejemplo, «En A1 se presenta...»), recomendaciones de secuenciación del curso y explicaciones que no aporten a la comprensión del concepto.
- Mantener en la introducción las reglas necesarias para interpretar las tablas: elección de auxiliar en passato prossimo, formación de la raíz del futuro y terminaciones del presente.
- Los detalles complementarios que no sean necesarios para comprender la regla principal deben trasladarse a la sección pertinente o eliminarse si son redundantes.
- Passato prossimo: la tabla de ejemplos no debe incluir una columna «Uso»; la función de cada forma se explica en la introducción y los ejemplos se muestran en dos columnas bilingües.


### Nomenclatura y recursos gráficos (03-12-2026)
- La jerarquía visible y documental es siempre **Nivel → Unidad → Tema**. No usar «subtema» en etiquetas, rutas, contadores, ayudas ni documentación vigente.
- La ruta dentro de cada tema muestra el nivel y la unidad numerada al inicio del segmento de unidad.
- Los iconos de categoría tienen colores semánticos constantes en el árbol y el detalle: ABC con a azul, b naranja y c verde; libro SVG rojo; globos de diálogo SVG color café. No aplicar filtros monocromáticos o escala de grises a estos iconos.


### Nomenclatura e iconos de categoría (03-12-2026)
- La jerarquía visible y documental es siempre **Nivel → Unidad → Tema**. No usar «subtema» en etiquetas, rutas, contadores, ayudas ni documentación vigente.
- La ruta del detalle identifica el nivel y muestra el número de unidad al comienzo del segmento de unidad.
- Los iconos mantienen colores semánticos constantes en el árbol y el detalle: ABC con a azul (**#2F6E9E**), b naranja (**#D97736**) y c verde (**#2E8B65**); libro SVG rojo (**#C62828**); globos de diálogo SVG café (**#795548**). Cada categoría debe distinguirse de las demás y no se aplican filtros monocromáticos ni escala de grises.


- Verde — tablas: encabezados con fondo #DCECE7 y texto #245F59; ejemplos con acento lateral #39877A y filas alternas #DCECE7/blanco. Las celdas de terminaciones del presente y futuro usan #DCECE7 con texto #245F59 para destacar las formas clave. Mantener tablas de referencia sin acento lateral y no modificar el contenido didáctico.

 
### Jerarquía de títulos en paleta Verde (04-12-2026)
- El título de sección «Teoría» usa fondo igual al fondo de pantalla `#EAF3F0` y texto `#245F59`; toda la franja sticky, incluidos sus espacios superior e inferior, también usa `#EAF3F0`.
- La celda del nivel (`Nivel A1 · Principiante`) usa el tono principal oscuro `#245F59` con texto blanco, replicando la jerarquía de Por defecto.
- Las unidades conservan fondo claro `#DCECE7`, número/flecha `#245F59` y título `#39877A`; los temas conservan el tono medio `#39877A`.


### Ajustes visuales Verde (05-12-2026)
- La franja sticky del título de sección «Teoría» se colorea completa con `#EAF3F0`, incluidos los espacios alrededor del texto.
- Encabezados de tablas: fondo medio `#A8CEC4` y texto oscuro `#174B45`, intermedio entre la superficie de unidad `#DCECE7` y el tono principal `#245F59`.


### Playlist de música ambiental (06-12-2026)
- La playlist de fondo reproduce en este orden: Roman Hoffstetter, Cuarteto Op. 3 n.º 5 en fa mayor, II. Andante cantabile; luego J. S. Bach, Air on the G String.
- La playlist completa se repite en modo loop: al terminar Bach vuelve a comenzar Hoffstetter. No se repite indefinidamente una sola pista aislada.
- El interruptor Música controla la playlist completa y el volumen general se aplica a ambas pistas.
- La grabación de Hoffstetter se obtiene de Wikimedia Commons bajo CC0 1.0. La atribución tradicional a Haydn debe aclararse en los créditos: la obra se atribuye actualmente a Roman Hoffstetter.

## Audio de fondo y lectura TTS

- La playlist de música clásica conserva el orden Hoffstetter → Bach y repite la lista completa.
- La música ambiental usa un volumen inicial independiente del TTS (8% frente a 90%); el control «Volumen de música» solo modifica la música.
- Edge MP3: la música debe continuar durante TTS también en Safari de iOS; el estado remoto se identifica por separado y no debe llamar a `pauseForSpeech`/`resumeAfterSpeech`. El controlador de música conserva sus reintentos limitados si Safari pausa el elemento musical por su cuenta. Web Speech del dispositivo: en Safari iOS la música se pausa antes de la voz y se reanuda al finalizar la frase/secuencia completa. Nunca debe reanudarse entre segmentos ni mientras la página está oculta.
- El volumen de música se guarda con una clave versionada nueva para aplicar el nivel ambiental reducido a instalaciones existentes; el volumen TTS se guarda de forma independiente.

## Motor TTS MP3 (11-12-2026)

- Edge MP3 es el motor predeterminado de pronunciación; la síntesis se solicita al backend Node y se reproduce con un elemento HTMLAudioElement dedicado.
- El controlador serializa los segmentos en el orden recibido, mantiene la secuencia activa hasta el último MP3, permite pausa/reanudación y cancela solicitudes/reproducción al detener o cambiar de motor.
- Los segmentos conservan su locale: italiano it-IT y español chileno es-CL. En la interfaz activa de Teoría, los objetivos táctiles siguen siendo italianos.
- «Voz del dispositivo» permite activar manualmente Web Speech. No se realiza fallback automático y silencioso si Edge no está disponible.
- La prueba física en Safari iOS y Android es obligatoria: el CI solo valida el contrato y la secuencia simulada, no la disponibilidad del servicio remoto, el sonido ni la mezcla real con música.

## Idioma objetivo, TTS y referencias entre temas

- La aplicación mantiene un único par activo centralizado en `src/core/language-pair.js`: español `es-CL` → italiano `it-IT`. La interfaz, la sesión del tutor, los prompts, el proveedor Edge y el cliente MP3 deben derivar sus etiquetas, identificadores, locales y voces de ese registro. Los datos heredados que indiquen otro idioma objetivo se normalizan a Italiano. La mención de portugués en el vocabulario de países no modifica el idioma objetivo.
- Todo concepto italiano presentado en Teoría debe poder seleccionarse individualmente para TTS: palabras, expresiones, variantes, conjugaciones, terminaciones, ejemplos y títulos. Los segmentos italianos usan `it-IT`; las traducciones y explicaciones españolas no se envían a la voz italiana.
- Cuando un tema requiera un concepto introducido previamente, debe mostrar una referencia secundaria seleccionable al tema fuente. El enlace abre directamente ese tema, incluso si pertenece a otra unidad; al regresar, la unidad de origen permanece expandida. Las referencias no son objetivos de TTS.
- La norma de concatenación aplica a los 29 temas actuales y a todo tema futuro. Cada concepto nuevo se explica antes de su primer ejemplo; los prerrequisitos se vinculan con su tema fuente.
- Unidad 5 debe mantener desarrollados sus cinco temas: Países e idiomas; Ciudad y transporte; Preposiciones de lugar; Ubicación e indicaciones; Ayuda y necesidades. Las preposiciones articuladas y la contracción `dove + è = dov’è` se explican antes de aplicarse.
