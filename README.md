# Adaptive Language Tutor

Aplicación web de aprendizaje de idiomas cuyo tutor principal está diseñado para funcionar mediante una API de IA, con arquitectura independiente del proveedor.

## Arquitectura objetivo

- **Frontend** (`index.html`, `src/app.js`, `src/styles.css`): interfaz, configuración y presentación de la experiencia.
- **Backend** (`server/`): valida solicitudes, conserva las credenciales fuera del navegador y comunica la aplicación con el proveedor seleccionado.
- **Adaptador de IA** (`server/provider.js`): interfaz común para OpenAI, Anthropic, Gemini y servicios compatibles con la API de chat de OpenAI.
- **Contrato pedagógico** (`server/prompts.js`): define el formato estructurado de las respuestas del tutor y las reglas de adaptación.
- **Persistencia** (`src/core/storage.js`, actualmente local): conserva el progreso en el navegador; la sincronización remota será una etapa posterior.
- **Catálogos** (`src/content/`): material lingüístico de referencia y respaldo, no el motor principal de generación de clases.

## Estado actual

El frontend ya consulta `GET /api/health` al iniciar. Cuando detecta un proveedor configurado, deriva las sesiones al endpoint `POST /api/tutor`; cuando el backend no está disponible o no hay proveedor configurado, conserva el modo local como respaldo. En modo IA, las respuestas y actividades se generan y evalúan dinámicamente y el cliente envía el contexto de la sesión al backend.

La integración está implementada, pero todavía no se ha probado con credenciales reales ni se ha evaluado la calidad pedagógica de un modelo en uso real.

## Proveedores

Configuración mediante variables de entorno del servidor:

| Variable | Función |
|---|---|
| `AI_PROVIDER` | `openai`, `anthropic`, `gemini` o `openai-compatible` |
| `AI_API_KEY` | Credencial privada del proveedor |
| `AI_MODEL` | Identificador del modelo elegido |
| `AI_BASE_URL` | URL base para proveedores compatibles; obligatoria para `openai-compatible` |
| `PORT` | Puerto HTTP (predeterminado: 3000) |

No se selecciona un proveedor ni un modelo por defecto. Las credenciales deben configurarse en el entorno del servidor o en un archivo `.env` local ignorado por Git.

## Ejecutar localmente

Requiere Node.js 20.6 o superior.

1. Copiar `.env.example` a `.env`.
2. Completar proveedor, clave y modelo en `.env`.
3. Ejecutar:

```bash
npm start
```

La aplicación web y el backend quedan disponibles en `http://localhost:3000`. El frontend detecta automáticamente si hay un proveedor configurado: si lo hay, usa el tutor IA; si no, conserva el modo local. Comprobación del backend: `GET /api/health`.

## Contrato de tutoría

El endpoint `POST /api/tutor` recibe un objeto JSON con:
- `userMessage` (obligatorio).
- `task` (opcional).
- `learner` (idioma objetivo, dialecto, nivel, idioma nativo, metas y preferencias).
- `session` (objetivos y estado de la sesión).
- `history` (últimos intercambios relevantes).

La respuesta normalizada contiene `message`, `exercise`, `evaluation`, `learnerUpdate` y `nextAction`. El contrato está definido en `server/prompts.js`.

## Pruebas

```bash
npm test
```

GitHub Actions ejecuta `npm run check` y `npm test` al actualizar `main` o abrir un pull request. Las 26 pruebas actuales cubren el contrato de los adaptadores, el endpoint, la entrega de archivos estáticos y los módulos locales. Las pruebas de IA usan respuestas simuladas: no consumen API ni validan todavía la calidad real de cada modelo.

## Funciones locales existentes

- Sesiones de 8, 15 o 25 turnos.
- Diagnóstico orientativo inicial.
- Catálogos A1/A2 de portugués brasileño e inglés.
- Evaluación local por coincidencia normalizada.
- Registro de errores y vocabulario.
- Repaso espaciado y progreso guardado en el navegador.
- Resumen y exportación JSON.

