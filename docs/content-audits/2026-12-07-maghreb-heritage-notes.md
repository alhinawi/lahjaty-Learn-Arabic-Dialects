# Maghreb heritage note sources

Reviewed December 7, 2026. Adds the two citations behind three Maghreb context notes: `tun/famous.sousse`, `alg/famous.casbah_algiers` and `alg/famous.tipaza`. Two notes were reworded where the claim did not match what the sources say.

## Source mapping

Each note carries the UNESCO inscription record plus the national body that manages the site.

- Sousse: UNESCO listing 498, "Medina of Sousse", which describes the medina with its kasbah, ramparts, Great Mosque, Bu Ftata Mosque and ribat as one inscribed property; and the Institut National du Patrimoine page listing Tunisia's World Heritage sites, where the Medina of Sousse is the sixth entry.
- Casbah of Algiers: UNESCO listing 565, a unique kind of medina with the remains of the citadel, old mosques and Ottoman-style palaces; and the Algerian Ministry of Culture and Arts page for the Casbah, which describes it as a medina with citadel remains, old mosques and Ottoman palaces.
- Tipaza: UNESCO listing 193, an ancient Punic trading post conquered by Rome, with Phoenician, Roman, palaeochristian and Byzantine ruins; and the Ministry's page for the Tipasa site, which gives the same sequence.

## Wording changed

- Sousse said "ورباطها القديم مسجل في اليونسكو" / "whose old ribat is UNESCO-listed". The inscribed property is the medina; the ribat is one monument inside it. The note now says "ومدينتها العتيقة مسجلة في اليونسكو" / "whose old medina is UNESCO-listed".
- The Casbah note said it is "تراث عالمي ورمز الثورة" / "a UNESCO site and a symbol of the revolution". Neither source covers the revolution clause, so it is gone and the note now names the old mosques and Ottoman palaces the sources describe. The revolution history can come back with its own citation.
- Tipaza was called a Roman town. Both sources put a Punic trading post first and Rome after, so the note now says it has Phoenician and Roman remains.

## Unresolved lead

`mar/famous.essaouira` says "وميناؤها الأزرق مسجل في اليونسكو" / "its blue harbor is UNESCO-listed". The inscribed property is the medina of Essaouira, formerly Mogador, not the harbor. UNESCO listing 753 supports the medina, but no Moroccan official page found in this pass states the inscription: the ministry's ticketing pages cover individual monuments, and the national tourism page for the medina does not mention the listing. The wording stays until a second source for the medina's inscription turns up.

## Implementation

Metadata only, using the existing optional `noteSources` field. `src/lib/noteSources.test.ts` pins the sourced-note list and moves from seventeen to twenty entries, adding the three in dialect order.

## Limits

These sources support the context notes only. They do not verify pronunciation, the examples or dialect placement, and they are not native-speaker review. No audio, no new entries, no hosting change.
