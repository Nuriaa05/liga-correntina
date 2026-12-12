import { render, screen, within } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { App } from './App'

describe('App', () => {
  it('CA-4: la portada muestra los 12 partidos ordenados por fecha e id', () => {
    render(<App />)

    const tarjetas = within(screen.getByRole('list', { name: 'Partidos' })).getAllByRole('article')

    expect(tarjetas).toHaveLength(12)
    expect(tarjetas[0]).toHaveAccessibleName('Camba Cuá FC vs River Plate')
    expect(tarjetas[11]).toHaveAccessibleName('Sportivo vs Curupay')
  })
})
