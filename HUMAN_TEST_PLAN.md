# Estado operativo del proyecto — Adaptive Language Tutor

**Fecha de auditoría:** 18-12-2026  
**Repositorio:** https://github.com/asotomayorb/adaptive-language-tutor  
**Rama funcional:** `feature/mobile-bottom-navigation`  
**Rama de implementación:** `work/italian-tts-references-curriculum-2026-12-18` ([PR #10](https://github.com/asotomayorb/adaptive-language-tutor/pull/10), abierto y no fusionado)  
**Checkpoint previo a esta intervención:** `checkpoint/before-italian-tts-links-curriculum-2026-12-18` (`cf6af2860ee47a03dcbbcaffa06353fd5367c0e0`).  
**Workspace Render:** My Workspace (`tea-dbus0u5g1s2s73coteeg`).  
**Servicio Preview:** `adaptive-language-tutor-preview-5b3d` (`srv-dbus3hnf3r2c739j9ir0`).  
**URL:** https://adaptive-language-tutor-preview-5b3d.onrender.com/

## 1. Alcance vigente — 18-12-2026

- Idioma de origen: español (es-CL). Idioma objetivo: italiano (it-IT).
- La jerarquía A1 mantiene seis unidades y 29 temas, con distribución **4 / 6 / 6 / 4 / 5 / 4**.
- Los 29 temas de las seis unidades tienen contenido desarrollado. Unidad 5 contiene Países e idiomas, Ciudad y transporte, Preposiciones de lugar, Ubicación e indicaciones y Ayuda y necesidades.
- Norma de concatenación: cada tema registra prerrequisitos y conceptos nuevos; comprobar que se explican en temas anteriores o antes de los ejemplos del propio tema. Los 29 registros de `src/core/curriculum-concordance.js` están auditados. Las referencias clicables permiten abrir los temas fuente, incluso entre unidades. Unidad 1: Pronombres y ser/estar precede a Decir el nombre. Unidad 2: Artículos y concordancia y Artículos y adjetivos preceden a Familia y Profesiones.
- El endpoint Preview respondió sin autenticación HTTP Basic durante la prueba de integración del 18-12-2026: `/api/health` y `POST /api/tts` fueron accesibles sin credenciales. La Preview está públicamente accesible; verificarlo también desde una ventana privada.

## 2. Prueba humana pendiente

### Navegación y distribución
- [ ] Abrir cada unidad y confirmar el conteo de temas: 4, 6, 6, 4, 5 y 4.
- [ ] Confirmar que el orden corresponde al título de cada unidad y que Anterior/Siguiente sigue la secuencia de la unidad.
- [ ] Verificar que Unidad 4 incluye números antes de su uso en compras; Unidad 5 incluye Países e idiomas y mantiene pendientes sus otros cuatro temas; Unidad 6 incluye fechas, medidas, hora y precios.

### Prerrequisitos pedagógicos
- [ ] Unidad 1: comprobar que chiamarsi y sus formas io mi chiamo / tu ti chiami / Lei si chiama se explican antes de las frases para presentarse.
- [ ] Unidad 1: comprobar que stare y las formas tu stai / Lei sta / io sto se aclaran antes de las preguntas y respuestas sobre el estado.
- [ ] Unidad 2: comprobar que Avere aparece antes de Edad y procedencia; revisar la conjugación completa, incluida Lei, y que los números básicos se expliquen antes de «Ho vent’anni».
- [ ] Unidad 2: comprobar que venire tiene conjugación antes de los ejemplos de origen; verificar «quanti», «di + il = del», «da + il = dal» y hai/sei informal frente a ha/è formal.
- [ ] Unidad 2: comprobar que Artículos y concordancia y Artículos y adjetivos preceden a Familia y Profesiones; revisar mio/mia/miei/mie y la omisión del artículo en profesiones después de essere.
- [ ] Unidad 3: comprobar que Presente habitual explica «in» y «ogni» antes de los ejemplos; Fare/andare explica «a», «al», «in» y «alle» antes de aplicarlos; Rutinas y lugares explica «nel» y reutiliza las formas previas. Verificar también que svegliarsi se explica como reflexivo.
- [ ] Unidad 3: comprobar que los verbos y participios usados en passato prossimo aparecen explicados y traducidos en la tabla previa a los ejemplos.
- [ ] Unidad 4: comprobar que los artículos partitivos se explican antes de las expresiones de comida; que cardinales amplía los números básicos de Avere; que ordinales se explican antes de aplicarse; y que «per» se explica antes de «per me / per asporto».
- [ ] Unidad 5: comprobar que Países e idiomas conserva su contenido al trasladarse desde Unidad 2 y precede a los temas de ciudad y orientación.
- [ ] Unidad 6: comprobar que Días y fechas, Medidas y cantidades, La hora y Precios y pagos aplican números ya explicados; revisar fracciones de hora (un quarto/mezza/meno un quarto), vocabulario de pago y que costare se conjuga antes de Quanto costa?.

### Audio, tablas y lectura
- [ ] Tocar palabras, variantes y frases italianas; confirmar voz it-IT y que cada variante se pronuncia de forma independiente.
- [ ] Con Edge MP3 seleccionado, confirmar que el navegador reproduce el sonido. El proveedor y el endpoint Render ya superaron una prueba automatizada de MP3 real; falta la comprobación auditiva en dispositivo.
- [ ] Confirmar que una respuesta de error del backend se muestra en la interfaz; cambiar manualmente a Voz del dispositivo y comprobar el fallback explícito.
- [ ] Probar una frase corta y una larga; validar timeout de 30 s en servidor/35 s en cliente y que detener o cambiar de sección cancela el audio pendiente.
- [ ] Revisar tablas, ajuste de texto, scroll horizontal solo cuando sea necesario y ausencia de desbordamientos.
- [ ] Probar ambas paletas, Por defecto y Verde, en los temas nuevos.
- [ ] Verificar en Android Chrome y Safari iPhone que la lectura se entiende y no interfiere indebidamente con la música.

### Acceso y publicación
- [ ] Abrir la URL de Preview en una ventana privada y confirmar que no aparece el diálogo de autenticación.
- [x] Confirmar el commit LIVE en Render.
- [ ] Recorrer los temas modificados en la Preview y comprobar el orden pedagógico.

**Estado:** [COMPLETADO: Browser E2E y despliegue Render]. [PENDIENTE: prueba humana del usuario (reproducción audible Android/iPhone, acceso en ventana privada y revisión visual del encabezado)].

---

## 3. Elementos retenidos en espera

- Ruta y Entrenamiento: módulos bloqueados desde la navegación, pero con requisitos futuros todavía útiles.
- Tutor IA y adaptadores: se conservan para la futura implementación de actividades italianas; el prompt y los datos enviados deben imponer español → italiano.
- Persistencia, repaso y estadísticas: se conservan; la UI actual solo presenta datos italianos.
- `.replit`: configuración de compatibilidad con el proyecto original. No controla el despliegue Render; no modificar el proyecto original Replit.
- `render.yaml`: conservar hasta verificar si existe una asociación Blueprint. No usarlo para crear o modificar infraestructura sin revisar el plan de Render.

## 4. Ramas

- **Activa:** `feature/mobile-bottom-navigation` (fuente del Preview Render).
- **Checkpoint obligatorio:** `recovery/intermediate-theory-content`, último checkpoint `d14fbdd8cb1daace8a31a321cfe445b32447139f`. Conserva el checkpoint anterior `59c87d6a…` y el estado auditado como segundo padre. No borrar ni usar como rama cotidiana.
- **Dependencia PR #2 y base PR #3:** `feature/ai-tutor-pedagogy`; mantener mientras los PR permanezcan abiertos.
- **PR #8:** `feature/unit-2-clarity-refinement`; mantener mientras siga abierto.
- **Preview separado:** `rebuild/functional-baseline`; conservar mientras siga existiendo ese servicio.
- Ramas históricas candidatas a limpieza posterior: `feature/openai-tutor-pedagogy`, `integration/unit-2-polish`, `integration/unit-2-polish-v2`. No se eliminan en esta acción.

## 5. Render y validación

- El usuario confirmó el 26-11-2026 que el Preview Render funcionaba correctamente.
- **Checkpoint de auditoría:** `recovery/intermediate-theory-content`, commit `d14fbdd8cb1daace8a31a321cfe445b32447139f`.
- **Cambio Países e idiomas (ajuste de desbordamiento y distribución):** CSS actualizado para que el ancho de columnas responda al contenido, el gentilicio tenga espacio para sus variantes y el texto envuelva sin desbordarse; celdas de cada fila permanecen alineadas. Se conserva TTS por variante y traducción solo en País. Cambios en `src/styles.css`, `tests/browser/e2e.js` y `PRODUCT_SPEC.md`.
- **Tests:** aprobados en [45988073370](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/45988073370), incluyendo `npm run check` y `npm test`.
- **Browser E2E:** aprobado en [45988073334](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/45988073334). Verifica que no haya botones Play, que variantes separadas tengan TTS independiente, que las columnas se adapten al contenido sin forzar igualdad y que las traducciones solo aparezcan en País.
- **Render LIVE antes del ajuste actual:** `dep-dc4n04h7lnhs73948v10`, commit `8f268aab801356625bf6d00fa4a1775d43ec6505`. Publicar el ajuste de desbordamiento al terminar validación.
- **Prueba humana pendiente:** validar en Android pronunciación por toque, variantes, traducciones, ajuste de línea, distribución adaptada al contenido y persistencia/recarga.


## 6. Criterio de limpieza

1. Eliminar implementaciones y pruebas de idiomas descartados.
2. No eliminar infraestructura que siga siendo necesaria para Ruta, Entrenamiento, tutor IA, almacenamiento, audio o seguridad en la futura versión italiana.
3. Mantener la historia recuperable mediante Git; evitar conservar documentos activos de 70–150 KB con instrucciones obsoletas.
4. No borrar datos locales históricos ni ramas con PR/deploy/checkpoint asociado.
5. No numerar cada iteración; registrar commits, CI y deploys. Usar tags/versiones solo para releases explícitos.

## 7. Próximos pasos

1. Confirmar que Render publica el commit funcional `8dc529f6b417371b2b60f8b7dc013941aa6cd67f`; no iniciar la prueba de persistencia hasta verificarlo.
2. Ejecutar la prueba humana de persistencia/recarga, navegación y contenido de Teoría en el Preview actualizado.
3. Solo después de la prueba, decidir si se eliminan las ramas históricas candidatas; no tocar la rama de checkpoint.
4. Mantener Unidades 1–3 conforme a la estructura común y desarrollar Unidades 4–6 progresivamente, sin contenido provisional.


## 8. Complemento de referencia A1 (27-11-2026)

- Se amplió el contenido de referencia de Unidad 1: omisión habitual del pronombre sujeto, concordancia formal de `Lei` en tercera persona singular y explicación contextual de `essere/stare` sin equivalencia mecánica con «ser/estar».
- Unidad 2: artículos definidos/indefinidos ahora incluyen sustantivos concretos y sus plurales; se explica que no hay plural directo de `un/una` y se introducen `dei/degli/delle` en uso partitivo frecuente. Los ejemplos italianos tienen pronunciación individual.
- Adjetivos: ejemplos ampliados para masculino/femenino y singular/plural en terminaciones `-o` y `-e`.
- Edad y procedencia: añadido `venire da` y explicitada la correspondencia informal `hai/sei` frente al tratamiento formal `ha/è` con `Lei`.
- Se actualizaron las aserciones Browser E2E para cubrir los nuevos conceptos, ejemplos y variantes. Unidad 1 solo se amplió en su tema gramatical; la Unidad 3 se desarrolló posteriormente en nueve temas.
- Commits de implementación: `f600190`, `acc0962`, `57c48bc`, `bcdd071`, `7a30e61`, `6336a65`, `e946ebc`. Una primera E2E detectó que las variantes de ejemplos con / compartían un solo control; se corrigió para que cada frase tenga TTS individual. Tests aprobados en [46017975532](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46017975532) y Browser E2E aprobado en [46017975252](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46017975252), ambos para el HEAD `e946ebc2759cf77f6670d18c61be2fccd5b086c5). Render Preview LIVE: deploy `dep-dc4pcsijnfac73b6bsb0` para ese mismo HEAD. No se requieren cambios de variables ni de configuración de build.


## 9. Consolidación de Teoría y Unidad 3 (27-11-2026)

- **Checkpoint previo:** rama `recovery/intermediate-theory-content`, commit `a5a22797a0e42e13d0402b0a9567fd8a33b82bb9`. Conserva el checkpoint anterior `ae0c064940062ccb71fdfd16a10ab74cfb3a28ae` y captura como segundo padre el estado validado de Unidades 1–2 (`55bc0b04a65fc1e70257f18867bbccd4127cd23d)).
- **Reglas consolidadas:** todos los temas desarrollados comparten introducción breve, secciones de referencia agrupadas y ejemplos aplicados cuando correspondan. Se elimina el uso de botones Play/altavoz en Teoría; todo texto italiano, incluidos fragmentos largos y términos en títulos, se pronuncia tocándolo. Las variantes separadas conservan el separador y son objetivos independientes. Traducciones españolas no se pronuncian como italiano.
- **Unidad 3 desarrollada (nueve temas):** Familia, Profesiones, Rutinas y lugares, Días y fechas, Presente habitual, Pasado (`passato prossimo`), Futuro simple (introducción), Rutinas diarias y La hora. El futuro se presenta como ampliación inicial, priorizando el presente para planes inmediatos.
- **Unidad 1 y 2:** se conserva su contenido; se normaliza el contenedor y la estructura visual común. Países e idiomas ahora también tiene introducción breve. Se retiran estilos CSS residuales de botones Play en Teoría.
- **Unidad 4–6:** continúan con títulos y jerarquía, sin cuerpo didáctico.
- **Archivos actualizados:** `src/app.js`, `src/styles.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`; README actualizado en `c3d20ddb64bf052158b54b8a68118f1067182b51`.
- **Validación inicial de consolidación:** Tests y Browser E2E aprobados para el commit `56da0e6b287665017d5e27e73ffdb59d9922586d`. E2E cubre los ocho temas de Unidades 1–2, los nueve temas de Unidad 3, estructura común, pronunciación táctil, ausencia de botones y que Unidades 4–6 sigan vacías.\n- **Ajuste final de pronunciación:** commit `af736d14178141f33136cf9159e64467b3825559`; se hicieron pronunciables los pronombres de las tablas de conjugación, se conservan separadores originales (incluida la flecha en infinitivo → participio) y cada término se pronuncia de forma independiente. Se corrigió un ejemplo de rutina a `Dopo il lavoro torno a casa.` Tests aprobados: [46030836650](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46030836650); Browser E2E aprobado: [46030836582](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46030836582).
- **Render:** deploy `dep-dc4qmako3iic73cuhof0` quedó en cola para el commit `c3d20ddb64bf052158b54b8a68118f1067182b51`; el deploy previo `dep-dc4qik95efls73ac1k20` permanece `update_in_progress` pese a build exitoso. Aún no hay evento `deploy_ended` ni confirmación `server_available`; el último LIVE confirmado sigue siendo `dep-dc4pcsijnfac73b6bsb0` (`e946ebc`). Se requiere verificar el nuevo deploy. No se modificaron variables de entorno ni configuración de build.
- **Prueba humana pendiente:** revisar en Android la presentación responsive, pronunciación táctil de variantes y frases largas, y navegación por los temas.

