# Audit: the Qatari «يا هلا» gets a Qatari source

Date: 2026-12-28
Branch: `content/source-qatari-welcome`

## What changed

**qat `famous.ya_hala`** had a note that only restated the gloss («ترحيب دافي» / "A warm welcome"). It now states what a Qatari publisher says about the phrase: «ترحيب قطري؛ كاتب قطري بيعدّ «هلا وسهلا» من مفردات التخاطب القطرية اللي بتتبدّل بـ «أهلين وسهلين»».

Source: Al-Raya (Qatari daily), «صدى الأعماق.. مفرداتنا في لغة التخاطب القطرية», خليفة عيد صلهام الكبيسي, 28 Apr 2010. The column lists Qatari words being replaced by borrowed ones, among them «(أهلين وسهلين بدلا من هلا وسهلا)».

## Not changed

- **sin `famous.wesh`**: still unsourced. The Egyptian features on the Sinai dialect that were read list dozens of Sinai words (ارجب، الزلمة، زين، شين، كيد…) but none lists «وش»; the Al-Ahram page renders only a fragment without its word list. The note stays as it is, no source invented.

## Checks run

- `npm run content:check` — content ok, 933 famous phrases.
- `npm run lint`, `npx tsc --noEmit` — clean.
- `npx vitest run` — 58 files, 230 tests pass. Sourced count 483 → 484; the test title now says «four hundred and eighty-four».
