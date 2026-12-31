# Dimensium 3.0 — Museo interactivo (preview)

Prototipo UX en una rama de revisión. La interfaz organiza las 12 lecciones existentes en cinco capítulos, mantiene los dos laboratorios y reúne referencias y glosario en Biblioteca. Los experimentos SVG de punto/recta, esfera/plano y espacio-tiempo están rediseñados; los demás experimentos se reutilizan en la nueva estructura.

- Navegación con rutas hash estables (ej. `/#/es/learn/flatland`), compatible con despliegue estático.
- ES/EN y progreso local (solo se contabiliza una comprobación al elegir la respuesta correcta).
- Separación entre geometría matemática, espacio-tiempo y teorías no confirmadas.
- Carga diferida de simulaciones y avisos si un experimento no puede iniciarse.
- No se utiliza cuenta, base de datos ni analítica nueva. El progreso está vinculado al navegador y al origen web; el de una preview no migra automáticamente a producción.

## Ejecutar y validar

```bash
pnpm install --frozen-lockfile
pnpm run build
pnpm run i18n:check
pnpm run dev
```

Antes de fusionar a producción: probar portada, navegación (atrás/adelante, URL directa, recarga), cambio de idioma y de nuevo al mismo capítulo, progreso con respuestas incorrectas/correctas, teclado y móvil. En Flatland (R=1), radios esperados para z = −1.5, −1, −0.6, 0, 0.6, 1, 1.5: sin intersección, punto, 0.8, 1, 0.8, punto, sin intersección. En el diagrama tiempo-posición, la trayectoria y el marcador comparten x(t); verificar t=0,5,10.

### Taller de formas / Shape workshop
Open `/#/es/lab/custom-lab` (or `/#/en/lab/custom-lab`). Start with a blank grid or a template, draw and connect vertices, edit individual X/Y/Z/W coordinates, extrude by translation along Z or W, and explore all six coordinate-plane orthographic projections. The camera orbit is distinct from the object's six Euclidean rotation angles. A cross-section intersects only the wireframe, not solid faces. Designs auto-save locally and can be imported/exported as validated JSON; undo/redo is available for geometry operations. W represents a mathematical spatial coordinate, not time.
Run `node scripts/workshop-check.mjs` with Node.js 24+ for geometry regression tests.