## 10. Ajustes editoriales y espacio inferior de Teoría (27-11-2026)

- Revisión de las Unidades 1–3: los términos y expresiones italianos de títulos y explicaciones se presentan en negrita y cursiva, sin comillas angulares; dentro de tablas se mantienen en negrita sin cursiva. Se normalizaron las expresiones italianas citadas en las explicaciones y se evitó duplicar traducciones en títulos.
- Los separadores duplicados `//` se normalizan a `/` tanto al renderizar variantes como en los nodos de texto del contenido.
- El área desplazable de Teoría reserva 170 px inferiores para separar el último elemento de los botones Anterior/Siguiente y evitar que estos lo cubran.
- Archivos de código/pruebas: `src/app.js`, `src/theory-polish.js`, `src/theory-polish.css`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- HEAD de código previo al registro final: `f7b6d2cfc1bbb7f1d3509cdd713321b2ff1babba`. Las aserciones E2E se actualizaron para cubrir tipografía, ausencia de comillas angulares, separadores únicos y margen inferior; no se dispone aún de resultado CI para este HEAD.
- Render LIVE actualizado: deploy `dep-dc4tsvh5efls73ankss0`, commit desplegado `549ef530fd26b37f69b65b1410966f9879f031d0`; build y deploy finalizaron correctamente. No se modificaron variables de entorno ni configuración de build.
- Estado: [PENDIENTE: ejecutar E2E y completar validación visual humana en Android].

## 11. Ajuste del margen inferior y balance de tabla de saludos (27-11-2026)

- Checkpoint guardado antes de estos ajustes en `checkpoint/theory-units1-3-visual-adjustments-2026-11-27`, basado en el commit publicado `549ef530fd26b37f69b65b1410966f9879f031d0`.
- Se redujo el espacio inferior del área desplazable de Teoría de 170 px a 56 px (aprox. un tercio), conservando el margen de seguridad para los botones Anterior/Siguiente.
- La tabla de saludos y despedidas tiene ahora columnas italiana/española balanceadas 50/50 y permite que las frases italianas se ajusten en varias líneas, sin desplazar ni comprimir la traducción.
- Archivos de código y pruebas: `src/theory-polish.css`, `src/app.js`, `tests/browser/e2e.js`. El E2E verifica el ancho de columnas y el margen actualizado; aún no hay resultado de ejecución.
- Commit de código/pruebas: `c3b171e064b0b5950956c32fb063c80ab1ecfa1d`. El editor temporal de tamaños de texto no se ha añadido; se evaluó como factible y se propone mantenerlo separado de la interfaz de estudiante, con controles en px para título, párrafos y tablas.
- Estado: [PENDIENTE: sincronizar Render y validar visualmente en Android; decidir si se implementa el editor temporal].


## 12. Calibración tipográfica común de Teoría (30-11-2026)

- Instrucción: aplicar en todos los temas desarrollados de todas las unidades los tamaños K 22 px, D 15 px, E/H 17 px, F/G 15 px, encabezados G 14 px, padding G 8 × 10 px y márgenes G 7/12 px.
- Alcance de contenido: Unidades 1–3 tienen 17 temas desarrollados; Unidades 4–6 mantienen sus cuerpos vacíos y reciben únicamente la regla CSS global para cuando se desarrollen.
- Archivos: src/theory-polish.css, tests/browser/e2e.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md, PROJECT_STATUS.md y README.md.
- Validación/deploy: pendiente al crear este registro.
- Estado: [COMPLETADO: calibración tipográfica y Render LIVE; revisión visual humana en Android pendiente].


## 13. Reducción de espacios alrededor de tablas (30-11-2026)