Estas funciones locales se mantienen como modo de respaldo cuando no hay un proveedor de IA configurado. Cuando la API está disponible, el flujo principal utiliza el tutor dinámico.

## Limitaciones pendientes

- No hay autenticación ni perfiles multiusuario.
- El progreso se guarda localmente y no se sincroniza entre dispositivos.
- La respuesta estructurada depende de que el modelo respete el contrato; las respuestas inválidas se rechazan.
- No se ha realizado una prueba humana de conversación con credenciales reales.
- La configuración de despliegue del backend y la gestión de secretos dependerán del hosting elegido.

## Próximos hitos

1. Configurar y probar un proveedor/modelo real elegido por el usuario, midiendo calidad, latencia y costo.
2. Reforzar límites de uso, autenticación y protección contra abuso antes de exponer el backend públicamente.
3. Refinar el prompt pedagógico con sesiones reales y evaluación humana.
4. Añadir persistencia remota y perfiles cuando se defina el despliegue.
5. Realizar pruebas humanas en móvil y escritorio.

**Seguridad:** nunca incluir claves API en el frontend, en archivos versionados ni en registros del navegador.

## Decisiones funcionales y de producto (21-11-2026)

Esta sección registra los acuerdos de producto definidos durante el rediseño de la experiencia. Estas decisiones complementan la arquitectura técnica anterior y deben considerarse requisitos de referencia para futuras modificaciones.

### 1. Punto de partida y navegación

- Retrotraer la experiencia a la base estable, conservando la bienvenida y la pantalla de inicio.
- La navegación principal debe contener, en este orden conceptual: **Ruta**, **Entrenamiento**, **IDIOMAS**, **Teoría** y **Estadísticas**.
- **IDIOMAS** debe ocupar la posición central y tener mayor jerarquía visual/tamaño.
- En el estado actual, solo **Idiomas** y **Estadísticas** deben estar seleccionables, además de la sección que se encuentre efectivamente en desarrollo. No habilitar secciones incompletas como si estuvieran terminadas.
- El idioma objetivo único de esta etapa es **italiano**.
- Los cambios de configuración deben aplicarse globalmente por defecto, no solo a una actividad o pantalla aislada.
- Conservar los avances del usuario al reorganizar o restaurar la interfaz.

### 2. Teoría: repositorio pedagógico común

- La sección **Teoría** debe estar desbloqueada desde el inicio, para que el usuario pueda consultar los contenidos y revisar resultados sin tener que completar primero la Ruta.
- La interfaz de Teoría debe estar siempre visible y navegable, incluso cuando ciertos contenidos o actividades aún no estén disponibles.
- Presentar las categorías de forma compacta: **Gramática**, **Vocabulario** y **Expresiones**.
- Teoría es el repositorio común de conocimientos de la aplicación. Debe organizarse por dificultad/profundidad y por temas.
- Las preguntas y actividades de Ruta y de los demás modos deben basarse en los contenidos definidos en Teoría. Evitar que cada modo mantenga temarios pedagógicos independientes o contradictorios.

### 3. Ruta: unidades, slides y evaluación

- La Ruta se organiza en unidades/capítulos de **10 ejercicios**.
- Cada unidad introduce primero sus conceptos mediante slides explicativas.
- Después de la introducción, el capítulo 1 evalúa los conceptos de esa unidad.
- Al aprobar la evaluación, marcar las slides/conceptos correspondientes con un ticket verde de completado.
- Una vez aprobados, ofrecer acceso a su repaso desde un panel o navegación lateral.
- La evaluación debe medir contenidos que hayan sido introducidos y estén disponibles en el repositorio común de Teoría.

### 4. Reproducción de voz (TTS): segmentación por idioma

El TTS debe respetar el idioma real de cada fragmento de texto. No debe asignar un único idioma a toda la pregunta cuando esta combina el idioma de origen y el idioma objetivo.

Reglas:

