interface Props {
  /** The English meaning, shown when the title is already Arabic. */
  english?: string
  /** The Standard Arabic line, shown when the title is already English. */
  standard?: string
  lang: 'ar' | 'en'
}

/**
 * The second line of a search result. The title already carries the meaning in the current
 * language, so this line carries the other one, on its own line and never run into the title.
 */
export default function HitSubtitle({ english, standard, lang }: Props) {
  const text = lang === 'en' ? standard : english
  if (!text) return null
  const rtl = lang === 'en'
  return (
    <p className="mt-0.5 text-xs text-slate-500">
      <span dir={rtl ? 'rtl' : 'ltr'} lang={rtl ? 'ar' : 'en'} className={rtl ? 'dialect-text' : undefined}>
        {text}
      </span>
    </p>
  )
}
