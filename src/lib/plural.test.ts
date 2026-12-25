import { describe, expect, it } from 'vitest'
import { pluralMessages, translatePlural } from './i18n'

const ar = (n: number) => translatePlural('ar', 'searchCount', n, { q: 'قهوة' })
const en = (n: number) => translatePlural('en', 'searchCount', n, { q: 'coffee' })

describe('search results count', () => {
  it('uses the singular in English for one result', () => {
    expect(en(1)).toBe('1 result for “coffee”')
    expect(en(2)).toBe('2 results for “coffee”')
    expect(en(21)).toBe('21 results for “coffee”')
  })

  it('uses the Arabic form for the number, not one form for every count', () => {
    expect(ar(1)).toBe('نتيجة واحدة عن «قهوة»')
    expect(ar(2)).toBe('نتيجتان عن «قهوة»')
    expect(ar(3)).toBe('3 نتائج عن «قهوة»')
    expect(ar(10)).toBe('10 نتائج عن «قهوة»')
    expect(ar(11)).toBe('11 نتيجة عن «قهوة»')
    expect(ar(100)).toBe('100 نتيجة عن «قهوة»')
  })

  it('keeps Western digits in both languages', () => {
    for (const s of [ar(1), ar(2), ar(3), ar(11), ar(100), en(1), en(2)]) {
      expect(s).not.toMatch(/[\u0660-\u0669\u06F0-\u06F9]/)
    }
  })

  it('has a form for every category its language can select', () => {
    for (const [lang, keys] of Object.entries(pluralMessages) as ['ar' | 'en', Record<string, Record<string, string | undefined>>][]) {
      for (const [key, forms] of Object.entries(keys)) {
        const categories = new Set<string>()
        for (let n = 0; n <= 200; n++) categories.add(new Intl.PluralRules(lang).select(n))
        for (const c of categories) expect(forms[c], `${lang}.${key} is missing the ${c} form`).toBeTruthy()
      }
    }
  })
})
