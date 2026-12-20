# Latin digits everywhere: 136 fields converted, and a check that keeps it that way

Date: 2026-12-20. Scope: every Arabic-Indic digit (٠-٩) in `src/content/famous.json`, `src/content/phrases.json` and the two Arabic source titles in `src/components/WithdrawnFeshlum.tsx`, plus a build-failing rule so they cannot come back.

## Why

The owner's preference, relayed through main on 2026-12-20: numbers inside Arabic text are written with Latin digits (1936), not Arabic-Indic ones (١٩٣٦). The site had drifted into a mix: 136 Arabic-language fields used Arabic-Indic digits and about 63 used Latin ones. The mix is worse than either convention, so the whole content set moves to Latin digits.

The immediate trigger was the Gharbia note on Ghazl El-Mahalla: the 1972-73 season had been written ١٩٧٢-١٩٧٣ in the previous cycle and was flagged by the owner.

## What changed

- `src/content/famous.json`: 91 fields converted (379 digit characters), across 23 dialects: `mos` 11, `bas` 11, `alp` 8, `kuw` 7, `dho` 7, `emi` 6, `jor` 5, `oma` 5, `leb` 4, `bag` 4, `bah` 4, `dam` 3, `alg` 3, `shq` 2, `ghr` 2, `tun` 2, and one each in `bhr`, `psu`, `jiz`, `shm`, `had`, `mar`, `ben`. These are `noteAr`, `example` and `noteSources[].titleAr` strings.
- `src/content/phrases.json`: 45 fields converted (135 digit characters). All of them belong to one phrase, `numbers.about_100` ("around 100 people came"), whose 45 dialect variants carried ١٠٠.
- `src/components/WithdrawnFeshlum.tsx`: two Arabic source titles, "سبتمبر ٢٠٢٥" and "أبريل ٢٠٢٥" -> 2025.
- The Arabic thousands separator U+066C in the Ras Al Khaimah note became a Latin comma: ١٬٩٣٤ -> 1,934.
- Ghazl El-Mahalla season restored to the owner's form: "موسم 1972-73".

No note's wording, claim or meaning changed. Only the glyphs used for the numbers.

## The order of numbers inside Arabic text

Converting the digits exposed a layout problem that Arabic-Indic digits had hidden: in a right-to-left paragraph the browser resolves European digits that follow an Arabic letter as Arabic numbers (bidi rule W2), and a number built from two runs around a separator then lays out right-to-left. "1972-73" rendered as "73-1972", and "1,934" as "934,1". Measured on the preview by comparing each character's x position, not by eye.

The fix is `src/lib/bidi.ts`: `ltrNumbers()` puts a left-to-right mark (U+200E) before any number that contains a separator, which keeps the whole token in one left-to-right run. A plain number such as "1936" already renders correctly and is left alone. It is applied where notes, examples and source titles are rendered: `FamousCard`, `PhraseCard`, `FamousGrid`, `NoteSources`, `SharePage`, `ConceptPage`, `ComparePage`, `DictEntryCard`. The content files themselves stay clean of invisible characters.

`sharedContext.test.ts` compares rendered notes against the stored text, so it now strips the mark before comparing; its intent, that every sourced note reaches the page verbatim, is unchanged.

## Left as Arabic-Indic on purpose

- `src/lib/search.ts` keeps its `ARABIC_DIGITS` map and the `/[٠-٩]/g` fold in `normalize()`, with `src/lib/search.test.ts` covering it. This is the search index's digit handling: it exists so a visitor who types ١٢٣ still finds 123. Removing it would break that, and it is code, not content.
- No note anywhere explains the shape of a digit, so there was no field where an Arabic-Indic digit was the subject rather than a number.

## The rule

`validate.ts` now exports `arabicIndicDigitPaths()` and runs it over the phrase content, the famous content and the dictionary files. `npm run content:check` (which `prebuild` runs) fails with the exact path, for example:

```
error: dialects.ghr[12].noteAr: numbers are written with Latin digits, even in Arabic text
```

`src/lib/validateDigits.test.ts` covers the helper: nested paths, arrays, and that Arabic letters and the Arabic comma are untouched.

## Verification

- `content:check` clean (45 dialects, 650 phrases, 934 famous phrases, 30 dictionary topics, 557 words).
- Injected ١٩٣٦ back into the Ghazl note to prove the rule fires, then restored the file.
- Lint, `tsc --noEmit` and the full vitest suite on the head.
- Pixel check of the changed cards in Arabic and English at 1280 and 390 wide, including the digit order inside the RTL line for the ranges (1972-73, 17-18, 1571-1882, 1500-3000).

## Backfilled audit docs

Seven audit documents from the Sharqia, Dakahlia and Menoufia cycles were written but never committed; their content had already shipped. They are added in this branch so the trail is complete:

- `2026-12-18-sharqia-notes-2.md`, `2026-12-18-sharqia-notes-3.md`
- `2026-12-18-dakahlia-notes.md`, `2026-12-18-dakahlia-notes-2.md`, `2026-12-18-dakahlia-notes-3.md`
- `2026-12-18-dakahlia-mnf-start.md`
- `2026-12-18-menoufia-notes.md`
