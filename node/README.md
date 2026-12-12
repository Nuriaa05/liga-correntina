# Node: resultados y partidos

**Pedido:** "Quiero cargar resultados y consultar los partidos de un equipo."

## Los 2 endpoints

| Endpoint | Para qué |
|---|---|
| `POST /partidos` | Cargar el resultado de un partido |
| `GET /equipos/{id}/partidos` | Ver los partidos de un equipo |

Forma de un partido:

```json
{ "id": 1, "fecha": 1, "local": "camba-cua", "visitante": "river", "golesLocal": 2, "golesVisitante": 1 }
```

Los datos se guardan en memoria.

- Dónde: los dos endpoints en `src/app.ts`.
- Ejemplo a seguir: `GET /equipos` y `tests/equipos.test.ts`.
- E2E: en `e2e/`. Una sola prueba: cargar un resultado y verlo al consultar el equipo.

El pedido está incompleto a propósito: descubrí qué falta decidir.

Probar a mano: `npm run dev` (puerto 3000)

## Implementado

- `POST /partidos`: crea un partido con `{ fecha, local, visitante, golesLocal, golesVisitante }` y responde 201 con su `id`. Si hay datos inválidos responde 400 `DATOS_INVALIDOS` con todos los errores en `detalles`.
- `GET /equipos/{id}/partidos`: partidos del equipo (local o visitante), ordenados por fecha. Si no existe, 404 `EQUIPO_NO_EXISTE`.
- Probar: `npm run dev` y `GET http://localhost:3000/equipos/camba-cua/partidos`. Tests: `npm test` y `npm run e2e`.
- Spec: `specs/partidos/`.
