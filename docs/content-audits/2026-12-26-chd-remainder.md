# chd: the four remaining place cards

Date: 2026-12-26. Dialect: chd (Chadian Arabic). Follows `2026-12-25-chd-places.md`, where these four were left uncited and the Sarh/Moundou ranking conflict was flagged.

## Rules applied

- A clause gets a source that actually states it, or it gets cut. No nearby-page citations, no vaguer rewording.
- Two sources per cited card, different publishers; two pages of one publisher count as one source.
- Rankings, superlatives, numbers and location claims need a source. Usage and pronunciation notes are left alone.
- Every cited URL was opened and read before citing.

## famous.sarh — سار

- Encyclopaedia Britannica: "Sarh, city, southern Chad ... located on the Chari River"; cotton is grown locally and a textile complex was completed there in 1967; it also calls Sarh the country's third largest city.
- Tchad Ma Culture, Moyen-Chari: "إقليم الجنوب، عاصمته سار على نهر شاري".
- Cut: "ثاني مدن تشاد". The card ranked Sarh second and Moundou third; Britannica ranks Sarh third and gives Moundou the larger population, so the ranking as written was wrong. Both cards lose the ranking rather than having it flipped, which is the decision carried from the previous pass.
- Example: "سار بلد القطن في تشاد" became "سار فيها مصنع نسيج القطن", the textile complex the source states.

## famous.moundou — موندو

- Encyclopaedia Britannica: "Moundou, city, southwestern Chad, located on the Logone River"; cotton-research institute (1939), brewery (1964), pop. 132,411 (2009).
- Defense Language Institute country profile: "Moundou is Chad's second-largest city ... in southwestern Chad on the Logone River. The center of Chad's cotton-growing industry".
- Cut: "ثالث مدن تشاد" (see above).
- Example: "موندو بلد القطن والنيلة" became "موندو مركز القطن في تشاد". No cited source mentions indigo, so that half goes.

## famous.ati — أتي

- Headword corrected from "أتلي" to "أتي", with "آتي" added as a search alias. Every source writes آتي or Ati; "أتلي" is not a spelling any of them use. The note's "باتا" became "البطحاء", the name the Arabic sources use for the Batha region and river.
- Ahwal Chad (2020): "وصل ... إلى مدينة آتيا عاصمة إقليم البطحاء", under the headline "إقليم البطحاء وسط البلاد".
- Tchadinfos (2026-07-22): "le fleuve Batha a retrouvé son cours habituel ... à Ati, chef-lieu de la province du Batha".
- Example: "أتلي على الطريق بين نجامينا وأبشيه" became "أتي عاصمة إقليم البطحاء". No cited source states the road, so the road claim goes.

## famous.faya — فايا لارجو

- Encyclopaedia Britannica: "Faya, oasis town located in northern Chad ... It lies in the Sahara at the northern tip of the Bodélé geographic depression, 790 miles northeast of the capital, N'Djamena".
- UK Permanent Committee on Geographical Names, Chad toponymic factfile: Borkou province with Faya as its centre.
- Cut: "أكبر مدن شمال تشاد" and "بوابة الصحراء". The only page I found that says "largest city in northern Chad" is a geography atlas whose text reads as a wiki mirror, and no source states the gateway line.
- Example kept: "فايا لارجو عاصمة إقليم بوركو", which the factfile supports.

## Left uncited

The ten general word cards (lafi, 3afiya, shunu, hassa3, dayir, sam7, kede, el_7illa, yatu, abui) carry usage notes and no dated, ranked or named claim. hassa3's and dayir's notes compare the words to Sudanese usage, which is a usage note, so they stay as written.

## Test bookkeeping

- `src/lib/noteSources.test.ts` expected list gains the four chd entries after ennedi; the count in the title goes from four hundred and fifteen to four hundred and nineteen.
