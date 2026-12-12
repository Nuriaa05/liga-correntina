import request from 'supertest'
import { describe, expect, it } from 'vitest'
import { app } from '../src/app.js'

const PARTIDO_VALIDO = { fecha: 4, local: 'river', visitante: 'curupay', golesLocal: 3, golesVisitante: 1 }

describe('POST /partidos', () => {
  it('CA-1: un partido válido se crea con un id nuevo', async () => {
    // Dado un partido válido / Cuando lo cargo
    const res = await request(app).post('/partidos').send(PARTIDO_VALIDO)

    // Entonces responde 201 con el partido y un id que no existía
    expect(res.status).toBe(201)
    expect(res.body).toMatchObject(PARTIDO_VALIDO)
    expect(res.body.id).toBeGreaterThan(12)
  })

  it('CA-2: un body con varios datos inválidos devuelve todos los errores', async () => {
    const invalido = { fecha: 0, local: 'no-existe', visitante: 'river', golesLocal: -1, golesVisitante: 1.5 }

    const res = await request(app).post('/partidos').send(invalido)

    expect(res.status).toBe(400)
    expect(res.body.codigo).toBe('DATOS_INVALIDOS')
    expect(res.body.error).toEqual(expect.any(String))
    expect(res.body.detalles).toHaveLength(4)
  })
})

describe('GET /equipos/:id/partidos', () => {
  it('CA-3: devuelve solo los partidos del equipo, ordenados por fecha e id', async () => {
    const res = await request(app).get('/equipos/camba-cua/partidos')

    expect(res.status).toBe(200)
    expect(res.body.slice(0, 3).map((p: { id: number }) => p.id)).toEqual([1, 6, 9])
    expect(res.body).toEqual(
      expect.arrayContaining([expect.objectContaining({ id: 6, local: 'boca', visitante: 'camba-cua' })]),
    )
    expect(res.body).not.toEqual(expect.arrayContaining([expect.objectContaining({ id: 2 })]))
  })

  it('CA-4: un equipo que no existe devuelve 404', async () => {
    const res = await request(app).get('/equipos/no-existe/partidos')

    expect(res.status).toBe(404)
    expect(res.body.codigo).toBe('EQUIPO_NO_EXISTE')
    expect(res.body.error).toEqual(expect.any(String))
  })
})
