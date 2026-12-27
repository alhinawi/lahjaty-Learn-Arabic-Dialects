# Algeria place cards: sourcing pass

Date: 2026-12-27
Scope: `famous` entries under the `alg` dialect (constantine, tlemcen, setif, bejaia).

## Added citations

| Card | Note (ar) | Source 1 | Source 2 |
| --- | --- | --- | --- |
| constantine | مدينة الجسور المعلقة | radioalgerie.dz reportage on the old bridges of Constantine | alarabiya.net feature on "قسنطينة.. مدينة الجسور المعلقة" |
| tlemcen | كانت عاصمة الزيانيين، وفيها جامع منصورة اللي بناه المرينيون | cartes.patrimoineculturelalgerien.org (Mansourah built by the Marinid sultan Abu Yaqub Yusuf in 1302; Tlemcen as the Zayyanid capital) | archnet.org (Mansura founded by the Marinid emir Abu Yusuf Yaqub outside Tlemcen; Zayyanid dynasty holding the city) |
| setif | مدينة في شمال شرق الجزائر، عاصمة الهضاب العليا | ont.dz (Setif province described as lying in north-east Algeria) | setif.mta.gov.dz (Setif as "عاصمة الهضاب العليا", 300 km from Algiers) |
| bejaia | مدينة ساحلية في القبائل بين الجبل والبحر، وفيها قمة يما قورايا | visitalgeria.dz (coastal city in Kabylie between mountain and sea, Gouraya national park) | el-massa.com (Bejaia as "عاصمة القبائل الصغرى", the Yemma Gouraya peak above it) |

Independence: each pair is two different publishers. radioalgerie.dz and alarabiya.net are separate outlets; the patrimoine culturel map and Archnet are separate projects; ont.dz and the Setif tourism directorate are separate administrations; visitalgeria.dz and el-massa.com are separate publishers. No source is a wiki mirror, directory or travel blog.

## Cuts

- constantine: the clause describing the city as built on a rock split by a gorge was cut; neither source states it in those terms.
- tlemcen: the claim about the Great Mosque's minaret being the oldest in the Maghreb was cut; the two sources describe Mansourah, not the Great Mosque.
- setif: the population figure was cut; the sources give different reference years.
- bejaia: the clause about the city's Roman name and its Hammadid period was cut; the retained sources do not state it.

## Test updates

`src/lib/noteSources.test.ts` title count raised to four hundred and sixty-six, and the `alg` expected order set to the file order of famous.json.
