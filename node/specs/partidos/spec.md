# Cargar resultados y consultar partidos de un equipo

**Módulo:** node
**Estado:** implementada

## Problema
Hoy la API solo lista equipos. Se necesita cargar resultados de partidos y consultar los partidos de un equipo.

## Decisiones
- `POST /partidos` crea un partido nuevo con `{ fecha, local, visitante, golesLocal, golesVisitante }`; el servidor asigna el siguiente `id` y responde 201 con el partido. Los pendientes (goles `null`) no se tocan.
- Validación: `local` y `visitante` existen y son distintos; goles enteros >= 0; `fecha` entera >= 1. Si falla: 400 `{ error, codigo: "DATOS_INVALIDOS", detalles: [...] }` con todos los errores.
- `GET /equipos/{id}/partidos`: partidos donde el equipo es local o visitante (incluye pendientes), ordenados por `fecha` y luego `id`. Forma igual al README.
- Equipo inexistente: 404 `{ error, codigo: "EQUIPO_NO_EXISTE" }`.
- Supuesto: datos en memoria; se reinician con el servidor.

## Historias de usuario

| ID | Como | Quiero | Para |
|---|---|---|---|
| HU-1 | organizador de la liga | cargar el resultado de un partido | que quede registrado |
| HU-2 | hincha | ver los partidos de un equipo | seguir su campaña |

## Criterios de aceptación

| ID | Historia | Dado | Cuando | Entonces |
|---|---|---|---|---|
| CA-1 | HU-1 | un partido válido | hago `POST /partidos` | 201 con el partido y un `id` nuevo |
| CA-2 | HU-1 | un body con varios datos inválidos | hago `POST /partidos` | 400 `DATOS_INVALIDOS` con todos los errores en `detalles` |
| CA-3 | HU-2 | un equipo existente | hago `GET /equipos/{id}/partidos` | 200 con solo sus partidos, ordenados por fecha e id |
| CA-4 | HU-2 | un id de equipo que no existe | hago `GET /equipos/{id}/partidos` | 404 `EQUIPO_NO_EXISTE` |

## Fuera de alcance
- Control de partidos duplicados.
- Editar o borrar partidos, y cargar goles en los pendientes.
- Persistencia fuera de memoria.
