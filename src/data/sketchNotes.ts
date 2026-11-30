export interface BookMeta {
  title: string;
  subtitle: string;
  pages: number;
  sizeLabel: string;
  pdfUrl: string;
  filename: string;
  epigraph: string;
  epigraphSource: string;
}

export const BOOK_META: BookMeta = {
  title: 'Archive of a clueless man.',
  subtitle:
    '138 pages of hand-assembled stories, Tamil Nadu road notes, Irbit fiction, reading margins & monochrome ink.',
  pages: 138,
  sizeLabel: '36 MB · PDF',
  pdfUrl: '/assets/aistudio/Aoasm_mergedV1_78227cee.pdf',
  filename: 'Archive-of-a-clueless-man-pappater.pdf',
  epigraph: '“Going round and round like a squirrel on a wheel.”',
  epigraphSource: 'Fyodor Dostoevsky, Crime and Punishment · Book p. 6 (1821)',
};

export interface InkHotspot {
  id: string;
  source: 'book' | 'notes' | 'ux';
  tag: string;
  title: string;
  meta: string;
  excerpt: string;
}

// 16 Hotspots: 12 from the Book (75%) + 4 from Notes & UX (25%)
export const INK_HOTSPOTS: InkHotspot[] = [
  {
    id: 'pappater',
    source: 'book',
    tag: 'PAPPATER© · BOOK P. 94 · 1821',
    title: 'pa / pp / at / er. — Tile Wire & Dostoevsky 1821',
    meta: 'Archive of a clueless man · 138 Pages',
    excerpt:
      'Scribbling across tiles with an iron wire, stacking pa / pp / at / er. beside Fyodor Dostoevsky 1821, and keeping 138 pages of raw observations unpolished.',
  },
  {
    id: 'archive-book',
    source: 'book',
    tag: 'BOOK P. 1–6 · SQUIRREL ON A WHEEL',
    title: 'Archive of a clueless man. — Full Manuscript (138p)',
    meta: 'Book Opening · PDF Download',
    excerpt:
      'Opens with ///, cameraman and cotton-plant collages, and Crime and Punishment: “Going round and round like a squirrel on a wheel.”',
  },
  {
    id: 'unconscious',
    source: 'book',
    tag: 'BOOK P. 4–5 · 35 CROCODILES',
    title: 'It Was Unconscious — Tea Master & Blue Hillside Gate',
    meta: 'Book Vignette · p. 4–5',
    excerpt:
      'Tea master banging glass with rudraksha & red kungumam, guilt over whether the blue red-bordered farm gate stayed shut, and hatching 35 dwarf crocodile eggs.',
  },
  {
    id: 'yossarian',
    source: 'book',
    tag: 'BOOK P. 11 · YOSSARIAN THE SPIDER',
    title: 'I Was Walking — Ant, Wall Spider & Outside Sin',
    meta: 'Book Observation · p. 11',
    excerpt:
      'Watching a small ant carry dry leaves, naming the quiet wall spider Yossarian, and stepping deliberately outside Karma and Sin.',
  },
  {
    id: 'tea-factory',
    source: 'book',
    tag: 'BOOK P. 12–17 · DEER FAWN · MIST',
    title: 'An Old Abandoned Tea Factory & Flooded Plantation',
    meta: 'Book Hills · p. 12–17',
    excerpt:
      'Rescuing a bleeding deer fawn from a pit, then killing the engine to coast downhill through landslide mist past an uprooted peacock-patterned tree.',
  },
  {
    id: 'amare',
    source: 'book',
    tag: 'BOOK P. 19–21 · IRBIT · ZEVER OXEN',
    title: "Hi, I'm Amare — Four Ropes & Doctor Zhivago",
    meta: 'Book Fiction · p. 19–21',
    excerpt:
      'Irbit, Russia: a dead tree tied with four ropes, Zever the oxen (“god of thorns”), an old Moscow crawler tractor, burying Isabis & Ma, reading by candlelight.',
  },
  {
    id: 'cozy-room',
    source: 'book',
    tag: 'BOOK P. 18, 24–30, 96 · 00:28 BLUES',
    title: 'Tiny Cozy Room — Walkman, Ceylon FM & Harmonica',
    meta: 'Book Nocturne · p. 24–30, 96–97',
    excerpt:
      'CRT TV, Ceylon FM, Walkman holding ten songs, typewriter, metronome, fish tank bubbles, D/G/C harmonica blues at 00:28, and a cat at the street coffee stall.',
  },
  {
    id: 'pulicat-ecr',
    source: 'book',
    tag: 'BOOK P. 46–47, 59–64 · PULICAT · ECR',
    title: 'Anything Can Cross — Tharangambadi, Poondi & Ennore',
    meta: 'Book Road Notes · p. 36–64',
    excerpt:
      'Skipping NH bypasses to Pondicherry, Poompuhar murals & Danish fort, Raj Kumar at Adhavan rice mill to Pulicat lighthouse, nodding cow, and Vel Talkies.',
  },
  {
    id: 'cat-head',
    source: 'book',
    tag: 'BOOK P. 73, 86–89 · 3/4 ACHE · 50 BOOKS',
    title: '3/4 Ache / 1/4 Art, Deepam Hay & 50 Blind Used Books',
    meta: 'Book Memory · p. 73–89',
    excerpt:
      'Wisdom tooth ache beside Cat Head (“cats are indirectly ruling humans”), rusted 2000s bike & deaf father, and buying 1984 & No Longer Human unread.',
  },
  {
    id: 'dizzy-sky',
    source: 'book',
    tag: 'BOOK P. 102–103 · DHANUSHKODI · PAMBAN',
    title: 'The Blue Dizzy Sky — Pamban Sunset & Seashells',
    meta: 'Book Southern Coast · p. 102–103',
    excerpt:
      'From Trivandrum coastal graveyards past windmills and Ervadi Dargah onto the Pamban sunset rail bridge and Dhanushkodi shore: “Wish I was a fisherman.”',
  },
  {
    id: 'panruti',
    source: 'book',
    tag: 'BOOK P. 106–107 · PANRUTI · 3 RATS',
    title: 'Feb 03, 2024 — Kedilam Crossroad & Vaadivasal',
    meta: 'Book Field Note · p. 106–107',
    excerpt:
      'An old tender-coconut seller with three rats by a drumstick tree, seven men and a vibing cat at Kedilam crossroad, and picking up Vaadivasal in Villupuram.',
  },
  {
    id: 'idiot-dharma',
    source: 'book',
    tag: 'BOOK P. 113–128 · 59.91% DHARMA',
    title: 'The Idiot, Amma Vanthal & Madras High Court',
    meta: 'Book Literature & Law · p. 113–128',
    excerpt:
      'Myshkin & Rogozhin notes, Kollidam tharaipalam stream, Appu & Indhu, a 59.91% rounding case (“What feels right is dharma”), and அவரின் முகத்தில் வன்மம்.',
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
    meta: 'Book p. 41–42 & UX Grids',
    excerpt:
      'Etched Tamil Poikkal Kuthirai dancer and swimming carp inside perspective grids, paired with Enclume (1938–1944) and curved Pirates’ Song lettering.',
  },
];

