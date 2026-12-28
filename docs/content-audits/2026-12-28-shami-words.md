# Audit: four Levantine word notes get publishers behind them

Date: 2026-12-28
Branch: `content/source-shami-words`

## What changed

- **dam `famous.halla2`** — «أصلها «هذا الوقت»؛ بتتكتب هلق أو هلأ أو هلئ حسب نطق كل منطقة، وفي اللبناني بتتقال «هلّقّه»». The old note also claimed Damascenes say the Q as a glottal stop; the source reports the origin and the spelling variants, so the claim was narrowed to what it states. Source: SyriaUntold, «عن هلق واللغة المحكيّة» (دلير يوسف, 1 Jul 2021): «اختصار لشبه الجملة "هذا الوقت" التي أصبحت "هلوقت" ومن ثمّ تطورت… وأصبحت "هلق"», quoting الموسوعة العاميّة السوريّة (الهيئة العامة السورية للكتاب): «وأصلها "هذا الوقت". وفي اللهجة اللبنانيّة يقال أيضاً "هلّقّه"».
- **leb `famous.halla2`** — the old note was «زي باقي الشام», which says nothing. Now: «زي الشام، وأصلها «هذا الوقت»؛ والموسوعة العاميّة السوريّة بتسجّل إن اللبنانيين بيقولوا «هلّقّه»», same source.
- **dam `famous.baddi`** — «كلمة الطلب الشامية واللبنانية، وأصلها «بودّي» من الوُدّ». Source: Al-Eqtisadiah, «بِوُدّي لا بِدِّي» (20 Nov 2011): «بِدِّي أزورك ـ أي أريد… ويشيع ذلك في بعض اللهجات العاميَّة كاللهجة الشاميَّة واللبنانيَّة، ويقابله في العربية الفصحى: بِوُدِّي», and «الوُدّ… المَوَدَّة».
- **leb `famous.merci`** — the old note said Lebanese use the French word more than «شكرًا», which is wider than any source states. Now: «أشهر تعبير شكر في المناطق اللبنانية اللي بتستعمل الفرنسي والإنجليزي، ونادرة برّاها». Source: Lebanese Arabic Institute, «Thank you in Lebanese Arabic»: «Where French and English greetings are in regular use, "Merci" ("mérsī / ميرسي") is the most common expression of thanks. However, it is rarely used elsewhere», citing Germanos's study of Beirut greetings.

## Not done in this batch

The other Levantine word cards (dam: shu، ya_reit، mnee7، yaani، tekram_3aynak، ya_zalameh، kteer، hek، ya_3omri، ma_fi_mushkileh؛ leb: kifak، hi_kifak_ca_va، yalla_bye، shu، ya_3eini، ya_khayye، ma3leish، bte7ke_3arabe، walaw، tdal_barra) are untouched: no publisher stating them was found in this pass, and none is contradicted by a source yet. Al-Ahram is behind a bot check, eSyria returns 401, and forum/learner sites are not publishers.

## Checks run

- `npm run content:check` — content ok, 933 famous phrases.
- `npm run lint`, `npx tsc --noEmit` — clean.
- `npx vitest run` — 58 files, 230 tests pass. Sourced count 484 → 488; the test title now says «four hundred and eighty-eight».
