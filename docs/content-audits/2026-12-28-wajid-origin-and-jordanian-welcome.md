# Audit: the origin of «واجد», and a Jordanian daily for «يا هلا»

Date: 2026-12-28
Branch: `content/source-wajid-and-jordanian-welcome`

## What changed

- **shm `famous.wajid` and naj `famous.wajid`** get a note that states the classical root instead of the dialect meaning: «أصلها في لسان العرب: الوِجْد اليسار والسعة، والواجد الغني». Source: Lisan al-Arab, entry «وجد», as published in the IslamWeb library: «والوَجْد والوِجْد والوَجْد: اليسار والسعة» and «والواجد: الغني». One source, with the reason stated.
- **jor `famous.ya_hala`** keeps a note, now the one a Jordanian publisher states: «ترحيب أردني؛ ومنه «يا هلا أبو حسين»، ووصفتها «الرأي» بأنها عبارة نسمعها أينما حل الملك في ربوع الأردن». Source: Al-Rai, «يا هلا أبو حسين» (6 Feb 2011): «عبارة نقية وصافية نسمعها أينما حل جلالة القائد المفدى في ربوع بلدنا الغالي». The old note called it a «Bedouin» welcome and said it is doubled; neither claim was stated by any publisher, so both are gone.

## Why the wajid note is written as an origin

The two cards say «a lot», and no publisher writes that sense for this word. The classical entry is close enough to state: *al-wijd* is «اليسار والسعة» (ample means, abundance) and *al-wājid* is «الغني». The note gives that as the root, not as the current dialect meaning, and claims nothing more.

## Still unsourced in this batch

- **qat `famous.ya_hala`**: «ترحيب دافي» is a paraphrase of the gloss, not a claim about origin or usage, so it stays until a Qatari publisher is found. Searches so far returned learner sites, AI voice-tool pages, and Qatar's visitor page «تكلّم قطري» (which lists «هلا والله» but did not load as text). No note was invented.
- **sin `famous.wesh`**: the note claims the word is the question word of Sinai's Bedouin «like in Arabia». Two Egyptian features on the Sinai dialect (Al-Ahram; Sqawoa) list Sinai words but neither lists «وش», and the Ahram page did not render its word list. Left as is; next step is a full-page read of those lists.

## Checks run

- `npm run content:check` — content ok, 933 famous phrases.
- `npm run lint`, `npx tsc --noEmit` — clean.
- `npx vitest run` — 58 files, 230 tests pass. Sourced count 480 → 483; the test title now says «four hundred and eighty-three».
