import puppeteer from 'puppeteer-core'
const norm = (s) => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
const targets = process.env.TARGETS.split(',')
const ranges = JSON.parse(process.env.RANGES)
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const pending = []
for (const [a, b] of ranges) for (let n = a; n < b; n++) pending.push(n)
let idx = 0, fails = 0
const found = []
const nw = Number(process.env.WORKERS || 3)
const pages = []
for (let i = 0; i < nw; i++) { const p = await browser.newPage(); await p.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'); pages.push(p) }
async function worker(p) {
  while (idx < pending.length) {
    const n = pending[idx++]
    try {
      const r = await p.goto(`https://shamela.ws/book/150964/${n}`, { waitUntil: 'domcontentloaded', timeout: 25000 })
      if (!r || r.status() !== 200) { fails++; continue }
      const d = await p.evaluate(() => ({ h: document.title, t: document.body.innerText }))
      const nt = norm(d.t)
      for (const tg of targets) {
        if (nt.includes(norm(tg))) {
          const pos = nt.indexOf(norm(tg))
          found.push({ page: n, target: tg, heading: d.h.replace(' - المكتبة الشاملة', '').slice(0, 90), snippet: d.t.slice(Math.max(0, pos - 150), pos + 350).replace(/\n+/g, ' | ') })
        }
      }
      await new Promise(r => setTimeout(r, 120))
    } catch (e) { fails++ }
  }
}
await Promise.all(pages.map(worker))
await browser.close()
console.log('scanned', pending.length, 'fails', fails, 'found', found.length)
for (const f of found) console.log(JSON.stringify(f))
