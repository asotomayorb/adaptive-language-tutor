# Estado operativo del proyecto — Adaptive Language Tutor

## Estado vigente — Edge TTS MP3 y mezcla de audio iPhone (12-12-2026)
- Rama funcional única: `feature/mobile-bottom-navigation`; Render Preview `Langapp` está LIVE y ejecuta el backend Node actualizado.
- Se sustituyó Azure por `node-edge-tts` 1.2.12, habilitado por defecto sin credenciales ni variables de entorno. Azure queda aparcado; Piper no se incorpora.
- Backend `POST /api/tts`: MP3 para italiano `it-IT` y español chileno `es-CL`; límite de 4.000 caracteres, 8 MB de audio y 30 solicitudes por 10 minutos. El servicio remoto no tiene SLA ni garantía de continuidad.
- Frontend: Edge MP3 es el motor inicial; reproducción secuencial con un único elemento de audio, progreso aproximado de lectura, pausa/cancelación, desbloqueo en primer gesto y fallback Web Speech seleccionable y persistente.
- `npm run check` y `npm test` aprobados en CI para el commit `8ccfd4867f03561057d3f55225fe69508b5de33e`.
- Browser E2E aprobado para el commit `8ccfd4867f03561057d3f55225fe69508b5de33e` en [48856353973](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/48856353973).
- Render Preview ya desplegó la integración. No se requieren variables de entorno nuevas ni servicios adicionales; la dependencia se instala con `npm install`, y los comandos build/start permanecen iguales. GitHub Actions ejecuta `npm ci` antes de las pruebas.
- Prueba humana: macOS/Safari funciona correctamente. En iPhone/Safari se escuchan TTS y música, pero el código pausaba explícitamente la música para cualquier motor. Se corrigió la política: solo Web Speech del dispositivo conserva pausa/reanudación; Edge MP3 debe mezclar ambos audios. Pendiente validar el nuevo comportamiento en iPhone real y probar Chrome Android. CI no demuestra la mezcla real ni calidad del servicio remoto.
## Estado actual verificado (04-12-2026)
- Rama funcional única: `feature/mobile-bottom-navigation`.
- Checkpoint fijado con autorización del usuario: `checkpoint/palettes-three-retained-2026-12-04` apunta al estado previo `4be3ad257d83010fb7066c8b1f0142d9605a1c45`.
- Jerarquía de Teoría: **Nivel → Unidad → Tema**; la ruta muestra el nivel y la unidad numerada al comienzo del segmento de unidad.
- Paletas disponibles: Por defecto (inicial) y Verde. Azul, Naranjo y Naranjo monocolor retiradas; preferencias guardadas antiguas migran a Por defecto.
- Encabezados de tablas Por defecto: azul sólido. En Verde: jerarquía tonal verde para encabezados, ejemplos y terminaciones de presente/futuro.
- Iconos de categorías en árbol y detalle: ABC con a azul `#2F6E9E`, b naranja `#D97736`, c verde `#2E8B65`; libro rojo `#C62828`; globos café `#795548`.
- Contenido: Unidades 1–3 desarrolladas; Unidades 4–6 conservan títulos y jerarquía, sin cuerpos didácticos.
- Tests `npm run check` + `npm test` aprobados [47402237139](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47402237139); Browser E2E aprobado [47402237566](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47402237566), ambos para el commit de código `c99d60258eb66a692a5e0715615391c51efe92da`.
- Render Preview LIVE: deploy `dep-dc9gninb9u1s738i4qd0`, commit `c99d60258eb66a692a5e0715615391c51efe92da`.
- Sin cambios de dependencias, variables de entorno ni comandos build/start.
- Pendiente: revisión visual y táctil humana en Android de Por defecto y Verde, especialmente la jerarquía de tablas Verde y las terminaciones de presente/futuro.
- Las entradas históricas siguientes documentan iteraciones anteriores; para el estado vigente prevalece este resumen y el HEAD real.