- Por defecto, las instrucciones y preguntas se formulan en el **idioma de origen**.
- Dentro de una instrucción puede aparecer un fragmento que debe evaluarse en el idioma objetivo o, cuando corresponda, en el idioma de origen.
- El TTS debe identificar y reproducir cada segmento en el idioma que le corresponde, manteniendo el orden original de lectura.
- No debe leer toda la pregunta como si estuviera escrita exclusivamente en el idioma de origen ni cambiar al idioma objetivo para leer toda la frase.
- El fragmento correspondiente al **idioma objetivo** debe quedar subrayado en la interfaz para permitir reproducir nuevamente ese fragmento de forma individual.
- El subrayado y la reproducción individual deben aplicarse solo al texto del idioma objetivo, no a la pregunta completa ni a los fragmentos en idioma de origen.
- Por ahora, el TTS no debe aplicarse a alternativas, opciones de respuesta ni respuestas.

**Ejemplo obligatorio de comportamiento**

Texto presentado: «¿Qué significa buongiorno?», donde «buongiorno» es el fragmento en italiano.

Orden de reproducción:
1. «¿Qué significa» — voz en español (idioma de origen).
2. «buongiorno» — voz en italiano (idioma objetivo).

En pantalla, únicamente **buongiorno** debe aparecer subrayado. Al pulsarlo o activar su reproducción individual, debe escucharse nuevamente «buongiorno» en italiano. No se debe volver a leer toda la pregunta.

La segmentación debe funcionar aunque el fragmento insertado esté en el idioma de origen en lugar del idioma objetivo. La regla general es detectar el idioma de cada segmento, no asumir que todo texto entre delimitadores o dentro de una pregunta pertenece siempre al idioma destino.

### 5. Criterios de implementación y validación

- Mantener separadas la presentación de la interfaz, la lógica pedagógica, la generación/evaluación del tutor y los servicios de voz.
- Las reglas de idioma de origen y objetivo deben obtenerse de la configuración global del estudiante.
- Validar el TTS con preguntas mixtas que contengan texto de origen y destino, comprobando tanto el idioma de cada segmento como el orden de reproducción.
- Verificar que solo los fragmentos del idioma objetivo sean subrayables/reproducibles individualmente.
- Comprobar que alternativas y respuestas no activen TTS por ahora.
- Verificar que Ruta, Entrenamiento y las demás actividades utilicen contenidos coherentes con el repositorio de Teoría.
- Las decisiones aquí registradas son requisitos acordados; su inclusión en este documento no implica que ya estén implementadas o probadas en la aplicación.

## Auditoría funcional y criterio de reconstrucción (21-11-2026)

### Criterio rector

La prioridad de esta etapa es **recuperar una base estable y funcional**, no ampliar temarios, idiomas, ejemplos ni volumen de contenido. No se deben seguir construyendo módulos sobre flujos que todavía no estén validados. La restauración debe conservar el historial Git y realizarse de forma incremental, con pruebas de regresión por cada capa.

### Hallazgos en `main`

La rama `main` contiene actualmente una versión simplificada del producto y no representa por sí sola la experiencia funcional completa descrita en las decisiones anteriores:

- La pantalla principal sigue siendo un formulario de configuración de sesión; no contiene la navegación principal acordada (Ruta, Entrenamiento, Idiomas, Teoría y Estadísticas).
- El selector de idioma permite portugués brasileño e inglés, aunque la decisión vigente para esta etapa establece italiano como único idioma objetivo.
- No existe un módulo TTS en esta rama: no aparece `src/core/speech.js` ni hay controles de reproducción segmentada en la interfaz.
- No están implementadas en esta rama las pantallas de Ruta, Teoría y Estadísticas descritas en los requisitos.
- El progreso se conserva en `localStorage`; no existe sincronización remota.
- El flujo IA y el modo local conviven, pero requieren pruebas de integración y regresión de extremo a extremo.
- La conversación IA no incorpora explícitamente el resultado inicial del tutor al historial enviado con la primera respuesta del usuario; debe corregirse y cubrirse con pruebas.
- La suite de `main` cubre módulos y API, pero no incluye Browser E2E ni validación visual/auditiva en dispositivo real.

