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

## Sentence pass over the twenty-five sourced notes

Done December 7, 2026, one sentence at a time: each sentence checked against both of that note's two sources, not the note as a whole. `emi/famous.al_ain` and `alg/famous.casbah_algiers` had already lost a clause each in this shape and were re-checked here with the rest.

Every sentence covered by at least one of its two sources:

- `cai/famous.awi`: "very" = أوي after an adjective (lisaanmasry lists قوي/أوي under very; desert-sky gives very = قوي 'awi). The verb half rests on desert-sky's example, عجبني قوي, where the intensifier modifies a verb; lisaanmasry only shows adjectives.
- `sai/famous.luxor`: Thebes is modern Luxor, and Karnak, Luxor Temple and the Valley of the Kings sit inside the inscribed property. UNESCO 87 and the Ministry of Tourism and Antiquities page each state both parts.
- `psu/famous.kunafa_nabulsiyye`: Nablus, nabulsi cheese and syrup. The Guardian gives all three, travelpalestine gives all three.
- `psu/famous.musakhan`: chicken, onion, olive oil, sumac and taboon bread from seriouseats; the tie to the olive harvest from Mondoweiss, which opens on musakhan made with the season's new oil. seriouseats does not make the harvest link.
- `psr/famous.maqluba`: layers, meat, vegetables, flipped onto a platter. seriouseats states each step; the Bethlehem festival page supplies "the traditional Palestinian upside-down dish".
- `psr/famous.khubz_taboon`: clay oven from Bethlehem University's tabun page; hot pebbles and the dimpled surface from seriouseats, which describes baking on river rocks "giving the bread its classic dimpled shape".
- `psr/famous.bethlehem`: church completed in 339, replaced after a sixth-century fire, earlier fabric retained. UNESCO 1433 and the ICOMOS Palestine page each state it.
- `bag/famous.chai`: tea called چاي with the "ch" sound. Wiktionary gives Iraqi Arabic چاي with the /tʃ/ pronunciation; Chaldean News says "tea, or chai, as we call it in Iraq".
- `shm/famous.jubbah`: Jabal Umm Sinman, Jubbah, Hail, part of the inscribed rock art property. UNESCO 1472 names the component; the Saudi Ministry of Culture's Al Dalila page calls the site a UNESCO World Heritage Site and names Jabal Umm Sinman.
- `qat/famous.zubarah`: pearling and trading town, site inscribed. Qatar Museums says "once a thriving pearl fishing town and trading port" and "a UNESCO World Heritage site since 2013"; UNESCO 1402 agrees.
- `oma/famous.bahla_fort`: unbaked brick on stone foundations from UNESCO 433; 9,822 square metres and the inscription year from Experience Oman.
- `dho/famous.ubar`: UNESCO 1010 describes Shisr-Wubar as a caravan stopping place inside the Land of Frankincense; the ICOMOS evaluation says Shisr "could be either Ubar or the Omanum Emporium of Ptolemy", which is the hedge the note makes.
- `dho/famous.al_baleed`: UNESCO 1010 lists Al-Baleed as a component; Experience Oman says the park "is one of the Land of Frankincense sites inscribed on the UNESCO World Heritage List since 2000" and describes the frankincense port.
- `mar/famous.jemaa_el_fna`: UNESCO 331 places the square in the medina and calls it inscribed on the Representative List of the Intangible Cultural Heritage; the Moroccan ministry page calls it "مسرحًا رائعًا في الهواء الطلق".
- `alg/famous.casbah_algiers`: mosques and Ottoman palaces from both UNESCO 565 and the Ministry of Culture page, which also gives the position above the sea.
- `tun/famous.sousse`: the medina and its inscription from both UNESCO 498 and the National Heritage Institute page ("inscrite depuis le 9 décembre 1988").

### Sentences no source covers

Nine clauses, each found by checking the sentence against both sources rather than the note as a whole. None is fixed yet: each needs a wording change or a source, and each fix gets its own preview check.

1. `emi/famous.al_ain`, "وفيها قلعة الجاهلي". Neither UNESCO 1343 nor the Abu Dhabi DCT page mentions Jahili Fort. Fix: drop the fort, or cite a source that names it.
2. `emi/famous.fujairah`, the first sentence: Fujairah is the only emirate lying entirely on the Gulf of Oman coast. The MOFA "The UAE" page carries no Fujairah text at all, so it does not cover the sentence. The second sentence is covered: the u.ae Sharjah page says Sharjah is the only emirate on both coasts. Fix: replace the MOFA link with a source that states Fujairah's east-coast position, u.ae's own Fujairah page first.
3. `psr/famous.al_khalil`, "تشتهر الخليل بالزجاج والخزف". The Hebron Rehabilitation Committee page puts glassmaking among Hebron's three claims to fame and describes a ceramics industry, but does not rank pottery with it. Fix: keep glass as the fame, name pottery as a craft.
4. `bah/famous.bahrain_fort`, "قرب المنامة". Neither source places the site relative to Manama; the Bahrain Authority page says northern coast. Fix: drop the phrase or source a distance.
5. `bah/famous.muharraq`, "مدينة البحرين القديمة". Both sources put the Pearling Path in Muharraq and describe its merchant quarters; neither calls Muharraq Bahrain's old city. Fix: reword to what the sources say.
6. `dho/famous.jabal_samhan`, "من آخر معاقل النمر العربي". Al Roya supports the height: peak مودن, 1,757.6 m, the highest in Dhofar. The IUCN cat specialist group paper discusses the Arabian leopard in the Dhofar Mountains but does not name Jabal Samhan as a refuge. Fix: find an Environment Authority or reserve source, or drop the leopard half.
7. `mar/famous.essaouira`, "مدينة الرياح". Both sources place the town on the Atlantic; neither calls it the city of wind. Fix: drop the nickname or source it.
8. `alg/famous.tipaza`, "غرب العاصمة". Neither UNESCO 193 nor the Ministry of Culture page gives the direction or distance from Algiers. Fix: drop the phrase or source it.
9. `cnl/famous.fayed`, "بمحافظة الإسماعيلية". NASA puts Fayid on the western shore of the Great Bitter Lake; neither source names the governorate. Fix: add a governorate source or drop it.

### What each clause became

Fixed in PR #211, merge 6d8d2e228644a013f78d0936450707a1e217b52c, and checked on that PR's preview in Arabic and English before the merge. The rule applied to all nine: a clause gets a source that actually states it, or it gets cut. No nearby source, no vaguer version of the same claim.

- `emi/famous.al_ain`: Jahili Fort kept. The second source moves from the DCT UNESCO page to the Department of Culture and Tourism's own Al Jahili Fort page, which places the fort in Al Ain; UNESCO 1343 still covers the oases and archaeological sites. Still two sources.
- `emi/famous.fujairah`: sentence kept, citation replaced. The MOFA page carried no Fujairah text at all, so it never covered the sentence; the u.ae Fujairah page states the emirate lies "entirely on the eastern coast of the UAE along the Gulf of Oman".
- `psr/famous.al_khalil`: cut "known for ceramics". Glassmaking stays as the claim to fame, which the Hebron Rehabilitation Committee page supports; pottery is now named as an industry that page describes, not as a second fame.
- `bah/famous.bahrain_fort`: cut "near Manama", replaced with the northern coast, which UNESCO 1192 states ("immediately adjacent to the northern coast of Bahrain").
- `bah/famous.muharraq`: cut "Bahrain's old city". The Pearling Path on Muharraq Island stays; both sources state it.
- `dho/famous.jabal_samhan`: cut "a last refuge of the Arabian leopard". The IUCN paper discussed the leopard in Dhofar but never named Samhan, so it is replaced by the Oman Environment Authority's nature-reserves page, which lists the Arabian leopard among the mammals found in the Samhan reserve; the note says that. The height stays (Al Roya: peak مودن, 1,757.6 m, highest in Dhofar).
- `mar/famous.essaouira`: cut "city of wind".
- `alg/famous.tipaza`: cut "west of Algiers"; neither source gives the distance or direction and no official source stating it was found.
- `cnl/famous.fayed`: cut "Ismailia Governorate"; the governorate's own site is http-only, so it cannot serve as a citation under the HTTPS rule, and neither source names it.