**Fecha de auditoría:** 03-12-2026  
**Repositorio:** https://github.com/asotomayorb/adaptive-language-tutor  
**Rama de desarrollo:** `feature/mobile-bottom-navigation`  
**Referencia de checkpoint vigente:** `checkpoint/palette-and-table-refinement-2026-12-01`.  
**Workspace Render:** My Workspace (`tea-dbus0u5g1s2s73coteeg`).  
**Servicio Preview:** `adaptive-language-tutor-preview-5b3d` (`srv-dbus3hnf3r2c739j9ir0`).  
**URL:** https://adaptive-language-tutor-preview-5b3d.onrender.com/

## 1. Alcance vigente

- **Idioma de origen:** español (`es-CL`).
- **Idioma objetivo:** italiano (`it-IT`), único idioma disponible.
- **UI activa:** Teoría y Estadísticas.
- **Contenido desarrollado y validado por CI/E2E:** Unidades 1, 2 y 3.
- **Unidad 3:** diez temas desarrollados bajo la estructura común de Teoría.
- **Unidades 4–6:** conservar títulos de unidades y temas, categorías y jerarquía; sus cuerpos permanecen vacíos hasta su desarrollo.
- **Ruta, Entrenamiento y tutor IA:** en espera. Mantener únicamente infraestructura que siga siendo una dependencia útil de su futura reactivación. Cuando se reactiven, usar español como origen e italiano como destino.
- **Versiones de portugués e inglés:** descartadas como versiones de producto. No mantener sus catálogos ni contenido; una eventual versión posterior se reconstruirá desde el modelo italiano y no se reactivarán los catálogos antiguos.
- **Otros idiomas heredados:** descartados. No mostrar ni mantener selectores, catálogos o contenido multilingüe.

## 2. Resultado de la auditoría de código

| Elemento | Estado | Decisión |
|---|---|---|
| `src/app.js` | Activo | Reducir definiciones de idioma a Italiano; retirar lógica multilingüe; conservar teoría de Unidades 1–3; dejar sin renderer de contenido las Unidades 4–6. |
| `src/content/pt-BR.js`, `src/content/en.js` | Obsoletos | Eliminar ambos catálogos. |
| Helpers y datos de teoría para múltiples idiomas | Obsoletos | Eliminar definiciones de idiomas, muestras, verbos, artículos y contenido aplicado que no correspondan al modelo italiano. |
| `server/prompts.js` | Infraestructura en espera | Fijar el contrato español → italiano, también al normalizar datos de sesión heredados. |
| `src/core/pedagogy.js`, `src/core/storage.js`, `src/core/speech.js`, `src/core/tutor-client.js`, `server/*` | En espera / dependencias | Conservar para los módulos futuros; ajustar las pruebas y el prompt al par español-italiano. |
| `scripts/live-provider-smoke.js` y workflow asociado | Validación del backend en espera | Mantener la prueba directa del proveedor en italiano. El smoke de navegador se retira porque prueba una UI de tutor IA que no está expuesta en la versión activa. |
| `tests/content.test.js`, `tests/content-speech.test.js` | Obsoletos | Retirar pruebas específicas de los catálogos eliminados; añadir cobertura de alcance lingüístico y normalización del par activo en `tests/prompts.test.js`. |
| `HUMAN_TEST_PLAN.md`, `PRODUCT_SPEC.md`, `README.md` | Documentación | Reescribir el alcance para evitar instrucciones históricas que parezcan vigentes. |

Los registros históricos de sesiones de otros idiomas pueden permanecer en el almacenamiento local del navegador, pero la aplicación no debe mostrarlos como idiomas disponibles ni mezclarlos en las estadísticas actuales. No borrar datos locales automáticamente durante esta limpieza.

## 3. Elementos retenidos en espera

- Ruta y Entrenamiento: módulos bloqueados desde la navegación, pero con requisitos futuros todavía útiles.
- Tutor IA y adaptadores: se conservan para la futura implementación de actividades italianas; el prompt y los datos enviados deben imponer español → italiano.
- Persistencia, repaso y estadísticas: se conservan; la UI actual solo presenta datos italianos.
- `.replit`: configuración de compatibilidad con el proyecto original. No controla el despliegue Render; no modificar el proyecto original Replit.
- `render.yaml`: conservar hasta verificar si existe una asociación Blueprint. No usarlo para crear o modificar infraestructura sin revisar el plan de Render.

