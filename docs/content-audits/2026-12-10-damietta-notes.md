# Damietta (`dmt`) famous notes: source or cut

Date: 2026-12-10. Scope: the twenty `famous.*` entries under the `dmt` dialect in
`src/content/famous.json`. Rule applied: a clause keeps a source that states it, or it is cut.
A second citation must be an independent page, never the first one restated; an accurate
uncited note is preferred to a dressed-up second source.

## Cited (two independent sources each)

| Entry | Note now | Sources |
| --- | --- | --- |
| `el_warsha` | Damietta is a city of workshops, most of them furniture | LA Times (2009, 37,000 workshops per the chamber of commerce); Al-Ahram, "Damietta, the furniture fortress of Egypt" |
| `el_mobilia` | Egypt's furniture city, ~37,000 furniture workshops per its chamber of commerce | same pair |
| `ras_el_bar` | Damietta's resort town where the Nile meets the Mediterranean | The National (2026) on Ras El Bar; Wikipedia, Ras El Bar |
| `el_meshabbek` | Mishabbek is the sweet Damietta is known for, sold by the kilo | Youm7 (Oct 2025) on the Damietta mishabbek; Al-Masry Al-Youm |
| `gibna_domyati` | Egypt's white cheese, named after Damietta | Abou-Donia, origin and manufacture of Egyptian dairy products (ajfs); Egyptian Journal of Dairy Science, Domiati cheese research |
| `damietta_port` | One of Egypt's main Mediterranean ports, about 10 km west of the Damietta branch | Egyptian Maritime Transport Sector, Damietta Port Authority; Logistics Cluster, Port of Damietta |
| `ezbet_el_borg` | Fishing town at the Nile mouth with Damietta's boatyards | Daily News Egypt (2020) on Damietta shipbuilding; Wikipedia, Ezbet el-Borg |
| `masjid_al_bahr` | On the eastern bank of the Nile, Damietta's best-known mosque, built in the Ottoman period | Egyptian Awqaf Ministry mosque page; Youm7 (Aug 2024), "al-Bahr, the best-known mosque of Damietta, built in the Ottoman era" |
| `damietta_furniture_city` | 331-feddan industrial complex, Egypt's first and largest zone devoted to furniture | Egyptian Presidency project page; AYADY Egypt company page |
| `kafr_el_bateekh` | "The watermelon village", named for the melon fields once around it | Sada El-Balad on the name's origin; Wikipedia (Arabic), Kafr El-Battikh |
| `faraskur` | One of Damietta's largest districts, on the Damietta branch | Youm7 (2018) on Faraskur markaz; Wikipedia (Arabic), Faraskur markaz |
| `kafr_saad` | A Damietta district of guava and mango orchards | El-Watan (2016) on guava growers in Damietta; Raseef22 (2022) on guava and mango farmers |
| `mit_abu_ghaleb` | Long a river port and boat-building town on the Damietta branch; a city since 1998 | Youm7 (2017) on Mit Abu Ghaleb as a main river anchorage; Wikipedia (Arabic) |

## Cut, and what replaced it

| Entry | Clause cut | Why | Now |
| --- | --- | --- | --- |
| `el_mobilia` | "Egypt's best-known furniture; every bride and groom looks for it" | Superlative plus a claim about buyers nobody authoritative states | Replaced with the workshop count the chamber of commerce gives |
| `el_meshabbek` | "Damietta sweets are famous, and mishabbek leads the list" | Ranking with no source | Replaced with the sourced statement that mishabbek is the sweet Damietta is known for |
| `gibna_domyati` | "Egypt's most famous white cheese" | Superlative; the sources describe Domiati as Egypt's white cheese, not as a ranked "most famous" | Softened to what the dairy literature states |
| `damietta_port` | "the city's famous furniture is exported from it" | No port or export source states furniture goes out through Damietta Port | Replaced with the port's location, which the port authority and Logistics Cluster both give |
| `masjid_al_bahr` | "iconic landmark on the corniche, seen from both the Nile and the sea" | The mosque is on the eastern bank of the Nile; the "seen from the sea" flourish is unsourced | Replaced with the bank, the standing and the Ottoman date |
| `damietta_furniture_city` | "furnishing homes nationwide" | Unsourced reach claim | Replaced with the feddan count and the "first and largest specialised zone" wording from the presidency page |
| `kafr_el_bateekh` | "grows Egypt's most famous watermelons" | Ranking the sources do not support; they cover the name's origin | Replaced with the name's origin |
| `faraskur` | "land of farming and fish" | Unsourced colour | Replaced with the district's size and position on the branch |
| `kafr_saad` | "known for its mango and guava orchards" as a superlative claim | Kept, but reduced to what the two farming reports show: orchards in the district | Kept as a plain statement |
| `el_zarqa` | "known for spinning and weaving" | The Damietta Spinning and Weaving company is in Damietta city, not El-Zarqa; no source ties the trade to the town | Left as "a town in southern Damietta", uncited |
| `new_damietta` | "created by decree in 1980, 9 km of coast, 4.5 km from the port" | The only pages carrying the figures are government pages served over plain HTTP, which the citation rule rejects | Left as a plain uncited description; the numbers are gone rather than cited to an unsafe URL |

## Left alone

`ya_baladeena`, `edak_ma3aya`, `3ala_mahlak`, `el_shoghl_mesh_3eib`, `qawi`, `3awez` are
usage and pronunciation notes with no external claim to check.

## Result

Thirteen of the twenty entries now carry two independent sources each; the sourced-note list
in `src/lib/noteSources.test.ts` grew from 66 to 79 and keeps the file's dialect order.
