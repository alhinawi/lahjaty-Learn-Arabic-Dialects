# Audit: two more word cards sourced — «وش تبي» and «وش لونك»

Date: 2026-12-28
Branch: `content/wesh-sourcing`

## What changed

- **shm `famous.wesh_tabi`** — the note said the phrase is "a direct question when you offer help", which no publisher states. It now carries what the Ha'il dialect chapter actually says: «وش» in Ha'il is the clipped form of «ويش» meaning "what" (Hail drops the alif), and «وش تبي» is «ماذا تريد».
- **naj `famous.wesh_lonak`** — the note said the greeting is "literally 'what's your colour?'" with no source. The al-Riyadh column now behind it names the phrase among the greetings in circulation in Najd and explains the colour: the asker is asking about health, because tiredness and illness show in the colour of the face.

Both cards are single-source, so each carries a written `singleSourceReason`. Sourced count 478 → 480; the test title now reads "four hundred and eighty".

## Sources

| Card | Source | What it states |
| --- | --- | --- |
| shm `famous.wesh_tabi` | [Saudi Memory Map: questions, negation and supplication in the Ha'il dialect](https://saudimemory.com/regions/themes/speech/guide/dialect/hail-phrases) | «وش» و«ويش» بمعنى ماذا … وحائل تحذف الألف؛ «وش تبي: ماذا تريد؟» |
| naj `famous.wesh_lonak` | [Al-Riyadh: «مالك لَوا»](https://www.alriyadh.com/847042) | «عبارة "وش لونك" أو "وشلونك" … السائل يسأل عن الصحة، وتعب المرء أو اعتلاله يظهر على لون وجهه» |

## Checks run

- `npm run content:check` — content ok, 933 famous phrases.
- `npx vitest run src/lib/noteSources.test.ts` — 11 tests pass, sourced list in famous.json order with the two new entries.

## Still unsourced after this pass

shm: wajid واجد, ya_ibn_al_7alal, ya_hala, ahla_ahal_7ail. naj: wesh, ya_rjal, marra, wajid, ya_hala.

Checked and rejected for these: the Saudi Memory Map glossary has no entry for واجد, مرّة, يا رجال, ابن الحلال or يا هلا; the classical lexicons give senses far from the dialect ones (واجد = الغني, هلا = زجر للخيل, مرّة = one time), so no origin is written as a meaning.
