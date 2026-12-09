import io, sys

p = 'src/content/famous.json'
s = io.open(p, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    n = s.count(old)
    if n != count:
        sys.exit('expected %d occurrences, found %d for: %r' % (count, n, old[:80]))
    s = s.replace(old, new)

def src(title, title_ar, url, indent='        '):
    return ('"noteSources": [\n'
            + indent + '  {\n'
            + indent + '    "title": "%s",\n' % title
            + indent + '    "titleAr": "%s",\n' % title_ar
            + indent + '    "url": "%s"\n' % url
            + indent + '  },\n'
            + indent + '  {\n')

# 1. drop the duplicate "now" entry from the San'ani list
rep('''      {
        "id": "famous.alheen",
        "text": "\u0627\u0644\u062d\u064a\u0646",
        "english": "Now",
        "standard": "\u0627\u0644\u0622\u0646",
        "noteAr": "\u0643\u0644\u0645\u0629 \u0627\u0644\u0648\u0642\u062a \u0627\u0644\u062d\u0627\u0644\u064a",
        "note": "The word for right now",
        "example": "\u0627\u0644\u062d\u064a\u0646 \u0628\u0646\u0631\u0648\u062d \u0627\u0644\u0633\u0648\u0642",
        "concept": "now"
      },
''', '')

# 2. bab al-Yemen
rep('''        "noteAr": "\u0627\u0644\u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u0634\u0647\u064a\u0631\u0629 \u0644\u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0648\u0645\u062f\u062e\u0644 \u0633\u0648\u0642\u0647\u0627 \u0627\u0644\u0642\u062f\u064a\u0645",
        "note": "Bab al-Yaman is the iconic gate of Old Sana'a, a UNESCO World Heritage city, leading into its ancient souq",
        "example": "\u0646\u0645\u0634\u064a \u0645\u0646 \u0628\u0627\u0628 \u0627\u0644\u064a\u0645\u0646 \u0644\u0633\u0648\u0642 \u0627\u0644\u0645\u0644\u062d"
''', '''        "noteAr": "\u0628\u0627\u0628 \u0627\u0644\u064a\u0645\u0646 \u0628\u0648\u0627\u0628\u0629 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0627\u0644\u0645\u0633\u0648\u0651\u0631\u0629\u060c \u0648\u0647\u064a \u0645\u0648\u0642\u0639 \u062a\u0631\u0627\u062b \u0639\u0627\u0644\u0645\u064a\u060c \u0648\u064a\u0641\u062a\u062d \u0639\u0644\u0649 \u0633\u0648\u0642\u0647\u0627 \u0627\u0644\u0642\u062f\u064a\u0645",
        "note": "Bab al-Yaman is the gate into the walled old city of Sana'a, a UNESCO World Heritage site, opening onto its ancient souq",
        "example": "\u0646\u0645\u0634\u064a \u0645\u0646 \u0628\u0627\u0628 \u0627\u0644\u064a\u0645\u0646 \u0644\u0633\u0648\u0642 \u0627\u0644\u0645\u0644\u062d",
        "noteSources": [
          {
            "title": "BBC Travel: Yemen's ancient, soaring skyscraper cities",
            "titleAr": "\u0628\u064a \u0628\u064a \u0633\u064a \u062a\u0631\u0627\u0641\u0644: \u0645\u062f\u0646 \u0627\u0644\u064a\u0645\u0646 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0627\u0644\u0634\u0627\u0647\u0642\u0629",
            "url": "https://www.bbc.com/travel/article/20211004-yemens-ancient-soaring-skyscraper-cities"
          },
          {
            "title": "UNESCO: Old City of Sana'a (World Heritage List 385)",
            "titleAr": "\u0627\u0644\u064a\u0648\u0646\u0633\u0643\u0648: \u0645\u062f\u064a\u0646\u0629 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 (\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062a\u0631\u0627\u062b \u0627\u0644\u0639\u0627\u0644\u0645\u064a 385)",
            "url": "https://whc.unesco.org/en/list/385/"
          }
        ]
''')

# 3. souk al-Milh
rep('''        "noteAr": "\u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0642\u062f\u064a\u0645 \u062c\u0648\u0647 \u0628\u0627\u0628 \u0627\u0644\u064a\u0645\u0646\u060c \u062a\u0644\u0642\u0649 \u0641\u064a\u0647 \u0643\u0644 \u0634\u064a \u0645\u0646 \u0627\u0644\u0628\u0647\u0627\u0631\u0627\u062a \u0644\u0644\u062c\u0645\u0628\u064a\u0629",
        "note": "Souk al-Milh inside Bab al-Yemen is Old Sana'a's great market, from spices to janbiya daggers",
        "example": "\u0633\u0648\u0642 \u0627\u0644\u0645\u0644\u062d \u0623\u0642\u062f\u0645 \u0633\u0648\u0642 \u0641\u064a \u0635\u0646\u0639\u0627\u0621"
''', '''        "noteAr": "\u0633\u0648\u0642 \u0627\u0644\u0645\u0644\u062d \u0647\u0648 \u0627\u0644\u0633\u0648\u0642 \u0627\u0644\u0631\u0626\u064a\u0633\u064a \u0641\u064a \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629\u060c \u064a\u0645\u062a\u062f \u0634\u0645\u0627\u0644\u064b\u0627 \u0645\u0646 \u0628\u0627\u0628 \u0627\u0644\u064a\u0645\u0646 \u0648\u064a\u0628\u064a\u0639 \u0627\u0644\u0628\u0647\u0627\u0631\u0627\u062a \u0648\u0627\u0644\u0628\u0646 \u0648\u0627\u0644\u062e\u0646\u0627\u062c\u0631 \u0627\u0644\u062c\u0646\u0628\u064a\u0629",
        "note": "Souk al-Milh, the Salt Market, is Old Sana'a's main souk, running north from Bab al-Yemen and selling spices, coffee and janbiya daggers",
        "example": "\u0633\u0648\u0642 \u0627\u0644\u0645\u0644\u062d \u0623\u0642\u062f\u0645 \u0633\u0648\u0642 \u0641\u064a \u0635\u0646\u0639\u0627\u0621",
        "noteSources": [
          {
            "title": "EBSCO Research Starters: Sana'a, Yemen",
            "titleAr": "\u0625\u0628\u0633\u0643\u0648: \u0635\u0646\u0639\u0627\u0621\u060c \u0627\u0644\u064a\u0645\u0646",
            "url": "https://www.ebsco.com/research-starters/geography-and-cartography/sanaa-yemen/"
          },
          {
            "title": "AtlasIslamica: Souk Al-Milh",
            "titleAr": "\u0623\u0637\u0644\u0633 \u0625\u0633\u0644\u0627\u0645\u064a\u0643\u0627: \u0633\u0648\u0642 \u0627\u0644\u0645\u0644\u062d",
            "url": "https://atlasislamica.com/souk-al-milh/"
          }
        ]
''')

# 4. Great Mosque: cite only
rep('''        "note": "The Great Mosque of Sana'a is among the oldest mosques in Islam, in the heart of the UNESCO-listed old city",
        "example": "\u0627\u0644\u062c\u0627\u0645\u0639 \u0627\u0644\u0643\u0628\u064a\u0631 \u0641\u064a \u0642\u0644\u0628 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629"
''', '''        "note": "The Great Mosque of Sana'a is among the oldest mosques in Islam, in the heart of the UNESCO-listed old city",
        "example": "\u0627\u0644\u062c\u0627\u0645\u0639 \u0627\u0644\u0643\u0628\u064a\u0631 \u0641\u064a \u0642\u0644\u0628 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629",
        "noteSources": [
          {
            "title": "UNESCO: Old City of Sana'a (World Heritage List 385)",
            "titleAr": "\u0627\u0644\u064a\u0648\u0646\u0633\u0643\u0648: \u0645\u062f\u064a\u0646\u0629 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 (\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062a\u0631\u0627\u062b \u0627\u0644\u0639\u0627\u0644\u0645\u064a 385)",
            "url": "https://whc.unesco.org/en/list/385/"
          },
          {
            "title": "Archnet: Al-Saleh Mosque (calls Sana'a's 7th-century mosque one of the world's oldest)",
            "titleAr": "\u0623\u0631\u0643\u0646\u062a: \u062c\u0627\u0645\u0639 \u0627\u0644\u0635\u0627\u0644\u062d (\u064a\u0635\u0641 \u062c\u0627\u0645\u0639 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0639\u0627\u0626\u062f \u0644\u0644\u0642\u0631\u0646 \u0627\u0644\u0633\u0627\u0628\u0639 \u0628\u0623\u0646\u0647 \u0645\u0646 \u0623\u0642\u062f\u0645 \u0645\u0633\u0627\u062c\u062f \u0627\u0644\u0639\u0627\u0644\u0645)",
            "url": "https://www.archnet.org/sites/7146"
          }
        ]
''')

# 5. Dar al-Hajar
rep('''        "noteAr": "\u062f\u0627\u0631 \u0627\u0644\u062d\u062c\u0631 \u0641\u064a \u0648\u0627\u062f\u064a \u0638\u0647\u0631 \u0642\u0631\u0628 \u0635\u0646\u0639\u0627\u0621\u060c \u0642\u0635\u0631 \u0645\u0628\u0646\u064a \u0641\u0648\u0642 \u0635\u062e\u0631\u0629\u060c \u0645\u0646 \u0623\u0634\u0647\u0631 \u0645\u0639\u0627\u0644\u0645 \u0627\u0644\u064a\u0645\u0646",
        "note": "Dar al-Hajar in Wadi Dhahr near Sana'a is a palace built on a single rock, an icon of Yemen",
        "example": "\u062f\u0627\u0631 \u0627\u0644\u062d\u062c\u0631 \u0628\u0627\u064a\u0646 \u0645\u0646 \u0628\u0639\u064a\u062f \u0641\u0648\u0642 \u0627\u0644\u0635\u062e\u0631\u0629"
''', '''        "noteAr": "\u062f\u0627\u0631 \u0627\u0644\u062d\u062c\u0631 \u0642\u0635\u0631 \u0645\u0646 \u0633\u0628\u0639\u0629 \u0623\u062f\u0648\u0627\u0631 \u0645\u0628\u0646\u064a \u0639\u0644\u0649 \u0635\u062e\u0631\u0629 \u0641\u064a \u0648\u0627\u062f\u064a \u0638\u0647\u0631\u060c \u0639\u0644\u0649 \u0646\u062d\u0648 14 \u0643\u064a\u0644\u0648\u0645\u062a\u0631\u064b\u0627 \u0634\u0645\u0627\u0644 \u063a\u0631\u0628 \u0635\u0646\u0639\u0627\u0621",
        "note": "Dar al-Hajar is a seven-storey palace built on a rock in Wadi Dhahr, about 14 km northwest of Sana'a",
        "example": "\u062f\u0627\u0631 \u0627\u0644\u062d\u062c\u0631 \u0628\u0627\u064a\u0646 \u0645\u0646 \u0628\u0639\u064a\u062f \u0641\u0648\u0642 \u0627\u0644\u0635\u062e\u0631\u0629",
        "noteSources": [
          {
            "title": "UNESCO tentative list: Dar Al Hajar (6872)",
            "titleAr": "\u0627\u0644\u064a\u0648\u0646\u0633\u0643\u0648\u060c \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u062a\u0645\u0647\u064a\u062f\u064a\u0629: \u062f\u0627\u0631 \u0627\u0644\u062d\u062c\u0631 (6872)",
            "url": "https://whc.unesco.org/en/tentativelists/6872/"
          },
          {
            "title": "Yemen Tourism Promotion Board: Wadi Dhahr",
            "titleAr": "\u0645\u062c\u0644\u0633 \u0627\u0644\u062a\u0631\u0648\u064a\u062c \u0627\u0644\u0633\u064a\u0627\u062d\u064a \u0627\u0644\u064a\u0645\u0646\u064a: \u0648\u0627\u062f\u064a \u0638\u0647\u0631",
            "url": "https://yementourism.com/explore-yemen/historical-tourism/117-wadidhahr"
          }
        ]
''')

# 6. Al-Saleh Mosque
rep('''        "noteAr": "\u062c\u0627\u0645\u0639 \u0627\u0644\u0635\u0627\u0644\u062d \u0641\u064a \u0635\u0646\u0639\u0627\u0621\u060c \u0623\u0643\u0628\u0631 \u062c\u0627\u0645\u0639 \u0641\u064a \u0627\u0644\u064a\u0645\u0646\u060c \u0628\u0645\u0622\u0630\u0646\u0647 \u0627\u0644\u0633\u062a",
        "note": "Al-Saleh Mosque in Sana'a is Yemen's largest, with six minarets",
        "example": "\u062c\u0627\u0645\u0639 \u0627\u0644\u0635\u0627\u0644\u062d \u064a\u062a\u0633\u0639 \u0644\u0639\u0634\u0631\u0627\u062a \u0627\u0644\u0622\u0644\u0627\u0641"
''', '''        "noteAr": "\u062c\u0627\u0645\u0639 \u0627\u0644\u0635\u0627\u0644\u062d \u0641\u064a \u0635\u0646\u0639\u0627\u0621\u060c \u0627\u0641\u062a\u064f\u062a\u062d \u0639\u0627\u0645 2008\u060c \u0648\u0644\u0647 \u0633\u062a \u0645\u0622\u0630\u0646 \u064a\u0628\u0644\u063a \u0623\u0637\u0648\u0644\u0647\u0627 100 \u0645\u062a\u0631",
        "note": "Al-Saleh Mosque in Sana'a, opened in 2008, has six minarets, the tallest 100 m",
        "example": "\u062c\u0627\u0645\u0639 \u0627\u0644\u0635\u0627\u0644\u062d \u064a\u062a\u0633\u0639 \u0644\u0639\u0634\u0631\u0627\u062a \u0627\u0644\u0622\u0644\u0627\u0641",
        "noteSources": [
          {
            "title": "Dar Al-Handasah: President Al-Saleh Mosque",
            "titleAr": "\u062f\u0627\u0631 \u0627\u0644\u0647\u0646\u062f\u0633\u0629: \u062c\u0627\u0645\u0639 \u0627\u0644\u0631\u0626\u064a\u0633 \u0627\u0644\u0635\u0627\u0644\u062d",
            "url": "https://dar.com/work/project/president-al-saleh-mosque"
          },
          {
            "title": "The National: mosque a move for a moderate era of Islam",
            "titleAr": "\u0630\u0627 \u0646\u0627\u0634\u0648\u0646\u0627\u0644: \u0645\u0633\u062c\u062f \u0641\u064a \u0639\u0647\u062f \u0627\u0639\u062a\u062f\u0627\u0644 \u0627\u0644\u0625\u0633\u0644\u0627\u0645",
            "url": "https://www.thenationalnews.com/world/mena/mosque-a-move-for-moderate-era-of-islam-1.536345"
          }
        ]
''')

# 7. Jabal Nuqum
rep('''        "noteAr": "\u062c\u0628\u0644 \u0646\u0642\u0645 \u064a\u0637\u0644 \u0639\u0644\u0649 \u0635\u0646\u0639\u0627\u0621 \u0645\u0646 \u0627\u0644\u0634\u0631\u0642\u060c \u0648\u0639\u0644\u064a\u0647 \u0628\u0642\u0627\u064a\u0627 \u0642\u0644\u0639\u0629 \u0642\u062f\u064a\u0645\u0629",
        "note": "Jabal Nuqum overlooks Sana'a from the east and holds the remains of an old fort",
        "example": "\u0645\u0646 \u0646\u0642\u0645 \u062a\u0634\u0648\u0641 \u0635\u0646\u0639\u0627\u0621 \u0643\u0644\u0647\u0627"
''', '''        "noteAr": "\u064a\u0634\u0631\u0641 \u062c\u0628\u0644 \u0646\u0642\u0645 \u0639\u0644\u0649 \u0635\u0646\u0639\u0627\u0621 \u0645\u0646 \u0627\u0644\u0634\u0631\u0642\u060c \u0648\u0642\u062f \u062a\u0636\u0631\u0631\u062a \u0642\u0644\u0639\u0629 \u0627\u0644\u0642\u0634\u0644\u0629 \u0627\u0644\u0639\u062b\u0645\u0627\u0646\u064a\u0629 \u0639\u0644\u0649 \u0642\u0645\u062a\u0647 \u0636\u0631\u0631\u064b\u0627 \u0628\u0627\u0644\u063a\u064b\u0627 \u0628\u063a\u0627\u0631\u0629 \u062c\u0648\u064a\u0629 \u0641\u064a 2025",
        "note": "Jabal Nuqum overlooks Sana'a from the east; the Ottoman-era Qishla fortress on its summit was badly damaged by an air strike in 2025",
        "example": "\u0645\u0646 \u0646\u0642\u0645 \u062a\u0634\u0648\u0641 \u0635\u0646\u0639\u0627\u0621 \u0643\u0644\u0647\u0627",
        "noteSources": [
          {
            "title": "Al Jazeera: the Qishla fortress, a Yemeni monument hit by US strikes",
            "titleAr": "\u0627\u0644\u062c\u0632\u064a\u0631\u0629 \u0646\u062a: \u0642\u0644\u0639\u0629 \u0627\u0644\u0642\u0634\u0644\u0629.. \u0645\u0639\u0644\u0645 \u0623\u062b\u0631\u064a \u064a\u0645\u0646\u064a \u0623\u0635\u0627\u0628\u062a\u0647 \u0627\u0644\u063a\u0627\u0631\u0627\u062a \u0627\u0644\u0623\u0645\u064a\u0631\u0643\u064a\u0629",
            "url": "https://www.aljazeera.net/culture/2025/4/16/%d9%82%d9%84%d8%b9%d8%a9-%d8%a7%d9%84%d9%82%d8%b4%d9%84%d8%a9-%d9%85%d8%b9%d9%84%d9%85-%d8%a3%d8%ab%d8%b1%d9%8a-%d9%8a%d9%85%d9%86%d9%8a-%d8%aa%d8%b7%d9%85%d8%b3%d9%87"
          },
          {
            "title": "T\u00fcrkiye Today: US destroys Ottoman fortress in Yemen",
            "titleAr": "\u062a\u0631\u0643\u064a\u0627 \u062a\u0648\u062f\u0627\u064a: \u062a\u062f\u0645\u064a\u0631 \u062d\u0635\u0646 \u0639\u062b\u0645\u0627\u0646\u064a \u0641\u064a \u0627\u0644\u064a\u0645\u0646",
            "url": "https://www.turkiyetoday.com/culture/us-destroys-ottoman-fortress-in-yemen-sparking-outrage-over-cultural-heritage-loss-142633"
          }
        ]
''')

# 8. National Museum
rep('''        "noteAr": "\u0627\u0644\u0645\u062a\u062d\u0641 \u0627\u0644\u0648\u0637\u0646\u064a \u0641\u064a \u0635\u0646\u0639\u0627\u0621\u060c \u0641\u064a\u0647 \u0643\u0646\u0648\u0632 \u0645\u0645\u0627\u0644\u0643 \u0633\u0628\u0623 \u0648\u062d\u0645\u064a\u0631 \u0648\u0645\u0639\u064a\u0646",
        "note": "The National Museum in Sana'a holds the treasures of the Saba, Himyar and Ma'in kingdoms",
        "example": "\u062a\u0645\u0627\u062b\u064a\u0644 \u0633\u0628\u0623 \u0641\u064a \u0627\u0644\u0645\u062a\u062d\u0641 \u0627\u0644\u0648\u0637\u0646\u064a"
''', '''        "noteAr": "\u0627\u0644\u0645\u062a\u062d\u0641 \u0627\u0644\u0648\u0637\u0646\u064a \u0641\u064a \u0635\u0646\u0639\u0627\u0621\u060c \u062a\u0623\u0633\u0633 \u0639\u0627\u0645 1971\u060c \u0648\u064a\u0636\u0645 \u0622\u062b\u0627\u0631\u064b\u0627 \u0645\u0646 \u0645\u0645\u0627\u0644\u0643 \u0627\u0644\u064a\u0645\u0646 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0648\u0645\u0646\u0647\u0627 \u0645\u0623\u0631\u0628",
        "note": "The National Museum in Sana'a, founded in 1971, holds artifacts from Yemen's ancient kingdoms, Marib among them",
        "example": "\u062a\u0645\u0627\u062b\u064a\u0644 \u0633\u0628\u0623 \u0641\u064a \u0627\u0644\u0645\u062a\u062d\u0641 \u0627\u0644\u0648\u0637\u0646\u064a",
        "noteSources": [
          {
            "title": "Yemen Tourism Promotion Board: National Museum",
            "titleAr": "\u0645\u062c\u0644\u0633 \u0627\u0644\u062a\u0631\u0648\u064a\u062c \u0627\u0644\u0633\u064a\u0627\u062d\u064a \u0627\u0644\u064a\u0645\u0646\u064a: \u0627\u0644\u0645\u062a\u062d\u0641 \u0627\u0644\u0648\u0637\u0646\u064a",
            "url": "https://yementourism.com/explore-yemen/historical-tourism/81-museums/150-national-museum"
          },
          {
            "title": "Yemen Times: a tour of ancient Yemeni artifacts",
            "titleAr": "\u064a\u0645\u0646 \u062a\u0627\u064a\u0645\u0632: \u062c\u0648\u0644\u0629 \u0641\u064a \u0627\u0644\u0622\u062b\u0627\u0631 \u0627\u0644\u064a\u0645\u0646\u064a\u0629 \u0627\u0644\u0642\u062f\u064a\u0645\u0629",
            "url": "https://yementimes.com/a-tour-of-ancient-yemeni-artifacts-archives2006-1011-last-page/"
          }
        ]
''')

# 9. Bab Sha'ub
rep('''        "noteAr": "\u0628\u0627\u0628 \u0634\u0639\u0648\u0628\u060c \u0645\u0646 \u0623\u0628\u0648\u0627\u0628 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0641\u064a \u0627\u0644\u0633\u0648\u0631 \u0627\u0644\u0634\u0645\u0627\u0644\u064a",
        "note": "Bab Sha'ub is one of old Sanaa's gates in the northern wall",
        "example": "\u0628\u0627\u0628 \u0634\u0639\u0648\u0628 \u064a\u0648\u062f\u064a\u0643 \u0639\u0644\u0649 \u0633\u0648\u0642 \u0634\u0639\u0648\u0628"
''', '''        "noteAr": "\u0628\u0627\u0628 \u0634\u0639\u0648\u0628 \u0623\u062d\u062f \u0623\u0628\u0648\u0627\u0628 \u0633\u0648\u0631 \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u0627\u0644\u0633\u0628\u0639\u0629\u060c \u0641\u064a \u062c\u0647\u062a\u0647 \u0627\u0644\u0634\u0645\u0627\u0644\u064a\u0629",
        "note": "Bab Sha'ub is one of the seven gates of old Sana'a's wall, on its northern side",
        "example": "\u0628\u0627\u0628 \u0634\u0639\u0648\u0628 \u064a\u0648\u062f\u064a\u0643 \u0639\u0644\u0649 \u0633\u0648\u0642 \u0634\u0639\u0648\u0628",
        "noteSources": [
          {
            "title": "The Yemen Guide: Bab Shu'ub",
            "titleAr": "\u062f\u0644\u064a\u0644 \u0627\u0644\u064a\u0645\u0646: \u0628\u0627\u0628 \u0634\u0639\u0648\u0628",
            "url": "https://yeguide.com/en/sanaa/bab-shuub"
          },
          {
            "title": "Yemen Times: Old Sana'a has overwhelming charm",
            "titleAr": "\u064a\u0645\u0646 \u062a\u0627\u064a\u0645\u0632: \u0635\u0646\u0639\u0627\u0621 \u0627\u0644\u0642\u062f\u064a\u0645\u0629 \u062a\u0623\u0633\u0631 \u0627\u0644\u0632\u0627\u0626\u0631",
            "url": "https://yementimes.com/its-more-than-just-the-housesold-sanaa-has-overwhelming-charm-archives2004-718-culture/"
          }
        ]
''')

# 10. same flourish in the Aden list
rep('''        "noteAr": "\u0643\u0644\u0645\u0629 \u0627\u0644\u0646\u0641\u064a \u0627\u0644\u064a\u0645\u0646\u064a\u0629 \u0627\u0644\u0645\u0634\u0647\u0648\u0631\u0629",
        "note": "The famous Yemeni 'there isn't'",''', '''        "noteAr": "\u00ab\u0645\u0627 \u0628\u0634\u00bb \u064a\u0639\u0646\u064a \u00ab\u0645\u0627 \u0641\u064a\u00bb\u060c \u0648\u0647\u064a \u0646\u0641\u064a \u00ab\u0628\u0634\u00bb \u0627\u0644\u062a\u064a \u062a\u0639\u0646\u064a \u00ab\u064a\u0648\u062c\u062f\u00bb",
        "note": "'Ma bish' means 'there isn't', the negation of 'bish', 'there is'",''')

io.open(p, 'w', encoding='utf-8').write(s)
print('ok')
