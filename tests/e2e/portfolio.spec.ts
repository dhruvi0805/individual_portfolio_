import { expect, test } from '@playwright/test'

const studies = [
  ['neuronet', 'NeuroNet', 7],
  ['bench-and-bolt', 'Bench & Bolt', 8],
  ['dopamenu', 'DopaMenu', 10],
  ['funny-money', 'Funny Money', 1],
] as const

test('research navigation and all internal case study assets resolve', async ({ page, request }) => {
  expect((await page.goto('./'))?.ok()).toBe(true)
  await expect(page.getByRole('heading', { name: 'AI product design and UX' })).toBeVisible()
  await page.getByRole('link', { name: 'Read employer evidence' }).click()
  await expect(page).toHaveURL(/\/individual_portfolio_\/employers(?:\.html)?$/)
  await expect(page.getByRole('heading', { name: 'Employer research' })).toBeVisible()

  for (const [slug, title, figureCount] of studies) {
    expect((await page.goto('case-studies/' + slug + '.html'))?.ok()).toBe(true)
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    await expect(page.locator('figure:has(img):has(figcaption)')).toHaveCount(figureCount)
    const assets = await page.locator('figure img').evaluateAll(images =>
      images.map(image => (image as HTMLImageElement).src),
    )
    for (const asset of new Set(assets)) {
      expect(asset).toContain('/individual_portfolio_/images/')
      await expect(await request.get(asset)).toBeOK()
    }
    const mainLinks = await page.locator('main a[href^="http"]').evaluateAll(links =>
      links.map(link => (link as HTMLAnchorElement).href),
    )
    expect(mainLinks.length).toBeGreaterThan(0)
    for (const link of mainLinks) expect(new URL(link).protocol).toBe('https:')
    await page.getByRole('link', { name: /Dhruvi Malusare, portfolio home/ }).click()
    await expect(page).toHaveURL(/\/portfolio\.html#top$/)
    await expect(page.getByRole('heading', { level: 1, name: 'Dhruvi Malusare' })).toBeVisible()
  }
})

test('project keyboard controls open, switch and close inline case studies', async ({ page }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  expect((await page.goto('portfolio.html'))?.ok()).toBe(true)
  const reel = page.getByRole('region', { name: 'Featured projects' })
  const controls = reel.locator('.project-film-controls')
  const card = page.getByRole('region', { name: 'Selected case study' })
  const bench = controls.getByRole('button', { name: 'Bench & Bolt' })
  await bench.press('Enter')
  await expect(card.getByRole('heading', { name: 'Bench & Bolt', exact: true })).toBeVisible()
  await expect(card.getByRole('button', { name: 'Back to reel' })).toBeFocused()
  await expect(card.locator('figure:has(img):has(figcaption)')).toHaveCount(8)

  const dopa = controls.getByRole('button', { name: 'DopaMenu' })
  await dopa.press('Enter')
  await expect(card.getByRole('heading', { name: 'DopaMenu', exact: true })).toBeVisible()
  await expect(card.getByRole('heading', { name: 'Bench & Bolt', exact: true })).toHaveCount(0)
  await card.getByRole('button', { name: 'Back to reel' }).press('Enter')
  await expect(card).toHaveCount(0)
  await expect(dopa).toBeFocused()

  await page.getByRole('navigation', { name: 'Portfolio navigation' }).getByRole('link', { name: 'Projects' }).click()
  await expect(page).toHaveURL(/#selected-work$/)
  await expect(page.getByRole('heading', { name: 'Selected work' })).toBeVisible()
  expect(errors).toEqual([])
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)
  expect(overflow).toBeLessThanOrEqual(1)
})

test('the rendered reel accepts a frame click or tap', async ({ page, isMobile }) => {
  await page.goto('portfolio.html')
  const band = page.locator('.project-film-band.is-ready')
  await expect(band).toBeVisible({ timeout: 15_000 })
  await expect(page.locator('.dm-hero-opening')).toHaveCount(0, { timeout: 15_000 })
  const bounds = await band.boundingBox()
  expect(bounds).not.toBeNull()
  if (!bounds) return
  const x = bounds.x + bounds.width / 2
  const y = bounds.y + bounds.height / 2
  if (isMobile) await page.touchscreen.tap(x, y)
  else await page.mouse.click(x, y)
  await expect(page.getByRole('region', { name: 'Selected case study' }).getByRole('heading', { level: 2, name: /^(NeuroNet|Bench & Bolt|DopaMenu|Funny Money)$/ })).toBeVisible()
})