## 4. Ramas y checkpoints

- **Rama funcional única:** `feature/mobile-bottom-navigation`; es la fuente del Preview Render. Aplicar los cambios cotidianos aquí.
- **Checkpoint conservado:** referencia `checkpoint/palette-and-table-refinement-2026-12-01`, commit `c496af6985659b9e301e430064fd5d8590d5329d`. No mover ni borrar sin autorización expresa.
- Las demás ramas enumeradas en el historial son referencias históricas; no usarlas para trabajo nuevo ni crear ramas adicionales.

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


## 03-12-2026 — Cobertura de conjugaciones y refinamiento de tablas
- Se amplía Unidad 2 con el tema «Avere: expresar edad y posesión», que desarrolla las siete formas de presente (incluido Lei), posesión, edad y referencia al uso auxiliar en passato prossimo.
- Se amplía Unidad 3 con «Fare y andare: verbos frecuentes», que desarrolla ambos paradigmas completos en presente y ejemplos de rutina.
- Se mantiene la correspondencia de contenido aplicado: essere/stare en Unidad 1; avere en Unidad 2; fare/andare en Unidad 3.
- Artículos y adjetivos: texto de todas las celdas y contenido anidado normalizado a 15 px, igual que los párrafos explicativos.
- Presente habitual: separadores verticales simplificados a una sola línea sólida de 1 px, sin sombra. Presente y Futuro: las explicaciones de terminaciones pasan a la introducción y dejan de mostrarse como notas sombreadas al pie.
- Archivos de implementación: `src/app.js`, `src/theory-polish.css`, `tests/browser/e2e.js`; documentación de producto: `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Validación final para el HEAD `12f01d62ece5317df09696e2ddd3cb752de8a2c0`: `npm run check` y `npm test` aprobados en [47107755718](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47107755718); Browser E2E aprobado en [47107755720](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47107755720). Render Preview LIVE: deploy `dep-dc8m5u8m7kps73ft6c4g`, mismo commit.
- No se modificaron variables de entorno, dependencias ni comandos/configuración de build (`npm install` / `npm start`).
- **Estado: [COMPLETADO: implementación, Tests, Browser E2E y Render Preview LIVE; pendiente revisión visual/táctil humana en Android].**


## 03-12-2026 — Comparación tipográfica y unificación de ejemplos
- Checkpoint fijado por autorización del usuario en la referencia existente `checkpoint/palette-and-table-refinement-2026-12-01`, apuntando al HEAD previo `48f167765aa7b0a58fb942ffd5dbbcd60a1977f3`. Se conserva la rama funcional única.
- Artículos y adjetivos: el texto de las celdas se compara con Avere; ambos deben quedar en 15 px (encabezados 14 px), con aserciones E2E para la igualdad de tamaño.
- Todas las secciones de ejemplos se titulan «Ejemplos»; se eliminan encabezados «Ejemplos de ...» y variantes «Usos y ejemplos».
- Presente habitual: se consolida la aplicación de terminaciones y los ejemplos de rutina en una única tabla bilingüe de nueve filas.
- Futuro simple: se consolidan las aplicaciones de terminaciones y los ejemplos contextuales en una única tabla bilingüe de nueve filas.
- Se actualizan las pruebas para verificar una sola tabla de ejemplos por tema, títulos uniformes y tamaño tipográfico de Avere.
- Validación del HEAD de código `3fdd0d2859de6c8edd9a73be3dc28329da9f5bc4`: `npm run check` y `npm test` aprobados ([47111223651](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47111223651)); Browser E2E aprobado ([47111223734](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47111223734)). El Browser E2E confirma tablas de ejemplos consolidadas, títulos «Ejemplos» y cuerpo tipográfico de Avere en 15 px, coincidente con Artículos y adjetivos.
- Render Preview LIVE: deploy `dep-dc8mfdumjdvc73balh0g`, commit `7161bc9100dca78ff48ab42c1873c925c74886f1`, que incluye los cambios de interfaz del commit `436d475a5501d71c83bab1074745b32227901cd1`. El último commit posterior `3fdd0d2` ajusta solo una aserción de prueba, sin modificar la interfaz.
- No se modificaron dependencias, variables de entorno ni comandos de build/start (`npm install` / `npm start`).
- **Estado: [COMPLETADO: Tests, Browser E2E y cambios de interfaz LIVE en Preview; revisión visual Android pendiente].**


## 03-12-2026 — Passato prossimo y formato común de expresiones
- Passato prossimo: la explicación sobre la elección de `avere` o `essere` se trasladó a la introducción. La tabla comparativa de auxiliares se incorporó a «Ejemplos» y se combinó con tres ejemplos contextuales en una tabla Uso / Italiano / Español de cinco filas.
- Expresiones: las tablas de Saludos y despedidas, Decir el nombre, Cómo estás y Edad y procedencia reciben la clase compartida `theory-examples-table`, por lo que usan el esquema visual 1.
- La hora: se fusionaron las cinco expresiones básicas y los cinco ejemplos contextualizados en una sola tabla bilingüe de diez filas, bajo «Ejemplos».
- Archivos de implementación: `src/app.js`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y este `PROJECT_STATUS.md`; README se actualizará al cierre.
- Validación final para el HEAD de código/pruebas `701443f53a0ed57c3745dc31bd580582e013edbc`: Tests aprobados ([47114335046](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47114335046)); Browser E2E aprobado ([47114335006](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47114335006)).
- Render Preview LIVE: deploy `dep-dc8moad510gc739dkjv0`, commit `701443f53a0ed57c3745dc31bd580582e013edbc`. El README/documentación posterior se sincroniza automáticamente; no modifica la interfaz.
- No se modificaron dependencias, variables de entorno ni comandos de build/start (`npm install` / `npm start`).
- Estado: [COMPLETADO: implementación, Tests y Browser E2E aprobados y Preview LIVE; revisión visual/táctil humana en Android pendiente].


## 03-12-2026 — Simplificación de introducciones y tabla de pasado
- Passato prossimo: se eliminó la columna «Uso» de la tabla «Ejemplos»; quedan únicamente Italiano / Español y se conservan cinco filas.
- Introducciones: se revisaron los textos de los temas desarrollados de Gramática, Vocabulario y Expresiones. Se acortaron o reorganizaron las explicaciones de pronombres, essere/stare, artículos, adjetivos, países, presente, avere, fare/andare, pasado, futuro, familia, profesiones, rutinas, fechas, edad/procedencia y hora. Se quitó la mención curricular «En A1» del futuro.
- Se conservaron las reglas necesarias para interpretar las tablas; se eliminaron redundancias y comentarios de planificación didáctica.
- Archivos: `src/app.js`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y este `PROJECT_STATUS.md`; README se actualizará una sola vez al cierre.
- Validación para el HEAD `e20013d92c8ec4ce36f8431c372d2b1c3332aa94`: Tests aprobados ([47125972030](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47125972030)); Browser E2E aprobado ([47125972002](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47125972002)). E2E comprueba introducciones breves (máximo 320 caracteres), ausencia de comentarios curriculares, explicación de auxiliares y tabla de pasado con dos columnas.
- Render Preview LIVE: deploy automático verificado para los cambios de interfaz; el último código UI está publicado en Preview. 
- No se modificaron dependencias, variables de entorno ni comandos de build/start (`npm install` / `npm start`).
- Estado: [COMPLETADO: cambios implementados, Tests y Browser E2E aprobados y Preview LIVE; revisión visual/táctil Android pendiente].

## 03-12-2026 — Paleta Por defecto azul monocolor e iconos de categorías
- Solicitud: conservar las paletas existentes, añadir al inicio del selector «Por defecto» en azul monocolor y cambiar el libro SVG a rojo y los globos de diálogo a café.
- Implementación: Por defecto queda como selección inicial para usuarios sin preferencia; Naranjo, Verde y Azul se conservan. La nueva paleta usa azules tonales en jerarquía, encabezados/filas de tablas, estados activos y títulos; el nivel del árbol usa azul oscuro con texto blanco legible. Los iconos SVG de Gramática y Expresiones usan rojo y café; ABC mantiene sus letras multicolor.
- Archivos de código: `index.html`, `src/app.js`, `src/styles.css`, `src/theory-polish.css`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- CI Tests (`npm run check` + `npm test`) aprobados en [47185428695](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47185428695); Browser E2E aprobado en [47185428653](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47185428653), ambos para el commit `073edbe02aee82b8a82afd6d5d52997e2989b62e`.
- Render Preview LIVE: deploy `dep-dc8s5md11dhc73etf6ug`, mismo commit. Sin cambios de variables, dependencias ni comandos build/start.
- Estado: [COMPLETADO: paleta e iconos implementados, CI/E2E aprobados y Render LIVE; revisión visual humana Android pendiente].


## 03-12-2026 — Gradiente azul en encabezados e iconos de categorías
- Checkpoint fijado por autorización del usuario: `checkpoint/palette-and-table-refinement-2026-12-01` apunta al HEAD anterior a esta iteración, `3aeac32dca74aea3bc8a3741eb8850d28a6159dc`. Se conserva como respaldo; la rama funcional sigue siendo única.
- Solicitud: aplicar gradiente monocolor azul claro-oscuro a encabezados de tablas en Por defecto y consolidar un esquema de iconos distinto por categoría: ABC azul/naranja/verde, libro rojo y diálogo café.
- Implementación: los encabezados de tablas Por defecto usan gradientes azules por columna; el mismo esquema de categorías se fuerza en árbol y detalle.
- Archivos: `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- CI Tests [47200446706](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47200446706) y Browser E2E [47200446616](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47200446616) aprobados para `45495649025888911baa8b665cd2e2f3fbdd1219`; Render Preview LIVE en `dep-dc8tclv2jvos73clcdq0`.
- Estado: [COMPLETADO: gradientes e iconos implementados, CI/E2E aprobados y Render LIVE; revisión visual humana Android pendiente].


