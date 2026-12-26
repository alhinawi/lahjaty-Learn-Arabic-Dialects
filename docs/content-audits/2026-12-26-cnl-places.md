# cnl: the four remaining place cards

Date: 2026-12-26. Dialect: cnl (the Canal cities). Follows the earlier cnl pass, where these four were left uncited.

## Rules applied

- A clause gets a source that actually states it, or it gets cut. No nearby-page citations, no vaguer rewording.
- Two sources per cited card, different publishers, HTTPS only.
- An example has to use the word in a context the note does not give; where no such sentence exists the example stays empty.
- The note must not repeat its own headword.
- Every cited URL was opened and read before citing.

## famous.port_tawfik — بور توفيق

- Newsroom (2026-03-24), quoting the researcher Hossam El-Hariri: the Port Tawfik area was known as "الأرض الجديدة" or "المسطح الصناعي" after the Suez Canal was dug, and housed many foreign communities, especially canal workers.
- Youm7 (2021-04-29): the canal authority's workers' villas in Port Tawfik, 100 years after they were built.
- Cut: "أول حي في السويس اتبنى مع حفر قناة السويس". The official Suez portal names حي السويس as the governorate's oldest district (and lists Port Tawfik's port inside it), so the "first district" claim was both unsourced and contradicted by the official page. The note now says what the sources state.
- Example kept: "بور توفيق من أيام ديليسيبس" is a sentence people say, not a restatement.

## famous.abu_suweir — أبو صوير

- Youm7 (2022-11-23): the agricultural administration of Abu Suweir in Ismailia governorate received a multi-national delegation to its greenhouses.
- Masrawy (2025-02-28): Ismailia is known for strawberries alongside mangoes and peanuts, and strawberries are grown in the villages of the Qantara West, Qassassin, Abu Suweir, Fayed, Ismailia and Tell El-Kebir centres.
- Cut: "في غرب الإسماعيلية" (no source states it; the nearest is Elbalad's note that Abu Suweir's land bounds Nefisha from the west) and "والمانجو" for Abu Suweir specifically (the mango line is about the governorate).
- Example removed: "فراولة أبو صوير بتتصدّر لأوروبا" is an export claim about the town that no cited source makes.

## famous.qassassin — القصاصين

- Al-Daleel News (2018-11-03): "القصاصين الجديدة هي مدينة تابعة لمحافظة الإسماعيلية ... تعتبر مدينة القصاصين الجديدة من المدن القديمة الضاربة في قدم التاريخ وسميت بالقصاصين نسبة إلى قصاصي الأثر الذين كانوا يقطنون بها أيام الخليفة عمرو بن العاص".
- Vetogate (2021-09-11): "شهدت ترعة الإسماعيلية، وتحديدا أمام منطقة البعالوة الجديدة التابعة لمركز ومدينة القصاصين".
- Cut: "في غرب المحافظة" (not stated by either source).
- Example removed: "القصاصين على طريق القاهرة إسماعيلية" is a road claim nothing cited says.

## famous.nefisha — نفيشة

- Elbalad (2018-08-01): "نفيشة هي قرية تقع غرب مدينة الإسماعيلية ومتاخمة لحدود حي أول الإدارية ويحدها من الغرب زمام مدينة أبو صوير", and the article's premise that it is one of the oldest and largest villages of the governorate.
- Youm7 (2017-11-01): the Abu Atwa tank museum in Nefisha, created in 1975, holding seven enemy tanks, and the site's role in the October 1973 fighting.
- Fixed: the card said the village is south of Ismailia; the source puts it west of the city. The note now says west and carries the museum.
- Example removed: "نفيشة على طريق السويس" is a road claim no cited source makes.

## Left uncited

The ten cnl phrase cards (port_said_song, ya_simsimiya, demonyms_canal, sammakiya, ismailia_beauty, bahr_el_malaha, juha_suez, bor_fouad, lake_timsah, mango_ismailia) carry no note at all, only an English gloss, so there is no clause to source. They stay as they are.

## Test bookkeeping

- `src/lib/noteSources.test.ts` expected list gains the four cnl entries in card order; the count in the title goes from four hundred and twenty-three to four hundred and twenty-seven.
