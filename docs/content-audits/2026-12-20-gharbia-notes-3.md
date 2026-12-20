# Gharbia finished: Qutur and the mawlid sweets sourced, one wrong location cut

Date: 2026-12-20. Scope: the last two `ghr` famous notes without sources, `famous.qutur` and `famous.7alawet_el_moled`. Gharbia now has twelve sourced notes.

## Qutur

The note said "قطور، مدينة في وسط الغربية بين طنطا والمحلة" / "Qutur sits in central Gharbia between Tanta and Mahalla". No source states that position, and the geography is wrong: Qutur is a district in the west of the governorate, not astride the Tanta-Mahalla road. The claim and the example that repeated it ("قطور نص الطريق بين طنطا والمحلة") are cut.

What the sources do state, and what the note now says: Qutur is one of Gharbia's eight districts, with the local unit of Qutur town.

- Al-Ahram daily, "قطور..من الياسمين إلى العشوائيات": "قطور هو أحد مراكز محافظة الغربية الثمانية، يضم الوحدة المحلية لمدينة قطور، و6 وحدات محلية". https://gate.ahram.org.eg/daily/News/203139/29/728031/...
- Elbalad, "الغربية.. رفع أكثر من 300 طن تراكمات مخلفات بمركز ومدينة قطور": the district-and-town phrasing in the governorate's own works. https://www.elbalad.news/6927931

Two independent outlets, neither restating the other. The State Information Service page on Gharbia, cited for several other notes in the governorate, does not mention Qutur at all, and the Gharbia governorate site's Qutur page could not be fetched, so neither is cited here.

## حلاوة المولد

The note said "مولد طنطا من أشهر الموالد في مصر، وحلاوته مشهورة". The first half is already carried by the `moulid_el_badawi` and `tanta` notes with their own sources; the second half had none. The note now states only what the sources say: mawlid sweets are among the customs of visitors to the Badawi mawlid, Tanta is known for them, and visitors buy them from other governorates.

- Youm7, "الحمص والحلاوة.. أشهر عادات زوار منطقة السيد البدوي في الغربية.. تشتهر به مدينة طنطا ويقبل على شرائها الزوار من جميع المحافظات". https://www.youm7.com/story/2025/6/29/.../7036581
- Dar El-Hilal, "من بلد حلاوة المولد.. حكايات زمان عن العروسة والحصان", on Tanta as the home of mawlid sweets. https://darelhilal.com/News/703522.aspx

The superlative in Dar El-Hilal ("تتربع على عرش حلاوة المولد في العالم") is a sweets maker's line in an interview, not the paper's own statement, so the note does not repeat it. No ranking word goes into the note from either source.

## Result

- `ghr` sourced notes: 10 -> 12. Site total: 311 -> 313.
- `src/lib/noteSources.test.ts` title and the ghr block updated to match the new order in `famous.json` (`7alawet_el_moled` sits at index 1, `qutur` at index 19).
- No digits needed converting; both new notes use Latin digits where they carry numbers (300 طن in a source title).