- Instrucción: reducir a la mitad los espacios antes y después de tablas, incluidos los pares párrafo-tabla y encabezado-tabla.
- Implementación: margen superior de tablas de 7 px a 3,5 px; margen inferior de 12 px a 6 px. Se conservan tamaños de letra, padding de celdas y margen superior de encabezados E/H.
- Archivos: src/theory-polish.css, tests/browser/e2e.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md, PROJECT_STATUS.md y README.md.
- Tests aprobados: npm run check + npm test en [46453136308](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46453136308); Browser E2E aprobado en [46453136111](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46453136111), HEAD fd3dd34f01c2587778d43daadba74f6fdd3c27df.
- Render Preview LIVE: deploy dep-dc6pi5u1egvs73d19a50 para el mismo HEAD; no se modificaron variables ni comandos de build.
- Estado: [COMPLETADO: espaciado reducido, pruebas automatizadas aprobadas y Preview LIVE; revisión visual humana en Android pendiente].

## 8. Jerarquía tipográfica y contador de ruta (30-11-2026)

- **Instrucción:** extender a todos los temas la clasificación tipográfica acordada y mover el contador de posición (p. ej. 3/4) al extremo derecho de la fila de ruta.
- **Jerarquía:** título de sección Teoría 24 px; ruta 12 px; categoría 11 px; título del tema 22 px; títulos internos/ejemplos 17 px; contenido de introducción, explicaciones, reglas, listas y celdas 15 px; encabezados de tablas 14 px.
- **Regla de igualdad:** párrafos y contenido de celdas comparten exactamente 15 px. Solo los encabezados de tablas difieren dentro de la tabla.
- **Alcance:** Unidades 1–3, 17 temas desarrollados; Unidades 4–6 permanecen vacías y heredarán la jerarquía global cuando se desarrollen.
- **Archivos:** `index.html`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- **CI Tests:** aprobados para `4330412391f2b45d914337f659850a7d98b5b74b` ([46456390822](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46456390822)).
- **Browser E2E:** aprobado para el mismo HEAD ([46456390915](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46456390915)); valida tamaños, igualdad de contenido entre párrafos/celdas y alineación derecha del contador en la fila de ruta.
- **Render:** el servicio Preview tiene auto-deploy habilitado, pero aún no aparece un deploy para este HEAD. Último LIVE confirmado: `dep-dc6pi5u1egvs73d19a50`, commit `fd3dd34f01c2587778d43daadba74f6fdd3c27df`. Sin cambios de variables ni configuración de build.
- **Estado:** [PENDIENTE: confirmar/publicar Render LIVE y realizar revisión visual humana en Android].


## Ajuste de espaciado tabular y distribución de columnas (30-11-2026)
- Checkpoint previo guardado en `checkpoint/theory-hierarchy-before-table-balance-2026-11-30`, apuntando al commit `d2093c3e34829cf51594956f18b5897fdc33ac0f`.
- Solicitud: revisar los espacios del tema Artículos y adjetivos y equilibrar las columnas de las tablas del tema Pasado.
- Implementación: los temas Artículos y concordancia y Artículos y adjetivos usan una separación vertical compacta de 8 px entre bloques tabulares; se conservan los márgenes comunes de tabla (3,5 px superior / 6 px inferior). Las tres tablas de Pasado distribuyen el ancho de forma equitativa: 33,33 % para la tabla de tres columnas y 50/50 para las dos tablas de dos columnas.
- Archivos de código/pruebas: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`; documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación: se verificó sintaxis JavaScript de `src/app.js` y `tests/browser/e2e.js` mediante compilación estática en el entorno de trabajo. No se ejecutaron `npm run check`, `npm test` ni Browser E2E: no hay runner local con acceso a GitHub/dependencias en esta sesión ni herramienta disponible para despachar los workflows del repositorio. No atribuirles resultado.
- Render Preview LIVE: deploy `dep-dc6r9c61egvs73d6arv0`, commit `13f3b36bf039b2b5b67543148ee617382f3a8796`; build `npm install` y arranque `npm start` confirmados. Sin cambios de variables ni comandos de build.
- Estado: [PENDIENTE: ejecutar CI/E2E y revisión visual humana en Android; implementación y despliegue completados].


## Regla general de ancho de columnas — precisión acordada (30-11-2026)
- El usuario confirma que el reparto 33,33/33,33/33,33 y 50/50 del tema «Pasado» se ve bien como solución puntual de esas tablas.
- Aclaración para todas las tablas futuras y existentes: el ancho de columna debe ser proporcional a la necesidad del contenido, no igualitario por defecto. Una columna que solo contiene palabras debe ocupar el ancho mínimo razonable que permita su palabra más larga; el espacio restante se asigna a columnas con frases o contenido más extenso.
- Mantener legibilidad y ajuste de línea entre palabras; evitar cortes incómodos y desbordamiento. Usar anchos iguales solo cuando el contenido sea comparable o haya una razón pedagógica/visual.
- Checkpoint solicitado: `checkpoint/past-table-column-balance-2026-11-30`, basado en el estado visual confirmado del commit `3b40d5ddc332e52877d087acffea34c1067cdd69`.
- Esta actualización define el criterio general; todavía no aplica una recalibración automática a todas las tablas. Estado: [COMPLETADO: regla documentada; implementación global pendiente de una tarea posterior].


## 14. Columnas proporcionales y reinicio de sección (30-11-2026)

- Instrucción: aplicar el dimensionamiento proporcional al contenido a todas las tablas y reiniciar el estado interno de una sección cada vez que se vuelva a seleccionar desde la navegación principal.
- Implementación: todas las tablas de Teoría usan algoritmo de layout automático del navegador, ancho exterior común y anchos intrínsecos por columna; se eliminan las distribuciones fijas 50/50 y 33/33/33, así como porcentajes específicos que anulaban la regla general. Se conservan ajuste de línea entre palabras, tipografía, padding y márgenes. En Teoría, seleccionar la sección reinicia la jerarquía a todas las unidades colapsadas y limpia el detalle; volver desde un tema sin cambiar de sección conserva la unidad abierta. En Estadísticas, seleccionar la sección restablece el gráfico a la vista «Global».
- Archivos de implementación/pruebas: src/app.js, src/theory-polish.css, tests/browser/e2e.js. Documentación: PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md, PROJECT_STATUS.md y README.md.
- CI Tests: aprobados en el HEAD de código `ed38b395810d3b705b36316439ecd791bed967fc` ([46479440968](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46479440968)); incluye `npm run check` y `npm test`.
- Browser E2E: aprobado en el mismo HEAD ([46479440974](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46479440974)); valida todas las tablas con layout automático, el reinicio de Teoría al salir y volver a seleccionarla, la conservación de la unidad al retornar desde el detalle y el restablecimiento del selector de Estadísticas a «Global».
- Corrección durante validación: el primer E2E detectó acceso prematuro a variables de la jerarquía durante la llamada inicial de `showScreen`. Se difirió el reinicio hasta que el árbol esté inicializado; el E2E final quedó aprobado.
- Render Preview LIVE: deploy `dep-dc6rhsetlv9c7381m2bg`, commit desplegado `b174f04cd932be44b3f8ca207abc8cd12243292e` (incluye el código validado `3346cfc6a214623938a0f0101cb7b8f912333a1d`). Build y deploy finalizaron correctamente. No se modificaron variables ni comandos de build.
- Estado: [COMPLETADO: columnas proporcionales, reinicio de estado de sección, CI/E2E aprobados y Render LIVE; revisión visual humana Android y validación del reinicio de Estadísticas pendiente].


## 30-11-2026 — Auditoría global de tablas y títulos de sección
- Checkpoint previo fijado por solicitud del usuario en `recovery/intermediate-theory-content`: `edb3b29d1d461e89d2e13c72a19a27932a0780ea`, con el HEAD validado anterior como segundo padre.
- Solicitud: verificar el ancho automático de todas las tablas; unificar formato del título de Teoría entre jerarquía y detalle y hacerlo idéntico al de Estadísticas; reforzar identificación y TTS de las formas femeninas de Profesiones; retirar negrita del texto no italiano en las celdas.
- Implementación: se retiraron reglas heredadas de layout fijo y porcentajes de columnas; no queda ninguna declaración `table-layout: fixed` en los CSS activos de Teoría. Todas las tablas se renderizan con `table-layout: auto`, ancho exterior 100 % y columnas intrínsecas al contenido.
- Títulos: Teoría en jerarquía, Teoría en detalle y Estadísticas comparten 24 px, peso 800, color `#172b4d`, interlineado 1.15, letter-spacing -0.4 px y alineación centrada.
- Celdas: el texto español, notas y explicaciones usa peso regular 400; los objetivos italianos de pronunciación conservan peso 750. Las terminaciones italianas de tablas de adjetivos también se marcan como objetivos TTS.
- Profesiones: se sustituyó el generador bilingüe incorrecto por uno específico. Las columnas Masculino y Femenino son ambas italiano pronunciable por separado; la columna Español queda como texto regular. E2E confirma que tocar `la medica` pronuncia exactamente esa forma con locale `it-IT`.
- Archivos: `src/app.js`, `src/styles.css`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Commits de implementación: `dc61ffac70911a5e6afa43e0f57dc02fbb6285f4` (layout y títulos), `6036a8626d4d2060f9a07bb6bf981d6546c91636` (peso de objetivos italianos) y `e719737e2ee169f9cb86fd99afd7179d0cc81fb5` (TTS de profesiones femeninas).
- CI Tests: aprobados en el HEAD de código `e719737e2ee169f9cb86fd99afd7179d0cc81fb5`, ejecución [46502035075](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46502035075); incluye `npm run check` y `npm test`.
- Browser E2E: aprobado para el mismo HEAD, ejecución [46502034958](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46502034958). Recorre las tablas de los 17 temas desarrollados de Unidades 1–3 y verifica layout automático, formato de títulos, pesos tipográficos y pronunciación de `la medica`.
- Render Preview LIVE: deploy `dep-dc6tdst9fdbs7398v2f0`, commit desplegado `e719737e2ee169f9cb86fd99afd7179d0cc81fb5`; build y actualización finalizaron correctamente. No se modificaron variables ni comandos de build.
- Estado: [COMPLETADO: implementación, CI/E2E y Render LIVE; revisión visual humana en Android pendiente].

