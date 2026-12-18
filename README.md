# Adaptive Language Tutor

Aplicación mobile-first para aprender italiano desde el español mediante teoría contextual y seguimiento del aprendizaje.

Documentos operativos: [especificación de producto](PRODUCT_SPEC.md), [estado técnico](PROJECT_STATUS.md) y [plan de prueba humana](HUMAN_TEST_PLAN.md).

## 1. Estado actual

- **Rama funcional:** `feature/mobile-bottom-navigation` (se conserva como única rama de producción).
- **Implementación integrada:** [PR #10](https://github.com/asotomayorb/adaptive-language-tutor/pull/10), fusionado mediante squash en `da96872e82e0871601916a13f8fc5363d81fc403`.
- **Checkpoint previo a esta intervención:** `checkpoint/before-italian-tts-links-curriculum-2026-12-18`, creado desde `cf6af2860ee47a03dcbbcaffa06353fd5367c0e0`. El checkpoint anterior `checkpoint/pre-concatenation-audio-fix-2026-12-18` se conserva.
- **Jerarquía:** Nivel → Unidad → Tema.
- **Currículo A1:** 29 temas en seis unidades: **4 / 6 / 6 / 4 / 5 / 4**. Los 29 tienen contenido desarrollado; Unidad 5 incluye Países e idiomas, Ciudad y transporte, Preposiciones de lugar, Ubicación e indicaciones y Ayuda y necesidades.
- **Norma de concatenación:** cada tema registra prerrequisitos, conceptos nuevos y explicaciones previas a los ejemplos. El validador contrasta los 29 registros con el orden real. Los temas muestran enlaces discretos a los temas anteriores donde se introdujeron sus prerrequisitos; todo tema futuro debe registrarse antes de incorporarse.
- **Correcciones pedagógicas:** Pronombres y ser/estar precede a Decir el nombre; Artículos y concordancia y Artículos y adjetivos preceden a Familia y Profesiones. Avere introduce números básicos antes de expresar edad; se explican «quanti» y «del/dal» antes de procedencia. En Unidad 3 se explican «in» y «ogni» antes de los ejemplos de presente, «a/al/in/alle» antes de Fare/Andare y «nel» antes de rutinas. También se explican «per» antes de pedir en un café, las fracciones antes de decir la hora y el vocabulario de pago antes de «Carta o contanti?».
- **Idiomas disponibles:** español (`es-CL`) → italiano (`it-IT`), centralizados en `src/core/language-pair.js` y compartidos por interfaz, tutor y TTS. Las sesiones heredadas que indiquen portugués se normalizan a italiano. Portugués permanece solo como dato correcto del vocabulario de Brasil, no como idioma objetivo.
- **Audio Edge MP3:** timeout de síntesis de 30 s en servidor y 35 s en cliente; validación de firma MP3, diagnósticos seguros y mensaje de error visible. Todo concepto italiano de Teoría —palabras, variantes, conjugaciones, terminaciones, títulos y ejemplos— es seleccionable individualmente para TTS con `it-IT`; las traducciones españolas no se envían a la voz italiana. El smoke test real del proveedor y endpoint Render permanece registrado en [Edge TTS](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/50224429030).
- **Autenticación Preview:** el endpoint TTS atravesó el middleware Basic Auth sin credenciales; la autenticación no está activa en el comportamiento observado. No se ha confirmado si `PREVIEW_PASSWORD` fue eliminada o quedó vacía.
- **Validación de esta intervención:** `npm run check` y `npm test` aprobados ([Tests 50265444267](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/50265444267)); Browser E2E aprobado ([Browser E2E 50265444246](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/50265444246)).
- **Render Preview LIVE:** [adaptive-language-tutor-preview-5b3d.onrender.com](https://adaptive-language-tutor-preview-5b3d.onrender.com/). Servicio `srv-dbus3hnf3r2c739j9ir0`. [Dashboard Render](https://dashboard.render.com/web/srv-dbus3hnf3r2c739j9ir0). Deploy `dep-dcigcm3tqb8s73ebf1hg`, commit `da96872e82e0871601916a13f8fc5363d81fc403`; compilación exitosa, proceso iniciado y Render confirmó LIVE.
- **Infraestructura:** plan Free, auto-deploy habilitado, build `npm install`, start `npm start`. Sin nuevas dependencias, variables de entorno ni cambios de comandos.
- **Pendiente:** prueba humana de pronunciación TTS en Android/iPhone, revisión visual y navegación por referencias en dispositivo. El deploy automatizado no sustituye la validación en dispositivos reales.


## 2. Jerarquía y navegación de Teoría

La navegación sigue estrictamente:

**Nivel → Unidad → Tema**

- El encabezado del árbol identifica el nivel (por ejemplo, «Nivel A1 · Principiante»).
- Las unidades se numeran con números arábigos; los temas no llevan numeración propia.
- Gramática, Vocabulario y Expresiones son categorías visuales de los temas, no niveles adicionales.
- Solo una unidad puede estar expandida a la vez.
- Al abrir un tema, la ruta aparece en una fila propia y muestra el número al comienzo del segmento de unidad. Ejemplo: **Nivel A1 > Unidad 2 · Datos personales y entorno**. El encabezado del árbol conserva el nombre completo «Nivel A1 · Principiante».
- El contador de posición del tema permanece al extremo derecho de la ruta.
- El detalle conserva retorno, categoría, título del tema, contenido y navegación Anterior/Siguiente.

### Iconos de categorías

Los colores semánticos son constantes en el árbol y en el detalle:

- **Vocabulario:** letras a azul, b naranja y c verde.
- **Gramática:** icono SVG de libro rojo.
- **Expresiones:** globos de diálogo SVG color café.

No aplicar filtros monocromáticos ni escala de grises a estos iconos.

## 3. Reglas editoriales y de presentación

Todos los temas desarrollados deben compartir:

1. Introducción breve, directa y sin repeticiones ni comentarios curriculares innecesarios.
2. Reglas y explicaciones agrupadas en bloques de referencia.
3. Ejemplos aplicados después de las reglas y bajo el título «Ejemplos».
4. Pronunciación italiana al tocar cada palabra, frase o variante; sin botones Play ni altavoces junto al texto.
5. Antes de aplicar cualquier verbo, construcción, regla o concepto, aclararlo en el tema anterior o en el tema actual antes de sus ejemplos.

### Jerarquía tipográfica global

| Elemento | Tamaño |
|---|---:|
| Título de sección | 24 px |
| Ruta | 12 px |
| Categoría | 11 px |
| Título del tema | 22 px |
| Títulos internos y «Ejemplos» | 17 px |
| Introducciones, explicaciones, reglas, listas y cuerpo de tablas | 15 px |
| Encabezados de tablas | 14 px |

Los tamaños se mantienen iguales en móvil y escritorio.

### Tablas

- Distribución automática según contenido (`table-layout: auto`); no fijar anchos porcentuales ni columnas rígidas.
- Ajustar texto entre palabras completas. No cortar, dividir, guionar ni desbordar palabras.
- Usar scroll horizontal solo en el contenedor de la tabla cuando una etiqueta indivisible supere el ancho disponible; nunca desplazar horizontalmente la página.
- Padding de todas las celdas: **8 px por lado**. Márgenes de tabla: **3,5 px arriba y 6 px abajo**.
- Encabezados Por defecto: fondo azul sólido `#A9C7E5`, texto `#12365A`. En Verde: fondo `#A8CEC4`, texto `#174B45`; terminaciones destacadas de presente/futuro también usan `#DCECE7`.
- Tablas normales de referencia sin acento lateral de ejemplos.
- Las tablas de ejemplos usan acento lateral de **4 px** y alternancia suave; en Por defecto el acento y las filas alternas usan tonos azules.
- Passato prossimo: tabla de ejemplos solo con Italiano / Español, sin columna «Uso».
- No alterar contenido pedagógico cuando la tarea sea exclusivamente visual.

## 4. Paletas de color

El selector ofrece dos opciones en este orden: Por defecto y Verde. Por defecto es la selección inicial. Azul, Naranjo y Naranjo monocolor ya no están disponibles; cualquier preferencia guardada con esos identificadores se migra automáticamente a Por defecto.

### Jerarquía del menú

Ambas paletas conservan los mismos roles semánticos: título de sección y nivel en el tono principal oscuro; unidad con fondo claro, número/flecha oscuros y título en tono medio; temas en tono medio sin tarjeta de fondo propia.

### Por defecto

| Elemento | Color |
|---|---|
| Título de sección y fondo de celda del nivel | `#24476A` |
| Texto de celda del nivel | Blanco |
| Fondo de unidad | `#DCE8F5` |
| Número/flecha de unidad | `#24476A` |
| Título de unidad y tema | `#315F8C` |
| Fondo general | `#F3F6FA` |
| Texto general | `#1D3048` |
| Encabezados de tablas | `#A9C7E5`, texto `#12365A` |
| Terminaciones de presente/futuro | `#EAF2FA` |
| Filas alternas de ejemplos | `#E2ECF6` / blanco |
| Acento de ejemplos | `#6688AD` |

### Verde

| Elemento | Color |
|---|---|
| Fondo del título de sección «Teoría» | Igual al fondo de pantalla: `#EAF3F0` |
| Texto del título de sección | `#245F59` |
| Fondo de la celda del nivel | `#245F59` |
| Texto de la celda del nivel | Blanco |
| Fondo de unidad | `#DCECE7` |
| Número/flecha de unidad | `#245F59` |
| Título de unidad y tema | `#39877A` |
| Fondo general | `#EAF3F0` |
| Texto general | `#263B38` |
| Encabezados de tablas | `#A8CEC4`, texto `#174B45` |
| Terminaciones de presente/futuro | `#DCECE7`, texto `#245F59` |
| Filas alternas de ejemplos | `#DCECE7` / blanco |
| Acento lateral de ejemplos | `#39877A` |

Las tablas normales de referencia no reciben acento lateral de ejemplos. Los iconos conservan sus colores semánticos en ambas paletas: ABC azul/naranja/verde, libro SVG rojo y globos SVG café. La elección persiste al recargar.

## 5. Alcance del producto

- Idioma de origen: español (`es-CL`).
- Idioma objetivo: italiano (`it-IT`), único idioma disponible.
- Barra inferior: Ruta (bloqueada), Entrenamiento (bloqueado), selector central de Idiomas, Teoría y Estadísticas.
- Ruta, Entrenamiento y tutor IA permanecen en espera. No reactivar ni eliminar su infraestructura sin una tarea específica.
- El proyecto original de Replit permanece intacto.

## 6. Mapa del repositorio

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Pantallas, navegación, selector de dos paletas y etiquetas accesibles |
| `src/app.js` | Contenido italiano, jerarquía, rutas, renderizado de temas e iconos |
| `src/styles.css` | Estilos generales, navegación y las dos paletas |
| `src/theory-polish.css` | Tipografía, tablas e iconos de categorías |
| `src/theory-polish.js` | Ajustes de presentación de Teoría |
| `tests/browser/e2e.js` | Navegación, temas, rutas, iconos, tablas, paletas y pronunciación |
| `PRODUCT_SPEC.md` | Requisitos funcionales, editoriales, pedagógicos y visuales |
| `PROJECT_STATUS.md` | Estado técnico, commits, CI y despliegues |
| `HUMAN_TEST_PLAN.md` | Comprobaciones visuales, táctiles y auditivas en dispositivo |

## 7. Comandos y validación

Requiere Node.js 20.6 o superior.

```bash
npm ci
npm start
npm run check
npm test
npm run test:e2e```

La aplicación queda disponible en `http://localhost:3000`; desarrollo: `npm run dev`.

Antes de cerrar cambios:
1. Ejecutar `npm run check`, `npm test` y Browser E2E.
2. Asociar cada resultado al HEAD exacto.
3. Verificar el deploy LIVE y el commit de Render.
4. Realizar revisión visual/táctil/auditiva en Android; CI/E2E no la sustituye.
5. Actualizar `PRODUCT_SPEC.md`, `PROJECT_STATUS.md` y `HUMAN_TEST_PLAN.md` si cambia una regla o comportamiento.
6. Editar este README una sola vez al final de cada iteración, registrando solicitud, archivos, validación, deploy y estado.

Render usa auto-deploy desde `feature/mobile-bottom-navigation`. No se requieren cambios de variables de entorno, dependencias ni comandos build/start para la iteración de paletas, jerarquía e iconos.

## 8. Checkpoints

Un checkpoint es un respaldo recuperable; no es una rama de trabajo. Checkpoint previo a esta intervención: checkpoint/pre-auth-curriculum-review-2026-12-18, SHA base fcc3db694a523b88fde1b341c35942932d215532. La rama funcional continúa siendo únicamente feature/mobile-bottom-navigation. El checkpoint restaurado subyacente es checkpoint/safari-audio-mixing-2026-12-12 (2255964581ea2a3f367cfe8c1b7b52ab48baa79d). No se han borrado ni movido los checkpoints posteriores.


## 03-12-2026 — Paleta Por defecto azul monocolor e iconos de categorías
- Solicitud: conservar Azul, Naranjo y Verde; añadir al principio del selector «Por defecto» en azul monocolor y cambiar el libro SVG a rojo y los globos de diálogo a café.
- Implementación: Por defecto queda como selección inicial para usuarios sin preferencia; Naranjo, Verde y Azul se conservan. La nueva paleta usa azules tonales en jerarquía, encabezados/filas de tablas, estados activos y títulos; el nivel del árbol usa azul oscuro con texto blanco legible. Los iconos SVG de Gramática y Expresiones usan rojo y café; ABC mantiene sus letras multicolor.
- Archivos: `index.html`, `src/app.js`, `src/styles.css`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Tests: `npm run check` y `npm test` aprobados en [47185428695](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47185428695); Browser E2E aprobado en [47185428653](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47185428653), ambos para el commit de código `073edbe02aee82b8a82afd6d5d52997e2989b62e`.
- Render Preview LIVE: deploy `dep-dc8s5md11dhc73etf6ug`, mismo commit de código. Auto-deploy habilitado; esta actualización documental también generará un deploy sin cambios de aplicación. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [COMPLETADO: paleta e iconos implementados, CI/E2E aprobados y Render LIVE; revisión visual humana Android pendiente].


## 03-12-2026 — Gradiente azul en encabezados e iconos de categorías
- Checkpoint fijado por autorización del usuario: `checkpoint/palette-and-table-refinement-2026-12-01` apunta al estado previo `3aeac32dca74aea3bc8a3741eb8850d28a6159dc`; el punto anterior `c496af6985659b9e301e430064fd5d8590d5329d` queda registrado.
- Solicitud: aplicar gradiente monocolor azul claro-oscuro a encabezados de tablas en Por defecto y consolidar un esquema de iconos distinto por categoría: ABC azul/naranja/verde, libro rojo y diálogo café.
- Implementación: encabezados de tablas Por defecto con gradientes azules por columna; el esquema de categorías se fuerza en árbol y detalle.
- Archivos: `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Tests: `npm run check` + `npm test` aprobados [47200446706](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47200446706); Browser E2E aprobado [47200446616](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47200446616), ambos para el código `45495649025888911baa8b665cd2e2f3fbdd1219`.
- Render Preview LIVE: deploy `dep-dc8tclv2jvos73clcdq0`, mismo commit de código. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [COMPLETADO: gradientes e iconos implementados, CI/E2E aprobados y Render LIVE; revisión visual humana Android pendiente].

## 03-12-2026 — Corrección de encabezados Por defecto
- Solicitud: sustituir el gradiente azul anterior por un único azul sólido en todos los encabezados de tabla de la paleta «Por defecto», con texto azul más oscuro.
- Implementación: se elimina visualmente la variación por columna mediante una regla final de precedencia en `src/theory-polish.css`. Se conservan los colores de iconos ya acordados: A `#2F6E9E`, B `#D97736`, C `#2E8B65`, Gramática `#C62828` y Expresiones `#795548`.
- Archivos modificados: `src/theory-polish.css`, `README.md`.
- Render: la rama `feature/mobile-bottom-navigation` tiene auto-deploy habilitado; el cambio CSS genera despliegue automático. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: validar CI y despliegue, y realizar revisión visual/táctil en Android]**.

## 03-12-2026 — Aplicación efectiva de Por defecto (encabezados sólidos)
- Incidencia reportada: la paleta Por defecto seguía mostrando encabezados con gradiente pese al cambio CSS anterior.
- Corrección: selector reforzado sobre todas las tablas de Teoría; se fuerza `background-color:#BFD4EA`, `background-image:none` y texto `#17365A`. Se añadió versión a la URL de `theory-polish.css` para invalidar caché del navegador. E2E ahora exige fondo sólido uniforme, sin imagen de gradiente, y texto azul oscuro.
- Archivos modificados: `src/theory-polish.css`, `index.html`, `tests/browser/e2e.js`, `README.md`.
- Estado: **[PENDIENTE: CI y despliegue Render; confirmar visualmente en Android tras recargar la app]**.
## 03-12-2026 — Eliminación definitiva del gradiente en encabezados
- Causa identificada: una regla antigua de gradiente tenía mayor especificidad CSS que el override sólido añadido anteriormente; por eso seguía prevaleciendo aunque existiera `background-image:none` en una regla menos específica.- Corrección: se retiraron las reglas antiguas que aplicaban gradientes por columna y se añadió una regla final con especificidad superior para `thead`, `tr` y `th`, tanto en tablas normales como dentro de contenedores con scroll. Fondo uniforme `#BFD4EA`, texto `#17365A`, sin imagen de fondo.
- Caché: se versionó nuevamente `src/theory-polish.css` en `index.html` para forzar la descarga de la hoja corregida.
- Archivos modificados: `src/theory-polish.css`, `index.html`, `README.md`. La prueba E2E existente ya verifica fondo sólido, `background-image:none` y texto oscuro.
- Validación: código enviado a la rama funcional; CI, despliegue LIVE y comprobación visual en Android quedan pendientes. No afirmar que el gradiente está corregido en producción hasta verificar el nuevo despliegue.
- Estado: **[PENDIENTE: CI, Render LIVE y comprobación visual humana]**.


## 03-12-2026 — Azul de fondo y texto en encabezados de tabla
- Solicitud: una vez eliminado el gradiente, aplicar azul al fondo de cada celda de encabezado y un azul más oscuro al texto.
- Implementación: fondo uniforme azul medio-claro `#A9C7E5` y texto azul oscuro `#12365A`; se mantiene `background-image:none` y la regla final de alta precedencia para todas las tablas de Teoría en «Por defecto».
- Caché: hoja `src/theory-polish.css` versionada como `20261203-blue-cells-v3`.
- Pruebas: `tests/browser/e2e.js` actualizado para exigir los nuevos colores y ausencia de gradiente.
- Archivos modificados: `src/theory-polish.css`, `index.html`, `tests/browser/e2e.js`, `README.md`.
- Validación: cambios enviados a GitHub; CI, Render LIVE y revisión visual Android pendientes.
- Estado: **[PENDIENTE: CI, despliegue Render y verificación visual humana]**.

## 03-12-2026 — Prioridad CSS del fondo azul Por defecto
- Incidencia: el encabezado seguía mostrando el color de otra paleta porque una regla compartida posterior tenía mayor especificidad que el override azul anterior.
- Corrección: se añadió al final de la hoja una regla «Por defecto» con la misma especificidad que la regla compartida, aplicable a tablas con scroll y tablas dentro de secciones. Fondo sólido `#A9C7E5` y texto `#12365A`; sin gradiente.
- Caché: `index.html` ahora carga `theory-polish.css?v=20261203-blue-cells-v4`.
- Prueba: Browser E2E ya comprueba el fondo `rgb(169, 199, 229)`, texto `rgb(18, 54, 90)` e imagen de fondo `none`; se conserva esa aserción como regresión.
- Archivos modificados: `src/theory-polish.css`, `index.html`, `README.md`.
- Validación: commits de código `fa397e0ded0cf251e265398860de66a797009cd9` y `4b18aa5702ce9a642817419389a334be8d6126d9`. CI, despliegue Render y comprobación visual Android pendientes.
- Estado: **[PENDIENTE: CI, Render LIVE y revisión visual en Android]**.

## 04-12-2026 — Checkpoint de paleta y colores ABC en detalle de tema
- Checkpoint fijado por autorización del usuario: la referencia `checkpoint/palette-and-table-refinement-2026-12-01` se actualizó al commit validado `fa397e0ded0cf251e265398860de66a797009cd9`, que contiene la corrección de encabezados azules Por defecto. En ese punto CI y Browser E2E aprobaron y Render lo desplegó LIVE antes de los despliegues posteriores.
- Solicitud nueva: aplicar al icono ABC dentro del tema abierto los mismos colores que ya aparecen en la jerarquía: A azul `#2F6E9E`, B naranja `#D97736`, C verde `#2E8B65`.
- Causa: el `-webkit-text-fill-color` heredado desde el encabezado de categoría podía ocultar los colores individuales aunque `color` estuviera definido. Se añadieron reglas de alta especificidad y relleno de texto explícito en la vista de detalle.
- Regresión E2E: además de comprobar `color`, ahora comprueba `webkitTextFillColor` de las tres letras dentro de `#theory-category`.
- Archivos modificados: `src/theory-polish.css`, `index.html`, `tests/browser/e2e.js`, `README.md`.
- Commits de código: CSS `7288ad150fc10289f0a08908eb5bd889a317a838`, caché `69f9e34925b4698af84751daa4ab31ba09f5b4d6`, prueba `adc88d1fa7a6c3a4ad4e1848de86dab7e7c5fe00`.
- Validación: CI y Browser E2E para el último commit aún en ejecución; Render Preview en despliegue automático. Revisión visual humana Android pendiente. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: CI/E2E, Render LIVE y verificación visual en Android]**.


