import puppeteer from 'puppeteer-core'
const BASE = 'https://f58748c5.lahjaty.pages.dev'
const jobs = [
  { name: 'p338-ma3lesh-ar-1280', lang: 'ar', w: 1280, h: 1400, text: 'معلش' },
  { name: 'p338-ya3am-ar-1280', lang: 'ar', w: 1280, h: 1400, text: 'يا عم' },
  { name: 'p338-ma3lesh-en-1280', lang: 'en', w: 1280, h: 1400, text: 'معلش' },
  { name: 'p338-ya3am-en-1280', lang: 'en', w: 1280, h: 1400, text: 'يا عم' },
  { name: 'p338-ma3lesh-ar-390', lang: 'ar', w: 390, h: 844, text: 'معلش' },
  { name: 'p338-ya3am-ar-390', lang: 'ar', w: 390, h: 844, text: 'يا عم' },
]
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
for (const j of jobs) {
  const page = await browser.newPage()
  await page.setViewport({ width: j.w, height: j.h, deviceScaleFactor: 2 })
  const state = { state: { lang: j.lang, theme: 'light', dialectId: 'cai', myDialectId: 'cai', myDialectAsked: true, goal: 'travel', showTranslit: false }, version: 1 }
  await page.evaluateOnNewDocument((v) => { try { localStorage.setItem('lahjaty:v1', v) } catch (e) {} }, JSON.stringify(state))
  await page.goto(BASE + '/?cb=' + Date.now(), { waitUntil: 'networkidle2' })
  await page.goto(BASE + '/dialects/cai/?cb=' + Date.now(), { waitUntil: 'networkidle2' })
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
