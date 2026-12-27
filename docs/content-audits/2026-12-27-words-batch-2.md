# shm + naj: three more word cards sourced — 2026-12-27 (evening)

## Cards

| Card | Note (Arabic) | Source |
| --- | --- | --- |
| shm `famous.labbeh` «لبّيه» | «لبّيه» جواب نداء لمن له منزلة عندك: تُقال بدل «نعم» لتفهمه أن طلباته أوامر مجابة، وهي من التلبية «لبّيك» | Okaz, «لبيه»! |
| shm `famous.zein` «زين» | «زين» ضد «شين» أي الحسن، وهي من ألفاظ لهجة حائل | Saudi Memory Map, «أسماء وصفات من لهجة حائل» |
| naj `famous.3asak_bkheir` «عساك بخير؟» | «عساك» من «عسى»، وهي من أفعال المقاربة التي تفيد الدعاء والطلب، فالسؤال دعاء بالخير للمخاطب | King Salman Academy, المستشار اللغوي #3530 |

## What the pages actually say

- Okaz: «نقول (لبيه) عندما نريد إفهام المتكلم وإشعاره أن طلباته أوامر مجابة... عندما يكون الذي نعنيه بها له منزلة عظمى... لا يكفي أن نقول له (نعم)... وفي العصر الجاهلي وصدر الإسلام شاعت عبارة (لبيك وسعديك)».
- Saudi Memory Map, chapter 11 of 102: the entry «شين» reads «القبيح؛ ضدها زين».
- Academy adviser: «يقال: عسى الله أن (وتذكر دعوتك). عسى من أفعال المقاربة تفيد الدعاء والطلب.»

Each carries a `singleSourceReason` naming exactly what the one publisher states.

## Count

474 → 477. `src/lib/noteSources.test.ts` gains the three entries in `famous.json` order and its
title reads "four hundred and seventy-seven".

## Checks

content:check ok, lint clean, tsc clean, full suite 58 files / 230 tests.

## Still open

The rest of the word cards (shm: واجد، وش تبي، الحين، يا ابن الحلال، يا هلا، يا هلا بأهل حايل;
naj: وش لونك، وش، الحين، يا رجّال، مرّة، واجد، يا هلا، زين) have no publisher found yet that
states their meaning. Learner sites (meandarabic, karnib, speaksaudiarabic) and wiki mirrors
(edgepedia, marefa) are out; kalmasoft's DCCOLSA dictionary is machine-readable but has no
per-word page a reader could open. They wait rather than get a nearby citation.
