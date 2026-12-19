// Renders each sample maker's booth QR from a running preview at many sizes, saves PNGs to ./out and
// decodes them with jsQR. Usage (from this folder): npm i playwright jsqr pngjs && node sweep.mjs [baseUrl]
// Then: python3 decode.py   (needs: pip install opencv-python zxing-cpp)
import fs from 'node:fs'
import { chromium } from 'playwright'
import jsQR from 'jsqr'
import { PNG } from 'pngjs'

const base = process.argv[2] || 'http://localhost:4173/'
fs.rmSync('out', { recursive: true, force: true })
fs.mkdirSync('out', { recursive: true })
const browser = await chromium.launch()
let ok = 0
let n = 0
for (const dpr of [1, 2]) {
  const ctx = await browser.newContext({ viewport: { width: 900, height: 1500 }, deviceScaleFactor: dpr })
  const page = await ctx.newPage()
  await page.goto(base + '#/makers')
  await page.waitForTimeout(600)
  const ids = await page.evaluate(() => [...new Set([...document.querySelectorAll('a[href*="#/maker/"]')].map((a) => a.getAttribute('href').split('/').pop()))])
  for (const id of ids.filter((i) => !/rouie|redel/.test(i))) {
    await page.goto(base + '#/maker/' + id)
    await page.waitForTimeout(500)
    await page.getByRole('button', { name: /Booth QR/i }).first().click()
    await page.waitForTimeout(500)
    for (let w = 110; w <= 330; w += 11) {
      await page.evaluate((w) => {
        const s = document.querySelector('[data-athari-qr]')
        s.style.width = `${w}px`
        s.style.height = `${w}px`
      }, w)
      await page.waitForTimeout(60)
      const buf = await (await page.$('[data-athari-qr]')).screenshot()
      fs.writeFileSync(`out/${id.slice(0, 8)}_${dpr}_${w}.png`, buf)
      const png = PNG.sync.read(buf)
      const r = jsQR(new Uint8ClampedArray(png.data), png.width, png.height)
      n++
      if (r && r.data.includes(id)) ok++
    }
  }
  await ctx.close()
}
await browser.close()
console.log(`jsQR decoded ${ok} of ${n} renders`)
