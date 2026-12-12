import express from 'express'
import equipos from './data/equipos.json' with { type: 'json' }
import partidos from './data/partidos.json' with { type: 'json' }

type Partido = {
  id: number
  fecha: number
  local: string
  visitante: string
  golesLocal: number | null
  golesVisitante: number | null
}

type DatosPartido = Omit<Partido, 'id'>

const FECHA_MINIMA = 1
const GOLES_MINIMOS = 0
const CODIGO_DATOS_INVALIDOS = 'DATOS_INVALIDOS'
const CODIGO_EQUIPO_NO_EXISTE = 'EQUIPO_NO_EXISTE'

export const app = express()
app.use(express.json())

// Partidos en memoria: se reinician al reiniciar el servidor.
export const fixture: Partido[] = [...partidos]

function existeEquipo(id: unknown): boolean {
  return equipos.some((equipo) => equipo.id === id)
}

function esEnteroDesde(valor: unknown, minimo: number): boolean {
  return Number.isInteger(valor) && (valor as number) >= minimo
}

export function validarPartido(body: Record<string, unknown>): string[] {
  const errores: string[] = []
  if (!esEnteroDesde(body.fecha, FECHA_MINIMA)) errores.push(`fecha debe ser un entero desde ${FECHA_MINIMA}`)
  if (!existeEquipo(body.local)) errores.push('local no es un equipo existente')
  if (!existeEquipo(body.visitante)) errores.push('visitante no es un equipo existente')
  if (body.local === body.visitante) errores.push('local y visitante deben ser distintos')
  if (!esEnteroDesde(body.golesLocal, GOLES_MINIMOS)) errores.push('golesLocal debe ser un entero no negativo')
  if (!esEnteroDesde(body.golesVisitante, GOLES_MINIMOS)) errores.push('golesVisitante debe ser un entero no negativo')
  return errores
}

function agregarPartido(datos: DatosPartido): Partido {
  const siguienteId = Math.max(...fixture.map((partido) => partido.id)) + 1
  const partido: Partido = {
    id: siguienteId,
    fecha: datos.fecha,
    local: datos.local,
    visitante: datos.visitante,
    golesLocal: datos.golesLocal,
    golesVisitante: datos.golesVisitante,
  }
  fixture.push(partido)
  return partido
}

export function buscarPartidosDeEquipo(idEquipo: string): Partido[] {
  return fixture
    .filter((partido) => partido.local === idEquipo || partido.visitante === idEquipo)
    .sort((a, b) => a.fecha - b.fecha || a.id - b.id)
}

app.get('/equipos', (_req, res) => {
  res.json(equipos)
})

app.post('/partidos', (req, res) => {
  const body: Record<string, unknown> = req.body ?? {}
  const detalles = validarPartido(body)
  if (detalles.length > 0) {
    res.status(400).json({ error: 'Datos inválidos', codigo: CODIGO_DATOS_INVALIDOS, detalles })
    return
  }
  res.status(201).json(agregarPartido(body as DatosPartido))
})

app.get('/equipos/:id/partidos', (req, res) => {
  if (!existeEquipo(req.params.id)) {
    res.status(404).json({ error: 'El equipo no existe', codigo: CODIGO_EQUIPO_NO_EXISTE })
    return
  }
  res.json(buscarPartidosDeEquipo(req.params.id))
})
