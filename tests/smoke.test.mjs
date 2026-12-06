import assert from 'node:assert/strict'
import { after, afterEach, before, beforeEach, test } from 'node:test'
import { chromium } from 'playwright'
import { preview } from 'vite'

let server
let browser
let page
let baseUrl
let response

before(async () => {
  server = await preview({ preview: { port: 4174, strictPort: false } })
  baseUrl = server.resolvedUrls?.local?.[0] ?? 'http://localhost:4174/'
  browser = await chromium.launch({ channel: 'chrome', headless: true })
})

after(async () => {
  await browser?.close()
  if (server) {
    server.httpServer.closeAllConnections?.()
    await new Promise((resolve) => server.httpServer.close(resolve))
  }
})

beforeEach(async () => {
  page = await browser.newPage({ viewport: { width: 1280, height: 720 } })
  response = await page.goto(baseUrl, { waitUntil: 'load' })
})

afterEach(async () => {
  await page?.close()
})

test('carga la home y renderiza las secciones', async () => {
  assert.equal(response?.status(), 200)
  assert.match(await page.title(), /Luciano Greco/)
  assert.match(await page.locator('h1').innerText(), /Construyo software/)

  for (const id of [
    'inicio',
    'sobre-mi',
    'proyectos',
    'habilidades',
    'experiencia',
    'formacion',
    'contacto',
  ]) {
    assert.equal(await page.locator(`#${id}`).count(), 1, `falta la sección #${id}`)
  }
})

test('las anclas del menú apuntan a secciones existentes', async () => {
  const links = page.locator('.nav__list a[href^="#"]')
  const count = await links.count()
  assert.equal(count, 6)

  for (let index = 0; index < count; index++) {
    const href = await links.nth(index).getAttribute('href')
    assert.ok(href?.startsWith('#'), `ancla inesperada: ${href}`)
    assert.equal(await page.locator(href).count(), 1, `ancla rota: ${href}`)

    await links.nth(index).click()
    await page.waitForFunction((expected) => window.location.hash === expected, href)
  }
})

test('los enlaces internos y externos son válidos', async () => {
  const anchors = await page.locator('a[href]').evaluateAll((nodes) =>
    nodes.map((node) => ({
      href: node.getAttribute('href') ?? '',
      target: node.getAttribute('target') ?? '',
      rel: node.getAttribute('rel') ?? '',
    })),
  )

  assert.ok(anchors.length > 10)

  for (const { href, target, rel } of anchors) {
    assert.ok(href && href !== '#', 'enlace vacío')

    if (href.startsWith('#')) {
      assert.equal(await page.locator(href).count(), 1, `ancla rota: ${href}`)
    } else if (/^https?:\/\//.test(href)) {
      if (target === '_blank') {
        assert.match(rel, /(noreferrer|noopener)/, `externo sin rel seguro: ${href}`)
      }
    } else {
      assert.match(href, /^(mailto:|tel:|\/)/, `href inesperado: ${href}`)
    }
  }
})

test('los metadatos SEO están completos y coinciden con el dominio', async () => {
  const meta = await page.evaluate(() => {
    const content = (selector) =>
      document.querySelector(selector)?.getAttribute('content') ?? ''
    const canonical =
      document.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? ''
    const jsonLd = [...document.querySelectorAll('script[type="application/ld+json"]')].map(
      (script) => JSON.parse(script.textContent ?? '{}'),
    )

    return {
      lang: document.documentElement.lang,
      title: document.title,
      description: content('meta[name="description"]'),
      robots: content('meta[name="robots"]'),
      canonical,
      ogUrl: content('meta[property="og:url"]'),
      ogTitle: content('meta[property="og:title"]'),
      ogImage: content('meta[property="og:image"]'),
      twitterCard: content('meta[name="twitter:card"]'),
      twitterImage: content('meta[name="twitter:image"]'),
      jsonLd,
    }
  })

  assert.match(meta.lang, /^es/)
  assert.match(meta.title, /Luciano Greco/)
  assert.ok(meta.description.length >= 50 && meta.description.length <= 200)
  assert.match(meta.robots, /index/)
  assert.equal(meta.canonical, 'https://luciano.ferreluc.ar/')
  assert.equal(meta.ogUrl, meta.canonical)
  assert.equal(meta.ogTitle, meta.title)
  assert.equal(meta.ogImage, 'https://luciano.ferreluc.ar/og-image.png')
  assert.equal(meta.twitterCard, 'summary_large_image')
  assert.equal(meta.twitterImage, meta.ogImage)

  const types = meta.jsonLd.map((item) => item['@type'])
  assert.ok(types.includes('Person'))
  assert.ok(types.includes('WebSite'))
})

test('el menú móvil y el modal de certificados funcionan', async () => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.reload({ waitUntil: 'load' })

  const toggle = page.locator('.nav-toggle')
  assert.equal(await toggle.getAttribute('aria-expanded'), 'false')

  await toggle.click()
  await page.waitForFunction(
    () => document.querySelector('.nav-toggle')?.getAttribute('aria-expanded') === 'true',
  )
  assert.equal(await page.locator('#contenido').getAttribute('inert'), '')

  await page.keyboard.press('Escape')
  await page.waitForFunction(
    () => document.querySelector('.nav-toggle')?.getAttribute('aria-expanded') === 'false',
  )
  await page.waitForFunction(
    () => !document.getElementById('contenido')?.hasAttribute('inert'),
  )

  await page.locator('.cert-card').first().click()
  const modal = page.locator('.modal')
  await modal.waitFor({ state: 'visible' })

  assert.equal(await modal.getAttribute('role'), 'dialog')
  assert.equal(await modal.getAttribute('aria-modal'), 'true')
  assert.equal(await modal.evaluate((element) => element.parentElement?.tagName), 'BODY')
  await page.waitForFunction(
    () => document.getElementById('contenido')?.hasAttribute('inert') === true,
  )

  await page.keyboard.press('Escape')
  await modal.waitFor({ state: 'detached' })
  await page.waitForFunction(
    () => !document.getElementById('contenido')?.hasAttribute('inert'),
  )
  await page.waitForFunction(() =>
    document.activeElement?.classList.contains('cert-card'),
  )
})
