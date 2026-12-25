import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { describe, expect, it } from 'vitest'
import HitSubtitle from '../components/HitSubtitle'

const render = (english: string | undefined, standard: string | undefined, lang: 'ar' | 'en') =>
  renderToStaticMarkup(createElement(HitSubtitle, { english, standard, lang }))

describe('search result subtitle', () => {
  it('shows only the Arabic standard line in English mode, on its own line', () => {
    const html = render('N\'Djamena, the capital', 'نجامينا عاصمة تشاد', 'en')
    expect(html).toContain('نجامينا عاصمة تشاد')
    expect(html).not.toContain('the capital')
    expect(html).toMatch(/^<p[^>]*><span[^>]*dir="rtl"[^>]*>/)
  })

  it('shows only the English meaning in Arabic mode', () => {
    const html = render('N\'Djamena, the capital', 'نجامينا عاصمة تشاد', 'ar')
    expect(html).toContain('the capital')
    expect(html).not.toContain('نجامينا')
    expect(html).toContain('dir="ltr"')
  })

  it('never puts two runs of text on the one subtitle line', () => {
    for (const lang of ['ar', 'en'] as const) {
      const html = render('Lake Chad', 'بحيرة تشاد', lang)
      expect(html.match(/<span/g)?.length ?? 0).toBe(1)
    }
  })

  it('renders nothing when the result has nothing to add', () => {
    expect(render(undefined, undefined, 'en')).toBe('')
    expect(render(undefined, undefined, 'ar')).toBe('')
  })
})
