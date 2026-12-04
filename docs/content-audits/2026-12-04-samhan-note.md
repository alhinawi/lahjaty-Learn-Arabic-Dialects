# Jabal Samhan note sources

Reviewed December 4, 2026. Adds the two citations behind the existing Dhofar context note for `famous.jabal_samhan`. The note text, headword, English meaning and example are unchanged.

## What the note claims

- Arabic: "جبل سمحان، أعلى جبال ظفار، ومن آخر معاقل النمر العربي"
- English: "Jabal Samhan is Dhofar's highest mountain and a last refuge of the Arabian leopard"

Two claims, so two sources, matching the existing two-per-note convention.

## Source mapping

- Highest point in Dhofar: Oman News Agency report carried by Al-Roya on July 1, 2025, on the Environment Authority's "metal compass" project. The project's stated purpose is to document the highest elevation above sea level in Dhofar Governorate, and the marker was installed at the Moden summit in Jabal Samhan, inside Jabal Samhan Nature Reserve. The same report gives the summit as 1,757.6 m.
- Arabian leopard: IUCN SSC Cat Specialist Group account of the Arabian leopard in Oman. Its photograph caption describes Jebel Samhan Nature Reserve in the Dhofar range as one of the few remaining strongholds for the Arabian leopard.

## What the entry deliberately does not say

No elevation figure is added to the note. Published heights for Jabal Samhan conflict: the 2025 survey figure of 1,757.6 m at Moden summit, 1,812 m in Arabic Wikipedia, 1,821 m from SRTM data on Peakbagger, and 2,100 m in Omani tourism copy. The same 2025 report also calls the summit the second-highest peak in Oman, which does not fit Oman's known high points and looks like a reporting error. The note therefore keeps the ranking claim that the official survey supports, "highest in Dhofar", and asserts no number.

## Implementation

Metadata only. `noteSources` is optional and already validated: bilingual note and labels required, HTTPS only, no credentials, no duplicate canonical URL per note. The disclosure renders on famous cards, concept pages and the daily phrase, collapsed by default, with scope text saying the sources support the note only.

`src/lib/noteSources.test.ts` pinned the sourced-note list and is updated from twelve to thirteen entries, adding `dho/famous.jabal_samhan` after `dho/famous.ubar`. A new `src/lib/samhanNote.test.ts` holds the headword, note wording, example and the two source hostnames.

## QA

- 209 tests across 53 files pass (208 across 52 before this change).
- ESLint, TypeScript and content validation pass: 45 dialects, 23 situations, 650 phrases, 935 famous phrases, 557 dictionary words, unchanged counts.
- Static export passes at 5,638 files, under the 15,000-file safety budget. OG image inputs are unchanged, so existing images are reused.

## Limits

This supports the context note only. It does not verify pronunciation, the example sentence, or the dialect placement of the entry, and it does not establish native-speaker review. No audio, no new entries, no hosting change.
