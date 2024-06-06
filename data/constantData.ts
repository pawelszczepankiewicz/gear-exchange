const materialTypes = [
  {
    name: 'akacja',
    label: {
      en: 'Acacia',
      pl: 'Akacja',
    },
  },
  {
    name: 'alder',
    label: {
      en: 'Alder',
      pl: 'Olcha',
    },
  },
  {
    name: 'ash',
    label: {
      en: 'Ash',
      pl: 'Jesion',
    },
  },
  {
    name: 'basswood',
    label: {
      en: 'Basswood',
      pl: 'Lipa',
    },
  },
  {
    name: 'bubinga',
    label: {
      en: 'Bubinga',
      pl: 'Bubinga',
    },
  },
  {
    name: 'cedar',
    label: {
      en: 'Cedar',
      pl: 'Cedr',
    },
  },
  {
    name: 'cherry',
    label: {
      en: 'Cherry',
      pl: 'Wiśnia',
    },
  },
  {
    name: 'cocobolo',
    label: {
      en: 'Cocobolo',
      pl: 'Cocobolo',
    },
  },
  {
    name: 'cypress',
    label: {
      en: 'Cypress',
      pl: 'Cypres',
    },
  },
  {
    name: 'ebony',
    label: {
      en: 'Ebony',
      pl: 'Heban',
    },
  },
  {
    name: 'fir',
    label: {
      en: 'Fir',
      pl: 'Jodła',
    },
  },
  {
    name: 'jatoba',
    label: {
      en: 'Jatoba',
      pl: 'Jatoba',
    },
  },
  {
    name: 'koa',
    label: {
      en: 'Koa',
      pl: 'Koa',
    },
  },
  {
    name: 'laurel',
    label: {
      en: 'Laurel',
      pl: 'Laurowe',
    },
  },
  {
    name: 'mahogany',
    label: {
      en: 'Mahogany',
      pl: 'Mahoń',
    },
  },
  {
    name: 'maple',
    label: {
      en: 'Maple',
      pl: 'Klon',
    },
  },
  {
    name: 'composite',
    label: {
      en: 'Composite',
      pl: 'Kompozyt',
    },
  },
  {
    name: 'meranti',
    label: {
      en: 'Meranti',
      pl: 'Meranti',
    },
  },
  {
    name: 'metal',
    label: {
      en: 'Metal',
      pl: 'Metal',
    },
  },
  {
    name: 'nato',
    label: {
      en: 'Nato',
      pl: 'Nato',
    },
  },
  {
    name: 'okoume',
    label: {
      en: 'Okoume',
      pl: 'Okoume',
    },
  },
  {
    name: 'ovangkol',
    label: {
      en: 'Ovangkol',
      pl: 'Ovangkol',
    },
  },
  {
    name: 'padouk',
    label: {
      en: 'Padouk',
      pl: 'Padouk',
    },
  },
  {
    name: 'palisander',
    label: {
      en: 'Rosewood',
      pl: 'Palisander',
    },
  },
  {
    name: 'pine',
    label: {
      en: 'Pine',
      pl: 'Sosna',
    },
  },
  {
    name: 'poplar',
    label: {
      en: 'Poplar',
      pl: 'Topola',
    },
  },
  {
    name: 'pauFerro',
    label: {
      en: 'Pau Ferro',
      pl: 'Pau Ferro',
    },
  },
  {
    name: 'plastic',
    label: {
      en: 'Plastic',
      pl: 'Tworzywo sztuczne',
    },
  },
  {
    name: 'redwood',
    label: {
      en: 'Redwood',
      pl: 'Sekwoja',
    },
  },
  {
    name: 'plywood',
    label: {
      en: 'Plywood',
      pl: 'Sklejka',
    },
  },
  {
    name: 'richlite',
    label: {
      en: 'Richlite',
      pl: 'Richlite',
    },
  },
  {
    name: 'rosewood',
    label: {
      en: 'Rosewood',
      pl: 'Palisander',
    },
  },
  {
    name: 'spruce',
    label: {
      en: 'Spruce',
      pl: 'Świerk',
    },
  },
  {
    name: 'sapele',
    label: {
      en: 'Sapele',
      pl: 'Sapele',
    },
  },
  {
    name: 'teak',
    label: {
      en: 'Teak',
      pl: 'Tek',
    },
  },
  {
    name: 'walnut',
    label: {
      en: 'Walnut',
      pl: 'Orzech',
    },
  },
  {
    name: 'zebrawood',
    label: {
      en: 'Zebrawood',
      pl: 'Zebrawood',
    },
  },
  {
    name: 'carbon',
    label: {
      en: 'Carbon Fiber',
      pl: 'Włókno węglowe',
    },
  },
  {
    name: 'other',
    label: {
      en: 'Not specified / Other',
      pl: 'Nie podano / Inne',
    },
  },
];

