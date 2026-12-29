import type { FamousPhrase } from './types'

/**
 * The one http:// host we cite. مُعجم مكّي اللبنانيّ (i3L, Université Grenoble Alpes) is a
 * 3,000-page scholarly lexicon of Lebanese Arabic that serves no TLS at all: https:// on the
 * host fails, web.archive.org holds no snapshot of it, and no https copy exists anywhere.
 * A citation is only a link the reader opens in its own tab, so nothing is loaded into our
 * page and there is no mixed content. Scoped to this host alone; decided by Mohamed on
 * 29 December 2026, after the https alternatives were checked and came back empty.
 */
const HTTP_CITATION_HOSTS = new Set(['i3l.univ-grenoble-alpes.fr'])

/** Citations are external publisher pages, never scripts or credential-bearing URLs. */
export function isSafeSourceUrl(value: unknown): value is string {
  if (typeof value !== 'string' || value !== value.trim()) return false
  try {
    const url = new URL(value)
    const allowed = url.protocol === 'https:' || (url.protocol === 'http:' && HTTP_CITATION_HOSTS.has(url.hostname))
    return allowed && !!url.hostname && !url.username && !url.password
  } catch {
    return false
  }
}

export function validateNoteSources(phrase: FamousPhrase): string[] {
  if (phrase.noteSources === undefined) return []
  const errors: string[] = []
  if (!phrase.note?.trim() || !phrase.noteAr?.trim()) errors.push('note sources require a note in both languages')
  if (!Array.isArray(phrase.noteSources) || !phrase.noteSources.length) return [...errors, 'note sources must be a non-empty list']
  const reason = typeof phrase.singleSourceReason === 'string' ? phrase.singleSourceReason.trim() : ''
  if (phrase.noteSources.length === 1 && !reason) {
    errors.push('a single note source requires a stated reason')
  }
  if (phrase.noteSources.length > 1 && reason) {
    errors.push('single source reason applies only to a card with one source')
  }
  const seen = new Set<string>()
  for (const source of phrase.noteSources) {
    if (typeof source?.title !== 'string' || !source.title.trim() || typeof source?.titleAr !== 'string' || !source.titleAr.trim()) {
      errors.push('note source requires Arabic and English titles')
    }
    if (!isSafeSourceUrl(source?.url)) {
      errors.push('note source requires an HTTPS URL without credentials')
    } else {
      const url = new URL(source.url).href
      if (seen.has(url)) errors.push('duplicate note source URL')
      seen.add(url)
    }
  }
  return errors
}