## 04-12-2026 — Retiro de Azul y jerarquía de tablas Verde
- Solicitud: fijar el checkpoint anterior; retirar Azul; igualar el fondo de la celda del título de nivel Verde al fondo de pantalla; aplicar jerarquía tonal Verde a tablas, con énfasis en presente y futuro.
- Implementación: selector reducido a Por defecto y Verde; las preferencias antiguas `azul`, `default` y naranjas migran a Por defecto. El encabezado de nivel Verde usa el mismo fondo `#EAF3F0` que la pantalla y texto `#245F59`. Tablas Verde: encabezados `#DCECE7`/texto `#245F59`, acento lateral de ejemplos `#39877A`, alternancia `#EAF3F0`/blanco y celdas de terminaciones de presente/futuro `#DCECE7`.
- Checkpoint fijado con autorización: `checkpoint/palettes-three-retained-2026-12-04` apunta al commit validado anterior `4be3ad257d83010fb7066c8b1f0142d9605a1c45`.
- Archivos de esta iteración: `index.html`, `src/app.js`, `src/styles.css`, `src/theory-polish.css`, `tests/browser/e2e.js`, `PRODUCT_SPEC.md`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Validación de esta iteración: pendiente CI/E2E y Render LIVE; revisión visual humana Android pendiente.
- Estado: **[PENDIENTE: ejecutar y corregir Tests/Browser E2E, confirmar Render LIVE y revisión visual Android]**.

 
## 04-12-2026 — Corrección de título de sección y fondo de nivel Verde
- Solicitud: aclarar que el fondo integrado al fondo de pantalla corresponde al título de sección «Teoría», no al encabezado del nivel; el nivel debe recuperar el tono oscuro equivalente a Por defecto.
- Corrección: título de sección Teoría con fondo `#EAF3F0` y texto `#245F59`; celda de nivel con fondo `#245F59` y texto blanco. Se mantienen los tonos de unidad/tema y las tablas verdes.
- Archivos de código: `src/styles.css`, `index.html`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, este archivo y `README.md`.
- Validación automatizada y Render: pendiente.
- Estado: [PENDIENTE: ejecutar Tests/Browser E2E, confirmar Render LIVE y revisar visualmente en Android].


