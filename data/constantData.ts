const materialTypes = [
  {
    name: 'akacja',
    label: 'Akacja',
  },
  {
    name: 'alder',
    label: 'Olcha',
  },
  {
    name: 'basswood',
    label: 'Lipa',
  },
  {
    name: 'bubinga',
    label: 'Bubinga',
  },
  {
    name: 'cedar',
    label: 'Cedr',
  },
  {
    name: 'cherry',
    label: 'Wiśnia',
  },
  {
    name: 'cocobolo',
    label: 'Cocobolo',
  },
  {
    name: 'cypress',
    label: 'Cypres',
  },
  {
    name: 'ebony',
    label: 'Heban',
  },
  {
    name: 'fir',
    label: 'Jodła',
  },
  {
    name: 'jatoba',
    label: 'Jatoba',
  },
  {
    name: 'koa',
    label: 'Koa',
  },
  {
    name: 'laurel',
    label: 'Laurowe',
  },
  {
    name: 'mahogany',
    label: 'Mahoń',
  },
  {
    name: 'maple',
    label: 'Klon',
  },
  {
    name: 'composite',
    label: 'Kompozyt',
  },
  {
    name: 'meranti',
    label: 'Meranti',
  },
  {
    name: 'metal',
    label: 'Metal',
  },
  {
    name: 'nato',
    label: 'Nato',
  },
  {
    name: 'okoume',
    label: 'Okoume',
  },
  {
    name: 'ovangkol',
    label: 'Ovangkol',
  },
  {
    name: 'padouk',
    label: 'Padouk',
  },
  {
    name: 'palisander',
    label: 'Palisander',
  },
  {
    name: 'pine',
    label: 'Sosna',
  },
  {
    name: 'poplar',
    label: 'Topola',
  },
  {
    name: 'pauFerro',
    label: 'Pau Ferro',
  },
  {
    name: 'plastic',
    label: 'Tworzywo sztuczne',
  },
  {
    name: 'redwood',
    label: 'Sekwoja',
  },
  {
    name: 'plywood',
    label: 'Sklejka',
  },
  {
    name: 'richlite',
    label: 'Richlite',
  },
  {
    name: 'rosewood',
    label: 'Palisander',
  },
  {
    name: 'spruce',
    label: 'Świerk',
  },
  {
    name: 'sapele',
    label: 'Sapele',
  },
  {
    name: 'teak',
    label: 'Tek',
  },
  {
    name: 'walnut',
    label: 'Orzech',
  },
  {
    name: 'zebrawood',
    label: 'Zebrawood',
  },
  {
    name: 'carbon',
    label: 'Włókno węglowe',
  },
  {
    name: 'other',
    label: 'Inny',
  },
];

