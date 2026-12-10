# Upper Egypt / Saidi (`sai`) famous notes: source or cut

Date: 2026-12-10. Scope: the twenty-one `famous.*` entries under the `sai` dialect in
`src/content/famous.json`. `famous.luxor` was already sourced; this pass covered the other
twenty. Rule applied: a clause keeps a source that states it, or it is cut. Two independent
sources per cited note; an accurate uncited note is better than a dressed-up second source.

## Cited (two independent sources each)

| Entry | Note now | Sources |
| --- | --- | --- |
| `aswan` | Gateway to Nubia, with the High Dam and Philae among the UNESCO Nubian monuments | UNESCO World Heritage 88 (Nubian Monuments from Abu Simbel to Philae); Ministry of Tourism and Antiquities page on Philae |
| `dendera` | Among Egypt's most complete temples; the zodiac ceiling it is famous for is in the Louvre | Louvre collections record for the Dendera zodiac; Wikipedia (Arabic) on the zodiac |
| `qena` | About a third of Egypt's sugar, milled at Nag Hammadi, Dishna and Qous | Youm7 on Qena's sugar mills and 120,000 feddans of cane; Youm7 on the season opening at the Nag Hammadi mill |
| `esna` | 55 km south of Luxor, with the Esna barrage and the temple of Khnum | Youm7 on the Esna barrage; Wikipedia (Arabic) on the temple of Khnum |
| `armant` | About 20 km south of Luxor on the west bank, the Hermonthis of the Greeks | Edgepedia on Armant; Princeton Encyclopedia of Classical Sites entry for Hermonthis |
| `nag_hammadi` | The aluminium complex, and the manuscripts found there in 1940 | Wikipedia (Arabic) on Nag Hammadi; Wikipedia (Arabic) on Egyptalum |
| `edfu` | The temple of Horus begun in 237 BC under Ptolemy III, among the most complete Egyptian temples | Discover Egyptian Antiquities page on Edfu; Ministry of Tourism and Antiquities Edfu page |
| `asyut` | The commercial capital of Upper Egypt, with Egypt's first regional university | State Information Service page on Asyut; Wikipedia (Arabic) on Asyut |
| `el_3omda` | The omda heads the Egyptian village; since 1994 appointed through the Interior Ministry | Raseef22 on the omda's role and history; Egyptke on the 1994 law |

## Cut, and what replaced it

| Entry | Clause cut | Why | Now |
| --- | --- | --- | --- |
| `el_3omda` | "the most powerful figure in a Sa'idi village, famous from countless Egyptian films and series" | Power ranking and a claim about screen portrayals nobody authoritative states | Replaced with the post's history and how it is filled since 1994 |
| `aswan` | "the land of Nubia" as the whole claim | Vague; the checkable facts are the High Dam and the UNESCO listing | Stated as gateway to Nubia plus the listed monuments |
| `qena` | "land of sugarcane" | True but uncheckable as phrased | Replaced with the share of Egypt's sugar and the three mills |
| `armant` | "among Upper Egypt's oldest towns" | No source ranks its age | Replaced with its position and its Greek name |
| `asyut` | "capital of Upper Egypt" and the Muharraq monastery | The state information service calls it the commercial capital, not the capital, and nothing found states the monastery claim in a citable form | Replaced with the commercial capital and the first regional university |
| `esna`, `armant` (first attempt) | — | Both first drafts cited the Luxor governorate pages, which are served over plain HTTP and fail the HTTPS rule | Replaced with the sources in the table above |

## Left alone

`ya_wad_3ammi`, `gawi`, `delwak`, `3ad`, `keef`, `ya_boy`, `zein`, `ya_khoy`, `mashy_el_hal`,
`el_dar`, `el_sa3eed_fo2` are usage, address and pronunciation notes with no external claim to
check. `famous.luxor` already had two sources.

## Result

Ten of the twenty-one entries carry two independent sources each (Luxor plus the nine above); the
sourced-note list in `src/lib/noteSources.test.ts` grew from 90 to 99 in the file's dialect order.
