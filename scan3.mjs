import puppeteer from 'puppeteer-core'
const norm = (s) => s.replace(/[\u064B-\u0652\u0670\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
const targets = ['خلاص','دلوقتي','دلوقت','أهو','اهو','سلام','عم']
const ranges = JSON.parse(process.env.RANGES)
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const pending = []
for (const [a, b] of ranges) for (let n = a; n <= b; n++) pending.push(n)
const pages = []
for (let i = 0; i < 2; i++) { const p = await browser.newPage(); await p.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36'); pages.push(p) }
let idx = 0, fails = 0
const hits = []
async function worker(p) {
  while (idx < pending.length) {
    const n = pending[idx++]
    try {
      const r = await p.goto(`https://shamela.ws/book/150964/${n}`, { waitUntil: 'domcontentloaded', timeout: 20000 })
      if (!r || r.status() !== 200) { fails++; await new Promise(r2 => setTimeout(r2, 500)); continue }
      const d = await p.evaluate(() => ({ h: document.title, t: document.body.innerText }))
      const nt = norm(d.t)
      for (const tg of targets) {
        if (nt.includes(norm(tg))) {
          const pos = nt.indexOf(norm(tg))
          hits.push({ page: n, target: tg, title: d.h.replace(' - المكتبة الشاملة', ''), snippet: d.t.slice(Math.max(0, pos - 120), pos + 420).replace(/\n+/g, ' | ') })
          break
        }
      }
      await new Promise(r2 => setTimeout(r2, 200))
    } catch (e) { fails++ }
  }
}
await Promise.all(pages.map(worker))
await browser.close()
console.log('pages', pending.length, 'fails', fails, 'hits', hits.length)
for (const h of hits) console.log(JSON.stringify(h))
