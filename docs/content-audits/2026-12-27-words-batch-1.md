# shm + naj: five colloquial word cards sourced — 2026-12-27

## Cards

Each card keeps its headword, its English gloss and its usage example, and gains a note that
says what the word is and where that is documented, plus a `singleSourceReason` for the
one-source exception from #311.

| Card | Note (Arabic) | Source |
| --- | --- | --- |
| shm `famous.hayyak` «حيّاك» | «حيّاك» أصلها دعاء: «حيّاك الله»، وهي أشهر صيغة ترحيب في السعودية | Saudipedia, «الترحيب في السعودية» |
| shm `famous.abshir` «أبشر» | «أبشر» في الرد على الطلب فعل أمر معناه افرح، وفيه سرور بالطلب ووعد بإنجازه | Al-Watan, «أبْشِرْ» (ماجد الوبيران) |
| naj `famous.abshir` «أبشر» | «أبشر» رد على الطلب: فعل أمر بمعنى افرح، يجمع السرور بالطلب والوعد بإنجازه | Al-Watan, «أبْشِرْ» |
| naj `famous.takfa` «تكفى» | «تكفى» استفزاع: تقال لمن تطلب منه مهمة ثقيلة، وأصلها «طلبتك تكفيني المهمة»، ولا تقال لكل أحد | Al-Riyadh, «تكفى» كلمة لا تقال لكل أحد (ناصر الحميضي) |
| naj `famous.ya_taweel_el_omr` «يا طويل العمر» | «يا طويل العمر» تقال تيمّنًا وتفاؤلًا لمن نحب أو لمن نرجو، وتُستخدم في السعودية للثناء والمجاملة والدعاء | Al-Watan, «طويل العمر» (إدريس الدريس) |

## What the pages actually say

- Saudipedia: «فالصيغة الأشهر للترحيب في المملكة هي "حياك الله"، وتُعد العبارة الأشهر في المملكة "الله يحييك"... وهي تحية إسلامية في المقام الأول».
- Al-Watan «أبْشِرْ»: «قولنا: «أبشرْ» في الرد على الطلب؛ هو فعل أمر نعبر به عن سرورنا بالمطلوب، ووعدنا بإنجازه، وتنفيذه».
- Al-Riyadh: «تكفى... كلمة تقال من أجل القيام بمسؤولية عجز عنها قائلها... ومعنى (تكفى) تتمة لمحذوف قبلها مقدر هو (طلبتك تكفيني المهمة)... وهي لا تلقى على كل أحد».
- Al-Watan «طويل العمر»: «"يا طويل العمر" تقال عادة تيمناً وتفاؤلاً لمن نحب، أو لمن نرجو، ومن لنا معه مصلحة... المفردة الدارجة التي تستخدم في المملكة للثناء والمجاملة والدعاء».

The old notes restated the gloss ("وعد بالمساعدة", "ترحيب بالضيف", "نداء للاحترام") and told
the reader nothing new. `naj famous.takfa` also carried an Egyptian colloquial verb
(«ما ينردّش») on a Najdi card, which is gone.

## Count

469 → 474. `src/lib/noteSources.test.ts` gains the five entries in `famous.json` order and its
title reads "four hundred and seventy-four".

## Checks

content:check ok, lint clean, tsc clean, full suite 58 files / 230 tests.

## Follow-up (same day)

Two corrections on `naj famous.ya_taweel_el_omr`:

1. The card carried no `concept`, so its footer had only the heart and share icons while every
   card around it also showed «قارن» and «كل اللهجات». It now takes the real concept `sir`
   (يا سيّدي): the concept's own Gulf word is «يا طويل العمر», and eleven other cards already
   use it, none of them in naj.
2. Its English gloss read "O long-lived one (respectful address)" — the only gloss in the file
   with a vocative "O". It is now "Long-lived one (respectful address)", matching the house
   style of «يا ابن الحلال» → "My good man".