export const filtersConstantData = [
  {
    label: 'Typ gitary',
    sortOrder: 1,
    name: 'guitarType',
    options: [
      {
        name: 'electric',
        label: 'Elektryczna',
      },
      {
        label: 'Akustyczna',
        name: 'acoustic',
      },
      {
        name: 'acusticElectric',
        label: 'Elektro-akustyczna',
      },
      {
        name: 'classic',
        label: 'Klasyczna',
      },
      {
        name: 'electricClassic',
        label: 'Elektro-klasyczna',
      },
      {
        name: 'bass',
        label: 'Basowa elektryczna',
      },
      {
        name: 'acusticBass',
        label: 'Basowa akustyczna',
      },
      {
        label: 'Basowa elektro-akustyczna',
        name: 'acusticElectricBass',
      },
      {
        label: 'Barytonowa',
        name: 'baritoneElectric',
      },
      {
        label: 'Barytonowa akustyczna',
        name: 'baritoneAcustic',
      },
      {
        name: 'ukulele',
        label: 'Ukulele',
      },
      {
        name: 'banjo',
        label: 'Bandżo',
      },
      {
        name: 'mandolin',
        label: 'Mandolina',
      },
      {
        label: 'Hawasjka',
        name: 'hawaiian',
      },
      {
        name: 'resophonic',
        label: 'Rezofoniczna',
      },
      {
        name: 'lapsteel',
        label: 'Lapsteel',
      },
      {
        name: 'digital',
        label: 'MIDI / Digital',
      },
      {
        label: 'Inny typ',
        name: 'other',
      },
    ],
  },
  {
    name: 'manufacturer',
    options: [
      {
        label: 'Fender',
        name: 'fender',
      },
      {
        name: 'chapman',
        label: 'Chapman',
      },
      {
        label: 'Charvel',
        name: 'charvel',
      },
      {
        label: 'Cort',
        name: 'cort',
      },
      {
        label: 'Danelectro',
        name: 'danelectro',
      },
      {
        label: 'Dean',
        name: 'dean',
      },
      {
        label: 'DAngelico',
        name: 'dangelico',
      },
      {
        name: 'epiphone',
        label: 'Epiphone',
      },
      {
        name: 'esp',
        label: 'ESP',
      },
      {
        label: 'Gibson',
        name: 'gibson',
      },
      {
        label: 'Gretsch',
        name: 'gretsch',
      },
      {
        name: 'harleybenton',
        label: 'Harley Benton',
      },
      {
        label: 'Höfner',
        name: 'hofner',
      },
      {
        name: 'ibanez',
        label: 'Ibanez',
      },
      {
        name: 'jackson',
        label: 'Jackson',
      },
      {
        label: 'Music Man',
        name: 'musicman',
      },
      {
        label: 'PRS',
        name: 'prs',
      },
      {
        label: 'Schecter',
        name: 'schecter',
      },
      {
        label: 'Squier',
        name: 'squier',
      },
      {
        name: 'yamaha',
        label: 'Yamaha',
      },
      {
        name: 'bg',
        label: 'B&G',
      },
      {
        name: 'brummer',
        label: 'Brümmer',
      },
      {
        name: 'coleclark',
        label: 'Cole Clark',
      },
      {
        name: 'duesenberg',
        label: 'Duesenberg',
      },
      {
        name: 'evh',
        label: 'EVH',
      },
      {
        name: 'fgn',
        label: 'FGN',
      },
      {
        name: 'flamma',
        label: 'Flamma',
      },
      {
        name: 'framus',
        label: 'Framus',
      },
      {
        name: 'friedman',
        label: 'Friedman',
      },
      {
        name: 'gl',
        label: 'G&L',
      },
      {
        name: 'godin',
        label: 'Godin',
      },
      {
        name: 'goldtone',
        label: 'Godld Tone',
      },
      {
        name: 'hangstrom',
        label: 'Hangstrom',
      },
      {
        name: 'hamaril',
        label: 'Hamaril',
      },
      {
        name: 'heritage',
        label: 'Heritage',
      },
      {
        name: 'journey',
        label: 'Journey',
      },
      {
        name: 'ltd',
        label: 'LTD',
      },
      {
        name: 'larycarlton',
        label: 'Larry Carlton',
      },
      {
        name: 'legator',
        label: 'Legator',
      },
      {
        name: 'lerxst',
        label: 'Leexst',
      },
      {
        name: 'lsl',
        label: 'LSL',
      },
      {
        name: 'behringer',
        label: 'Behringer',
      },
      {
        name: 'gewa',
        label: 'Gewa',
      },
      {
        name: 'milenium',
        label: 'Milenium',
      },
      {
        name: 'meinl',
        label: 'Meinl',
      },
      {
        name: 'maybach',
        label: 'Maybach',
      },
      {
        name: 'mooer',
        label: 'Mooer',
      },
      {
        name: 'ortega',
        label: 'Ortega',
      },
      {
        name: 'rickenbacker',
        label: 'Rickenbancker',
      },
      {
        name: 'sonor',
        label: 'Sonor',
      },
      {
        name: 'sennheiser',
        label: 'Sennheiser',
      },
      {
        name: 'sure',
        label: 'Sure',
      },
      {
        name: 'solar',
        label: 'Solar',
      },
      {
        name: 'stanford',
        label: 'Stanford',
      },
      {
        name: 'steinberg',
        label: 'Steinberg',
      },
      {
        name: 'sterling',
        label: 'Sterling',
      },
      {
        name: 'strandberg',
        label: 'Strandberg',
      },
      {
        name: 'defil',
        label: 'Defil',
      },
      {
        name: 'mayones',
        label: 'Mayones',
      },
      {
        name: 'taylor',
        label: 'Taylor',
      },
      {
        name: 'theloar',
        label: 'The Loar',
      },
      {
        name: 'traveler',
        label: 'Traveler',
      },
      {
        name: 'valiant',
        label: 'Valiant',
      },
      {
        name: 'vox',
        label: 'Vox',
      },
      {
        name: 'xotic',
        label: 'Xotic',
      },
      {
        name: 'zivix',
        label: 'Zivix',
      },
      {
        name: 'other',
        label: 'Inna',
      },
    ],
    sortOrder: 2,
    label: 'Marka',
  },
  {
    label: 'Liczba strun',
    sortOrder: 3,
    options: [
      {
        label: '1',
        name: '1',
      },
      {
        name: '2',
        label: '2',
      },
      {
        name: '3',
        label: '3',
      },
      {
        name: '4',
        label: '4',
      },
      {
        label: '5',
        name: '5',
      },
      {
        name: '6',
        label: '6',
      },
      {
        label: '7',
        name: '7',
      },
      {
        label: '8',
        name: '8',
      },
      {
        name: '9',
        label: '9',
      },
      {
        label: '10',
        name: '10',
      },
      {
        name: '11',
        label: '11',
      },
      {
        name: '12',
        label: '12',
      },
      {
        label: 'Inna',
        name: 'other',
      },
    ],
    name: 'stringsCount',
  },
  {
    label: 'Kraj pochodzenia',
    sortOrder: 4,
    options: [
      {
        label: 'Argentyna',
        name: 'argentina',
      },
      {
        label: 'Brazylia',
        name: 'brazil',
      },
      {
        label: 'Chiny',
        name: 'china',
      },
      {
        label: 'Czechy',
        name: 'czechRepublic',
      },
      {
        label: 'Francja',
        name: 'france',
      },
      {
        label: 'Hiszpania',
        name: 'spain',
      },
      {
        label: 'Indie',
        name: 'india',
      },
      {
        label: 'Indonezja',
        name: 'indonesia',
      },
      {
        label: 'Japonia',
        name: 'japan',
      },
      {
        label: 'Kanada',
        name: 'canada',
      },
      {
        label: 'Korea Południowa',
        name: 'southKorea',
      },
      {
        label: 'Meksyk',
        name: 'mexico',
      },
      {
        label: 'Niemcy',
        name: 'germany',
      },
      {
        label: 'Polska',
        name: 'poland',
      },
      {
        label: 'Rosja',
        name: 'russia',
      },
      {
        label: 'Stany Zjednoczone',
        name: 'usa',
      },
      {
        label: 'Tajwan',
        name: 'taiwan',
      },
      {
        label: 'Turcja',
        name: 'turkey',
      },
      {
        label: 'Wielka Brytania',
        name: 'uk',
      },
      {
        label: 'Włochy',
        name: 'italy',
      },
      {
        label: 'Australia',
        name: 'australia',
      },
      {
        label: 'Szwajcaria',
        name: 'switzerland',
      },
      {
        label: 'Szwecja',
        name: 'sweden',
      },
      {
        label: 'Norwegia',
        name: 'norway',
      },
      {
        label: 'Portugalia',
        name: 'portugal',
      },
      {
        label: 'Finlandia',
        name: 'finland',
      },
      {
        label: 'Holandia',
        name: 'netherlands',
      },
      {
        label: 'Belgia',
        name: 'belgium',
      },
      {
        label: 'Austria',
        name: 'austria',
      },
      {
        label: 'Grecja',
        name: 'greece',
      },
      {
        label: 'Inny',
        name: 'other',
      },
    ],
    name: 'country',
  },
  {
    label: 'Lata produkcji',
    sortOrder: 5,
    options: [
      {
        label: '1900 - 1910',
        name: '1900-1910',
      },
      {
        label: '1911 - 1920',
        name: '1911-1920',
      },
      {
        label: '1921 - 1930',
        name: '1921-1930',
      },
      {
        label: '1931 - 1940',
        name: '1931-1940',
      },
      {
        label: '1941 - 1950',
        name: '1941-1950',
      },
      {
        label: '1951 - 1960',
        name: '1951-1960',
      },
      {
        label: '1961 - 1970',
        name: '1961-1970',
      },
      {
        label: '1971 - 1980',
        name: '1971-1980',
      },
      {
        label: '1981 - 1990',
        name: '1981-1990',
      },
      {
        label: '1991 - 2000',
        name: '1991-2000',
      },
      {
        label: '2001 - 2010',
        name: '2001-2010',
      },
      {
        label: '2011 - 2020',
        name: '2011-2020',
      },
      {
        label: 'Po 2020',
        name: 'after2020',
      },
      {
        label: 'Inne',
        name: 'other',
      },
    ],
    name: 'productionDate',
  },
  {
    name: 'hand',
    label: 'Kierunek',
    sortOrder: 6,
    options: [
      {
        label: 'Praworęczna',
        name: 'right',
      },
      {
        name: 'left',
        label: 'Leworęczna',
      },
      {
        label: 'Inna',
        name: 'other',
      },
    ],
  },
  {
    label: 'Progi',
    name: 'frets',
    sortOrder: 7,
    options: [
      {
        label: '10',
        name: '10',
      },
      {
        label: '11',
        name: '11',
      },
      {
        label: '12',
        name: '12',
      },
      {
        label: '13',
        name: '13',
      },
      {
        label: '14',
        name: '14',
      },
      {
        label: '15',
        name: '15',
      },
      {
        label: '16',
        name: '16',
      },
      {
        label: '17',
        name: '17',
      },
      {
        label: '18',
        name: '18',
      },
      {
        label: '19',
        name: '19',
      },
      {
        label: '20',
        name: '20',
      },
      {
        label: '21',
        name: '21',
      },
      {
        label: '22',
        name: '22',
      },
      {
        label: '23',
        name: '23',
      },
      {
        label: '24',
        name: '24',
      },
      {
        label: '25',
        name: '25',
      },
      {
        label: '26',
        name: '26',
      },
      {
        label: '27',
        name: '27',
      },
      {
        label: '28',
        name: '28',
      },
      {
        label: '29',
        name: '29',
      },
      {
        label: '30',
        name: '30',
      },
      {
        name: 'fretless',
        label: 'Bezprogowa',
      },
      {
        name: 'other',
        label: 'Inne',
      },
    ],
  },
  {
    name: 'pickup',
    label: 'Przetworniki',
    options: [
      {
        label: 'H',
        name: 'h',
      },
      {
        label: 'H-H',
        name: 'hh',
      },
      {
        name: 'ss',
        label: 'S-S',
      },
      {
        label: 'S-S-S',
        name: 'sss',
      },
      {
        label: 'H-S-S',
        name: 'hss',
      },
      {
        label: 'S-S-H',
        name: 'ssh',
      },
      {
        name: 'hsh',
        label: 'H-S-H',
      },
      {
        label: 'H-H-H',
        name: 'hhh',
      },
      {
        name: 'H',
        label: 'H',
      },
      {
        name: 'hp90',
        label: 'H-P90',
      },
      {
        name: 'hhh',
        label: 'H-H-H',
      },
      {
        label: 'H-S',
        name: 'hs',
      },
      {
        name: 'sh',
        label: 'S-H',
      },
      {
        label: 'P90-P90',
        name: 'p90p90',
      },
      {
        label: 'H-P',
        name: 'hp',
      },
      {
        label: 'H-J',
        name: 'hj',
      },
      {
        label: 'J-H',
        name: 'jh',
      },
      {
        name: 'j',
        label: 'J-Style',
      },
      {
        name: 'jj',
        label: 'J-J',
      },
      {
        name: 'jp',
        label: 'J-P',
      },
      {
        name: 'p',
        label: 'P-Style',
      },
      {
        name: 'ph',
        label: 'P-H',
      },
      {
        name: 'pj',
        label: 'P-J',
      },
      {
        label: 'S',
        name: 's',
      },
      {
        label: 'Inne',
        name: 'other',
      },
    ],
    sortOrder: 8,
  },
  {
    name: 'construction',
    sortOrder: 9,
    options: [
      {
        name: 'soild',
        label: 'Pełna',
      },
      {
        label: 'Hollowbody',
        name: 'hollowbody',
      },
      {
        label: 'Semi-Hollowbody',
        name: 'semiHollow',
      },
      {
        label: 'Pudło rezonansowe',
        name: 'resonanceBox',
      },
      {
        label: 'Inna',
        name: 'other',
      },
    ],
    label: 'Konstruckja',
  },
  {
    label: 'Menzura',
    name: 'scale',
    options: [
      {
        name: 'short',
        label: '<220 mm',
      },
      {
        name: '200',
        label: '201-220 mm',
      },
      {
        name: '221',
        label: '221-240 mm',
      },
      {
        label: '241-260 mm',
        name: '241',
      },
      {
        name: '261',
        label: '261-280 mm',
      },
      {
        label: '281-300 mm',
        name: '281',
      },
      {
        name: '301',
        label: '301-320 mm',
      },
      {
        name: '321',
        label: '321-340 mm',
      },
      {
        name: '341',
        label: '341-360 mm',
      },
      {
        label: '261-380 mm',
        name: '361',
      },
      {
        label: '381-400 mm',
        name: '381',
      },
      {
        name: '401',
        label: '401-420 mm',
      },
      {
        label: '421-440 mm',
        name: '421',
      },
      {
        label: '440-460 mm',
        name: '441',
      },
      {
        label: '461-480 mm',
        name: '461',
      },
      {
        label: '481-500 mm',
        name: '481',
      },
      {
        name: '501',
        label: '501-520 mm',
      },
      {
        name: '521',
        label: '521-540 mm',
      },
      {
        name: '541',
        label: '541-560 mm',
      },
      {
        name: '561',
        label: '561-580 mm',
      },
      {
        name: '581',
        label: '581-600 mm',
      },
      {
        label: '601-620 mm',
        name: '601',
      },
      {
        name: '621',
        label: '621-640 mm',
      },
      {
        label: '641-660 mm',
        name: '641',
      },
      {
        label: '661-680 mm',
        name: '661',
      },
      {
        name: '681',
        label: '681-700 mm',
      },
      {
        label: '701-720 mm',
        name: '701',
      },
      {
        name: '721',
        label: '721-740 mm',
      },
      {
        label: '741-760 mm',
        name: '741',
      },
      {
        label: '761-780 mm',
        name: '761',
      },
      {
        label: '781-800 mm',
        name: '781',
      },
      {
        label: '801-820 mm',
        name: '801',
      },
      {
        label: '821-840 mm',
        name: '821',
      },
      {
        name: '841',
        label: '841-860 mm',
      },
      {
        label: '861-880 mm',
        name: '861',
      },
      {
        name: '881',
        label: '881-900 mm',
      },
      {
        label: '901-920 mm',
        name: '901',
      },
      {
        label: '921-940 mm',
        name: '921',
      },
      {
        label: '941-960 mm',
        name: '941',
      },
      {
        name: '961',
        label: '961-980 mm',
      },
      {
        name: 'long',
        label: '>980 mm',
      },
      {
        name: 'fan',
        label: 'Zmienna (wachlarzowe)',
      },
      {
        label: 'Inna',
        name: 'other',
      },
    ],
    sortOrder: 10,
  },
  {
    label: 'Materiał gryfu',
    name: 'neck',
    sortOrder: 11,
    options: materialTypes,
  },
  {
    name: 'bridge',
    label: 'Mostek',
    sortOrder: 12,
    options: [
      {
        name: 'fixedTom',
        label: 'Stały tune-o-matic',
      },
      {
        name: 'fixedTomThru',
        label: 'Stały t-o-m thorugh body',
      },
      {
        label: 'Stały wraparound',
        name: 'fixedWraparound',
      },
      {
        label: 'Stały tele-style',
        name: 'fixedTele',
      },
      {
        label: 'Ruchomy jednostronny',
        name: 'onewayTrem',
      },
      {
        name: 'twowayTrem',
        label: 'Ruchomy dwustronny',
      },
      {
        name: 'evertune',
        label: 'Evertune',
      },
      {
        label: 'Inny',
        name: 'other',
      },
    ],
  },
  {
    sortOrder: 13,
    options: [
      {
        name: 'red',
        label: 'Odcienie czerwonego',
      },
      {
        name: 'blue',
        label: 'Odcienie niebieskiego',
      },
      {
        name: 'yellow',
        label: 'Odcienie żółtego',
      },
      {
        label: 'Odcienie zielonego',
        name: 'green',
      },
      {
        label: 'Odcienie brązowego',
        name: 'brown',
      },
      {
        label: 'Odcienie pomarańczonego',
        name: 'orange',
      },
      {
        label: 'Odcienie fioletowego',
        name: 'violet',
      },
      {
        label: 'Odcienie różowego',
        name: 'pink',
      },
      {
        label: 'Odcienie szarego',
        name: 'grey',
      },
      {
        label: 'Czarny',
        name: 'black',
      },
      {
        name: 'white',
        label: 'Biały',
      },
      {
        name: 'gold',
        label: 'Złoty',
      },
      {
        label: 'Sunburst',
        name: 'sunburst',
      },
      {
        label: 'Redburst',
        name: 'redburst',
      },
      {
        name: 'art',
        label: 'Wzór',
      },
      {
        label: 'Naturalne drewno',
        name: 'natural',
      },
      {
        label: 'Inne',
        name: 'other',
      },
    ],
    label: 'Grupa kolorystyczna',
    name: 'colour',
  },
  {
    name: 'size',
    options: [
      {
        name: '18',
        label: '1/8',
      },
      {
        label: '1/4',
        name: '14',
      },
      {
        label: '1/2',
        name: '12',
      },
      {
        name: '34',
        label: '3/4',
      },
      {
        name: '78',
        label: '7/8',
      },
      {
        label: '4/4',
        name: '44',
      },
      {
        name: 'other',
        label: 'Inny',
      },
    ],
    sortOrder: 14,
    label: 'Rozmiar',
  },
  {
    label: 'Główka gryfu',
    options: [
      {
        name: 'normal',
        label: 'Zwykła',
      },
      {
        name: 'headless',
        label: 'Headless',
      },
      {
        name: 'other',
        label: 'Inna',
      },
    ],
    name: 'stockType',
    sortOrder: 15,
  },
  {
    label: 'Styl',
    sortOrder: 14,
    name: 'style',
    options: [
      {
        label: 'Strat',
        name: 'st',
      },
      {
        label: 'Tele',
        name: 'tele',
      },
      {
        label: 'Single Cut',
        name: 'singleCut',
      },
      {
        label: 'Double Cut',
        name: 'doubleCut',
      },
      {
        label: 'Explorer',
        name: 'explorer',
      },
      {
        label: 'X-Style',
        name: 'xstyle',
      },
      {
        label: 'V-Style',
        name: 'vstyle',
      },
      {
        label: 'Jazz',
        name: 'jazz',
      },
      {
        label: 'Precision',
        name: 'precision',
      },
      {
        label: 'Jumbo',
        name: 'jumbo',
      },
      {
        label: 'dreadnought',
        name: 'Dreadnought',
      },
      {
        label: 'Heavy',
        name: 'heavy',
      },
      {
        label: 'Inny',
        name: 'other',
      },
    ],
  },
  {
    label: 'Materiał korpusu',
    options: materialTypes,
    sortOrder: 16,
    name: 'body',
  },
  {
    name: 'freatboard',
    options: materialTypes,
    sortOrder: 17,
    label: 'Materiał podstrunicy',
  },
  {
    name: 'tuners',
    options: [
      {
        name: 'normal',
        label: 'Zwykłe',
      },
      {
        name: 'locking',
        label: 'Blokowane',
      },
      {
        name: 'other',
        label: 'Inny',
      },
    ],
    sortOrder: 18,
    label: 'Typ kluczy',
  },
  {
    name: 'pickuptype',
    options: [
      {
        name: 'aktiv',
        label: 'Aktywny',
      },
      {
        name: 'passive',
        label: 'Pasywny',
      },
      {
        name: 'pizeo',
        label: 'Piezo',
      },
      {
        name: 'microphone',
        label: 'Mikrofon',
      },
      {
        name: 'midi',
        label: 'MIDI',
      },
      {
        name: 'mixed',
        label: 'Mieszane',
      },
      {
        name: 'other',
        label: 'Inny',
      },
    ],
    sortOrder: 19,
    label: 'Typ przetworników',
  },
  {
    name: 'input',
    options: [
      {
        name: 'jack',
        label: 'Jack',
      },
      {
        name: 'usb',
        label: 'USB',
      },
      {
        name: 'mixed',
        label: 'Mieszane',
      },
      {
        name: 'other',
        label: 'Inny',
      },
    ],
    sortOrder: 20,
    label: 'Złącza',
  },
  {
    name: 'neckcount',
    options: [
      {
        name: '1',
        label: '1',
      },
      {
        name: '2',
        label: '2',
      },
      {
        name: 'other',
        label: 'Inna',
      },
    ],
    sortOrder: 21,
    label: 'Liczba gryfów',
  },
  {
    label: 'Szerokość siodełka',
    name: 'nutsize',
    options: [
      {
        name: 'short',
        label: '<19 mm',
      },
      {
        name: '20',
        label: '19-20 mm',
      },
      {
        name: '21',
        label: '20-21 mm',
      },
      {
        name: '22',
        label: '21-22 mm',
      },
      {
        name: '23',
        label: '22-23 mm',
      },
      {
        name: '24',
        label: '23-24 mm',
      },
      {
        name: '25',
        label: '24-25 mm',
      },
      {
        name: '26',
        label: '25-26 mm',
      },
      {
        name: '27',
        label: '26-27 mm',
      },
      {
        name: '28',
        label: '27-28 mm',
      },
      {
        name: '29',
        label: '28-29 mm',
      },
      {
        name: '30',
        label: '29-30 mm',
      },
      {
        name: '31',
        label: '30-31 mm',
      },
      {
        name: '32',
        label: '31-32 mm',
      },
      {
        name: '33',
        label: '32-33 mm',
      },
      {
        name: '34',
        label: '33-34 mm',
      },
      {
        name: '35',
        label: '34-35 mm',
      },
      {
        name: '36',
        label: '35-36 mm',
      },
      {
        name: '37',
        label: '36-37 mm',
      },
      {
        name: '38',
        label: '37-38 mm',
      },
      {
        name: '39',
        label: '38-39 mm',
      },
      {
        name: '40',
        label: '39-40 mm',
      },
      {
        name: '41',
        label: '40-41 mm',
      },
      {
        name: '42',
        label: '41-42 mm',
      },
      {
        name: '43',
        label: '42-43 mm',
      },
      {
        name: '44',
        label: '43-44 mm',
      },
      {
        name: '45',
        label: '44-45 mm',
      },
      {
        name: '46',
        label: '45-46 mm',
      },
      {
        name: '47',
        label: '46-47 mm',
      },
      {
        name: '48',
        label: '47-48 mm',
      },
      {
        name: '49',
        label: '48-49 mm',
      },
      {
        name: '50',
        label: '49-50 mm',
      },
      {
        name: '51',
        label: '50-51 mm',
      },
      {
        name: '52',
        label: '51-52 mm',
      },
      {
        name: '53',
        label: '52-53 mm',
      },
      {
        name: '54',
        label: '53-54 mm',
      },
      {
        name: '55',
        label: '54-55 mm',
      },
      {
        name: '56',
        label: '55-56 mm',
      },
      {
        name: '57',
        label: '56-57 mm',
      },
      {
        name: '58',
        label: '57-58 mm',
      },
      {
        name: '59',
        label: '58-59 mm',
      },
      {
        name: '60',
        label: '59-60 mm',
      },
      {
        name: 'long',
        label: '>60 mm',
      },
      {
        label: 'Inna',
        name: 'other',
      },
    ],
    sortOrder: 22,
  },
  {
    name: 'openback',
    options: [
      {
        name: 'openback',
        label: 'Otwarty tył',
      },
      {
        name: 'closedback',
        label: 'Zamknięty tył',
      },
      {
        name: 'other',
        label: 'Inna',
      },
    ],
    sortOrder: 23,
    label: 'Budowa tyłu',
  },
  {
    name: 'nackshape',
    options: [
      {
        name: 'cshape',
        label: 'C',
      },
      {
        name: 'dshape',
        label: 'D',
      },
      {
        name: 'ushape',
        label: 'U',
      },
      {
        name: 'vshape',
        label: 'V',
      },
      {
        name: 'flatoval',
        label: 'Płaski owalny',
      },
      {
        name: 'slim',
        label: 'Wąski',
      },
      {
        name: 'compund',
        label: 'Zmienny',
      },
      {
        name: 'other',
        label: 'Inny',
      },
    ],
    sortOrder: 24,
    label: 'Kształt gryfu',
  },
];
