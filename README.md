# Adaptive Language Tutor

Aplicación mobile-first para aprender italiano desde el español mediante teoría contextual y seguimiento del aprendizaje.

Documentos operativos: [especificación de producto](PRODUCT_SPEC.md), [estado técnico](PROJECT_STATUS.md) y [plan de prueba humana](HUMAN_TEST_PLAN.md).

## 1. Estado actual

- **Rama funcional única:** `feature/mobile-bottom-navigation`. Aplicar los cambios directamente aquí; no crear ramas de trabajo adicionales.
- **Checkpoint anterior conservado:** `checkpoint/palette-and-table-refinement-2026-12-01`, commit `c496af6985659b9e301e430064fd5d8590d5329d`. No sobrescribirlo sin autorización.
- **Jerarquía de Teoría:** **Nivel → Unidad → Tema**. La nomenclatura vigente es «tema»; no usar «subtema» en la interfaz.
- **Contenido:** Unidades 1–3 desarrolladas; Unidades 4–6 mantienen títulos y jerarquía, pero sus cuerpos didácticos siguen vacíos.
- **Paletas:** Naranjo (inicial), Verde y Azul. Las tres están disponibles desde el selector y su elección persiste al recargar.
- **Preview Render:** [adaptive-language-tutor-preview-5b3d.onrender.com](https://adaptive-language-tutor-preview-5b3d.onrender.com/). Servicio `srv-dbus3hnf3r2c739j9ir0`. [Dashboard Render](https://dashboard.render.com/web/srv-dbus3hnf3r2c739j9ir0).
- **Validación del código:** `npm run check` + `npm test` aprobados [47149510358](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47149510358); Browser E2E aprobado [47149508690](https://github.com/asotomayorb/adaptive-language-tutor/actions/runs/47149508690), ambos para el código `b6fb97771a5a8c71b12bad780301d9d331a15634`. Los commits posteriores actualizaron solo documentación y vuelven a ejecutar CI.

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
- **Gramática:** icono de libro azul medio.
- **Expresiones:** globos de diálogo violetas.

No aplicar filtros monocromáticos ni escala de grises a estos iconos.

## 3. Reglas editoriales y de presentación

Todos los temas desarrollados deben compartir:

1. Introducción breve, directa y sin repeticiones ni comentarios curriculares innecesarios.
2. Reglas y explicaciones agrupadas en bloques de referencia.
3. Ejemplos aplicados después de las reglas y bajo el título «Ejemplos».
4. Pronunciación italiana al tocar cada palabra, frase o variante; sin botones Play ni altavoces junto al texto.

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
- Encabezados comunes: fondo `#F1E1D2`, texto `#70421F`.
- Tablas normales de referencia sin acento lateral de ejemplos.
- Todas las tablas de ejemplos usan acento lateral naranjo de **4 px** y alternancia suave `#FFF8F0`.
- Passato prossimo: tabla de ejemplos solo con Italiano / Español, sin columna «Uso».
- No alterar contenido pedagógico cuando la tarea sea exclusivamente visual.

## 4. Paletas de color

El selector ofrece las tres opciones siguientes. Naranjo es la selección inicial para usuarios sin preferencia guardada.

### Naranjo

| Función | Color |
|---|---|
| Títulos y acciones principales | `#A85C24` |
| Temas e italiano pronunciable | `#B66A32` |
| Fondo general | `#FBF7F2` |
| Estado activo | `#F5E6D8` |
| Texto general | `#3F332B` |
| Encabezado de tabla | `#F1E1D2` |
| Acento de ejemplos | `#D18A38` |

### Verde

| Función | Color |
|---|---|
| Título | `#245F59` |
| Tema | `#39877A` |
| Fondo | `#EAF3F0` |
| Italiano pronunciable | `#B66A32` |
| Estado activo | `#DCECE7` |
| Texto general | `#263B38` |

### Azul

| Función | Color |
|---|---|
| Títulos y acciones principales | `#315B85` |
| Tema | `#315B85` |
| Fondo | `#F3F5F8` |
| Italiano pronunciable | `#286DA9` |
| Estado activo | `#E0EDF9` |
| Texto general | `#172B4D` |

El control de paleta está inmediatamente a la izquierda del audio, tanto en la cabecera global como en el detalle de Teoría. La elección persiste al recargar. Cambiar de paleta no modifica la jerarquía, tipografía ni contenido.

## 5. Alcance del producto

- Idioma de origen: español (`es-CL`).
- Idioma objetivo: italiano (`it-IT`), único idioma disponible.
- Barra inferior: Ruta (bloqueada), Entrenamiento (bloqueado), selector central de Idiomas, Teoría y Estadísticas.
- Ruta, Entrenamiento y tutor IA permanecen en espera. No reactivar ni eliminar su infraestructura sin una tarea específica.
- El proyecto original de Replit permanece intacto.

## 6. Mapa del repositorio

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Pantallas, navegación, selector de tres paletas y etiquetas accesibles |
| `src/app.js` | Contenido italiano, jerarquía, rutas, renderizado de temas e iconos |
| `src/styles.css` | Estilos generales, navegación y las tres paletas |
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
npm run test:e2e
```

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

Un checkpoint es un punto de respaldo concreto, no una rama de trabajo. Se conserva la referencia `checkpoint/palette-and-table-refinement-2026-12-01`; no sobrescribirla ni eliminarla sin autorización. La rama funcional sigue siendo únicamente `feature/mobile-bottom-navigation`.
