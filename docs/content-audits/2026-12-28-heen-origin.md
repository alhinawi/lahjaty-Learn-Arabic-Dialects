# Audit: «الحين» gets its origin, and the duplicate note comes off

Date: 2026-12-28
Branch: `content/classical-origins`

## What changed

Two cards carry the word «الحين»: one in the northern (شمال) dialect and one in Najd (نجد).

- **naj `famous.al_7een`** now has a sourced note. It states the word's origin — «حين» is a span of time in *Lisān al-ʿArab* — and records that the King Salman Academy's linguistic adviser treats «حين» and «الآن» as close in meaning. The note is written as an origin, not as a gloss: the card's meaning is still carried by the headword and the English gloss, and the note does not restate them.
- **shm `famous.al_7een`** loses its note. It said only «كلمة الوقت الحالي» / "The word for right now" with no source, and it duplicated the Najdi card's subject. With the Najdi card now carrying the documented origin, the northern card stays as headword, gloss and example, the same shape the place cards take when no publisher states the clause.

## Sources

| Card | Source | What it states |
| --- | --- | --- |
| naj `famous.al_7een` | [IslamWeb, *Lisān al-ʿArab*, entry «حين»](https://www.islamweb.net/ar/library/content/122/2008/%D8%AD%D9%8A%D9%86) | «الحين: الدهر، وقيل: وقت من الدهر مبهم» — the word names a span of time |
| naj `famous.al_7een` | [King Salman Academy, linguistic adviser, consultation 8410](https://almustashar.ksaa.gov.sa/bank/8410) | «كلاهما صحيح؛ لأن (حين) و(الآن) تدلان على الظرفية الزمانية» — the two are close in meaning |

Two sources, so no `singleSourceReason` is attached; the validator rejects a reason on a card with more than one source.

## Checks run

- `npm run content:check` — content ok, 933 famous phrases.
- `npx vitest run src/lib/noteSources.test.ts` — 11 tests pass; the sourced list gains `['naj', 'famous.al_7een']` and its title now reads "four hundred and seventy-eight".

## Rejected in this pass

- **«واجد»** — *al-Muḥīṭ fī l-Lugha* gives «الواجِد: الغَنِيّ», which is not the dialect sense ("a lot"). The origin is not close, so the card keeps no note.
- **«هلا»** — *Lisān al-ʿArab* has «هلا: زجر للخيل», unrelated to the greeting. No note.
- **«مرّة»** — the classical entry gives "one time"; the card's gloss is "very". Not the same sense, so no note.
- **lahga.fyi**, **WordReference**, **meandarabic**, **speaksaudiarabic**, travel and learner blogs — not publishers, not used.
