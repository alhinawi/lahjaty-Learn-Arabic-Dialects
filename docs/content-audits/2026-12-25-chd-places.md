# chd (Chadian Arabic) place cards: five sourced, one duplicate card merged

Date: 25 December 2026
Scope: the ten place cards of the `chd` set, first pass. Five are sourced here; `sarh`,
`moundou`, `ati` and `faya` still have no second independent source and stay uncited.

Rule applied: a clause keeps a source that actually states it, or it is cut. A ranking or
superlative with no source behind it is cut, not reworded into something vaguer.

## Cards sourced

| card | sources | what the sources state |
| --- | --- | --- |
| `famous.ndjamena` | Al Jazeera, "إنجمينا.. قلب تشاد ومركز حضارتها وتاريخها العريق" (10 April 2024); France 24 Arabic, "يوميات عادل قسطل من تشاد" (9 February 2015) | Al Jazeera: the capital of Chad and its largest city by population, in the west of the country on the banks of the Chari. France 24: the Chadian capital N'Djamena looks onto northern Cameroon across the Chari river |
| `famous.lake_chad` | Al Jazeera, "بحيرة تشاد.. الجفاف يهددها بالاختفاء"; UK Permanent Committee on Geographical Names, Chad toponymic factfile | Al Jazeera: the lake stretches across four neighbouring countries - Cameroon, Chad, Niger and Nigeria - and is a water source for more than twenty million people living in those four countries. PCGN: "Lake Chad, after which the country is named" |
| `famous.zakouma` | African Parks, Zakouma National Park; Al-Araby, "حديقة زاكوما المفتوحة" (7 January 2017) | African Parks: the park stretches across south-eastern Chad, has been managed under a long-term partnership with the government of Chad since 2010, and its elephant population has risen 40% since 2010. Al-Araby: the park lies in southern Chad between Sarh and Am Timan, was founded in 1963, and holds elephants and other wildlife |
| `famous.abeche` | Al Jazeera, "ولاية دار وداي في تشاد.. بقعة انتشر منها الإسلام والعربية وسط أفريقيا" (31 March 2024); Encyclopaedia Britannica, "Abéché" | Al Jazeera: Dar Ouaddai is a region in eastern Chad whose capital is Abeche, and it was the seat of the Ouaddai kingdom founded in 1611. Britannica: Abeche is a town in eastern Chad that was historically the site of the capital of the Muslim sultanate of Ouaddai |
| `famous.ennedi` | UNESCO World Heritage Centre, Ennedi Massif; African Parks, Ennedi Natural and Cultural Reserve | UNESCO: in the north-east of the country the sandstone Ennedi Massif has been eroded into a plateau of canyons and valleys with cliffs, natural arches and pitons, and thousands of painted and carved images form one of the largest ensembles of rock art in the Sahara. African Parks: the reserve in north-east Chad lies within the Ennedi Massif, declared a UNESCO World Heritage Site in 2016 for its natural formations and rock art |

## Wording changes

- `ndjamena` / `njamena` were two cards for the same city, one spelled نجمينا and one نجامينا, with
  the same claim in two wordings. They are merged into `famous.ndjamena`, which now carries the
  sourced note and the example "نجمينا على ضفة شاري". The `famous.njamena` duplicate is gone; the
  `chd` set goes from twenty cards to nineteen.
- `ndjamena`: "عاصمة تشاد وأكبر مدنها، على ضفة نهر شاري" / "Chad's capital and biggest city, on the
  Chari river" gains the Cameroon side of the river, which France 24 states. The example's trailing
  full stop is gone, matching every other example.
- `lake_chad`: the note kept "gave the country its name" only after finding a publisher that says
  it (PCGN); it now also names the four countries instead of saying "across four countries".
- `zakouma`: "أشهر محمية في تشاد" / "Chad's most famous wildlife reserve" and "طيور ما تتلقاش في حتة
  ثانية" / "rare birds" were rankings and flourishes with no source; the note now says what the
  sources state - a park in south-eastern Chad, home to elephants, managed with African Parks. The
  example "زاكوما من أحسن محميات أفريقيا" ("one of the best reserves in Africa") was itself a ranking,
  so it became "الفيلة في زاكوما بتزيد", which African Parks supports.
- `abeche`: "عاصمة الشرق التاريخية، مدينة السلطنات القديمة وأسواق القوافل" / "historic eastern capital,
  city of old sultanates and caravan markets" became the sourced statement - the capital of the
  Ouaddai region, seat of the Ouaddai sultanate. Neither source mentions caravan markets.
- `ennedi`: "كثبان وتكوينات صخرية وأقواس طبيعية" / "a land of dunes, rock formations and natural
  arches" lost the dunes, which neither source states; the note now says sandstone plateau with
  canyons, arches and rock art, on the UNESCO list. The example "إنيدي أجمل صحراء تشاد" ("the most
  beautiful desert in Chad") was an unsourced ranking and became "إنيدي فيها نقوش صخرية قديمة".

Left alone: `lafi`, `3afiya`, `shunu`, `hassa3`, `dayir`, `sam7`, `kede`, `el_7illa`, `yatu`,
`abui` (word cards, no claim to source), and `sarh`, `moundou`, `ati`, `faya`, which have one
source at most so far and stay uncited rather than carrying a single citation.

## Checks

- `content:check`: ok
- `eslint`: clean
- `tsc --noEmit`: clean
- `vitest`: full suite green on the head of this branch

## Follow-up: the alternate spelling stays findable

Merging `ndjamena` and `njamena` left one card with one headword. People search the other
spelling just as often, so `FamousPhrase` gained an optional `aliases` list: search aliases, never
the headword. `famous.ndjamena` now carries `aliases: ["نجامينا"]`, `search()` indexes the aliases
with the card's dialect, and the card shows them under the headword as "وتتكتب كذلك / Also spelled".
`src/lib/search.test.ts` covers both directions: `نجامينا` and `نجمينا` each return the card.

The same treatment applies to any other duplicate-spelling pair found later: one card, both
spellings findable.