## 05-12-2026 — Ajustes visuales adicionales de paleta Verde
- Checkpoint fijado por autorización: `checkpoint/green-hierarchy-corrected-2026-12-05` apunta al estado anterior a esta iteración (`5ffb65a5d4662272ac110dde781a60f2908636cf`).
- Solicitud: colorear también los espacios superior/inferior de la franja del título de sección Teoría y oscurecer los encabezados de tablas siguiendo la jerarquía tonal de Por defecto.
- Implementación: fondo de toda la franja sticky `#EAF3F0`; encabezados de tablas `#A8CEC4` con texto `#174B45`. Se mantienen las celdas de terminaciones `#DCECE7`, ejemplos, iconos y paleta Por defecto.
- Archivos de código: `src/styles.css`, `src/theory-polish.css`, `index.html`, `tests/browser/e2e.js`. Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, este archivo y `README.md`.
- Validación para el commit de código `dd3bcf14176d849718ff9d1b15f17deffb3870c6`: `npm run check` + `npm test` aprobados [47578563892]; Browser E2E aprobado [47578563864]. Render Preview LIVE, deploy `dep-dca97he7bikc739kgi7g`.
- Estado: [COMPLETADO: ajustes de color implementados, Tests/Browser E2E aprobados y Render LIVE; revisión visual humana Android pendiente].


