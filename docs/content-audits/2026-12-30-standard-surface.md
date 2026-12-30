# The standard dialect gets a page, and compare shows its note

Date: 2026-12-30

Mohamed, 30 December 07:09: the standard Arabic cards were invisible — «كروت الفصحى مش ظاهرة دي مش مش أولوية، دي عيب في الموقع نفسه». This PR fixes the surface before any more content work.

## What was wrong

- `src/app/dialects/[dialectId]/page.tsx` excluded `STANDARD_ID` from `generateStaticParams`, so there was no `/dialects/fs/` page at all. The 21 `fs` famous cards — nine of them now carrying a source — had nowhere to render.
- In famous mode, `ComparePage` listed every dialect row as headword + English gloss only. The standard row therefore showed half a row, and no row showed its note.

## What changed

1. `generateStaticParams` now maps every dialect, so `/dialects/fs/` is built and shows the standard cards with the same card component as every other dialect (word, English, note, source line).
2. The famous-mode list in `ComparePage` renders the note under the English gloss, in the current language, right-to-left for Arabic.

## Not changed

- `ConceptPage` still lists only the non-standard variants; that page is a comparison of how dialects say it, and the standard form is already the heading.
- `sitemap.ts` builds from `seoCatalog()`, so `/dialects/fs/` enters it only if the catalogue lists that path; checked after deploy.

## Checks
- content:check، lint، tsc، full vitest on the exact head.
- Pixel check after deploy: `/dialects/fs/` in Arabic and English at 1280 and 390, plus `/compare/?c=welcome` to see the note line.