export const filtersConstantData = [
  {
    parentCategory: 'root',
    label: {
      en: 'Guitar type',
      pl: 'Typ gitary',
    },
    description: {
      en: 'Category defining the type of guitar, for example, electric, acoustic, classical, etc. The type of guitar is crucial for understanding its function and characteristics. For instance, electric guitars require an amplifier, while acoustic or classical guitars are amplified using microphones.',
      pl: 'Kategoria określająca rodzaj gitary, na przykład elektryczna, akustyczna, klasyczna itp. Rodzaj gitary jest kluczowy dla zrozumienia jej funkcji i charakterystyk. Na przykład, gitary elektryczne wymagają wzmacniacza, podczas gdy gitary akustyczne czy klasyczne nagłaśnia się za pomocą mikrofinów.',
    },
    sortOrder: 1,
    name: 'guitarType',
    options: [
      {
        name: 'electric',
        label: {
          en: 'Electric',
          pl: 'Elektryczna',
        },
      },
      {
        name: 'acoustic',
        label: {
          en: 'Acoustic',
          pl: 'Akustyczna',
        },
      },
      {
        name: 'acusticElectric',
        label: {
          en: 'Acoustic-Electric',
          pl: 'Elektro-akustyczna',
        },
      },
      {
        name: 'classic',
        label: {
          en: 'Classical',
          pl: 'Klasyczna',
        },
      },
      {
        name: 'electricClassic',
        label: {
          en: 'Electric-Classical',
          pl: 'Elektro-klasyczna',
        },
      },
      {
        name: 'bass',
        label: {
          en: 'Electric Bass',
          pl: 'Basowa elektryczna',
        },
      },
      {
        name: 'acusticBass',
        label: {
          en: 'Acoustic Bass',
          pl: 'Basowa akustyczna',
        },
      },
      {
        name: 'acusticElectricBass',
        label: {
          en: 'Acoustic-Electric Bass',
          pl: 'Basowa elektro-akustyczna',
        },
      },
      {
        name: 'baritoneElectric',
        label: {
          en: 'Baritone Electric',
          pl: 'Barytonowa',
        },
      },
      {
        name: 'baritoneAcustic',
        label: {
          en: 'Baritone Acoustic',
          pl: 'Barytonowa akustyczna',
        },
      },
      {
        name: 'ukulele',
        label: {
          en: 'Ukulele',
          pl: 'Ukulele',
        },
      },
      {
        name: 'banjo',
        label: {
          en: 'Banjo',
          pl: 'Bandżo',
        },
      },
      {
        name: 'mandolin',
        label: {
          en: 'Mandolin',
          pl: 'Mandolina',
        },
      },
      {
        name: 'hawaiian',
        label: {
          en: 'Hawaiian',
          pl: 'Hawajska',
        },
      },
      {
        name: 'resophonic',
        label: {
          en: 'Resophonic',
          pl: 'Rezofoniczna',
        },
      },
      {
        name: 'lapsteel',
        label: {
          en: 'Lapsteel',
          pl: 'Lapsteel',
        },
      },
      {
        name: 'digital',
        label: {
          en: 'MIDI / Digital',
          pl: 'MIDI / Digital',
        },
      },
      {
        name: 'other',
        label: {
          en: 'Not specified / Other',
          pl: 'Nie podano / Inne',
        },
      },
    ],
  },
  {
    name: 'manufacturer',
    description: {
      en: 'The manufacturer or brand that produced the guitar. Different companies have different production styles and reputations, which can affect the quality of craftsmanship.',
      pl: 'Producent lub marka, która wyprodukowała daną gitarę. Różne firmy mają różne style produkcji i reputacje, co może mieć wpływ na jakość wykonania.',
    },
    options: [
      {
        name: 'bcrich',
        label: {
          en: 'B.C. Rich',
          pl: 'B.C. Rich',
        },
      },
      {
        name: 'bg',
        label: {
          en: 'B&G',
          pl: 'B&G',
        },
      },
      {
        name: 'behringer',
        label: {
          en: 'Behringer',
          pl: 'Behringer',
        },
      },
      {
        name: 'boss',
        label: {
          en: 'Boss',
          pl: 'Boss',
        },
      },
      {
        name: 'brummer',
        label: {
          en: 'Brümmer',
          pl: 'Brümmer',
        },
      },
      {
        name: 'caparisonguitars',
        label: {
          en: 'Caparison Guitars',
          pl: 'Caparison Guitars',
        },
      },
      {
        name: 'chapman',
        label: {
          en: 'Chapman',
          pl: 'Chapman',
        },
      },
      {
        name: 'charvel',
        label: {
          en: 'Charvel',
          pl: 'Charvel',
        },
      },
      {
        name: 'coleclark',
        label: {
          en: 'Cole Clark',
          pl: 'Cole Clark',
        },
      },
      {
        name: 'cort',
        label: {
          en: 'Cort',
          pl: 'Cort',
        },
      },
      {
        name: 'dangelico',
        label: {
          en: "D'Angelico",
          pl: "D'Angelico",
        },
      },
      {
        name: 'danelectro',
        label: {
          en: 'Danelectro',
          pl: 'Danelectro',
        },
      },
      {
        name: 'dean',
        label: {
          en: 'Dean',
          pl: 'Dean',
        },
      },
      {
        name: 'defil',
        label: {
          en: 'Defil',
          pl: 'Defil',
        },
      },
      {
        name: 'duesenberg',
        label: {
          en: 'Duesenberg',
          pl: 'Duesenberg',
        },
      },
      {
        name: 'eastman',
        label: {
          en: 'Eastman',
          pl: 'Eastman',
        },
      },
      {
        name: 'epiphone',
        label: {
          en: 'Epiphone',
          pl: 'Epiphone',
        },
      },
      {
        name: 'evh',
        label: {
          en: 'EVH',
          pl: 'EVH',
        },
      },
      {
        name: 'esp',
        label: {
          en: 'ESP',
          pl: 'ESP',
        },
      },
      {
        name: 'fender',
        label: {
          en: 'Fender',
          pl: 'Fender',
        },
      },
      {
        name: 'fgn',
        label: {
          en: 'FGN',
          pl: 'FGN',
        },
      },
      {
        name: 'flamma',
        label: {
          en: 'Flamma',
          pl: 'Flamma',
        },
      },
      {
        name: 'framus',
        label: {
          en: 'Framus',
          pl: 'Framus',
        },
      },
      {
        name: 'friedman',
        label: {
          en: 'Friedman',
          pl: 'Friedman',
        },
      },
      {
        name: 'gibson',
        label: {
          en: 'Gibson',
          pl: 'Gibson',
        },
      },
      {
        name: 'gl',
        label: {
          en: 'G&L',
          pl: 'G&L',
        },
      },
      {
        name: 'godin',
        label: {
          en: 'Godin',
          pl: 'Godin',
        },
      },
      {
        name: 'goldtone',
        label: {
          en: 'Gold Tone',
          pl: 'Gold Tone',
        },
      },
      {
        name: 'gretsch',
        label: {
          en: 'Gretsch',
          pl: 'Gretsch',
        },
      },
      {
        name: 'gewa',
        label: {
          en: 'Gewa',
          pl: 'Gewa',
        },
      },
      {
        name: 'hangstrom',
        label: {
          en: 'Hangstrom',
          pl: 'Hangstrom',
        },
      },
      {
        name: 'hamaril',
        label: {
          en: 'Hamaril',
          pl: 'Hamaril',
        },
      },
      {
        name: 'harmony',
        label: {
          en: 'Harmony',
          pl: 'Harmony',
        },
      },
      {
        name: 'harleybenton',
        label: {
          en: 'Harley Benton',
          pl: 'Harley Benton',
        },
      },
      {
        name: 'heritage',
        label: {
          en: 'Heritage',
          pl: 'Heritage',
        },
      },
      {
        name: 'hofner',
        label: {
          en: 'Höfner',
          pl: 'Höfner',
        },
      },
      {
        name: 'ibanez',
        label: {
          en: 'Ibanez',
          pl: 'Ibanez',
        },
      },
      {
        name: 'jackson',
        label: {
          en: 'Jackson',
          pl: 'Jackson',
        },
      },
      {
        name: 'journey',
        label: {
          en: 'Journey',
          pl: 'Journey',
        },
      },
      {
        name: 'kramer',
        label: {
          en: 'Kramer',
          pl: 'Kramer',
        },
      },
      {
        name: 'ltd',
        label: {
          en: 'LTD',
          pl: 'LTD',
        },
      },
      {
        name: 'larycarlton',
        label: {
          en: 'Larry Carlton',
          pl: 'Larry Carlton',
        },
      },
      {
        name: 'lakland',
        label: {
          en: 'Lakland',
          pl: 'Lakland',
        },
      },
      {
        name: 'legator',
        label: {
          en: 'Legator',
          pl: 'Legator',
        },
      },
      {
        name: 'larrivee',
        label: {
          en: 'Larrivee',
          pl: 'Larrivee',
        },
      },
      {
        name: 'loogguitars',
        label: {
          en: 'Loog Guitars',
          pl: 'Loog Guitars',
        },
      },
      {
        name: 'lerxst',
        label: {
          en: 'Lerxst',
          pl: 'Lerxst',
        },
      },
      {
        name: 'lsl',
        label: {
          en: 'LSL',
          pl: 'LSL',
        },
      },
      {
        name: 'maybach',
        label: {
          en: 'Maybach',
          pl: 'Maybach',
        },
      },
      {
        name: 'mayones',
        label: {
          en: 'Mayones',
          pl: 'Mayones',
        },
      },
      {
        name: 'meinl',
        label: {
          en: 'Meinl',
          pl: 'Meinl',
        },
      },
      {
        name: 'milenium',
        label: {
          en: 'Milenium',
          pl: 'Milenium',
        },
      },
      {
        name: 'musicman',
        label: {
          en: 'Music Man',
          pl: 'Music Man',
        },
      },
      {
        name: 'mooer',
        label: {
          en: 'Mooer',
          pl: 'Mooer',
        },
      },
      {
        name: 'ortega',
        label: {
          en: 'Ortega',
          pl: 'Ortega',
        },
      },
      {
        name: 'peavey',
        label: {
          en: 'Peavey',
          pl: 'Peavey',
        },
      },
      {
        name: 'prs',
        label: {
          en: 'PRS',
          pl: 'PRS',
        },
      },
      {
        name: 'rickenbacker',
        label: {
          en: 'Rickenbacker',
          pl: 'Rickenbacker',
        },
      },
      {
        name: 'reverend',
        label: {
          en: 'Reverend',
          pl: 'Reverend',
        },
      },
      {
        name: 'samick',
        label: {
          en: 'Samick',
          pl: 'Samick',
        },
      },
      {
        name: 'schecter',
        label: {
          en: 'Schecter',
          pl: 'Schecter',
        },
      },
      {
        name: 'sennheiser',
        label: {
          en: 'Sennheiser',
          pl: 'Sennheiser',
        },
      },
      {
        name: 'sire',
        label: {
          en: 'Sire',
          pl: 'Sire',
        },
      },
      {
        name: 'solar',
        label: {
          en: 'Solar',
          pl: 'Solar',
        },
      },
      {
        name: 'sonor',
        label: {
          en: 'Sonor',
          pl: 'Sonor',
        },
      },
      {
        name: 'stanford',
        label: {
          en: 'Stanford',
          pl: 'Stanford',
        },
      },
      {
        name: 'steinberg',
        label: {
          en: 'Steinberg',
          pl: 'Steinberg',
        },
      },
      {
        name: 'sterling',
        label: {
          en: 'Sterling',
          pl: 'Sterling',
        },
      },
      {
        name: 'strandberg',
        label: {
          en: 'Strandberg',
          pl: 'Strandberg',
        },
      },
      {
        name: 'squier',
        label: {
          en: 'Squier',
          pl: 'Squier',
        },
      },
      {
        name: 'sure',
        label: {
          en: 'Sure',
          pl: 'Sure',
        },
      },
      {
        name: 'taylor',
        label: {
          en: 'Taylor',
          pl: 'Taylor',
        },
      },
      {
        name: 'theloar',
        label: {
          en: 'The Loar',
          pl: 'The Loar',
        },
      },
      {
        name: 'traveler',
        label: {
          en: 'Traveler',
          pl: 'Traveler',
        },
      },
      {
        name: 'valiant',
        label: {
          en: 'Valiant',
          pl: 'Valiant',
        },
      },
      {
        name: 'vox',
        label: {
          en: 'Vox',
          pl: 'Vox',
        },
      },
      {
        name: 'washburn',
        label: {
          en: 'Washburn',
          pl: 'Washburn',
        },
      },
      {
        name: 'yamaha',
        label: {
          en: 'Yamaha',
          pl: 'Yamaha',
        },
      },
      {
        name: 'xotic',
        label: {
          en: 'Xotic',
          pl: 'Xotic',
        },
      },
      {
        name: 'zivix',
        label: {
          en: 'Zivix',
          pl: 'Zivix',
        },
      },
      {
        name: 'other',
        label: {
          en: 'Not specified / Other',
          pl: 'Nie podano / Inne',
        },
      },
    ],
    sortOrder: 2,
    label: {
      en: 'Manufacturer',
      pl: 'Marka',
    },
  },
  {
    label: {
      en: 'Strings count',
      pl: 'Liczba strun',
    },
    description: {
      en: 'The number of strings on the guitar, for example, 6-string, 7-string, etc. It affects the range of sounds that can be produced and the way the instrument is played.',
      pl: 'Liczba strun na gitarze, na przykład 6-strunowa, 7-strunowa itp. Wpływa na zakres dźwięków, które można uzyskać, oraz na sposób grania na instrumencie.',
    },
    sortOrder: 3,
    options: [
      {
        name: '1',
        label: {
          en: '1',
          pl: '1',
        },
      },
      {
        name: '2',
        label: {
          en: '2',
          pl: '2',
        },
      },
      {
        name: '3',
        label: {
          en: '3',
          pl: '3',
        },
      },
      {
        name: '4',
        label: {
          en: '4',
          pl: '4',
        },
      },
      {
        name: '5',
        label: {
          en: '5',
          pl: '5',
        },
      },
      {
        name: '6',
        label: {
          en: '6',
          pl: '6',
        },
      },
      {
        name: '7',
        label: {
          en: '7',
          pl: '7',
        },
      },
      {
        name: '8',
        label: {
          en: '8',
          pl: '8',
        },
      },
      {
        name: '9',
        label: {
          en: '9',
          pl: '9',
        },
      },
      {
        name: '10',
        label: {
          en: '10',
          pl: '10',
        },
      },
      {
        name: '11',
        label: {
          en: '11',
          pl: '11',
        },
      },
      {
        name: '12',
        label: {
          en: '12',
          pl: '12',
        },
      },
      {
        name: 'other',
        label: {
          en: 'Not specified / Other',
          pl: 'Nie podano / Inne',
        },
      },
    ],
    name: 'stringsCount',
  },
  {
    label: {
      en: 'Country',
      pl: 'Kraj pochodzenia',
    },
    description: {
      en: 'The country in which the guitar was produced.',
      pl: 'Kraj, w którym została wyprodukowana gitara.',
    },
    sortOrder: 4,
    options: [
      {
        name: 'argentina',
        label: {
          en: 'Argentina',
          pl: 'Argentyna',
        },
      },
      {
        name: 'brazil',
        label: {
          en: 'Brazil',
          pl: 'Brazylia',
        },
      },
      {
        name: 'china',
        label: {
          en: 'China',
          pl: 'Chiny',
        },
      },
      {
        name: 'czechRepublic',
        label: {
          en: 'Czech Republic',
          pl: 'Czechy',
        },
      },
      {
        name: 'france',
        label: {
          en: 'France',
          pl: 'Francja',
        },
      },
      {
        name: 'spain',
        label: {
          en: 'Spain',
          pl: 'Hiszpania',
        },
      },
      {
        name: 'india',
        label: {
          en: 'India',
          pl: 'Indie',
        },
      },
      {
        name: 'indonesia',
        label: {
          en: 'Indonesia',
          pl: 'Indonezja',
        },
      },
      {
        name: 'japan',
        label: {
          en: 'Japan',
          pl: 'Japonia',
        },
      },
      {
        name: 'canada',
        label: {
          en: 'Canada',
          pl: 'Kanada',
        },
      },
      {
        name: 'southKorea',
        label: {
          en: 'South Korea',
          pl: 'Korea Południowa',
        },
      },
      {
        name: 'mexico',
        label: {
          en: 'Mexico',
          pl: 'Meksyk',
        },
      },
      {
        name: 'germany',
        label: {
          en: 'Germany',
          pl: 'Niemcy',
        },
      },
      {
        name: 'poland',
        label: {
          en: 'Poland',
          pl: 'Polska',
        },
      },
      {
        name: 'russia',
        label: {
          en: 'Russia',
          pl: 'Rosja',
        },
      },
      {
        name: 'usa',
        label: {
          en: 'United States',
          pl: 'Stany Zjednoczone',
        },
      },
      {
        name: 'taiwan',
        label: {
          en: 'Taiwan',
          pl: 'Tajwan',
        },
      },
      {
        name: 'turkey',
        label: {
          en: 'Turkey',
          pl: 'Turcja',
        },
      },
      {
        name: 'uk',
        label: {
          en: 'United Kingdom',
          pl: 'Wielka Brytania',
        },
      },
      {
        name: 'italy',
        label: {
          en: 'Italy',
          pl: 'Włochy',
        },
      },
      {
        name: 'australia',
        label: {
          en: 'Australia',
          pl: 'Australia',
        },
      },
      {
        name: 'switzerland',
        label: {
          en: 'Switzerland',
          pl: 'Szwajcaria',
        },
      },
      {
        name: 'sweden',
        label: {
          en: 'Sweden',
          pl: 'Szwecja',
        },
      },
      {
        name: 'norway',
        label: {
          en: 'Norway',
          pl: 'Norwegia',
        },
      },
      {
        name: 'portugal',
        label: {
          en: 'Portugal',
          pl: 'Portugalia',
        },
      },
      {
        name: 'finland',
        label: {
          en: 'Finland',
          pl: 'Finlandia',
        },
      },
      {
        name: 'netherlands',
        label: {
          en: 'Netherlands',
          pl: 'Holandia',
        },
      },
      {
        name: 'belgium',
        label: {
          en: 'Belgium',
          pl: 'Belgia',
        },
      },
      {
        name: 'austria',
        label: {
          en: 'Austria',
          pl: 'Austria',
        },
      },
      {
        name: 'greece',
        label: {
          en: 'Greece',
          pl: 'Grecja',
        },
      },
      {
        name: 'other',
        label: {
          en: 'Not specified / Other',
          pl: 'Nie podano / Inne',
        },
      },
    ],
    name: 'country',
  },
  {
    label: {
      en: 'Manufacture years',
      pl: 'Lata produkcji',
    },
    description: {
      en: 'The years in which the guitar was produced.',
      pl: 'Lata, w których gitara została wyprodukowana.',
    },
    sortOrder: 5,
    options: [
      {
        name: '1900-1910',
        label: {
          en: '1900 - 1910',
          pl: '1900 - 1910',
        },
      },
      {
        name: '1911-1920',
        label: {
          en: '1911 - 1920',
          pl: '1911 - 1920',
        },
      },
      {
        name: '1921-1930',
        label: {
          en: '1921 - 1930',
          pl: '1921 - 1930',
        },
      },
      {
        name: '1931-1940',
        label: {
          en: '1931 - 1940',
          pl: '1931 - 1940',
        },
      },
      {
        name: '1941-1950',
        label: {
          en: '1941 - 1950',
          pl: '1941 - 1950',
        },
      },
      {
        name: '1951-1960',
        label: {
          en: '1951 - 1960',
          pl: '1951 - 1960',
        },
      },
      {
        name: '1961-1970',
        label: {
          en: '1961 - 1970',
          pl: '1961 - 1970',
        },
      },
      {
        name: '1971-1980',
        label: {
          en: '1971 - 1980',
          pl: '1971 - 1980',
        },
      },
      {
        name: '1981-1990',
        label: {
          en: '1981 - 1990',
          pl: '1981 - 1990',
        },
      },
      {
        name: '1991-2000',
        label: {
          en: '1991 - 2000',
          pl: '1991 - 2000',
        },
      },
      {
        name: '2001-2010',
        label: {
          en: '2001 - 2010',
          pl: '2001 - 2010',
        },
      },
      {
        name: '2011-2020',
        label: {
          en: '2011 - 2020',
          pl: '2011 - 2020',
        },
      },
      {
        name: 'after2020',
        label: {
          en: 'After 2020',
          pl: 'Po 2020',
        },
      },
      {
        name: 'other',
        label: {
          en: 'Not specified / Other',
          pl: 'Nie podano / Inne',
        },
      },
    ],
    name: 'productionDate',
  },
  {
    name: 'hand',
    description: {
      en: 'Information on whether the guitar is adapted for left-handed players, for example, by reversing the strings or having a specially shaped body.',
      pl: 'Informacja, czy gitara jest dostosowana dla leworęcznych, na przykład poprzez przełożenie strun lub dopasowane wcięcie w korpusie.',
    },
    label: {
      en: 'Hand',
      pl: 'Kierunek',
    },
    sortOrder: 6,
    options: [
      {
        name: 'right',
        label: {
          en: 'Right-handed',
          pl: 'Praworęczna',
        },
      },
      {
        name: 'left',
        label: {
          en: 'Left-handed',
          pl: 'Leworęczna',
        },
      },
      {
        name: 'other',
        label: {
          en: 'Not specified / Other',
          pl: 'Nie podano / Inne',
        },
      },
    ],
  },
  {
    label: {
      en: 'Frets',
      pl: 'Progi',
    },
    description: {
      en: 'The number of frets on the guitar neck or whether it is fretless. More frets allow for playing in higher registers and more advanced techniques. Fretless guitars do not have frets on the neck, giving a distinctive sound.',
      pl: 'Liczba progów na gryfie gitary lub informacja, czy jest bezprogowa. Większa liczba progów pozwala na grę w wyższych rejestrach i bardziej zaawansowane techniki gry. Gitary bezprogowe nie posiadają progów na gryfie, co daje charakterystyczne brzmienie.',
    },
    name: 'frets',
    sortOrder: 7,
    options: [
      {
        name: '10',
        label: {
          en: '10',
          pl: '10',
        },
      },
      {
        name: '11',
        label: {
          en: '11',
          pl: '11',
        },
      },
      {
        name: '12',
        label: {
          en: '12',
          pl: '12',
        },
      },
      {
        name: '13',
        label: {
          en: '13',
          pl: '13',
        },
      },
      {
        name: '14',
        label: {
          en: '14',
          pl: '14',
        },
      },
      {
        name: '15',
        label: {
          en: '15',
          pl: '15',
        },
      },
      {
        name: '16',
        label: {
          en: '16',
          pl: '16',
        },
      },
      {
        name: '17',
        label: {
          en: '17',
          pl: '17',
        },
      },
      {
        name: '18',
        label: {
          en: '18',
          pl: '18',
        },
      },
      {
        name: '19',
        label: {
          en: '19',
          pl: '19',
        },
      },
      {
        name: '20',
        label: {
          en: '20',
          pl: '20',
        },
      },
      {
        name: '21',
        label: {
          en: '21',
          pl: '21',
        },
      },
      {
        name: '22',
        label: {
          en: '22',
          pl: '22',
        },
      },
      {
        name: '23',
        label: {
          en: '23',
          pl: '23',
        },
      },
      {
        name: '24',
        label: {
          en: '24',
          pl: '24',
        },
      },
      {
        name: '25',
        label: {
          en: '25',
          pl: '25',
        },
      },
      {
        name: '26',
        label: {
          en: '26',
          pl: '26',
        },
      },
      {
        name: '27',
        label: {
          en: '27',
          pl: '27',
        },
      },
      {
        name: '28',
        label: {
          en: '28',
          pl: '28',
        },
      },
      {
        name: '29',
        label: {
          en: '29',
          pl: '29',
        },
      },
      {
        name: '30',
        label: {
          en: '30',
          pl: '30',
        },
      },
      {
        name: 'fretless',
        label: {
          en: 'Fretless',
          pl: 'Bezprogowa',
        },
      },
      {
        name: 'other',
        label: {
          en: 'Not specified / Other',
          pl: 'Nie podano / Inne',
        },
      },
    ],
  },
  {
    name: 'pickup',
    description: {
      en: 'The type and arrangement of pickups on the guitar, for example, H-S-S means a Humbucker at the bridge, Singlecoil in the middle, and at the neck. Pickups partially influence the guitar’s sound, and different configurations can produce different sounds.',
      pl: 'Rodzaj i układ przetworników na gitarze, na przykład H-S-S oznacza Humbucker pod mostkiem, Singlecoil w środku i przy gryfie. Przetworniki wpływają częściowo na brzmienie gitary, a różne konfiguracje mogą dać odmienne brzmienie.',
    },
    label: {
      en: 'Pickups',
      pl: 'Przetworniki',
    },
    options: [
      {
        label: { en: 'H', pl: 'H' },
        name: 'h',
      },
      {
        label: { en: 'H-H', pl: 'H-H' },
        name: 'hh',
      },
      {
        label: { en: 'H-H-H', pl: 'H-H-H' },
        name: 'hhh',
      },
      {
        label: { en: 'S', pl: 'S' },
        name: 's',
      },
      {
        name: 'ss',
        label: { en: 'S-S', pl: 'S-S' },
      },
      {
        label: { en: 'S-S-S', pl: 'S-S-S' },
        name: 'sss',
      },
      {
        label: { en: 'H-S-S', pl: 'H-S-S' },
        name: 'hss',
      },
      {
        label: { en: 'S-S-H', pl: 'S-S-H' },
        name: 'ssh',
      },
      {
        name: 'hsh',
        label: { en: 'H-S-H', pl: 'H-S-H' },
      },
      {
        name: 'hp90',
        label: { en: 'H-P90', pl: 'H-P90' },
      },
      {
        label: { en: 'H-S', pl: 'H-S' },
        name: 'hs',
      },
      {
        name: 'sh',
        label: { en: 'S-H', pl: 'S-H' },
      },
      {
        label: { en: 'P90-P90', pl: 'P90-P90' },
        name: 'p90p90',
      },
      {
        label: { en: 'H-P', pl: 'H-P' },
        name: 'hp',
      },
      {
        label: { en: 'H-J', pl: 'H-J' },
        name: 'hj',
      },
      {
        label: { en: 'J-H', pl: 'J-H' },
        name: 'jh',
      },
      {
        name: 'j',
        label: { en: 'J-Style', pl: 'J-Style' },
      },
      {
        name: 'jj',
        label: { en: 'J-J', pl: 'J-J' },
      },
      {
        name: 'jp',
        label: { en: 'J-P', pl: 'J-P' },
      },
      {
        name: 'p',
        label: { en: 'P-Style', pl: 'P-Style' },
      },
      {
        name: 'ph',
        label: { en: 'P-H', pl: 'P-H' },
      },
      {
        name: 'pj',
        label: { en: 'P-J', pl: 'P-J' },
      },

      {
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
        name: 'other',
      },
    ],
    sortOrder: 8,
  },
  {
    name: 'pots',
    description: {
      en: 'Number and type of pots.',
      pl: 'Rodzaj i liczba potencjometrów.',
    },
    label: {
      en: 'Pots',
      pl: 'Potencjometry',
    },
    options: [
      {
        name: 'vol',
        label: { en: 'Volume', pl: 'Głośności' },
      },
      {
        name: 'volton',
        label: { en: 'Volume + Tone', pl: 'Głośności + Tonu' },
      },
      {
        name: 'voltonsplit',
        label: {
          en: 'Volume + Tone with Split',
          pl: 'Głośności + Tonu + Coil Split',
        },
      },
      {
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
        name: 'other',
      },
    ],
    sortOrder: 8,
  },
  {
    name: 'switch',
    description: {
      en: 'Type of switch used to change the guitar pickup configuration.',
      pl: 'Rodzaj przełącznika używany do zmiany układu przetworników.',
    },
    label: {
      en: 'Switch',
      pl: 'Przełącznik',
    },
    options: [
      {
        name: 'threeWay',
        label: { en: '3-way', pl: '3-pozycyjny' },
      },
      {
        name: 'fourWay',
        label: { en: '4-way', pl: '4-pozycyjny' },
      },
      {
        name: 'fiveWay',
        label: { en: '5-way', pl: '5-pozycyjny' },
      },
      {
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
        name: 'other',
      },
    ],
    sortOrder: 8,
  },
  {
    name: 'construction',
    description: {
      en: 'Information about the guitar’s construction, for example, a solid-body made from a single piece of material or hollowbody constructions, which are typically partially hollow inside.',
      pl: 'Informacja o konstrukcji gitary, na przykład pełna konstrukcja wykonana z litego kawałka materiału lub konstrukcje hollowbody, które są zazwyczaj częściowo wydrążone wewnątrz.',
    },
    sortOrder: 9,
    options: [
      {
        name: 'solid',
        label: { en: 'Solid', pl: 'Pełna' },
      },
      {
        label: { en: 'Hollowbody', pl: 'Hollowbody' },
        name: 'hollowbody',
      },
      {
        label: { en: 'Semi-Hollowbody', pl: 'Semi-Hollowbody' },
        name: 'semiHollow',
      },
      {
        label: { en: 'Resonance Box', pl: 'Pudło rezonansowe' },
        name: 'resonanceBox',
      },
      {
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
        name: 'other',
      },
    ],
    label: {
      en: 'Construction',
      pl: 'Konstrukcja',
    },
  },
  {
    label: {
      en: 'Scale',
      pl: 'Menzura',
    },
    description: {
      en: 'The length of the guitar’s scale, usually given in inches or millimeters. It is measured from the point where the string touches the bridge to the nut.',
      pl: 'Długość menzury gitary, zwykle podana w calach lub w milimetrach. Mierzy się ją od punktu, w którym struna styka się z mostkiem do punktu oparcia na siodełku.',
    },
    name: 'scale',
    options: [
      {
        name: 'short',
        label: { en: '<220 mm (<8.66")', pl: '<220 mm (<8.66")' },
      },
      {
        name: '200',
        label: {
          en: '201-220 mm (7.91"-8.66")',
          pl: '201-220 mm (7.91"-8.66")',
        },
      },
      {
        name: '221',
        label: {
          en: '221-240 mm (8.70"-9.45")',
          pl: '221-240 mm (8.70"-9.45")',
        },
      },
      {
        label: {
          en: '241-260 mm (9.49"-10.24")',
          pl: '241-260 mm (9.49"-10.24")',
        },
        name: '241',
      },
      {
        name: '261',
        label: {
          en: '261-280 mm (10.28"-11.02")',
          pl: '261-280 mm (10.28"-11.02")',
        },
      },
      {
        label: {
          en: '281-300 mm (11.06"-11.81")',
          pl: '281-300 mm (11.06"-11.81")',
        },
        name: '281',
      },
      {
        name: '301',
        label: {
          en: '301-320 mm (11.85"-12.60")',
          pl: '301-320 mm (11.85"-12.60")',
        },
      },
      {
        name: '321',
        label: {
          en: '321-340 mm (12.64"-13.39")',
          pl: '321-340 mm (12.64"-13.39")',
        },
      },
      {
        name: '341',
        label: {
          en: '341-360 mm (13.43"-14.17")',
          pl: '341-360 mm (13.43"-14.17")',
        },
      },
      {
        label: {
          en: '261-380 mm (14.21"-14.96")',
          pl: '261-380 mm (14.21"-14.96")',
        },
        name: '361',
      },
      {
        label: {
          en: '381-400 mm (15.00"-15.75")',
          pl: '381-400 mm (15.00"-15.75")',
        },
        name: '381',
      },
      {
        name: '401',
        label: {
          en: '401-420 mm (15.79"-16.54")',
          pl: '401-420 mm (15.79"-16.54")',
        },
      },
      {
        label: {
          en: '421-440 mm (16.57"-17.32")',
          pl: '421-440 mm (16.57"-17.32")',
        },
        name: '421',
      },
      {
        label: {
          en: '440-460 mm (17.32"-18.11")',
          pl: '440-460 mm (17.32"-18.11")',
        },
        name: '441',
      },
      {
        label: {
          en: '461-480 mm (18.15"-18.90")',
          pl: '461-480 mm (18.15"-18.90")',
        },
        name: '461',
      },
      {
        label: {
          en: '481-500 mm (18.94"-19.69")',
          pl: '481-500 mm (18.94"-19.69")',
        },
        name: '481',
      },
      {
        name: '501',
        label: {
          en: '501-520 mm (19.72"-20.47")',
          pl: '501-520 mm (19.72"-20.47")',
        },
      },
      {
        name: '521',
        label: {
          en: '521-540 mm (20.51"-21.26")',
          pl: '521-540 mm (20.51"-21.26")',
        },
      },
      {
        name: '541',
        label: {
          en: '541-560 mm (21.30"-22.05")',
          pl: '541-560 mm (21.30"-22.05")',
        },
      },
      {
        name: '561',
        label: {
          en: '561-580 mm (22.09"-22.83")',
          pl: '561-580 mm (22.09"-22.83")',
        },
      },
      {
        name: '581',
        label: {
          en: '581-600 mm (22.87"-23.62")',
          pl: '581-600 mm (22.87"-23.62")',
        },
      },
      {
        label: {
          en: '601-620 mm (23.66"-24.41")',
          pl: '601-620 mm (23.66"-24.41")',
        },
        name: '601',
      },
      {
        name: '621',
        label: {
          en: '621-640 mm (24.45"-25.20")',
          pl: '621-640 mm (24.45"-25.20")',
        },
      },
      {
        label: {
          en: '641-660 mm (25.24"-25.98")',
          pl: '641-660 mm (25.24"-25.98")',
        },
        name: '641',
      },
      {
        label: {
          en: '661-680 mm (26.02"-26.77")',
          pl: '661-680 mm (26.02"-26.77")',
        },
        name: '661',
      },
      {
        name: '681',
        label: {
          en: '681-700 mm (26.81"-27.56")',
          pl: '681-700 mm (26.81"-27.56")',
        },
      },
      {
        label: {
          en: '701-720 mm (27.60"-28.35")',
          pl: '701-720 mm (27.60"-28.35")',
        },
        name: '701',
      },
      {
        name: '721',
        label: {
          en: '721-740 mm (28.39"-29.13")',
          pl: '721-740 mm (28.39"-29.13")',
        },
      },
      {
        label: {
          en: '741-760 mm (29.17"-29.92")',
          pl: '741-760 mm (29.17"-29.92")',
        },
        name: '741',
      },
      {
        label: {
          en: '761-780 mm (29.96"-30.71")',
          pl: '761-780 mm (29.96"-30.71")',
        },
        name: '761',
      },
      {
        label: {
          en: '781-800 mm (30.75"-31.50")',
          pl: '781-800 mm (30.75"-31.50")',
        },
        name: '781',
      },
      {
        label: {
          en: '801-820 mm (31.54"-32.28")',
          pl: '801-820 mm (31.54"-32.28")',
        },
        name: '801',
      },
      {
        label: {
          en: '821-840 mm (32.32"-33.07")',
          pl: '821-840 mm (32.32"-33.07")',
        },
        name: '821',
      },
      {
        name: '841',
        label: {
          en: '841-860 mm (33.11"-33.86")',
          pl: '841-860 mm (33.11"-33.86")',
        },
      },
      {
        label: {
          en: '861-880 mm (33.90"-34.65")',
          pl: '861-880 mm (33.90"-34.65")',
        },
        name: '861',
      },
      {
        name: '881',
        label: {
          en: '881-900 mm (34.65"-35.43")',
          pl: '881-900 mm (34.65"-35.43")',
        },
      },
      {
        label: {
          en: '901-920 mm (35.47"-36.22")',
          pl: '901-920 mm (35.47"-36.22")',
        },
        name: '901',
      },
      {
        label: {
          en: '921-940 mm (36.26"-37.01")',
          pl: '921-940 mm (36.26"-37.01")',
        },
        name: '921',
      },
      {
        label: {
          en: '941-960 mm (37.05"-37.80")',
          pl: '941-960 mm (37.05"-37.80")',
        },
        name: '941',
      },
      {
        name: '961',
        label: {
          en: '961-980 mm (37.80"-38.58")',
          pl: '961-980 mm (37.80"-38.58")',
        },
      },
      {
        name: 'long',
        label: { en: '>980 mm (>38.58")', pl: '>980 mm (>38.58")' },
      },
      {
        name: 'fan',
        label: { en: 'Variable (fan-fret)', pl: 'Zmienna (wachlarzowe)' },
      },
      {
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
        name: 'other',
      },
    ],
    sortOrder: 10,
  },
  {
    name: 'bridge',
    description: {
      en: 'The type of bridge on the guitar. Different types of bridges affect the adjustment and tuning stability. Movable bridges allow for changing string tension and thus the pitch.',
      pl: 'Typ mostka na gitarze. Różne typy mostków wpływają na sposób regulacji i stabilność stroju. Ruchome mostki pozwalają na zmianę naprężenia struny, a co za tym idzie wysokości dźwięku.',
    },
    label: {
      en: 'Bridge',
      pl: 'Mostek',
    },
    sortOrder: 11,
    options: [
      {
        name: 'fixedTom',
        label: { en: 'Tune-o-Matic', pl: 'Tune-o-Matic' },
      },
      {
        name: 'fixedTomThru',
        label: {
          en: 'Tune-o-Matic through body',
          pl: 'Tune-o-Matic przez korpus',
        },
      },
      {
        label: { en: 'Fixed Wraparound', pl: 'Stały Wraparound' },
        name: 'fixedWraparound',
      },
      {
        label: { en: 'Fixed Stoptail', pl: 'Stały Stoptail' },
        name: 'fixedStoptail',
      },
      {
        label: {
          en: 'Fixed T-style (Hardtail)',
          pl: 'Stały T-style (Hardtail)',
        },
        name: 'fixedTele',
      },
      {
        label: { en: 'One-way Tremolo', pl: 'Ruchomy jednostronny' },
        name: 'onewayTrem',
      },
      {
        name: 'twowayTrem',
        label: {
          en: 'Two-way Floating Tremolo',
          pl: 'Ruchomy dwustronny (Floating)',
        },
      },
      {
        name: 'twowayTremLocking',
        label: {
          en: 'Two-way Locking Tremolo',
          pl: 'Ruchomy dwustronny (Locking)',
        },
      },
      {
        name: 'twowayTremRoller',
        label: {
          en: 'Two-way Roller Tremolo',
          pl: 'Ruchomy dwustronny (Roller)',
        },
      },
      {
        name: 'evertune',
        label: { en: 'Evertune', pl: 'Evertune' },
      },
      {
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
        name: 'other',
      },
    ],
  },
  {
    description: {
      en: 'Refers to the main color of the guitar body.',
      pl: 'Odnosi się do głównej barwy korpusu gitary.',
    },
    sortOrder: 12,
    options: [
      {
        name: 'red',
        label: { en: 'Shades of red', pl: 'Odcienie czerwonego' },
      },
      {
        name: 'blue',
        label: { en: 'Shades of blue', pl: 'Odcienie niebieskiego' },
      },
      {
        name: 'yellow',
        label: { en: 'Shades of yellow', pl: 'Odcienie żółtego' },
      },
      {
        label: { en: 'Shades of green', pl: 'Odcienie zielonego' },
        name: 'green',
      },
      {
        label: { en: 'Shades of brown', pl: 'Odcienie brązowego' },
        name: 'brown',
      },
      {
        label: { en: 'Shades of orange', pl: 'Odcienie pomarańczowego' },
        name: 'orange',
      },
      {
        label: { en: 'Shades of purple', pl: 'Odcienie fioletowego' },
        name: 'violet',
      },
      {
        label: { en: 'Shades of pink', pl: 'Odcienie różowego' },
        name: 'pink',
      },
      {
        label: { en: 'Shades of gray', pl: 'Odcienie szarego' },
        name: 'grey',
      },
      {
        label: { en: 'Black', pl: 'Czarny' },
        name: 'black',
      },
      {
        name: 'white',
        label: { en: 'White', pl: 'Biały' },
      },
      {
        name: 'gold',
        label: { en: 'Gold', pl: 'Złoty' },
      },
      {
        label: { en: 'Sunburst', pl: 'Sunburst' },
        name: 'sunburst',
      },
      {
        label: { en: 'Redburst', pl: 'Redburst' },
        name: 'redburst',
      },
      {
        name: 'art',
        label: { en: 'Pattern', pl: 'Wzór' },
      },
      {
        label: { en: 'Natural wood', pl: 'Naturalne drewno' },
        name: 'natural',
      },
      {
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
        name: 'other',
      },
    ],
    label: {
      en: 'Colour',
      pl: 'Grupa kolorystyczna',
    },
    name: 'colour',
  },
  {
    label: {
      en: 'Headstock',
      pl: 'Główka gryfu',
    },
    description: {
      en: 'Most guitars have a headstock where the tuning pegs are located. There are also distinctive headless guitars with tuners located at the bridge.',
      pl: 'Większość gitar posiada główkę, w której są umieszczone klucze do strojenia gitary. Istnieją również charakterystyczne gitary bez główki ze stroikami umieszczonymi w obszarze mostka gitary.',
    },
    options: [
      {
        name: 'normal',
        label: { en: 'Normal', pl: 'Zwykła' },
      },
      {
        name: 'headless',
        label: { en: 'Headless', pl: 'Headless' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    name: 'stockType',
    sortOrder: 13,
  },
  {
    label: {
      en: 'Style',
      pl: 'Styl',
    },
    description: {
      en: 'Refers to the distinctive design of guitars. Popular styles include Stratocaster, Telecaster, Les Paul, etc. Style often defines the body shape and other visual features.',
      pl: 'Odnosi się do charakterystycznego designu gitar. Popularne style to np. Stratocaster, Telecaster, Les Paul itd. Styl często definiuje kształt korpusu i inne cechy wyglądu.',
    },
    sortOrder: 14,
    name: 'style',
    options: [
      {
        name: 'st',
        label: { en: 'Strat', pl: 'Strat' },
      },
      {
        name: 'tele',
        label: { en: 'Tele', pl: 'Tele' },
      },
      {
        name: 'singleCut',
        label: { en: 'Single Cut', pl: 'Single Cut' },
      },
      {
        name: 'doubleCut',
        label: { en: 'Double Cut', pl: 'Double Cut' },
      },
      {
        name: 'explorer',
        label: { en: 'Explorer', pl: 'Explorer' },
      },
      {
        name: 'xstyle',
        label: { en: 'X-Style', pl: 'X-Style' },
      },
      {
        name: 'vstyle',
        label: { en: 'V-Style', pl: 'V-Style' },
      },
      {
        name: 'jazz',
        label: { en: 'Jazz', pl: 'Jazz' },
      },
      {
        name: 'precision',
        label: { en: 'Precision', pl: 'Precision' },
      },
      {
        name: 'jumbo',
        label: { en: 'Jumbo', pl: 'Jumbo' },
      },
      {
        name: 'Dreadnought',
        label: { en: 'Dreadnought', pl: 'Dreadnought' },
      },
      {
        name: 'heavy',
        label: { en: 'Heavy', pl: 'Heavy' },
      },
      {
        name: 'explorer',
        label: { en: 'Explorer', pl: 'Explorer' },
      },
      {
        name: 'firebird',
        label: { en: 'Firebird', pl: 'Firebird' },
      },
      {
        name: 'mustang',
        label: { en: 'Mustang', pl: 'Mustang' },
      },
      {
        name: 'jaguar',
        label: { en: 'Jaguar', pl: 'Jaguar' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
  },
  {
    label: {
      en: 'Neck',
      pl: 'Materiał gryfu',
    },
    description: {
      en: 'The material used to make the guitar neck. Usually, the guitar neck is made from a different material than the fingerboard, which is the part that comes in contact with the strings.',
      pl: 'Materiał użyty do wykonania gryfu gitary. Z reguły gryf gitary jest z innego materiału niż podstrunica, czyli element, z którym mają kontakt struny.',
    },
    name: 'neck',
    sortOrder: 15,
    options: materialTypes,
  },
  {
    label: {
      en: 'Body / sides material',
      pl: 'Materiał korpusu / boków',
    },
    description: {
      en: 'The material used to build the guitar body (or sides). The material of the neck is given separately.',
      pl: 'Materiał użyty do budowy korpusu gitary (lub boków). Materiał budowy gryfu podawany jest osobno.',
    },
    options: materialTypes,
    sortOrder: 16,
    name: 'body',
  },
  {
    label: {
      en: 'Body top material',
      pl: 'Materiał górny korpusu',
    },
    description: {
      en: 'The material used to build the top layer of the guitar.',
      pl: 'Materiał użyty do budowy górnej powierzchni korpusu gitary.',
    },
    options: materialTypes,
    sortOrder: 16,
    name: 'topBody',
  },
  {
    name: 'freatboard',
    description: {
      en: 'The material used to make the fingerboard, the part placed on the top side of the neck. Frets are usually embedded in the fingerboard.',
      pl: 'Materiał użyty do wykonania podstrunicy, czyli elementu umieszczonego na górnej stronie gryfu. Zazwyczaj w podstrunicy umieszczone są progi gitary.',
    },
    options: materialTypes,
    sortOrder: 17,
    label: {
      en: 'Freatboard',
      pl: 'Materiał podstrunicy',
    },
  },
  {
    name: 'tuners',
    description: {
      en: 'Information about the type of tuning keys used to adjust the string tension. There are different types, such as standard or locking tuners, which can affect tuning stability and adjustment speed.',
      pl: 'Informuje o rodzaju kluczy, które służą do regulacji napięcia strun. Istnieją różne typy, np. zwykłe lub blokowane, które mogą wpływać na stabilność strojenia i szybkość regulacji.',
    },
    options: [
      {
        name: 'normal',
        label: { en: 'Normal', pl: 'Zwykłe' },
      },
      {
        name: 'locking',
        label: { en: 'Locking', pl: 'Blokowane' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 18,
    label: {
      en: 'Tuners',
      pl: 'Typ kluczy',
    },
  },
  {
    name: 'pickuptype',
    description: {
      en: 'Specifies the type of sound pickups on the guitar, e.g., active, passive, piezoelectric. Different types of pickups have different sound characteristics and are used in different types of guitars.',
      pl: 'Określa rodzaj przetworników dźwięku na gitarze, np. aktywne, pasywne, piezoelektryczne. Różne typy przetworników mają różne charakterystyki brzmienia i są używane w różnych typach gitar.',
    },
    options: [
      {
        name: 'aktiv',
        label: { en: 'Active', pl: 'Aktywny' },
      },
      {
        name: 'passive',
        label: { en: 'Passive', pl: 'Pasywny' },
      },
      {
        name: 'pizeo',
        label: { en: 'Piezo', pl: 'Piezo' },
      },
      {
        name: 'microphone',
        label: { en: 'Microphone', pl: 'Mikrofon' },
      },
      {
        name: 'midi',
        label: { en: 'MIDI', pl: 'MIDI' },
      },
      {
        name: 'mixed',
        label: { en: 'Mixed', pl: 'Mieszane' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 19,
    label: {
      en: 'Pickups types',
      pl: 'Typ przetworników',
    },
  },
  {
    name: 'input',
    description: {
      en: 'Information about the type of connector used to connect the guitar to an amplifier or other audio device. Most often, it is a Jack connector.',
      pl: 'Informuje o rodzaju złącza, które służy do podłączenia gitary do wzmacniacza lub innego urządzenia audio. Najczęściej jest to złącze Jack.',
    },
    options: [
      {
        name: 'jack',
        label: { en: 'Jack', pl: 'Jack' },
      },
      {
        name: 'usb',
        label: { en: 'USB', pl: 'USB' },
      },
      {
        name: 'mixed',
        label: { en: 'Mixed', pl: 'Mieszane' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 20,
    label: {
      en: 'Inputs',
      pl: 'Złącza',
    },
  },
  {
    name: 'neckcount',
    description: {
      en: 'Refers to the number of necks on the guitar. Most guitars have one neck, but some models, especially unconventional ones, may have more than one neck.',
      pl: 'Odnosi się do liczby gryfów na gitarze. Większość gitar ma jeden gryf, ale niektóre modele, zwłaszcza niekonwencjonalne, mogą mieć więcej niż jeden gryf.',
    },
    options: [
      {
        name: '1',
        label: { en: '1', pl: '1' },
      },
      {
        name: '2',
        label: { en: '2', pl: '2' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 21,
    label: {
      en: 'Neck count',
      pl: 'Liczba gryfów',
    },
  },
  {
    label: {
      en: 'Nut size',
      pl: 'Szerokość siodełka',
    },
    description: {
      en: 'It is the distance between the two outer ends of the guitar’s nut (the part on the headstock where the strings rest). This width affects the string spacing.',
      pl: 'To odległość pomiędzy dwoma skrajnymi końcami siodełka gitary (elementu na główce, na którym opierają się struny). Szerokość ta wpływa na rozstaw strun.',
    },
    name: 'nutsize',
    options: [
      {
        name: 'short',
        label: { en: '<19 mm (<0.75")', pl: '<19 mm (<0.75")' },
      },
      {
        name: '20',
        label: { en: '19-20 mm (0.75"-0.79")', pl: '19-20 mm (0.75"-0.79")' },
      },
      {
        name: '21',
        label: { en: '20-21 mm (0.79"-0.83")', pl: '20-21 mm (0.79"-0.83")' },
      },
      {
        name: '22',
        label: { en: '21-22 mm (0.83"-0.87")', pl: '21-22 mm (0.83"-0.87")' },
      },
      {
        name: '23',
        label: { en: '22-23 mm (0.87"-0.91")', pl: '22-23 mm (0.87"-0.91")' },
      },
      {
        name: '24',
        label: { en: '23-24 mm (0.91"-0.94")', pl: '23-24 mm (0.91"-0.94")' },
      },
      {
        name: '25',
        label: { en: '24-25 mm (0.94"-0.98")', pl: '24-25 mm (0.94"-0.98")' },
      },
      {
        name: '26',
        label: { en: '25-26 mm (0.98"-1.02")', pl: '25-26 mm (0.98"-1.02")' },
      },
      {
        name: '27',
        label: { en: '26-27 mm (1.02"-1.06")', pl: '26-27 mm (1.02"-1.06")' },
      },
      {
        name: '28',
        label: { en: '27-28 mm (1.06"-1.10")', pl: '27-28 mm (1.06"-1.10")' },
      },
      {
        name: '29',
        label: { en: '28-29 mm (1.10"-1.14")', pl: '28-29 mm (1.10"-1.14")' },
      },
      {
        name: '30',
        label: { en: '29-30 mm (1.14"-1.18")', pl: '29-30 mm (1.14"-1.18")' },
      },
      {
        name: '31',
        label: { en: '30-31 mm (1.18"-1.22")', pl: '30-31 mm (1.18"-1.22")' },
      },
      {
        name: '32',
        label: { en: '31-32 mm (1.22"-1.26")', pl: '31-32 mm (1.22"-1.26")' },
      },
      {
        name: '33',
        label: { en: '32-33 mm (1.26"-1.30")', pl: '32-33 mm (1.26"-1.30")' },
      },
      {
        name: '34',
        label: { en: '33-34 mm (1.30"-1.34")', pl: '33-34 mm (1.30"-1.34")' },
      },
      {
        name: '35',
        label: { en: '34-35 mm (1.34"-1.38")', pl: '34-35 mm (1.34"-1.38")' },
      },
      {
        name: '36',
        label: { en: '35-36 mm (1.38"-1.42")', pl: '35-36 mm (1.38"-1.42")' },
      },
      {
        name: '37',
        label: { en: '36-37 mm (1.42"-1.46")', pl: '36-37 mm (1.42"-1.46")' },
      },
      {
        name: '38',
        label: { en: '37-38 mm (1.46"-1.50")', pl: '37-38 mm (1.46"-1.50")' },
      },
      {
        name: '39',
        label: { en: '38-39 mm (1.50"-1.54")', pl: '38-39 mm (1.50"-1.54")' },
      },
      {
        name: '40',
        label: { en: '39-40 mm (1.54"-1.57")', pl: '39-40 mm (1.54"-1.57")' },
      },
      {
        name: '41',
        label: { en: '40-41 mm (1.57"-1.61")', pl: '40-41 mm (1.57"-1.61")' },
      },
      {
        name: '42',
        label: { en: '41-42 mm (1.61"-1.65")', pl: '41-42 mm (1.61"-1.65")' },
      },
      {
        name: '43',
        label: { en: '42-43 mm (1.65"-1.69")', pl: '42-43 mm (1.65"-1.69")' },
      },
      {
        name: '44',
        label: { en: '43-44 mm (1.69"-1.73")', pl: '43-44 mm (1.69"-1.73")' },
      },
      {
        name: '45',
        label: { en: '44-45 mm (1.73"-1.77")', pl: '44-45 mm (1.73"-1.77")' },
      },
      {
        name: '46',
        label: { en: '45-46 mm (1.77"-1.81")', pl: '45-46 mm (1.77"-1.81")' },
      },
      {
        name: '47',
        label: { en: '46-47 mm (1.81"-1.85")', pl: '46-47 mm (1.81"-1.85")' },
      },
      {
        name: '48',
        label: { en: '47-48 mm (1.85"-1.89")', pl: '47-48 mm (1.85"-1.89")' },
      },
      {
        name: '49',
        label: { en: '48-49 mm (1.89"-1.93")', pl: '48-49 mm (1.89"-1.93")' },
      },
      {
        name: '50',
        label: { en: '49-50 mm (1.93"-1.97")', pl: '49-50 mm (1.93"-1.97")' },
      },
      {
        name: '51',
        label: { en: '50-51 mm (1.97"-2.01")', pl: '50-51 mm (1.97"-2.01")' },
      },
      {
        name: '52',
        label: { en: '51-52 mm (2.01"-2.05")', pl: '51-52 mm (2.01"-2.05")' },
      },
      {
        name: '53',
        label: { en: '52-53 mm (2.05"-2.09")', pl: '52-53 mm (2.05"-2.09")' },
      },
      {
        name: '54',
        label: { en: '53-54 mm (2.09"-2.13")', pl: '53-54 mm (2.09"-2.13")' },
      },
      {
        name: '55',
        label: { en: '54-55 mm (2.13"-2.17")', pl: '54-55 mm (2.13"-2.17")' },
      },
      {
        name: '56',
        label: { en: '55-56 mm (2.17"-2.20")', pl: '55-56 mm (2.17"-2.20")' },
      },
      {
        name: '57',
        label: { en: '56-57 mm (2.20"-2.24")', pl: '56-57 mm (2.20"-2.24")' },
      },
      {
        name: '58',
        label: { en: '57-58 mm (2.24"-2.28")', pl: '57-58 mm (2.24"-2.28")' },
      },
      {
        name: '59',
        label: { en: '58-59 mm (2.28"-2.32")', pl: '58-59 mm (2.28"-2.32")' },
      },
      {
        name: '60',
        label: { en: '59-60 mm (2.32"-2.36")', pl: '59-60 mm (2.32"-2.36")' },
      },
      {
        name: 'long',
        label: { en: '>60 mm (>2.36")', pl: '>60 mm (>2.36")' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 22,
  },
  {
    name: 'openback',
    description: {
      en: 'Refers to the construction of the back of the guitar, whether it is open, closed, or in another style. The type of back construction can affect the resonance and depth of the instrument’s sound. Usually applies to Banjo-type guitars.',
      pl: 'Odnosi się do budowy tyłu gitary, czy jest on otwarty, zamknięty lub w innym stylu. Typ budowy tyłu może wpływać na rezonans i głębokość brzmienia instrumentu. Zazwyczaj dotyczy gitar typu Banjo.',
    },
    options: [
      {
        name: 'openback',
        label: { en: 'Open back', pl: 'Otwarty tył' },
      },
      {
        name: 'closedback',
        label: { en: 'Closed back', pl: 'Zamknięty tył' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 23,
    label: {
      en: 'Openback',
      pl: 'Budowa tyłu',
    },
  },
  {
    name: 'nackshape',
    description: {
      en: 'Defines the shape of the neck profile, mainly the thickness of the neck and the way it is rounded. This shape can affect playing comfort and musician preferences.',
      pl: 'Określa kształt profilu gryfu, głównie grubość gryfu i sposób jego zaokrąglenia. Kształt ten może wpływać na wygodę gry i preferencje muzyka.',
    },
    options: [
      {
        name: 'cshape',
        label: { en: 'C', pl: 'C' },
      },
      {
        name: 'dshape',
        label: { en: 'D', pl: 'D' },
      },
      {
        name: 'ushape',
        label: { en: 'U', pl: 'U' },
      },
      {
        name: 'vshape',
        label: { en: 'V', pl: 'V' },
      },
      {
        name: 'flatoval',
        label: { en: 'Flat Oval', pl: 'Płaski owalny' },
      },
      {
        name: 'slim',
        label: { en: 'Slim', pl: 'Wąski' },
      },
      {
        name: 'compund',
        label: { en: 'Compound', pl: 'Zmienny' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 24,
    label: {
      en: 'Neck shape',
      pl: 'Kształt gryfu',
    },
  },
  {
    name: 'neckjoint',
    description: {
      en: 'Defines how neck is connected to guitar body.',
      pl: 'Określa jak gryf jest przyłączony do korpusu gitary.',
    },
    options: [
      {
        name: 'bolton',
        label: { en: 'Bolt-on', pl: 'Przykręcany' },
      },
      {
        name: 'setneck',
        label: { en: 'Set neck', pl: 'Przyklejany' },
      },
      {
        name: 'neckthorugh',
        label: { en: 'Neck-through', pl: 'Neck-through' },
      },
      {
        name: 'setthrough',
        label: { en: 'Set-through', pl: 'Set-through' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 24,
    label: {
      en: 'Neck joint',
      pl: 'Montaż gryfu',
    },
  },
  {
    name: 'fretsmaterial',
    description: {
      en: 'Defines material of the frets.',
      pl: 'Określa materiał progów.',
    },
    options: [
      {
        name: 'nickiel',
        label: { en: 'Nickel silver', pl: 'Nikiel-srebro' },
      },
      {
        name: 'stainlessteel',
        label: { en: 'Stainelss steel', pl: 'Stal nierdzewna' },
      },
      {
        name: 'brass',
        label: { en: 'Brass', pl: 'Mosiądz' },
      },
      {
        name: 'bronze',
        label: { en: 'Bronze', pl: 'Brąz' },
      },
      {
        name: 'titanium',
        label: { en: 'Titanium', pl: 'Tytan' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 24,
    label: {
      en: 'Frets material',
      pl: 'Materiał progów',
    },
  },
  {
    name: 'finish',
    description: {
      en: 'Defines what type of finish the guitar has on body.',
      pl: 'Określa wykończenie korpusu gitary.',
    },
    options: [
      {
        name: 'gloss',
        label: { en: 'Nickel silver', pl: 'Połysk' },
      },
      {
        name: 'urethane ',
        label: { en: 'Urethane', pl: 'Uretan' },
      },
      {
        name: 'lacquer',
        label: { en: 'Lacquer', pl: 'Lakier' },
      },
      {
        name: 'satin',
        label: { en: 'Satin', pl: 'Satyna' },
      },
      {
        name: 'polyester',
        label: { en: 'Polyester', pl: 'Poliester' },
      },
      {
        name: 'semi-gloss',
        label: { en: 'Semi-gloss', pl: 'Półpołysk' },
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 24,
    label: {
      en: 'Finish',
      pl: 'Wykończenie',
    },
  },
  {
    name: 'size',
    description: {
      en: 'The size of the guitar, usually specified for classical guitars. Smaller guitars are better suited for children and younger musicians.',
      pl: 'Rozmiar gitary, zwykle podawany z reguły przy gitarach klasycznych. Gitary mniejsze są lepiej dostosowane dla dzieci i młodszych muzyków.',
    },
    options: [
      {
        name: '18',
        label: { en: '1/8', pl: '1/8' },
      },
      {
        label: { en: '1/4', pl: '1/4' },
        name: '14',
      },
      {
        label: { en: '1/2', pl: '1/2' },
        name: '12',
      },
      {
        name: '34',
        label: { en: '3/4', pl: '3/4' },
      },
      {
        name: '78',
        label: { en: '7/8', pl: '7/8' },
      },
      {
        label: { en: '4/4', pl: '4/4' },
        name: '44',
      },
      {
        name: 'other',
        label: { en: 'Not specified / Other', pl: 'Nie podano / Inne' },
      },
    ],
    sortOrder: 25,
    label: {
      en: 'Size',
      pl: 'Rozmiar',
    },
  },
];
