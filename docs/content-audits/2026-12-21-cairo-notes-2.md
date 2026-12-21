# Cairo (`cai`) second pass: the Citadel, the Pyramids, Al-Hussein, Sultan Hassan, Amr ibn al-As

Date: 2026-12-21. Scope: the last five `cai` place cards. Cairo now has ten sourced notes and its monument cards are done.

## What was sourced

**قلعة صلاح الدين (`famous.cairo_citadel`).** Both clauses hold, and the card no longer leans on a vague "tall minarets" line.
- Egyptian Monuments (Ministry of Tourism and Antiquities): the citadel is on Jabal Muqattam, Saladin began it in 572 AH / 1176 AD at the site known as Qubbat al-Hawa and Sultan al-Kamil completed it in 604 AH / 1207 AD, and its strategic position gives a view over the whole of historic Cairo. The Muhammad Ali Mosque page states the mosque stands inside the citadel. https://egymonuments.gov.eg/ar/archaeological-sites/cairo-citadel
- Cairo Governorate: the citadel was built on one of the hills separated from Jabal Muqattam at the edge of Cairo. https://www.cairo.gov.eg/ar/tourism/tourism-destinations/cultural/saladin-citadel/

The minarets' 84 metres and their "highest in Egypt" rank appear on the Ministry's mosque page only, so neither is in the card.

**أهرامات الجيزة (`famous.pyramids`).** The two claims are both stated by both sources, so they stay.
- Egyptian Monuments: the Great Pyramid of Khufu (about 2589-2566 BC) was the tallest building in the world for 3,800 years and "لا يزال عجيبة من عجائب الدنيا السبع في العالم القديم والباقية حتى الآن". https://egymonuments.gov.eg/ar/monuments/the-great-pyramid/
- State Information Service: Khufu's pyramid is "الوحيد من عجائب الدنيا السبع الباقي إلى الآن", built around 2560 BC. https://www.sis.gov.eg/Story/121619/الأهرامات?lang=ar

The example said the pyramids are visible from space, which neither source states and which is not a claim this pass can verify, so it is replaced with a plain line.

**مسجد الحسين (`famous.hussein_mosque`).** The card's "its square is a meeting place on every occasion" has no source, so it goes. The location, the neighbours and the Fatimid date are all documented.
- State Information Service: the mosque is in Old Cairo in the neighbourhood named after the Imam, next to it the famous Khan el-Khalili and Al-Azhar, and it was built in the Fatimid era in 549 AH / 1154 AD. https://www.sis.gov.eg/Story/181785/Al-Hussein-Mosque?lang=en-us
- Cairo Governorate: the mosque sits in Old Cairo in the district named after the Imam, beside Khan el-Khalili and Al-Azhar, and was built in the era of Caliph al-Zafir in 1154 AD. https://www.cairo.gov.eg/ar/tourism/tourism-destinations/cultural/khan-al-khalili/

**مسجد السلطان حسن (`famous.sultan_hassan`).** "A masterpiece of Mamluk Cairo" is a judgment no source makes in those words; the sources make a concrete one instead, so the card now carries that.
- Egyptian Monuments: the mosque and madrasa are "من أضخم مساجد مصر عمارةً وأعلاها بنيانًا", built by Sultan Hassan ibn al-Nasir Muhammad between 757 AH / 1356 AD and 764 AH / 1362 AD, at the end of Muhammad Ali street facing the Rifa'i Mosque on Salah al-Din square. https://egymonuments.gov.eg/ar/monuments/mosque-and-madrasa-of-sultan-hassan
- Youm7: a few metres separate the Rifa'i and Sultan Hassan mosques although more than 500 years separate them; Sultan Hassan was built in 1356. https://www.youm7.com/story/2023/5/27/.../6192401

**مسجد عمرو بن العاص (`famous.amr_mosque`).** The first-mosque claim is stated plainly by both.
- Egyptian Monuments: "أقدم وأول جامع في مصر وأفريقيا", founded by Amr ibn al-As in 21 AH / 641 AD after the conquest of Egypt. https://egymonuments.gov.eg/ar/monuments/the-mosque-of-amr-ibn-al-as
- Ministry of Awqaf: the mosque is in the heart of Old Cairo inside historic Fustat, and is the first mosque built in Egypt and Africa after the Islamic conquest. https://awkafonline.gov.eg/about/mosques/48/مسجد-سيدنا-عمرو-بن-العاص

## Result

- `cai` sourced notes: 5 -> 10. Site total: 328 -> 333.
- `src/lib/noteSources.test.ts` title and the `cai` block updated to `famous.json` order.
- Cut in this pass: Al-Hussein's "meeting place on every occasion", Sultan Hassan's "masterpiece" judgment, the citadel's unstated minaret rank, and one example that claimed the pyramids are visible from space.
- Cairo's monument cards are finished. Next: the next governorate's `famous` entries.
