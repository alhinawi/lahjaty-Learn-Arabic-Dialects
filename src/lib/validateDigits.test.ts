import { describe, expect, it } from 'vitest'
import { arabicIndicDigitPaths } from './validate'

describe('arabicIndicDigitPaths', () => {
  it('finds Arabic-Indic digits in nested strings and reports their path', () => {
    const value = { noteAr: 'اتأسس سنة ١٩٣٦', ok: 'اتأسس سنة 1936', list: ['نحو ١٠ كيلومتر', 'نحو 10 كيلومتر'] }
    expect(arabicIndicDigitPaths(value)).toEqual(['noteAr', 'list[0]'])
  })

  it('returns nothing when every number uses Latin digits', () => {
    expect(arabicIndicDigitPaths({ a: 'سنة 1972-73', b: '1972-73', c: 1946 })).toEqual([])
  })

  it('leaves the Arabic comma and Arabic letters alone', () => {
    expect(arabicIndicDigitPaths('القاهرة، مصر، سنة 2024')).toEqual([])
  })
})