export interface ArchiveEntry {
  id: string;
  source: 'book' | 'notes' | 'ux';
  ref: string;
  title: string;
  theme: string;
  summary: string;
  quote?: string;
  imageUrl?: string;
}

// 36 Total Entries: 27 Book Chapters (75%) + 5 Notes (14%) + 4 UX Studies (11%) = 75% Book / 25% Rest
export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  // BOOK (27 ENTRIES — 75%)
  {
    id: 'book-01-opening',
    source: 'book',
    ref: 'p. 1–3',
    title: '/// · Archive of a clueless man. & Cameraman Collage',
    theme: 'Book Opening',
    summary:
      'Begins starkly with three slashes (///), hand-set title plate, and an opening montage pairing a monochrome cameraman with a seated portrait and cotton plant.',
  },
  {
    id: 'book-02-unconscious',
    source: 'book',
    ref: 'p. 4–5',
    title: 'It was unconscious — Tea Master & 35 Crocodiles',
    theme: 'Vignettes',
    summary:
      'A tea master banging glasses with rudraksha and vibhuti-kungumam, lingering worry over a blue-painted red-bordered hill gate, village justice, and a 40-year-old hatching 35 dwarf crocodile eggs over 90 days.',
  },
  {
    id: 'book-03-epigraph',
    source: 'book',
    ref: 'p. 6',
    title: 'Crime and Punishment · 1821 Squirrel on a Wheel',
    theme: 'Epigraph',
    summary:
      'Full-page Dostoevsky typographic study anchoring the circular, restless mood of the entire manuscript.',
    quote: '“Going round and round like a squirrel on a wheel.”',
  },
  {
    id: 'book-04-troubling',
    source: 'book',
    ref: 'p. 7–8',
    title: 'People, why are people troubling people?',
    theme: 'Night Walk',
    summary:
      'Walking alone at night jamming harmonica riffs (“empty with soul”) that outlast Beethoven, observing two town archetypes: aloof from cause versus indifferent to effect.',
  },
  {
    id: 'book-05-stage',
    source: 'book',
    ref: 'p. 9',
    title: "It's the stage",
    theme: 'Observation',
    summary:
      'Believing for a split second you have reached nirvana until your legs quietly give out—leaving only one rule: “just go in a flow.”',
  },
  {
    id: 'book-06-that-day',
    source: 'book',
    ref: 'p. 10',
    title: 'That day was — Bleach Bus at 10 AM',
    theme: 'Lockdown Memory',
    summary:
      'A 10 AM phone call about a suicide right as interstate borders slammed shut; backpacks and an entire bus sprayed in bleach with one masked passenger inside.',
  },
  {
    id: 'book-07-yossarian',
    source: 'book',
    ref: 'p. 11',
    title: 'I was walking — Yossarian the Wall Spider',
    theme: 'Observations',
    summary:
      'Stopping to watch an ant carry dry leaves, naming the bedroom wall spider Yossarian, and stepping cleanly outside inherited Karma and Sin.',
  },
  {
    id: 'book-08-flooded-work',
    source: 'book',
    ref: 'p. 12–13',
    title: 'People / Right now we — Flooded Plantation',
    theme: 'Self-Acceptance',
    summary:
      'Flooded riverbanks and a dead tea estate opening into quiet acceptance of decades of imperfect, unfinished craft.',
  },
  {
    id: 'book-09-ishmael',
    source: 'book',
    ref: 'p. 14',
    title: 'Call me Ishmael — Moby Dick Study',
    theme: 'Reading Note',
    summary:
      'Melville’s whale study folded into the early manuscript pages as an anchor for scale, obsession, and drift.',
  },
  {
    id: 'book-10-tea-factory',
    source: 'book',
    ref: 'p. 17',
    title: 'An old abandoned tea factory',
    theme: 'Western Ghats',
    summary:
      'Pulling a bleeding deer fawn out of a roadside pit, cutting the engine, and coasting downhill silently through landslide mist past an uprooted peacock-patterned tree.',
  },
  {
    id: 'book-11-aint-got-any',
    source: 'book',
    ref: 'p. 18',
    title: "Ain't got any (00:28) & [kʁwasã]",
    theme: 'Late Night',
    summary:
      '00:28 in front of the Mac, crickets outside, The Kinks on loop, rough notes typed in Google Keep opposite a phonetic [kʁwasã] Croissant specimen.',
  },
  {
    id: 'book-12-amare',
    source: 'book',
    ref: 'p. 19–21',
    title: "Hi, I'm Amare — Irbit & Zever the Oxen",
    theme: 'Short Fiction',
    summary:
      'In Irbit, Russia: a dead tree strung with four ropes, Zever (“god of thorns”), Incitatus, a Moscow crawler tractor, burying Isabis & Ma, and Doctor Zhivago by candlelight.',
  },
  {
    id: 'book-13-machinery',
    source: 'book',
    ref: 'p. 22–23',
    title: 'The machinery sounds / Cemetery & Bungalow',
    theme: 'Surreal',
    summary:
      'A 120 km/hr cyclone lighthouse blaring 80s funk, a female mask & wall clock in 70s–80s Russian twilight, and a surreal escape down cemetery stairs.',
  },
  {
    id: 'book-14-cozy-room',
    source: 'book',
    ref: 'p. 24–30',
    title: '80s/90s Physical Objects & Tiny Cozy Room',
    theme: 'Artifacts',
    summary:
      'CRT television static, Ceylon FM, Walkman capped at ten songs, folded paper maps, typewriter ribbon, metronome, dim yellow light, 24/7 blues, aquarium bubbles, cat, keyboard & harmonica.',
  },
  {
    id: 'book-15-reading-margins',
    source: 'book',
    ref: 'p. 31–33, 37–39',
    title: 'Cassava Democracy, Frida 1945 & Buster Scruggs',
    theme: 'Book & Film Notes',
    summary:
      'Marginalia on The Boy Who Harnessed the Wind (“Democracy is like imported cassava”), The Invisible Man, Red Badge of Courage, Frida Kahlo (1945), Brita Olofsdotter (1569), and Kite Runner.',
  },
  {
    id: 'book-16-poondi-vel',
    source: 'book',
    ref: 'p. 36, 62–64',
    title: 'Already 30 / Sambar Sadham & Poondi Lake',
    theme: 'Highway Nocturne',
    summary:
      'Green-lit trucker highway dhabas, RedBull at Shell Select at 1:30, Poondi lake looking like a drunken man, drishti bommai, Vel Talkies, Satyavedu clock tower, and Tambaram–Arakkonam tracks.',
  },
  {
    id: 'book-17-koi-purple',
    source: 'book',
    ref: 'p. 41–42',
    title: 'Painting Koi Purple & Poikkal Kuthirai',
    theme: 'Book Typography',
    summary:
      'Purple-on-black KOI spread paired with Poikkal Kuthirai figurework stamped WEDNESDAY :18 and ACTION TIME VISION.',
  },
  {
    id: 'book-18-fakeleghorse-1',
    source: 'book',
    ref: 'p. 43, 50',
    title: 'Fakeleghorse — Non-Political Digest',
    theme: 'Book Zine',
    summary:
      'A hand-curated dispatch built without algorithms: jazz, cinema notes, and calm weekly picks.',
    quote: '“Handpicked stuff from a horse. Not a bot.”',
  },
  {
    id: 'book-19-ecr-cross',
    source: 'book',
    ref: 'p. 46–47',
    title: 'Anything can cross — Solo ECR Coastal Drive',
    theme: 'Coastline',
    summary:
      'Skipping fast NH bypasses to drive slowly through Pondicherry, Vaitheeswarar koil, Poompuhar post-tsunami wall murals, Tharangambadi’s old Danish fort & church, and Karaikkal.',
  },
  {
    id: 'book-20-pulicat-run',
    source: 'book',
    ref: 'p. 59–61',
    title: 'Minjur → Pulicat Lighthouse & Ennore Smoke',
    theme: 'Field Route',
    summary:
      'Meeting Raj Kumar (prawns & masonry) outside the yellow Adhavan rice mill, riding past Pazhaverkadu lighthouse, a blessed cow nodding YES, and Ennore thermal plant.',
  },
  {
    id: 'book-21-pappater-tile',
    source: 'book',
    ref: 'p. 70, 93–94',
    title: 'Iron Wire on Tiles & pa / pp / at / er. (1821)',
    theme: 'Identity & Design',
    summary:
      '“EVERYONE IS A DESIGNER” manifesto, scratching marks on floor tiles with an iron wire, and stacking pa / pp / at / er. beside Fyodor Dostoevsky 1821.',
  },
  {
    id: 'book-22-cat-head',
    source: 'book',
    ref: 'p. 73',
    title: 'The pain is (3/4 Ache / 1/4 Art / Cat Head)',
    theme: 'Cartoons',
    summary:
      'Measuring wisdom tooth ache (3/4) against creative urge (1/4), sketched with Radio-Head, Goat Head, Horse Head, and Cat Head (“cats are indirectly ruling humans”).',
  },
  {
    id: 'book-23-deepam-books',
    source: 'book',
    ref: 'p. 86–89',
    title: 'Deepam Hay & 50 Used Books Bought Blind',
    theme: 'Memory & Reading',
    summary:
      '“Andha light oru masam eriyala thambi” (rusted 2000s bike, deaf father, tooth memory) followed by buying 50 used books unread, pulling out 1984 and No Longer Human.',
  },
  {
    id: 'book-24-blues-cat',
    source: 'book',
    ref: 'p. 96–97',
    title: 'Blues is everywhere — D/G/C & Coffee Stall',
    theme: 'Night Music',
    summary:
      'Playing D/G/C blues in a dim room surrounded by masks and aquarium bubbles, then sitting opposite a quiet street cat at a roadside coffee stall.',
  },
  {
    id: 'book-25-dizzy-sky',
    source: 'book',
    ref: 'p. 102–103',
    title: 'The blue dizzy sky — Pamban & Dhanushkodi',
    theme: 'Southern End',
    summary:
      'Trivandrum coastal graveyards to wind turbines, Ervadi Dargah, Pamban sunset rail bridge, and gathering seashells in Dhanushkodi.',
    quote: '“Wish I was a fisherman.”',
  },
  {
    id: 'book-26-panruti-jawadhu',
    source: 'book',
    ref: 'p. 106–109',
    title: 'Panruti (3 Rats & Kedilam) + Jawadhu Jan ’23',
    theme: 'Field Notes',
    summary:
      'Old tender-coconut man by a drumstick tree with three rats, seven men and a vibing cat at Kedilam crossroad, Villupuram book fair (Vaadivasal), and Jawadhu Hills mist.',
  },
  {
    id: 'book-27-idiot-dharma',
    source: 'book',
    ref: 'p. 113–137',
    title: 'The Idiot, Amma Vanthal, 59.91% Dharma & Tirukkural',
    theme: 'Literature & Law',
    summary:
      'Detailed chapter notes on Myshkin & Rogozhin, Kollidam tharaipalam, Appu & Indhu, Madras High Court 59.91% rounding case (“What feels right is dharma”), முகத்தில் வன்மம், Uptown Groove, Tokyo Olympiad, First Cow & Tirukkural.',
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

  // UX & POSTER STUDIES (4 CURATED GROUPS COVERING REMAINING WORKS)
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
