import { existsSync } from 'node:fs'
import { chromium } from 'playwright'
import { preview } from 'vite'

const filename = 'gimika-kickoff.pdf'
const width = 1600
const height = 1000
const imagePages = []
const systemChromium = ['/usr/bin/chromium', '/usr/bin/chromium-browser'].find(existsSync)
const executablePath = process.env.PDF_CHROMIUM_PATH ?? systemChromium
const browser = await chromium.launch({ executablePath })
let server

try {
  server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
  const address = server.httpServer.address()
  const url = `http://127.0.0.1:${address.port}`
  const page = await browser.newPage({ viewport: { width, height }, reducedMotion: 'reduce' })
  await page.goto(url, { waitUntil: 'load' })
  await page.locator('.deck-shell').waitFor({ timeout: 60_000 })
  await page.addStyleTag({ content: `
    .deck-actions, .deck-controls, .bookend-fullscreen, .map-back, .sequence-header .text-button,
    .safety-contact-reset, .location-photo button { visibility: hidden; }
    .map-info, .schedule-scroll, .stage-viewport { scrollbar-width: none; }
  ` })

  async function capture() {
    await page.evaluate(async () => {
      await document.fonts.ready
      await Promise.all([...document.querySelectorAll('.stage img')].map((image) => image.decode()))
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)))
    })
    imagePages.push(await page.screenshot({ type: 'jpeg', quality: 89, animations: 'disabled' }))
  }

  const next = page.locator('.deck-next')
  const thanks = page.locator('#closing-title')
  while (!(await thanks.isVisible())) {
    if (imagePages.length >= 180) throw new Error('The walkthrough did not reach Terima Kasih.')
    await capture()

    // The interactive Next control is hidden in screenshots. Keyboard navigation
    // follows the same walkthrough and includes method images with multiple frames.
    if (await next.isDisabled()) throw new Error('The walkthrough ended before Terima Kasih.')
    await page.keyboard.press('ArrowRight')
  }
  await capture()

  const pdfPage = await browser.newPage()
  await pdfPage.route('https://presentation.invalid/**', (route) => {
    const index = Number(new URL(route.request().url()).pathname.slice(1))
    return route.fulfill({ contentType: 'image/jpeg', body: imagePages[index] })
  })
  await pdfPage.setContent(`
    <!doctype html>
    <html lang="id">
      <title>Rapat Koordinasi</title>
      <style>
        @page { size: ${width}px ${height}px; margin: 0; }
        body { margin: 0; }
        img { display: block; width: ${width}px; height: ${height}px; break-inside: avoid; }
        img + img { break-before: page; }
      </style>
      ${imagePages.map((_, index) => `<img src="https://presentation.invalid/${index}" alt="">`).join('')}
    </html>
  `)
  await pdfPage.evaluate(() => Promise.all([...document.images].map((image) => image.decode())))
  await pdfPage.pdf({ path: `dist/${filename}`, preferCSSPageSize: true, printBackground: true })
  console.log(`Created dist/${filename} (${imagePages.length} pages)`)
} finally {
  await browser.close()
  await server?.close()
}
