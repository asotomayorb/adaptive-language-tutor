# Adaptive Language Tutor

Aplicación mobile-first para aprender italiano desde el español mediante teoría contextual y seguimiento del aprendizaje.

Este README es el punto de entrada operativo. La especificación de producto está en [PRODUCT_SPEC.md](PRODUCT_SPEC.md), el estado técnico en [PROJECT_STATUS.md](PROJECT_STATUS.md) y la revisión manual en [HUMAN_TEST_PLAN.md](HUMAN_TEST_PLAN.md).

## 1. Estado actual

- **Rama funcional única:** `feature/mobile-bottom-navigation`. Los cambios se aplican directamente aquí; no crear ramas de trabajo adicionales.
- **Checkpoint previo a la iteración actual:** referencia técnica `checkpoint/palette-and-table-refinement-2026-12-01`, commit `c496af6985659b9e301e430064fd5d8590d5329d`. Se conserva como respaldo del estado anterior a la restauración de la paleta Naranjo y la consolidación de estilos.
- **Producto activo:** Teoría y Estadísticas. El idioma de origen es español (`es-CL`) y el idioma objetivo es italiano (`it-IT`).
- **Teoría desarrollada:** Unidades 1–3. Unidades 4–6 conservan títulos y jerarquía, pero sus cuerpos siguen vacíos.
- **Paleta inicial:** Naranjo. **Alternativa:** Verde. La selección se guarda y persiste al recargar.
- **Preview Render:** [adaptive-language-tutor-preview-5b3d.onrender.com](https://adaptive-language-tutor-preview-5b3d.onrender.com/). Servicio: `srv-dbus3hnf3r2c739j9ir0`. [Dashboard Render](https://dashboard.render.com/web/srv-dbus3hnf3r2c739j9ir0).
- **Validación de la iteración:** Tests aprobados [47135253390](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47135253390); Browser E2E aprobado [47135253566](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47135253566). El código validado es `e7849c4e3bb7d6b66a422991c0a6fef8e6f07d18).
- **Pendiente:** revisión visual y táctil humana en Android, especialmente la uniformidad de subtemas, las tablas y la aplicación de las dos paletas.

## 2. Reglas comunes de Teoría

Todos los subtemas desarrollados deben seguir la misma estructura y presentación, sin excepciones particulares de maquetación:

1. **Introducción breve:** presenta el tema y su utilidad. Evitar párrafos extensos, repeticiones, comentarios de planificación curricular o referencias de nivel que no ayuden a entender el contenido.
2. **Referencia:** reglas y explicaciones agrupadas en bloques breves antes de la tabla o lista correspondiente. Una regla por línea; las excepciones se separan de los ejemplos.
3. **Ejemplos:** se agrupan después de las reglas y se titulan siempre «Ejemplos». Se usa una tabla bilingüe cuando aporta claridad; no duplicar tablas equivalentes si pueden fusionarse sin perder estructura didáctica.
4. **Pronunciación:** cada palabra, frase o variante italiana se pronuncia al tocarla directamente. Las variantes separadas por barra, guion u otro separador son objetivos independientes. No incluir botones Play ni altavoces junto al contenido. El audio global solo habilita o deshabilita la pronunciación táctil.

### Jerarquía tipográfica global

| Elemento | Regla |
|---|---:|
| Título de sección | 24 px |
| Ruta | 12 px |
| Categoría | 11 px |
| Título de subtema | 22 px |
| Títulos internos y «Ejemplos» | 17 px |
| Introducciones, explicaciones, reglas, listas y cuerpo de tablas | 15 px |
| Encabezados de tablas | 14 px |

Los tamaños se mantienen iguales en móvil y escritorio. El texto de las celdas debe tener el mismo tamaño que los párrafos explicativos; únicamente el encabezado de la tabla usa un tamaño distinto.

### Tablas

- Todas las tablas usan distribución automática según el contenido (`table-layout: auto`); no fijar anchos porcentuales ni columnas rígidas.
- Ajustar texto solo entre palabras completas. Prohibido cortar, dividir, guionar o desbordar palabras.
- Usar scroll horizontal únicamente en el contenedor de la tabla cuando una palabra/etiqueta indivisible supere el ancho disponible. Nunca desplazar horizontalmente la página.
- Padding de todas las celdas: **8 px por lado**. Márgenes de tabla: **3,5 px arriba y 6 px abajo**.
- Encabezados uniformes: fondo `#F1E1D2`, texto `#70421F`.
- Las tablas normales de referencia no llevan el acento lateral propio de los ejemplos.

### Tablas de ejemplos y ajustes didácticos

- Todas las tablas de ejemplos comparten el mismo esquema: borde/acento lateral naranjo de **4 px** y alternancia suave de filas (`#FFF8F0)). Se aplica también a tablas especiales de ejemplos, como adjetivos y expresiones.
- Los ejemplos bilingües usan los encabezados «Italiano» / «Español», salvo que la comparación necesite categorías más específicas.
- Presente habitual y Futuro simple enseñan las terminaciones compartidas mediante tablas de referencia compactas; las aplicaciones van en tablas bilingües de ejemplos. Las celdas de terminaciones compartidas se agrupan cuando corresponde.
- Passato prossimo: la elección entre `avere` y `essere` se explica en la introducción; la tabla de «Ejemplos» contiene solo Italiano / Español, sin columna «Uso».
- La hora: las expresiones básicas y los ejemplos contextualizados se presentan juntos en una única tabla de ejemplos.
- Artículos y adjetivos: mantener separadas la tabla de reglas y la tabla de ejemplos aplicados, con tipografía del cuerpo de 15 px.
- No alterar contenido pedagógico cuando la tarea sea exclusivamente de estilo.

## 3. Paletas de color

### Naranjo — predeterminada

| Función | Color |
|---|---|
| Títulos y acciones principales | `#A85C24` |
| Subtemas e italiano pronunciable | `#B66A32` |
| Fondo general | `#FBF7F2` |
| Estado activo | `#F5E6D8` |
| Texto general | `#3F332B` |
| Encabezado de tabla | `#F1E1D2` |
| Acento de ejemplos | `#D18A38` |

### Verde — alternativa

| Función | Color |
|---|---|
| Título | `#245F59` |
| Subtema | `#39877A` |
| Fondo | `#EAF3F0` |
| Italiano pronunciable | `#B66A32` |
| Estado activo | `#DCECE7` |
| Texto general | `#263B38` |

El icono de paleta se ubica inmediatamente a la izquierda del control de audio, tanto en la cabecera global como en el detalle de Teoría. El selector es compacto y la elección persiste al recargar. Cambiar la paleta no debe modificar estructura, tipografía, contenido ni reglas de tablas.

## 4. Navegación y alcance

La barra inferior contiene Ruta (bloqueada), Entrenamiento (bloqueado), selector central de Idiomas, Teoría y Estadísticas. En móvil ocupa una sola fila y los accesos de sección usan solo iconos. El selector central destaca visualmente; Italiano es el único idioma disponible.

Teoría sigue la jerarquía **Etapa → Unidad → Subtema → Contenido**. Solo una unidad puede estar expandida a la vez. El detalle conserva retorno, ruta y contador, y navegación Anterior/Siguiente. No añadir una pantalla de bienvenida ni una sección Configuración.

Ruta, Entrenamiento y tutor IA permanecen en espera; no reactivar ni eliminar su infraestructura sin una tarea específica. El proyecto original de Replit permanece intacto.

## 5. Mapa del repositorio

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Estructura de pantallas, navegación y selector de paleta |
| `src/app.js` | Contenido italiano, navegación, renderizado y lógica de la aplicación |
| `src/styles.css` | Estilos generales, navegación y paletas |
| `src/theory-polish.css` | Reglas visuales transversales de Teoría, tipografía y tablas |
| `src/theory-polish.js` | Ajustes de presentación de Teoría |
| `tests/browser/e2e.js` | Validación de navegación, contenido, tipografía, tablas, paletas y pronunciación |
| `PRODUCT_SPEC.md` | Requisitos funcionales, editoriales, pedagógicos y visuales |
| `PROJECT_STATUS.md` | Estado técnico, commits, CI y despliegues |
| `HUMAN_TEST_PLAN.md` | Comprobaciones visuales, táctiles y auditivas en dispositivo |

## 6. Comandos y validación

Requiere Node.js 20.6 o superior.

```bash
npm ci
npm start
npm run check
npm test
npm run test:e2e
```

La aplicación queda disponible en `http://localhost:3000`; desarrollo: `npm run dev`.

Antes de cerrar cambios:
1. Ejecutar `npm run check`, `npm test` y Browser E2E cuando corresponda.
2. Asociar cada resultado al HEAD exacto.
3. Verificar el deploy LIVE y el commit de Render.
4. Realizar revisión visual/táctil/auditiva en Android; CI/E2E no la sustituye.
5. Actualizar `PRODUCT_SPEC.md`, `PROJECT_STATUS.md` y `HUMAN_TEST_PLAN.md` si cambia alguna regla o comportamiento.
6. Editar este README una sola vez al final de cada iteración, registrando solicitud, archivos, validación, deploy y estado.

No se modificaron dependencias, variables de entorno ni comandos de build/start en la iteración del 03-12-2026. Render usa auto-deploy desde `feature/mobile-bottom-navigation`.

## 7. Checkpoints

Un checkpoint es un punto de respaldo concreto, no una rama de trabajo. Se conserva mediante la referencia técnica `checkpoint/palette-and-table-refinement-2026-12-01`; no sobrescribirlo ni eliminarlo sin autorización. La rama funcional sigue siendo únicamente `feature/mobile-bottom-navigation`.

