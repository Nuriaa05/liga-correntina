import type { AddressInfo } from 'node:net'
import type { Server } from 'node:http'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const PARTIDO_NUEVO = { fecha: 5, local: 'alvear', visitante: 'sportivo', golesLocal: 2, golesVisitante: 0 }

let server: Server
let url: string

beforeAll(async () => {
  await new Promise<void>((listo) => {
    server = app.listen(0, () => listo())
  })
  url = `http://localhost:${(server.address() as AddressInfo).port}`
})

afterAll(() => {
  server.close()
})

describe('E2E: partidos con el servidor levantado', () => {
  it('HU-1: carga el resultado de un partido por HTTP', async () => {
    const res = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(PARTIDO_NUEVO),
    })

    expect(res.status).toBe(201)
    expect(await res.json()).toMatchObject(PARTIDO_NUEVO)
  })

  it('HU-2: el partido cargado aparece al consultar el equipo', async () => {
    const carga = await fetch(`${url}/partidos`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...PARTIDO_NUEVO, fecha: 6 }),
    })
    const { id } = await carga.json()

    const res = await fetch(`${url}/equipos/sportivo/partidos`)

    expect(res.status).toBe(200)
    expect(await res.json()).toContainEqual({ id, ...PARTIDO_NUEVO, fecha: 6 })
  })
})