El CI de `main` aprobó el commit de documentación de esta auditoría. Esto solo confirma que las pruebas existentes pasan; no acredita que los flujos de producto descritos estén implementados.

### Rama funcional de referencia

Existe una rama no fusionada, `feature/mobile-bottom-navigation`, con un PR abierto (#3) sobre `feature/ai-tutor-pedagogy`. Esa rama conserva una implementación mucho más extensa que `main`, incluyendo navegación móvil, flujo de ejercicios, teoría, estadísticas, persistencia, módulo TTS (`src/core/speech.js`), pruebas de voz y Browser E2E, además de `PROJECT_STATUS.md` y `HUMAN_TEST_PLAN.md`.

Sus ejecuciones de CI y Browser E2E más recientes consultadas aparecen aprobadas. Esto la convierte en la principal referencia para recuperar comportamiento ya desarrollado, pero **no debe fusionarse ni restaurarse a ciegas**: contiene requisitos de contenido y una regla anterior de TTS que queda reemplazada por la especificación de segmentación por idioma registrada arriba.

### Orden obligatorio de reconstrucción

1. **Establecer una base reproducible:** identificar el commit funcional de referencia, preservar ramas e historial, instalar dependencias de forma limpia y confirmar arranque local.
2. **Navegación y ciclo de vida:** bienvenida, navegación entre secciones, volver/cerrar, estados iniciales, carga, errores y recuperación. Evitar pantallas sin salida y estados residuales al cambiar de sección.
3. **Estado y persistencia:** separar estado temporal de actividad y progreso persistente; impedir que cambios de idioma/modalidad mezclen preguntas, respuestas, audio o solicitudes anteriores.
4. **Motor común de actividades:** unificar presentación, respuesta, feedback, avance y cancelación. Primero validar una actividad mínima de principio a fin.
5. **Audio/TTS:** recuperar el controlador existente y sustituir la lógica antigua de preguntas mixtas por segmentos explícitos con locale propio. La consigna se reproduce en orden: fragmentos de origen con voz de origen y fragmentos objetivo con voz objetivo; solo los fragmentos objetivo quedan subrayados y reproducibles individualmente. Excluir alternativas y respuestas por ahora.
6. **Integración IA:** validar contrato, contexto, historial, turnos, errores, reintentos, timeout y cancelación. El modo local debe seguir siendo utilizable si el proveedor no está configurado o falla.
7. **Pruebas de regresión:** pruebas unitarias para lógica y estado; API para backend; Browser E2E para navegación y flujos completos; prueba manual en Android para teclado, audio, selector, áreas táctiles y ciclo de vida.
8. **Contenido y expansión:** solo después de estabilizar los puntos anteriores, revisar Teoría, Ruta, catálogos y amplitud de idiomas.

### Regla de alcance

Durante la reconstrucción:
- No ampliar catálogos ni añadir idiomas por anticipado.
- No priorizar ilustraciones, textos extensos, variedad de ejercicios ni perfeccionamiento visual sobre los flujos funcionales.
- Usar contenido mínimo y controlado como fixture para probar navegación, renderizado, evaluación, persistencia y audio.
- Cada función se considera implementada solo cuando existe una prueba que cubre su comportamiento y no introduce regresiones.
- No fusionar ramas, sobrescribir la rama funcional de referencia ni eliminar historial sin una revisión explícita del commit de partida.



## Audio de fondo: formato recomendado (06-12-2026)

- Recomendación técnica: utilizar MP3 como formato principal de reproducción web por su compatibilidad amplia, especialmente en móviles.
- Conservar el archivo OGG original de Wikimedia como fuente; no usar la extensión OGX para este recurso de audio.
- **[PENDIENTE: confirmar e incorporar la pista seleccionada y su archivo convertido]**. No se han añadido archivos ni modificado el reproductor.


## Bitácora TTS: evaluación de motores y decisión provisional (11-12-2026)

**Objetivo:** habilitar voz para las consignas de aprendizaje de italiano y sus segmentos mixtos, respetando la segmentación por idioma ya especificada. La solución debe mantener la aplicación web y minimizar registros, claves, servicios externos y pasos manuales. Las alternativas elegidas deben ser gratuitas para el uso previsto; descartar servicios con funciones esenciales de pago o pruebas temporales.

**Evaluación y decisiones:**

- **Azure Speech:** se investigó por su calidad neural y cuota gratuita F0. Se aparca: el usuario encontró fricción para validar su cuenta Hotmail como cuenta Microsoft y no logró localizar/habilitar Speech en el portal. No continuar con esta ruta salvo que el alta resulte claramente sencilla y sin pasos adicionales relevantes.
- **Edge TTS (paquete Node node-edge-tts):** ruta prioritaria provisional porque se integra en el backend Node existente, no exige registro propio, clave API ni desplegar un servicio adicional, y puede devolver audio MP3. Antes de adoptarlo definitivamente, validar estabilidad, condiciones de uso y que el servicio siga siendo utilizable sin costo para el caso previsto; no prometer disponibilidad contractual ni SLA.
- **Piper:** alternativa local/offline si Edge TTS no resulta suficientemente fiable o deja de ser viable. Evita depender de un servicio remoto, pero agrega el runtime/modelo, tamaño de descarga y consumo de CPU/RAM. Se había identificado un modelo italiano de aproximadamente 63 MB; confirmar voz, licencia y requisitos reales antes de incorporarlo.
- **Audio de fondo y ajustes TTS:** los controles y parámetros de configuración añaden un peso insignificante. El archivo de música añade el tamaño del propio audio. Piper sí puede aumentar de forma apreciable el paquete y los recursos del despliegue; Edge TTS no requiere incluir un modelo de voz local.

**Siguiente paso:** realizar una prueba técnica mínima y aislada de Edge TTS con frases italianas y españolas, incluyendo generación MP3 y reproducción segmentada en el orden correcto. Medir latencia y comportamiento en el hosting previsto. Mantener Piper como plan alternativo, sin instalarlo ni incorporarlo aún. No retomar Azure como requisito.

**Archivos modificados:** README.md únicamente.

**Estado:** [PENDIENTE: validar Edge TTS en un prototipo mínimo antes de integrar el motor en el flujo de actividades. No instalar Piper ni alterar la arquitectura de despliegue hasta tener resultados.]

## Bitácora TTS: prototipo aislado Edge TTS (11-12-2026)

- Se añadió node-edge-tts (MIT, versión compatible ^1.2.12) como dependencia del backend Node.
- Se creó server/edge-tts.js, adaptador aislado que sintetiza segmentos en español chileno (es-CL-CatalinaNeural) e italiano (it-IT-ElsaNeural) y reúne los fragmentos MP3 en memoria.
- Se añadió POST /api/tts, limitado a locales es e it y textos de hasta 500 caracteres. Devuelve audio/mpeg; no se ha conectado todavía a la interfaz ni al flujo de actividades.
- Se añadieron pruebas automatizadas del contrato HTTP, validación de idioma y respuesta MP3 simulada. Estas pruebas no verifican la conexión real al servicio remoto ni la calidad/latencia de las voces.
- El adaptador utiliza el servicio online de Edge TTS mediante un protocolo no oficial. La licencia MIT corresponde al paquete, no concede garantías de disponibilidad ni define por sí sola las condiciones del servicio remoto. No almacenar información sensible en los textos sintetizados.
- Antes de habilitarlo para usuarios, validar generación real desde Render, reproducción en Safari/iOS y Android, latencia, estabilidad y límites de uso. Añadir protección contra abuso/rate limiting antes de exponer el endpoint públicamente.

**Archivos modificados:** package.json, server/edge-tts.js (nuevo), server/index.js, tests/api.test.js, README.md.

**Render:** no requiere nuevas variables de entorno ni servicios adicionales. La nueva dependencia se instala con npm install; los comandos de build/start existentes no cambian. El despliegue debe validarse antes de considerarlo operativo.

**Estado:** [PENDIENTE: el código del prototipo está en main, pero no se ha ejecutado la suite ni una síntesis real desde el hosting. El endpoint está aislado y no se ha integrado a la interfaz.]
