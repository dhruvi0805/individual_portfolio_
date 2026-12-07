import AxeBuilder from '@axe-core/playwright'
import { expect, test, type Page } from '@playwright/test'

test.use({ reducedMotion: 'reduce' })

async function scan(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze()
  expect(results.violations.filter(({ impact }) => impact === 'serious' || impact === 'critical')
    .map(({ id, nodes }) => ({ id, elements: nodes.map(node => node.target) })))
    .toEqual([])
}

for (const route of ['./', 'portfolio.html', 'case-studies/neuronet.html', 'case-studies/bench-and-bolt.html', 'case-studies/dopamenu.html', 'case-studies/funny-money.html']) {
  test('accessibility scan for ' + route, async ({ page }) => {
    expect((await page.goto(route))?.ok()).toBe(true)
    await scan(page)
  })
}

test('accessibility scan for an opened case study with reduced motion', async ({ page }) => {
  await page.goto('portfolio.html')
  const controls = page.locator('.project-film-controls')
  const project = controls.getByRole('button', { name: 'DopaMenu' })
  await project.press('Enter')
  const card = page.getByRole('region', { name: 'Selected case study' })
  await expect(card.getByRole('heading', { name: 'DopaMenu', exact: true })).toBeVisible()
  await expect(card.getByRole('button', { name: 'Back to reel' })).toBeFocused()
  await scan(page)
  await page.keyboard.press('Escape')
  await expect(card).toHaveCount(0)
  await expect(project).toBeFocused()
})
