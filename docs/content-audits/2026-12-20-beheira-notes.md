# Beheira (`bhr`) opened: the Rosetta Stone, Damanhur and Lake Edku sourced

Date: 2026-12-20. Scope: the place cards under `bhr`, first pass. Three notes sourced, one location clause cut, one superlative removed from an example.

## What was sourced

**حجر رشيد (`famous.rosetta_stone`).** The note's two claims both hold: the stone was found in Rashid in 1799, and Champollion worked from it to read hieroglyphs.
- State Information Service: "the Rosetta Stone was discovered by the French expedition in 1799", and it is named for "the city of Rosetta, which lies on the mouth of the Nile branch". https://www.sis.gov.eg/Story/158316/...
- Bibliotheca Alexandrina's hieroglyphs pages: found in Rashid in 1799, made of granodiorite, and the section on Champollion (1790-1832) working from a copy of the stone. https://www.bibalex.org/learnhieroglyphs/Home/Page_Ar.aspx?name=RosettaStone

The example said "حجر رشيد أشهر أثر اتلقى في البحيرة" — an unsourced superlative. It now says the stone is in the British Museum, which Bibliotheca Alexandrina states outright.

**دمنهور (`famous.damanhur`).** The note said Damanhur is the capital "على فرع رشيد" (on the Rosetta branch). Damanhur is the capital, but it does not sit on the branch: it lies inland, west of it, and no source states otherwise, so the clause is cut. What both sources state:
- State Information Service, Beheira Governorate: "capital is Damanhour". https://www.sis.gov.eg/Story/170578/Beheira-Governorate?lang=en-us
- Akhbar El-Youm, "حورس في قلب دمنهور": the city's name is tied to Horus, "مدينة المعبود حور". https://akhbarelyom.com/news/newdetails/4924753/...

The example "دمنهور نص الطريق بين القاهرة وإسكندرية" was an unsourced location claim, so it is replaced with a plain sentence.

**بحيرة إدكو (`famous.lake_edku`).** The note said the lake is "شرق الإسكندرية" and "قريبة من رشيد". Neither position is stated by the sources found, so both are cut, along with the old example that implied nothing checkable. The note now says the lake is in Beheira, one of Egypt's important fishing lakes, and that the state is developing it to raise fish production.
- Al-Ahram: developing Lake Edku in Beheira, a fishermen's marina, higher fish production. https://gate.ahram.org.eg/News/4738711.aspx
- Akhbar El-Youm: Lake Edku producing 170,000 tonnes of fish a year. https://akhbarelyom.com/news/newdetails/4287595/...

The 170,000-tonne figure is left out of the note itself: only one of the two sources states it, and the note does not need a number to be useful.

## Result

- `bhr` sourced notes: 0 -> 3. Site total: 313 -> 316.
- `src/lib/noteSources.test.ts` title updated and a `bhr` block added in `famous.json` order (rosetta_stone, lake_edku, damanhur).
- Still to do in Beheira: `wadi_natrun`, `lake_mariout`, `rosetta_city`, `kafr_el_dawwar`, `nubaria`, `itay_el_barud`, `abu_homs`, `dilingat`. Their notes carry claims that need the same treatment, including several position claims ("على ترعة النوبارية", "بين دمنهور وكفر الدوار", "نص الطريق بين القاهرة وإسكندرية") that must be checked against a source rather than assumed.
- The remaining `bhr` entries are usage and pronunciation notes with nothing to cite.
