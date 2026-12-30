import puppeteer from 'puppeteer-core'
const browser = await puppeteer.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] })
const p = await browser.newPage()
await p.setUserAgent('Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36')
const r = await p.goto('https://shamela.ws/book/150964/1700', { waitUntil: 'domcontentloaded', timeout: 30000 })
console.log('status', r && r.status())
const d = await p.evaluate(() => ({ h: document.title, len: document.body.innerText.length, t: document.body.innerText.slice(0, 500) }))
console.log(JSON.stringify(d).slice(0, 900))
await browser.close()