## 30-11-2026 — Ajuste responsive de tablas y posición de títulos
- Checkpoint previo fijado en `checkpoint/before-future-table-and-title-position-2026-11-30`, basado en `f209d18375ece38979a81fe71a3f585f189e33d2`.
- Solicitud: corregir el desbordamiento de la última columna de la tabla Futuro y extender la regla a las demás tablas de temas; mantener los títulos de sección en la misma línea vertical al cambiar de sección y aplicar la regla a toda aparición de títulos principales.
- Implementación: todas las tablas de contenido de temas conservan layout automático y ancho 100 %, pero ahora permiten ajuste de palabras/expresiones largas en encabezados, celdas y objetivos italianos antes de desbordar. Los títulos de todas las pantallas usan una franja sticky común de 42 px y el título del detalle de Teoría se alinea con esa franja.
- Archivos de implementación/pruebas: `src/theory-polish.css`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación: `npm run check` + `npm test` aprobados para `f2e90cc7ca725ed706594cd0b762bf8423e0c9d2` ([46513890752](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46513890752)); Browser E2E aprobado para el mismo HEAD ([46513890837](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46513890837)). El E2E recorre todos los temas desarrollados y comprueba que las tablas no excedan su contenedor y que Teoría/Estadísticas compartan coordenada vertical y altura del título.
- Render: el servicio informa auto-deploy habilitado, pero no registra un deploy para el nuevo commit; último LIVE confirmado `e719737e2ee169f9cb86fd99afd7179d0cc81fb5` (`dep-dc6tdst9fdbs7398v2f0`). No se modificaron variables ni comandos de build.
- Estado: [PENDIENTE: confirmar sincronización Render LIVE y realizar revisión visual humana Android].


## 30-11-2026 — Reglas globales de tablas y apariencia alternativa
- Solicitud: aplicar a todos los temas las reglas acordadas de tablas y añadir una apariencia alternativa seleccionable con seis colores semánticos.
- Tablas: se refuerza en src/theory-polish.css un único contrato para todos los bloques de referencia de Teoría, actuales y futuros: table-layout: auto, ancho 100 %, columnas intrínsecas al contenido, padding 8 × 10 px, encabezados 14 px, cuerpo 15 px, márgenes 3,5/6 px, ajuste de texto y sin overflow. Se conserva el resaltado en negrita solo para objetivos italianos.
- Apariencia: se añade selector global «Apariencia» con «Estándar» y «Verde». La nueva paleta usa Título #245F59, Subtema #39877A, Fondo #EAF3F0, Italiano #B66A32, Activo #DCECE7 y Texto #263B38. La elección se persiste en almacenamiento local; no modifica variables de entorno ni comandos de build.
- Archivos de código: index.html, src/app.js, src/styles.css, src/theory-polish.css, tests/browser/e2e.js. Documentación: PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md, PROJECT_STATUS.md y README.md.
- Estado de implementación: cambios publicados en la rama feature/mobile-bottom-navigation. CI Tests aprobados para el commit 5451cf4ace7ef7b71e04c84f1e45e2249f3cf32b ([46535871943](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46535871943)); Browser E2E aprobado para el mismo commit ([46535871838](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46535871838)). El E2E cubre selección y persistencia de paleta, colores de fondo/título/tema/italiano/activo y las reglas globales de tablas.
- Render Preview LIVE: deploy dep-dc70ahbl550s73a8ufig, commit 5451cf4ace7ef7b71e04c84f1e45e2249f3cf32b. Build y arranque correctos. No se modificaron variables, comandos de build ni configuración.
- Revisión visual humana en Android pendiente.
- Estado: [COMPLETADO: reglas globales, selector de paleta, persistencia, CI/E2E aprobados y Render LIVE; prueba visual humana Android pendiente].


## 30-11-2026 — Corrección de selector no visible en detalle de Teoría
- Causa identificada: el encabezado global que contenía el selector se oculta durante la vista de detalle de tema.
- Corrección: selector de apariencia adicional en el encabezado del detalle, sincronizado con el selector global y con persistencia común; paleta extendida a títulos de sección, temas, navegación activa, texto y expresiones italianas.
- Archivos modificados: `index.html`, `src/app.js`, `src/styles.css`, `tests/browser/e2e.js`.
- Validación: CI Tests y Browser E2E aprobados en commit `7c2b9cdfc3f04c529e60ea3f7d80439d285f5bcd`.
- Render: deploy `dep-dc70l1l9fdbs738ffcd0` [LIVE], mismo commit. Variables/build sin cambios.
- Estado: [COMPLETADO: corrección publicada y validada; pendiente únicamente revisión visual humana en Android].


## 30-11-2026 — Ajuste responsive de tablas Pasado/Futuro y zona de lectura
- Solicitud: corregir el dimensionamiento de las tablas de Pasado y Futuro, y evitar que el texto final de Futuro quede tapado por los controles Anterior/Siguiente.
- Implementación: se identifican explícitamente las tres tablas de Pasado (formación, auxiliares y participios) y la tabla de cuatro columnas de Futuro. Se establecen proporciones de columna específicas según su función, manteniendo table-layout: auto, ancho máximo del contenedor y ajuste de texto.
- Lectura: se reduce la altura máxima del área desplazable y se amplía el espacio de desplazamiento inferior a 132 px para que el contenido final quede fuera de la zona fija de navegación.
- Archivos de código: src/app.js, src/theory-polish.css, tests/browser/e2e.js.
- Pruebas añadidas: proporciones relativas de columnas, ausencia de overflow, y geometría/espacio de scroll entre el área de lectura y los controles fijos.
- Commits de código/pruebas: d2ed6df25995f0a81b920245ad60a106712f1d9f, 7881aed0608d25c549c6ee42f9540f7181ccd3c7, 06015d7bcd1a79992d3b36151249f8273d3e5577.
- Render Preview: LIVE en deploy dep-dc70r559el5s739tj7ig, commit 06015d7bcd1a79992d3b36151249f8273d3e5577. Build npm install y arranque npm start correctos; servicio informa LIVE. No se modificaron variables de entorno ni comandos/configuración de build.
- CI/E2E: se agregaron aserciones específicas, pero el estado de checks de GitHub no devolvió resultados verificables para este commit; no se declara la suite aprobada.
- Estado: [COMPLETADO: corrección publicada y Render LIVE; ejecución E2E automatizada y revisión visual humana Android pendientes].


## 01-12-2026 — Reversión de recortes en tablas y lectura de Teoría
- Incidencia: el ajuste anterior provocó cortes de palabras en encabezados y recorte del contenido superior/inferior. Se identifica como regresión el uso de `overflow-wrap:anywhere`, anchos porcentuales agresivos y altura máxima calculada para el área de lectura.
- Corrección: los encabezados y celdas vuelven a ajustar líneas en límites de palabra (`overflow-wrap: break-word`, `word-break: normal`); se ajustan tipografía y padding de encabezados para móvil. Las tablas Pasado/Futuro conservan columnas predecibles sin dividir palabras normales.
- Lectura: se elimina la altura máxima artificial y el scroll interno limitado. El contenido vuelve al flujo normal del documento y se añade espacio final real para que los controles fijos no cubran el último bloque.
- Archivos de código: `src/theory-polish.css`, `tests/browser/e2e.js`. Se añadieron verificaciones para texto íntegro en encabezados y flujo de lectura sin max-height.
- Commit de código/pruebas: `d42919caca3bcff7675d1f7dcfb6047080b245e5`.
- Render: deploy `dep-dc711tvlot8c73ce150g` para el commit indicado; estado observado durante el registro: `build_in_progress`. No se declara LIVE hasta verificar finalización.
- CI: no se encontraron estados/checks publicados para este commit. Validación visual Android pendiente.
- Estado: [PENDIENTE: confirmar Render LIVE y revisión visual humana de tablas Pasado/Futuro en Android].


## 01-12-2026 — Recuperación de columnas proporcionales y espacio final compacto
- Solicitud: recuperar la distribución de columnas según el contenido (etiquetas breves con menos ancho y frases largas con más espacio) y reducir el espacio final de lectura a una cuarta parte del actual.
- Implementación: se restablece `table-layout: auto` para todas las tablas de Teoría, se eliminan los anchos porcentuales específicos de Pasado/Futuro mediante una regla final común y se usa ajuste de línea entre palabras (`overflow-wrap: break-word`, `word-break: normal`). Se restaura el contrato tipográfico compartido: encabezados 14 px, cuerpo 15 px, padding 8 × 10 px. El espacio final del detalle pasa de 180 px a 45 px, más el inset seguro del dispositivo.
- Archivos de código/pruebas: `src/theory-polish.css`, `tests/browser/e2e.js`. Se adaptan las pruebas para comprobar layout intrínseco, ausencia de clipping y gap de 45 px, sin exigir una columna fija predeterminada.
- Commits: implementación/layout `e76e70ab212ef89004c8eeacd6a08067c160d1a6`; tipografía común `e341b7e911fbb123c98596d47da333122afbe8a7`; criterios E2E `de875ee5501bf5866c71ffab3e076182481090bf`.
- Validación: `npm run check` y `npm test` aprobados para `e341b7e` y `de875ee` (workflow [46557413241](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46557413241) en el HEAD `de875ee`). Browser E2E del commit `e341b7e` detectó una expectativa obsoleta de columna de demónimo; se reemplazó por una comprobación de layout automático y no se fuerza un ancho por columna. El nuevo Browser E2E [46557413131](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46557413131) seguía en ejecución al registrar esta entrada.
- Render Preview LIVE: deploy `dep-dc72ij17lnhs73bhg2e0`, commit de aplicación `e341b7e911fbb123c98596d47da333122afbe8a7`. No se modificaron variables, comandos ni configuración de build.
- Validación visual humana Android pendiente.
- Estado: [PENDIENTE: completar Browser E2E y confirmar visualmente en Android la distribución proporcional de columnas y el espacio final reducido].


