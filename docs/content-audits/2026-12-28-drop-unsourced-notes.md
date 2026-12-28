# Audit: nine word cards lose notes no publisher states

Date: 2026-12-28
Branch: `content/drop-unsourced-notes`

## What changed

Nine cards in the northern (شمال) and Najdi (نجد) dialect pages carried a note written without a source. Each note is removed; the card keeps its headword, its English gloss, its Standard Arabic gloss and its example. No note was replaced with a vaguer one and no nearby page was cited to keep it alive.

- shm: `wajid` واجد, `ya_ibn_al_7alal` يا ابن الحلال, `ya_hala` يا هلا, `ahla_ahal_7ail` يا هلا بأهل حايل
- naj: `wesh` وش, `ya_rjal` يا رجّال, `marra` مرّة, `wajid` واجد, `ya_hala` يا هلا

`shm famous.ahla_ahal_7ail` also had no concept, so its footer showed only the heart and share buttons while its neighbours also show the compare and all-dialects buttons. It now carries `welcome`, the concept its neighbouring يا هلا card uses.

## Why these stay unsourced

- **Classical lexicons give a different sense, not this one.** *al-Muḥīṭ fī l-Lugha*: «الواجِد: الغَنِيّ». *Lisān al-ʿArab*: «هلا: زجر للخيل», and «المَرّة» is one time, not the intensifier. Writing an origin that is not close would mislead, so nothing is written.
- **The Saudi Memory Map glossary has no entry** for واجد, مرّة, يا رجّال, ابن الحلال or يا هلا (it does have وش and وش تبي, both already sourced on their cards).
- **Saudipedia** carries dialect-word articles but none for these; its «الترحيب في المملكة» article lists «حياك الله», «مرحبا هيل», «مرحبًا ألف» and «ارحبوا», not «يا هلا».
- **Al-Riyadh, Okaz and Al-Watan** columns reach «وش لونك» (sourced earlier) but not these words.
- Rejected as publishers: lahga.fyi and lahajatna.com (crowd-contributed dialect dictionaries, entries marked unverified), WordReference, meandarabic, speaksaudiarabic, travel and learner blogs.

## Checks run

- `npm run content:check` — content ok, 933 famous phrases.
- `npm run lint`, `npx tsc --noEmit` — clean.
- `npx vitest run` — 58 files, 230 tests pass. Sourced count stays 480; no card gained or lost `noteSources`.

## Follow-up

The same unsourced note pattern exists outside these two dialects (for example `qat famous.ya_hala`, `jor famous.ya_hala`, `sin famous.wesh`). They are out of this PR's scope and are next.
