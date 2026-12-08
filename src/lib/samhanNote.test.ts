import { describe, expect, it } from 'vitest'
import { getFamous } from './content'
import { validateNoteSources } from './noteSources'

describe('Jabal Samhan context note', () => {
  it('keeps the headword and note while citing the Dhofar high point and the leopard reserve', () => {
    const entry = getFamous('dho', 'famous.jabal_samhan')!
    expect(entry.text).toBe('جبل سمحان')
    expect(entry.standard).toBe('جبل سمحان')
    expect(entry.english).toBe('Jabal Samhan')
    expect(entry.example).toBe('من جبل سمحان تشوف السحاب تحتك في الخريف')
    expect(entry.noteAr).toBe('جبل سمحان، أعلى جبال ظفار، ومن ثديياته النمر العربي')
    expect(entry.note).toBe("Jabal Samhan is Dhofar's highest mountain, and the Arabian leopard is among its mammals")
    expect(validateNoteSources(entry)).toEqual([])
    expect(entry.noteSources).toHaveLength(2)
    expect(entry.noteSources!.map((source) => new URL(source.url).hostname)).toEqual(['alroya.om', 'www.ea.gov.om'])
  })
})