## 01-12-2026 — Estado final de ajuste proporcional de tablas
- Seguimiento de implementación: se conservó `table-layout: auto` y el ancho intrínseco proporcional. Los encabezados mantienen saltos entre palabras; el contenido de celdas y los objetivos de pronunciación permiten saltos de emergencia únicamente cuando el ancho móvil lo exige, con `word-break: normal`. Se corrigió la regla de padding para que 8 × 10 px se aplique a la celda y no a cada elemento inline interno.
- Commits de implementación: `e76e70ab212ef89004c8eeacd6a08067c160d1a6`, `e341b7e911fbb123c98596d47da333122afbe8a7`, `99d4ed1eff425be952af41ce66a69f4a7f263295`, `bb46136081f5c1bcc48a990cd1e0bbc66e319ab9`, `000c8154d885bf77a30d28f705f991657fcd8e01`; ajuste de pruebas: `de875ee5501bf5866c71ffab3e076182481090bf`.
- CI Tests (`npm run check` + `npm test`) aprobado para el HEAD de código `000c8154`, workflow [46557913683](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46557913683). Browser E2E [46557913663](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46557913663) continúa en ejecución en el paso de instalación/ejecución de Chromium; no se declara aprobado. Dos ejecuciones E2E anteriores detectaron aserciones desactualizadas o desbordamiento; se corrigieron las expectativas y el CSS, pero falta el resultado final de la última ejecución.
- Render Preview LIVE: deploy `dep-dc72l0q9lscs739q8ihg`, commit `000c8154d885bf77a30d28f705f991657fcd8e01`. Build y deploy correctos. Sin cambios en variables ni configuración de build.
- Validación visual humana Android pendiente.
- Estado: [PENDIENTE: resultado Browser E2E y revisión visual Android de proporciones, legibilidad y espacio inferior].


## 01-12-2026 — Ajuste de padding y saltos de palabra en Pasado/Futuro
- Solicitud: corregir palabras partidas en el contenido de tablas Pasado y Futuro, reduciendo el padding horizontal sin perder columnas proporcionales.
- Cambio: padding horizontal de 10 px a 4 px por lado (vertical permanece en 8 px) solo en tablas Pasado/Futuro; `table-layout:auto` se mantiene. Se cambia `overflow-wrap:anywhere` a `break-word` para celdas y objetivos italianos de estas tablas, priorizando saltos entre palabras y usando salto de emergencia solo para tokens no divisibles.
- Archivos: `src/theory-polish.css`, `tests/browser/e2e.js`.
- Commit: `a2c7cee8db7d18d8f03a3634d16816d8ba5d8ba3`.
- CI Tests aprobado [46564616346](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46564616346). Browser E2E [46564616082](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46564616082) en ejecución al registrar.
- Render deploy `dep-dc73dul6e07s73dkeph0` en `update_in_progress`; no se declara LIVE todavía. No se modificaron variables ni configuración de build.
- Validación visual humana Android pendiente.
- Estado: [PENDIENTE: confirmar E2E, deploy LIVE y legibilidad de Pasado/Futuro en Android].


## 9. Regla global de tablas sin división de palabras (01-12-2026)
- Solicitud: revisar todos los temas y garantizar que ninguna palabra se corte por ningún motivo. Reducir el padding horizontal a 4 px por lado y, si la tabla no cabe, permitir desplazamiento horizontal de la tabla completa manteniendo fijo el viewport de la aplicación.
- Implementación: wrapper desplazable individual para cada tabla, ancho intrínseco automático y proporcional, 4 px de padding horizontal y 8 px vertical; overflow-wrap normal, word-break normal, hyphens none, sin porcentajes de columnas. El scroll horizontal queda contenido en cada tabla.
- Alcance: todas las tablas presentes y futuras de Teoría; revisión de Unidades 1–3 (17 temas desarrollados). Unidades 4–6 heredarán el contrato CSS al incorporar contenido.
- Archivos: src/theory-polish.css, src/theory-polish.js, tests/browser/e2e.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md y README.md.
- Validación: Render Preview LIVE en deploy dep-dc73l5uq1p3s73dt38a0 para el commit 637e7e14b40d9bc605ff4b2c7e8eafffc685d51e; build y deploy correctos. No hay estado CI/Browser E2E verificable para el HEAD actual. Prueba visual Android pendiente. Sin cambios de variables ni configuración de build.
- Estado: [PENDIENTE: validar CI/Browser E2E y revisión visual humana Android].


## 10. Prioridad de ajuste de frases antes del scroll horizontal (01-12-2026)
- Corrección solicitada: se aclara que el scroll horizontal no es la respuesta a frases largas. Las frases deben ocupar renglones adicionales dentro del viewport y las columnas deben repartirse proporcionalmente; scroll solo si palabras/etiquetas indivisibles no caben completas ni con padding horizontal de 4 px.
- Implementación: tablas con `width:100%`, `min-width:min-content`, `table-layout:auto`, padding 4 × 8 px, `overflow-wrap:normal`, `word-break:normal`, `hyphens:none`; cada tabla mantiene su wrapper `overflow-x:auto` como fallback de desbordamiento intrínseco.
- Alcance: regla CSS global para todos los temas de Teoría (Unidades 1–3 desarrolladas y contenido futuro). Actualizados PRODUCT_SPEC.md y HUMAN_TEST_PLAN.md; E2E verifica min-content y ajuste antes del scroll.
- Archivos de código: `src/theory-polish.css`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación: pendiente CI/Browser E2E y Render LIVE; revisión visual Android pendiente. Sin cambios de variables ni configuración de build.
- Estado: [PENDIENTE: validar pruebas, publicación y revisión visual Android].


## 11. Selector de color como icono (01-12-2026)
- Solicitud: sustituir el selector de texto «Apariencia/Color» por un icono de paleta en la esquina superior derecha, inmediatamente a la izquierda del control de audio.
- Implementación: icono SVG de paleta en el encabezado global y en la cabecera del detalle de Teoría; ambos abren un diálogo compacto con «Estándar» y «Verde». Se mantiene persistencia local y sincronización del tema.
- Pruebas E2E actualizadas para comprobar presencia/orden del icono y cambio de ambas paletas. Pendiente ejecutar CI/Browser E2E y confirmar Render LIVE; revisión visual Android pendiente.
- Archivos: index.html, src/app.js, src/styles.css, tests/browser/e2e.js, PRODUCT_SPEC.md, PROJECT_STATUS.md y README.md.
- Estado: [PENDIENTE: validación automatizada, deploy LIVE y revisión visual Android].


## 12. Corrección de E2E del icono de paleta y sincronización Preview (01-12-2026)
- Reporte: el usuario indicó que Preview no reflejaba el icono de paleta.
- Diagnóstico comprobado: Render seguía LIVE en el commit anterior `4cea67be4d157ab67be229f6a4f8c744e7644eaa`; el HEAD de GitHub ya contenía el cambio `998fb05d787137ee661ab7e991d2fa0219b26bf7`, pero no había deploy asociado. La prueba Browser E2E del HEAD falló porque conservaba cuatro referencias al selector eliminado `#appearance-select` (línea 109, timeout 30 s).
- Corrección: E2E usa ahora el icono global y el diálogo para comprobar selección inicial, cambio a Verde, persistencia tras recarga y retorno a Estándar; la prueba de cabecera de Teoría verifica icono a la izquierda de audio y selección desde detalle.
- Estado actual: [PENDIENTE: ejecutar Browser E2E corregido, esperar auto-deploy Render (autoDeploy=yes, trigger=commit), verificar commit LIVE y revisión Android].
- No se modifican variables ni configuración de build.


## 13. Ajuste de capas y cuadrícula de iconos de cabecera (01-12-2026)
- E2E corregido identificó una segunda incidencia: el encabezado sticky de Teoría (z-index 40) se superponía al encabezado global y bloqueaba el toque del icono de paleta. Además, la cabecera de detalle reservaba tres columnas, sin un slot independiente para la paleta.
- CSS corregido: encabezado global elevado a z-index 50; detalle de Teoría con cuatro columnas explícitas para volver, título, paleta y audio, en ese orden. Se ajusta E2E para comprobar posición física sin solapamiento.
- Render Preview LIVE confirmado: deploy `dep-dc744d15efls73f6rudg`, commit `d5b5b1e6c2400d578d249d1bd8a993a5f4c35e35`. Tests aprobados para el mismo HEAD. Browser E2E falla en la aserción de padding horizontal de encabezados de tablas (espera 4 px), antes de completar la validación del detalle; las comprobaciones globales de selector/persistencia pasan. La validación física de posición de paleta/audio y la revisión táctil Android siguen pendientes.
- Estado: [PENDIENTE: resolver aserción E2E de padding, completar E2E y revisión táctil Android].


