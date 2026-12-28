# Audit: the Sinai «وش» card loses its unsourced note

Date: 2026-12-28
Branch: `content/drop-sinai-wesh-note`

## What changed

**sin `famous.wesh`** carried the note «كلمة السؤال عند بدو سيناء، زي أهل الجزيرة» / "The question word of Sinai's Bedouin, like in Arabia". No publisher states it, so the note is removed and the card keeps its headword, its English gloss, its Standard Arabic gloss and its example («وش العلوم؟»).

## What was checked before cutting

- **Naoum Shuqayr, «تاريخ سينا والعرب»**, chapter «في لغتهم» → «ألفاظهم الغريبة», full text (Hindawi edition via safahat.org): the list runs ارجب، أرْع، البطران، الزَّلمة، زين، شين، كيد، الطنيب، قيَّل، ﻫَ الحين… and does not contain «وش».
- **Al-Ahram**, «اللهجة السيناوية.. أنواع وأصول»: the page is behind a bot check and returns no text in a headless browser, so its word list could not be read.
- **Sqawoa** features on the Sinai dialect (four pages) reproduce the same Shuqayr list and add nothing for «وش».

## Checks run

- `npm run content:check` — content ok, 933 famous phrases.
- `npm run lint`, `npx tsc --noEmit` — clean.
- `npx vitest run` — 58 files, 230 tests pass. Sourced count stays 484.