## 06-12-2026 — Playlist clásica de fondo
- Se incorpora una playlist secuencial en loop: Hoffstetter, Op. 3 n.º 5, II. Andante cantabile → Bach, Air on the G String → repetición desde Hoffstetter.
- La reproducción se gestiona con el evento `ended` del elemento de audio; el loop nativo se desactiva para repetir la lista completa.
- El archivo MP3 de Hoffstetter se descarga desde la transcodificación de Wikimedia Commons CC0 1.0 mediante GitHub Actions. El workflow también conserva la importación actual de Bach desde Drive.
- MP3 incorporado en GitHub: `audio/haydn-op-3-no-5-ii-andante-cantabile.mp3` (6.82 MB), descargado desde Wikimedia Commons CC0 1.0 por GitHub Actions.
- `npm run check` y `npm test` aprobados. La primera Browser E2E detectó una interferencia del diálogo modal en el test; se ajustó la interacción y la reejecución quedó en curso.
- Render Preview LIVE con la playlist y ambos MP3 en deploy `dep-dcaeksthsj3c738c25mg`.
- Estado: [PENDIENTE: confirmar Browser E2E y realizar prueba auditiva humana en Android].

## 06-12-2026 — Volumen ambiental y compatibilidad TTS en iOS

- Checkpoint fijado por autorización antes de esta iteración: `checkpoint/classical-playlist-2026-12-06`, creado desde la rama funcional con la playlist clásica incorporada.
- Solicitud: reducir el volumen de la música respecto de la lectura TTS y corregir el corte de música al usar TTS en iPhone.
- Implementación: música ambiental predeterminada al 8%; TTS independiente al 90%. El control pasa a llamarse «Volumen de música» y solo ajusta la pista ambiental.
- Compatibilidad: el controlador TTS pausa la música antes de sintetizar voz y solicita reanudar la misma pista al finalizar una locución o secuencia completa. Si la música ya estaba detenida, no la inicia.
- Persistencia: claves independientes y versionadas para que el volumen ambiental reducido se aplique también a usuarios existentes.
- Archivos de implementación: `src/core/background-audio.js`, `src/core/speech.js`, `src/app.js`, `index.html`; pruebas: `tests/core/background-audio.test.js`, `tests/core/speech.test.js`; documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación automatizada y Render pendientes; prueba física en Safari de iPhone pendiente.

## 06-12-2026 — Música continua durante TTS

- Solicitud: la música ambiental no debe detenerse al reproducir pronunciación TTS.
- Corrección: se eliminó la integración que pausaba la música al iniciar TTS y la reanudaba al finalizar. Se retiraron los métodos de pausa/reanudación por voz y los callbacks de ciclo de vida que los activaban. Música y TTS quedan desacoplados; se mantienen sus volúmenes independientes (música 8%, TTS 90%).
- Pruebas: actualizadas para verificar que el controlador de música no depende del ciclo TTS y que las secuencias de voz continúan normalmente.
- Archivos: `src/app.js`, `src/core/background-audio.js`, `src/core/speech.js`, `tests/core/background-audio.test.js`, `tests/core/speech.test.js`, `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md` y `README.md`.
- Validación automatizada y Browser E2E pendientes; prueba física en Safari de iPhone pendiente.
- Render auto-deploy desde `feature/mobile-bottom-navigation`; no requiere variables de entorno, dependencias ni cambios de build/start.
- Estado: **[PENDIENTE: CI, Browser E2E, Render LIVE y prueba de reproducción simultánea en Safari de iPhone]**.


