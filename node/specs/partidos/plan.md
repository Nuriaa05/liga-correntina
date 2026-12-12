# Plan: Cargar resultados y consultar partidos de un equipo

**Módulo:** node
**Spec:** `spec.md`

## Archivo de código
- `node/src/app.ts` (lo pide el README del módulo; no se crea `partidos.routes.ts` para respetar "un archivo de código por tarea").

## Enfoque
- `validarPartido(body)` pura: devuelve la lista de errores (vacía si es válido).
- `POST /partidos`: valida, arma el partido con `id = max + 1`, lo agrega a `fixture`, responde 201.
- `buscarPartidosDeEquipo(id)` pura: filtra por local/visitante y ordena por fecha e id.
- `GET /equipos/:id/partidos`: 404 si el equipo no existe; si no, 200 con la lista.

## Estándares que aplican
- Error `{ error, codigo }` con códigos como constantes `UPPER_SNAKE_CASE`; 400 con `detalles`.
- Handler <= 10 líneas, funciones <= 20, sin `any`, sin números mágicos (`GOLES_MINIMOS`, `FECHA_MINIMA`).
- Tests con supertest sobre `app`, un test por CA con su ID.

## Riesgos y casos borde
- `fixture` es compartido entre tests: los tests no deben depender del orden (CA-3 usa un equipo y comprueba pertenencia y orden, no un largo fijo).
- `app.ts` cerca del límite de 150 líneas.
