// My Trail: node trail.js (needs `vite preview` on port 4173, see README).
const { chromium } = require('playwright')
const B = 'http://localhost:4173/'
const res = []
const ok = (n, c, extra = '') => { res.push(c); console.log((c ? 'PASS ' : 'FAIL ') + n + (extra ? '  ' + extra : '')) }
;(async () => {
  const b = await chromium.launch()
  // layout in both languages
  for (const lang of ['en', 'ar']) for (const w of [1280, 390, 320]) {
    const c = await b.newContext({ viewport: { width: w, height: 800 } }); const p = await c.newPage(); const errs = []
    p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && errs.push(m.text()))
    if (lang === 'ar') await p.addInitScript(() => localStorage.setItem('athari.lang', 'ar'))
    await p.goto(B + '#/trail'); await p.waitForTimeout(800)
    await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight)); await p.waitForTimeout(500)
    const m = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, iw: innerWidth, broken: [...document.images].filter(i => i.complete && i.naturalWidth === 0).length, ext: [...document.images].filter(i => !i.src.startsWith(location.origin)).length }))
    ok(`${lang} ${w} no overflow / broken / external images`, m.sw === m.iw && m.broken === 0 && m.ext === 0, JSON.stringify(m))
    ok(`${lang} ${w} no console errors`, errs.length === 0, errs.join('|'))
    await c.close()
  }
  // behaviour
  const c = await b.newContext({ viewport: { width: 390, height: 900 } }); const p = await c.newPage(); const errs = []
  p.on('pageerror', e => errs.push(e.message))
  await p.goto(B + '#/trail'); await p.waitForTimeout(500)
  const items = () => p.locator('#mytrail-h').locator('xpath=ancestor::section[1]').locator('ol > li')
  ok('starts empty', (await items().count()) === 0 && /empty/.test(await p.locator('#mytrail-h').locator('xpath=ancestor::section[1]').innerText()))
  await p.getByRole('button', { name: 'Add Ghayathi Palm Weavers to My Trail' }).click()
  await p.getByRole('button', { name: 'Add Al Dhafra Fort to My Trail' }).click()
  await p.getByRole('button', { name: 'Add Liwa Sidr Apiary to My Trail' }).click()
  ok('3 stops added', (await items().count()) === 3)
  ok('added button becomes disabled (no duplicates)', await p.getByRole('button', { name: 'Add Al Dhafra Fort to My Trail' }).isDisabled())
  await p.getByRole('button', { name: 'Move Liwa Sidr Apiary up' }).click()
  const order = async () => (await items().allInnerTexts()).map(s => s.split('\n').find(x => /[A-Za-z]{4}/.test(x))?.trim())
  const o1 = await order()
  ok('move up changes order', /Sidr/.test(o1[1]) && /Dhafra/.test(o1[2]), o1.join(' | '))
  const href = await p.getByRole('link', { name: 'Open in Google Maps' }).getAttribute('href')
  const u = new URL(href)
  ok('route link is a Google Maps directions link', u.origin === 'https://www.google.com' && u.pathname === '/maps/dir/' && u.searchParams.get('api') === '1', href)
  ok('route link has origin, waypoint, destination', !!u.searchParams.get('origin') && !!u.searchParams.get('waypoints') && /Al Dhafra Fort/.test(u.searchParams.get('destination')), u.searchParams.get('origin') + ' > ' + u.searchParams.get('waypoints') + ' > ' + u.searchParams.get('destination'))
  await p.reload(); await p.waitForTimeout(600)
  ok('trail survives reload', (await items().count()) === 3)
  await p.getByRole('button', { name: 'Remove Al Dhafra Fort from My Trail' }).click()
  ok('remove works', (await items().count()) === 2)
  // use suggested trail: asks before replacing
  await p.getByRole('button', { name: 'Use this trail' }).first().click(); await p.waitForTimeout(200)
  ok('asks before replacing a non-empty trail', (await p.getByRole('dialog').count()) === 1)
  await p.getByRole('button', { name: 'Replace', exact: true }).click(); await p.waitForTimeout(300)
  const o2 = await order()
  ok('suggested trail copied (Liwa Honey & Dunes: 4 stops incl. LIWA sign)', o2.length === 4 && o2.some(x => /LIWA sign/.test(x)), o2.join(' | '))
  // clear
  await p.getByRole('button', { name: 'Clear trail' }).click(); await p.getByRole('dialog').getByRole('button', { name: 'Clear trail' }).click(); await p.waitForTimeout(300)
  ok('clear empties the trail', (await items().count()) === 0)
  // copy into empty trail goes straight in (no dialog)
  await p.getByRole('button', { name: 'Use this trail' }).nth(1).click(); await p.waitForTimeout(300)
  ok('empty trail: copied without dialog', (await p.getByRole('dialog').count()) === 0 && (await items().count()) >= 2)
  // full at 10
  await p.getByRole('button', { name: 'Clear trail' }).click(); await p.getByRole('dialog').getByRole('button', { name: 'Clear trail' }).click()
  const addBtns = p.getByRole('button', { name: /^Add .* to My Trail$/ })
  for (let i = 0; i < 14; i++) { const n = await addBtns.count(); let clicked = false; for (let j = 0; j < n; j++) { const bt = addBtns.nth(j); if (await bt.isEnabled()) { await bt.click(); clicked = true; break } } if (!clicked) break }
  ok('trail is capped at 10 stops', (await items().count()) === 10, String(await items().count()))
  ok('count label shows 10 of 10', /10 of 10/.test(await p.locator('body').innerText()))
  // garbage in storage
  await p.evaluate(() => localStorage.setItem('athari.mytrail.v1', JSON.stringify([{ k: 'm', id: 'nope' }, { k: 'x', id: 1 }, null, { k: 'p', id: '../../x' }, { k: 'p', id: 'liwa-sign' }, { k: 'p', id: 'liwa-sign' }])))
  await p.reload(); await p.waitForTimeout(600)
  ok('garbage in storage is dropped, valid stop kept once, no crash', (await items().count()) === 1 && errs.length === 0, errs.join('|'))
  await p.evaluate(() => localStorage.setItem('athari.mytrail.v1', '{not json'))
  await p.reload(); await p.waitForTimeout(500)
  ok('broken JSON in storage does not crash', (await items().count()) === 0 && errs.length === 0)
  // single stop gives a search link
  await p.getByRole('button', { name: 'Add LIWA sign to My Trail' }).click()
  const h1 = new URL(await p.getByRole('link', { name: 'Open in Google Maps' }).getAttribute('href'))
  ok('one stop gives a maps search link', h1.pathname === '/maps/search/' && /LIWA/.test(h1.searchParams.get('query')))
  // two tabs: a change in one tab must not be overwritten by the other
  {
    const c2 = await b.newContext({ viewport: { width: 390, height: 900 } })
    const t1 = await c2.newPage(); const t2 = await c2.newPage()
    await t1.goto(B + '#/trail'); await t2.goto(B + '#/trail'); await t1.waitForTimeout(400)
    await t1.getByRole('button', { name: 'Add LIWA sign to My Trail' }).click()
    await t2.getByRole('button', { name: 'Add Al Dhafra Fort to My Trail' }).click(); await t2.waitForTimeout(300)
    const stored = await t1.evaluate(() => JSON.parse(localStorage.getItem('athari.mytrail.v1') || '[]').map(s => s.id))
    ok('two tabs: both stops kept (no lost update)', stored.length === 2 && stored.includes('liwa-sign') && stored.includes('al-dhafra-fort'), stored.join(','))
    await t1.waitForTimeout(400)
    const n1 = await t1.locator('#mytrail-h').locator('xpath=ancestor::section[1]').locator('ol > li').count()
    ok('two tabs: the first tab shows the change made in the second', n1 === 2, String(n1))
    await t1.getByRole('button', { name: 'Clear trail' }).click(); await t1.getByRole('dialog').getByRole('button', { name: 'Clear trail' }).click(); await t1.waitForTimeout(300)
    ok('after Clear, keyboard focus is on the My Trail heading', await t1.evaluate(() => document.activeElement?.id === 'mytrail-h'))
    await c2.close()
  }
  await b.close()
  console.log(res.every(Boolean) ? '\nALL PASSED' : '\nSOME FAILED')
  process.exit(res.every(Boolean) ? 0 : 1)
})()