## 14. Icono de paleta y ajuste de tablas personales/Pasado (01-12-2026)
- Se reemplazó el SVG monocromático por una paleta de pintor con base cálida y cuatro manchas de pintura (rojo, amarillo, azul y verde), en encabezado global y detalle de Teoría.
- «Edad y procedencia»: se eliminaron saltos manuales en las preguntas informales/formales, se añadió selector específico y se equilibraron las dos columnas al 50 %, con alineación vertical superior.
- Segunda tabla de «Passato prossimo» («Elección del auxiliar»): ancho completo, distribución 23 % / 77 % para reducir el margen derecho y dar al ejemplo el espacio disponible.
- Se añadió comprobación E2E de las cuatro manchas y sus colores. No se modifican variables ni configuración de build.
- Validación automatizada, Browser E2E y deploy LIVE pendientes en esta rama; revisión visual Android pendiente.
- Estado: [PENDIENTE: ejecutar npm run check, npm test y Browser E2E; confirmar Preview Render y revisar visualmente en Android].


## 15. Geometría estable de cabecera en detalle de Teoría (01-12-2026)
- Reporte: al seleccionar un tema, el título «Teoría» y el icono de paleta se desplazaban ligeramente respecto de su posición esperada.
- Diagnóstico: la cabecera del detalle combinaba una cuadrícula de cuatro columnas con reglas responsive heredadas; el título se centraba en el espacio restante y no en el viewport.
- Corrección: cabecera de 48 px con título centrado respecto del viewport; botón Volver anclado a la izquierda y paleta/audio anclados en slots fijos a la derecha. Se conserva la paleta SVG multicolor.
- E2E ampliado para comprobar altura fija, centrado del título y alineación vertical de paleta/audio.
- Preview Render no refleja todavía la rama de checkpoint: el servicio sigue desplegando `feature/mobile-bottom-navigation`. PR #9 está divergido respecto de su base y reporta estado `dirty`; no se integra ni publica hasta resolver esa divergencia y validar pruebas.
- Estado: [PENDIENTE: resolver divergencia del PR, ejecutar npm run check, npm test y Browser E2E; publicar en Render y revisar visualmente en Android].


## 01-12-2026 — Reequilibrio de la segunda tabla de Passato prossimo
- Solicitud: corregir la distribución desproporcionada de las celdas en la tabla «Elección del auxiliar».
- Cambio: se reemplaza la proporción 23/77 por 30/70, con la primera columna reservada al auxiliar y la segunda al ejemplo; ambas celdas se alinean arriba. La regla global de tablas no cambia.
- E2E: se verifica que solo esta tabla use layout fijo y que sus columnas queden dentro de tolerancia 28–32 % / 68–72 %; las otras tablas de Passato mantienen layout automático.
- Validación: `npm run check`, `npm test` y Browser E2E aprobados en el commit `dc1da78`; Render no ha registrado un deploy nuevo y la revisión visual Android sigue pendiente.
- Estado: [PENDIENTE: publicar en Render y completar revisión visual Android].


## 16. Presente habitual — tabla de terminaciones agrupadas (01-12-2026)
- Cambio aprobado e implementado en la rama activa: la tabla de Presente habitual pasa de tres columnas con conjugaciones completas a una tabla de terminaciones con encabezado agrupado y celdas combinadas reales para las terminaciones compartidas.
- Se añaden seis ejemplos aplicados bajo la tabla, con fragmentos italianos individualmente pronunciables, y una nota breve para distinguir el patrón `dormire` de los verbos en `-ire` que añaden `-isc-`.
- Estética: tarjetas compactas de ejemplos en la paleta clásica/Estándar; se conservan colores coherentes al activar Verde.
- Archivos de implementación: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y `PROJECT_STATUS.md`; README se actualizará al cierre de la iteración.
- Validación automatizada aprobada: `npm run check`, `npm test` y Browser E2E pasan en el commit `dc1da78`. Render no ha registrado un deploy nuevo; revisión visual Android pendiente. Sin cambios en variables ni comandos de build.
- Estado: [PENDIENTE: publicar en Render y completar revisión visual Android].


## 17. Futuro simple — terminaciones compartidas (01-12-2026)
- La tabla de Futuro simple se simplifica de tres columnas de conjugaciones completas a una única columna de terminaciones compartidas por -are, -ere e -ire.
- Se añaden seis ejemplos de aplicación debajo, una explicación de la transformación de la raíz (incluido el cambio -are → -er-) y se conserva la nota de raíces irregulares junto a los ejemplos contextuales.
- Comparte las tarjetas y paleta clásica/Estándar de Presente habitual; se mantiene compatibilidad con Verde.
- Archivos: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md`. README se actualizará al cierre.
- Validación: `npm run check`, `npm test` y Browser E2E aprobados en el commit `dc1da78` (GitHub Actions: Tests `46639616551`, Browser E2E `46639616521`). Render sigue en el deploy anterior (`30f429a`); la revisión visual Android queda pendiente. Sin cambios en variables ni comandos de build.
- Estado: [PENDIENTE: publicar en Render y completar revisión visual Android].


## 02-12-2026 — Regla estricta global de tablas y ejemplos de conjugación
- Checkpoint previo guardado en checkpoint/palette-and-table-refinement-2026-12-01, commit 89b57aa7696b0e9be8feffc8ae5fe9e0d86e7851; se conserva el punto de respaldo anterior en su historial.
- Implementación en feature/mobile-bottom-navigation: tablas con table-layout: auto, ancho intrínseco mínimo, columnas proporcionadas por el contenido global, palabras indivisibles y scroll horizontal solo dentro del contenedor de cada tabla cuando el mínimo intrínseco supera el viewport. Se retiran los layouts fijos 50/50 y 30/70 de las tablas Edad/procedencia y Auxiliar.
- Los ejemplos de aplicación de Presente habitual y Futuro vuelven al formato tabular bilingüe Italiano / Español, con seis filas, traducciones y pronunciación táctil individual.
- E2E actualizado para comprobar layout automático global, reglas anti-corte/anti-guionado, contenedor de scroll y formato tabular de los ejemplos.
- Archivos de implementación y especificación: src/app.js, src/theory-polish.css, tests/browser/e2e.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md.
- Commit de implementación: 5adcb1c9b502fe07a6a85ec55029a86abb3de0e0.
- Validación final para el HEAD efe8b31: Tests (npm run check y npm test) aprobados en [46923770473](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46923770473); Browser E2E aprobado en [46923770689](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/46923770689). Las primeras ejecuciones detectaron aserciones desactualizadas sobre mayúsculas de encabezados y layout fijo 30/70; ambas se corrigieron y la ejecución final quedó aprobada.
- Render Preview LIVE: deploy dep-dc848017lnhs738rc7q0, commit efe8b31a77fb841db13f7c4cc5abac457c270ce7. Build npm install y arranque npm start correctos. No se modificaron variables ni configuración de build.
- Revisión visual y táctil humana en Android pendiente.
- Estado: [COMPLETADO: regla aplicada, ejemplos tabulares restaurados, Tests/E2E aprobados y Render LIVE; revisión visual Android pendiente].


## 02-12-2026 — Opción A para terminaciones y propuesta visual de tablas de ejemplos
- Checkpoint actualizado antes de editar: commit `ffe4e02153e9782674ad292144da9cf15ff6fbe4`, conservado en la referencia existente `checkpoint/palette-and-table-refinement-2026-12-01`; incluye el HEAD funcional anterior `d1838a155ff4255a4b1da48299221036701342d4` como segundo padre. No se creó otra rama.
- En Presente habitual se aplicó la opción A: separadores verticales de 2 px entre las columnas diferenciadas de `-are`, `-ere` y `-ire`, sin cambiar paleta ni romper celdas combinadas.
- Futuro permanece intacto. Los ejemplos de Presente y Futuro continúan como tablas bilingües Italiano / Español.
- Se revisó la tabla normal de referencia y se presentaron tres propuestas para diferenciar solo las tablas de ejemplos. La elección queda pendiente del usuario; no se aplicó un estilo de ejemplos.
- Archivos de código: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md`, `README.md`.
- Commits de código/pruebas: `e0f86ee98f72b15ea0a92bba8d8b17d1d6973d6c`, `9dfa5401510b1a53ec0d360abd98366c994b0507`, `97c8e0d5d117207405e84fdbf79dd57aa174b2f4`, `75fc7f139c06ccb3cfb529879191e65a5f43a783`.
- Tests (incluye `npm run check` y `npm test`) aprobados: [47000900006](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47000900006). Browser E2E aprobado: [47000899901](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47000899901).
- Render: el servicio mantiene auto-deploy habilitado, pero no se ha registrado un deploy nuevo para el HEAD `75fc7f1`; el último LIVE conocido sigue en `efe8b31` (deploy `dep-dc848017lnhs738rc7q0`). No se modificaron variables ni configuración de build. No se fuerza un deploy manual mientras auto-deploy está habilitado.
- Revisión visual/táctil Android pendiente.
- Estado: [PENDIENTE: Render aún no sincroniza el HEAD nuevo; falta elegir y aplicar el esquema visual de tablas de ejemplos y completar revisión Android].


