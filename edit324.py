import json, io

P = 'src/content/famous.json'
raw = open(P, encoding='utf-8').read()
d = json.loads(raw)

AHRAM = {
    "title": "Al-Ahram: the names of Beheira's towns and their antiquities",
    "titleAr": "بوابة الأهرام: أسماء مدن البحيرة وأهم آثارها",
    "url": "https://gate.ahram.org.eg/News/5285773.aspx",
}

updates = {
    'famous.nubaria': {
        'noteAr': 'النوبارية، مدينة في البحيرة على أطراف الصحرا الغربية، قامت مع مشروع ري غرب النوبارية',
        'note': "Nubaria is a town in Beheira at the edge of the Western Desert, which grew with the West Nubaria irrigation project",
        'example': 'أرض النوبارية كانت صحرا وبقت مزارع',
        'noteSources': [
            {
                'title': 'Sout Al-Balad: Nubaria, a town named after a modern Egyptian prime minister',
                'titleAr': 'صدى البلد: لكل اسم حكاية.. النوبارية مدينة على اسم رئيس وزراء مصر الحديثة',
                'url': 'https://www.elbalad.news/4043702',
            },
            {
                'title': 'Egyptian Cabinet: the prime minister tours agricultural projects in Beheira',
                'titleAr': 'رئاسة مجلس الوزراء: رئيس الوزراء يتفقد مشروعات للإنتاج الزراعي بمحافظة البحيرة',
                'url': 'https://www.cabinet.gov.eg/News/Details/74831',
            },
        ],
    },
    'famous.itay_el_barud': {
        'noteAr': 'إيتاي البارود، مركز تجاري في البحيرة، وفيه محلج قطن',
        'note': 'Itay El Barud is a commercial center in Beheira with a cotton gin',
        'example': 'القطن بيروح محلج إيتاي البارود',
        'noteSources': [
            {
                'title': 'Beheira Governorate: Itay El Barud district',
                'titleAr': 'محافظة البحيرة: إيتاي البارود',
                'url': 'https://behira.gov.eg/Public/CenterDetails.aspx?id=9',
            },
            {
                'title': 'Al-Gomhuria: cotton delivered to the Itay El Barud gin',
                'titleAr': 'الجمهورية: توريد 33 ألف كيس قطن لمحلج إيتاي البارود',
                'url': 'https://www.gomhuriaonline.com/5070714',
            },
        ],
    },
    'famous.abu_homs': {
        'noteAr': 'أبو حمص، مركز في البحيرة، فيه وقرى مركزه 47 تل أثري، منهم تل كوم تقالة',
        'note': 'Abu Homs is a district in Beheira whose town and villages hold 47 archaeological tells, among them Tell Kom Tqala',
        'example': 'في أبو حمص تلال أثرية كتير',
        'noteSources': [
            dict(AHRAM),
            {
                'title': 'Beheira Governorate: Tell Kom Tqala archaeological site',
                'titleAr': 'محافظة البحيرة: تل كوم تقالة الأثري',
                'url': 'https://behira.gov.eg/Public/AttractionDetails.aspx?id=23',
            },
        ],
    },
    'famous.dilingat': {
        'noteAr': 'الدلنجات، مركز زراعي في البحيرة، اسمها من عرب نزلوا من «دلنجة»، وعدّى عليها عمرو بن العاص في الفتح سنة 20 هـ',
        'note': 'El-Dilingat is a farming district in Beheira; its name comes from Arab settlers from Dilinja, and Amr ibn al-Aas passed through it in the conquest, in 20 AH',
        'example': 'الدلنجات بلد زراعية وفيها تلال أثرية',
        'noteSources': [
            dict(AHRAM),
            {
                'title': 'Beheira Governorate: El-Dilingat district',
                'titleAr': 'محافظة البحيرة: الدلنجات',
                'url': 'https://behira.gov.eg/Public/CenterDetails.aspx?id=7',
            },
        ],
    },
}

for entry in d['dialects']['bhr']:
    if entry['id'] in updates:
        entry.update(updates[entry['id']])

out = json.dumps(d, ensure_ascii=False, indent=2) + '\n'
open(P, 'w', encoding='utf-8').write(out)
print('written', len(out))
