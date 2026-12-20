# Beheira (`bhr`) second pass: Wadi Natrun, Mariout, Rosetta town, Kafr El-Dawwar

Date: 2026-12-21. Scope: four more `bhr` place cards. `bhr` now has seven sourced notes.

## What was sourced

**وادي النطرون (`famous.wadi_natrun`).** Both claims hold, and the position is confirmed rather than assumed.
- Experience Egypt (Egyptian Tourism Authority): "located in the desert at the halfway point between Cairo and Alexandria", four remaining monasteries, and the name from the eight lakes that produce natron salt, "mined by the ancient Egyptians". https://www.experienceegypt.eg/en/city/12/wadi-el-natrun
- Al-Ahram daily, "وادي النطرون مدينة الملح": one of Beheira's towns on the north-eastern edge of the Western Desert, where natron salt was extracted. https://gate.ahram.org.eg/daily/NewsPrint/924361.aspx

**بحيرة مريوط (`famous.lake_mariout`).** The old note placed the lake "between Beheira and Alexandria" and called it "one of Egypt's oldest fishing grounds". The position is not stated by the sources found (they place it in Alexandria) and the "oldest" claim has no source, so both are cut. The note now says what the two sources report: a fishing lake the state is clearing and restocking to raise production.
- Youm7: Lake Mariout in Alexandria, from neglect back to fish production and fishing. https://www.youm7.com/story/2024/11/12/.../6771368
- Akhbar El-Youm: clearing 8,028 feddans and dredging 41 million cubic metres of Lake Mariout. https://akhbarelyom.com/news/newdetails/4285261/...

The example said the lake "is mentioned since Pharaonic times", which nothing here states, so it is replaced with a plain sentence.

**رشيد (`famous.rosetta_city`).** The Ottoman character of the town is documented by both sources; the clause "the Nile branch that carries its name" is cut because neither source states that the branch is named after the town.
- Beheira Governorate's own tourist-sites page: the Qaitbay fort in Rashid, "the second fort Qaitbay built after Alexandria's", and the Rosetta Stone found there in 1799. https://behira.gov.eg/Public/Attractions.aspx
- Al-Ahram daily, "رشيد مدينة تحتضن التاريخ": the town as a showpiece of Ottoman Islamic architecture, holding about 22 historic houses, a bath and a mill. https://gate.ahram.org.eg/Daily/News/204210/...

**كفر الدوار (`famous.kafr_el_dawwar`).** The note said the town has been a spinning town "since Egypt's first mills". No source states that ranking, so it is cut. Two sources disagree on the founding year of the Misr Spinning and Weaving Company there (the Banque Misr museum page gives 26 August 1927; Youm7 gives 1938), so the year is dropped entirely rather than picked.
- State holding company for cotton, spinning and weaving: the subsidiary list, "مصر للغزل والنسيج بكفر الدوار - بحيرة". https://www.bsic.gov.eg/SubCo.aspx?CoID=6
- Youm7: the history of the Misr Spinning and Weaving Company in Kafr El-Dawwar. https://www.youm7.com/story/2024/9/19/.../6711496

The example "غزل كفر الدوار له اسم قديم" asserted a reputation nothing documents, so it is replaced with a plain sentence.

## Result

- `bhr` sourced notes: 3 -> 7. Site total: 316 -> 320.
- `src/lib/noteSources.test.ts` title and the `bhr` block updated to `famous.json` order.
- Left in Beheira: `nubaria`, `itay_el_barud`, `abu_homs`, `dilingat`. Each carries a position claim ("on the old Nubaria canal", "between Damanhur and Kafr El-Dawwar", "on the Rayah El-Beheiry") that has to be checked against a source, and Damanhur's case suggests at least one is wrong.
