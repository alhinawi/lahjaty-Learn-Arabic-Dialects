import puppeteer from 'puppeteer-core'
const norm = (s) => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').trim()
const jobs = JSON.parse(process.env.JOBS) // [{w:'معلش', a:1667, b:1930}]
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await browser.newPage()
await p.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')
const cache = new Map()
async function get(n) {
  if (cache.has(n)) return cache.get(n)
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const r = await p.goto(`https://shamela.ws/book/150964/${n}`, { waitUntil: 'domcontentloaded', timeout: 25000 })
      if (r && r.status() === 200) {
        const d = await p.evaluate(() => ({ h: document.title, t: document.body.innerText }))
        const parts = d.h.split(' - ')
        const entry = parts.length >= 3 ? parts[parts.length - 2] : ''
        const v = { n, entry, title: d.h, text: d.t }
        cache.set(n, v)
        await new Promise(r => setTimeout(r, 250))
        return v
      }
    } catch (e) {}
    await new Promise(r => setTimeout(r, 800))
  }
  return null
}
for (const j of jobs) {
  let lo = j.a, hi = j.b
  while (hi - lo > 2) {
    const mid = Math.floor((lo + hi) / 2)
    const v = await get(mid)
    if (!v) { console.log('FAIL page', mid); break }
    if (norm(v.entry) < norm(j.w)) lo = mid; else hi = mid
  }
  console.log('## target', j.w, 'window', lo, hi, 'entry@lo', (await get(lo))?.entry, 'entry@hi', (await get(hi))?.entry)
  for (let n = Math.max(j.a, lo - 10); n <= Math.min(j.b, hi + 12); n++) {
    const v = await get(n)
    if (!v) continue
    if (norm(v.text).includes(norm(j.w))) {
      const t = norm(v.text), pos = t.indexOf(norm(j.w))
      console.log('HIT', n, '|', v.title.replace(' - المكتبة الشاملة', ''), '|', v.text.slice(Math.max(0, pos - 200), pos + 500).replace(/\n+/g, ' | '))
    }
  }
}
await browser.close()