## 06-12-2026 — Contraste de filas alternas en tablas de ejemplos
- Solicitud: corregir las filas alternas de las tablas «Ejemplos», que en ambas paletas apenas se distinguían del fondo general.
- Diagnóstico: Por defecto usaba #F0F5FA sobre fondo #F3F6FA; Verde usaba #EAF3F0, idéntico al fondo de pantalla.
- Corrección: Por defecto pasa a #E2ECF6; Verde pasa a #DCECE7. Las filas intermedias siguen blancas. El selector se limita a las tablas de ejemplos, incluidas las tablas especiales de adjetivos; no afecta tablas de referencia ni terminaciones.
- Regresión E2E: comprobar colores calculados de filas pares/impares en ambas paletas.
- Archivos: src/theory-polish.css, tests/browser/e2e.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md y README.md.
- Checkpoint previo: checkpoint/examples-row-contrast-2026-12-06.
- Validación: CI, Browser E2E, Render LIVE y revisión visual Android pendientes.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: CI/E2E, Render LIVE y comprobación visual humana de ambas paletas]**.


## 06-12-2026 — Compatibilidad Safari: audio, pronunciación TTS y barra inferior
- Checkpoint fijado por autorización antes de los cambios: `checkpoint/safari-audio-tts-nav-2026-12-06`.
- Solicitud: corregir en Safari la detención de música durante TTS, la voz italiana demasiado rápida/robótica y la distribución incorrecta de SVG en la barra inferior.
- Diagnóstico: Safari/iOS puede interrumpir elementos multimedia al activar Web Speech; el TTS usaba la velocidad predeterminada de cada motor sin ajuste específico para iOS. El SVG del mapa no tenía dimensiones explícitas y heredaba el tamaño intrínseco del elemento SVG.
- Implementación: se configura `navigator.audioSession.type = "playback"` cuando existe; el reproductor recupera interrupciones de pausa mientras la página permanece visible y Música sigue ON, con reintentos limitados y suspensión al ocultar la página. Safari iOS usa rate 0.84 y pitch 1; Chrome mantiene rate 1. La barra inferior usa cajas de icono de 32 px y SVG de 26 px.
- Archivos de código/pruebas: `src/core/audio-session.js`, `src/core/background-audio.js`, `src/core/speech.js`, `src/app.js`, `src/styles.css`, `tests/core/audio-session.test.js`, `tests/core/background-audio.test.js`, `tests/core/speech.test.js`, `tests/browser/e2e.js`.
- Documentación: `PRODUCT_SPEC.md`, `HUMAN_TEST_PLAN.md`, `PROJECT_STATUS.md` y `README.md`.
- Validación: CI, Browser E2E y Render LIVE pendientes. La prueba física de audio y layout en Safari iPhone sigue siendo obligatoria; no se puede confirmar sin dispositivo.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: CI/E2E, Render LIVE y prueba real de Safari iPhone para confirmar mezcla de audio y calidad TTS]**.


## 06-12-2026 — Pronunciación TTS completa en Safari iOS
- Incidencia reportada: la música se reanudaba al pronunciar TTS y cortaba la locución.
- Causa abordada: la recuperación automática del elemento de música competía con Web Speech en Safari; además, el estado de una secuencia TTS se marcaba como terminado entre segmentos, permitiendo una reanudación prematura.
- Corrección: en Safari iOS, pausar la música antes de invocar Web Speech y reanudarla solo al terminar la frase o la secuencia completa. La recuperación de interrupciones queda bloqueada durante TTS; se conserva pista, volumen y preferencia Música. Chrome mantiene la reproducción simultánea.
- Se corrige el ciclo de estado TTS de secuencias para mantener speaking=true entre todos sus segmentos y emitir speaking=false una sola vez al finalizar. Callbacks obsoletos no deben reactivar música.
- Pruebas: cobertura de secuencia TTS continua, pausa de música durante TTS, reanudación posterior y prevención de reanudación cuando la página está oculta.
- Archivos: src/core/background-audio.js, src/core/speech.js, src/app.js, tests/core/background-audio.test.js, tests/core/speech.test.js, PRODUCT_SPEC.md, HUMAN_TEST_PLAN.md, PROJECT_STATUS.md y README.md.
- Validación automatizada, Browser E2E, Render LIVE y prueba física Safari pendientes.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: **[PENDIENTE: CI/E2E, Render LIVE y confirmar pronunciación completa en Safari de iPhone]**.


