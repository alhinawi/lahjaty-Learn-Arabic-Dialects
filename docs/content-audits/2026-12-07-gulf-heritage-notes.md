# Gulf heritage note sources

Reviewed December 7, 2026. Adds the two citations behind three existing Gulf context notes: `qat/famous.zubarah`, `bah/famous.bahrain_fort` and `bah/famous.muharraq`. Headwords, English meanings and examples are unchanged. One Arabic and English note was reworded, explained below.

## What the notes claim

- Al Zubarah (qat): an old pearling and trading town whose archaeological site is a UNESCO World Heritage site.
- Bahrain Fort (bah): the Dilmun archaeological site near Manama, a UNESCO World Heritage site.
- Muharraq (bah): Bahrain's old city, with its Pearling Path inscribed by UNESCO.

## Source mapping

Each note carries two independent sources: the inscription record and the national authority that manages the site.

- Al Zubarah: UNESCO listing 1402, which describes the walled coastal town as a pearling and trading centre of the late 18th and early 19th centuries; and Qatar Museums' Al Zubarah page, which gives the 2013 inscription and calls the site the country's largest heritage site.
- Bahrain Fort: UNESCO listing 1192, which identifies Qal'at al-Bahrain as the ancient harbour and capital of Dilmun on a tell occupied from about 2300 BC; and the Bahrain Authority for Culture and Antiquities page for the site and its museum, which records the 2007 inscription and the fort's place in the site.
- Muharraq: UNESCO listing 1364, "Pearling, Testimony of an Island Economy", seventeen buildings in Muharraq City with the offshore oyster beds and Qal'at Bu Mahir; and the Authority's Pearling Path project page, which records the 2012 inscription and the roughly 3 km path from Bu Maher Fort to Siyadi House.

## Wording changed

The Al Zubarah note said "قلعتها مسجلة في اليونسكو" / "whose fort is UNESCO-listed". Neither source inscribes the fort: the inscription covers the archaeological site, and the fort is the modern landmark and visitor entrance at its edge. The note now says "موقعها الأثري مسجل في اليونسكو" / "its archaeological site is a UNESCO World Heritage site", which both sources state directly.

## Bahla ranking removed

The first version of this note recorded `oma/famous.bahla_fort` as an unresolved lead: it said "أكبر قلعة طينية في عمان" / "Oman's largest mud-brick fort", and UNESCO 433 describes the fort as immense, with walls and towers of unbaked brick on stone foundations, without any size ranking. A superlative with no source behind it is a claim, so the wording is now the part the sources support:

- Arabic: "قلعة بهلا، قلعة ضخمة من الطوب اللبن على أساسات حجرية، مساحتها نحو 9,822 مترًا مربعًا، ومسجلة في اليونسكو"
- English: "Bahla Fort is a vast fort of unbaked brick on stone foundations, covering about 9,822 square metres, and a UNESCO World Heritage site"

Sources: UNESCO listing 433 for the material, the stone foundations and the inscription; and Experience Oman, the national tourism site, for the 9,822 m² footprint, the mud-brick architecture and the 1987 inscription, which it calls the first Omani site on the list. No ranking is asserted anywhere in the entry now.

## Implementation

Metadata only, using the existing optional `noteSources` field: bilingual note and labels required, HTTPS only, no credentials, no duplicate URL per note. The disclosure renders collapsed on famous cards, concept pages and the daily phrase, with scope text saying the sources support the note only.

`src/lib/noteSources.test.ts` pins the sourced-note list and is updated from thirteen to seventeen entries, adding `qat/famous.zubarah`, `bah/famous.bahrain_fort`, `bah/famous.muharraq` and `oma/famous.bahla_fort` in dialect order.

The Bahrain Authority URL for the Pearling Path project contains literal commas, which the site serves fine but which a query-string splitter can break, so the citation uses the percent-encoded form `Name%2C14932%2Cen.php`.

## Limits

These sources support the context notes only. They do not verify pronunciation, the example sentences, or the dialect placement of the entries, and they are not native-speaker review. No audio, no new entries, no hosting change.
