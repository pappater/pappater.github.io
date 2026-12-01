export interface BookMeta {
  id: string;
  part: string;
  title: string;
  subtitle: string;
  pages: number;
  sizeLabel: string;
  pdfUrl: string;
  filename: string;
  epigraph: string;
  epigraphSource: string;
}

export const BOOKS: BookMeta[] = [
  {
    id: 'aoasm-part-1',
    part: 'BOOK 01',
    title: 'Archive of a clueless man.',
    subtitle:
      '138 pages of hand-assembled stories, Tamil Nadu road notes, Irbit fiction, reading margins & monochrome ink.',
    pages: 138,
    sizeLabel: '36 MB · PDF',
    pdfUrl: '/assets/aistudio/Aoasm_mergedV1_78227cee.pdf',
    filename: 'Archive-of-a-clueless-man-pappater.pdf',
    epigraph: '“Going round and round like a squirrel on a wheel.”',
    epigraphSource: 'Fyodor Dostoevsky, Crime and Punishment · Pt. 1 p. 6 (1821)',
  },
  {
    id: 'aoasm-part-2',
    part: 'BOOK 02',
    title: 'Archive of a clueless man - 2',
    subtitle:
      '77 pages (Aug 2025 – Dec 2026) of terracotta clay, RX 100 & Ghouse poles, Mangalore Netravathi, 12 noon Tirunelveli, Mockpoet & the Melmaruvathur snail.',
    pages: 77,
    sizeLabel: '704 KB · PDF',
    pdfUrl: '/assets/aistudio/Part_-_2_45a1f138.pdf',
    filename: 'Archive-of-a-clueless-man-2-pappater.pdf',
    epigraph: '“After all we are just clay.” / “Everything is a circle.”',
    epigraphSource: 'Hyderabad – Mangalore – Tirunelveli – Melmaruvathur · Pt. 2 (77p)',
  },
];

export const BOOK_META = BOOKS[0];
export const TOTAL_BOOK_PAGES = BOOKS.reduce((sum, b) => sum + b.pages, 0);

export interface InkHotspot {
  id: string;
  source: 'book' | 'notes' | 'ux';
  tag: string;
  title: string;
  meta: string;
  excerpt: string;
}

