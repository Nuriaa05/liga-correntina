import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import type { Partido } from '../types'
import { TarjetaPartido } from './TarjetaPartido'

const BASE: Partido = { id: 1, fecha: 3, local: 'camba-cua', visitante: 'river', golesLocal: 2, golesVisitante: 1 }

function mostrarTarjeta(partido: Partido) {
  render(<TarjetaPartido partido={partido} nombreLocal="Camba Cuá FC" nombreVisitante="River Plate" />)
  return screen.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })
}

describe('TarjetaPartido', () => {
  it('CA-1: un partido con ganador muestra fecha, goles y quién ganó', () => {
    // Dado un partido 2-1 / Cuando se muestra su tarjeta
    const tarjeta = mostrarTarjeta(BASE)

    // Entonces se ven la fecha, los goles y el texto del ganador
    expect(tarjeta).toHaveTextContent('Fecha 3')
    expect(tarjeta).toHaveTextContent('Camba Cuá FC2')
    expect(tarjeta).toHaveTextContent('River Plate1')
    expect(screen.getByText('Ganó Camba Cuá FC')).toBeInTheDocument()
  })

  it('CA-2: un partido empatado muestra "Empate"', () => {
    mostrarTarjeta({ ...BASE, golesLocal: 1, golesVisitante: 1 })

    expect(screen.getByText('Empate')).toBeInTheDocument()
    expect(screen.queryByText(/^Ganó/)).not.toBeInTheDocument()
  })

  it('CA-3: un partido pendiente muestra "Pendiente" y "–" en lugar de goles', () => {
    mostrarTarjeta({ ...BASE, golesLocal: null, golesVisitante: null })

    expect(screen.getByText('Pendiente')).toBeInTheDocument()
    expect(screen.getAllByText('–')).toHaveLength(2)
  })
})
