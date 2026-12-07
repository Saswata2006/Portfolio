import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { chromium } from '@playwright/test'

const baseURL = process.env.PORTFOLIO_TEST_URL ?? 'http://127.0.0.1:3100'
const chrome =
  process.env.PLAYWRIGHT_CHROME_PATH ??
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const widths = [360, 390, 768, 1024, 1440, 1920]
const routes = [
  '/',
  '/about',
  '/projects',
  '/projects/fraud-risk-intelligence',
  '/projects/khoj',
  '/projects/advocate-portfolio',
  '/lab',
  '/contact',
  '/missing-page',
]
const artifacts = 'tests/artifacts'
const interactionsOnly = process.argv.includes('--interactions-only')
await mkdir(artifacts, { recursive: true })
const browser = await chromium.launch({
  executablePath: chrome,
  headless: true,
})
const report = {
  baseURL,
  routes: [],
  screenshots: [],
  interactions: [],
  errors: [],
  externalRequests: [],
}

try {
  if (!interactionsOnly) {
    for (const width of widths) {
      for (const theme of ['light', 'dark']) {
        const context = await browser.newContext({
          viewport: { width, height: 900 },
          deviceScaleFactor: 1,
          colorScheme: theme,
          hasTouch: width < 768,
          isMobile: width < 768,
        })
        await context.addInitScript(
          (chosen) => localStorage.setItem('theme', chosen),
          theme,
        )
        const page = await context.newPage()
        page.on('pageerror', (error) =>
          report.errors.push(`${width}/${theme}: ${error.message}`),
        )
        page.on('console', (message) => {
          if (
            message.type() === 'error' &&
            !page.url().endsWith('/missing-page')
          )
            report.errors.push(`${width}/${theme}: ${message.text()}`)
        })
        page.on('request', (request) => {
          if (
            !request.url().startsWith(baseURL) &&
            !request.url().startsWith('data:')
          )
            report.externalRequests.push(request.url())
        })
        for (const route of routes) {
          const response = await page.goto(`${baseURL}${route}`, {
            waitUntil: 'networkidle',
          })
          const expected = route === '/missing-page' ? 404 : 200
          assert.equal(
            response?.status(),
            expected,
            `${route} at ${width}px ${theme}`,
          )
          await page.locator('h1').first().waitFor()
          const layout = await page.evaluate(() => ({
            viewport: innerWidth,
            document: document.documentElement.scrollWidth,
            body: document.body.scrollWidth,
            theme: document.documentElement.classList.contains('dark')
              ? 'dark'
              : 'light',
            brokenImages: [...document.images]
              .filter((image) => image.complete && image.naturalWidth === 0)
              .map((image) => image.src),
          }))
          assert.ok(
            layout.document <= layout.viewport + 1 &&
              layout.body <= layout.viewport + 1,
            `horizontal overflow on ${route} at ${width}px ${theme}: ${JSON.stringify(layout)}`,
          )
          assert.equal(layout.theme, theme, `theme on ${route} at ${width}px`)
          assert.deepEqual(
            layout.brokenImages,
            [],
            `broken images on ${route} at ${width}px`,
          )
          report.routes.push({
            width,
            theme,
            route,
            status: expected,
            overflow: false,
          })
          if (
            (route === '/projects' || route.startsWith('/projects/')) &&
            ((width === 390 && theme === 'light') ||
              (width === 1440 && theme === 'dark'))
          ) {
            const name = `${route.slice(1).replaceAll('/', '-')}-${width}-${theme}.png`
            await page.screenshot({
              path: `${artifacts}/${name}`,
              animations: 'disabled',
            })
            report.screenshots.push(name)
          }
          if (route === '/' && (width === 390 || width === 1440)) {
            const name = `home-${width}-${theme}.png`
            await page.screenshot({
              path: `${artifacts}/${name}`,
              animations: 'disabled',
            })
            report.screenshots.push(name)
            await page.locator('#skills-heading').scrollIntoViewIfNeeded()
            await page.waitForTimeout(850)
            const skillsName = `skills-${width}-${theme}.png`
            await page.screenshot({
              path: `${artifacts}/${skillsName}`,
              animations: 'disabled',
            })
            report.screenshots.push(skillsName)
          }
        }
        await context.close()
      }
    }
  }

  const desktop = await browser.newContext({
    viewport: { width: 1440, height: 900 },
  })
  const page = await desktop.newPage()
  await page.goto(baseURL, { waitUntil: 'networkidle' })
  await page.getByRole('button', { name: 'Choose color theme' }).click()
  await page.getByRole('menuitemradio', { name: 'Dark' }).click()
  await page.waitForFunction(() =>
    document.documentElement.classList.contains('dark'),
  )
  await page.reload()
  assert.equal(
    await page.evaluate(() =>
      document.documentElement.classList.contains('dark'),
    ),
    true,
  )
  report.interactions.push('theme switch and persistence')
  await page
    .getByRole('navigation', { name: 'Main navigation' })
    .getByRole('link', { name: 'Work' })
    .click()
  await page.waitForURL('**/projects')
  await page.goBack()
  await page.waitForURL(baseURL + '/')
  await page.goForward()
  await page.waitForURL('**/projects')
  report.interactions.push('navigation and browser back/forward')
  const filters = page.getByRole('group', {
    name: 'Filter projects by category',
  })
  await filters.getByRole('button', { name: 'Data Science' }).click()
  assert.equal(
    await page.locator('[aria-label="Project collection"] article').count(),
    1,
  )
  assert.ok(
    await page
      .getByRole('heading', { name: 'Fraud Risk Intelligence' })
      .isVisible(),
  )
  await filters.getByRole('button', { name: 'Client Work' }).click()
  assert.equal(
    await page.locator('[aria-label="Project collection"] article').count(),
    1,
  )
  assert.ok(
    await page.getByRole('heading', { name: 'Advocate Portfolio' }).isVisible(),
  )
  await filters.getByRole('button', { name: 'All Projects' }).click()
  assert.equal(
    await page.locator('[aria-label="Project collection"] article').count(),
    3,
  )
  report.interactions.push('accessible project category filtering')
  await page
    .locator('[aria-label="Project collection"] article')
    .filter({ hasText: 'Fraud Risk Intelligence' })
    .getByRole('link')
    .click()
  await page.waitForURL('**/projects/fraud-risk-intelligence')
  assert.ok(
    await page
      .getByRole('heading', { name: 'Results and evaluation' })
      .isVisible(),
  )
  assert.equal(await page.locator('main img').count(), 0)
  assert.equal(
    await page.getByRole('button', { name: /Enlarge image:/ }).count(),
    0,
  )
  assert.equal(await page.getByText('Project visual pending').count(), 0)
  report.interactions.push(
    'case study navigation and image-free media fallback',
  )
  await page.goto(baseURL)
  const parallaxBefore = await page
    .locator('[data-parallax]')
    .first()
    .evaluate((el) => getComputedStyle(el).transform)
  await page.mouse.wheel(0, 800)
  await page.waitForTimeout(500)
  assert.ok(await page.evaluate(() => scrollY > 0))
  const parallaxAfter = await page
    .locator('[data-parallax]')
    .first()
    .evaluate((el) => getComputedStyle(el).transform)
  assert.notEqual(parallaxAfter, parallaxBefore)
  report.interactions.push('wheel scrolling and Lenis initialization')
  await page.waitForTimeout(800)
  await page
    .locator('#skills-preview [data-reveal]')
    .first()
    .scrollIntoViewIfNeeded()
  await page.waitForFunction(
    () =>
      getComputedStyle(document.querySelector('#skills-preview [data-reveal]'))
        .opacity === '1',
  )
  assert.equal(
    await page
      .locator('#skills-preview [data-reveal]')
      .first()
      .evaluate((el) => getComputedStyle(el).opacity),
    '1',
  )
  await page
    .locator('#skills-preview [data-reveal-direction="left"]')
    .first()
    .scrollIntoViewIfNeeded()
  await page.waitForFunction(
    () =>
      getComputedStyle(
        document.querySelector(
          '#skills-preview [data-reveal-direction="left"]',
        ),
      ).opacity === '1',
  )
  assert.equal(
    await page
      .locator('#skills-preview [data-reveal-direction="left"]')
      .first()
      .evaluate((el) => getComputedStyle(el).opacity),
    '1',
  )
  const progress = await page
    .locator('[data-scroll-progress]')
    .evaluate((el) => getComputedStyle(el).transform)
  assert.notEqual(progress, 'none')
  report.interactions.push('scroll-triggered reveal and progress')
  await page.goto(baseURL)
  await page.keyboard.press('PageDown')
  await page.waitForTimeout(400)
  assert.ok(await page.evaluate(() => scrollY > 0))
  report.interactions.push('keyboard scrolling')

  await page.goto(`${baseURL}/contact`, { waitUntil: 'networkidle' })
  const contact = page.getByRole('form', { name: 'Contact form' })
  assert.equal(await contact.getByRole('textbox').count(), 4)
  assert.equal(
    await page.getByRole('link', { name: /Preview PDF|Download PDF/ }).count(),
    0,
  )
  assert.equal(
    await page
      .getByRole('link', { name: /GitHub.*opens in a new tab/i })
      .count(),
    2,
  )
  assert.equal(
    await page.getByRole('link', { name: /LinkedIn|LeetCode/i }).count(),
    0,
  )
  report.interactions.push('approved GitHub and missing résumé fallback')

  await contact.getByRole('button', { name: 'Send message' }).click()
  assert.ok(
    await page.getByText('Please correct the highlighted fields.').isVisible(),
  )
  assert.ok(await page.getByText('Enter your full name.').isVisible())
  report.interactions.push('client-side contact validation')

  const validContact = {
    name: 'Test Sender',
    email: 'sender@example.com',
    subject: 'Portfolio question',
    message: 'This is a test message long enough for validation.',
    website: '',
  }
  const apiHeaders = { 'Content-Type': 'application/json' }
  const invalid = await page.request.post(`${baseURL}/api/contact`, {
    data: { ...validContact, subject: 'Injected\r\nBcc: test@example.com' },
  })
  assert.equal(invalid.status(), 400)
  const wrongType = await page.request.post(`${baseURL}/api/contact`, {
    headers: { 'Content-Type': 'text/plain' },
    data: JSON.stringify(validContact),
  })
  assert.equal(wrongType.status(), 415)
  const crossOrigin = await page.request.post(`${baseURL}/api/contact`, {
    headers: { Origin: 'https://other.example' },
    data: validContact,
  })
  assert.equal(crossOrigin.status(), 403)
  const oversized = await page.request.post(`${baseURL}/api/contact`, {
    data: { ...validContact, message: 'x'.repeat(20000) },
  })
  assert.equal(oversized.status(), 413)
  const unicodeAtLimit = await page.request.post(`${baseURL}/api/contact`, {
    data: { ...validContact, message: '界'.repeat(4000) },
  })
  assert.equal(unicodeAtLimit.status(), 503)
  const spam = await page.request.post(`${baseURL}/api/contact`, {
    headers: apiHeaders,
    data: { ...validContact, website: 'https://spam.example' },
  })
  assert.equal(spam.status(), 200)
  const unavailable = await page.request.post(`${baseURL}/api/contact`, {
    headers: apiHeaders,
    data: validContact,
  })
  assert.equal(unavailable.status(), 503)
  report.interactions.push(
    'server validation, size limit, honeypot, and missing configuration',
  )

  await contact
    .getByRole('textbox', { name: 'Full name' })
    .fill(validContact.name)
  await contact
    .getByRole('textbox', { name: 'Email address' })
    .fill(validContact.email)
  await contact
    .getByRole('textbox', { name: 'Subject' })
    .fill(validContact.subject)
  await contact
    .getByRole('textbox', { name: 'Message' })
    .fill(validContact.message)
  await page.route('**/api/contact', async (route) => {
    assert.equal(route.request().method(), 'POST')
    await new Promise((resolve) => setTimeout(resolve, 250))
    await route.fulfill({
      status: 502,
      contentType: 'application/json',
      body: JSON.stringify({
        message: 'Message delivery failed. Please try again later.',
      }),
    })
  })
  await contact.getByRole('button', { name: 'Send message' }).click()
  await contact.getByRole('button', { name: 'Sending…' }).waitFor()
  assert.equal(
    await contact.getByRole('button', { name: 'Sending…' }).isDisabled(),
    true,
  )
  await page
    .getByText('Message delivery failed. Please try again later.')
    .waitFor()
  await page.unroute('**/api/contact')
  report.interactions.push('contact pending state and mocked provider error')

  await page.route('**/api/contact', async (route) => {
    await route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ message: 'Your message was sent.' }),
    })
  })
  await contact.getByRole('button', { name: 'Send message' }).click()
  await page.getByText('Your message was sent.').waitFor()
  assert.equal(
    await contact.getByRole('textbox', { name: 'Full name' }).inputValue(),
    '',
  )
  await page.unroute('**/api/contact')
  report.interactions.push('mocked contact success feedback and form reset')
  await desktop.close()

  const mobile = await browser.newContext({
    viewport: { width: 390, height: 844 },
    isMobile: true,
    hasTouch: true,
  })
  const m = await mobile.newPage()
  await m.goto(baseURL, { waitUntil: 'networkidle' })
  const menuHitTarget = await m
    .getByRole('button', { name: 'Open navigation' })
    .evaluate((button) => {
      const rect = button.getBoundingClientRect()
      const hit = document.elementFromPoint(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
      )
      return {
        buttonReceivesPointer: hit === button || button.contains(hit),
        coveringElement: hit?.outerHTML.slice(0, 240),
        scrollY,
      }
    })
  assert.ok(
    menuHitTarget.buttonReceivesPointer,
    `mobile menu is covered: ${JSON.stringify(menuHitTarget)}`,
  )
  await m.getByRole('button', { name: 'Open navigation' }).click()
  await m
    .getByRole('navigation', { name: 'Mobile navigation' })
    .getByRole('link', { name: 'About' })
    .click()
  await m.waitForURL('**/about')
  assert.equal(await m.getByRole('dialog').count(), 0)
  report.interactions.push('mobile sheet navigation and closure')
  await m.goto(baseURL)
  assert.ok(await m.evaluate(() => navigator.maxTouchPoints > 0))
  const touch = await mobile.newCDPSession(m)
  await touch.send('Input.dispatchTouchEvent', {
    type: 'touchStart',
    touchPoints: [{ x: 190, y: 720 }],
  })
  for (const y of [650, 560, 460, 360, 260]) {
    await touch.send('Input.dispatchTouchEvent', {
      type: 'touchMove',
      touchPoints: [{ x: 190, y }],
    })
  }
  await touch.send('Input.dispatchTouchEvent', {
    type: 'touchEnd',
    touchPoints: [],
  })
  await m.waitForFunction(() => scrollY > 0)
  report.interactions.push('touch-capable native scrolling')
  await mobile.close()

  const labContext = await browser.newContext({
    viewport: { width: 1024, height: 900 },
  })
  const labPage = await labContext.newPage()
  await labPage.goto(`${baseURL}/lab`, { waitUntil: 'networkidle' })
  const classification = labPage.getByRole('region', {
    name: 'Classification metrics explorer',
  })
  await classification
    .getByRole('button', { name: 'Load fraud research preset' })
    .click()
  assert.equal(
    await classification
      .getByRole('spinbutton', { name: 'True positives' })
      .inputValue(),
    '53',
  )
  assert.ok(await classification.getByText('89.83%').isVisible())
  await classification
    .getByRole('spinbutton', { name: 'True positives' })
    .fill('0')
  assert.ok(await classification.getByText('0.00%').first().isVisible())
  const finance = labPage.getByRole('region', {
    name: 'Risk and return explorer',
  })
  await finance
    .getByRole('spinbutton', { name: 'Allocation to Asset A (%)' })
    .fill('100')
  assert.ok(await finance.getByText('8.00%', { exact: true }).isVisible())
  await finance
    .getByRole('spinbutton', { name: 'Correlation (−1 to 1)' })
    .fill('5')
  assert.equal(
    await finance
      .getByRole('spinbutton', { name: 'Correlation (−1 to 1)' })
      .inputValue(),
    '1',
  )
  report.interactions.push('Lab calculations, preset, and input bounds')
  await labContext.close()

  const reduced = await browser.newContext({
    viewport: { width: 1024, height: 768 },
    reducedMotion: 'reduce',
  })
  const r = await reduced.newPage()
  await r.goto(baseURL)
  await r.locator('#skills-preview').scrollIntoViewIfNeeded()
  assert.equal(
    await r
      .locator('#skills-preview [data-reveal]')
      .first()
      .evaluate((el) => getComputedStyle(el).opacity),
    '1',
  )
  report.interactions.push('reduced-motion content visibility')
  await reduced.close()

  const noJS = await browser.newContext({ javaScriptEnabled: false })
  const n = await noJS.newPage()
  await n.goto(baseURL)
  assert.equal(
    await n
      .getByRole('heading', { name: /Turning data into intelligence/i })
      .isVisible(),
    true,
  )
  await n.goto(`${baseURL}/contact`)
  assert.equal(
    await n
      .getByRole('heading', { name: 'Tell me what’s on your mind.' })
      .isVisible(),
    true,
  )
  report.interactions.push('server content visible without JavaScript')
  await noJS.close()

  assert.deepEqual(report.errors, [], 'browser console or page errors')
  assert.deepEqual(
    [...new Set(report.externalRequests)],
    [],
    'unexpected external requests',
  )
} finally {
  await browser.close()
  await writeFile(
    `${artifacts}/visual-results.json`,
    JSON.stringify(report, null, 2),
  )
}
console.log(
  JSON.stringify(
    {
      routes: report.routes.length,
      screenshots: report.screenshots,
      interactions: report.interactions,
      errors: report.errors,
      externalRequests: [...new Set(report.externalRequests)],
    },
    null,
    2,
  ),
)