// 16 Hotspots: 12 from Books (6 Pt.1 + 6 Pt.2 = 75%) + 4 from Notes & UX (25%)
export const INK_HOTSPOTS: InkHotspot[] = [
  {
    id: 'pappater',
    source: 'book',
    tag: 'PAPPATER© · 215P · PT. 1 & PT. 2',
    title: 'pa / pp / at / er. — Tile Wire, Dostoevsky 1821 & Two Books',
    meta: 'Archive of a clueless man Pt. 1 (138p) & Pt. 2 (77p)',
    excerpt:
      'Scribbling across floor tiles with an iron wire, stacking pa / pp / at / er. beside Dostoevsky 1821, and gathering 215 raw pages across two volumes.',
  },
  {
    id: 'unconscious',
    source: 'book',
    tag: 'BOOK 1 · P. 4–5 · 35 CROCODILES',
    title: 'It Was Unconscious — Tea Master & Blue Hillside Gate',
    meta: 'Pt. 1 Vignette · p. 4–5',
    excerpt:
      'Tea master banging glass with rudraksha & red kungumam, guilt over whether the blue red-bordered farm gate stayed shut, and hatching 35 dwarf crocodile eggs.',
  },
  {
    id: 'becoming-clay',
    source: 'book',
    tag: 'BOOK 2 · P. 3–7 · HYDERABAD AUG 02',
    title: 'Becoming Clay & Seven Moving Objects',
    meta: 'Pt. 2 Opening · p. 3–7',
    excerpt:
      'Monsoon terracotta clay on an orangish football field stuck to row 3 of a 4-row shoe rack before wind carries it to car tires; later counting 7 moving street objects.',
  },
  {
    id: 'yossarian',
    source: 'book',
    tag: 'BOOK 1 · P. 11–17 · YOSSARIAN · MIST',
    title: 'Wall Spider Yossarian & Abandoned Tea Factory Fawn',
    meta: 'Pt. 1 Observations · p. 11–17',
    excerpt:
      'Watching an ant carry dry leaves, naming the bedroom spider Yossarian outside Karma and Sin, and coasting silent through landslide mist after rescuing a deer fawn.',
  },
  {
    id: 'idiot-dharma',
    source: 'book',
    tag: 'BOOK 1 · P. 113–128 · 59.91% DHARMA',
    title: 'The Idiot, Amma Vanthal & Madras High Court',
    meta: 'Pt. 1 Literature & Law · p. 113–128',
    excerpt:
      'Myshkin & Rogozhin notes, Kollidam tharaipalam, Appu & Indhu, the 59.91% rounding judgment (“What feels right is dharma”), and அவரின் முகத்தில் வன்மம்.',
  },
  {
    id: 'tirunelveli-12',
    source: 'book',
    tag: 'BOOK 2 · P. 42–46 · 12 NOON · ORANGE MOON',
    title: 'Tirunelveli Hero Cycle (Poooopeeeeeee) & Orange Moon',
    meta: 'Pt. 2 Memory & Road · p. 42–46',
    excerpt:
      'Checked yellow half-shirt & green-mudguard Hero cycle horn, shattered mango ice cream, an orange moon in the distance, 120 kmph Myna, and a two-piece millipede.',
  },
  {
    id: 'jasmine-happy',
    source: 'book',
    tag: 'BOOK 2 · P. 21–35 · JASMINE · HAPPY TOGETHER',
    title: 'Jasmine (Three Knots), Happy Together 1997 & Collage',
    meta: 'Pt. 2 Cinema & Craft · p. 21–35',
    excerpt:
      'Stainless oval jasmine plate with hairpin, Munni Nayak’s roadless towers, Wong Kar-wai’s 96-minute Iguazu lamp, Nilofar Nellai vadai, and “Everything is a circle.”',
  },
  {
    id: 'cozy-room',
    source: 'book',
    tag: 'BOOK 1 · P. 24–30, 96 · 00:28 BLUES',
    title: 'Tiny Cozy Room — Walkman, Ceylon FM & Harmonica',
    meta: 'Pt. 1 Nocturne · p. 24–30, 96–97',
    excerpt:
      'CRT TV, Ceylon FM, 10-song Walkman, typewriter, metronome, fish tank bubbles, D/G/C harmonica blues at 00:28, and a quiet cat at the coffee stall.',
  },
  {
    id: 'dizzy-sky',
    source: 'book',
    tag: 'BOOK 1 · P. 46–47, 102–103 · PAMBAN · ECR',
    title: 'Tharangambadi, Pulicat & The Blue Dizzy Sky',
    meta: 'Pt. 1 Coastline · p. 46–64, 102–103',
    excerpt:
      'Skipping NH bypasses past Danish ruins & Pulicat lighthouse onto the Pamban sunset rail bridge and Dhanushkodi shore: “Wish I was a fisherman.”',
  },
  {
    id: 'amare',
    source: 'book',
    tag: 'BOOK 1 · P. 19–21 · IRBIT · ZEVER OXEN',
    title: "Hi, I'm Amare — Four Ropes & Doctor Zhivago",
    meta: 'Pt. 1 Fiction · p. 19–21',
    excerpt:
      'Irbit, Russia: a dead tree tied with four ropes, Zever the oxen (“god of thorns”), an old Moscow crawler tractor, burying Isabis & Ma, reading by candlelight.',
  },
  {
    id: 'pon-ghouse',
    source: 'book',
    tag: 'BOOK 2 · P. 13–20 · PON · GHOUSE · MOCKPOET',
    title: 'Ghouse Electric Poles, Pon & BlackBerry / Mockpoet',
    meta: 'Pt. 2 Craft & Street · p. 13–20, 47–59',
    excerpt:
      'RX 100 scattering pigeons onto paan-stained red poles, Japanese pon & paper crown (“Disagree. Lightly.”), BlackBerry keypad in eucalyptus grove, Iron Shield & Mockpoet.',
  },
  {
    id: 'netravathi-snail',
    source: 'book',
    tag: 'BOOK 2 · P. 36–41, 60–77 · NETRAVATHI · DEC 01 SNAIL',
    title: 'Mangalore Netravathi, Double Slash // & Melmaruvathur Snail',
    meta: 'Pt. 2 Finale · p. 36–41, 60–77',
    excerpt:
      'Two quiet years in Mangalore crossing Netravathi rail bridge, Mani the goat, // Double Slash, Gist apps (yearprogress/articlay/gitog), blind fish, and Dec 01, 2026 snail.',
  },
  // 4 Hotspots (25%) from Notes & UX
  {
    id: 'blank-man',
    source: 'notes',
    tag: 'NOTES · வெற்று மனிதன் · BLANK MAN',
    title: 'Ep. 01 & 02 — Death House & Corridor of Blue Slips',
    meta: 'pappater/notes · Nov 2026',
    excerpt:
      'A 35-year-old blank-slate observer stepping unscripted into a Tamil Nadu saavu veedu and an early-morning government hospital outpatient hall.',
  },
  {
    id: 'storesync-crib',
    source: 'notes',
    tag: 'NOTES · STORESYNC · CRIBWATCH · SHOPCAST',
    title: 'Offline SQLite LAN Billing, Midnight Monitor & Signage',
    meta: 'pappater/notes · Code & Craft',
    excerpt:
      'Local SQLite WAL with Kadan Kanakku shop ledgers, a dim non-glaring midnight CribWatch room screen, and a counter display built to survive dead Wi-Fi.',
  },
  {
    id: 'oralis-ux',
    source: 'ux',
    tag: 'UX STUDY · ORALIS · 008 REVIVAL · DESINGNER',
    title: 'Project den / Oralis, Human Being 008 & Everyone Is a Desingner',
    meta: 'Graphic & UX Systems',
    excerpt:
      'Swiss hairline frames, Turkish verse, Unicode matrix Ω≈ç√∫˜µ÷åß∂f, 100% DIMENSION postal card, and diagonal X/O manifesto.',
  },
  {
    id: 'poikalkuthirai-ux',
    source: 'ux',
    tag: 'UX & BOOK · POIKALKUTHIRAI · KOI · ENCLUME',
    title: 'Action Time Vision (WED :18), Koi & Pirates’ Song (1828)',
    meta: 'Pt. 1 p. 41–42 & UX Grids',
    excerpt:
      'Etched Tamil Poikkal Kuthirai dancer and swimming carp inside perspective grids, paired with Enclume (1938–1944) and curved Pirates’ Song lettering.',
  },
];

