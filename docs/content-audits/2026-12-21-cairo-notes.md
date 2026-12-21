# Cairo (`cai`) first pass: Khan el-Khalili, Cairo Tower, Al-Azhar, Muizz Street

Date: 2026-12-21. Scope: four `cai` place cards. Cairo now has five sourced notes.

The first seven Cairo entries (`يا عم`, `خلاص`, `ماشي`, `إيه الحلاوة دي`, `دلوقتي`, `أهو`, `يا باشا`, `معلش`, `في المشمش`, `يا سلام`, `على فكرة`) are usage notes about how a word is used or where it comes from. Under the standing rule they stay as they are: no names, dates or numbers to cite, and nothing in them is a ranking or a claim about the world. The work here is the four monument cards.

## What was sourced

**خان الخليلي (`famous.khan_el_khalili`).** The card said "Cairo's most famous historic bazaar, home to the legendary El Fishawy coffeehouse". "Most famous" is a ranking neither source makes, so it is cut; "legendary" goes with it. What both sources do state is kept, with the founder's date added.
- Cairo Governorate: the bazaar sits in the Hussein district, El-Gamaliya section; it is more than 600 years old; it is named after its founder, Prince Jarkas al-Khalili of Hebron, one of Sultan Barquq's amirs; it was one of 38 markets spread across Mamluk Cairo. https://www.cairo.gov.eg/ar/tourism/tourism-destinations/cultural/khan-al-khalili/
- Street Story (Egyptian government): the khan was built in 784 AH / 1382 AD by Amir Sayf al-Din Jarkas al-Khalili, and the area runs today between the Hussein mosque and Al-Muizz street. https://streetstory.gov.eg/اسماء-الشوارع/خان-الخليلي/

El Fishawy is dropped from the note rather than reworded: the only pages that place it inside the bazaar are Cairo Governorate's own coffeehouse feature, which is the same publisher as the first source and so is not a second one. The example carries no claim and stays.

**برج القاهرة (`famous.cairo_tower`).** The card said the tower "was for decades Egypt's tallest structure". Neither source states that, and one of them states something different (the tallest reinforced-concrete tower in the world at the time), so the ranking is cut. The card now carries the height and the comparison both sources support.
- Cairo Governorate: the tower stands on Zamalek island in the Nile, was built between 1956 and 1961 in reinforced concrete, was designed by Naoum Shebib in the shape of the lotus, and at 187 metres is about 43 metres taller than the Great Pyramid. https://www.cairo.gov.eg/ar/culture/cairo-history/modern-landmarks/cairo-tower/
- National Media Authority: the tower opened on 11 April 1961, in the heart of Zamalek island, and its height is 187 metres. https://www.maspero.eg/same-day/2024/04/11/769737/1961-افتتاح-برج-القاهرة

The example claimed you can see the Nile and the pyramids from the top on a clear day, which neither source states, so it is replaced with a plain line.

**الأزهر الشريف (`famous.al_azhar`).** The "oldest Islamic university in the world" claim holds, but only with a source that says it in its own words. Al-Azhar's own history page states it ("أقدم جامعة عالمية متكاملة"), and so does Sky News Arabia independently ("أقدم جامعة إسلامية عرفها العالم منذ القرن العاشر الميلادي"). SIS repeats the Al-Azhar page word for word, so it is not usable as the second source. The founding dates are added because both pages give them.
- Al-Azhar: founded by Jawhar al-Siqilli on 24 Jumada I 359 AH / 4 April 970 AD, one year after Cairo was founded, opened for prayer on Friday 7 Ramadan 361 AH / 21 June 972. https://azhar.eg/alazhar/تاريخ-الجامع-الازهر
- Sky News Arabia: Al-Azhar in Cairo, the oldest Islamic university the world has known since the tenth century, still teaching. https://www.skynewsarabia.com/program/ramadantoday/1433445-الأزهر-أقدم-جامعة-إسلامية-عرفها-العالم

**شارع المعز (`famous.muizz_street`).** The superlative stays: both sources state it, and they are different publishers.
- Egyptian Monuments (Ministry of Tourism and Antiquities): the street is "حاليًا أكبر متحف مفتوح للآثار الإسلامية في العالم", inscribed on the World Heritage list in 1979, running from Bab el-Futuh north to Bab Zuweila south, holding 29 monuments. https://egymonuments.gov.eg/ar/archaeological-sites/al-muizz-street
- Cairo Governorate: archaeologists describe it as the largest open-air museum of Islamic antiquities in the world, and it dates to 969 AD, the founding of Cairo. https://cairo.gov.eg/ar/tourism/tourism-destinations/cultural/al-muizz-street/

The card said "largest open-air museum of Islamic architecture"; both sources say "of Islamic antiquities", so the wording now matches them.

## Housekeeping

Two helper scripts had been committed to the repo root by earlier passes (`apply_sanaa2.py`, `edit324.py`). Neither is referenced by the build, the scripts folder or the tests, and both are removed in this PR.

## Result

- `cai` sourced notes: 1 -> 5. Site total: 324 -> 328.
- `src/lib/noteSources.test.ts` title and the `cai` block updated to `famous.json` order.
- Cut in this pass: Khan el-Khalili's "most famous" and El Fishawy, Cairo Tower's "Egypt's tallest structure", plus two examples that asserted things the sources do not state.
- Next: the remaining `cai` place cards (the Citadel, the Pyramids, Al-Hussein, Sultan Hassan, Amr ibn al-As), same rule.
