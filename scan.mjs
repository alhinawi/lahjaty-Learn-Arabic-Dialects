import puppeteer from 'puppeteer-core'
const norm = (s) => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
const targets = process.env.TARGETS.split(',')
const ranges = JSON.parse(process.env.RANGES) // [[start,end],...]
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const pages = []
for (let i = 0; i < 4; i++) pages.push(await browser.newPage())
for (const p of pages) await p.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')
const pending = []
for (const [a, b] of ranges) for (let n = a; n < b; n++) pending.push(n)
console.log('pages to scan', pending.length)
let idx = 0
const found = []
async function worker(p) {
  while (idx < pending.length) {
    const n = pending[idx++]
    try {
      await p.goto(`https://shamela.ws/book/150964/${n}`, { waitUntil: 'domcontentloaded', timeout: 30000 })
      const d = await p.evaluate(() => ({ h: document.title, t: document.body.innerText }))
      const nt = norm(d.t)
      for (const tg of targets) {
        if (nt.includes(norm(tg))) {
          const pos = nt.indexOf(norm(tg))
          found.push({ page: n, target: tg, heading: d.h.slice(0, 120), snippet: d.t.slice(Math.max(0, pos - 200), pos + 400).replace(/\n+/g, ' | ') })
        }
      }
    } catch (e) { /* skip */ }
  }
}
await Promise.all(pages.map(worker))
await browser.close()
console.log('FOUND', found.length)
for (const f of found) console.log(JSON.stringify(f))