export interface ArchiveEntry {
  id: string;
  source: 'book' | 'notes' | 'ux';
  bookPart?: 1 | 2;
  ref: string;
  title: string;
  theme: string;
  summary: string;
  quote?: string;
  imageUrl?: string;
}

// 36 Total Entries: 27 Book Entries (15 Pt.1 + 12 Pt.2 = 75%) + 5 Notes + 4 UX Studies (25%)
export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  // BOOK 1 (15 ENTRIES)
  {
    id: 'book1-01-opening',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 1–3, 6',
    title: '/// · Archive of a clueless man. & Dostoevsky 1821 Epigraph',
    theme: 'Book 1 Opening',
    summary:
      'Begins with three slashes (///), cameraman & cotton-plant collages, and a full-page Crime and Punishment typographic study setting the restless circular mood.',
    quote: '“Going round and round like a squirrel on a wheel.”',
  },
  {
    id: 'book1-02-unconscious',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 4–5',
    title: 'It was unconscious — Tea Master, Blue Gate & 35 Crocodiles',
    theme: 'Vignettes',
    summary:
      'A tea master banging glasses with rudraksha and vibhuti-kungumam, lingering guilt over a blue red-bordered hillside gate, and hatching 35 dwarf crocodile eggs over 90 days.',
  },
  {
    id: 'book1-03-stage-lockdown',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 7–10',
    title: 'Troubling People, The Stage & 10 AM Bleach Bus',
    theme: 'Night Walk & Lockdown',
    summary:
      'Night harmonica riffs outlasting Beethoven, forgetting nirvana when your legs give out (“just go in a flow”), and an entire interstate lockdown bus sprayed in bleach.',
  },
  {
    id: 'book1-04-yossarian-fawn',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 11–17',
    title: 'Yossarian the Wall Spider, Ishmael & Abandoned Tea Factory',
    theme: 'Hills & Drift',
    summary:
      'Naming a quiet wall spider Yossarian outside Karma and Sin, Melville notes, rescuing a bleeding deer fawn, and coasting downhill engine-off past a peacock-patterned uprooted tree.',
  },
  {
    id: 'book1-05-amare',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 18–23',
    title: "00:28 [kʁwasã], Hi I'm Amare (Irbit) & 80s Cyclone Lighthouse",
    theme: 'Short Fiction',
    summary:
      'Google Keep notes opposite Croissant [kʁwasã]; Irbit’s four-roped dead tree, Zever oxen (“god of thorns”), crawler tractor, Doctor Zhivago, and 120 km/hr cyclone machinery.',
  },
  {
    id: 'book1-06-cozy-room',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 24–30, 96–97',
    title: 'Tiny Cozy Room, Ceylon FM, Walkman & 00:28 D/G/C Blues',
    theme: 'Artifacts & Nocturne',
    summary:
      'CRT static, 10-song Walkman, folded maps, typewriter, metronome, aquarium bubbles, playing D/G/C harmonica blues at 00:28, and sitting opposite a cat at a roadside coffee stall.',
  },
  {
    id: 'book1-07-reading-margins',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 31–39',
    title: 'Cassava Democracy, Frida 1945, Poondi & Shell at 1:30 AM',
    theme: 'Margins & Highways',
    summary:
      'Reading notes on Malawian windmills, Invisible Man, Frida Kahlo (1945), Brita Olofsdotter (1569), green-lit trucker dhabas, and Poondi Lake.',
  },
  {
    id: 'book1-08-koi-fakeleghorse',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 41–43, 50',
    title: 'Painting Koi Purple, Poikkal Kuthirai & Fakeleghorse Zine',
    theme: 'Book Typography',
    summary:
      'Purple-on-black KOI spread, Poikkal Kuthirai stamped ACTION TIME VISION, and the non-algorithmic weekly jazz/cinema dispatch Fakeleghorse.',
    quote: '“Handpicked stuff from a horse. Not a bot.”',
  },
  {
    id: 'book1-09-ecr-pulicat',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 46–64',
    title: 'Tharangambadi ECR, Minjur → Pulicat Lighthouse & Vel Talkies',
    theme: 'Coastline',
    summary:
      'Slowing off NH bypasses to see Poompuhar murals and Danish forts, riding with Raj Kumar to Pazhaverkadu lighthouse, a blessed nodding cow, Ennore smoke, and Satyavedu.',
  },
  {
    id: 'book1-10-pappater-tile',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 70, 93–94',
    title: 'Iron Wire on Floor Tiles & pa / pp / at / er. (1821)',
    theme: 'Identity & Design',
    summary:
      '“EVERYONE IS A DESIGNER” manifesto beside floor-tile wire scratches and the stacked pa / pp / at / er. monogram paired with Fyodor Dostoevsky 1821.',
  },
  {
    id: 'book1-11-cat-head',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 73',
    title: 'The Pain Is (3/4 Ache / 1/4 Art / Cat Head)',
    theme: 'Cartoons',
    summary:
      'Measuring wisdom tooth ache (3/4) against creative urge (1/4), sketched with Radio-Head, Goat Head, Horse Head, and Cat Head (“cats are indirectly ruling humans”).',
  },
  {
    id: 'book1-12-deepam-books',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 86–89',
    title: 'Deepam Hay & 50 Used Books Bought Blind (1984 / Dazai)',
    theme: 'Memory & Reading',
    summary:
      '“Andha light oru masam eriyala thambi” — rusted 2000s bike and deaf father memory followed by buying 50 unread secondhand books and discovering 1984 and No Longer Human.',
  },
  {
    id: 'book1-13-dizzy-sky',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 102–103',
    title: 'The Blue Dizzy Sky — Pamban Sunset & Dhanushkodi',
    theme: 'Southern End',
    summary:
      'From Trivandrum coastal graveyards past wind turbines and Ervadi Dargah onto the Pamban sunset rail bridge and gathering seashells in Dhanushkodi.',
    quote: '“Wish I was a fisherman.”',
  },
  {
    id: 'book1-14-panruti-jawadhu',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 106–109',
    title: 'Panruti (3 Rats & Kedilam Crossroad), Vaadivasal & Jawadhu',
    theme: 'Field Notes',
    summary:
      'Old tender-coconut man by a drumstick tree with three rats, seven men and a vibing cat at Kedilam crossroad, Villupuram book fair (Vaadivasal), and Jawadhu mist.',
  },
  {
    id: 'book1-15-idiot-dharma',
    source: 'book',
    bookPart: 1,
    ref: 'Pt.1 · p. 113–137',
    title: 'The Idiot, Amma Vanthal, 59.91% Dharma & Tirukkural',
    theme: 'Literature & Law',
    summary:
      'Myshkin & Rogozhin notes, Kollidam tharaipalam, Appu & Indhu, Madras High Court 59.91% rounding case (“What feels right is dharma”), முகத்தில் வன்மம், and Tirukkural.',
  },

  // BOOK 2 (12 ENTRIES — ALL 77 PAGES COVERED)
  {
    id: 'book2-01-becoming-clay',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 3–6',
    title: 'Becoming Clay — Orangish Field & 4-Row Shoe Rack',
    theme: 'Hyderabad · Aug 02',
    summary:
      'Soaking in monsoon rain into terracotta clay, riding a shoe heel onto row 3 of a 4-row shoe rack beside leaves and black hair until wind frees it toward passing car tires.',
    quote: '“After all we are just clay.”',
  },
  {
    id: 'book2-02-seven-objects',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 7–9',
    title: 'The Jack Was Left Peeled (7 Moving Objects) & Mock the JSON',
    theme: 'Street & Sprint',
    summary:
      'Counting seven moving objects past pani puri stalls and collared dogs after a bullet-startled pigeon, beside Mani’s IT interview rejection over Jest/RTL and mocking JSON.',
  },
  {
    id: 'book2-03-needle-piano',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 10–12',
    title: 'Broken Chalk Piano & The Girl with the Needle (Dagmar)',
    theme: 'Winter & Cinema',
    summary:
      'A blurred dhrishti bommai train beside migrants drawing chalk pianos on dark walls, closed by Dagmar’s stark reflection in The Girl with the Needle.',
    quote: '“The world is a horrible place. But we need to believe it’s not so.”',
  },
  {
    id: 'book2-04-ghouse-pigeon',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 13–18',
    title: 'Crossing Ghouse, RX 100 Pigeons & Electric Pole Ants',
    theme: 'Aug 10 Walk',
    summary:
      'An RX 100 scattering hundreds of pigeons onto paan-stained red poles beneath Big Brother CCTV, and an electrified dead pigeon surrendering its body to zillions of black ants (GAME SET MATCH).',
  },
  {
    id: 'book2-05-pon-kerouac',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 19–20',
    title: 'Pon (Tap Something Lightly), 90s Shower & Paper Crown',
    theme: 'Algae-Green Wall',
    summary:
      'Linking Japanese pon and reggae “pon di road” to an algae-green bathroom shower tapping a baby’s head, paper crown, cardigan, and monkey on shoulder.',
    quote: '“Me and Jack Kerouac are same / Disagree. Lightly.”',
  },
  {
    id: 'book2-06-thar-jasmine',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 21–24',
    title: 'Flood Files (Munni Nayak) & I Love Jasmine',
    theme: 'Aug 12–15',
    summary:
      'Driving a white Thar to a roadless tribal village with tall cell towers, paired with a stainless oval jasmine plate, resistive red sticker, shiny black hairpin, and three marriage knots.',
    quote: '“In the endless garden of flowers, he always picks her, Jasmine.”',
  },
  {
    id: 'book2-07-shouting-freedom',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 25–32',
    title: 'Room Cleaner on Stairs, Joshua Idehen, Nellu & Great Freedom',
    theme: 'Aug 17–22',
    summary:
      'Six-floor silence over a weeping room cleaner, Joshua Idehen’s “Mums Does the Washing”, the boiled nellu parable on cinema-politicians, and Franz & Viktor in Great Freedom.',
  },
  {
    id: 'book2-08-happy-collage',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 33–35',
    title: 'Happy Together (1997), Demons, Nilofar & Physical Collage',
    theme: '96 Min Cinema',
    summary:
      'Wong Kar-wai’s Iguazu lamp (“I miss being the bird again”), Dostoevsky’s Marya & Shatov, Nellai vadai cravings outside Nilofar, FIP radio, and paper cutouts.',
    quote: '“Everything is a circle.”',
  },
  {
    id: 'book2-09-mangalore-netravathi',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 36–41',
    title: 'Mangalore Two Quiet Years, Netravathi Bridge & Red Almond Dunes',
    theme: 'West Coast',
    summary:
      'Responsive CSS memories meeting Kudremukh, Kumara Parvatha, Hindi auto-stand cadence (“Auto auto auto anna”), and dreaming of a treehouse on red almond dunes.',
  },
  {
    id: 'book2-10-tirunelveli-12noon',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 42–46',
    title: 'At 12 Noon (Hero Cycle Poooopeeeeeee), Orange Moon & 120 KMPH Myna',
    theme: 'Sep 02–23',
    summary:
      'Yellow checked half-shirt, green/white Hero mudguard honking at TV villains, shattered mango ice cream, Orange Moon over Melmaruvathur, 120 kmph Myna impact, and two-piece millipede.',
  },
  {
    id: 'book2-11-blackberry-mothing',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 47–65',
    title: '3 AM Bots vs BlackBerry, Iron Shield, Mockpoet & Double Slash //',
    theme: 'Oct–Nov 2025',
    summary:
      'Trading Copilot agent edits for a BlackBerry keypad in a eucalyptus grove; Tirunelveli root canal; Mockpoet & Mothing orchestra; Mani the goat; Aki Kaurismäki; and // focus between eyebrows.',
  },
  {
    id: 'book2-12-blindfish-snail',
    source: 'book',
    bookPart: 2,
    ref: 'Pt.2 · p. 66–77',
    title: 'Zero-DB Gist Apps, Hemingway Horses, Blind Fish & Dec 01 Snail',
    theme: '2025–Dec 2026',
    summary:
      'Building yearprogress, articlay, gitog & mockpoet on GitHub Gists; nebulizer grey moustache; agents.md “horses running on the footer section”; and stepping on a crisp snail in Dec 2026 rain.',
    quote: '“Rest in peace, snail.”',
  },

  // PAPPATER / NOTES (5 ENTRIES)
  {
    id: 'notes-01-blank-man',
    source: 'notes',
    ref: 'Nov 2026',
    title: 'வெற்று மனிதன் / The Blank Man (Ep. 01 & 02)',
    theme: 'Notes · Tamil',
    summary:
      'A 35-year-old unscripted observer walking through a Tamil Nadu death house (saavu veedu) and a morning government hospital corridor clutching blue slips.',
  },
  {
    id: 'notes-02-storesync',
    source: 'notes',
    ref: 'Nov 2026',
    title: "StoreSync — Why a Local Counter Shouldn't Wait for Cloud",
    theme: 'Notes · Code & Craft',
    summary:
      'Offline-first SQLite in WAL mode over shop Wi-Fi LAN paired with Kadan Kanakku ledgers for billing queues that cannot stall.',
  },
  {
    id: 'notes-03-crib-shop',
    source: 'notes',
    ref: 'Nov 2026',
    title: 'CribWatch (01:00 AM) & ShopCast Counter Display',
    theme: 'Notes · Code & Craft',
    summary:
      'A dim non-glaring midnight room monitor beside a signboard-simple counter display built to keep running when Wi-Fi drops.',
  },
  {
    id: 'notes-04-foggy-ugly',
    source: 'notes',
    ref: '2025–2026',
    title: 'Foggy Furlough, But UGLY & The Snail',
    theme: 'Notes · Essays',
    summary:
      'Bhubaneswar–Kakinada fog and paneer pasta, monsoon moths dancing beneath a porch bulb, orange moon over wet clay, and saving a snail crossing the road.',
  },
  {
    id: 'notes-05-bw-yogyam',
    source: 'notes',
    ref: '2025–2026',
    title: 'யோக்கியம் இல்லை, Black & White & Monochrome Cinema',
    theme: 'Notes · Reflections',
    summary:
      'Separating private intention from action, plain HTML/CSS staying untouched across decades, and monochrome studies of The Girl with the Needle and Great Freedom.',
  },

  // UX & POSTER STUDIES (4 CURATED GROUPS)
  {
    id: 'ux-01-oralis',
    source: 'ux',
    ref: 'UX · 01',
    title: 'Project den / Oralis (140.36 -÷ 10.9°)',
    theme: 'Modular Grid UX',
    summary:
      'Asymmetric Swiss wireframe pairing hairline rounded frames, Turkish verse, Unicode glyphs Ω≈ç√∫˜µ÷åß∂f, ¥ mark, and sliced monochrome portrait.',
    quote: '“Eğer denizcilerle arkadaş olursan zayıf olduğunu düşünüp senden nefret ederler.”',
    imageUrl: '/assets/aistudio/den_03f9650a.png',
  },
  {
    id: 'ux-02-poikalkuthirai',
    source: 'ux',
    ref: 'UX · 02',
    title: 'POIKALKUTHIRAI · ACTION TIME VISION (WED :18)',
    theme: 'Grid & Folklore UX',
    summary:
      'Perspective grid framing etched Tamil dummy-horse folk performer alongside illustrated Koi carp and sketched character head.',
    imageUrl: '/assets/aistudio/Poikalkuthirai-1_10890620.png',
  },
  {
    id: 'ux-03-human-008',
    source: 'ux',
    ref: 'UX · 03',
    title: 'Human Being ® Σ · 008 REVIVAL> & L’attore (1893)',
    theme: 'Brutalist UI Specimen',
    summary:
      'Postal stamp [0•†], fingerprint & cow glyphs, 100% DIMENSION spine, Italian Stroheim prose, ¥ halftone block, and barcode strip.',
    imageUrl: '/assets/aistudio/human_a643cb37.png',
  },
  {
    id: 'ux-04-enclume-desingner',
    source: 'ux',
    ref: 'UX · 04',
    title: 'Enclume (1938–1944), Pirates’ Song & Everyone Is a Desingner',
    theme: 'Typographic Posters',
    summary:
      'Diagonal crimson/white split (“Encl / um / e.”, ISBN 2-07-030065-X), curved 1828 Pirates’ Song blocks, and minimalist black-on-white X/O manifesto.',
    imageUrl: '/assets/aistudio/encl_3384ed5c.png',
  },
];
