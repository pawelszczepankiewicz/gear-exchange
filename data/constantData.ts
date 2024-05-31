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
      en: 'Not specified',
      pl: 'Nie podano',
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
          en: 'Not specified',
          pl: 'Nie podano',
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
        name: 'fender',
        label: {
          en: 'Fender',
          pl: 'Fender',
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
        name: 'cort',
        label: {
          en: 'Cort',
          pl: 'Cort',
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
        name: 'dangelico',
        label: {
          en: "D'Angelico",
          pl: "D'Angelico",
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
        name: 'esp',
        label: {
          en: 'ESP',
          pl: 'ESP',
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
        name: 'gretsch',
        label: {
          en: 'Gretsch',
          pl: 'Gretsch',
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
        name: 'musicman',
        label: {
          en: 'Music Man',
          pl: 'Music Man',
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
        name: 'schecter',
        label: {
          en: 'Schecter',
          pl: 'Schecter',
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
        name: 'yamaha',
        label: {
          en: 'Yamaha',
          pl: 'Yamaha',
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
        name: 'brummer',
        label: {
          en: 'Brümmer',
          pl: 'Brümmer',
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
        name: 'duesenberg',
        label: {
          en: 'Duesenberg',
          pl: 'Duesenberg',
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
        name: 'heritage',
        label: {
          en: 'Heritage',
          pl: 'Heritage',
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
        name: 'legator',
        label: {
          en: 'Legator',
          pl: 'Legator',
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
        name: 'behringer',
        label: {
          en: 'Behringer',
          pl: 'Behringer',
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
        name: 'milenium',
        label: {
          en: 'Milenium',
          pl: 'Milenium',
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
        name: 'maybach',
        label: {
          en: 'Maybach',
          pl: 'Maybach',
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
        name: 'rickenbacker',
        label: {
          en: 'Rickenbacker',
          pl: 'Rickenbacker',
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
        name: 'sennheiser',
        label: {
          en: 'Sennheiser',
          pl: 'Sennheiser',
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
        name: 'solar',
        label: {
          en: 'Solar',
          pl: 'Solar',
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
        name: 'defil',
        label: {
          en: 'Defil',
          pl: 'Defil',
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
          en: 'Not specified',
          pl: 'Nie podano',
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
          en: 'Not specified',
          pl: 'Nie podano',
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
          en: 'Not specified',
          pl: 'Nie podano',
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
          en: 'Not specified',
          pl: 'Nie podano',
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
          en: 'Not specified',
          pl: 'Nie podano',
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
          en: 'Not specified',
          pl: 'Nie podano',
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
        label: { en: 'H-H-H', pl: 'H-H-H' },
        name: 'hhh',
      },
      {
        name: 'H',
        label: { en: 'H', pl: 'H' },
      },
      {
        name: 'hp90',
        label: { en: 'H-P90', pl: 'H-P90' },
      },
      {
        name: 'hhh',
        label: { en: 'H-H-H', pl: 'H-H-H' },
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
        label: { en: 'S', pl: 'S' },
        name: 's',
      },
      {
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: '<220 mm', pl: '<220 mm' },
      },
      {
        name: '200',
        label: { en: '201-220 mm', pl: '201-220 mm' },
      },
      {
        name: '221',
        label: { en: '221-240 mm', pl: '221-240 mm' },
      },
      {
        label: { en: '241-260 mm', pl: '241-260 mm' },
        name: '241',
      },
      {
        name: '261',
        label: { en: '261-280 mm', pl: '261-280 mm' },
      },
      {
        label: { en: '281-300 mm', pl: '281-300 mm' },
        name: '281',
      },
      {
        name: '301',
        label: { en: '301-320 mm', pl: '301-320 mm' },
      },
      {
        name: '321',
        label: { en: '321-340 mm', pl: '321-340 mm' },
      },
      {
        name: '341',
        label: { en: '341-360 mm', pl: '341-360 mm' },
      },
      {
        label: { en: '261-380 mm', pl: '261-380 mm' },
        name: '361',
      },
      {
        label: { en: '381-400 mm', pl: '381-400 mm' },
        name: '381',
      },
      {
        name: '401',
        label: { en: '401-420 mm', pl: '401-420 mm' },
      },
      {
        label: { en: '421-440 mm', pl: '421-440 mm' },
        name: '421',
      },
      {
        label: { en: '440-460 mm', pl: '440-460 mm' },
        name: '441',
      },
      {
        label: { en: '461-480 mm', pl: '461-480 mm' },
        name: '461',
      },
      {
        label: { en: '481-500 mm', pl: '481-500 mm' },
        name: '481',
      },
      {
        name: '501',
        label: { en: '501-520 mm', pl: '501-520 mm' },
      },
      {
        name: '521',
        label: { en: '521-540 mm', pl: '521-540 mm' },
      },
      {
        name: '541',
        label: { en: '541-560 mm', pl: '541-560 mm' },
      },
      {
        name: '561',
        label: { en: '561-580 mm', pl: '561-580 mm' },
      },
      {
        name: '581',
        label: { en: '581-600 mm', pl: '581-600 mm' },
      },
      {
        label: { en: '601-620 mm', pl: '601-620 mm' },
        name: '601',
      },
      {
        name: '621',
        label: { en: '621-640 mm', pl: '621-640 mm' },
      },
      {
        label: { en: '641-660 mm', pl: '641-660 mm' },
        name: '641',
      },
      {
        label: { en: '661-680 mm', pl: '661-680 mm' },
        name: '661',
      },
      {
        name: '681',
        label: { en: '681-700 mm', pl: '681-700 mm' },
      },
      {
        label: { en: '701-720 mm', pl: '701-720 mm' },
        name: '701',
      },
      {
        name: '721',
        label: { en: '721-740 mm', pl: '721-740 mm' },
      },
      {
        label: { en: '741-760 mm', pl: '741-760 mm' },
        name: '741',
      },
      {
        label: { en: '761-780 mm', pl: '761-780 mm' },
        name: '761',
      },
      {
        label: { en: '781-800 mm', pl: '781-800 mm' },
        name: '781',
      },
      {
        label: { en: '801-820 mm', pl: '801-820 mm' },
        name: '801',
      },
      {
        label: { en: '821-840 mm', pl: '821-840 mm' },
        name: '821',
      },
      {
        name: '841',
        label: { en: '841-860 mm', pl: '841-860 mm' },
      },
      {
        label: { en: '861-880 mm', pl: '861-880 mm' },
        name: '861',
      },
      {
        name: '881',
        label: { en: '881-900 mm', pl: '881-900 mm' },
      },
      {
        label: { en: '901-920 mm', pl: '901-920 mm' },
        name: '901',
      },
      {
        label: { en: '921-940 mm', pl: '921-940 mm' },
        name: '921',
      },
      {
        label: { en: '941-960 mm', pl: '941-960 mm' },
        name: '941',
      },
      {
        name: '961',
        label: { en: '961-980 mm', pl: '961-980 mm' },
      },
      {
        name: 'long',
        label: { en: '>980 mm', pl: '>980 mm' },
      },
      {
        name: 'fan',
        label: { en: 'Variable (fan-fret)', pl: 'Zmienna (wachlarzowe)' },
      },
      {
        label: { en: 'Not specified', pl: 'Nie podano' },
        name: 'other',
      },
    ],
    sortOrder: 10,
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
    sortOrder: 11,
    options: materialTypes,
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
    sortOrder: 12,
    options: [
      {
        name: 'fixedTom',
        label: { en: 'Fixed Tune-o-Matic', pl: 'Stały Tune-o-Matic' },
      },
      {
        name: 'fixedTomThru',
        label: {
          en: 'Fixed T-O-M through body',
          pl: 'Stały T-O-M przez korpus',
        },
      },
      {
        label: { en: 'Fixed Wraparound', pl: 'Stały Wraparound' },
        name: 'fixedWraparound',
      },
      {
        label: { en: 'Fixed Tele-style', pl: 'Stały Tele-style' },
        name: 'fixedTele',
      },
      {
        label: { en: 'One-way Tremolo', pl: 'Ruchomy jednostronny' },
        name: 'onewayTrem',
      },
      {
        name: 'twowayTrem',
        label: { en: 'Two-way Tremolo', pl: 'Ruchomy dwustronny' },
      },
      {
        name: 'evertune',
        label: { en: 'Evertune', pl: 'Evertune' },
      },
      {
        label: { en: 'Not specified', pl: 'Nie podano' },
        name: 'other',
      },
    ],
  },
  {
    description: {
      en: 'Refers to the main color of the guitar body.',
      pl: 'Odnosi się do głównej barwy korpusu gitary.',
    },
    sortOrder: 13,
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
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
      },
    ],
    sortOrder: 14,
    label: {
      en: 'Size',
      pl: 'Rozmiar',
    },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
      },
    ],
    name: 'stockType',
    sortOrder: 15,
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
        name: 'other',
        label: { en: 'Not specified', pl: 'Nie podano' },
      },
    ],
  },
  {
    label: {
      en: 'Body material',
      pl: 'Materiał korpusu',
    },
    description: {
      en: 'The material used to build the guitar body. The material of the neck is given separately.',
      pl: 'Materiał użyty do budowy korpusu gitary. Materiał budowy gryfu podawany jest osobno.',
    },
    options: materialTypes,
    sortOrder: 16,
    name: 'body',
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
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: '<19 mm', pl: '<19 mm' },
      },
      {
        name: '20',
        label: { en: '19-20 mm', pl: '19-20 mm' },
      },
      {
        name: '21',
        label: { en: '20-21 mm', pl: '20-21 mm' },
      },
      {
        name: '22',
        label: { en: '21-22 mm', pl: '21-22 mm' },
      },
      {
        name: '23',
        label: { en: '22-23 mm', pl: '22-23 mm' },
      },
      {
        name: '24',
        label: { en: '23-24 mm', pl: '23-24 mm' },
      },
      {
        name: '25',
        label: { en: '24-25 mm', pl: '24-25 mm' },
      },
      {
        name: '26',
        label: { en: '25-26 mm', pl: '25-26 mm' },
      },
      {
        name: '27',
        label: { en: '26-27 mm', pl: '26-27 mm' },
      },
      {
        name: '28',
        label: { en: '27-28 mm', pl: '27-28 mm' },
      },
      {
        name: '29',
        label: { en: '28-29 mm', pl: '28-29 mm' },
      },
      {
        name: '30',
        label: { en: '29-30 mm', pl: '29-30 mm' },
      },
      {
        name: '31',
        label: { en: '30-31 mm', pl: '30-31 mm' },
      },
      {
        name: '32',
        label: { en: '31-32 mm', pl: '31-32 mm' },
      },
      {
        name: '33',
        label: { en: '32-33 mm', pl: '32-33 mm' },
      },
      {
        name: '34',
        label: { en: '33-34 mm', pl: '33-34 mm' },
      },
      {
        name: '35',
        label: { en: '34-35 mm', pl: '34-35 mm' },
      },
      {
        name: '36',
        label: { en: '35-36 mm', pl: '35-36 mm' },
      },
      {
        name: '37',
        label: { en: '36-37 mm', pl: '36-37 mm' },
      },
      {
        name: '38',
        label: { en: '37-38 mm', pl: '37-38 mm' },
      },
      {
        name: '39',
        label: { en: '38-39 mm', pl: '38-39 mm' },
      },
      {
        name: '40',
        label: { en: '39-40 mm', pl: '39-40 mm' },
      },
      {
        name: '41',
        label: { en: '40-41 mm', pl: '40-41 mm' },
      },
      {
        name: '42',
        label: { en: '41-42 mm', pl: '41-42 mm' },
      },
      {
        name: '43',
        label: { en: '42-43 mm', pl: '42-43 mm' },
      },
      {
        name: '44',
        label: { en: '43-44 mm', pl: '43-44 mm' },
      },
      {
        name: '45',
        label: { en: '44-45 mm', pl: '44-45 mm' },
      },
      {
        name: '46',
        label: { en: '45-46 mm', pl: '45-46 mm' },
      },
      {
        name: '47',
        label: { en: '46-47 mm', pl: '46-47 mm' },
      },
      {
        name: '48',
        label: { en: '47-48 mm', pl: '47-48 mm' },
      },
      {
        name: '49',
        label: { en: '48-49 mm', pl: '48-49 mm' },
      },
      {
        name: '50',
        label: { en: '49-50 mm', pl: '49-50 mm' },
      },
      {
        name: '51',
        label: { en: '50-51 mm', pl: '50-51 mm' },
      },
      {
        name: '52',
        label: { en: '51-52 mm', pl: '51-52 mm' },
      },
      {
        name: '53',
        label: { en: '52-53 mm', pl: '52-53 mm' },
      },
      {
        name: '54',
        label: { en: '53-54 mm', pl: '53-54 mm' },
      },
      {
        name: '55',
        label: { en: '54-55 mm', pl: '54-55 mm' },
      },
      {
        name: '56',
        label: { en: '55-56 mm', pl: '55-56 mm' },
      },
      {
        name: '57',
        label: { en: '56-57 mm', pl: '56-57 mm' },
      },
      {
        name: '58',
        label: { en: '57-58 mm', pl: '57-58 mm' },
      },
      {
        name: '59',
        label: { en: '58-59 mm', pl: '58-59 mm' },
      },
      {
        name: '60',
        label: { en: '59-60 mm', pl: '59-60 mm' },
      },
      {
        name: 'long',
        label: { en: '>60 mm', pl: '>60 mm' },
      },
      {
        name: 'other',
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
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
        label: { en: 'Not specified', pl: 'Nie podano' },
      },
    ],
    sortOrder: 24,
    label: {
      en: 'Neck shape',
      pl: 'Kształt gryfu',
    },
  },
];
