# Sweep: "UNESCO-listed" claims across the famous entries

Reviewed December 7, 2026, after three notes in two days turned out to claim a monument was UNESCO-listed when the inscribed property is the wider site containing it (the Zubarah fort, the Sousse ribat, the Essaouira harbour). That is a class, not a coincidence, so this sweep checks every entry that mentions UNESCO at all.

## What needs a source, and what does not

935 notes at two sources each is not the goal, and the sourced count is not a debt the site owes. A note needs a source when a reader could repeat it to someone else as a fact and be wrong: a name, a date or a year, a number, an inscription or a listing, a superlative ("oldest", "largest", "first"), who built or founded something, or a location a reader might act on. A note that says a market sells spices, that a dish is eaten with bread, or that a word is common in a city needs no citation and will not get one.

So the count records what has been checked. The working question is not how many of the 935 are cited, but which of the unsourced notes could mislead someone, and that is the queue.

## Method

A mechanical filter over `src/content/famous.json` for `يونسكو`, `تراث عالمي`, `UNESCO` or `World Heritage` in either the Arabic or the English note returned 35 of the 935 famous entries. Each one was checked against the inscription record on the UNESCO list, by property name and by the components the record describes. No new source was needed to classify an entry; the question was only whether the note names the property that is actually inscribed.

## Verdicts

Fixed, because a named monument was claimed as the listing when the property is wider:

- `dho/famous.al_baleed`: said Al Baleed "is UNESCO-listed". UNESCO 1010, Land of Frankincense, lists Al-Baleed as one of its four components alongside Wadi Dawkah, Shisr/Wubar and Khor Rori. The note now says it is one of the sites of that listing.
- `emi/famous.al_ain`: said "its oases UNESCO-listed". UNESCO 1343 is the Cultural Sites of Al Ain (Hafit, Hili, Bidaa Bint Saud and Oases Areas), so the note now names the archaeological sites and the oases areas together.
- `shm/famous.jubbah`: said the Jabal Umm Sinman carvings are "a UNESCO World Heritage site". UNESCO 1472, Rock Art in the Hail Region, has two components, Jabal Umm Sinman at Jubbah and Jabal al-Manjor and Raat at Shuwaymis. The note now says the Jubbah carvings are part of that property.
- `mar/famous.jemaa_el_fna`: said the square is "a UNESCO-listed open-air theatre". The square sits inside the Medina of Marrakesh (UNESCO 331), and it is separately on UNESCO's Representative List of the Intangible Cultural Heritage as the Cultural Space of Jemaa el-Fna Square. The note now says both, because either one alone misleads.
- `mar/famous.essaouira`: said "its blue harbor is UNESCO-listed". UNESCO 753 is the Medina of Essaouira, formerly Mogador. The note now says the old medina.

Checked and left as written:

- `bah/famous.muharraq`: says the Pearling Path is UNESCO-listed. The property is "Pearling, Testimony of an Island Economy", but the Bahrain Authority for Culture and Antiquities, which manages it, calls the same property the Pearling Path, so the note uses the name the site uses.
- `bdw/famous.sadu`: says Sadu is "listed by UNESCO". That is the intangible heritage list, not the World Heritage list, and the wording does not claim otherwise.
- 29 further entries name the inscribed property itself (for example Tyre, Hatra, Ghadames, the Ancient Ksour of Ouadane, Chinguetti and Oualata, Tetouan's medina, Djerba, Bahla Fort, the Casbah of Algiers, Tipaza, Sousse's medina) or explicitly place a monument inside the listed city (Luxor, Old Sana'a, the Great Mosque of Sana'a). No change.

## Uncovered sentences inside sourced notes

The same error shape exists one level down: a sentence with no source sitting in a note that now carries citations, which reads as covered because its neighbours are. Found and fixed so far:

- `alg/famous.casbah_algiers` said the Casbah is "a symbol of the revolution". Neither source covers it, and the clause is gone (PR #206).
- `emi/famous.al_ain` said Jahili Fort is "among the UAE's oldest". That is an unsourced superlative, so the note now just names the fort.

The remaining seventeen sourced notes have not been re-read against their two sources yet. That pass is next, and it is per sentence, not per note.

## Still to cite

Closed for these five: the second sources are recorded under "Citation outcome per entry" below, so the notes carry citations as of PR #208. The two-source rule still applies to every note from here on. The inscription record alone is not enough, and a note that cannot find a second independent source stays uncited rather than carrying one citation dressed up as two.

## Limits

This checks what each note says about inscription status and nothing else: not pronunciation, examples, dialect placement, or the other factual claims in unsourced notes such as Baalbek's superlatives. No audio, no new entries, no hosting change.

## Citation outcome per entry

Each corrected note now carries two sources: the inscription record, and a national source that is not UNESCO's text restated. Verified December 7, 2026.

- `dho/famous.al_baleed`: UNESCO 1010, and Experience Oman's Al Baleed Archaeological Park page (Ministry of Heritage and Tourism), which says the park "is one of the Land of Frankincense sites inscribed on the UNESCO World Heritage List since 2000".
- `emi/famous.al_ain`: UNESCO 1343, and Abu Dhabi's Department of Culture and Tourism page listing Al Ain's world heritage locations as the six oases and the archaeological sites of Hili, Hafeet and Bida bin Saud.
- `shm/famous.jubbah`: UNESCO 1472, and the Saudi Ministry of Culture's Al Dalila route page for Jubbah, which describes the Jabal Umm Sinman petroglyphs and the site's World Heritage status.
- `mar/famous.jemaa_el_fna`: UNESCO 331 for the medina, and the Moroccan Ministry of Youth, Culture and Communication's tangible-heritage page, which lists Marrakesh (1985) and states that Jemaa el-Fna was inscribed on the intangible heritage list. One national source covers both halves of the note.
- `mar/famous.essaouira`: UNESCO 753, and the same Moroccan ministry page, which lists "مدينة الصويرة (قديمًا موغادور) (2001)".

Essaouira was the entry at risk of staying uncited: the ministry's ticketing site and the national tourism page never state the inscription. The ministry's own heritage page does, so the note is cited rather than left bare.

`src/lib/noteSources.test.ts` moves from twenty to twenty-five pinned notes, adding the five in dialect order.
