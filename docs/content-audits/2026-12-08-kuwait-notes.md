# Kuwait notes: what carries a claim and what does not

Date: 8 December 2026. Scope: the twenty-one `famous` entries for Kuwait (`kuw`) in `src/content/famous.json`.

The rule is the one set on 7 December: a clause gets a source that actually states it, or it gets cut. No nearby page, no vaguer version of the same claim. A superlative ("the most famous", "the largest", "the best-known") is a claim like any other.

## Cut: flourishes no source states

- `famous.shlonak` said "the best-known greeting in Kuwait". No source was found that ranks greetings, so the note is now the plain gloss: the Kuwaiti way of asking how someone is.
- `famous.wayed` said "the most famous Gulf word". Cut for the same reason; the note now says what the word means and that it works for quantity and emphasis.
- `famous.sij` carried two claims: that it comes from `صدق`, and that it is "a famous 'really?'". The etymology is repeated in user-edited glossaries but nothing authoritative states it, and "famous" ranks nothing. The note is now the gloss.

## Cited: two sources, each stating what it is cited for

- `famous.abraj_al_kuwait`. KUNA (state news agency) states the towers were inaugurated in 1979 and were first built as a water storage project, and calls them a national landmark; the Kuwait Government Online tourism page places them on the Arabian Gulf Road in Sharq and calls them one of Kuwait's most famous landmarks. The old note's "most famous landmark since 1979" is now "one of Kuwait's best-known landmarks", which is what the two pages say.
- `famous.kuwait_grand_mosque`. The old note said "the country's largest mosque". No official page states that ranking, so it is replaced by what the Ministry of Awqaf's own page for the mosque says: it was built to become the most prominent Islamic landmark in Kuwait. KUNA gives the dates (construction began 1979, official opening 1987).
- `famous.chetheh`. The claim that Kuwaiti turns /k/ into "ch" is the one place in this set where a linguistics source was the right kind: the Dialectologia paper on Kuwaiti /k, tʃ/ and al-Qenaie's Durham thesis both describe the affrication. The note now says the K becomes "ch" and that جذي is written with a J.
- `famous.failaka`. The old note promised "Greek ruins and old houses, a short ferry ride away". The ferry claim has no source. UNESCO's tentative-list entry for the island states settlement traces from the 3rd millennium BC and a Hellenistic fortress; the ArScAn (Paris Nanterre) excavation programme describes the Hellenistic establishment and puts the island about 20 km off Kuwait City. The note now says that.
- `famous.jahra`. The 1920 date stays because Kuwait Times states the Red Palace served as a staging point "most notably during the Battle of Jahra in 1920" and that Sheikh Salem sheltered there. KUNA's piece on Jahra and the Red Palace is the second source.

## Left alone, and why

The remaining thirteen Kuwait entries make no claim a reader could repeat and be wrong about: they gloss a word (`شنو`, `ماكو`, `الحين`, `أبي`, `زين`, `يا حلاته`) or describe a district by what is visibly there (`السالمية`, `حولي`, `الأحمدي`, `سوق المباركية`, `الديوانية`, `برج التحرير`, `المچبوس`). Two of those sit closest to the line and are named here so the next pass starts with them rather than rediscovering them:

- `famous.machboos` says Kuwait's "national rice dish". The strongest source found says machboos is "considered by many as the national dish" (American International University Kuwait); a food publisher states it flatly. That is a hedged claim in one source and a weak one in the other, so it is not cited yet and the wording still says "national". It should either find a second authority that states it plainly or be reworded to match the hedge.
- `famous.liberation_tower` says "among the country's tallest". No ranking was found; the next pass should either find one or drop the phrase.

## Still to do for the five remaining dialects

`sud`, `san`, `ade`, `leb`, `jor` have had no pass yet. Sudan's set carries the same shapes as Kuwait's did: "the best-known Sudanese word", "Sudan's number one word of encouragement", "over 200 pyramids", "Sudan's largest city". Those are the first to check.

## Main was red, and why

The full suite on `main` after #211 failed in three places, and this pass fixes them:

- `src/lib/fayedNote.test.ts` and `src/lib/samhanNote.test.ts` still asserted the wording #211 replaced ("city in Ismailia Governorate", "آخر معاقل النمر العربي") and the sources it swapped out. They now assert the current notes and their current sources, and the Fayed test additionally rejects any return of the governorate claim.
- `src/lib/sharedContext.test.ts` compared a citation's URL against the rendered HTML as-is. Any source whose URL carries a query string renders with `&amp;`, so the first such citation (KUNA's article links) broke it. The assertion now compares the escaped form.

Lesson for the next pass: changing a note means grepping `src/lib/*.test.ts` for that entry's wording and URLs in the same commit, not just the content file.
