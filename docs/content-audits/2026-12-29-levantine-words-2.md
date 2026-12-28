# Levantine word notes, batch 2 (Damascus + Lebanon)

Date: 2026-12-29
Scope: seven `famous` cards whose note had no source. Each note was rewritten to say only what the cited page states, or to state its origin with the lexicon cited.

## Rules applied
- A clause gets a source that states it, or it goes. No nearby pages, no vaguer rewording.
- A word and its meaning need one documented source, with `singleSourceReason` spelled out. Two sources only where the card carries a number or a historical/geographic claim.
- A close classical/origin statement is kept and written as an origin, with the lexicon cited.

## Cards

### dam `famous.shu` — شو؟
- Old note: «أشهر كلمة شامية، وبتدخل في كل سؤال» (unsourced superlative).
- New note: «منحوتة من «أي شيء بودّك»؛ والنحت ده من أبرز سمات الشامي».
- Source: رابطة أدباء الشام، «قواعد اللهجة الشامية» — «فمن النحت قولهم: (شُو بدَّكْ) والأصل (أي شيء بودّك)»، والقسم كله بعنوان «النحت: يُكثر أهل دمشق من استخدام النحت في كلامهم».

### dam `famous.ya_reit` — يا ريت
- Old note: «أمنية بسيطة بنبرة حلوة» (tone claim, no source).
- New note: «صيغة التمنّي الشامية، وأصلها «يا ليت» بإبدال الراء من اللام».
- Source: same article — «وفي التمني (يا ريت) أي (يا ليت) وقد وردت في سورة يس ... وإبدال الراء من اللام غير شائع في اللهجات العربية التي نعرفها».

### dam `famous.mnee7` — منيح
- Old note: «كلمة المدح الشامية الأشهر» (unsourced superlative).
- New note: «أصلها «مْليح» بإبدال اللام نوناً، وبتعني «جيّد»».
- Sources (two, different publishers):
  1. رابطة أدباء الشام — «التعاقب بين اللام والنون مثال: منيح لمْلِيح».
  2. Lebanese Arabic Institute, «How are you?» — «mnīH / مْنيح» = good.

### dam `famous.hek` — هيك
- Old note: «بتشرح بيها أو تقفل بيها الكلام».
- New note: «مختصرة من «هكذا»، و«هيك لكان» بتقفل الكلام بمعنى «هكذا إذن»».
- Source: same article — «و(هيك) أي هكذا» في باب النقصان، و«(هيك لكان) أي (هكذا إذن)».

### leb `famous.kifak` — كيفك؟
- Old note: «أشهر سؤال لبناني، وللبنت «كيفكِ»».
- New note: «السؤال المعتاد في لبنان عن الحال، وأحياناً بيقوم مقام التحية؛ وللمؤنث «كيفِك»».
- Source: Lebanese Arabic Institute, «How are you?» — «This is the standard question which Lebanese use to inquire into each other's well-being. Sometimes it is even used in lieu of a greeting.» والجدول فيه «kīfik? | كيفِك؟».

### leb `famous.hi_kifak_ca_va` — هاي، كيفك، سا ڤا؟
- Old note: «أشهر تحية بثلاث لغات، والناس بتهزّر بيها على اللبنانيين بحبّ» (the teasing clause has no source).
- New note: «تحية لبنانية بثلاث لغات: هاي، كيفك، ça va؛ والمصدر بيسميها «التحية اللبنانية الثلاثية» اللي بتتزين بيها تيشيرتات التذكار».
- Source: same page — «Undoubtedly the most famous example of the "answering your own question" phenomenon is in that quintessential trilingual Lebanese greeting which adorns many a souvenir T-shirt» وجدولها: «hāy, kīfak, ça va? | هاي، كيفَك، سا فا؟».

### leb `famous.walaw` — ولو!
- Old note: «ردّ على الشكر، أو استغراب خفيف».
- New note: «ردّ على الشكر معناه «شو بتشكرني؟ طبعاً بعملها لك»، وأصله تعجّب».
- Source: Lebanese Arabic Institute, «Thank You / You're Welcome» — «Sometimes people will respond to thanks with "walaw!" ... an interjection which expresses surprise. In this context it means something like: "Why are you thanking me? Of course I would do this for you."».

## Count
Sourced notes 488 → 495. `src/lib/noteSources.test.ts` title updated to "four hundred and ninety-five" and the two dialect blocks now list the new cards in `famous.json` order.

## Left alone
The other unsourced notes in dam and leb (يا ريت done; still: يعني، تكرم عينك، يا زلمة، كتير، يا عمري، ما في مشكلة، الياسمين الدمشقي، شارع الحمراء / يلّا باي، شو، يا عيني، يا خيي، معليش، بتحكي عربي، ضلّ برا) keep their notes for now; they need a publisher statement or a close origin before they can be cited, and cutting without that search would be premature.
