import { describe, expect, it } from 'vitest'
import { famousContent } from './content'

/**
 * A card's example has to be a sentence that puts the word to work in a context
 * the note does not already give. An example that only repeats the note (or the
 * note's last clause) teaches nothing, so it is worse than no example at all.
 *
 * The check is deliberately loose: it only asks that the example carry at least
 * one word of its own, outside the headword and outside the note. A stored
 * example that cannot manage that is a restatement.
 */

const DIACRITICS = /[\u064B-\u0652\u0670\u0640]/g
const PUNCTUATION = /[،؛؟!.,:;()[\]"'«»\-–—]/g

function words(value: string): string[] {
  return value
    .normalize('NFKC')
    .replace(DIACRITICS, '')
    .replace(PUNCTUATION, ' ')
    .split(/\s+/)
    .filter(Boolean)
}

describe('famous card examples', () => {
  it('never restates the note', () => {
    const restatements: string[] = []
    for (const [dialect, list] of Object.entries(famousContent.dialects)) {
      for (const phrase of list) {
        if (!phrase.example || !phrase.noteAr) continue
        const headword = new Set(words(phrase.text))
        const note = new Set(words(phrase.noteAr))
        const own = words(phrase.example).filter((word) => !headword.has(word) && !note.has(word))
        if (own.length === 0) restatements.push(`${dialect}/${phrase.id}`)
      }
    }
    expect(restatements).toEqual([])
  })
})
