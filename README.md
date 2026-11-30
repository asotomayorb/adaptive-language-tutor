# Adaptive Language Tutor

Aplicación móvil-first para aprender italiano desde el español mediante teoría contextual y seguimiento del aprendizaje.

> **Punto de entrada operativo para personas y agentes IA.** Este README define cómo orientarse en el repositorio y qué documentación consultar. La especificación funcional completa está en [PRODUCT_SPEC.md](PRODUCT_SPEC.md); el estado técnico comprobado está en [PROJECT_STATUS.md](PROJECT_STATUS.md); las pruebas manuales pendientes están en [HUMAN_TEST_PLAN.md](HUMAN_TEST_PLAN.md).

## 1. Lectura rápida según la tarea

| Tipo de tarea | Lectura requerida |
|---|---|
| Cualquier cambio | README + rama/HEAD real |
| UI, navegación, estilos o audio | PRODUCT_SPEC.md: secciones 2, 3, 4 y 6; PROJECT_STATUS.md; pruebas relacionadas |
| Teoría, gramática, vocabulario o ejemplos | PRODUCT_SPEC.md: secciones 4 y 5; revisar contenido/código afectado |
| Estadísticas | PRODUCT_SPEC.md: sección 7; revisar persistencia y pruebas |
| Ruta o Entrenamiento | PRODUCT_SPEC.md: sección 8; comprobar primero el estado real del módulo |
| Backend, arquitectura, seguridad o despliegue | PROJECT_STATUS.md, package.json y archivos técnicos afectados |
| Validación visual o prueba humana | HUMAN_TEST_PLAN.md y estado LIVE de Render |
| Checkpoint o recuperación | Rama recovery/intermediate-theory-content; comparar commits/diff antes de recuperar |

**Regla de lectura:** no releer todos los documentos por defecto. Consultar las secciones necesarias y ampliar el alcance solo si aparecen dependencias o contradicciones. PROJECT_STATUS.md contiene el estado operativo y las decisiones de auditoría vigentes; consultar sus secciones relevantes y contrastarlas con el HEAD real. Confirmar siempre la realidad contra HEAD, pruebas y estado LIVE, porque una entrada antigua puede estar desactualizada.

## 2. Alcance funcional vigente

- Idioma de origen: español (`es-CL`). Idioma objetivo: italiano (`it-IT`), único idioma disponible.
- Unidades 1, 2 y 3 mantienen contenido desarrollado y validado; las tres siguen una estructura editorial y visual común.
- Unidades 4–6 conservan títulos y jerarquía, con cuerpos vacíos hasta su desarrollo.
- Las versiones anteriores de otros idiomas y sus catálogos se retiran. Si se decide incorporar otra lengua, se reconstruirá replicando el modelo italiano.
- Ruta, Entrenamiento y tutor IA permanecen en espera. Se conserva su infraestructura solo cuando sea dependencia útil de una futura reactivación, siempre con español como origen e italiano como destino.

## 3. Estado y entorno de trabajo

