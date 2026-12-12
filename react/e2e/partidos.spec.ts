import { expect, test } from '@playwright/test'

test('HU-1: la portada muestra cada partido en una tarjeta y quién ganó', async ({ page }) => {
  await page.goto('/')

  const partidos = page.getByRole('list', { name: 'Partidos' })
  await expect(partidos.getByRole('article')).toHaveCount(12)
  await expect(partidos.getByRole('article', { name: 'Camba Cuá FC vs River Plate' })).toContainText('Ganó Camba Cuá FC')
})
