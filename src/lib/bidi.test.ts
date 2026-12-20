import { describe, expect, it } from 'vitest'
import { ltrNumbers } from './bidi'

const LRM = '\u200E'

describe('ltrNumbers', () => {
  it('puts a left-to-right mark before a number with a separator', () => {
    expect(ltrNumbers('موسم 1972-73')).toBe(`موسم ${LRM}1972-73`)
    expect(ltrNumbers('نحو 1,934 مترًا')).toBe(`نحو ${LRM}1,934 مترًا`)
    expect(ltrNumbers('1571-1882')).toBe(`${LRM}1571-1882`)
  })

  it('leaves a plain number alone', () => {
    expect(ltrNumbers('اتأسس سنة 1936')).toBe('اتأسس سنة 1936')
  })

  it('leaves English text alone', () => {
    expect(ltrNumbers('founded in 1936, champions in 1972-73')).toBe(`founded in 1936, champions in ${LRM}1972-73`)
  })
})
