# Estado operativo — Adaptive Language Tutor

**Actualizado:** 18-12-2026  
**Repositorio:** https://github.com/asotomayorb/adaptive-language-tutor  
**Rama funcional de Preview:** `feature/mobile-bottom-navigation`  
**Rama de limpieza:** `work/cleanup-stale-docs-italian-2026-12-18`

## Estado vigente

- **Producto:** aplicación mobile-first para aprender italiano desde español.
- **Par lingüístico único:** español (`es-CL`) → italiano (`it-IT`), centralizado en `src/core/language-pair.js`.
- **Secciones disponibles:** Teoría y Estadísticas. Ruta y Entrenamiento siguen bloqueadas desde la navegación; su infraestructura se conserva para una fase futura.
- **Currículo A1:** 29 temas en seis unidades (4 / 6 / 6 / 4 / 5 / 4); todos tienen contenido y registro curricular. Unidad 5 incluye Países e idiomas, Ciudad y transporte, Preposiciones de lugar, Ubicación e indicaciones y Ayuda y necesidades.
- **TTS:** Edge MP3 es el motor inicial; cada concepto italiano visible en Teoría es seleccionable individualmente. Web Speech queda como fallback explícito. Traducciones y explicaciones españolas no se envían como texto italiano.
- **Referencias curriculares:** los temas muestran enlaces a los temas previos que introducen sus prerrequisitos.
- **Regla de concatenación:** `src/core/curriculum-concordance.js` verifica prerrequisitos, conceptos nuevos y explicación antes de ejemplos.
- **Persistencia:** el almacenamiento conserva datos históricos locales. No se borran ni convierten automáticamente registros antiguos durante esta limpieza.

## Checkpoints

- **Checkpoint anterior a esta limpieza:** `checkpoint/pre-cleanup-italian-language-2026-12-18`, desde `7fd32abbd372890aa3f12436e14de7287b2a190d`.
- Se conservan los checkpoints anteriores. No se sobrescribieron ni eliminaron.

## GitHub y Render

- **PR funcional integrado:** [PR #10](https://github.com/asotomayorb/adaptive-language-tutor/pull/10), squash commit `da96872e82e0871601916a13f8fc5363d81fc403`.
- **Preview:** https://adaptive-language-tutor-preview-5b3d.onrender.com/
- **Servicio Render:** `srv-dbus3hnf3r2c739j9ir0` — [Dashboard](https://dashboard.render.com/web/srv-dbus3hnf3r2c739j9ir0).
- **Último deploy LIVE registrado:** `dep-dcigdljtqb8s73ebge20`, commit documental `7fd32abbd372890aa3f12436e14de7287b2a190d`.
- La rama funcional tiene auto-deploy habilitado. Esta limpieza se trabaja en una rama separada para no publicar cambios antes de revisión y validación.

## Validaciones y pendientes

- La implementación funcional italiana anterior superó `npm run check`, `npm test` y Browser E2E antes de su integración.
- **Limpieza actual:** [PENDIENTE: CI, Browser E2E y revisión de diff en la rama de trabajo].
- **Prueba humana:** [PENDIENTE: comprobar TTS, navegación por referencias, Unidad 5, layout y audio en Android/iPhone].
- **Seguridad:** Render informó una vulnerabilidad de severidad alta durante la instalación; no ejecutar `npm audit fix` automáticamente ni cambiar dependencias sin revisar el impacto.

## Registro de esta intervención — 18-12-2026

- Solicitud: fijar checkpoint y eliminar referencias, pruebas y documentación obsoletas que sugieran que el idioma objetivo es distinto de italiano.
- Archivos en limpieza: `tests/core/language-pair.test.js`, `tests/storage.test.js`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y `README.md`. `PRODUCT_SPEC.md` se conserva porque su alcance vigente ya define español → italiano y no contiene referencias al enfoque anterior.
- No se eliminan los términos de portugués usados correctamente para describir Brasil en el vocabulario geográfico.
- No se borran datos locales del usuario, ramas históricas, checkpoints, ni infraestructura futura de Ruta/Entrenamiento/tutor.
- Estado: [PENDIENTE: completar auditoría, pruebas y documentación de cierre].
