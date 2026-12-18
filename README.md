# Adaptive Language Tutor

Aplicación mobile-first para aprender italiano desde el español mediante teoría contextual, pronunciación y seguimiento del aprendizaje.

## Estado vigente — 18-12-2026

- **Par lingüístico único:** español (`es-CL`) → italiano (`it-IT`), definido en `src/core/language-pair.js`.
- **Interfaz disponible:** Teoría y Estadísticas. Ruta y Entrenamiento permanecen bloqueadas; su infraestructura se conserva para una fase futura.
- **Currículo A1:** 29 temas en seis unidades (4 / 6 / 6 / 4 / 5 / 4), todos desarrollados.
- **TTS:** Edge MP3 es el motor inicial; cada concepto italiano visible en Teoría se puede tocar para escucharlo. «Voz del dispositivo» es el fallback explícito.
- **Referencias:** los temas enlazan conceptos previos a los temas donde se introdujeron.
- **Concatenación:** el registro curricular verifica prerrequisitos y explicación de conceptos antes de los ejemplos.
- **Paletas:** Por defecto y Verde.
- **Prueba humana pendiente:** TTS, referencias, navegación y presentación en Android/iPhone.

## Navegación y experiencia

La jerarquía de Teoría es **Nivel → Unidad → Tema**. La barra inferior tiene cinco posiciones: Ruta, Entrenamiento, selector central de Idiomas, Teoría y Estadísticas. Solo Teoría y Estadísticas están habilitadas.

Los criterios de contenido, audio, accesibilidad, tipografía, tablas, colores y navegación se mantienen en [PRODUCT_SPEC.md](PRODUCT_SPEC.md). La especificación es la fuente de reglas funcionales; este README resume el estado operativo.

## Idioma y contenido

- El idioma de origen es español de Chile (`es-CL`).
- El único idioma objetivo es italiano (`it-IT`).
- Las explicaciones y traducciones se presentan en español; los conceptos que se aprenden y pronuncian están en italiano.
- El vocabulario geográfico puede mencionar correctamente los idiomas asociados a los países.
- No hay catálogos ni modos alternativos de aprendizaje de otros idiomas.

## Estructura principal

| Archivo | Responsabilidad |
|---|---|
| `index.html` | Estructura inicial y carga de recursos |
| `src/app.js` | Interfaz, currículo, navegación y renderizado de temas |
| `src/core/language-pair.js` | Registro único de idioma fuente y objetivo |
| `src/core/curriculum-concordance.js` | Prerrequisitos, conceptos y orden pedagógico |
| `src/core/remote-speech.js`, `src/core/speech.js` | Reproducción TTS remota y alternativa del dispositivo |
| `server/tts-provider.js` | Síntesis Edge MP3 |
| `src/core/storage.js` | Persistencia local y repaso |
| `PRODUCT_SPEC.md` | Reglas funcionales, UX y contenido |
| `PROJECT_STATUS.md` | Estado técnico, ramas, validaciones y despliegues |
| `HUMAN_TEST_PLAN.md` | Pruebas manuales en Android/iPhone |

La infraestructura de tutor IA y de los módulos futuros se conserva en espera; no forma parte de la interfaz disponible y no debe reactivarse sin una tarea específica.

## Desarrollo y validación

Requiere Node.js 20.6 o superior.

```bash
npm ci
npm start
npm run check
npm test
npm run test:e2e
```

La aplicación local queda disponible en `http://localhost:3000`.

## GitHub y Render

- **Repositorio:** https://github.com/asotomayorb/adaptive-language-tutor
- **Rama funcional Preview:** `feature/mobile-bottom-navigation`
- **Render Preview:** https://adaptive-language-tutor-preview-5b3d.onrender.com/
- **Servicio:** `srv-dbus3hnf3r2c739j9ir0` — [Dashboard](https://dashboard.render.com/web/srv-dbus3hnf3r2c739j9ir0)
- **Último deploy LIVE:** `dep-dcigdljtqb8s73ebge20`, commit `7fd32abbd372890aa3f12436e14de7287b2a190d`.

Render tiene auto-deploy habilitado desde la rama funcional. Los cambios de limpieza se mantienen en una rama separada y no se publican hasta su revisión, validación y autorización de integración.

## Checkpoints y trabajo actual

- **Checkpoint previo a la limpieza:** `checkpoint/pre-cleanup-italian-language-2026-12-18`, commit `7fd32abbd372890aa3f12436e14de7287b2a190d`.
- **Rama de limpieza:** `work/cleanup-stale-docs-italian-2026-12-18`.
- **PR #11:** https://github.com/asotomayorb/adaptive-language-tutor/pull/11.
- Esta limpieza actualiza pruebas y documentación para que describan el alcance italiano vigente. No elimina datos locales, checkpoints ni módulos futuros.
- Estado: [PENDIENTE: CI/E2E de la limpieza, revisión final y autorización para integrar]. Render sigue ejecutando la versión anterior ya desplegada.

## Registro de cambios — 18-12-2026

- Solicitud: fijar checkpoint y retirar referencias y ejemplos heredados que contradigan el par español → italiano.
- Archivos de la limpieza: `tests/core/language-pair.test.js`, `tests/storage.test.js`, `PROJECT_STATUS.md`, `HUMAN_TEST_PLAN.md` y este README.
- `PRODUCT_SPEC.md` se conserva: su alcance vigente ya define italiano como único idioma objetivo.
- Validaciones: pendientes de CI y Browser E2E en PR #11.
- Estado: [PENDIENTE: validar la rama de limpieza; no integrada ni desplegada].