## 12-12-2026 — Corrección de mezcla Edge MP3 en Safari iPhone
- Causa identificada en `src/app.js`: `updateAudioStatus` llamaba a `backgroundAudio.pauseForSpeech()` cada vez que cualquier motor TTS iniciaba una locución en Safari iOS. La pausa era explícita, no una limitación demostrada de Edge MP3.
- Corrección: distinguir estados `remote` (Edge MP3) y `device` (Web Speech). Edge MP3 ya no pausa ni reanuda explícitamente la música; Web Speech conserva el workaround previo de Safari. Si Safari interrumpe la pista por su cuenta, siguen activos los reintentos limitados del controlador de música.
- Nuevo módulo `src/core/speech-audio-policy.js` y pruebas `tests/core/speech-audio-policy.test.js`; integración en `src/app.js`.
- Validación de esta corrección: CI y Render pendientes. Prueba humana pendiente en Safari iPhone; no asumir mezcla correcta hasta escucharla en dispositivo.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: CI, Render LIVE y prueba real Edge MP3 + música simultánea en Safari iPhone].


## 12-12-2026 — Paleta coherente en diálogos, encabezado de Teoría y volumen TTS
- Preferencias de audio y diálogos/selectores usan tokens de color de la paleta activa: Por defecto azul y Verde verde. Se elimina el acento verde fijo del panel de audio.
- Encabezados de Teoría en árbol y detalle comparten fila de 48 px y alineación vertical.
- «Volumen de música» ahora modifica exclusivamente la música; el TTS conserva su volumen independiente de 90% por defecto.
- Pruebas E2E ampliadas para colores del panel, independencia de volumen y geometría de encabezados.
- Estado: [PENDIENTE: CI/E2E y Render LIVE; prueba auditiva real en iPhone/Android pendiente].


## Reintento: conservar título y SVG derechos al abrir temas

- Se volvió a restaurar la rama funcional desde `checkpoint/audio-ui-volume-2026-12-12` (`62df488a5c812c42361406f3e58c2f52d1a50ef0`).
- Causa del fallo anterior identificada en CSS: `body:has(#screen-theory.is-theory-detail-open)>.app-shell>.topbar{display:none!important}` ocultaba la barra global precisamente al abrir un tema.
- Corrección: se mantiene la barra global original visible y sticky; contiene el único título «Teoría» y conserva los SVG/controles originales `#appearance-toggle` y `#audio-settings-toggle`. Se eliminó el encabezado duplicado del detalle. «Volver» es la única fila adicional y se sitúa encima.
- Los offsets sticky reservan 38 px para la fila de retorno, 42 px para la barra global y el detalle queda debajo de ambas.
- E2E actualizado para comprobar título único, visibilidad del encabezado global y de ambos SVG al abrir tema, orden vertical de la fila de retorno y ausencia del encabezado duplicado.
- Validación: `npm run check` y `npm test` aprobados para el commit `12443b15c13a7e44fbcda8097683d592ca115d4e` en [49026465794](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/49026465794). Browser E2E [49026465782](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/49026465782) seguía en ejecución al actualizar esta bitácora.
- Render Preview LIVE: deploy `dep-dcerff95efls73e1n08g`, commit `12443b15c13a7e44fbcda8097683d592ca115d4e`.
- Sin cambios de variables de entorno, dependencias ni comandos build/start.
- Estado: [PENDIENTE: confirmar Browser E2E y revisión visual humana móvil/escritorio].
