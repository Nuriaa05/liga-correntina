# Plan: Tarjeta de resultado de un partido

**Módulo:** react
**Spec:** `spec.md`

## Archivo de código
- `react/src/components/TarjetaPartido.tsx` (más su `TarjetaPartido.module.css` y el uso en `src/App.tsx`, como pide el README del módulo).

## Enfoque
- `obtenerResultado(partido)` pura: devuelve `'local' | 'visitante' | 'empate' | 'pendiente'`.
- `TarjetaPartido`: `<article aria-label>` con fecha, nombres, goles (o "–") y el texto del resultado; el ganador con clase `ganador` del CSS Module.
- `App.tsx`: ordena los partidos por fecha e id, resuelve nombres con `equipos.json` y los muestra en `<ul aria-label="Partidos">`.

## Estándares que aplican
- Componente <= 40 líneas, props <= 5, `import type`, `key` por `id`.
- CSS Modules, sin estilos inline. `<article>` con nombre accesible; resultado en texto, no solo color.
- Tests con Testing Library por rol/texto, un test por CA con su ID. E2E con Playwright en `e2e/`.

## Riesgos y casos borde
- `App.tsx` también cambia (lo pide el README): se mantiene mínimo.
- Vitest necesita procesar `.module.css` (Vite lo hace sin config extra).
