# Tarjeta de resultado de un partido

**Módulo:** react
**Estado:** implementada

## Problema
La portada solo lista equipos. Se quiere ver cada partido en una tarjeta y que se note quién ganó.

## Decisiones
- Se muestran los 12 partidos de `partidos.json` (incluidos pendientes), ordenados por fecha y luego id, en una lista con nombre accesible "Partidos".
- Cada tarjeta es un `<article>` con `aria-label="<Local> vs <Visitante>"` y muestra "Fecha N", nombres de equipos (de `equipos.json`) y goles.
- Ganador: su nombre en negrita **y** el texto "Ganó <equipo>" (no solo color). Empate: "Empate". Pendiente: "Pendiente" y "–" en lugar de goles.
- `TarjetaPartido` recibe `partido`, `nombreLocal` y `nombreVisitante`; el resultado lo calcula la función pura `obtenerResultado(partido)`.
- Supuesto: si un id de equipo no está en `equipos.json`, se muestra el id.
- Una sola historia: así hay un solo E2E por tarea, como pide `general.md`.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | hincha | ver cada partido en una tarjeta y notar quién ganó | seguir la liga de un vistazo |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido con ganador | se muestra su tarjeta | se ven fecha, nombres, goles y "Ganó <ganador>" |
| CA-2 | HU-1 | un partido empatado | se muestra su tarjeta | se ve "Empate" |
| CA-3 | HU-1 | un partido pendiente | se muestra su tarjeta | se ve "Pendiente" y "–" en lugar de goles |
| CA-4 | HU-1 | los datos de ejemplo | se abre la portada | la lista "Partidos" tiene 12 tarjetas, ordenadas por fecha e id |

## Fuera de alcance
- Agrupar por fecha con títulos, filtrar u ordenar desde la UI.
- Cargar o editar resultados.
