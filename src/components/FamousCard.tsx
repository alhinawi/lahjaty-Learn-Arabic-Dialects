'use client'

import { Columns3, Heart, Lightbulb, Quote } from 'lucide-react'
import Link from 'next/link'
import { getDialect, hasAudio, STANDARD_ID, voiceFor } from '../lib/content'
import { useName, useT } from '../lib/i18n'
import { famousInMyDialect } from '../lib/myDialect'
import { favKey, useApp } from '../lib/store'
import type { FamousPhrase } from '../lib/types'
import MyDialectLine from './MyDialectLine'
import NoteSources from './NoteSources'
import PlayButton from './PlayButton'
import ShareButton from './ShareButton'
import { ltrNumbers } from '../lib/bidi'

interface Props {
  phrase: FamousPhrase
  dialectId: string
  showDialect?: boolean
  anchorId?: string
  targeted?: boolean
}

export default function FamousCard({ phrase, dialectId, showDialect = false, anchorId, targeted = false }: Props) {
  const t = useT()
  const name = useName()
  const lang = useApp((s) => s.lang)
  const myDialectId = useApp((s) => s.myDialectId)
  const isFav = useApp((s) => s.favorites.includes(favKey(dialectId, phrase.id)))
  const toggleFavorite = useApp((s) => s.toggleFavorite)

  const dialect = getDialect(dialectId)
  if (!dialect) return null
  const voice = hasAudio(dialectId, phrase.id) ? voiceFor(dialectId, phrase.id) : undefined
  const note = lang === 'ar' ? phrase.noteAr ?? phrase.note : phrase.note
  const mine = famousInMyDialect(phrase, dialectId, myDialectId)

  return (
    <article data-entry-target={targeted || undefined} id={anchorId} tabIndex={anchorId ? -1 : undefined} className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm target:border-brand-700 target:ring-2 target:ring-brand-700/30 data-[entry-target=true]:border-brand-700 data-[entry-target=true]:ring-2 data-[entry-target=true]:ring-brand-700/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700">
      {showDialect && (
        <div className="mb-2 text-xs font-semibold text-brand-700">
          {name(dialect)}
          {dialect.country && <span className="font-normal text-slate-500"> · {lang === 'ar' ? dialect.country : dialect.countryEn}</span>}
        </div>
      )}

      <div className="flex items-start gap-3">
        <p dir="rtl" lang="ar" className="dialect-text min-w-0 flex-1 text-2xl font-bold text-slate-900">
          {phrase.text}
        </p>
        <PlayButton dialectId={dialectId} phraseId={phrase.id} text={phrase.text} />
      </div>

      <MyDialectLine text={mine} />

      {!!phrase.aliases?.length && (
        <p className="mt-1 text-xs text-slate-500">
          {t('alsoSpelled')}: <span dir="rtl" lang="ar" className="dialect-text text-slate-700">{phrase.aliases.join('، ')}</span>
        </p>
      )}

      <dl className="mt-3 space-y-1.5 text-sm">
        <div className="flex gap-2">
          <dt className="shrink-0 text-slate-500">{t('meaning')}</dt>
          <dd dir="ltr" lang="en" className="text-slate-700">
            {phrase.english}
          </dd>
        </div>
        {dialectId !== STANDARD_ID && (
          <div className="flex gap-2">
            <dt className="shrink-0 text-slate-500">{t('standardEq')}</dt>
            <dd dir="rtl" lang="ar" className="dialect-text text-slate-700">
              {phrase.standard}
            </dd>
          </div>
        )}
      </dl>

      {note && <p className="mt-2 text-xs text-slate-500">{ltrNumbers(note)}</p>}
      {note && <NoteSources sources={phrase.noteSources} lang={lang} />}

      {phrase.example && (
        <p className="mt-2 flex items-start gap-1.5 rounded-xl bg-sand-50 px-3 py-2 text-sm text-slate-700">
          <Quote className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-500" aria-label={t('example')} />
          <span dir="rtl" lang="ar" className="dialect-text">
            {ltrNumbers(phrase.example)}
          </span>
        </p>
      )}

      {voice && <p className="mt-2 text-xs text-slate-500">{t('voice', { name: voice.name })}</p>}

      <div className="mt-3 flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3">
        {phrase.concept && (
          <Link href={`/compare?c=${encodeURIComponent(phrase.concept)}`}
            className="flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-200"
          >
            <Columns3 className="h-3.5 w-3.5" aria-hidden />
            {t('compareThis')}
          </Link>
        )}
        {phrase.concept && (
          <Link href={`/concepts/${phrase.concept}/`}
            className="flex items-center gap-1 rounded-full bg-sun-300/30 px-3 py-1.5 text-xs font-semibold text-amber-700 hover:bg-sun-300/60"
          >
            <Lightbulb className="h-3.5 w-3.5" aria-hidden />
            {t('conceptAllLink')}
          </Link>
        )}
        <span className="ms-auto" />
        <ShareButton dialectId={dialectId} phraseId={phrase.id} text={phrase.text} />
        <button
          type="button"
          onClick={() => toggleFavorite(dialectId, phrase.id)}
          aria-pressed={isFav}
          aria-label={isFav ? t('removeFavorite') : t('addFavorite')}
          className="rounded-full p-2 text-rose-500 hover:bg-rose-50"
        >
          <Heart className="h-5 w-5" fill={isFav ? 'currentColor' : 'none'} aria-hidden />
        </button>
      </div>
    </article>
  )
}
