# Kafr El-Sheikh (`kfs`) famous notes: source or cut

Date: 2026-12-10. Scope: the twenty-one `famous.*` entries under the `kfs` dialect in
`src/content/famous.json`. Rule applied: a clause keeps a source that states it, or it is cut.
Two independent sources per cited note; an accurate uncited note is preferred to a dressed-up
second source.

## Cited (two independent sources each)

| Entry | Note now | Sources |
| --- | --- | --- |
| `el_balti` | Kafr El-Sheikh is Egypt's largest fish-producing governorate and its farms lead in tilapia | Egyin (over 640,000 tonnes, largest producer); El-Watan (39,000 feddans of farms leading in mullet, catfish and tilapia) |
| `el_borollos` | Egypt's second-largest natural lake, a protected wetland the governorate's fishermen live from | El-Watan on the Burullus reserve (about 460 km², north-east of the Rosetta branch); Al-Masry Al-Youm (28 islands, half of Egypt's fish catch) |
| `el_roz_el_me3ammar` | Rice and milk baked in the oven; Kafr El-Sheikh grows more rice than any other governorate | Baladna El-Youm; Sada El-Balad quoting the national rice project's head |
| `sidi_ibrahim_desouki` | The Sufi master buried at Desouk, whose mosque is one of Egypt's great Sufi shrines | Egyptian Awqaf Ministry mosque page; Veto on Desouk and its religious tourism |
| `baltim` | Kafr El-Sheikh's Mediterranean beach resort, about 80 km north of the city | El-Watan (80 km, Balramoun district, on the Mediterranean); HCSR's survey of four northern coastal towns |
| `fuwa` | Known as the city of minarets, third in Egypt for Islamic monuments | Kafr El-Sheikh governorate page on Fuwa; Al-Ahram, "Fuwa, the city of minarets" |
| `sakha` | The church of the Virgin and a rock said to bear the infant Jesus's footprint from the Holy Family's flight | El-Watan on the footprint stone; Al-Masry Al-Youm on Sakha as a Holy Family stop |
| `desouk` | On the Rosetta branch, with the mosque and shrine of Sidi Ibrahim al-Dessouki, a goal of Sufi pilgrimage | Awqaf mosque page ("one of the greatest Sufi shrines in the Islamic world"); Veto |
| `tell_el_farain` | Site of ancient Buto, capital of Lower Egypt, with its temple and the falcon statue of Horus | Kafr El-Sheikh governorate page on Tell El-Fara'in; Dar El-Hilal on Buto |
| `burg_el_burullus` | A boat-building town on Lake Burullus, its yards turning out fishing boats and yachts | Youm7 on Burg El-Burullus boat and yacht building; Maritime Transport Sector on the Burullus fishing port |
| `sidi_salem` | A city and district of Kafr El-Sheikh | UN-Habitat Sidi Salem city profile; Wikipedia (Arabic) |

## Cut, and what replaced it

| Entry | Clause cut | Why | Now |
| --- | --- | --- | --- |
| `el_balti` | "Kafr El Sheikh is fish country, and tilapia rules the table" | "Rules the table" is a flourish; the checkable fact is the governorate's standing in fish production | Replaced with the production standing the sources give |
| `el_borollos` | "Kafr El Sheikh's best-known landmark and the fishermen's living" | "Best-known landmark" is a ranking nobody authoritative states | Replaced with the lake's size, protection status and the fishery |
| `el_roz_el_me3ammar` | "Kafr El Sheikh is rice country" | Vague; the sourced fact is that it plants the most rice of any governorate | Stated as that |
| `fuwa` | "many historic mosques" as the whole claim | The sources go further and rank the city | Replaced with the third-place ranking for Islamic monuments |
| `sidi_ibrahim_desouki` | English label "the famous saint of Desouk in Kafr El-Sheikh" with no note | The label carried the claim instead of a note, so there was nothing to cite | Label shortened; the claim moved into a sourced note |
| `mutubas` | "on the Mediterranean ... a town of fishermen and fish farms" | Mutubas is on the Rosetta branch, not the Mediterranean coast, and no source ties fish farms to the town itself | Replaced with its position on the Rosetta branch; left uncited |
| `burg_el_burullus` | "a new town" | Nothing found calling Burg El-Burullus new; the sourced fact is its boatyards | Replaced with the boat-building trade |
| `sidi_salem` | "on the Mahalla road, with a known market" and the founding decade | No source for the road, the market or the decade in a form worth citing | Reduced to the plain administrative fact, cited |

## Left alone

`ya_rayyes`, `el_markeb`, `qawi`, `ezzayak_ya_rayyes`, `ma_ta2la2sh`, `kattar_kheirak` are usage,
address and pronunciation notes with no external claim to check. `bila`, `qallin` and
`el_riyad_kfs` say only that they are cities and districts of the governorate.

## Result

Eleven of the twenty-one entries carry two independent sources each; the sourced-note list in
`src/lib/noteSources.test.ts` grew from 79 to 90 in the file's dialect order.
