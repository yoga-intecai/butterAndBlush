import { spawn } from 'node:child_process'
import { chromium } from 'playwright-core'

const baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4173'
const executablePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe'
const server = spawn(process.execPath, ['node_modules/vite/bin/vite.js', 'preview', '--host', '127.0.0.1', '--port', '4173'], {
  cwd: process.cwd(),
  stdio: ['ignore', 'pipe', 'pipe'],
})
let serverOutput = ''
server.stdout.on('data', (chunk) => {
  serverOutput += chunk.toString()
})
server.stderr.on('data', (chunk) => {
  serverOutput += chunk.toString()
})

const wait = (milliseconds) => new Promise((resolve) => setTimeout(resolve, milliseconds))

async function waitForServer() {
  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl)
      if (response.ok) return
    } catch {
      await wait(250)
    }
  }
  throw new Error(`Preview server did not start. ${serverOutput}`)
}

async function run() {
  await waitForServer()
  const browser = await chromium.launch({ executablePath, headless: true, args: ['--no-sandbox'] })
  const problems = []

  const watch = (page, label) => {
    page.on('console', (message) => {
      if (message.type() === 'error') problems.push(`${label} console error: ${message.text()}`)
    })
    page.on('pageerror', (error) => problems.push(`${label} page error: ${error.message}`))
  }

  const load = async (page, path) => {
    await page.goto(`${baseUrl}${path}`, { waitUntil: 'domcontentloaded' })
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(350)
  }

  const checkNoHorizontalScroll = async (page, label) => {
    const metrics = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }))
    if (metrics.scrollWidth > metrics.innerWidth + 1) {
      problems.push(`${label}: horizontal scroll ${metrics.scrollWidth}px > ${metrics.innerWidth}px`)
    }
  }

  const checkImages = async (page, label) => {
    const brokenImages = await page.evaluate(async () => {
      const images = Array.from(document.images)
      images.forEach((image) => {
        image.loading = 'eager'
      })
      await Promise.all(images.map((image) => image.decode().catch(() => null)))
      return images.filter((image) => image.complete && image.naturalWidth === 0).map((image) => image.src)
    })
    if (brokenImages.length > 0) {
      problems.push(`${label}: ${brokenImages.length} broken image(s): ${brokenImages.join(', ')}`)
    }
  }

  const viewports = [
    { width: 320, height: 720, label: 'mobile-320' },
    { width: 390, height: 844, label: 'mobile-390' },
    { width: 768, height: 1024, label: 'tablet-768' },
    { width: 1024, height: 768, label: 'laptop-1024' },
    { width: 1440, height: 900, label: 'desktop-1440' },
  ]

  for (const viewport of viewports) {
    const context = await browser.newContext({ viewport: { width: viewport.width, height: viewport.height } })
    const page = await context.newPage()
    watch(page, viewport.label)
    await load(page, '/')
    await checkNoHorizontalScroll(page, `${viewport.label} home`)
    const headline = await page.locator('h1').first().textContent()
    if (!headline?.includes('Freshly Baked')) problems.push(`${viewport.label}: hero headline missing`)
    await context.close()
  }

  const desktop = await browser.newContext({ viewport: { width: 1440, height: 900 } })
  await desktop.addInitScript(() => {
    window.open = () => null
  })
  const page = await desktop.newPage()
  watch(page, 'desktop')

  for (const path of ['/about', '/menu', '/gallery', '/contact', '/missing-page']) {
    await load(page, path)
    await checkNoHorizontalScroll(page, `desktop ${path}`)
    const heading = await page.locator('h1').first().textContent()
    if (!heading?.trim()) problems.push(`desktop ${path}: no page heading`)
  }

  await load(page, '/')
  await checkImages(page, 'home')
  const sections = await page.locator('section').count()
  if (sections < 8) problems.push(`home: expected at least 8 sections, found ${sections}`)

  await page.getByRole('link', { name: 'Our Menu' }).first().click()
  await page.waitForURL('**/menu')

  await page.getByRole('button', { name: 'Brownies', exact: true }).click()
  await page.waitForURL('**/menu?category=Brownies')
  await page.waitForTimeout(400)
  const brownieCards = await page.locator('article').count()
  if (brownieCards !== 2) problems.push(`filter: expected 2 brownie products, found ${brownieCards}`)

  await page.getByRole('searchbox', { name: 'Search the menu' }).fill('zzzzzz')
  await page.waitForTimeout(400)
  const emptyState = await page.getByText('No treats found').count()
  if (emptyState !== 1) problems.push('search: empty state missing')

  await page.getByRole('button', { name: 'Show all treats' }).click()
  await page.waitForTimeout(400)
  const orderHref = await page.locator('a[aria-label^="Order "]').first().getAttribute('href')
  if (!orderHref?.startsWith('https://wa.me/919876543210?text=')) problems.push(`whatsapp: invalid order link ${orderHref}`)

  await page.getByRole('link', { name: 'Gallery' }).first().click()
  await page.waitForURL('**/gallery')
  await checkImages(page, 'gallery')
  await page.locator('button[aria-label^="View "]').first().click()
  const dialogVisible = await page.getByRole('dialog').isVisible()
  if (!dialogVisible) problems.push('gallery: lightbox did not open')
  await page.keyboard.press('Escape')
  if ((await page.getByRole('dialog').count()) !== 0) problems.push('gallery: lightbox did not close')

  await page.getByRole('link', { name: 'Contact' }).first().click()
  await page.waitForURL('**/contact')
  await page.getByRole('button', { name: /Send enquiry on WhatsApp/ }).click()
  const validationMessages = await page.locator('p[id$="-error"]').count()
  if (validationMessages !== 4) problems.push(`form: expected 4 validation errors, found ${validationMessages}`)
  await page.locator('#contact-name').fill('Ananya Sharma')
  await page.locator('#contact-phone').fill('9876543210')
  await page.locator('#contact-email').fill('ananya@example.com')
  await page.locator('#contact-message').fill('I would like a custom birthday cake for Saturday.')
  await page.getByRole('button', { name: /Send enquiry on WhatsApp/ }).click()
  const successVisible = await page.getByText('Your enquiry is ready!').isVisible()
  if (!successVisible) problems.push('form: success state missing')

  const mobile = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true })
  const mobilePage = await mobile.newPage()
  watch(mobilePage, 'mobile-menu')
  await load(mobilePage, '/')
  await mobilePage.getByRole('button', { name: 'Open navigation menu' }).click()
  const mobileNavVisible = await mobilePage.getByRole('navigation', { name: 'Mobile navigation' }).isVisible()
  if (!mobileNavVisible) problems.push('mobile menu: did not open')
  await mobilePage.getByRole('navigation', { name: 'Mobile navigation' }).getByRole('link', { name: 'Gallery' }).click()
  await mobilePage.waitForURL('**/gallery')
  if ((await mobilePage.getByRole('navigation', { name: 'Mobile navigation' }).count()) !== 0) {
    problems.push('mobile menu: did not close after navigation')
  }

  await browser.close()

  if (problems.length > 0) {
    console.error(`Smoke test failed with ${problems.length} problem(s):`)
    problems.forEach((problem) => console.error(`- ${problem}`))
    process.exitCode = 1
    return
  }

  console.log('Smoke test passed: responsive layouts, navigation, filtering, gallery, WhatsApp links, form validation and mobile menu.')
}

try {
  await run()
} finally {
  server.kill('SIGTERM')
}
