// Menu pages and menu QR: node menu.js (needs `vite preview` on port 4173, see README).
const { chromium } = require('playwright')
const QRCode = require('qrcode')
const { execSync } = require('child_process')
const B = 'http://localhost:4173/'
const res = []
const ok = (n, c, extra = '') => { res.push(c); console.log((c ? 'PASS ' : 'FAIL ') + n + (extra ? '  ' + extra : '')) }
;(async () => {
  for (const [n, u] of [['menu-cafe', B + '#/menu/rouie-madinat-zayed'], ['menu-maker', B + '#/menu/sadu-weaving-madinat-zayed'], ['menu-unknown', B + '#/menu/nope']]) await QRCode.toFile(n + '.png', u, { width: 500, margin: 4 })
  execSync('python3 y4m.py menu-cafe menu-maker menu-unknown')
  const fake = f => ['--use-fake-ui-for-media-stream', '--use-fake-device-for-media-stream', '--use-file-for-fake-video-capture=' + process.cwd() + '/' + f + '.y4m']

  // 1. pages and layout
  const b = await chromium.launch()
  for (const lang of ['en', 'ar']) for (const w of [390, 320]) {
    const c = await b.newContext({ viewport: { width: w, height: 800 } }); const p = await c.newPage(); const errs = []
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()))
    if (lang === 'ar') await p.addInitScript(() => localStorage.setItem('athari.lang', 'ar'))
    for (const path of ['menu/rouie-madinat-zayed', 'menu/redel-cafe-abu-dhabi', 'menu/sadu-weaving-madinat-zayed', 'maker/rouie-madinat-zayed']) {
      await p.goto(B + '#/' + path); await p.waitForTimeout(400)
      const sw = await p.evaluate(() => [document.documentElement.scrollWidth, innerWidth])
      ok(`${lang} ${w} ${path} no overflow`, sw[0] === sw[1], sw.join('/'))
    }
    await p.goto(B + '#/menu/rouie-madinat-zayed'); await p.waitForTimeout(300)
    const txt = await p.locator('main').innerText()
    ok(`${lang} ${w} sample warning shown on cafe menu`, /NOT the real menu|ليست القائمة الحقيقية/.test(txt))
    ok(`${lang} ${w} no price on cafe menu`, !/AED|د\.إ/.test(txt))
    await p.goto(B + '#/menu/sadu-weaving-madinat-zayed'); await p.waitForTimeout(300)
    ok(`${lang} ${w} maker menu shows prices and no sample warning`, /AED|د\.إ/.test(await p.locator('main').innerText()) && !/NOT the real menu|ليست القائمة الحقيقية/.test(await p.locator('main').innerText()))
    await p.goto(B + '#/menu/nope'); await p.waitForTimeout(300)
    ok(`${lang} ${w} unknown menu id -> not found`, (await p.locator('main').innerText()).length < 400 && !/AED/.test(await p.locator('main').innerText()))
    ok(`${lang} ${w} no console errors`, errs.length === 0, errs.join('|'))
    await c.close()
  }
  // 2. menu QR modal
  {
    const c = await b.newContext({ viewport: { width: 390, height: 800 } }); const p = await c.newPage()
    await p.goto(B + '#/maker/rouie-madinat-zayed'); await p.waitForTimeout(400)
    await p.getByRole('button', { name: /Menu QR Code/ }).click(); await p.waitForTimeout(300)
    ok('cafe: no booth/menu tab switch (menu only)', (await p.getByRole('button', { name: /Booth card/ }).count()) === 0)
    ok('cafe card says not the real menu', /not the real menu/.test(await p.getByRole('dialog').innerText()))
    const val = await p.evaluate(() => document.querySelector('[role=dialog] svg[data-athari-qr] title')?.textContent)
    ok('cafe menu QR title', /Menu QR code for Rouie/.test(val || ''), val)
    await p.getByRole('dialog').locator('svg[data-athari-qr]').first().screenshot({ path: 'cafe-menu-card.png' })
    await p.keyboard.press('Escape')
    await p.goto(B + '#/maker/sadu-weaving-madinat-zayed'); await p.waitForTimeout(400)
    await p.getByRole('button', { name: /Booth QR Code/ }).click(); await p.waitForTimeout(300)
    await p.getByRole('button', { name: /Menu card/ }).click(); await p.waitForTimeout(200)
    ok('maker menu tab headline', /Scan to see the menu/.test(await p.getByRole('dialog').innerText()))
    await p.getByRole('dialog').locator('svg[data-athari-qr]').first().screenshot({ path: 'maker-menu-card.png' })
    await c.close()
  }
  // 2b. stale or broken saved data
  {
    const c = await b.newContext({ viewport: { width: 390, height: 800 } }); const p = await c.newPage(); const errs = []
    p.on('pageerror', e => errs.push(e.message))
    await p.goto(B + '#/makers'); await p.waitForTimeout(300)
    // saved copy of Rouie without a menu (as saved by an older version): the menu must come back from the seed
    await p.evaluate(() => {
      const make = () => ({ id: 'rouie-madinat-zayed', name: { en: 'Rouie', ar: 'Rouie' }, area: { en: 'Madinat Zayed', ar: 'مدينة زايد' }, category: 'cafes', tagline: { en: 'x', ar: 'x' }, story: [], timeline: [], verified: false, status: 'approved', listing: 'unclaimed', accent: '#8e4a2b', products: [] })
      localStorage.setItem('athari.makers.v1', JSON.stringify([make()]))
    })
    await p.reload(); await p.goto(B + '#/menu/rouie-madinat-zayed'); await p.reload(); await p.waitForTimeout(500)
    const t1 = await p.locator('main').innerText()
    ok('old saved copy without menu still shows the sample menu and its label', /Flat white/.test(t1) && /NOT the real menu/.test(t1))
    // broken menu data is ignored (saved copy dropped), no crash
    await p.evaluate(() => {
      const bad = { id: 'rouie-madinat-zayed', name: { en: 'Rouie', ar: 'Rouie' }, area: { en: 'a', ar: 'a' }, category: 'cafes', tagline: { en: 'x', ar: 'x' }, story: [], timeline: [], verified: false, status: 'approved', listing: 'unclaimed', accent: '#000', products: [], menu: [{ title: null }, null] }
      localStorage.setItem('athari.makers.v1', JSON.stringify([bad]))
    })
    await p.reload(); await p.waitForTimeout(500)
    const t2 = await p.locator('main').innerText()
    ok('garbage menu in storage does not crash the page', !/Something went wrong/i.test(t2) && /Flat white/.test(t2) && errs.length === 0, errs.join('|'))
    await c.close()
  }
  await b.close()
  const dec = execSync(`python3 -I -c "import cv2,zxingcpp;[print(f,[x.text for x in zxingcpp.read_barcodes(cv2.imread(f))]) for f in ('cafe-menu-card.png','maker-menu-card.png')]"`).toString()
  console.log(dec)
  ok('cafe menu card decodes to the menu URL', dec.includes('#/menu/rouie-madinat-zayed') && !dec.includes('?s=b'))
  ok('maker menu card decodes to the menu URL', dec.includes('#/menu/sadu-weaving-madinat-zayed'))

  // 3. scanner opens menus, refuses unknown menu ids
  for (const [video, expect, label] of [['menu-cafe', /#\/menu\/rouie-madinat-zayed$/, 'cafe menu QR opens the menu'], ['menu-maker', /#\/menu\/sadu-weaving-madinat-zayed$/, 'maker menu QR opens the menu'], ['menu-unknown', /#\/makers$/, 'unknown menu id is refused (stays on the page)']]) {
    const sb = await chromium.launch({ args: fake(video) })
    const c = await sb.newContext({ viewport: { width: 390, height: 800 }, permissions: ['camera'] }); const p = await c.newPage()
    await p.goto(B + '#/makers'); await p.waitForTimeout(500)
    await p.getByRole('button', { name: /^Scan$/ }).click(); await p.waitForTimeout(3500)
    ok(label, expect.test(p.url()), p.url())
    if (video === 'menu-unknown') ok('refusal keeps dialog open', (await p.getByRole('dialog').count()) === 1)
    ok(video + ' did not save to My Pass', !(await p.evaluate(() => localStorage.getItem('athari.saved') || '')).includes('rouie'))
    await sb.close()
  }
  // 4. the scanner (camera) closes when the page changes, e.g. with the Back button
  {
    const sb = await chromium.launch({ args: fake('menu-unknown') })
    const c = await sb.newContext({ viewport: { width: 390, height: 800 }, permissions: ['camera'] }); const p = await c.newPage()
    await p.goto(B + '#/pass'); await p.waitForTimeout(300); await p.goto(B + '#/makers'); await p.waitForTimeout(500)
    await p.getByRole('button', { name: /^Scan$/ }).click(); await p.waitForTimeout(1500)
    const live = () => p.evaluate(() => [...document.querySelectorAll('video')].flatMap(v => v.srcObject ? v.srcObject.getTracks() : []).filter(t => t.readyState === 'live').length)
    ok('camera live while scanner is open', (await live()) === 1)
    await p.goBack(); await p.waitForTimeout(800)
    ok('Back closes the scanner dialog', (await p.getByRole('dialog').count()) === 0, p.url())
    ok('Back leaves no live camera track', (await live()) === 0)
    await sb.close()
  }
  console.log(res.every(Boolean) ? '\nALL PASSED' : '\nSOME FAILED')
  process.exit(res.every(Boolean) ? 0 : 1)
})()