## 04-12-2026 — Checkpoint ABC y celdas azules de terminaciones
- Checkpoint fijado por autorización del usuario: `checkpoint/abc-colors-topic-detail-2026-12-04` apunta al commit `86728d9d34859504c4489e1842f8a347f7c031a2`. Ese punto incluye los colores ABC dentro del detalle del tema; Render confirmó su deploy LIVE `dep-dc93lqjv73ms73frti20`.
- Solicitud: en la paleta Por defecto, colorear de azul claro las celdas de contenido de las columnas de terminaciones, sin cambiar los encabezados.
- Implementación: fondo `#EAF2FA` en celdas de terminaciones de presente, futuro, reglas de adjetivos y ejemplos de adjetivos. Los encabezados quedan fuera de los selectores. Se versionó la hoja CSS para invalidar caché.
- Regresión E2E: aserciones de color para las cuatro tablas.
- Archivos modificados: `src/theory-polish.css`, `tests/browser/e2e.js`, `index.html`, `README.md`.
- Commits de código: CSS `1b26daf35fe4e71b1e17c46acf2714bce7692558`, E2E `9c2d283189674ebe51aeae8ff62e0f52fd1c8ff4`, caché `0cec2617ee9358c658e84e77e9fa1a37dc57bada`.
- Render Preview: deploy de CSS `dep-dc9a0ke8bjmc738ldq6g` en actualización y deploy del commit de caché `dep-dc9a0ktpioos73bf97dg` en cola al registrar esta bitácora. CI/E2E no muestran ejecuciones para estos commits; revisión visual Android pendiente. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: confirmar Render LIVE, ejecutar CI/Browser E2E y revisar visualmente en Android]**.


## 04-12-2026 — Corrección de celdas de terminaciones en Por defecto
- Incidencia: el relleno azul claro no se veía en las celdas de terminaciones de presente y futuro. La cascada contenía reglas posteriores/específicas que mantenían fondos anteriores; en presente incluso había quedado asignado el tono naranja `#F5E6D8` bajo el tema `default`.
- Corrección: se reemplazó el override genérico por selectores explícitos y de mayor especificidad sobre las tablas dentro de `.theory-table-scroll`. Las celdas de contenido de terminaciones en presente y futuro usan ahora `#EAF2FA`, azul claro de la paleta Por defecto. Los encabezados y las demás tablas no se modifican. Se incrementó la versión CSS a `20261204-ending-cells-blue-v7`.
- Regresión E2E: verifica el color calculado `rgb(234, 242, 250)` en las celdas de ambas tablas.
- Archivos modificados: `src/theory-polish.css`, `tests/browser/e2e.js`, `index.html`, `README.md`.
- Commits: CSS `927b653fd61cca2d308489b781814ec91f3bdabb`, E2E `c77251dd129c9d1497098f0de0f215abe038b0c8`, versión de caché `2bfc743f9e51f6ce2d41c36e4b565bbcee79033f`.
- CI: Tests run `47324524155` y Browser E2E `47324524201`, ambos en ejecución al registrar esta nota. Render Preview deploy `dep-dc9a4h3sb24c73e1vjm0` en cola. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: CI/E2E, Render LIVE y comprobación visual en Android]**.


## 04-12-2026 — Corrección de clave de paleta en celdas de terminaciones
- Incidencia confirmada por el usuario: el cambio anterior no se reflejaba. La causa no era solo la cascada: la aplicación asigna a Por defecto el atributo real `data-color-theme="por-defecto"`, mientras que el selector CSS añadido apuntaba a `data-color-theme="default"` (Naranjo). Por eso nunca se activaba para la paleta azul monocolor.
- Corrección: los selectores de las celdas de contenido de presente y futuro ahora apuntan a `por-defecto` y mantienen el azul claro `#EAF2FA`; los encabezados permanecen excluidos. Se actualizó la versión de caché CSS a `20261204-ending-cells-blue-v8`.
- Regresión E2E: antes de comprobar las celdas, la prueba selecciona explícitamente Por defecto. La ejecución anterior había dejado activa la paleta Verde, lo que produjo una aserción engañosa con fondo verde.
- Archivos modificados: `src/theory-polish.css`, `tests/browser/e2e.js`, `index.html`, `README.md`.
- Commits de código: CSS `602420e5911da713cb52b84a9f05deefadf25c08`, E2E `f813af4a2f88fe980d36955a7f96ff3a0a0fc630`, caché `64fc3232deacaecb884aa8f9f0d9f4ac9f84ce05`.
- Validación: Tests aprobados para el commit `64fc3232deacaecb884aa8f9f0d9f4ac9f84ce05`; Browser E2E aún en ejecución al registrar esta nota. Render deploy CSS `dep-dc9a6d67bikc73f41al0` en actualización y deploy de versión `dep-dc9a6dm8hq8s73ddsarg` en cola. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: Browser E2E, Render LIVE y comprobación visual Android]**.


## 04-12-2026 — Recuperación del checkpoint por pérdida del icono ABC
- Incidencia: el usuario reportó que el icono SVG ABC dejó de mostrarse correctamente tras los cambios de jerarquía y paletas.
- Acción: se restauró la rama funcional `feature/mobile-bottom-navigation` al checkpoint autorizado `a6b6dec12dc503a4d874dcbd43806690602e3d5c` (`checkpoint/ending-cells-blue-2026-12-04`). Se recupera el estado que ya contenía los colores ABC del detalle y las celdas azules de terminaciones.
- Archivos funcionales: restaurados íntegramente al árbol del checkpoint; esta bitácora actualiza únicamente `README.md`.
- Validación: recuperación de referencia GitHub confirmada. Tests/E2E y nuevo deploy Render pendientes; auto-deploy está habilitado.
- Estado: **[PENDIENTE: validar CI/E2E y confirmar Render LIVE y SVG ABC en Android]**.


## 04-12-2026 — Nueva paleta Naranjo monocolor
- Solicitud: añadir una paleta monocolor naranja que replique «Por defecto» en su jerarquía tonal, trasladando los colores azules al espectro naranja y conservando los colores semánticos de los iconos SVG.
- Implementación: nueva opción «Naranjo monocolor» inmediatamente después de «Por defecto». Conserva sin cambios la paleta Naranjo original, Verde, Azul y la selección inicial Por defecto. La elección persiste al recargar. Se aplican tonos naranja diferenciados a nivel/títulos, unidades, estados activos, navegación, controles, tablas, terminaciones y ejemplos. ABC mantiene letras azul/naranja/verde; libro SVG rojo y diálogo SVG café.
- Archivos modificados: `index.html`, `src/app.js`, `src/styles.css`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación final para el commit `baf37f79b1e3d77576fef2c98e2808e24f359b28`: Tests (`npm run check` + `npm test`) aprobados en [47383629359](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47383629359); Browser E2E aprobado en [47383629453](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47383629453).
- Render Preview LIVE: deploy `dep-dc9f6qm7bikc739jm3gg`, commit de código `baf37f79b1e3d77576fef2c98e2808e24f359b28`. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Revisión visual humana en Android pendiente.
- Estado: **[COMPLETADO: implementación, persistencia, Tests, Browser E2E y Render LIVE; pendiente revisión visual humana en Android]**.


## 04-12-2026 — Retiro de paletas naranjas y normalización de jerarquía
- Solicitud: eliminar las paletas naranjas y revisar las celdas del menú de jerarquías para conservar en Verde y Azul la misma relación cromática que en Por defecto.
- Implementación: el selector conserva solo Por defecto, Verde y Azul. Preferencias antiguas `default` y `naranjo-monocolor` migran a Por defecto. En las tres paletas se normalizan los roles: título de sección y nivel en el tono más oscuro; celda de nivel con texto blanco; unidad con fondo claro, número/flecha oscuros y título medio; temas en tono medio sin fondo de tarjeta. Se actualizó la versión de caché CSS. Los colores semánticos de ABC, libro y diálogo permanecen intactos.
- Archivos modificados: `index.html`, `src/app.js`, `src/styles.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Validación para el estado final `4be3ad257d83010fb7066c8b1f0142d9605a1c45`: Tests aprobados [47392862847](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47392862847); Browser E2E aprobado [47392863131](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47392863131).
- Render Preview LIVE: deploy `dep-dc9futlg1s2s73cggvig`, commit `4be3ad257d83010fb7066c8b1f0142d9605a1c45`. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Revisión visual humana en Android pendiente.
- Estado: **[COMPLETADO: retiro de paletas, migración de preferencias, jerarquía unificada, Tests/E2E aprobados y Render LIVE; revisión visual Android pendiente]**.

## 04-12-2026 — Retiro de Azul y jerarquía de tablas Verde
- Checkpoint fijado por autorización del usuario: `checkpoint/palettes-three-retained-2026-12-04` → `4be3ad257d83010fb7066c8b1f0142d9605a1c45`.
- Solicitud: retirar Azul; en Verde igualar el fondo del título de nivel con el fondo de pantalla; aplicar jerarquía cromática a tablas, especialmente presente y futuro.- Implementación: selector con Por defecto y Verde; preferencias antiguas `azul`, `default` y naranjas migran a Por defecto. Encabezado de nivel Verde `#EAF3F0` con texto `#245F59`. Tablas Verde: encabezados `#DCECE7`/texto `#245F59`, acento de ejemplos `#39877A`, filas alternas `#EAF3F0`/blanco y celdas de terminaciones de presente/futuro `#DCECE7`.
- Archivos modificados: `index.html`, `src/app.js`, `src/styles.css`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y `README.md`.- Tests: `npm run check` y `npm test` aprobados [47402237139](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47402237139); Browser E2E aprobado [47402237566](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47402237566), ambos para el código `c99d60258eb66a692a5e0715615391c51efe92da`.
- Render Preview LIVE: deploy `dep-dc9gninb9u1s738i4qd0`, commit `c99d60258eb66a692a5e0715615391c51efe92da`. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Revisión visual humana Android pendiente.
- Estado: **[COMPLETADO: retiro de Azul, fondo de nivel Verde y jerarquía cromática de tablas implementados; Tests, Browser E2E y Render LIVE; revisión visual humana Android pendiente]**.


## 04-12-2026 — Corrección de título de sección y nivel Verde
- Solicitud: aclarar que el fondo integrado al fondo de pantalla corresponde al título de sección «Teoría»; la celda del nivel debe usar verde oscuro, replicando la jerarquía de Por defecto.
- Corrección: título «Teoría» con fondo `#EAF3F0` y texto `#245F59`; celda «Nivel A1 · Principiante» con fondo `#245F59` y texto blanco. Unidades, temas y tablas verdes permanecen sin cambios.
- Archivos modificados: `src/styles.css`, `index.html`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación: Tests aprobados [47421961335](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47421961335); Browser E2E aprobado [47421961363](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47421961363), para el HEAD `0cabef11825a54b34b62846cb9acb7b246c8715d`.
- Render Preview LIVE: deploy `dep-dc9ictdjp2es73fj4qt0`, commit `0cabef11825a54b34b62846cb9acb7b246c8715d`. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Revisión visual humana Android pendiente.
- Estado: **[COMPLETADO: separación correcta entre título de sección y celda del nivel; Tests, Browser E2E y Render LIVE; revisión visual humana Android pendiente]**.