## 03-12-2026 — Refuerzo visual de terminaciones y esquema 1 global para ejemplos
- Checkpoint previo a cambios: `bcf153e53a022e8d07a3941585152ec9ce8a920b`, guardado en la referencia técnica existente `checkpoint/palette-and-table-refinement-2026-12-01`, con el HEAD funcional previo `570f1080b6bfb68e7e8573f89a6b826141d1b8d5` preservado como segundo padre. No se creó otra rama.
- Se reforzó la opción A de Presente habitual: separadores sólidos de 3 px y color visible entre las celdas de terminaciones diferenciadas; las celdas combinadas siguen intactas.
- Se aplicó el esquema 1 a todas las tablas de ejemplos que usan la clase compartida, incluida la tabla especial de ejemplos de adjetivos: acento lateral de 4 px y alternancia de filas suave. La tabla normal de referencia y las terminaciones de Futuro quedan excluidas.
- Archivos de implementación: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Commits de implementación y pruebas: `a4227aee3b53795f5beb8ea1c4f5f79cb74ac93a` (clase común de ejemplos), `ead5d551ee8b1ec24e5e89b787fcbeb012c855f8` (CSS), `afd89c7b07f2acde402238f3a8af0955566d2033` (aserciones globales), `1e852ba8b342315dd4a854ed3b0cc0fe6463bed8` (expectativa 3 px). Documentación de producto y test plan: `2453d9d736d5b032dbc405acc48ea94d2b7a6073`, `47e3086e276fc96daa883f81000373543650fa6d`.
- Tests (check + unitarios) aprobados: [47044351255](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47044351255). Browser E2E aprobado: [47044351287](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47044351287). El primer E2E detectó una aserción antigua de 2 px; se actualizó a 3 px y la ejecución final quedó aprobada.
- Render Preview: el servicio `adaptive-language-tutor-preview-5b3d` sigue conectado a `feature/mobile-bottom-navigation` con auto-deploy habilitado, pero al verificar no existía un deploy nuevo del HEAD `1e852ba8`; el último LIVE sigue siendo `efe8b31a` / `dep-dc848017lnhs738rc7q0`. No se modificaron variables ni configuración de build. La sincronización de Render queda pendiente de confirmación automática del proveedor.
- Revisión visual y táctil humana en Android pendiente.
- Estado: [PENDIENTE: Render no ha iniciado el deploy del HEAD actual; falta confirmar que el nuevo esquema visual aparece en el Preview y completar la revisión Android].

## 03-12-2026 — Corrección de jerarquía visual de tablas
- `src/theory-polish.css`: fondo uniforme en la columna/celdas de terminaciones del Presente; encabezados alineados tipográficamente con las tablas comunes; se elimina el fondo, padding y marco redundante de los contenedores de ejemplos de Presente/Futuro y adjetivos.
- `tests/browser/e2e.js`: nuevas aserciones para color uniforme, tipografía común y ausencia de tarjeta exterior.
- Commit CSS: `e07e7a32e29d65397fef0acc8f9cabbe98c7dc59`. Commit E2E: `cafcc1e751257e5b41129cad07dc6251a11a57ea`.
- Checkpoint previo: `1cd76e238eaa3b230813315ce887c3be3e186ed3` en `checkpoint/palette-and-table-refinement-2026-12-01`.
- Estado: [PENDIENTE: ejecutar CI/E2E y confirmar Render LIVE].


## Teoría — revisión de conjugaciones y tablas (03-12-2026)
- [ ] Unidad 2: abrir «Avere: expresar edad y posesión»; comprobar conjugación completa, incluida la forma formal Lei, y ejemplos de edad y posesión.
- [ ] Unidad 3: abrir «Fare y andare: verbos frecuentes»; comprobar las siete formas de ambos verbos y los ejemplos de uso cotidiano.
- [ ] Unidad 2: en «Artículos y adjetivos», comprobar que el texto de las tablas (incluidos ejemplos y traducciones dentro de celdas) tiene el mismo tamaño que los párrafos explicativos.
- [ ] Unidad 3: en «Presente habitual», comprobar que cada separador vertical es una única línea fina, sin efecto sombreado doble.
- [ ] Unidad 3: en «Presente habitual» y «Futuro simple», comprobar que las explicaciones de terminaciones forman parte de la introducción y no aparecen en recuadros o notas sombreadas al pie.
- [ ] Verificar legibilidad, scroll vertical y ausencia de scroll horizontal innecesario en Android.


## Revisión de ejemplos y tipografía — 03-12-2026
- [ ] Artículos y adjetivos: comparar visualmente el cuerpo de sus tablas con el de la tabla de conjugación de Avere; ambos deben tener el mismo tamaño (15 px).
- [ ] Presente habitual: confirmar que existe una sola tabla titulada «Ejemplos», con seis aplicaciones de conjugación y tres ejemplos de rutina.
- [ ] Futuro simple: confirmar que existe una sola tabla titulada «Ejemplos», con seis aplicaciones y tres ejemplos contextuales.
- [ ] Revisar el resto de temas: cada sección de ejemplos debe titularse exactamente «Ejemplos» y no debe haber más de una tabla de ejemplos por tema.
- [ ] Verificar legibilidad, jerarquía y desplazamiento de las tablas en Android.


## Passato prossimo y formato de ejemplos — 03-12-2026
- [ ] Pasado: comprobar que la elección entre `avere` y `essere` está explicada en la introducción.
- [ ] Pasado: comprobar que la tabla de auxiliares está dentro de «Ejemplos», unificada con los ejemplos contextuales y con traducción española.
- [ ] Expresiones: comprobar que las tablas de Saludos y despedidas, Decir el nombre, Cómo estás y Edad y procedencia usan el acento lateral y la alternancia suave del esquema visual 1.
- [ ] La hora: comprobar que las cinco expresiones básicas y los cinco ejemplos contextuales aparecen juntos en una única tabla «Ejemplos».
- [ ] Verificar en Android que las tablas conservan el tamaño de texto común, el ajuste por palabras completas y el scroll horizontal solo cuando sea imprescindible.


## Introducciones y tabla de pasado — 03-12-2026
- [ ] Passato prossimo: comprobar que «Ejemplos» solo tiene las columnas Italiano / Español y conserva las cinco filas.
- [ ] Revisar las introducciones de todos los temas desarrollados: lectura breve, ordenada y sin comentarios de currículo o nivel.
- [ ] Futuro simple: confirmar que se explica la formación de la raíz y terminaciones sin la mención «En A1».
- [ ] Comprobar que las reglas necesarias (terminaciones, elección del auxiliar y concordancia) siguen presentes y se entienden.


## Revisión de paletas y jerarquía del menú (04-12-2026)
- [ ] Abrir el selector y confirmar que solo existen Por defecto y Verde, en ese orden; no deben aparecer Naranjo ni Naranjo monocolor.
- [ ] En cada paleta, comparar el título de sección, la celda del nivel y las celdas de unidad: sección/nivel deben usar el tono más oscuro; la celda del nivel debe tener fondo oscuro y texto blanco; unidad debe tener fondo claro, número/flecha oscuros y título en tono medio.
- [ ] Expandir una unidad y comprobar que los temas conservan el tono medio de la paleta, sin fondo de tarjeta propio; hover debe ser más claro que la unidad.
- [ ] Comparar los mismos roles cromáticos entre Por defecto y Verde; la jerarquía semántica no debe cambiar al cambiar de paleta.
- [ ] Confirmar que los iconos ABC siguen azul/naranja/verde, el libro SVG rojo y los globos SVG café.
- [ ] Confirmar que una preferencia antigua guardada como Naranjo o Naranjo monocolor se convierte a Por defecto tras cargar la aplicación.


