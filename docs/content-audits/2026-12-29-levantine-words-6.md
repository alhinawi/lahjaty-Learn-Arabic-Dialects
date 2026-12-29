# Levantine notes, batch 6: يا خيّي، حكي — and the one http citation

Date: 2026-12-29

Two more cards, both sourced from مُعجم مكّي اللبنانيّ. This batch also adds the single http citation exception Mohamed approved on 29 December.

## The exception

`isSafeSourceUrl` in `src/lib/noteSources.ts` now accepts `http://` for exactly one host: `i3l.univ-grenoble-alpes.fr`.

Why: مُعجم مكّي اللبنانيّ is a 3,000-page scholarly lexicon of Lebanese Arabic, digitised at the i3L lab of Université Grenoble Alpes. The host serves no TLS at all (`https://` on the same URL fails), web.archive.org holds no snapshot of it (`/ar/` and `/ar/lexique/` both return null from the availability API), and no https copy of the lexicon exists (the only related https record, HAL hal-04350812, is a paper about the project, not the lexicon). A citation is a link the reader opens in its own tab, so the page loads nothing into our site and there is no mixed content. The allowlist is a `Set` with a comment naming the reason and the decision; every other http URL is still rejected, and a test now pins both directions.

## Cards

### leb `famous.ya_khayye` — يا خيّي
- Old note: «نداء أخوي، وممكن يبقى تنهيدة زهق خفيفة».
- New note: «نداء أخوي، ومعناه «أخي»». The «تنهيدة زهق خفيفة» clause is gone: no source states it, and it is the kind of invented nuance the audit keeps cutting.
- Source: مُعجم مكّي اللبنانيّ، مادة «خَيِّي» — «أخِي».

### leb `famous.bte7ke_3arabe` — بتحكي عربي؟
- Note unchanged: «الكلام في لبنان اسمه «حكي»».
- Source: مُعجم مكّي اللبنانيّ، مادة «حَكِي» — «كَلام، قَوْل» (ومعها «حِكِي: اِعترف وتَكَلَّم»).
- Single source reason written on both cards: the lexicon states the word and its meaning, which is what the note says.

## Not done

- leb `famous.ma3leish` already has a publisher source (وردنا) from batch 5; the Makki entry («لا بأس! لا ضير! لا داعي لشغل البال! ↔ بسيطة») restates it, and a second source that restates the first does not count, so it was left alone.

## Checks
- content:check، lint، tsc، full vitest on the exact head.
