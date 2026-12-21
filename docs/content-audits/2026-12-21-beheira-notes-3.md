# Beheira (`bhr`) third pass: Nubaria, Itay El Barud, Abu Homs, El-Dilingat

Date: 2026-12-21. Scope: the last four `bhr` place cards. `bhr` now has eleven sourced notes and is finished.

Every one of these four carried a position claim that no source states. All four are cut, along with the two other flourishes. What replaces them is what the sources actually say.

## What was sourced

**النوبارية (`famous.nubaria`).** The card called Nubaria "a new city in Beheira's western desert, a land-reclamation town". The desert edge and the reclamation project are both documented, so the card keeps them in the sources' own terms.
- Sout Al-Balad, "لكل اسم حكاية.. النوبارية مدينة على اسم رئيس وزراء مصر الحديثة": the town was founded in 1972 within the West Nubaria irrigation project, it belongs administratively to Beheira, and it sits west of the Nubaria canal on the northern edges of the Western Desert in the part that falls inside the governorate. https://www.elbalad.news/4043702
- The Cabinet: the prime minister's January 2024 tour of agricultural projects in Beheira reports more than a million feddans of reclaimed farmland in the Nubaria area, planted with vegetables and fruit. https://www.cabinet.gov.eg/News/Details/74831

The word "new" is dropped: neither source calls it a new city, and the 1972 founding plus the irrigation project carry the meaning without it. The example ("its land was desert and became farms") is kept, because the Cabinet page states exactly that.

**إيتاي البارود (`famous.itay_el_barud`).** Two clauses are cut. "On the Rosetta branch" is not true of the town as the sources describe it: Al-Wafd reports the local unit touring "the villages overlooking the Nile branch" and names the villages (الضهرية، جزيرة الضهرية), not the town, so the claim is narrowed out entirely rather than moved onto the villages. "Once known for its cotton market" has no source at all; what the record shows is a working cotton gin.
- Beheira Governorate's own page for the district: "مركز تجاري مهم", 476,197 residents, 700 km², 65 villages. https://behira.gov.eg/Public/CenterDetails.aspx?id=9
- Al-Gomhuria: the agricultural administration inspects the Itay El Barud cotton gin, which had taken in 33,215 sacks of Giza 98 cotton. https://www.gomhuriaonline.com/5070714

The old example placed the town on the Cairo-Alexandria agricultural road, which nothing in hand states, so it is replaced with a plain line about the gin.

**أبو حمص (`famous.abu_homs`).** The card said "a town in central Beheira on the old Nubaria canal". Neither half is stated by any source found: the canal clause is cut, and so is "central Beheira". The district's archaeology is documented twice over, so that is what the card now carries.
- Al-Ahram, "لكل اسم حكاية": Abu Homs town and its villages hold 47 archaeological tells, with remains from Egyptian, Greek and Roman periods, and Flinders Petrie's first excavations in Beheira were at Tell Kom Geif in the Itay El Barud district (Naukratis). https://gate.ahram.org.eg/News/5285773.aspx
- Beheira Governorate's page for Tell Kom Tqala: one of the governorate's most important tells, about 4,500 metres north of Abu Homs town and 1,500 metres south of Ezbet El-Sawy, excavated in 2009. https://behira.gov.eg/Public/AttractionDetails.aspx?id=23

The example ("Abu Homs is between Damanhur and Kafr El-Dawwar") repeated the cut position claim, so it is replaced with a plain line about the tells.

**الدلنجات (`famous.dilingat`).** The card said "a town in eastern Beheira on the Rayah El-Beheiry canal". The canal clause is cut: the Rayah El-Beheiry is reported by Al-Ahram's irrigation coverage as running through the Khatatba, Kom Hamada and Itay El Barud areas, not Dilingat, and no source places Dilingat on it. "Eastern Beheira" is also cut, since nothing in hand states it.
- Al-Ahram, "لكل اسم حكاية": the name comes from Arab settlers from "دلنجة", meaning the good name; the town lay on the route of the Islamic conquest, and Amr ibn al-Aas passed through it in 20 AH / 639 AD; it holds archaeological sites including Kom Frein, dated to the Eighteenth Dynasty. https://gate.ahram.org.eg/News/5285773.aspx
- Beheira Governorate's page for the district: "مركز زراعي", 400,570 residents, 550 km², 45 villages. https://behira.gov.eg/Public/CenterDetails.aspx?id=7

The example ("a fishing town on the Rayah") repeated the cut canal claim and added a fishing claim nothing supports, so it is replaced with a plain line.

## Result

- `bhr` sourced notes: 7 -> 11. Site total: 320 -> 324. Beheira is finished.
- `src/lib/noteSources.test.ts` title and the `bhr` block updated to `famous.json` order.
- Cut in this pass: Nubaria's "new", Itay El Barud's "on the Rosetta branch" and "cotton market", Abu Homs's "central Beheira" and "on the old Nubaria canal", El-Dilingat's "eastern Beheira" and "on the Rayah El-Beheiry", plus the four examples that repeated them.
- Next: the next governorate's `famous` entries, same rule.