## Revisión de dos paletas y tablas verdes (04-12-2026)
- [ ] Confirmar que el selector muestra solo Por defecto y Verde.
- [ ] Confirmar que una preferencia guardada como Azul migra a Por defecto al iniciar.
- [ ] En Verde, comprobar que el fondo de la celda del título de nivel coincide exactamente con el fondo de pantalla (#EAF3F0), manteniendo el texto verde oscuro.
- [ ] En tablas de Verde, comprobar encabezados verde claro (#DCECE7) con texto verde oscuro (#245F59).
- [ ] En presente y futuro, comprobar que las celdas de terminaciones destacadas usan el tono de énfasis #DCECE7.
- [ ] En tablas de ejemplos, comprobar acento lateral verde (#39877A) y alternancia de filas verde muy claro/blanco.
- [ ] Comprobar que Por defecto conserva sin cambios sus colores y que los iconos ABC, libro y diálogo mantienen sus colores semánticos.

 
## Corrección de títulos y nivel en paleta Verde (04-12-2026)
- [ ] En Teoría, comprobar que el fondo del título de sección coincide con el fondo de pantalla (`#EAF3F0`) y el texto es `#245F59`.
- [ ] Comprobar que la celda «Nivel A1 · Principiante» usa fondo verde oscuro `#245F59` y texto blanco.
- [ ] Comprobar que unidades y temas mantienen sus tonos claros/medios y que Por defecto no cambia.


## Ajustes de paleta Verde (05-12-2026)
- [ ] Comprobar que toda la franja sticky del título «Teoría», incluidos los márgenes/espacios superior e inferior, tenga fondo `#EAF3F0` sin bandas de otro color.
- [ ] Comprobar encabezados de tablas con fondo `#A8CEC4` y texto `#174B45`, tanto en tablas de presente como de futuro y tablas generales.
- [ ] Confirmar que las celdas destacadas de terminaciones siguen en `#DCECE7`, y que Por defecto mantiene sus encabezados `#A9C7E5`/`#12365A`.


## 05-12-2026 — Prueba humana de ajustes unificados de audio
- Abrir el selector Audio desde Teoría, Entrenamiento y cabecera principal: debe existir un solo icono visible por pantalla activa y desplegar el mismo panel.
- Comprobar que Volumen de música modifica solo la pista ambiental y no cambia el volumen TTS.
- Activar y desactivar Música de fondo: debe iniciar/pausar la pista sin cambiar el estado de Lectura en voz alta.
- Activar y desactivar Lectura en voz alta: debe controlar TTS sin iniciar ni detener la música.
- Confirmar que Música aparece en ON al iniciar la aplicación, intenta reproducirse automáticamente y conserva su preferencia al recargar; OFF debe pausar la pista y mantenerse al recargar.
- En Android, probar con el teléfono en silencio, con volumen multimedia bajo/alto, al bloquear/desbloquear la pantalla y al volver a la app; registrar si el navegador bloquea el inicio de audio o interrumpe la reproducción.


## 06-12-2026 — Corrección de autoplay y volumen general
- Al abrir la app, comprobar si la música inicia automáticamente. Si Android bloquea autoplay, tocar cualquier parte de la app y confirmar que la música comienza sin abrir el panel.
- Abrir Audio y comprobar que Música refleja el estado solicitado, incluso si Android bloquea temporalmente autoplay; el estado ON debe mantenerse y el primer toque debe permitir reintentar. OFF debe pausar la pista.
- Mover Volumen general a 0, 1, 25, 50, 75 y 100 %. Verificar incremento lineal audible en Android y que 0 silencia sin pausar la pista.
- Confirmar que el volumen de música afecta solo a la pista y que el volumen TTS permanece independiente.
- Comprobar que el panel muestra «Volumen de música», «Música», «Lectura» y «Motor de voz», sin texto auxiliar debajo de los interruptores.
- Repetir tras recargar y volver desde segundo plano; comprobar que el volumen persistido no salta ni se modifica solo.

## 06-12-2026 — Música limitada al primer plano
- Iniciar la aplicación y permitir que la música comience; cambiar a otra aplicación o enviar el navegador a segundo plano. La música debe pausarse al ocultarse la página.
- Volver a la aplicación: si Música permanece ON, la pista puede reanudarse; si está OFF, debe permanecer pausada.
- Cerrar la pestaña/app o navegar fuera de la página: el evento `pagehide` debe pausar la pista y no debe quedar audio en segundo plano.
- Repetir en Android Chrome y como PWA instalada, con pantalla bloqueada y al cambiar a otra aplicación. Confirmar que no hay reproducción de fondo.
- Confirmar que cambiar de sección dentro de la app no pausa la música; la restricción solo se aplica al abandonar el primer plano.


## 06-12-2026 — Playlist de música ambiental
- Confirmar que Música inicia con «Andante cantabile» de Hoffstetter (Op. 3 n.º 5, II).
- Al terminar esa pista, comprobar que comienza «Air on the G String» de Bach sin intervención.
- Al terminar Bach, comprobar que la reproducción vuelve a Hoffstetter y continúa en loop.
- Desactivar Música durante cualquiera de las dos pistas: debe detener la reproducción y no avanzar mientras esté OFF.
- Volver a activar Música: debe continuar desde la pista seleccionada, sin alterar el estado de Lectura ni el volumen general.
- Repetir en Android Chrome y PWA instalada; comprobar la transición entre pistas y que no se produce un silencio prolongado.

## Audio en iPhone y Android

1. Iniciar la playlist y confirmar que la música queda claramente por debajo de la voz TTS.
2. En Safari de iPhone, tocar una palabra o frase italiana: la música debe pausarse antes de la voz, la pronunciación debe completarse sin cortes y la música debe reanudarse al terminar.
3. Reproducir una secuencia TTS de varias frases: la música debe permanecer pausada durante toda la secuencia y reanudarse solo al terminar el último segmento.
4. En Chrome de Android, confirmar que la música sigue mezclándose durante TTS. En ambos navegadores, activar/desactivar Música debe respetar la preferencia del usuario.
5. Cambiar el volumen de música y recargar: debe persistir sin modificar el volumen TTS.


## 06-12-2026 — Contraste de filas alternas en tablas de ejemplos
- En Por defecto, abrir un tema con tabla «Ejemplos» y comprobar que las filas alternas usan azul claro #E2ECF6, claramente distinto del fondo de pantalla #F3F6FA; las filas intermedias permanecen blancas.
- Cambiar a Verde y comprobar que las filas alternas usan verde claro #DCECE7, claramente distinto del fondo de pantalla #EAF3F0; las filas intermedias permanecen blancas.
- Repetir en tablas de ejemplos normales y de adjetivos. Confirmar que las tablas de referencia y las tablas de terminaciones no reciben este estilo.


## 06-12-2026 — Correcciones de compatibilidad Safari (audio, TTS y barra inferior)
- En Safari de iPhone, activar Música y tocar varias palabras/frases italianas. La música debe pausarse antes de TTS, la frase debe escucharse completa y la pista debe reanudarse al terminar. En secuencias, no debe reanudarse entre segmentos. Si Música está OFF o la página oculta, no debe reiniciarse.
- Verificar que la página configura la sesión de audio como playback cuando `navigator.audioSession` existe; si no existe, el flujo debe continuar sin error.
- Escuchar frases cortas y largas en italiano: Safari debe usar velocidad 0.84 y tono neutro; comprobar inteligibilidad y naturalidad. Chrome debe conservar su velocidad previa.
- En Safari, cambiar de Teoría a Estadísticas y volver: la música debe continuar. Enviar Safari a segundo plano o cerrar la pestaña: la recuperación automática no debe reactivar la música.
- Revisar la barra inferior en iPhone: cinco posiciones equidistantes, cajas de icono uniformes de 32 px y el SVG del mapa dentro de una caja de 26 px, sin solaparse con el selector central ni desplazarse verticalmente.
- Repetir la comprobación visual en Chrome Android para confirmar que la corrección no altera su distribución.

## 11-12-2026 — Prueba humana del motor Edge MP3

1. Abrir Ajustes de audio y confirmar que «Edge MP3 (online)» es el motor inicial. Cambiar a «Voz del dispositivo» y volver a Edge; ambos motores deben seleccionarse sin alterar el estado de Lectura ni Música.
2. En Teoría, tocar palabras, frases largas y variantes italianas separadas por «/». Cada toque debe solicitar solo su propio texto y reproducirlo en italiano, sin leer la celda completa.
3. Reproducir una secuencia de segmentos mixtos de prueba: español es-CL seguido de italiano it-IT. Confirmar voces y orden correctos; las traducciones no marcadas como segmento de audio no deben pronunciarse.
4. En Safari de iPhone, iniciar Música y tocar una palabra con Edge MP3 seleccionado. El MP3 debe reproducirse después del gesto de usuario y la música debe continuar mezclándose durante la voz; si Safari interrumpe la pista, comprobar que se recupera sin esperar al fin del TTS. Repetir con varias frases y una secuencia. Cambiar manualmente a «Voz del dispositivo»: solo en ese fallback se espera pausa de música durante TTS y reanudación al finalizar la frase/secuencia.
5. En Chrome Android, comprobar reproducción MP3, mezcla con Música y continuidad de secuencias. Cambiar entre secciones durante una solicitud: el audio anterior debe cancelarse y no debe reproducirse tarde.
6. Desactivar Lectura durante una locución: el MP3 debe detenerse. Reactivarla y comprobar que el siguiente toque vuelve a funcionar.
7. Simular pérdida de conexión o fallo de Edge: debe mostrarse el aviso de error, sin cambiar de motor por sí solo. Seleccionar manualmente «Voz del dispositivo» y verificar que Web Speech funciona como fallback.
8. Comprobar que el volumen de Música no altera el volumen TTS y que las preferencias de Lectura/Motor de voz se mantienen tras recargar.
9. No considerar validada la voz por el mero hecho de recibir HTTP 200: escuchar la naturalidad, inteligibilidad, latencia y ausencia de cortes en el dispositivo real.

## 18-12-2026 — Prueba humana de idioma, TTS, referencias y Unidad 5

- [ ] Confirmar que el selector y el tutor mantienen Italiano como único idioma objetivo y español como idioma de origen.
- [ ] Confirmar que una sesión antigua con `Português / pt-BR` se normaliza a Italiano / `it-IT` después de cargar.
- [ ] Confirmar que Portugués solo aparece como idioma de Brasil en el tema geográfico, no como idioma objetivo ni voz TTS.
- [ ] Tocar individualmente palabras, frases, títulos, conjugaciones, variantes y terminaciones italianas de temas anteriores; escuchar cada fragmento con Edge MP3.
- [ ] Comprobar la pronunciación de los nuevos contenidos de Ciudad y transporte, Preposiciones de lugar, Ubicación e indicaciones y Ayuda y necesidades.
- [ ] Confirmar que las traducciones e instrucciones en español no se reproducen con la voz italiana.
- [ ] Abrir Familia y seleccionar referencias a Artículos y concordancia y Artículos y adjetivos.
- [ ] Abrir Preposiciones de lugar y seguir referencias a Presente habitual, Fare y andare, Ciudad y transporte y Edad y procedencia; comprobar que el retorno deja expandida la unidad de origen.
- [ ] Revisar que los enlaces de referencia sean grises, discretos, seleccionables y no se confundan con objetivos TTS.
- [ ] Recorrer los cinco temas de Unidad 5 y comprobar que los conceptos nuevos se explican antes de los ejemplos.
- [ ] Repetir la prueba en móvil, con ambas paletas, y verificar que los enlaces no producen desbordamiento ni dificultan la navegación.

**Estado:** [PENDIENTE: prueba humana en dispositivo]. Las validaciones automatizadas están aprobadas; PR #10 no fusionado y Render no actualizado.


## Estado de publicación — 18-12-2026

La versión de esta prueba ya está desplegada en Render Preview: https://adaptive-language-tutor-preview-5b3d.onrender.com/ (deploy `dep-dcigcm3tqb8s73ebf1hg`, commit `da96872e82e0871601916a13f8fc5363d81fc403`). Completar los puntos de esta lista en Android/iPhone. El estado LIVE confirma el despliegue, no la validación humana.