- Repositorio: https://github.com/asotomayorb/adaptive-language-tutor
- Rama activa de desarrollo: feature/mobile-bottom-navigation.
- Rama de checkpoints que debe conservarse: [recovery/intermediate-theory-content](https://github.com/asotomayorb/adaptive-language-tutor/tree/recovery/intermediate-theory-content). No es rama de desarrollo ni fuente directa de Render.
- Preview Render: https://adaptive-language-tutor-preview-5b3d.onrender.com/
- Servicio Render: adaptive-language-tutor-preview-5b3d, workspace confirmado **My Workspace** (`tea-dbus0u5g1s2s73coteeg`). Verificar el deploy LIVE y su commit antes de afirmar que el preview contiene un cambio.
- El proyecto original de Replit permanece intacto; no modificarlo ni sincronizarlo sin autorización expresa.
- El estado técnico, commits, pruebas y pendientes verificados están en [PROJECT_STATUS.md](PROJECT_STATUS.md).
- Las comprobaciones manuales pendientes están en [HUMAN_TEST_PLAN.md](HUMAN_TEST_PLAN.md).
- Las reglas funcionales y de producto están en [PRODUCT_SPEC.md](PRODUCT_SPEC.md).
- La aprobación visual/funcional de Teoría en Unidades 1 y 2 es un checkpoint de producto; no implica que otros módulos estén terminados ni que futuras modificaciones estén aprobadas.

## 4. Mapa de la especificación

| Sección de PRODUCT_SPEC.md | Contenido |
|---|---|
| 2 | Alcance, navegación y controles globales |
| 3 | Idioma y audio |
| 4 | Teoría: jerarquía y navegación |
| 5 | Teoría: reglas editoriales, contenido, tablas y ejemplos |
| 6 | Estética general |
| 7 | Estadísticas |
| 8 | Requisitos conservados para Ruta y Entrenamiento |
| 9 | Privacidad de contenido y derechos |
| 12 | Registro breve de decisiones vigentes |

## 5. Arquitectura y comandos

- Frontend: index.html, src/app.js, src/styles.css.
- Backend/API: server/index.js; adaptadores IA: server/provider.js; prompts/esquemas: server/prompts.js.
- Cliente IA: src/core/tutor-client.js; pedagogía, audio y progreso local: src/core/. La teoría italiana vigente está integrada en src/app.js; los catálogos de idiomas anteriores se retiraron.
- Pruebas: tests/. Runtime: Node.js 20.6 o superior.

```bash
npm ci
npm start
npm run check
npm test
npm run test:e2e
```

La app queda en http://localhost:3000; desarrollo: npm run dev. El smoke test directo del proveedor requiere secretos/variables privados configurados. No hay smoke de navegador del tutor IA mientras esa UI permanezca en espera. Nunca subir claves API al repositorio.

## 6. Protocolo de trabajo

### Antes de editar
1. Leer este README y verificar rama, HEAD y estado limpio/diff real.
2. Consultar únicamente las secciones de PRODUCT_SPEC.md relacionadas con el alcance; ampliar cuando existan dependencias.
3. Revisar PROJECT_STATUS.md, pruebas relacionadas y alcance autorizado.
4. Si hay una decisión visual sin aprobar, presentar el esquema solicitado y esperar confirmación.
5. Distinguir siempre entre requisito documentado, implementación existente y comportamiento efectivamente validado.

### Después de editar
1. Actualizar PRODUCT_SPEC.md si cambió una regla funcional o de producto.
2. Actualizar PROJECT_STATUS.md con cambios técnicos, commit, pruebas y pendientes reales.
3. Actualizar HUMAN_TEST_PLAN.md si cambió una vista o interacción.
4. Ejecutar npm run check, npm test y Browser E2E cuando corresponda.
5. Vincular cada resultado de prueba al HEAD exacto; un build correcto no equivale a validación funcional.
6. Verificar Render LIVE y su commit antes de afirmar que el preview está actualizado.
7. Solicitar prueba humana solo cuando la versión publicada corresponda al cambio validado; E2E no sustituye la revisión visual, táctil y auditiva en Android.
8. Registrar checkpoints aprobados en la rama recovery/intermediate-theory-content y documentar claramente su referencia. No sobrescribir ni eliminar checkpoints existentes.
9. No asignar una versión numerada a cada iteración: registrar hitos con commit, resultados CI y deploy. Reservar versiones semánticas/tags para releases identificables.

## 7. Historial de documentación

- **26-11-2026:** reorganización documental para reducir lectura repetida: README convertido en índice operativo, especificación de producto separada en PRODUCT_SPEC.md, estado técnico y plan humano conservados en sus documentos respectivos. No se modificó código de la aplicación.
- **26-11-2026:** checkpoint de continuidad guardado en `recovery/intermediate-theory-content`, commit `59c87d6a02d9dfe8ebc84de6e9417e29401f4a74`. El checkpoint conserva como padre el estado previo de recuperación y añade como segundo padre el HEAD activo `e2f930645d2655de4493edb258501a38ce292766`; no se sobrescribió el historial anterior. La rama de desarrollo permanece `feature/mobile-bottom-navigation`.

- **26-11-2026:** workspace Render confirmado por el usuario: `My Workspace` (`tea-dbus0u5g1s2s73coteeg`).
- **26-11-2026:** el usuario confirma que Render Preview funciona correctamente. Se fija español (`es-CL`) → italiano (`it-IT`) como único par lingüístico; se retiran los catálogos antiguos de otros idiomas y el código multilingüe asociado. En ese momento las Unidades 3–6 conservaban solo títulos y jerarquía; esta situación fue reemplazada el 27-11-2026 por el desarrollo de Unidad 3. Se mantienen en espera los módulos futuros con utilidad demostrable; no se eliminan ramas ni el checkpoint de recuperación.
- **26-11-2026:** se retira el smoke de navegador del tutor IA porque esa interfaz no está activa; se conserva el smoke directo del backend italiano.
- **26-11-2026:** auditoría español → italiano completada. Tests y Browser E2E aprobados en el commit `8dc529f`; smoke directo del proveedor italiano aprobado en `0994113`. Render Preview sigue mostrando el deploy anterior (`a947068`) y requiere confirmar el nuevo despliegue antes de la prueba humana de persistencia.
- **27-11-2026:** checkpoint de la auditoría guardado en `recovery/intermediate-theory-content`, commit `d14fbdd8cb1daace8a31a321cfe445b32447139f`, conservando el checkpoint anterior y capturando el estado auditado como segundo padre.
- **27-11-2026:** Países e idiomas actualizado en `bd4161f`: TTS táctil individual sin Play, separadores preservados, traducción entre paréntesis solo en País y columnas/celdas equilibradas. Tests y Browser E2E aprobados (`45988073370`, `45988073334`). Render confirmó LIVE el deploy `dep-dc4n04h7lnhs73948v10` para el HEAD `8f268aab801356625bf6d00fa4a1775d43ec6505`.
- **27-11-2026:** Países e idiomas ajustado tras revisión: columnas adaptadas al contenido (sin anchos idénticos forzados), texto con ajuste de línea sin desbordamiento y celdas alineadas por fila. E2E actualizado para comprobar el ajuste y ausencia de overflow. Render confirmó LIVE el deploy `dep-dc4nrn56e07s73808l0g` para el HEAD `b48966800b17b633631e19d2712d89d7100c9e97`.

- **27-11-2026:** checkpoint posterior al ajuste de Países e idiomas guardado en `recovery/intermediate-theory-content`, commit `ae0c064940062ccb71fdfd16a10ab74cfb3a28ae`, conservando el checkpoint previo y capturando el HEAD activo como segundo padre. Revisión pedagógica de Unidades 1 y 2 completada en conversación; no se modificó contenido didáctico. Hallazgo principal: cobertura temática A1 inicial razonable, pero conviene complementar con tareas comunicativas y práctica guiada. Estado: `[COMPLETADO]`.


- **27-11-2026:** ampliación de la teoría de referencia A1 implementada. En Unidad 1 se añadieron la omisión habitual del sujeto, el uso formal de `Lei` y contextos de `essere/stare`; en Unidad 2 se incorporaron ejemplos concretos de artículos y plurales, uso partitivo de `dei/degli/delle`, concordancia adjetival con más combinaciones y `venire da` junto con la distinción formal/informal. Las frases italianas nuevas tienen pronunciación individual. Archivos: `src/app.js`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `PROJECT_STATUS.md` y este `README.md`. Una primera ejecución E2E detectó variantes que compartían control; se corrigió y la ejecución final quedó aprobada. Tests: [46017975532](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46017975532); Browser E2E: [46017975252](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46017975252). Render Preview LIVE: `dep-dc4pcsijnfac73b6bsb0`, commit de aplicación `e946ebc2759cf77f6670d18c61be2fccd5b086c5`. Estado: [COMPLETADO].


- **27-11-2026:** consolidación de las reglas funcionales, editoriales y estéticas de Teoría completada. Unidades 1–3 comparten introducción breve, bloques de referencia agrupados y ejemplos aplicados cuando aportan valor; sin excepciones de maquetación. El audio en cabecera es solo un interruptor global; el contenido italiano se pronuncia tocando cada fragmento, sin botones Play ni altavoces junto al texto. Las variantes separadas por barra, guion, raya o flecha mantienen su separador y pronunciación independiente; pronombres de tablas de conjugación también son táctiles. Unidad 3 desarrollada con nueve subtemas: Familia, Profesiones, Rutinas y lugares, Días y fechas, Presente habitual, Pasado (`passato prossimo`), Futuro simple (introducción), Rutinas diarias y La hora. Unidades 4–6 siguen vacías. Se retiraron reglas activas obsoletas que indicaban Unidades 3–6 vacías. Archivos: `src/app.js`, `src/styles.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`. Checkpoint previo conservado en `recovery/intermediate-theory-content`, commit `a5a22797a0e42e13d0402b0a9567fd8a33b82bb9`. Tests aprobados: [46031008271](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46031008271); Browser E2E aprobado: [46031008250](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46031008250), para el HEAD `e7c04c7067b58b7bb7e2d788728e6ff2402efc48`. Estado: [COMPLETADO]. Render Preview: sincronizar tras esta actualización documental; no se requieren cambios de variables ni de build.


- **27-11-2026:** checkpoint previo a ajustes estéticos de Teoría guardado en `recovery/theory-style-before-fixes-2026-11-27`, apuntando al HEAD `ed42e70fd00ab9238727bef5b42618ee7693da2f`. El checkpoint conserva el estado aprobado de Unidades 1–3 antes de cambios de formato, scroll y navegación. Estado de ajustes: `[PENDIENTE: implementación y validación aún no iniciadas]`.


- **27-11-2026:** ajustes estéticos de Teoría iniciados: se agregaron `src/theory-polish.css` y `src/theory-polish.js`, enlazados desde `index.html`. Incluyen tipografía heredada uniforme, cursiva para italiano fuera de tablas, texto sin delimitadores angulares, limpieza de separadores, reinicio de scroll al cambiar de subtema y controles anterior/siguiente fijados sobre la navegación inferior. Archivos modificados: `index.html`, `src/theory-polish.css`, `src/theory-polish.js`. Tests aprobados en commit `53c10bee5df03a4c72cfd7938b2eb64ad8b0188e`; Browser E2E sigue en ejecución y Render aún no se ha sincronizado. Estado: [PENDIENTE: esperar Browser E2E, validar comportamiento visual y sincronizar Render].

- **27-11-2026:** corrección de la vista previa solicitada: se eliminaron secuencias literales `\\n` que aparecían en la esquina superior, se restauró el scroll vertical del contenido largo de Teoría y se añadió negrita a las expresiones italianas (manteniendo cursiva fuera de tablas y texto sin cursiva dentro de ellas). Archivos: `index.html`, `src/theory-polish.css`, `src/theory-polish.js`. Commit de código: `f9fb1ac98cad13a5fb8293e897c11f14c8cce106`. Deploy Render: `dep-dc4td0p7lnhs739q2k30`, estado al registrar: `build_in_progress`. No se ejecutó aún una prueba humana en navegador. Estado: [PENDIENTE: confirmar deploy live y validar scroll/visual en preview].

- **27-11-2026:** revisión editorial y de navegación de las Unidades 1–3: expresiones italianas en negrita y cursiva fuera de tablas, en negrita sin cursiva dentro de tablas, sin comillas angulares; normalización de `//` a `/`; y 170 px de espacio inferior en el área desplazable para que el contenido final no quede cubierto por Anterior/Siguiente. Archivos: `src/app.js`, `src/theory-polish.js`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este `README.md`. Código: `f7b6d2cfc1bbb7f1d3509cdd713321b2ff1babba`; registro técnico: `2b1f82910efa4fc94e94878f61f6705a7098d5d8`. E2E actualizado, pero sin resultado de ejecución para este HEAD; Render aún muestra el deploy previo `f9fb1ac`. Estado: [PENDIENTE: desplegar y validar pruebas automatizadas y visuales en Android]. No se modificaron variables ni configuración de build.

- **27-11-2026:** checkpoint guardado antes de los nuevos ajustes en `checkpoint/theory-units1-3-visual-adjustments-2026-11-27` (commit base publicado `549ef530fd26b37f69b65b1410966f9879f031d0`). Se redujo el margen inferior de Teoría de 170 px a 56 px y se equilibró la tabla de saludos/despedidas al 50/50, con ajuste de línea para expresiones italianas largas. Archivos: `src/theory-polish.css`, `src/app.js`, `tests/browser/e2e.js`, `PROJECT_STATUS.md` y este `README.md`. Commit código/pruebas: `c3b171e064b0b5950956c32fb063c80ab1ecfa1d`. E2E actualizado, aún sin resultado de ejecución. Estado: [PENDIENTE: deploy y validación visual Android]. Editor temporal de tamaños no implementado; propuesta separada para ajuste de px en título, párrafos y tablas.

- **30-11-2026:** por solicitud del usuario se restaura `feature/mobile-bottom-navigation` al estado del checkpoint `checkpoint/theory-layout-before-size-editor-2026-11-27`, commit `91907e382ab652b1e6af3a9b61f5a01a3c60e5a3`. Se retira completamente el medidor visual temporal y su integración: se revierten respecto al HEAD anterior `index.html`, `package.json`, `src/theory-measure.js`, `tests/browser/e2e.js`, `HUMAN_TEST_PLAN.md` y `PROJECT_STATUS.md`; este README registra la recuperación. Render Preview LIVE: deploy `dep-dc6ok8vavr4c73augmg0`, commit `91907e382ab652b1e6af3a9b61f5a01a3c60e5a3`; build `npm install` correcto y proceso iniciado en `0.0.0.0:10000`. No se modificaron variables ni configuración de build. No se detectó ejecución CI/E2E asociada al commit de recuperación. **Estado: [COMPLETADO: código y Preview restaurados al checkpoint; validación CI/E2E automatizada pendiente].**

- **30-11-2026:** checkpoint fijado por solicitud del usuario sobre la recuperación previa al medidor visual. Referencia: `checkpoint/theory-layout-restored-2026-11-30`, commit base `e5ee95a6abf9caa0dada92af06dfb14438047c7a` (incluye únicamente el registro de recuperación en README sobre el código de `91907e3`). No se reincorpora el medidor temporal. **Estado: [COMPLETADO].**


- **30-11-2026:** calibración tipográfica solicitada aplicada de forma común a los subtemas desarrollados: K 22 px, D 15 px, E/H 17 px, F/G 15 px, encabezados G 14 px, padding G 8 × 10 px, márgenes G 7/12 px. Unidades 1–3 (17 subtemas desarrollados) reciben los estilos y pruebas; Unidades 4–6 conservan sus cuerpos vacíos y heredarán la misma regla al desarrollarse. Archivos: `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este `README.md`. Commit final de implementación/pruebas: `57691272e2d6157bfa655e59e3cf3c542eb8c4d3`. Tests aprobados: [46451003011](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46451003011); Browser E2E aprobado: [46451003052](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46451003052). Render Preview LIVE: deploy `dep-dc6pdjm1egvs73d0rkjg`, commit `57691272e2d6157bfa655e59e3cf3c542eb8c4d3`. No se modificaron variables ni comandos de build. **Estado: [COMPLETADO: ajuste aplicado, pruebas automatizadas aprobadas y Render LIVE; revisión humana visual en Android pendiente].**


- **30-11-2026:** checkpoint solicitado antes de compactar las tablas: rama `checkpoint/theory-typography-calibrated-2026-11-30`, basada en `18a0cdf5068b316abef6dbe0e4a1019819adb5b4`. A continuación se redujo a la mitad el espacio alrededor de las tablas en todos los subtemas desarrollados: margen superior 7 → 3,5 px y margen inferior 12 → 6 px; tipografía, padding y márgenes de títulos se conservan. Archivos: `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este README. Commit de código/pruebas: `fd3dd34f01c2587778d43daadba74f6fdd3c27df`. Tests y Browser E2E aprobados: [46453136308](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46453136308) y [46453136111](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46453136111). Render Preview LIVE: deploy `dep-dc6pi5u1egvs73d19a50`, commit `fd3dd34f01c2587778d43daadba74f6fdd3c27df`. No se modificaron variables ni comandos de build. **Estado: [COMPLETADO: checkpoint guardado, espaciado reducido, pruebas aprobadas y Render LIVE; revisión visual humana en Android pendiente].**

- **30-11-2026:** jerarquía tipográfica de Teoría y posición del contador implementadas: título de sección «Teoría» 24 px, ruta 12 px, categoría 11 px, título de subtema 22 px, títulos internos/ejemplos 17 px, contenido de introducciones/explicaciones/reglas/listas/celdas 15 px y encabezados de tablas 14 px. El contador (ej. 3/4) se alinea al extremo derecho de la fila de ruta. Aplicado a los 17 subtemas desarrollados de Unidades 1–3; Unidades 4–6 siguen vacías. Archivos: `index.html`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este README. Commit final: `4330412391f2b45d914337f659850a7d98b5b74b`. Tests aprobados: [46456390822](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46456390822); Browser E2E aprobado: [46456390915](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46456390915). Render Preview aún no se ha sincronizado: último LIVE confirmado `dep-dc6pi5u1egvs73d19a50` para el commit anterior `fd3dd34f01c2587778d43daadba74f6fdd3c27df`. No se modificaron variables ni comandos de build. **Estado: [PENDIENTE: confirmar/publicar el nuevo commit en Render y realizar revisión visual humana en Android].**


- **30-11-2026:** por solicitud del usuario se guardó un checkpoint antes de revisar nuevos ajustes visuales: rama `checkpoint/theory-hierarchy-before-table-balance-2026-11-30`, basada en `d2093c3e34829cf51594956f18b5897fdc33ac0f`. Se compactó la separación entre bloques de tablas en «Artículos y concordancia» y «Artículos y adjetivos» a 8 px, manteniendo márgenes exteriores comunes de tabla de 3,5 px arriba y 6 px abajo. En «Pasado (passato prossimo)» se asignó reparto uniforme de columnas: 33,33 % en la tabla de tres columnas y 50/50 en las tablas de dos columnas. Archivos: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este README. Commits de implementación/pruebas: `18b77131afd2ee81044cbaf773ff5c2f3c15a127`, `f8dceedf16f0c5a39c98d0faf3fa8d6d99971783`, `f5896d5f4794fa37dc93bdfdbf4bc52f72dff273`; documentación: `ea43f39374f8fe2115269529dcda3c91aca91736`, `182d9cd3913800ee3ff0acae1aadb6fdf9159f9e`, `13f3b36bf039b2b5b67543148ee617382f3a8796`. Se verificó sintaxis JavaScript de app y E2E; no se ejecutaron los suites npm/Browser E2E en esta sesión, por lo que quedan pendientes. Render Preview LIVE: deploy `dep-dc6r9c61egvs73d6arv0`, commit `13f3b36bf039b2b5b67543148ee617382f3a8796`; build y arranque correctos. No se modificaron variables ni comandos de build. **Estado: [PENDIENTE: validación CI/E2E y revisión visual humana Android; implementación y deploy completados].**


- **30-11-2026 — checkpoint y regla general de columnas:** checkpoint visual guardado en `checkpoint/past-table-column-balance-2026-11-30`, basado en `3b40d5ddc332e52877d087acffea34c1067cdd69`. El usuario confirmó que el reparto 33,33/33,33/33,33 y 50/50 aplicado a las tablas de «Pasado» se ve bien en ese caso. Se precisa como regla general que las columnas se dimensionan según la necesidad real del contenido: una columna con palabras debe ocupar el ancho mínimo razonable que permita su palabra más larga, dejando más espacio a columnas con frases o contenido extenso. No usar reparto igualitario por defecto; hacerlo solo si la densidad/longitud del contenido es comparable o hay motivo pedagógico/visual. Mantener ajuste de línea entre palabras, legibilidad y ausencia de desbordamiento. Archivos actualizados: `PRODUCT_SPEC.md`, `PROJECT_STATUS.md` y `README.md`. La regla quedó documentada; la recalibración automática global de tablas no se ha implementado todavía. **Estado: [COMPLETADO: checkpoint guardado y regla general especificada; implementación global pendiente].**


- **30-11-2026:** por solicitud del usuario se implementa la regla global de columnas proporcionales al contenido: todas las tablas de Teoría usan dimensionamiento automático intrínseco; etiquetas breves conservan el ancho mínimo razonable y las frases reciben más espacio. Se eliminan anchos fijos e igualitarios específicos (incluidos los repartos anteriores de «Pasado»), manteniendo el ancho exterior de tabla, tipografía, padding, márgenes y ajuste de línea entre palabras. También se reinicia el estado al seleccionar una sección: al volver a Teoría, todas las unidades aparecen colapsadas y el detalle se limpia; el retorno desde un subtema dentro de Teoría conserva la unidad expandida. Al volver a Estadísticas, el selector del gráfico regresa a «Global». Archivos: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este README. Se actualizan las pruebas E2E para validar el layout automático y el reinicio de navegación. CI Tests aprobados: [46479440968](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46479440968), con `npm run check` y `npm test`; Browser E2E aprobado: [46479440974](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46479440974), ambos para el HEAD de código `ed38b395810d3b705b36316439ecd791bed967fc`. El E2E valida el dimensionamiento automático de tablas, el reinicio de Teoría y Estadísticas y la conservación de la unidad al retornar desde un subtema. Durante la validación se corrigió la inicialización temprana del estado de Teoría. Render Preview LIVE: deploy `dep-dc6rjl6i0phs73friqhg`, commit `ed38b395810d3b705b36316439ecd791bed967fc`. Build y deploy finalizaron correctamente. No se modifican variables ni comandos de build. **Estado: [COMPLETADO: implementación, CI/E2E y Render LIVE; revisión visual humana en Android pendiente].**

- **30-11-2026 — checkpoint previo y auditoría global:** a petición del usuario se fijó primero el checkpoint `recovery/intermediate-theory-content`, commit `edb3b29d1d461e89d2e13c72a19a27932a0780ea`, basado en el estado validado anterior `63ac70c301ccd8e9acfa0287f93c6010476ee1ff`. Después se completó la revisión de todas las tablas y títulos: se eliminaron reglas heredadas de layout fijo y porcentajes por columna; todas las tablas de Teoría usan `table-layout: auto` con distribución según contenido. Los títulos de Teoría en jerarquía, Teoría en detalle y Estadísticas comparten 24 px, peso 800, color `#172b4d`, interlineado 1.15, letter-spacing -0.4 px y centrado. El cuerpo de las celdas usa peso regular; solo los objetivos italianos pronunciables permanecen en negrita. La tabla Profesiones se corrigió para que las columnas Masculino y Femenino sean objetivos TTS independientes en italiano, mientras Español queda como traducción normal; se verificó `la medica` con locale `it-IT`. Archivos: `src/app.js`, `src/styles.css`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este README. Commits de implementación: `dc61ffac70911a5e6afa43e0f57dc02fbb6285f4`, `6036a8626d4d2060f9a07bb6bf981d6546c91636`, `e719737e2ee169f9cb86fd99afd7179d0cc81fb5`. Tests aprobados: [46502035075](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46502035075) (`npm run check` + `npm test`); Browser E2E aprobado: [46502034958](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46502034958), para el HEAD de código `e719737e2ee169f9cb86fd99afd7179d0cc81fb5`. Render Preview LIVE: deploy `dep-dc6tdst9fdbs7398v2f0`, commit `e719737e2ee169f9cb86fd99afd7179d0cc81fb5`. No se modificaron variables ni comandos de build. **Estado: [COMPLETADO: implementación, CI/E2E y Render LIVE; revisión visual humana en Android pendiente].**

- **30-11-2026:** checkpoint previo a la corrección de desbordamiento y posición de títulos guardado en `checkpoint/before-future-table-and-title-position-2026-11-30`, basado en `f209d18375ece38979a81fe71a3f585f189e33d2`. Se corrigió el ajuste responsive de todas las tablas de subtemas: conservan `table-layout: auto`, ancho completo y ajuste de línea, con salto de emergencia para términos indivisibles solo cuando sea necesario para evitar desbordamiento. Se normalizó la franja superior sticky de todos los títulos principales a 42 px, incluyendo la cabecera de detalle de Teoría. Archivos de implementación/pruebas: `src/theory-polish.css`, `tests/browser/e2e.js`; documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y este README. Commits: CSS `cd84cc1ec118b62c61cf6c3ebd59291e6c2c98c1`; E2E y ajuste de criterios `af2fbf58e113ce2ed0c5f12da8828cb4142654e2`, `4eb355b72cb97b4e76f0d0b63aa0e8e692867ab9`, `f2e90cc7ca725ed706594cd0b762bf8423e0c9d2`; documentación `19ad5f2a7e6f09d1e86308e10d5ee89d467bb6c0`, `05107a5a59b89904cac0d2e81f611206145d6fed`, `b7d098663f742a05052f180ae63947408798044c`. Tests (`npm run check` + `npm test`) aprobados para `f2e90cc7ca725ed706594cd0b762bf8423e0c9d2` ([46513890752](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46513890752)). Browser E2E aprobado para el mismo HEAD ([46513890837](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46513890837)); valida que todas las tablas de subtemas desarrollados permanezcan dentro de su contenedor y que los títulos de Teoría/Estadísticas compartan posición y altura. Durante la validación se corrigieron dos expectativas E2E: se permitió el ajuste de emergencia de términos indivisibles solo cuando hace falta evitar overflow y se pasó correctamente la coordenada de referencia al contexto de navegador. Render mantiene LIVE el commit anterior `e719737e2ee169f9cb86fd99afd7179d0cc81fb5`; aunque el servicio informa auto-deploy habilitado, todavía no registra un deploy nuevo para estos commits. No se modificaron variables ni comandos de build. **Estado: [PENDIENTE: confirmar sincronización Render LIVE y revisión visual humana Android].**

- **30-11-2026 — sincronización de Preview solicitada:** la rama `feature/mobile-bottom-navigation` estaba actualizada, pero Render no había iniciado el auto-deploy pese a tener `autoDeploy=yes` y `autoDeployTrigger=commit`. Se solicitó el deploy de la última revisión de la rama, `e553de26b3f4c6806b7be3620a8389d8a71a07fa`; deploy `dep-dc6uomuq1p3s73a348g0` finalizado en estado `live` a las 21:36:53 UTC. Se verificó el arranque de `node server/index.js`, escucha en `0.0.0.0:10000` y mensaje de servicio LIVE. Build `npm install`, start `npm start`; sin cambios en variables, build o configuración. El esquema de colores por sección se presenta en conversación como propuesta visual; no se modificó todavía la paleta de la aplicación, a la espera de elección del usuario. **Estado: [COMPLETADO: Preview sincronizado y LIVE; propuesta cromática pendiente de aprobación].**
