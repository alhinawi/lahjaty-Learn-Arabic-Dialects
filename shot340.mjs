import puppeteer from 'puppeteer-core'
const BASE = 'https://7027a7a6.lahjaty.pages.dev'
const jobs = [
  { name: 'p340-balash-ar-1280', lang: 'ar', w: 1280, h: 1400, text: 'بلاش' },
  { name: 'p340-sabah-ar-1280', lang: 'ar', w: 1280, h: 1400, text: 'صباح الفل' },
  { name: 'p340-balash-en-1280', lang: 'en', w: 1280, h: 1400, text: 'بلاش' },
  { name: 'p340-sabah-en-1280', lang: 'en', w: 1280, h: 1400, text: 'صباح الفل' },
  { name: 'p340-balash-ar-390', lang: 'ar', w: 390, h: 844, text: 'بلاش' },
  { name: 'p340-sabah-ar-390', lang: 'ar', w: 390, h: 844, text: 'صباح الفل' },
]
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
for (const j of jobs) {
  const page = await browser.newPage()
  await page.setViewport({ width: j.w, height: j.h, deviceScaleFactor: 2 })
  const state = { state: { lang: j.lang, theme: 'light', dialectId: 'alx', myDialectId: 'cai', myDialectAsked: true, goal: 'travel', showTranslit: false }, version: 1 }
  await page.evaluateOnNewDocument((v) => { try { localStorage.setItem('lahjaty:v1', v) } catch (e) {} }, JSON.stringify(state))
  await page.goto(BASE + '/?cb=' + Date.now(), { waitUntil: 'networkidle2' })
  await page.goto(BASE + '/dialects/alx/?cb=' + Date.now(), { waitUntil: 'networkidle2' })
  await new Promise(r => setTimeout(r, 1500))
  const ok = await page.evaluate((t) => {
    const el = [...document.querySelectorAll('article, li, div')].filter(e => e.innerText && e.innerText.trim().startsWith(t) && e.innerText.length < 420)[0]
    if (!el) return null
    el.scrollIntoView({ block: 'center' })
    return el.innerText.replace(/\n+/g, ' | ').slice(0, 260)
  }, j.text)
  await new Promise(r => setTimeout(r, 700))
  await page.screenshot({ path: `/downloads/${j.name}.png` })
  console.log('==', j.name, ok || 'MISSING')
  await page.close()
}
await browser.close()
