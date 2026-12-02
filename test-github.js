import path from 'node:path'

process.env.PLAYWRIGHT_BROWSERS_PATH = '0'

const { chromium } = await import('playwright')

const browser = await chromium.launch({ headless: false })

try {
  const context = await browser.newContext({
    viewport: { width: 1280, height: 900 },
  })
  const page = await context.newPage()

  await page.goto('https://github.com', {
    waitUntil: 'domcontentloaded',
    timeout: 60_000,
  })
  await new Promise((resolve) => setTimeout(resolve, 2_000))

  if (/\/(login|session)/.test(new URL(page.url()).pathname)) {
    console.log(
      'GitHub requiere inicio de sesión. Iniciá sesión manualmente en la ventana abierta; el script esperará.',
    )
    await page.waitForFunction(
      () => !/\/(login|session)/.test(location.pathname),
      null,
      { timeout: 0 },
    )
  }

  const title = await page.title()
  const screenshotPath = path.resolve('github.png')

  console.log(`Título: ${title}`)
  console.log(`URL: ${page.url()}`)
  await page.screenshot({ path: screenshotPath })
  console.log(`Captura guardada en: ${screenshotPath}`)
} finally {
  await browser.close()
}
