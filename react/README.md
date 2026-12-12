# React: tarjeta de resultado

**Pedido:** "Quiero ver cada partido en una tarjeta, y que se note quién ganó."

- Datos: `src/data/partidos.json` y `src/data/equipos.json`.
- Dónde: un componente nuevo `src/components/TarjetaPartido.tsx`, mostrado en `src/App.tsx`.
- Ejemplo a seguir: `src/components/ListaEquipos.tsx` y su test.
- E2E: en `e2e/`.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev`

## Implementado

- `TarjetaPartido` muestra cada partido en un `<article>` con fecha, equipos y goles. El ganador va en negrita y con el texto "Ganó <equipo>"; si no, "Empate" o "Pendiente" (con "–" en lugar de goles).
- La portada lista los 12 partidos en "Partidos", ordenados por fecha e id.
- Probar: `npm run dev` y abrir `http://localhost:5173`. Tests: `npm test` y `npm run e2e`.
- Spec: `specs/tarjeta-partido/`.