## 05-12-2026 — Checkpoint y refinamiento adicional de paleta Verde
- Checkpoint fijado por autorización: `checkpoint/green-hierarchy-corrected-2026-12-05` → `5ffb65a5d4662272ac110dde781a60f2908636cf`. [Abrir checkpoint](https://github.com/asotomayorb/adaptive-language-tutor/tree/checkpoint/green-hierarchy-corrected-2026-12-05).
- Solicitud: extender el fondo correcto del título de sección Teoría a los espacios superior e inferior; oscurecer los encabezados de tablas siguiendo la jerarquía tonal de Por defecto; explorar música clásica de fondo.
- Implementación: franja sticky completa del título Teoría con fondo `#EAF3F0`; encabezados de tablas Verde con fondo medio `#A8CEC4` y texto `#174B45`. Se conservan celdas destacadas de presente/futuro `#DCECE7`, ejemplos, iconos y paleta Por defecto.
- Música sugerida para evaluación: Bach «Air on the G String» (primera opción), Bach Prelude BWV 846, Satie «Gymnopédie No. 1», Debussy «Rêverie» y Chopin Prelude Op. 28 No. 4. Las composiciones son de dominio público, pero cada grabación debe contar con licencia compatible; la incorporación de audio queda pendiente de decisión.
- Archivos modificados: `src/styles.css`, `src/theory-polish.css`, `index.html`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Tests: `npm run check` + `npm test` aprobados en [47578563892](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47578563892), para el commit `dd3bcf14176d849718ff9d1b15f17deffb3870c6`.
- Browser E2E: ejecución [47578563864](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47578563864) en curso al registrar esta nota; la ejecución previa detectó una expectativa de color antigua en la prueba compartida y se actualizó para el nuevo tono Verde.
- Render Preview LIVE: deploy `dep-dca97he7bikc739kgi7g`, commit `dd3bcf14176d849718ff9d1b15f17deffb3870c6`. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Revisión visual humana Android pendiente.
- Estado: **[PENDIENTE: completar Browser E2E y revisión visual humana Android; cambios visuales y Render LIVE]**.


## 05-12-2026 — Checkpoint Verde y selección de grabación abierta de Bach
- Checkpoint fijado por autorización del usuario: `checkpoint/green-hierarchy-corrected-2026-12-05-v2` → `487e28a0402f9206afc81b4067709bdaa69468d9`.
- Solicitud: fijar el estado actual y buscar una grabación de «Air on the G String» con licencia abierta para evaluar música de fondo.
- Investigación: se selecciona como candidata `Air (Bach).ogg`, grabación de 1920 de violín (Joel Belov) y piano (Robert Gayler), duración 4:20, publicada en Wikimedia Commons bajo Public Domain Mark 1.0. La ficha declara la grabación libre de restricciones conocidas de copyright y derechos conexos: https://commons.wikimedia.org/wiki/File:Air_(Bach).ogg
- Decisión técnica: todavía no incorporar el audio al producto. La grabación es mono/antigua y debe escucharse para confirmar calidad y adecuación como música ambiental. Mantener atribución informativa a intérpretes y fuente aunque PDM no la exija.
- Archivos funcionales modificados: ninguno. Este registro actualiza únicamente `README.md`.
- Estado: **[PENDIENTE: escuchar y aprobar la grabación antes de integrarla; definir reproducción en segundo plano y controles]**.


## 05-12-2026 — Segunda evaluación de grabaciones de «Air on the G String»
- Solicitud: buscar una grabación más reciente y de mejor calidad que la toma de 1920 seleccionada inicialmente; comparar seguir buscando frente a usar una versión digitalizada.
- Candidato prioritario: «Air On The G String», Kim Min-gi, creado el 02-12-2020 y publicado por la Korean Copyright Commission en Gongu Madang. La ficha oficial declara licencia **CC BY**, identifica un archivo original WAV y permite reutilización con atribución: https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200196&wrtSn=13284285. Es la opción más prometedora para evaluación; aún falta escucharla y verificar frecuencia de muestreo, profundidad de bits, clipping y ruido.
- Alternativa: «Air», United States Air Force Strings, dirigido por Keith H. Bland, grabado en mayo de 2000. Wikimedia Commons declara la interpretación de dominio público como obra del gobierno federal estadounidense; el Ogg publicado indica 158 kbps y existe transcodificación MP3 de 210 kbps: https://commons.wikimedia.org/wiki/File:Air.ogg.
- Comparación: digitalizar/remasterizar la toma de 1920 puede reducir ruido y mejorar la presentación, pero no recuperar detalle ni rango dinámico que no quedaron registrados. La toma de 2000 ya es una alternativa más reciente; la grabación WAV de 2020 es preferible para probar primero, sujeto a escucha y comprobación técnica.
- Decisión provisional: **seguir con la evaluación de candidatos modernos; no remasterizar ni integrar todavía la toma de 1920**. No hace falta ampliar indefinidamente la búsqueda antes de escuchar el WAV de 2020 y compararlo con la grabación de 2000.
- Archivos funcionales modificados: ninguno. Este registro actualiza únicamente `README.md`.
- Estado: **[PENDIENTE: escuchar y validar técnicamente el WAV de 2020; luego seleccionar y aprobar la pista antes de integrarla]**.


## 05-12-2026 — Decisión de música de fondo: WAV de Bach (Kim Min-gi, 2020)
- Solicitud: incorporar el WAV 2020 si su licencia lo permite; considerar MIDI solo si el WAV presenta impedimentos de derechos.
- Decisión: **WAV preferido; MIDI descartado como sustituto**. El usuario ya escuchó el WAV y confirmó que la calidad sonora es excelente. MIDI no conserva la interpretación grabada: requiere transcribir notas y reconstruir el sonido con un instrumento virtual, con posibles pérdidas de timbre, articulación y expresividad.
- Derechos: la ficha oficial de la Korean Copyright Commission identifica «Air On The G String», Kim Min-gi, creado el 02-12-2020, archivo original «Air On The G String.wav» y condición «CC BY»: https://gongu.copyright.or.kr/gongu/wrt/wrt/view.do?menuNo=200196&wrtSn=13284285. La ficha consultada no especifica expresamente la versión de CC BY; por ello no se atribuye una versión concreta. La licencia CC BY permite compartir y adaptar, incluso comercialmente, con atribución y cumplimiento de sus términos. Antes de distribuir el archivo en Lang se conservará la ficha y cualquier aviso/licencia que acompañe al WAV descargado.
- Atribución prevista en Lang: «Air On The G String» — Kim Min-gi; fuente: Korean Copyright Commission / Gongu Madang; licencia: CC BY (versión según aviso original del recurso); enlace a la ficha oficial. Indicar si se realizan modificaciones técnicas al archivo.
- Estado de integración: **[PENDIENTE: incorporar el archivo binario WAV original al repositorio y desarrollar el reproductor de música de fondo]**. El conector GitHub disponible permite editar archivos de texto, pero no descargar el WAV desde el portal ni adjuntar bytes binarios desde esta operación. No se ha creado un archivo de audio ficticio ni se ha integrado un enlace externo no verificado.
- Siguiente paso necesario: el usuario descargará el WAV de la ficha oficial, preferentemente lo convertirá localmente a MP3 (192 kbps) para reducir tamaño y lo subirá directamente mediante GitHub web a la rama `feature/mobile-bottom-navigation`, en una carpeta nueva `audio/` con nombre `air-on-the-g-string-kim-min-gi-2020.mp3` (o `.wav` si conserva el original). No adjuntar el archivo al chat. Tras confirmar el commit, se integrará el recurso desde el repositorio, se implementará reproducción de fondo con controles de pausa/volumen y apagada por defecto, se incluirá la atribución accesible y se validará en móvil/escritorio.
- Archivos funcionales modificados: ninguno. Este registro actualiza únicamente `README.md`.
- Render: no se ha generado despliegue funcional ni se requieren variables de entorno, dependencias o comandos build/start para esta etapa documental.
- Estado: **[PENDIENTE: archivo WAV original necesario para completar integración y validación]**.


## 05-12-2026 — Recepción del MP3 y revisión del control de audio
- El usuario adjuntó `BWV_1068_Air_G_string.mp3`: 9.196.845 bytes, 4:58, MP3 estéreo 48 kHz (bitrate aproximado 247 kbps). Se pudo inspeccionar el archivo localmente; sus metadatos solo identifican el codificador, no el intérprete ni la licencia. El nombre del archivo no basta para confirmar que sea la grabación Kim Min-gi (2020); conservar la ficha/licencia de origen antes de distribuirlo.
- Revisión del código: los botones existentes `#audio-toggle`, `#session-audio-toggle` y `#theory-audio-toggle` controlan únicamente la voz TTS mediante `createSpeechController`; no existe reproductor de música ambiental. Por tanto, esos iconos no deben reutilizarse para silenciar música: el control de música debe ser independiente para no afectar la pronunciación.
- Bloqueo de integración: la conexión GitHub disponible permite crear/actualizar archivos de texto y blobs de texto/base64, pero no ofrece transferencia directa del archivo binario adjunto desde el almacenamiento de esta conversación. No se ha creado un MP3 falso ni un puntero que aparente contener el audio. Para completar la subida sin adjuntarlo de nuevo al chat, hace falta una URL de descarga directa accesible (por ejemplo, enlace compartido de Drive) o una carga web directa a GitHub.
- Archivos funcionales modificados: ninguno. No se implementó ni probó todavía el control de música; la revisión confirma que los iconos actuales son de TTS.
- Estado: **[PENDIENTE: transferir el MP3 binario al repositorio y después implementar/probar el botón independiente de música (silenciar/reanudar), sin alterar TTS]**.


## 05-12-2026 — Enlace de Drive recibido para transferencia del MP3
- El usuario compartió un enlace de Google Drive para el MP3. No hay una conexión/acción de Google Drive disponible en este entorno para leer el archivo directamente.
- Se añadió `.github/workflows/import-drive-audio.yml`, que intenta descargar el archivo por su ID compartido, valida que el contenido sea MP3 y solo entonces lo incorpora como `audio/air-on-the-g-string.mp3`. El flujo se activa con esta actualización del README y no se vuelve a activar por el commit del audio.
- La transferencia aún no está confirmada: depende de que el archivo de Drive permita descarga pública. Si Google devuelve una página de acceso o confirmación no manejable, el flujo falla sin guardar contenido inválido.
- Los controles actuales de audio siguen siendo exclusivamente TTS; no se implementó el reproductor ambiental ni se alteró el TTS. La implementación y pruebas del icono independiente quedan pendientes hasta confirmar el archivo.
- Archivos modificados: `.github/workflows/import-drive-audio.yml`, `README.md`.
- Estado: **[PENDIENTE: completar y verificar la descarga desde Drive; después implementar y probar el control independiente de música]**.


## 05-12-2026 — Importación confirmada e integración del control de música
- La GitHub Action `Import background audio from Drive` terminó con `success` (run #2). Se verificó que `audio/air-on-the-g-string.mp3` existe en esta rama y que su contenido comienza con cabecera ID3. El enlace manual de ejecución no era necesario: la actualización del README disparó la importación automáticamente.
- Se implementó un control de música ambiental separado de los controles TTS. Empieza apagado, activa/reanuda la pista al pulsarlo, la pausa/silencia al volver a pulsarlo y mantiene sincronizados los iconos del encabezado principal y de la sesión. El volumen inicial está fijado al 25%; la pista se reproduce en bucle.
- Se añadieron pruebas unitarias del controlador y una prueba E2E de navegador que simula play/pause y comprueba que el estado TTS permanece activo al silenciar la música. No se ha validado todavía la salida de audio física en un dispositivo móvil/escritorio real.
- Validación GitHub Actions: `npm run check` y `npm test` completados con `success`; `npm run test:e2e` completado con `success` (run #2071).
- Archivos modificados: `.github/workflows/import-drive-audio.yml`, `audio/air-on-the-g-string.mp3`, `src/core/background-audio.js`, `tests/core/background-audio.test.js`, `src/app.js`, `index.html`, `src/styles.css`, `tests/browser/e2e.js`, `README.md`.
- Render: no se requieren nuevas variables de entorno, dependencias ni cambios en comandos build/start.
- Estado: **[PENDIENTE: prueba humana del sonido y de los controles en móvil/escritorio antes de considerar cerrada la integración]**.

## 06-12-2026 — Selector unificado de audio y volumen general
- Solicitud: corregir la experiencia de música de fondo y reunir los controles de audio en un único selector desplegable con volumen general, música de fondo y lectura en voz alta.
- Implementación: se sustituyeron los botones separados de TTS y música por un icono SVG de ajustes de audio en la cabecera principal, detalle de Teoría y sesión. El panel contiene «Volumen general» (0–100 %), «Música de fondo» y «Lectura en voz alta». El volumen se aplica a la pista y a cada locución TTS; se conserva en el dispositivo. Música inicia desactivada y su interruptor no modifica el estado de TTS. Se retiró un listener legado de Teoría que habría provocado un error al iniciar el módulo.
- Audio: se conserva `audio/air-on-the-g-string.mp3` en bucle; los errores de `play()` mantienen el control sincronizado y permiten detectar bloqueos del navegador.
- Pruebas añadidas/actualizadas: Browser E2E cubre apertura del selector, estado inicial, independencia música/TTS, pausa/reanudación, volumen y activación/desactivación de lectura. El E2E no se ha ejecutado en esta operación; tampoco se ha comprobado la salida física de audio en Android.
- Archivos modificados: `index.html`, `src/app.js`, `src/styles.css`, `src/core/background-audio.js`, `src/core/speech.js`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Render: auto-deploy desde `feature/mobile-bottom-navigation`; no se requieren cambios de variables de entorno, dependencias ni comandos build/start (`npm install` / `npm start`).
- Estado: **[PENDIENTE: confirmar deploy LIVE del HEAD documental, ejecutar `npm run check`, `npm test` y Browser E2E, y realizar prueba humana de reproducción/volumen en Android]**.

## 06-12-2026 — Corrección de autoplay, volumen y selector de audio
- Solicitud: hacer que Música se inicie automáticamente, permitir activarla manualmente si el navegador bloquea autoplay, corregir el volumen 0–100 % y simplificar el panel sin textos auxiliares.- Implementación: la pista intenta iniciarse al cargar; si el navegador bloquea reproducción audible, se reintenta en el primer gesto del usuario. Se conserva la activación manual y se evita que el gesto sobre el propio interruptor se consuma antes de su cambio de estado. La reproducción usa Web Audio `GainNode` cuando está disponible para aplicar ganancia lineal real en navegadores móviles; mantiene fallback a `audio.volume`. Se versionó la clave de persistencia a `adaptive-language-tutor.audio.volume.v2` para descartar valores cero heredados de la inicialización anterior. El valor predeterminado es 25 %.
- Panel: etiquetas compactas «Volumen general», «Música» y «Lectura en voz alta», sin descripciones secundarias.- Pruebas: `npm run check` y `npm test` aprobados en GitHub Actions [47591817975](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47591817975); Browser E2E aprobado [47591817969](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47591817969), ambos para el commit de código `5182afaea9afef3715e5e0cf64804680ca5001c8`.
- Render Preview LIVE: deploy `dep-dcabcngjp5vs73a50f2g`, commit `5182afaea9afef3715e5e0cf64804680ca5001c8`. No se requieren cambios de variables de entorno, dependencias ni comandos build/start.
- Archivos modificados: `src/core/background-audio.js`, `src/core/speech.js`, `src/app.js`, `index.html`, `src/styles.css`, `tests/core/background-audio.test.js`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Estado: **[PENDIENTE: prueba auditiva humana en Android para confirmar volumen real y autoplay en el navegador/dispositivo; el navegador puede exigir el primer toque para permitir audio audible]**.

## 06-12-2026 — Corrección de estados Música y Lectura
- Solicitud: corregir el selector Música (no permanecía en ON ni reproducía), hacer que Lectura en OFF silencie toda salida TTS y acortar su etiqueta.
- Implementación: Música conserva un estado ON/OFF solicitado independiente de si el navegador logra reproducir; queda ON por defecto, intenta autoplay, mantiene ON ante bloqueos temporales y persiste la preferencia. OFF pausa y persiste. La reproducción se reintenta al activar el control o al primer gesto disponible. Lectura ahora bloquea tanto TTS automático como manual mientras está OFF; el control se etiqueta «Lectura».
- Pruebas: `npm run check` y `npm test` aprobados en GitHub Actions [47592573067](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47592573067). Browser E2E [47592573058](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47592573058) seguía en ejecución al registrar esta nota.
- Archivos: `src/core/background-audio.js`, `src/core/speech.js`, `src/app.js`, `index.html`, `tests/core/background-audio.test.js`, `tests/speech.test.js`, `tests/core/speech.test.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Render Preview: despliegue del código `38a0598af0fd7435502f19a3c6ff547dd2cf94e8` en curso al registrar esta nota. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: confirmar Browser E2E y Render LIVE; después probar sonido real y el selector en Android]**.


## 06-12-2026 — Corrección de reproducción de música ambiental
- Solicitud: la música de fondo seguía sin reproducirse.
- Diagnóstico y corrección: se eliminó la ruta Web Audio (AudioContext/GainNode), que podía dejar el elemento multimedia conectado a un contexto suspendido y producir silencio en móviles. La pista ahora usa directamente el elemento HTML audio y su volumen nativo 0–100 %. Se conserva el estado ON/OFF solicitado, se carga explícitamente el recurso MP3 y se reintenta la reproducción en cada gesto del usuario mientras siga habilitada y pausada. El interruptor ON ejecuta play() directamente desde su evento de cambio.
- Pruebas actualizadas: control de volumen nativo y prueba E2E que primero intenta autoplay y después fuerza la activación mediante interacción directa con el selector.
- Archivos: src/core/background-audio.js, src/app.js, tests/core/background-audio.test.js, tests/browser/e2e.js y README.md.
- Render: despliegue automático desde feature/mobile-bottom-navigation; sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: confirmar GitHub Actions y Render LIVE; validar reproducción audible real en Android]**.


## 06-12-2026 — Corrección de entrega del audio de fondo

- Diagnóstico: el MP3 estaba versionado en `audio/air-on-the-g-string.mp3`, pero el servidor solo publicaba la raíz y `/src/*`; por tanto, la URL configurada en el reproductor devolvía 404. Las pruebas E2E anteriores simulaban `audio.play()` y no detectaban que el archivo real no se servía.
- Corrección: se habilitó la publicación segura de archivos MP3 bajo `/audio/*`, con MIME `audio/mpeg`, soporte de solicitudes HTTP Range (206/416) y cabeceras `Accept-Ranges` / `Content-Range`, necesarias para la reproducción multimedia. Se mantiene la lógica independiente de Música y Lectura y el volumen nativo.
- Prueba añadida en `tests/api.test.js`: comprueba la entrega del MP3 real, su tipo MIME, longitud y respuestas de rangos válidos e inválidos.
- Archivos modificados: `server/index.js`, `tests/api.test.js` y este `README.md`.
- Render Preview: el código con la corrección de servidor está LIVE en el deploy `dep-dcabvb376o4s73aj7g80` (commit `f9e3cb455565126e31519c7ccaab143309190a65`). Hay un redeploy posterior solo de pruebas/documentación en curso. Sin cambios de variables de entorno, dependencias ni comandos build/start.- Estado: **[PENDIENTE: confirmar ejecución de Tests/Browser E2E y realizar prueba auditiva real en Android; la corrección HTTP elimina el 404 del MP3, pero no acredita por sí sola la salida audible del dispositivo]**.

## 06-12-2026 — Reintento de música al primer gesto y propuesta por idioma
- Solicitud: el audio ya se escucha, pero al abrir la aplicación no comienza hasta cambiar de sección.
- Diagnóstico: el controlador ya intentaba autoplay al cargar y reintentaba en `pointerdown`; algunos navegadores móviles conceden la activación multimedia en el evento `click`. Por eso el primer toque podía no desbloquear el audio y la reproducción quedar pospuesta hasta una interacción posterior.
- Cambio: se añade un reintento en fase de captura de `click`, además de `pointerdown` y teclado. Así, el primer clic/toque válido puede iniciar la música antes de que se ejecute la navegación. Se conserva el estado ON/OFF, el volumen y el reintento existente.
- Prueba E2E: el navegador simula el bloqueo de autoplay y solo concede reproducción tras un clic; se comprueba que la música comienza con ese primer clic sin cambiar de sección.
- Archivos modificados: `src/app.js` y `tests/browser/e2e.js`.
- Propuesta de producto: permitir seleccionar música según el idioma objetivo, manteniendo una pista por idioma y una opción de música desactivada. Para italiano se propone `Caro mio ben` (aria clásica en italiano, publicación original ca. 1785, partitura de dominio público). La composición es de dominio público; la grabación concreta debe verificarse por separado antes de incorporarla. Esta selección musical todavía no está implementada.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: confirmar CI/Browser E2E y Render LIVE; después verificar en Android que el primer toque de inicio desbloquee el audio. La política del navegador puede seguir impidiendo reproducción audible sin interacción previa.]**

## 06-12-2026 — Checkpoint de audio y música solo en primer plano
- Checkpoint fijado antes de esta iteración: rama `checkpoint/audio-first-click-2026-12-06`, basada en el commit `f8f797b4d3ac28752e9071c69258e8bbad3b0a32`. Conserva el estado previo del reintento de audio al primer clic y su documentación.
- Solicitud: escoger música italiana instrumental y agradable para acompañamiento; detener música al abandonar la aplicación y no permitir reproducción en segundo plano.
- Música italiana seleccionada como catálogo recomendado (sin incorporar aún grabaciones): Vivaldi, Largo del Concierto para laúd RV 93; Boccherini, Minuetto del Quinteto Op. 11 n.º 5; Corelli, Pastorale del Concerto Grosso Op. 6 n.º 8; Vivaldi, Largo de Invierno de Las cuatro estaciones; Tarantella napolitana tradicional para pausas. Se exige verificar licencia de cada grabación, separada del dominio público de la composición.
- Implementación: `src/app.js` pausa el elemento de música cuando `document.hidden` pasa a true y ante `pagehide`. Al volver al primer plano, reanuda solo si Música sigue habilitada. No se pausa al cambiar de sección dentro de la app.
- E2E actualizado: simula ocultar/mostrar la página y `pagehide`, comprueba pausa inmediata y reanudación condicionada a Música ON.
- Especificación: `PRODUCT_SPEC.md` define reproducción solo en primer plano y el criterio de selección italiana. Prueba humana: `HUMAN_TEST_PLAN.md` añade verificaciones Android Chrome/PWA, cambio de app, bloqueo de pantalla y cierre.
- Archivos modificados: `src/app.js`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Render: servicio `adaptive-language-tutor-preview-5b3d`; el deploy del commit de documentación `33f0b1f9e33ff92c4a714e9b9551c57ab0b0d6f8` estaba en curso al registrar esta nota. Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Validación: la ejecución local de pruebas no fue posible porque el entorno no pudo resolver GitHub; GitHub Actions no reportó runs para estos commits. La prueba E2E quedó añadida, no ejecutada. Prueba real en Android pendiente.
- Estado: **[PENDIENTE: confirmar deploy LIVE del HEAD documental; ejecutar `npm run check`, `npm test` y Browser E2E; validar que Android/PWA pausa al salir y no emite audio en segundo plano]**.


## 06-12-2026 — Selección de grabaciones para Vivaldi RV 93
- Decisión del usuario: usar únicamente el movimiento II (Largo) y el III (Allegro), en ese orden.
- Grabaciones seleccionadas para descargar: Darrell Jacobi, versiones sintetizadas/MIDI publicadas como MP3 en IMSLP: movimiento II Largo (4:17, archivo #154493) y movimiento III Allegro (2:09, archivo #154494). Ambas aparecen bajo Creative Commons Attribution 3.0 (CC BY 3.0), con el mismo intérprete y procedencia, por lo que mantienen coherencia sonora y permiten adaptación/distribución con atribución. Fuente y descargas: https://imslp.org/wiki/Chamber_Concerto_in_D_major,_RV_93_(Vivaldi,_Antonio). La página identifica expresamente los movimientos y sus licencias.
- Se priorizan estas dos pistas sobre combinar una grabación de acordeones con otra sintetizada: la combinación habría sido tímbricamente inconsistente. Limitación aceptada: estas versiones son sintetizadas, no una interpretación acústica de laúd y cuerdas.
- Orden de reproducción previsto: II. Largo → III. Allegro → volver al II. Largo, en bucle continuo. Son archivos separados; la aplicación puede implementarlo como playlist secuencial escuchando el evento de fin de pista. No se ha modificado aún el reproductor ni descargado/integrado los MP3.
- Atribución mínima prevista: «Antonio Vivaldi, Concerto in D major RV 93, II. Largo / III. Allegro; interpretación sintetizada y archivos MP3: Darrell Jacobi; fuente IMSLP; licencia CC BY 3.0». Incluir enlace a la licencia https://creativecommons.org/licenses/by/3.0/ y señalar cualquier modificación de los archivos.
- Nota: la composición de Vivaldi es de dominio público, pero la licencia aplicable a estos archivos es la indicada para cada grabación; conservar la atribución CC BY 3.0.
- Archivos funcionales modificados: ninguno. Solo se actualiza este README para registrar la selección.
- Estado: **[PENDIENTE: descargar ambos MP3 desde IMSLP, incorporarlos a audio/ y adaptar el reproductor a playlist secuencial en bucle; después ejecutar CI/E2E y prueba auditiva en Android]**.


## 06-12-2026 — Enlace alternativo de RV 93
- Incidencia: el usuario no pudo abrir el enlace general de IMSLP para RV 93.
- Alternativa verificada para II. Largo: archivo independiente de Paul De Bra en Wikimedia Commons, interpretación para conjunto de acordeones, 5:00, licencia CC BY 4.0: https://commons.wikimedia.org/wiki/File:Paul_De_Bra_-_Vivaldi%27s_Lute_Concerto_in_D_major,_RV_93_-_II._Largo_(Accordion_Orchestra).ogg. La ficha ofrece descarga del original OGG y confirma autoría/licencia. Es una alternativa tímbrica distinta a la versión sintetizada de Darrell Jacobi.
- Para III. Allegro no se ha encontrado todavía una grabación separada equivalente en Wikimedia Commons con licencia abierta verificada. IMSLP conserva el MP3 de Darrell Jacobi (#154494, CC BY 3.0), pero el enlace general no funcionó para el usuario. No cambiar aún el catálogo ni mezclar grabaciones sin su aprobación.
- Archivos funcionales modificados: ninguno. Registro documental únicamente.
- Estado: **[PENDIENTE: confirmar si el usuario acepta el Largo de Paul De Bra y localizar un enlace accesible/licencia abierta para III. Allegro; después descargar e integrar la selección definitiva]**.

## 06-12-2026 — Búsqueda de grabación orquestal/camerística para RV 93
- Solicitud: encontrar una versión de Vivaldi RV 93 con sonido de orquesta o cuarteto/conjunto de cámara, preferiblemente utilizable como música ambiental de Lang.
- Referencia de escucha: Tafelmusik Baroque Orchestra, con Lucas Harris (laúd) y cuerdas de época, publicó por separado II. Largo (https://www.youtube.com/watch?v=McdXjlVFg7s) y III. Allegro (https://www.youtube.com/watch?v=ytQOQeyKRv8). Es la coincidencia tímbrica más cercana a lo solicitado, pero los videos identifican copyright de Tafelmusik Media; no reutilizar en la app sin permiso/licencia.
- Alternativa con licencia abierta: IMSLP registra una interpretación sintetizada por Finale de un arreglo de Stephen Fryer para 2 violines y cello, 8:29, CC BY-SA 4.0 (archivo #888541). Tiene timbre de conjunto de cámara, pero no es una grabación acústica y aparece como interpretación completa, no como archivos separados por movimiento. La licencia ShareAlike exige mantener la misma licencia en adaptaciones; revisar antes de integrarla.
- En IMSLP también constan arreglos/partituras para 2 violines y viola, 2 violines y cello y violín/viola/cello, bajo CC BY-SA 4.0; son partituras, no grabaciones acústicas adicionales. El registro no muestra una versión libre, acústica y separada de los movimientos II y III para cuerdas.
- Enlace de referencia: https://imslp.org/wiki/Chamber_Concerto_in_D_major,_RV_93_(Vivaldi,_Antonio).
- Archivos funcionales modificados: ninguno. README actualizado como bitácora de investigación.
- Estado: **[PENDIENTE: elegir entre priorizar el sonido acústico de Tafelmusik (requiere permiso) o la alternativa camerística sintetizada CC BY-SA 4.0; no integrar audio hasta definir la opción y sus condiciones de uso]**.

## 06-12-2026 — Búsqueda de grabación acústica libre para RV 93
- Solicitud: localizar una versión descargable de RV 93 interpretada por cuerdas/orquesta real, no sintetizada, con licencia que permita incorporarla como música de fondo en Lang.
- Hallazgo musical: New Music Friday lista los movimientos II. Largo y III. Allegro interpretados por Thibault Cauvin y Julien Masmondet con la Orchestre de chambre de Paris, con botones PLAY/DOWNLOAD: https://newmusicfriday.net/artist/orchestre-de-chambre-de-paris/. Es una grabación acústica que coincide con la instrumentación buscada.
- Restricción de derechos: la ficha no expone una licencia abierta ni permiso explícito para reutilizar o redistribuir el audio. Por tanto, no se considera «libre» en sentido jurídico ni se descarga/incluye en Lang sin autorización. Apple Music identifica la misma interpretación como ℗/grabación comercial; la disponibilidad de un botón DOWNLOAD por sí sola no concede derechos de reutilización.
- IMSLP sigue sin registrar una grabación acústica de cuerdas libre para RV 93: la única grabación con CC BY 4.0 listada es la de acordeones; la de cuerdas para 2 violines y cello está expresamente marcada como sintetizada (Finale), CC BY-SA 4.0.
- Fuentes: New Music Friday (ficha de artista y pistas); Apple Music Classical (ficha de grabación comercial); IMSLP (inventario de grabaciones y licencias).
- Archivos funcionales modificados: ninguno. README actualizado como bitácora de búsqueda.
- Estado: **[PENDIENTE: conseguir autorización/licencia explícita de la grabación de Orchestre de chambre de Paris o encontrar otra grabación acústica de RV 93 con licencia CC0/CC BY compatible; no integrar audio sin verificar derechos]**.


## 06-12-2026 — Revisión legal de New Music Friday para Vivaldi RV 93
- Solicitud: comprobar si la descarga de los movimientos II. Largo y III. Allegro de la interpretación de Thibault Cauvin, Julien Masmondet y Orchestre de chambre de Paris cumple el requisito para incorporarla como música de fondo en Lang.
- Revisión: New Music Friday muestra botones PLAY/DOWNLOAD, pero la ficha consultada no identifica licencia Creative Commons, dominio público, autorización de sincronización/reutilización ni permiso para redistribuir los archivos. La grabación pertenece al álbum comercial *The Vivaldi Album* (Sony Classical, 2016); Apple Music identifica expresamente el fonograma como ℗ 2016 SME France.
- Criterio jurídico: la composición de Vivaldi está en dominio público, pero la interpretación y el fonograma son derechos separados. Descargar una copia no concede por sí mismo permiso para copiarla, alojarla, incorporarla ni transmitirla desde Lang. Referencia general: U.S. Copyright Office, https://www.copyright.gov/register/sr-definition.html y https://www.copyright.gov/engage/docs/recording.pdf.
- Conclusión: **NO CUMPLE el requisito legal acreditado actualmente**. No integrar ni distribuir esta grabación. Solo reconsiderar si el titular de los derechos (probablemente Sony Music Entertainment France y/o los titulares contractuales correspondientes) concede por escrito una licencia que cubra reproducción dentro de la app, alojamiento/redistribución del archivo y alcance territorial/temporal pertinente.
- Fuente de la ficha musical: https://newmusicfriday.net/artist/orchestre-de-chambre-de-paris/; ficha comercial del fonograma: https://classical.music.apple.com/cg/recording/antonio-vivaldi-1678-pp48-1162479530.
- Archivos funcionales modificados: ninguno. README actualizado como bitácora de revisión legal.
- Estado: **[PENDIENTE: obtener licencia/autorización expresa o sustituir por una grabación acústica con licencia abierta verificable; no integrar el audio mientras tanto]**.


## 06-12-2026 — Alternativa acústica libre de Vivaldi para música de fondo
- Solicitud: localizar audio descargable de cuerdas reales, no sintetizadas, con licencia que permita incorporarlo y redistribuirlo desde Lang.
- Hallazgo que sí cumple los requisitos técnicos y de licencia, aunque **no es RV 93**: Antonio Vivaldi, *Las cuatro estaciones — Invierno*, interpretación en vivo de John Harrison (violín), Robert Turizziani (director) y Wichita State University Chamber Players. Son archivos separados: II. Largo (2:12, OGG, 2.43 MB) y III. Allegro (3:13, OGG, 3.48 MB). La ficha confirma interpretación en vivo y sin editar, grabada el 6-02-2000; por tanto, no es MIDI ni render sintetizado.
- Licencia de ambas grabaciones: Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0), concedida por el titular John Harrison y con permiso archivado por Wikimedia VRT. Permite copiar, distribuir y adaptar con atribución y compartir adaptaciones bajo la misma licencia. Para Lang, mantener los archivos de audio bajo CC BY-SA 4.0 y mostrar atribución/licencia; la licencia del audio no convierte automáticamente el código de la aplicación en CC BY-SA.
- Descargas:
  - II. Largo: https://commons.wikimedia.org/wiki/Special:Redirect/file/11_-_Vivaldi_Winter_mvt_2_Largo_-_John_Harrison_violin.ogg
  - III. Allegro: https://commons.wikimedia.org/wiki/Special:Redirect/file/12_-_Vivaldi_Winter_mvt_3_Allegro_-_John_Harrison_violin.ogg
  - Fichas y licencia: https://commons.wikimedia.org/wiki/File:11_-_Vivaldi_Winter_mvt_2_Largo_-_John_Harrison_violin.ogg y https://commons.wikimedia.org/wiki/File:12_-_Vivaldi_Winter_mvt_3_Allegro_-_John_Harrison_violin.ogg
- Atribución sugerida: «Antonio Vivaldi, *The Four Seasons: Winter*, II. Largo / III. Allegro. Violín: John Harrison; dirección: Robert Turizziani; Wichita State University Chamber Players. Grabación en vivo, 6 de febrero de 2000. Fuente: Wikimedia Commons. Licencia CC BY-SA 4.0: https://creativecommons.org/licenses/by-sa/4.0/.»
- Límite de la búsqueda: para el concierto RV 93 exacto no se encontró una grabación acústica de cuerdas con licencia abierta verificable; IMSLP solo registra una grabación CC BY 4.0 para acordeones y las opciones de cuerdas que aparecen están marcadas como sintetizadas. La alternativa anterior cumple cuerdas reales + descarga + licencia, pero sustituye RV 93 por *Invierno* de *Las cuatro estaciones*.
- Archivos funcionales modificados: ninguno. README actualizado para registrar la fuente y las condiciones de reutilización; integración en Lang aún no realizada.
- Estado: **[PENDIENTE: confirmar si se acepta sustituir RV 93 por estos movimientos de Invierno; si se aprueba, descargar los OGG, incorporarlos con atribución/licencia CC BY-SA 4.0 y validar reproducción en Android]**.

## 06-12-2026 — Nueva búsqueda de grabación acústica libre para RV 93
- Alcance reiterado: exclusivamente Concierto para laúd en Re mayor RV 93, movimientos II. Largo y III. Allegro; se descartan obras distintas, MIDI, sintetizadores y grabaciones sin permiso de reutilización.
- Nuevas grabaciones acústicas identificadas: Massimo Lonardi, Marino Lagomarsino, Ernest Braucher y Conserto Vago (2007; catálogo Stradivarius STR33771), y Evangelina Mascardi, Estrovagante y Riccardo Doni (2026; Arcana A593). Ambas incluyen los movimientos II y III con laúd y conjunto/instrumentos de cuerda. Sin embargo, las fuentes comerciales identifican copyright de los sellos y solo ofrecen compra/descarga comercial; no se publica licencia abierta ni autorización para redistribuir e incorporar los archivos en Lang. No cumplen el requisito legal actual.
- Revisión de repositorios abiertos: la categoría de audio de Vivaldi en Wikimedia Commons y la ficha IMSLP de RV 93 no muestran una grabación libre de cuerdas acústicas para estos movimientos. IMSLP sigue listando únicamente el Largo de Paul De Bra para acordeones bajo CC BY 4.0; las grabaciones para cuerdas allí listadas están marcadas como sintetizadas/MIDI. No hay una pista III. Allegro acústica equivalente con licencia abierta verificada.
- Fuentes revisadas: IMSLP https://imslp.org/wiki/Chamber_Concerto_in_D_major,_RV_93_(Vivaldi,_Antonio); Wikimedia Commons https://commons.wikimedia.org/wiki/Category:Audio_files_of_music_by_Antonio_Vivaldi; Apple Music Classical https://classical.music.apple.com/us/recording/antonio-vivaldi-1678-pp48-1872842112; Qobuz https://www.qobuz.com/us-en/album/beyond-vivaldi-lute-concertos-evangelina-mascardi-estrovagante-and-riccardo-doni/jkv8qymd4sr3n; Presto Music https://www.prestomusic.com/classical/products/7958463--vivaldi-concertos-and-trios-for-lute-and-strings.
- Archivos funcionales modificados: ninguno. No descargar ni integrar pistas comerciales; no sustituir RV 93 por otra obra.
- Estado: **[PENDIENTE: encontrar una grabación acústica de RV 93, movimientos II y III, con descarga directa y licencia CC0/CC BY u otra autorización expresa que permita incorporar y redistribuir los archivos en Lang]**.

## 06-12-2026 — Nueva verificación de candidatos acústicos para RV 93
- Alcance: exclusivamente RV 93, movimientos II. Largo y III. Allegro; interpretación acústica real de cuerdas, descarga y licencia que permita incorporar y redistribuir ambos archivos en Lang. Se mantienen excluidos otros repertorios, MIDI/sintetizadores y fonogramas comerciales sin autorización.
- Resultado: no se encontró un candidato que cumpla simultáneamente los requisitos. La ficha actualizada de IMSLP continúa identificando el único Largo abierto de Paul De Bra como interpretación de cuatro acordeones (CC BY 4.0), y las opciones de cuerdas de Darrell Jacobi y Finale como sintetizadas/MIDI (CC BY 3.0 y CC BY-SA 4.0 respectivamente). No ofrece un III. Allegro acústico con licencia compatible. Fuente: https://imslp.org/wiki/Concerto_for_Lute_in_D_Major%2C_RV_93_%28Vivaldi%2C_Antonio%29.
- Se descartó también la nueva pista de Doseedo para II. Largo: aunque la ficha describe violín, cello y contrabajo y atribuye al render derechos de uso, identifica expresamente una «AI orchestra» que genera la interpretación desde la partitura; no es una grabación acústica de músicos. Fuente: https://doseedo.com/explore/vivaldi-rv-93-lute-concerto-in-d-major-2-largo.
- No se descargó ni integró ningún archivo. No se modificó código funcional ni se cambió la selección musical de Lang.
- Archivos modificados: únicamente `README.md`.
- Estado: **[PENDIENTE: localizar una grabación acústica de RV 93, movimientos II y III, con descarga y licencia abierta/autorización expresa; no sustituir por otra obra ni integrar candidatos que no cumplan]**.

## 06-12-2026 — Revisión ampliada de catálogos y grabaciones abiertas para RV 93
- Se repitió la búsqueda en IMSLP, Wikimedia Commons, Internet Archive y catálogos discográficos usando el identificador RV 93 y los títulos de ambos movimientos. No apareció una grabación de II. Largo y III. Allegro que reúna simultáneamente interpretación acústica real de cuerdas, descarga del archivo y licencia abierta compatible con alojamiento/redistribución en Lang.
- Confirmación de IMSLP: el único audio abierto no sintetizado sigue siendo el II. Largo de Paul De Bra para cuatro acordeones y acordeón bajo (CC BY 4.0); los archivos de Darrell Jacobi y las versiones de Finale/MIDI están clasificados explícitamente como sintetizados. La página no registra un III. Allegro acústico con licencia abierta. Fuente: https://imslp.org/wiki/Concerto_for_Lute_in_D_Major%2C_RV_93_%28Vivaldi%2C_Antonio%29.
- Wikimedia Commons lista el mismo Largo de acordeones, sin una pista de cuerdas correspondiente para RV 93. Fuente: https://commons.wikimedia.org/wiki/Category:Audio_files_of_music_by_Antonio_Vivaldi.
- Se encontró una grabación acústica reciente del II. Largo por Ensemble Marella (2025), con archilaúd, violín, cello, lirone y clave, pero está publicada en YouTube sin licencia abierta o autorización de redistribución identificada. Es válida como referencia de escucha, no como recurso integrable: https://www.youtube.com/watch?v=-7eIa8Yky48.
- MusicBrainz documenta otras grabaciones acústicas comerciales del RV 93, incluyendo II. Largo de Göran Söllscher/Camerata Bern y grabaciones de conjuntos de cámara, pero no ofrece licencia de reutilización; no se consideran candidatas libres. Fuente: https://musicbrainz.org/work/4b8c6bb2-262d-351b-8069-d70d41765c7a.
- Decisión: mantener sin cambios el requisito estricto. No sustituir por otra obra, no usar MIDI/síntesis y no integrar grabaciones comerciales. No se descargaron archivos.
- Archivos modificados: únicamente `README.md`.
- Estado: **[PENDIENTE: obtener permiso expreso de los titulares de una grabación acústica existente o localizar una nueva grabación de RV 93, ambos movimientos, publicada bajo CC0/CC BY u otra licencia que permita redistribución e incorporación en Lang]**.


## 06-12-2026 — Contactos de titulares para solicitar licencia de RV 93
- Nueva búsqueda centrada en vías oficiales de autorización, al no existir hasta ahora una grabación acústica abierta que cubra ambos movimientos.
- Tafelmusik publica grabaciones oficiales de RV 93 interpretadas por Lucas Harris y Tafelmusik Baroque Orchestra; sus videos identifican expresamente copyright de Tafelmusik Media y prohíben usos/duplicaciones no autorizados. La organización mantiene el sello propio Tafelmusik Media y publica como contacto general `info@tafelmusik.org`; puede solicitarse derivación al titular de derechos de la grabación y condiciones de licencia para II. Largo y III. Allegro. Fuentes: https://www.youtube.com/watch?v=nXopZbDkkMQ y https://tafelmusik.org/meet-tafelmusik/recordings/; contacto: https://www.thewholenote.com/index.php/directories/bluepages/1060-blue-pages/blue-pages-2019/29416-tafelmusik-baroque-orchestra-and-chamber-choir.
- Para la grabación comercial de Sony Classical identificada en la búsqueda anterior, Sony Music Europe dispone de un formulario oficial para solicitar derechos de grabación de su repertorio. Sony advierte que presentar la solicitud no equivale a autorización; no integrar el fonograma hasta recibir aprobación escrita y acordar alcance, territorio, duración y tarifas. Fuente: https://www.sonymusic.eu/music-licensing/.
- La comprobación de IMSLP y Wikimedia no cambia el resultado: la única grabación acústica abierta encontrada para RV 93 sigue siendo el Largo de acordeones de Paul De Bra (CC BY 4.0); las versiones de cuerdas listadas son sintetizadas/MIDI y no se encontró Allegro acústico libre. Fuentes: https://imslp.org/wiki/Chamber_Concerto_in_D_major,_RV_93_(Vivaldi,_Antonio) y https://commons.wikimedia.org/wiki/Category:Audio_files_of_music_by_Antonio_Vivaldi.
- Archivos funcionales modificados: ninguno. No se descargó ni integró audio. Solo se actualiza la bitácora documental.
- Estado: **[PENDIENTE: solicitar a Tafelmusik Media permiso de reproducción, alojamiento y redistribución de ambos movimientos; en paralelo, si se mantiene como candidato, presentar solicitud formal a Sony Music para el fonograma correspondiente. No integrar hasta recibir autorización expresa]**.


## 06-12-2026 — Alternativas barrocas abiertas similares a RV 93
- Solicitud: ampliar la búsqueda a música clásica de estilo similar al Largo y/o Allegro de RV 93, sin insistir en esa obra concreta. Se mantiene para Lang el criterio de grabación acústica real, descarga y licencia que permita incorporar y redistribuir el audio.
- Candidato principal: Antonio Vivaldi, Concierto para dos violines en re menor, Op. 3 n.º 11, interpretado por Advent Chamber Orchestra con David Parry y Roxana Pavel Goldstein (violines). II. Largo e spiccato (2:14) y III. Allegro (2:26), archivos OGG separados en Wikimedia Commons. Ambas fichas confirman intérpretes, descarga original y licencia CC BY-SA 2.0; permite compartir/redistribuir con atribución y exige ShareAlike si se adapta. Largo: https://commons.wikimedia.org/wiki/File:Antonio_Vivaldi_-_Concerto_for_Two_Violins_in_D_minor_Op._3_No._11_-_2._Largo_e_spiccato.ogg. Allegro: https://commons.wikimedia.org/wiki/File:Antonio_Vivaldi_-_Concerto_for_Two_Violins_in_D_minor_Op._3_No._11_-_3._Allegro.ogg.
- Segunda opción: Vivaldi, Concierto para dos violines en la menor, Op. 3 n.º 8, Advent Chamber Orchestra con Jacques Israelievitch y Roxana Pavel Goldstein. II. Larghetto e spiritoso (3:53) y III. Allegro (3:10), archivos OGG separados y ambas fichas CC BY-SA 2.0. Larghetto: https://commons.wikimedia.org/wiki/File:Vivaldi_-_Concerto_for_Two_Violins_in_A_minor,_Op._3,_No._8_-_2._Larghetto_e_spiritoso.ogg. Allegro: https://commons.wikimedia.org/wiki/File:Vivaldi_-_Concerto_for_Two_Violins_in_A_minor,_Op._3,_No._8_-_3._Allegro.ogg.
- Alternativa adicional de Corelli: Concerto Grosso Op. 6 n.º 4, selección I. Adagio–Allegro (3:25), Advent Chamber Orchestra, OGG, CC BY-SA 2.0: https://commons.wikimedia.org/wiki/File:Corelli_-_Concerto_Grosso_Op._6_No._4_-_1._Adagio_-_Allegro.ogg. Es una sola pista con contraste lento/rápido, no dos movimientos separados.
- Condiciones: incluir atribución, enlace a https://creativecommons.org/licenses/by-sa/2.0/ y aviso de modificaciones. La licencia afecta a los archivos de audio redistribuidos; no se debe asumir que la app completa queda automáticamente bajo esa licencia. No se descargó ni integró audio en este paso.
- Archivos funcionales modificados: ninguno. README actualizado únicamente como bitácora y shortlist de candidatos.
- Estado: **[PENDIENTE: escuchar y seleccionar la alternativa preferida; después descargar e integrar los archivos elegidos con atribución/licencia y validar reproducción en Android]**.


## 06-12-2026 — Alternativas clásicas luminosas y poco dramáticas para música de fondo
- Solicitud: ampliar el repertorio más allá de RV 93, priorizando tonalidades mayores y un carácter agradable, sereno, elegante o vivaz; evitar dramatismo y romanticismo excesivos. Mantener preferencia por interpretaciones acústicas y archivos descargables con licencia verificable para incorporación/redistribución en Lang.
- Candidato principal: Georg Philipp Telemann, *Concierto para viola en Sol mayor*, interpretado por Advent Chamber Orchestra con Elias Goldstein (viola). Archivos OGG separados: I. Largo (2:57), II. Allegro (2:55), III. Andante (3:42) y IV. Presto (3:51). La tonalidad mayor y la combinación de viola solista con conjunto de cámara lo hacen una opción especialmente pertinente para un fondo cálido y ligero. Fichas: https://commons.wikimedia.org/wiki/File:Telemann_-_Viola_Concerto_Gmaj_-_1._Largo.ogg ; https://commons.wikimedia.org/wiki/File:Telemann_-_Viola_Concerto_Gmaj_-_2._Allegro.ogg ; https://commons.wikimedia.org/wiki/File:Telemann_-_Viola_Concerto_Gmaj_-_3._Andante.ogg ; https://commons.wikimedia.org/wiki/File:Telemann_-_Viola_Concerto_Gmaj_-_4._Presto.ogg. Las fichas revisadas confirman OGG, intérpretes y CC BY-SA 2.0.
- Alternativa de conjunto más amplio: Telemann, *Concert Suite en Re mayor*, TWV 55:D6, Advent Chamber Orchestra con Stephen Balderston (cello). OGG por movimiento: I. Overture (9:06), II. La Trompette (1:48), III. Sarabande (5:42), IV. Rondeau (1:14), V. Bourée (1:56), VI. Courante (3:46), VII. Gigue/Presto (2:45). Por carácter, priorizar Rondeau, Bourée o Courante antes que la obertura si se busca algo discreto. Fichas verificadas de Overture, Rondeau y Courante: https://commons.wikimedia.org/wiki/File:Telemann_-_Concert_Suite_in_D_major_TWV55D6_-_1._Overture.ogg ; https://commons.wikimedia.org/wiki/File:Telemann_-_Concert_Suite_in_D_major_TWV55D6_-_4._Rondeau.ogg ; https://commons.wikimedia.org/wiki/File:Telemann_-_Concert_Suite_in_D_major_TWV55d6_-_6._Courante.ogg. Licencia CC BY-SA 2.0.
- Alternativa breve y luminosa: Georg Friedrich Händel, *Arrival of the Queen of Sheba* (HWV 67), Advent Chamber Orchestra, con oboes; OGG, 3:21, CC BY-SA 2.0. Tiene carácter de entrada ceremonial y movimiento ágil; puede ser más brillante y marcado que una música ambiental neutra. Ficha: https://commons.wikimedia.org/wiki/File:Handel_-_Arrival_of_the_Queen_of_Sheba.ogg.
- Alternativa de cuerdas: J. S. Bach, *Concierto de Brandeburgo n.º 3 en Sol mayor*, BWV 1048, Advent Chamber Orchestra. I. Allegro (5:19) y III. Allegro (4:34), OGG y CC BY-SA 2.0. Es más enérgico y contrapuntístico; el II. Adagio de esta grabación dura solo 24 segundos y no sirve como movimiento lento completo. Fichas: https://commons.wikimedia.org/wiki/File:Bach_-_Brandenburg_Concerto_No._3_-_1._Allegro.ogg ; https://commons.wikimedia.org/wiki/File:Bach_-_Brandenburg_Concerto_No._3_-_3._Allegro.ogg.
- Opción de timbre distinto: Händel, *Suite para teclado en Fa mayor*, HWV 427, I. Adagio (2:45) y II. Allegro (1:53), grabaciones OGA de Musopen publicadas en Wikimedia Commons con declaración de dominio público para el audio y atribución recomendada a Musopen. Es una interpretación de teclado/piano, no de cuerdas; se ofrece solo como alternativa tímbrica. Fichas: https://commons.wikimedia.org/wiki/File:Handel_-_Suite_Vol.1_No._2_in_F_major_HWV_427_-_1._Adagio.oga ; https://commons.wikimedia.org/wiki/File:Handel_-_Suite_Vol.1_No._2_in_F_major_HWV_427_-_2._Allegro.oga.
- Condiciones: para CC BY-SA 2.0, incluir atribución, enlace a https://creativecommons.org/licenses/by-sa/2.0/ e indicar modificaciones; cualquier adaptación/redistribución adaptada debe respetar ShareAlike. La ficha de Handel/Musopen declara dominio público para el audio y recomienda atribución. No se descargó ni integró ningún archivo; la selección final queda pendiente de escucha del usuario.
- Archivos funcionales modificados: ninguno. README actualizado únicamente como bitácora de investigación.
- Estado: **[PENDIENTE: escuchar y seleccionar una alternativa; después descargar, integrar con atribución/licencia y validar reproducción en Android]**.


## 06-12-2026 — Música clásica de acompañamiento discreto para Lang
- Aclaración de criterio: el usuario busca piezas que funcionen como acompañamiento de fondo, no conciertos demasiado protagonistas ni movimientos virtuosos/ceremoniales. Priorizar textura sostenida, melodía contenida, dinámica moderada y sensación serena. No descargar ni integrar hasta selección expresa.
- Candidato principal: J. S. Bach, *Air* (adaptación de August Wilhelmj de la suite BWV 1068), interpretado por Air Force Strings de la United States Air Force Band, dirección Keith H. Bland. Grabación de 2000, OGG, 3:03, conjunto de cuerdas (7 primeros violines, 5 segundos violines, 4 violas, 3 cellos, contrabajo y acordeón). La ficha de Wikimedia Commons identifica la interpretación como obra del gobierno federal de EE. UU. y la marca como dominio público. Enlace: https://commons.wikimedia.org/wiki/File:Air.ogg. Es la opción más cercana a un acompañamiento orquestal continuo y poco intrusivo, aunque la melodía sigue siendo reconocible.
- Alternativa de cámara: Bach, *Concierto para clave en Mi mayor*, BWV 1053, II. Siciliano. Advent Chamber Orchestra con Matthew Ganong (clave), Jacques Israelievitch (violín) y Stephen Balderston (cello); OGG, 4:56, CC BY-SA 2.0. Ritmo siciliano balanceado, movimiento lento y acompañamiento de cuerdas; candidato adecuado para fondo cálido. Enlace: https://commons.wikimedia.org/wiki/File:Bach_Emaj_Harpsichord_Concerto_-_2._Siciliano.ogg.
- Alternativa con órgano y orquesta: Händel, *Concierto para órgano y orquesta Op. 7 n.º 1*, HWV 306, movimientos I–II Andante en un archivo OGA de 8:01; Advent Chamber Orchestra con David Schrader (órgano), CC BY-SA 2.0. La ficha identifica tonalidad Si bemol mayor. Es una textura de órgano y conjunto, más sostenida que una pieza de solista virtuoso; escuchar para comprobar que el órgano no resulte demasiado prominente. Enlace: https://commons.wikimedia.org/wiki/File:Handel_-_Concerto_for_Organ_Op._7_No._1_HWV_306_-_1._Andante,_2._Andante.oga.
- Opción adicional de comparación: Bach, *Air on the G String*, interpretación de 1920 de Joel Belov (violín) con Robert Gayler (piano), OGG, 4:20, marcada dominio público en Commons. Es una grabación histórica de solo violín y piano, no conjunto orquestal; se incluye como opción íntima y discreta, no como primera elección. Enlace: https://commons.wikimedia.org/wiki/File:Air_(Bach).ogg.
- No priorizar: Händel, *Arrival of the Queen of Sheba* (demasiado activo/ceremonial para el nuevo criterio); Telemann Presto/Allegro y Bach Brandenburg Allegro (más protagonistas); Dvořák *Larghetto* (carácter romántico más intenso).
- Licencias: Bach *Air* (Air Force Strings) y la grabación histórica de violín/piano aparecen como dominio público en Commons; la Siciliana y el concierto de órgano están bajo CC BY-SA 2.0, que exige atribución, enlace a licencia e indicar cambios, y ShareAlike en adaptaciones. Verificar jurisdicción y atribución exacta antes de empaquetar.
- Archivos funcionales modificados: ninguno. README actualizado únicamente como bitácora de búsqueda.
- Estado: **[PENDIENTE: escuchar y seleccionar; después descargar e integrar el audio aprobado con su atribución/licencia y validar reproducción en Android]**.


## 06-12-2026 — Ampliación de música clásica para estudio y concentración
- Solicitud: ampliar la búsqueda más allá del Barroco, pensando en música clásica instrumental que acompañe lectura, estudio y uso de Lang. Priorizar melodías poco invasivas, dinámica estable, tempo lento/moderado y ausencia de cambios bruscos. Mantener descarga y licencia verificable; no descargar ni integrar hasta selección expresa.
- Candidata principal: Erik Satie, *Gymnopédie n.º 1*, interpretación de Robin Alciatore/Musopen, OGG, 3:04. La ficha Commons declara la grabación en dominio público mundial y permite uso para cualquier propósito; solicita atribución de cortesía a Musopen. Es una opción minimalista, lenta y de baja densidad musical, muy adecuada para probar como fondo. https://commons.wikimedia.org/wiki/File:Erik_Satie_-_gymnopedies_-_la_1_ere._lent_et_douloureux.ogg.
- Alternativa de piano con licencia CC0: Erik Satie, *Gymnopédie n.º 1*, interpretación de Teknopazzo, OGG FLAC, 3:25. La ficha declara CC0 1.0 para la grabación. Timbre de piano solo, fraseo lento y repetitivo. https://commons.wikimedia.org/wiki/File:Gymnopedie_No._1..ogg.
- Alternativa de piano más libre y modal: Erik Satie, *Gnossienne n.º 1*, interpretación de La Pianista, OGG, 3:38. La composición es dominio público; la grabación está bajo CC BY-SA 3.0, con atribución y ShareAlike para adaptaciones. Su armonía menos predecible puede llamar algo más la atención que la Gymnopédie. https://commons.wikimedia.org/wiki/File:Satie_-_Gnossienne_1.ogg.
- Alternativa impresionista: Claude Debussy, *Rêverie*, piano, OGG, 4:52. Wikimedia Commons marca el fonograma con Public Domain Mark 1.0; sin embargo, la ficha indica fuente desconocida. Adecuación musical alta por su carácter fluido, pero prioridad legal inferior hasta aclarar procedencia de la grabación. https://commons.wikimedia.org/wiki/File:Reverie.ogg.
- Alternativa de cámara/timbre grave: J. S. Bach, *Suite para violonchelo n.º 1*, BWV 1007, I. Prélude, interpretación de Chris/Fopseh, OGG, 2:35, CC0 1.0. Grabación moderna de cello solo, acústica y con patrón continuo; puede ser más perceptible por la línea melódica, pero aporta variedad frente al piano. https://commons.wikimedia.org/wiki/File:Bach_Cello_Suite_1_Prelude_(BWV_1007)_Played_by_Chris.ogg.
- Alternativa clásica de piano equilibrada: W. A. Mozart, *Sonata para piano n.º 12 en Fa mayor*, K. 332, II. Adagio, interpretación de Bernd Krueger, OGG, 4:27, CC BY-SA 3.0 Alemania. Es más tonal y formal que Satie; melodía más definida, por lo que conviene evaluar si distrae. Atribuir a Bernd Krueger, enlazar la licencia e indicar cambios; ShareAlike si se adapta. https://commons.wikimedia.org/wiki/File:Mozart_-_Piano_Sonata_No._12_in_F_major_-_II._Adagio.ogg.
- Alternativa romántica para comparación, no primera elección: Frédéric Chopin, *Nocturno en Mi bemol mayor*, Op. 9 n.º 2, piano, OGG, 4:00, CC0 1.0 para la grabación de Membeth. Es más expresivo y ornamentado; puede competir con lectura y pronunciación. https://commons.wikimedia.org/wiki/File:Chopin.Nocturne.Es-Dur.opus.9.2.ogg.
- Otra opción romántica de mayor duración: Chopin, *Nocturno en Si mayor*, Op. 62 n.º 1, Olga Gurevich, OGA, 6:20, CC0 1.0. No priorizar frente a Satie por su fraseo expresivo y mayor protagonismo. https://commons.wikimedia.org/wiki/File:Frederic_Chopin_-_nocturne_no._1_in_b_major,_op._62.oga.
- Orden sugerido de escucha para función de estudio: Satie *Gymnopédie n.º 1* (Alciatore/Musopen) → Satie *Gymnopédie n.º 1* (Teknopazzo) → Bach cello *Prélude* → Mozart *Adagio* → Debussy *Rêverie*. Chopin y *Gnossienne* quedan como comparaciones de mayor expresividad/variación.
- Criterio de selección para Lang: comprobar en escucha real si el audio permanece en segundo plano a volumen bajo, sin reclamar atención durante lectura o pronunciación. La licencia de la composición no sustituye la de la grabación; conservar la ficha y atribución de cada fonograma. No se descargó ni integró ningún archivo.
- Archivos funcionales modificados: ninguno. README actualizado únicamente como bitácora de investigación.
- Estado: **[PENDIENTE: escuchar y seleccionar; después verificar atribución/licencia final, descargar e integrar solo el audio aprobado y validar reproducción en Android]**.


## 06-12-2026 — Nuevas opciones clásicas para estudio
- Gabriel Fauré, *Berceuse*, Op. 56 n.º 1: https://commons.wikimedia.org/wiki/File:Berceuse_by_Gabriel_Faur%C3%A9_op56_no1.ogg
- Franz Liszt, *Consolation n.º 3*: https://commons.wikimedia.org/wiki/File:Franz_Liszt_-_Consolation_No._3,_Lento_placido.ogg
- Ludwig van Beethoven, Sonata para piano n.º 8, II. Adagio cantabile: https://commons.wikimedia.org/wiki/File:Beethoven_-_Path%C3%A9tique_-_2e_mouvement_adagio_cantabile.ogg
- Tomaso Albinoni, Concierto para dos oboes en Fa mayor, Op. 9 n.º 3, II. Adagio: https://commons.wikimedia.org/wiki/File:Albinoni_-_Concerto_for_2_Oboes_in_F_Major,_op._9_No._3_-_2._Adagio.ogg

## 06-12-2026 — Nuevas opciones clásicas para acompañamiento
- Solicitud: buscar más grabaciones clásicas descargables en Wikimedia Commons, evitando repetir las opciones ya listadas y manteniendo preferencia por interpretaciones acústicas discretas.
- Joseph Haydn, Cuarteto de cuerda en Re mayor, Op. 64 n.º 5 «La alondra», II. Adagio cantabile. Musopen String Quartet, OGG, 4:52; la ficha identifica Public Domain Mark aplicado por el titular de derechos. https://commons.wikimedia.org/wiki/File:Haydn_StringQuartetInDMajorOp.64_JosephHaydn-StringQuartetInDOp.645H363Lark-02-AdagioCantabile.ogg
- Roman Hoffstetter, Cuarteto de cuerda en Fa mayor, Op. 3 n.º 5, II. Andante cantabile («Serenata»; tradicionalmente atribuido a Haydn). OGG, 4:17, CC0 1.0. https://commons.wikimedia.org/wiki/File:2-06Ii.AndanteCantabile.ogg
- Ludwig van Beethoven, Sonata para piano n.º 28 en La mayor, Op. 101, III. Langsam und sehnsuchtsvoll (Adagio). Daniel Veesey, OGG, 3:49; la ficha incluye autorización VRT que declara la grabación libre para cualquier propósito. La ficha recomienda usar el archivo conjunto de movimientos III–IV para evitar el corte musical entre ambos. https://commons.wikimedia.org/wiki/File:Beethoven_-_Piano_Sonata_No._28_in_A_Major,_Op._101_-_III._Langsam_und_sehnsuchtsvoll.ogg
- Alexander Borodin, Cuarteto de cuerda n.º 1 en La mayor, II. Andante con moto. Musopen String Quartet, FLAC, 8:38; grabación y composición declaradas de dominio público. Archivo FLAC de alta calidad, con transcodificación MP3 disponible en Commons. https://commons.wikimedia.org/wiki/File:Borodin_-_String_Quartet_No._1_in_A_major_-_II._Andante_con_moto_(Musopen_String_Quartet).flac
- Archivos funcionales modificados: ninguno; no se descargó ni integró audio.
- Estado: **[PENDIENTE: escuchar y seleccionar]**.


## 06-12-2026 — Más alternativas clásicas acústicas para acompañamiento
- Solicitud: continuar ampliando las opciones en Wikimedia Commons, sin repetir candidatos anteriores y manteniendo grabaciones descargables con licencia reutilizable.
- Wolfgang Amadeus Mozart, Cuarteto para flauta n.º 1 en Re mayor, K. 285, II. Adagio. Felix Skowronek y Philadelphia Quartet; OGG, 2:29, CC BY-SA 2.0. https://commons.wikimedia.org/wiki/File:Wolfgang_Amadeus_Mozart_-_Flute_Quartet_No._1_in_D_Major_-_2._Adagio.ogg
- Antonio Vivaldi, Concierto para oboe y orquesta en Do mayor, F. VII n.º 6, II. Andante. Advent Chamber Orchestra con Edino Biaggi (oboe); OGG, 3:23, CC BY-SA 2.0. https://commons.wikimedia.org/wiki/File:Vivaldi_-_Concerto_for_Oboe_and_Orchestra_in_C_major_F7-6_-_2._Andante.ogg
- Johann Sebastian Bach, Concierto italiano en Fa mayor, BWV 971, II. Andante. Martha Goldstein (clave); OGG, 5:30, Open Audio License intercambiable con CC BY-SA 2.0. https://commons.wikimedia.org/wiki/File:Johann_Sebastian_Bach_-_Italian_Concerto_-_F_Major_-_Andante.ogg
- Robert Schumann, Andante y variaciones, variaciones 6–10. Neal y Nancy O'Doan (dos pianos), Carter Enyeart y Toby Saks (cellos), Christopher Leuba (corno); OGG, 6:21, Open Audio License intercambiable con CC BY-SA 2.0. https://commons.wikimedia.org/wiki/File:Robert_Schumann_-_Andante_and_Variations_-_Variations_06-10.ogg
- Nota de selección: Mozart y Vivaldi aportan música de cámara con melodía de flauta/oboe; Bach es clave solo y Schumann combina piano, cello y corno. Conviene escuchar a volumen bajo para decidir cuáles quedan realmente en segundo plano.
- Archivos funcionales modificados: ninguno; no se descargó ni integró audio.
- Estado: **[PENDIENTE: escuchar y seleccionar]**.


## 06-12-2026 — Playlist clásica de fondo
- Solicitud: incorporar Hoffstetter (tradicionalmente atribuido a Haydn), Cuarteto Op. 3 n.º 5, II. Andante cantabile, antes de Bach — Air on the G String, y reproducir ambas pistas en loop.
- Orden implementado: Hoffstetter → Bach → Hoffstetter (loop de playlist completa). El reproductor cambia de pista al evento `ended`, conserva el interruptor Música y el volumen general, y mantiene independiente la Lectura TTS.
- Fuente/licencia: [Wikimedia Commons — 2-06Ii.AndanteCantabile.ogg](https://commons.wikimedia.org/wiki/File:2-06Ii.AndanteCantabile.ogg), CC0 1.0. La ficha aclara que la obra es de Roman Hoffstetter, tradicionalmente atribuida a Haydn. Se importa su transcodificación MP3 mediante GitHub Actions a `audio/haydn-op-3-no-5-ii-andante-cantabile.mp3`.
- Archivos modificados: `src/core/background-audio.js`, `src/app.js`, `index.html`, `tests/core/background-audio.test.js`, `tests/browser/e2e.js`, `.github/workflows/import-drive-audio.yml`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Render: el deploy se realiza desde `feature/mobile-bottom-navigation`; no se requieren nuevas variables de entorno, dependencias ni cambios de comandos build/start.
- MP3 incorporado en GitHub: `audio/haydn-op-3-no-5-ii-andante-cantabile.mp3` (6.82 MB); importación automatizada desde Wikimedia Commons finalizada correctamente. La pista Bach existente se conserva.
- Validación: `npm run check` y `npm test` aprobados en commit `86f89e8a1c7297b41db6051d91c1da0d8f3797f6`. Browser E2E falló por una interacción de prueba con el diálogo de audio; se corrigió para usar el evento de apertura sin interceptación del modal y se está reejecutando en commit `6c3863829d395f19fcbc95a8816b8779173fc367`.
- Render Preview: la versión funcional con playlist y ambos MP3 está LIVE en deploy `dep-dcaeksthsj3c738c25mg` (commit `c2911ff4a41d60383f03a5e626b295a155ed35df`). El commit posterior modifica solo la prueba E2E.
- Estado: **[PENDIENTE: confirmar Browser E2E y realizar prueba auditiva humana en Android; no se requieren cambios de variables de entorno, dependencias ni comandos build/start]**.

## 06-12-2026 — Volumen de música y continuidad del TTS en iPhone

- Checkpoint fijado por autorización antes de los cambios: `checkpoint/classical-playlist-2026-12-06`, creado desde el estado funcional con la playlist Hoffstetter → Bach en loop.
- Solicitud: reducir la música ambiental respecto del TTS y corregir la interrupción de la música al aplicar TTS en iPhone.
- Implementación: volumen inicial de música 8% y TTS 90%, con preferencias independientes. El control de volumen se denomina «Volumen de música» y solo afecta la playlist. Se usa una clave versionada nueva para aplicar el nivel reducido también a usuarios existentes.
- En Safari/iOS y otros navegadores, la música se pausa durante la locución y se reanuda al terminar; en secuencias permanece pausada hasta el final y conserva la pista actual. No se reanuda si estaba apagada.
- Archivos modificados: `src/core/background-audio.js`, `src/core/speech.js`, `src/app.js`, `index.html`, `tests/core/background-audio.test.js`, `tests/core/speech.test.js`, `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Tests unitarios y `npm run check`: aprobados en [47611736217](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47611736217). Browser E2E [47611736189](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47611736189) sigue en ejecución al actualizar esta bitácora.
- Render: el código de audio está LIVE en deploy `dep-dcaes3b76o4s73al1meg` (commit `c156e7073ddc985a83a69b0a0262c3a342b55bac`); el deploy de sincronización documental `dep-dcaesbsvvgqs73cn6o20` está en build.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- **Estado: [PENDIENTE: Browser E2E, sincronización documental final en Render y prueba real en Safari de iPhone para confirmar reanudación de audio].**

## 06-12-2026 — Música continua durante TTS

- Solicitud: la música ambiental no debe detenerse al reproducir TTS.
- Corrección: se eliminó la pausa/reanudación automática de música vinculada al inicio/final de TTS, incluidos los callbacks y métodos auxiliares. La música mantiene su reproducción y pista mientras el TTS habla; los volúmenes siguen independientes (música 8%, TTS 90%).
- Archivos: `src/app.js`, `src/core/background-audio.js`, `src/core/speech.js`, `tests/core/background-audio.test.js`, `tests/core/speech.test.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Tests y `npm run check`: aprobados [47613310171](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47613310171) para el código funcional. Browser E2E [47613310193](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47613310193) sigue en ejecución.
- Render: código funcional LIVE en deploy `dep-dcaf5815gl4c73bff2f0`; el deploy documental `dep-dcaf5jcec2ms73ablvs0` está en build.
- No requiere cambios de variables de entorno, dependencias ni comandos build/start.
- **Estado: [PENDIENTE: Browser E2E, deploy documental LIVE y prueba simultánea en Safari de iPhone].**


## 06-12-2026 — Contraste de filas alternas en tablas de ejemplos
- Checkpoint fijado por autorización del usuario: checkpoint/examples-row-contrast-2026-12-06, respaldo del estado previo a esta corrección (commit 77accf5b5d814adbcfb94783f46e0fbdd2866ad9).
- Solicitud: diferenciar claramente las filas alternas de ejemplos del fondo general en ambas paletas.
- Corrección: Por defecto usa #E2ECF6 frente al fondo #F3F6FA; Verde usa #DCECE7 frente al fondo #EAF3F0. Las filas intermedias permanecen blancas. El cambio se limita a tablas de ejemplos normales y de adjetivos; no modifica tablas de referencia ni terminaciones.
- Archivos modificados: src/theory-polish.css, tests/browser/e2e.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md, PROJECT_STATUS.md y README.md.
- Validación: CI y Browser E2E pendientes; Render Preview pendiente de sincronización; revisión visual humana de ambas paletas en Android pendiente.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: CI/E2E, Render LIVE y revisión visual humana]**.


## 06-12-2026 — Correcciones de Safari: audio continuo, pronunciación y barra inferior
- Checkpoint fijado por autorización antes de los cambios: `checkpoint/safari-audio-tts-nav-2026-12-06`.
- Solicitud: corregir en Safari la detención de música durante TTS, la voz italiana demasiado rápida/robótica y la distribución de SVG en la barra inferior.
- Implementación: se configura `navigator.audioSession.type = "playback"` cuando el navegador expone AudioSession; se agregan reintentos limitados para recuperar la música si Safari pausa el elemento mientras la página sigue visible y Música continúa ON. La suspensión por cambio de pestaña/cierre cancela esos reintentos. Safari iOS usa velocidad TTS 0.84 y tono neutro; Chrome conserva velocidad 1. Se priorizan voces italianas mejoradas cuando el sistema las ofrece. Los iconos de navegación usan cajas de 32 px y SVG explícitos de 26 px.
- Pruebas añadidas: configuración de AudioSession, recuperación de interrupciones y suspensión, velocidad diferenciada Safari/Chrome, selección de voz mejorada y geometría de barra inferior.
- Archivos modificados: `src/core/audio-session.js`, `src/core/background-audio.js`, `src/core/speech.js`, `src/app.js`, `src/styles.css`, `tests/core/audio-session.test.js`, `tests/core/background-audio.test.js`, `tests/core/speech.test.js`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Tests y `npm run check`: aprobados en [47672019156](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47672019156). Browser E2E [47672019234](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47672019234) aún en ejecución al registrar esta entrada.
- Render Preview: auto-deploy de la rama funcional; los commits de código/documentación están en cola/actualización. Confirmar deploy LIVE del HEAD final antes de considerar la iteración cerrada.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Prueba real de Safari en iPhone pendiente: confirmar mezcla continua de música y TTS, inteligibilidad/naturalidad de la voz y distribución visual de iconos.
- Estado: **[PENDIENTE: Browser E2E, Render LIVE y prueba humana en Safari iPhone]**.


## 06-12-2026 — Pronunciación TTS completa en Safari iOS
- Incidencia reportada: al pronunciar TTS, la música se reanudaba durante la locución y cortaba la pronunciación.
- Corrección: Safari iOS pausa la música antes de invocar Web Speech y la reanuda solo cuando termina la frase o la secuencia completa. La recuperación automática queda bloqueada durante TTS; se conserva la pista, el volumen y la preferencia Música. Chrome mantiene la reproducción simultánea.
- Se mantiene el estado TTS activo durante todos los segmentos de una secuencia; solo se marca como terminado al concluir el último. Los callbacks obsoletos no reanudan música. Una interacción real del usuario puede volver a iniciar la música después de salir de la página.
- Archivos de código: `src/core/background-audio.js`, `src/core/speech.js`, `src/app.js`. Pruebas: `tests/core/background-audio.test.js`, `tests/core/speech.test.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación: `npm run check` y `npm test` aprobados en [47672825464](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47672825464). Browser E2E [47672825396](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47672825396) sigue en ejecución al registrar esta bitácora.
- Render Preview: código funcional LIVE en deploy `dep-dcaoocsipgvc73al3vc0`, commit `8f6e9afc87f2c59c7fcbe197fda03e8418152090`. La sincronización documental está en curso.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Prueba física de Safari en iPhone pendiente: confirmar que la pronunciación completa termina antes de reanudar la música.
- Estado: **[PENDIENTE: Browser E2E, sincronización documental Render y prueba real de Safari iPhone]**.


## 10-12-2026 — Evaluación de migración web a aplicación
- Solicitud: evaluar si conviene cambiar el formato de web a app y si eso solucionaría la inestabilidad de audio/TTS en iPhone Safari.
- Diagnóstico del estado actual: la interfaz es web mobile-first servida por Node; la pronunciación depende de `SpeechSynthesisUtterance` / `speechSynthesis` del navegador y la música de un elemento HTML `audio`. El ajuste `navigator.audioSession` es solo una capacidad web opcional; no equivale a gestionar directamente la sesión nativa de iOS.
- Conclusión: instalar como PWA o empaquetar sin cambiar audio no garantiza ninguna mejora, porque Capacitor utiliza WKWebView en iOS. La vía recomendada para evaluar es una app híbrida que conserve la interfaz y añada un plugin nativo iOS para voz/audio (`AVSpeechSynthesizer` + `AVAudioSession`), manteniendo la implementación web como fallback. Reescribir toda la app nativamente no está justificado en esta etapa.
- Base técnica: documentación oficial de Capacitor/WKWebView y Apple AVSpeechSynthesizer/AVAudioSession. La API nativa permite controlar la cola TTS, velocidad/voz, sesión y opciones de mezcla; no es una garantía hasta probar el prototipo en iPhone real.
- No se modificó código ni configuración: esta entrada registra una evaluación, no una autorización para iniciar la migración.
- Próximo paso propuesto: prototipo vertical aislado de audio nativo en iOS y prueba humana de música + pronunciación; comparar con la web actual antes de migrar el resto.
- Render no requiere cambios por esta evaluación. La migración iOS futura sí requeriría Xcode/macOS para compilar y firmar; no se puede completar ni publicar una app iOS desde el despliegue web actual de Render.
- Estado: **[PENDIENTE: aprobación del usuario para prototipo nativo de audio; no iniciar migración integral]**.


## 10-12-2026 — Alternativa TTS web sin Mac

- Solicitud: evaluar una solución al corte de pronunciación en Safari/iPhone sin acceso temporal a Mac y sin migrar todavía la aplicación web.
- Diagnóstico: el TTS actual depende de `speechSynthesis` / `SpeechSynthesisUtterance`; el controlador también coordina la música de fondo. Los ajustes de velocidad, selección de voz y `navigator.audioSession` no eliminan la dependencia del motor Web Speech de cada navegador.
- Alternativa prioritaria para evaluar: un único proveedor TTS centralizado desde el backend, con voces separadas por locale (español e italiano), salida MP3 y reproducción mediante un único controlador/elemento `audio` en el frontend. Para consignas mixtas, generar los segmentos en orden y entregarlos como un solo archivo concatenado cuando el proveedor no admita cambio de idioma dentro de una misma solicitud; la pronunciación individual del fragmento subrayado se solicita como clip independiente. Añadir caché por texto, locale, voz y parámetros para evitar regeneraciones.
- Mantener la interfaz web, Render y GitHub. El backend protege la credencial del proveedor. No se requiere Mac para implementar el endpoint, generar clips ni probar la versión web desde el propio iPhone; Mac/Xcode solo sería necesario si posteriormente se decide compilar una app iOS nativa.
- No asumir que cambiar a MP3 resuelve automáticamente la mezcla simultánea con música: primero probar Safari con TTS MP3 y música pausada durante la locución, reanudándola solo al evento `ended`. Si el audio sigue cortándose, evaluar un único flujo de audio mezclado como alternativa separada.
- Mantener `speechSynthesis` solo como fallback explícito, no alternarlo silenciosamente con el proveedor central durante una misma locución. Comparar proveedores por calidad de italiano/español, naturalidad, latencia, límites y costo antes de seleccionar uno.
- Archivos modificados: únicamente `README.md` (registro de investigación; no se modifica código ni despliegue).
- Estado: **[PENDIENTE: elegir proveedor TTS y aprobar prototipo web MP3; no hay cambios de código ni despliegue en esta iteración]**.


## 11-12-2026 — Selección preliminar del motor TTS web

- Solicitud: continuar la evaluación de proveedores y decidir la ruta que permita resolver los cortes de Safari sin Mac y sin migrar la interfaz web.
- Alcance real de voz: la aplicación activa enseña italiano (it-IT) con instrucciones en español (es-CL); el TTS de Teoría se aplica al texto italiano. No se necesita sintetizar dos idiomas para cada locución, ni mantener dos proveedores.
- Decisión técnica preliminar: Azure Speech F0 como primer prototipo remoto, con una única voz italiana Neural estándar (it-IT-IsabellaNeural o it-IT-ElsaNeural, a comparar). La cuota F0 publicada es 500.000 caracteres/mes para Neural TTS. La credencial se guardará exclusivamente en Render como variable secreta; nunca en frontend/GitHub. Antes de activar el servicio, verificar en el portal Azure que el recurso sea F0 y que no se haya seleccionado una modalidad facturable. No elevar automáticamente de tier ni habilitar un fallback de pago.
- Razón: permite probar la arquitectura MP3 con buena cobertura italiana sin desplegar un modelo pesado en el servicio Node actual. El endpoint puede implementarse con fetch nativo de Node; no requiere dependencia npm adicional ni Mac. El servidor actual ya tiene MIME audio/mpeg, carga de variables de entorno y control de rutas, por lo que la integración encaja en la arquitectura existente.
- Alternativa de coste variable cero: Piper autoalojado. No se recomienda desplegarlo aún en el servicio Render Free: el servicio duerme tras 15 minutos sin tráfico y el primer acceso debe arrancar el servicio; además, el motor/modelos agregan consumo de memoria/CPU. La licencia de Piper es GPL-3.0-or-later y cada modelo tiene licencia independiente. La lista oficial de voces aptas para uso comercial incluye it_IT-serena (CC BY 4.0) y es_ES-davefx (CC0); verificar la tarjeta del modelo exacto y atribución antes de redistribuirlo.
- Google TTS y Amazon Polly no se seleccionan para el primer piloto: ambos exigen controlar cuidadosamente la facturación/condiciones temporales de la cuota gratuita. Azure F0 tampoco debe tratarse como garantía de gratuidad ilimitada: tiene límite mensual y requiere revisar el tier del recurso.
- Diseño del prototipo: endpoint POST /api/tts con texto acotado y locale fijo it-IT; devuelve MP3. Cliente usa un único elemento/controlador de voz, serializa las locuciones y pausa la música durante TTS en Safari; reanuda solo al evento ended del clip o secuencia. Añadir caché por texto+voz+configuración, límites de longitud, rate limit y errores sin exponer credenciales. Web Speech queda como fallback manual/explicitamente separado, nunca mezcla dos motores en la misma locución.
- No se modifica código ni se configura Render en esta iteración: la creación del recurso Azure y la incorporación de la clave requieren una acción/autorización de cuenta del usuario. No se puede probar audio real sin credenciales ni comparar la naturalidad de Isabella/Elsa en la voz final.
- Archivos modificados: únicamente README.md.
- Render: servicio Langapp sigue en rama feature/mobile-bottom-navigation, plan Free, build npm install, start npm start; sin cambios de variables, dependencias o comandos.
- Estado: **[PENDIENTE: crear recurso Azure Speech F0 y facilitar/configurar AZURE_SPEECH_KEY + AZURE_SPEECH_REGION para implementar y validar el prototipo; no se han hecho cambios funcionales]**.

## 11-12-2026 — Edge TTS MP3 integrado en la rama funcional

- Se aparca Azure Speech: no requiere crear recursos, validar cuentas ni gestionar claves. Piper tampoco se instala.
- Motor predeterminado: `node-edge-tts` 1.2.12 (paquete MIT), integrado en el backend Node. Usa el servicio online de Microsoft Edge TTS mediante un protocolo no oficial; no tiene SLA ni garantía de continuidad. El texto enviado para sintetizar se procesa en el servicio remoto; no enviar información sensible.
- Voces habilitadas: italiano (`it-IT-IsabellaNeural` por defecto y `it-IT-ElsaNeural` alternativa) y español chileno (`es-CL-CatalinaNeural`). La Teoría activa pronuncia los segmentos italianos; el español solo se sintetiza cuando el segmento está marcado explícitamente `es-CL`.
- `POST /api/tts` devuelve MP3 (`audio/mpeg`), con máximo de 4.000 caracteres, 8 MB por respuesta, timeout de 15 segundos y 30 solicitudes por 10 minutos. Los errores del proveedor no exponen detalles internos.
- Frontend: Edge MP3 es el motor inicial; un único elemento de audio reproduce los segmentos en orden, permite pausa/reanudación/cancelación y entrega progreso aproximado para lectura larga. El motor elegido se persiste. «Voz del dispositivo» mantiene Web Speech como fallback manual, sin cambio silencioso.
- En Safari iOS se intenta desbloquear el elemento MP3 durante el primer gesto; Música se pausa durante la locución y se reanuda al terminar. Chrome puede mezclar ambos audios. La reproducción real en dispositivos todavía debe comprobarse.
- CI: `npm ci`, `npm run check` y `npm test` aprobados en el commit `8ccfd4867f03561057d3f55225fe69508b5de33e`. Browser E2E está reejecutándose tras alinear las expectativas de filas alternas con los colores actuales del CSS.
- Render Preview `Langapp`: despliegue LIVE. No se añadieron variables de entorno ni servicios; Render instala la nueva dependencia con `npm install`, y los comandos build/start existentes no cambian.

**Archivos modificados:** `package.json`, `package-lock.json`, `server/tts-provider.js`, `server/index.js`, `src/core/remote-speech.js` (nuevo), `src/app.js`, `index.html`, `src/styles.css`, `tests/tts-provider.test.js`, `tests/api.test.js`, `tests/core/remote-speech.test.js` (nuevo), `tests/browser/e2e.js`, `.github/workflows/tests.yml`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md`, `README.md`.

**Estado:** [PENDIENTE: confirmar Browser E2E y realizar prueba auditiva real en Safari iPhone y Chrome Android. Las pruebas automatizadas simulan el audio; no validan disponibilidad, latencia ni calidad del servicio remoto.]


## 12-12-2026 — Checkpoint Edge TTS y prueba humana en Safari

- Checkpoint fijado por autorización del usuario: `checkpoint/edge-tts-mp3-2026-12-12`, creado desde la rama funcional `feature/mobile-bottom-navigation` antes de esta actualización documental. Conserva la integración Edge TTS MP3 y el estado previo a la siguiente corrección de audio en iPhone.
- Prueba humana reportada: macOS/Safari funciona correctamente. En iPhone/Safari se escucha tanto el TTS como la música de fondo, pero la música se pausa mientras se reproduce el TTS. La reproducción simultánea es audible, aunque la continuidad de la música aún no cumple el comportamiento esperado.
- Validación automatizada del commit de código `8ccfd4867f03561057d3f55225fe69508b5de33e`: `npm run check` + `npm test` aprobados en [48856354007](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/48856354007); Browser E2E aprobado en [48856353973](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/48856353973).
- Render Preview Langapp: LIVE en deploy `dep-dce4oam0n54c739r8n00`, commit documental anterior `396983a0e38ee7703f82b989b4460cb7dbab2f08`. Esta entrada documental activará un nuevo auto-deploy.
- Archivos modificados en esta actualización: únicamente `README.md`. La integración funcional Edge TTS permanece sin cambios.
- Próxima tarea: investigar por qué Safari de iPhone pausa la música durante el MP3 TTS y conseguir reproducción continua sin degradar la inteligibilidad de la voz; validar nuevamente en iPhone/Safari.
- Sin cambios de variables de entorno ni servicios Render. Dependencia existente `node-edge-tts`; comandos build/start sin cambios.
- **Estado: [PENDIENTE: corregir la pausa de música durante TTS en iPhone/Safari y repetir la prueba humana; macOS/Safari y CI/E2E confirmados correctos].**


## 12-12-2026 — Mezcla simultánea de Edge MP3 y música en Safari iPhone

- Causa de la pausa observada: `src/app.js` ejecutaba `backgroundAudio.pauseForSpeech()` para cualquier motor TTS en Safari iOS. No era una limitación demostrada de Edge MP3; el código aplicaba el workaround del antiguo Web Speech también al nuevo reproductor MP3.
- Corrección: se separan los estados de motor (`remote` = Edge MP3, `device` = Web Speech). Edge MP3 ya no pausa ni reanuda explícitamente la música y debe reproducirse en paralelo. Web Speech mantiene la pausa/reanudación de música en Safari por compatibilidad. Si Safari interrumpe el elemento musical por su cuenta, permanecen los reintentos limitados de recuperación mientras la página esté visible y Música siga ON.
- Nuevo módulo: `src/core/speech-audio-policy.js`. Nuevas pruebas: `tests/core/speech-audio-policy.test.js` (Edge remoto no pausa; voz del dispositivo sí conserva el workaround; otros navegadores no alteran la música). Integración: `src/app.js`.
- Documentación alineada: `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md`.
- Archivos funcionales modificados: `src/app.js`, `src/core/speech-audio-policy.js` (nuevo), `tests/core/speech-audio-policy.test.js` (nuevo). Archivos documentales: `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md`, `README.md`.
- CI del HEAD documental `0ca146b590c5cf7a14d9f370d3701472c3710c34`: Browser E2E [49012262274](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/49012262274) en ejecución; Tests [49012262289](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/49012262289) en cola al registrar esta entrada. Confirmar ambos antes de cerrar la corrección.
- Render Preview: el código de la corrección está LIVE en deploy `dep-dcepdttbedkc73c45k3g`; el despliegue del HEAD documental `dep-dcepduecq56c73eqta1g` está en build. No se requieren variables de entorno, servicios ni cambios de dependencias/build/start.
- Prueba humana: macOS/Safari funciona. iPhone/Safari aún debe confirmar Edge MP3 + música simultáneos tras esta corrección; Chrome Android también queda pendiente.
- **Estado: [PENDIENTE: confirmar CI y deploy documental LIVE; prueba real de mezcla simultánea en iPhone/Safari pendiente].**


## 14-12-2026 — Restauración al penúltimo checkpoint por incidencia persistente del encabezado

- Solicitud: verificar la restauración anterior; al persistir el error del encabezado, retroceder al penúltimo checkpoint.
- Verificación Git: la rama funcional estaba en `413c2c65c457ef9bbdab359c67aeac0fc565a579`, 33 commits por delante de `checkpoint/safari-audio-mixing-2026-12-12`.
- Restauración: `feature/mobile-bottom-navigation` se movió con actualización protegida por SHA esperado al commit `2255964581ea2a3f367cfe8c1b7b52ab48baa79d`, correspondiente a `checkpoint/safari-audio-mixing-2026-12-12`. Las ramas/checkpoints posteriores se conservaron intactos.
- Archivos funcionales: ninguno editado durante esta restauración; se recuperó íntegramente el snapshot del checkpoint. README actualizado para registrar la operación.
- Render: la rama funcional tiene auto-deploy; esta restauración puede activar un nuevo despliegue. Sin cambios intencionales de variables de entorno, dependencias ni comandos build/start.
- Validación: se verificó la referencia y el SHA de restauración en GitHub. No se ejecutó CI ni se confirmó el nuevo deploy LIVE en esta operación. El encabezado requiere revisión visual posterior.
- **Estado: [PENDIENTE: comprobar el encabezado en el snapshot restaurado y verificar CI/Render LIVE].**

## 18-12-2026 — Prerrequisitos pedagógicos y balance de unidades A1

- Solicitud: fijar checkpoint previo; eliminar o documentar cómo quitar autenticación al abrir Preview; establecer que todo verbo/concepto se aclare antes de aplicarse; equilibrar temas entre unidades sin romper la lógica de sus títulos; evaluar reutilización para otros pares de idiomas.
- Checkpoint previo fijado por autorización: checkpoint/pre-auth-curriculum-review-2026-12-18, desde el commit fcc3db694a523b88fde1b341c35942932d215532. Conserva el snapshot restaurado antes de esta intervención.
- Autenticación: código server/index.js aplica HTTP Basic Auth solo cuando existe PREVIEW_PASSWORD. La variable está configurada en Render Langapp; se indicó al usuario eliminarla en Dashboard → Langapp → Environment. No se cambió ni se eliminó desde esta intervención; al quitarla, la URL Preview será pública.
- Regla pedagógica: añadida a PRODUCT_SPEC.md. Cada concepto debe explicarse en tema anterior o al comienzo del tema actual antes de ejemplos/aplicaciones. Se reforzaron posesivos, venire, svegliarsi, artículos partitivos, números y costare.
- Reorganización en src/app.js: conteos por unidad 4 / 7 / 7 / 3 / 4 / 4 (29 temas). Familia y Profesiones pasan a Unidad 2; Rutinas y tiempo queda con siete temas ordenados por prerrequisitos; Cantidades y artículos, Comida y productos y Pedir en un café forman Unidad 4; Números cardinales y ordinales, Días y fechas, Medidas y cantidades y Precios y pagos forman Unidad 6. Unidad 5 mantiene cuatro temas y sus cuerpos pendientes.
- Renderizado de contenido aplicado habilitado para los temas nuevos de Unidades 4 y 6; se añadieron artículos partitivos, vocabulario de alimentos, fórmulas de café, números cardinales/ordinales, medidas y precios con conjugación de costare.
- Archivos modificados: src/app.js, tests/browser/e2e.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md, PROJECT_STATUS.md y README.md.
- Pruebas: npm run check + npm test aprobados para el HEAD de código/pruebas 051d5e98793ad732ba64a09049cbf739c4bfd85d. Browser E2E para ese HEAD y los cambios de currículo seguía en ejecución al actualizar este registro; no se declara aprobado hasta concluir.
- Render: Langapp auto-deploy desde feature/mobile-bottom-navigation. El código 051d5e está LIVE; los commits documentales posteriores están en actualización/cola. Sin cambios de variables, servicios, dependencias, build ni start. Encabezado restaurado pendiente de comprobación visual.
- Evaluación de reutilización: la navegación, jerarquía, renderizado, persistencia y control TTS son reutilizables; el contenido y la configuración de cada par (origen/objetivo, locales, traducciones, currículo y reglas) deben ser independientes. No se implementaron idiomas adicionales.
- Estado: [PENDIENTE: Browser E2E final, Render LIVE del HEAD documental y prueba humana en dispositivo; eliminar PREVIEW_PASSWORD requiere acción del usuario en Render].


## 18-12-2026 — Continuación: balance curricular, prerrequisitos y formateador italiano

- Continuidad: se mantiene el checkpoint previo `checkpoint/pre-auth-curriculum-review-2026-12-18` (base `fcc3db694a523b88fde1b341c35942932d215532`); no se creó otro checkpoint ni se alteró el respaldo.
- Balance A1: 29 temas distribuidos **4 / 6 / 6 / 4 / 5 / 4**. Se adelantaron los números a Unidad 4, Países e idiomas pasó a Unidad 5 y La hora a Unidad 6. El cambio conserva el orden de prerrequisitos y los títulos de unidad.
- Regla pedagógica: se conserva como criterio transversal que todo verbo, conjugación, construcción, regla o concepto se explique antes de su primera aplicación, en un tema previo o antes de los ejemplos del tema actual.
- Corrección: `formatItalianTheoryTitle` delimita palabras completas, conserva los espacios y traduce `costare` como «costar», sin confundirlo con `stare`. La comprobación E2E valida «Costare (costar) en presente».
- Archivos de esta continuación: `src/app.js`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación para código HEAD `6464f0dddfa6fad63f9d3b6cc66a7163ed5b3d23`: `npm run check` + `npm test` aprobados en [50219013939](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/50219013939). Browser E2E [50219013949](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/50219013949) permanece en ejecución al registrar esta entrada.
- Render Langapp: código `6464f0dddfa6fad63f9d3b6cc66a7163ed5b3d23` LIVE en deploy `dep-dciaml0a427s73fjgnog`; el commit documental de PROJECT_STATUS y este README activan auto-deploy. Sin cambios de dependencias, build o start.
- Autenticación: la integración no dispone de operación para borrar la variable; Render todavía la lista. Se intentó establecerla vacía. Para eliminar la clave definitivamente, borrar `PREVIEW_PASSWORD` desde Dashboard → Langapp → Environment y guardar. La Preview será pública.
- Reutilización: la jerarquía, navegación, persistencia y partes del motor de audio son compartibles; el renderizador y las reglas actuales aún contienen lógica específica del italiano. Para admitir otros pares sin duplicar la aplicación, separar configuración de origen/objetivo, locales, catálogos, contenido y reglas por par. No se habilitaron idiomas nuevos.
- Estado: **[PENDIENTE: Browser E2E final; eliminación manual de PREVIEW_PASSWORD; deploy documental LIVE; prueba humana y comprobación visual del encabezado restaurado].**


## 18-12-2026 — Registro italiano, TTS seleccionable, referencias y Unidad 5

- Checkpoint pre-intervención: `checkpoint/before-italian-tts-links-curriculum-2026-12-18` (base `cf6af2860ee47a03dcbbcaffa06353fd5367c0e0`).
- Implementación aislada en `work/italian-tts-references-curriculum-2026-12-18`; PR #10 abierto contra `feature/mobile-bottom-navigation`, sin fusionar ni desplegar.
- Registro común de idioma en `src/core/language-pair.js`; aplicación, prompts, proveedor Edge y cliente MP3 utilizan español `es-CL` e italiano `it-IT`. Se normalizan sesiones heredadas que indiquen portugués.
- Se amplió la selección TTS de texto italiano en prosa, títulos, tablas, variantes y terminaciones. Los enlaces secundarios permiten abrir los temas fuente de los prerrequisitos, también entre unidades.
- Unidad 5 completa; se explican las preposiciones articuladas y la contracción `dove + è` antes de aplicarlas. El registro curricular no deja temas pendientes.
- Archivos de implementación: `src/core/language-pair.js`, `src/app.js`, `src/core/curriculum-concordance.js`, `server/prompts.js`, `server/tts-provider.js`, `src/core/remote-speech.js`, `src/theory-polish.css`, `tests/core/language-pair.test.js`, `tests/core/curriculum-concordance.test.js`, `tests/prompts.test.js` y `tests/browser/e2e.js`; documentación: README, PRODUCT_SPEC, PROJECT_STATUS y HUMAN_TEST_PLAN.
- Validaciones: `npm run check` y `npm test` aprobados (run 50265444267); Browser E2E aprobado (run 50265444246).
- Render permanece en el deploy anterior; no se ha realizado despliegue ni se han añadido servicios, costes, dependencias o variables de entorno.
- Estado: [COMPLETADO: implementación y validación automatizada]. [PENDIENTE: prueba humana en dispositivo y autorización para fusionar/desplegar].


## 18-12-2026 — Integración y despliegue de italiano/TTS/currículo
- PR #10 fusionado en `feature/mobile-bottom-navigation` mediante squash; commit `da96872e82e0871601916a13f8fc5363d81fc403`.
- Render Preview LIVE: deploy `dep-dcigcm3tqb8s73ebf1hg` para el mismo commit. Build exitoso; proceso `npm start` escuchando en `0.0.0.0:10000`; Render confirmó «Your service is live».
- Validaciones de código: `npm run check`, `npm test` y Browser E2E aprobados antes de la fusión; el último Browser E2E también terminó correctamente en el HEAD `12901733e54cd47f81c65b0aa080b2af1d6d1ec9`.
- Sin cambios de infraestructura, variables, dependencias ni comandos. Prueba humana de TTS, navegación y presentación móvil pendiente.
- Estado: [COMPLETADO: PR integrado y versión LIVE en Render] [PENDIENTE: prueba humana en Android/iPhone].
