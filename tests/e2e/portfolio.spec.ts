import { expect, test } from '@playwright/test'

const studies = [
  ['neuronet', 'NeuroNet', 7],
  ['bench-and-bolt', 'Bench & Bolt', 8],
  ['dopamenu', 'DopaMenu', 10],
  ['funny-money', 'Funny Money', 1],
] as const

test('research navigation and all internal case study assets resolve', async ({ page, request, baseURL }) => {
  expect((await page.goto('career-research.html'))?.ok()).toBe(true)
  await expect(page.getByRole('heading', { name: 'AI product design and UX' })).toBeVisible()
  await page.getByRole('link', { name: 'Read employer evidence' }).click()
  await expect(page).toHaveURL(/\/employers(?:\.html)?$/)
  await expect(page.getByRole('heading', { name: 'Employer research' })).toBeVisible()

  for (const [slug, title, figureCount] of studies) {
    expect((await page.goto('case-studies/' + slug + '.html'))?.ok()).toBe(true)
    await expect(page.getByRole('heading', { level: 1, name: title })).toBeVisible()
    await expect(page.locator('figure:has(img):has(figcaption)')).toHaveCount(figureCount)
    const assets = await page.locator('figure img').evaluateAll(images =>
      images.map(image => (image as HTMLImageElement).src),
    )
    for (const asset of new Set(assets)) {
      expect(asset).toContain(new URL('images/', baseURL).href)
      await expect(await request.get(asset)).toBeOK()
    }
    const mainLinks = await page.locator('main a[href^="http"]').evaluateAll(links =>
      links.map(link => (link as HTMLAnchorElement).href),
    )
    expect(mainLinks.length).toBeGreaterThan(0)
    for (const link of mainLinks) expect(new URL(link).protocol).toBe('https:')
    await page.getByRole('link', { name: /Dhruvi Malusare, portfolio home/ }).click()
    await expect(page).toHaveURL(new URL('#top', baseURL).href)
    await expect(page.getByRole('heading', { level: 1, name: 'Dhruvi Malusare' })).toBeVisible()
  }
})

test('project keyboard controls open, switch and close inline case studies', async ({ page, baseURL }) => {
  const errors: string[] = []
  page.on('pageerror', error => errors.push(error.message))
  page.on('response', response => {
    if (response.url().startsWith(baseURL!) && response.status() >= 400) {
      errors.push(`${response.status()} ${response.url()}`)
    }
  })
  expect((await page.goto('./'))?.ok()).toBe(true)
  await expect(page).toHaveURL(baseURL!)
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
  await page.goto('./')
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

test('the inline NeuroNet button performs a full navigation to the game', async ({ page, isMobile }) => {
  const gameUrl = 'https://dhruvi0805.github.io/IS218_Game/play/'
  await page.route(gameUrl, route => route.fulfill({ contentType: 'text/html', body: '<h1>NeuroNet game</h1>' }))
  await page.goto('./')
  await page.getByRole('button', { name: 'NeuroNet', exact: true }).press('Enter')
  const play = page.getByRole('region', { name: 'Selected case study' }).getByRole('link', { name: 'Play NeuroNet' })
  await expect(play).toHaveAttribute('target', '_self')
  const response = page.waitForResponse(r => r.url() === gameUrl && r.request().isNavigationRequest())
  if (isMobile) await play.tap()
  else await play.click()
  expect((await response).ok()).toBe(true)
  await expect(page).toHaveURL(gameUrl)
  await expect(page.getByRole('heading', { name: 'NeuroNet game' })).toBeVisible()
})
