# Damietta (`dmt`) finish and Kafr El-Sheikh (`kfs`) start: New Damietta, El-Zarqa, Bila

Date: 2026-12-22. Scope: the last two `dmt` place cards and the first `kfs` one. `dmt` now has fifteen sourced notes; `kfs` twelve.

The rest of what is left unsourced in both dialects is usage notes (how a word is used, where a form comes from). Under the standing rule they stay as they are.

## What was sourced

**دمياط الجديدة (`famous.new_damietta`).** The card said the city sits on the Mediterranean "near Ras El-Bar". Neither source places it relative to Ras El-Bar, so that is cut. What both state is kept.
- New Urban Communities Authority (the body that runs the new cities): the city was created by Prime Ministerial decree 546 of 1980, lies on the Mediterranean coast with a 9 km shoreline, and is about 4.5 km from Damietta port. https://lands.nuca.gov.eg/ar/ViewCity.aspx?ID=006
- Sout Al-Balad: created by decree 546 of 1980, on the Mediterranean coast north of the current Damietta governorate, 4.5 km from Damietta port. https://www.elbalad.news/4130262

The example was replaced with one that repeats only the sourced distance.

**الزرقا (`famous.el_zarqa`).** The card said only "a city in southern Damietta", which is what the sources support, so it stands as it is.
- State Information Service's Damietta page: the governorate has five districts — Damietta, Faraskur, Kafr Saad, El-Zarqa and Kafr El-Bateekh — and ten cities including El-Zarqa. https://www.sis.gov.eg/Story/233694/محافظة-دمياط?lang=ar
- Sout Al-Balad: El-Zarqa is a city of Damietta governorate located in the south. https://www.elbalad.news/4019412

Sout Al-Balad also gives 1975 and 1978 as the years it became a city and then a district, but SIS does not state those years, so the card carries no dates.

**بيلا (`famous.bila`).** The card said only "a city and district in Kafr El-Sheikh". Both halves are documented, and the name's history is added from the one source that gives it.
- Sout Al-Balad: Bila is in the far north of Egypt, belongs to Kafr El-Sheikh, and is the capital of Bila district; it was "Bilaq" in Pharaonic times, "Bilas" under the Ptolemies, and settled as Bila; it has been known for fesikh and salted fish for over a century. https://www.elbalad.news/3977195
- Youm7: reporting on the head of "the Bila district and city" in Kafr El-Sheikh. https://www.youm7.com/story/2026/7/6/.../7473170

The "over a hundred years" figure is Sout Al-Balad's alone, so the card does not carry it; the example keeps the fesikh reputation, which that source states.

## Result

- `dmt` sourced notes: 13 -> 15, and its place cards are finished. `kfs` 11 -> 12. Site total: 333 -> 336.
- `src/lib/noteSources.test.ts` title and the `dmt` and `kfs` blocks updated to `famous.json` order.
- Cut in this pass: New Damietta's "near Ras El-Bar", and the 1975/1978 and "over 100 years" figures, each stated by only one source.
- Next: the rest of the Kafr El-Sheikh city cards (`mutubas`, `qallin`, `el_riyad_kfs`). The governorate's own city pages time out on a plain fetch, so they need the browser to render.
