# Revisión: tarjeta-partido (react, commit cb1049a)

Hecha por el agente `revisor`, contra `spec.md`, `docs/estandares/general.md` y `docs/estandares/react.md`.

- **HU-1: cumplida.** La prueba `react/e2e/partidos.spec.ts`: hay 12 tarjetas en la lista "Partidos" y una de ellas dice "Ganó Camba Cuá FC". Hay un solo E2E por tarea, como pide la norma.
- **CA-1, CA-2 y CA-3: cumplidos.** Los prueba `react/src/components/TarjetaPartido.test.tsx`, con un test por criterio y su ID en el nombre. Hay tres detalles menores. CA-2 y CA-3 no tienen los comentarios Dado/Cuando/Entonces que sí tiene CA-1. CA-1 compara `'Camba Cuá FC2'`, un texto que solo funciona porque el nombre y los goles quedan pegados en el DOM, así que es frágil. Ningún test revisa la negrita, y está bien: el estándar pide no buscar por clase CSS.
- **CA-4: cumplido solo en parte.** `react/src/App.test.tsx` comprueba que hay 12 tarjetas, pero el orden no queda probado. `partidos.json` ya viene ordenado por fecha y luego id, así que el test sigue pasando si se borra el `.sort` de `react/src/App.tsx:6`. Para probarlo hay que ordenar datos que vengan desordenados, por ejemplo con una función pura `ordenarPartidos` exportada y testeada.
- **T3: no se puede verificar.** T1 a T5 están marcadas y coinciden con lo hecho, incluidos el README y el estado "implementada". Pero todo entró en un solo commit y no hay registro que muestre si el OK humano llegó antes de escribir el E2E.
- **Casos borde sin test:**
  - Gana el visitante: la rama `'visitante'` de `obtenerResultado` y la negrita del visitante no tienen test unitario ni E2E.
  - Id de equipo que no está en `equipos.json`: el supuesto de la spec está en `buscarNombre` (`?? idEquipo`), pero no tiene test y los datos de ejemplo nunca llegan a esa rama.
  - Un solo gol en `null`: se trata como pendiente y no tiene test. La spec no define este caso.
- **Estándares (detalles menores):**
  - Los textos `` `Ganó ${…}` ``, `` `Fecha ${…}` `` y `" vs "` no son constantes con nombre, y `TEXTO_EMPATE` y `TEXTO_PENDIENTE` sí lo son.
  - `obtenerResultado` se exporta pero no se usa fuera de su archivo.
  - Se cumplen los límites (componente de 18 líneas y 3 props), CSS Modules sin estilos inline, `<article>` con `aria-label`, `import type` y `key` por `id`.
- **Código solo para que pase un test:** no encontré.
- **Fuera de alcance:** no hay nada en los archivos indicados. Los cambios a `App.tsx` y al `.module.css` están previstos en el plan. No pude ver el diff completo del commit porque no tengo acceso a git. Aparte: `equipos.json` es anterior a esta tarea y tiene nombres de clubes reales (River Plate, Boca Juniors, Boca Unidos, Deportivo Mandiyú), y el test nuevo también los usa. Eso choca con la regla de "datos inventados" de `general.md`.
