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
  subtitle: 'Raw essays, coastal Tamil Nadu field notes, Dostoevsky margins & monochrome collages.',
  pages: 138,
  sizeLabel: '36 MB · PDF',
  pdfUrl: '/assets/aistudio/Aoasm_mergedV1_78227cee.pdf',
  filename: 'Archive-of-a-clueless-man-pappater.pdf',
  epigraph: '“Going round and round like a squirrel on a wheel.”',
  epigraphSource: 'Fyodor Dostoevsky, Crime and Punishment · Book p. 6 (1821)',
};

export interface InkHotspot {
  id: string;
  source: 'book' | 'notes' | 'both';
  tag: string;
  title: string;
  meta: string;
  excerpt: string;
}

export const INK_HOTSPOTS: InkHotspot[] = [
  {
    id: 'pappater',
    source: 'both',
    tag: 'PAPPATER© · 1821 · 138P · 74',
    title: 'pa / pp / at / er. — Book & Raw Markdown Archive',
    meta: 'Book p. 94 & Notes · 2022–2026',
    excerpt:
      'Scribbling with iron wire on tiles, stacking letters beside Fyodor Dostoevsky 1821, and keeping 138 book pages alongside 74 static notes unpolished.',
  },
  {
    id: 'archive-book',
    source: 'book',
    tag: 'ARCHIVE OF A CLUELESS MAN · 138P',
    title: 'Full Manuscript PDF — Ink, Travelogues & Margins',
    meta: 'Self-Published PDF · 36 MB',
    excerpt:
      '138 pages of hand-assembled collages, Irbit fiction, Tamil Nadu highway runs, reading margins on The Idiot & 1984, and nocturnal blues in a dim yellow room.',
  },
  {
    id: 'unconscious',
    source: 'book',
    tag: 'BOOK P. 4–5 · 35 CROCODILES',
    title: 'It Was Unconscious — Blue Gate & Tea Master',
    meta: 'Book Manuscript · p. 4–5',
    excerpt:
      'A tea master banging glasses with rudraksha and red kungumam, worrying whether the blue hillside gate was shut, and a pale man hatching 35 dwarf crocodile eggs.',
  },
  {
    id: 'yossarian',
    source: 'book',
    tag: 'BOOK P. 11 · YOSSARIAN THE SPIDER',
    title: 'I Was Walking — Naming the Wall Spider',
    meta: 'Book Manuscript · p. 11',
    excerpt:
      'Watching a small ant carry dry leaves, naming the quiet spider on the wall Yossarian, and stepping cleanly outside Karma and Sin.',
  },
  {
    id: 'cat-head',
    source: 'book',
    tag: 'BOOK P. 73 · 3/4 ACHE · 1/4 ART',
    title: 'The Pain Is — Goat Head, Horse Head, Cat Head',
    meta: 'Book Manuscript · p. 73',
    excerpt:
      'Three-quarters wisdom tooth ache against one-quarter creative urge—sketched beside Radio-Head and Cat Head, because cats are indirectly ruling humans.',
  },
  {
    id: 'amare',
    source: 'book',
    tag: 'BOOK P. 19–21 · IRBIT · ZEVER OXEN',
    title: "Hi, I'm Amare — Crawler Tractor & Candlelight",
    meta: 'Book Fiction · p. 19–21',
    excerpt:
      'Irbit, Russia: a dead tree tied with four ropes, Zever the oxen (“god of thorns”), an old Moscow crawler tractor, and Doctor Zhivago read by candlelight.',
  },
  {
    id: 'dizzy-sky',
    source: 'book',
    tag: 'BOOK P. 102–103 · DHANUSHKODI',
    title: 'The Blue Dizzy Sky — Pamban Sunset & Seashells',
    meta: 'Coastal Ride · p. 102–103',
    excerpt:
      'From Trivandrum coastal graveyards past windmills and Ervadi Dargah to the Pamban sunset train and Dhanushkodi shore: “Wish I was a fisherman.”',
  },
  {
    id: 'fakeleghorse',
    source: 'book',
    tag: 'BOOK P. 43, 50, 129–137 · FAKELEGHORSE',
    title: 'Issues 01–03 — Handpicked Stuff From a Horse. Not a Bot.',
    meta: 'Book Zine · Tirukkural & Jazz',
    excerpt:
      'Uptown Groove (“All Blues”), Tokyo Olympiad, Kelly Reichardt’s First Cow, Poikkal Kuthirai koi studies, and Tirukkural couplets set in raw black ink.',
  },
  {
    id: 'panruti',
    source: 'book',
    tag: 'BOOK P. 106–107 · PANRUTI · 3 RATS',
    title: 'Feb 03, 2024 — Kedilam Crossroad & Vaadivasal',
    meta: 'Field Dispatch · p. 106–107',
    excerpt:
      'An old tender-coconut seller under a drumstick tree with three rats, seven men and a vibing cat at Kedilam crossroad, and picking up Vaadivasal in Villupuram.',
  },
  {
    id: 'cozy-room',
    source: 'book',
    tag: 'BOOK P. 24–30, 96–97 · 00:28 BLUES',
    title: 'Tiny Cozy Room — Walkman, Harmonica & Fish Tank',
    meta: 'Nocturnal Notes · p. 18, 24–30, 96',
    excerpt:
      'Dim yellow bulb, Ceylon FM, Walkman holding ten songs, typewriter, metronome, aquarium bubbles, D/G/C blues on harmonica, and a cat across the tea stall.',
  },
  {
    id: 'idiot-notes',
    source: 'book',
    tag: 'BOOK P. 113–128 · 59.91% DHARMA',
    title: 'The Idiot, Amma Vanthal & Madras High Court',
    meta: 'Reading Margins · p. 113–128',
    excerpt:
      'Chapter margins on Myshkin & Rogozhin, Kollidam tharaipalam stream, Appu & Indhu, a 59.91% rounding judgment (“What feels right is dharma”), and முகத்தில் வன்மம்.',
  },
  {
    id: 'blank-man',
    source: 'notes',
    tag: 'வெற்று மனிதன் · THE BLANK MAN',
    title: 'Ep. 01 & 02 — Death House & Corridor of Blue Slips',
    meta: 'Notes Tamil · Nov 2026',
    excerpt:
      'A 35-year-old blank-slate observer stepping unscripted into a Tamil Nadu saavu veedu and an early-morning government hospital outpatient hall.',
  },
  {
    id: 'storesync',
    source: 'notes',
    tag: 'STORESYNC · கடன் கணக்கு',
    title: "Why a Local Counter Shouldn't Wait for the Cloud",
    meta: 'Notes Code & Craft · Nov 2026',
    excerpt:
      'Local SQLite in WAL mode over shop Wi-Fi LAN with Kadan Kanakku ledgers—built for billing queues that cannot wait thirty seconds for fiber.',
  },
  {
    id: 'cribwatch',
    source: 'notes',
    tag: 'CRIBWATCH · 01:00 AM',
    title: 'Quiet Eyes for Midnight Hours',
    meta: 'Notes Code & Craft · Nov 2026',
    excerpt:
      'A dim, low-noise room monitor built for two in the night—when eyes are half-shut and you want zero glaring screens or loud cloud telemetry.',
  },
  {
    id: 'shopcast',
    source: 'notes',
    tag: 'SHOPCAST · TUBE LIGHT',
    title: 'Keeping the Counter Screen Alive',
    meta: 'Notes Code & Craft · Nov 2026',
    excerpt:
      'Stripped down like a hand-painted signboard beside a cash register—clear from ten feet away even when the ceiling fan rattles and Wi-Fi drops.',
  },
  {
    id: 'but-ugly',
    source: 'both',
    tag: 'MONSOON MOTHS · THE SNAIL',
    title: 'But UGLY, Foggy Furlough & Black & White',
    meta: 'Notes · 2025–2026',
    excerpt:
      'Monsoon moths dancing beneath a dim porch bulb, Bhubaneswar–Kakinada fog with paneer pasta, saving a snail under an orange moon, and plain HTML.',
  },
];

export interface ArchiveEntry {
  id: string;
  source: 'book' | 'notes';
  ref: string;
  title: string;
  theme: string;
  summary: string;
  quote?: string;
}

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: 'book-epigraph',
    source: 'book',
    ref: 'p. 1–6',
    title: 'Archive of a clueless man. & 1821 Epigraph',
    theme: 'Book Opening',
    summary:
      'Opens with “///”, cameraman and cotton-plant collages, and a 1821 typographic poster pairing Dostoevsky with restless circular motion.',
    quote: '“Going round and round like a squirrel on a wheel.”',
  },
  {
    id: 'book-unconscious',
    source: 'book',
    ref: 'p. 4–5',
    title: 'It was unconscious',
    theme: 'Vignettes',
    summary:
      'A tea master banging glasses with rudraksha and red kungumam; lingering guilt over a blue-painted red-bordered hill gate; a 40-year-old hatching 35 dwarf crocodile eggs over 90 days and paying for two teas.',
  },
  {
    id: 'book-troubling',
    source: 'book',
    ref: 'p. 7–9',
    title: 'People, why are people troubling people? & The Stage',
    theme: 'Nocturne',
    summary:
      'Midnight walk jamming harmonica riffs (“empty with soul”) that beat Beethoven, dividing town passersby into aloof from cause or indifferent to effect until legs faint: “just go in a flow.”',
  },
  {
    id: 'book-bleach-bus',
    source: 'book',
    ref: 'p. 10',
    title: 'That day was',
    theme: 'Memory',
    summary:
      'A 10 AM phone call about a suicide at the edge of an interstate lockdown—backpacks and a whole bus sprayed down in bleach while riding as the lone masked passenger.',
  },
  {
    id: 'book-yossarian',
    source: 'book',
    ref: 'p. 11',
    title: 'I was walking — Yossarian',
    theme: 'Observations',
    summary:
      'Following an ant hauling dry leaves and naming the room wall spider Yossarian, choosing deliberate wonder over Karma and Sin.',
  },
  {
    id: 'book-tea-factory',
    source: 'book',
    ref: 'p. 12–17',
    title: 'Flooded Plantation & An Old Abandoned Tea Factory',
    theme: 'Hills',
    summary:
      'Rescuing a bleeding deer fawn from a pit, killing the engine to coast downhill through landslide mist past an uprooted one-storey peacock-patterned tree.',
  },
  {
    id: 'book-aint-got-any',
    source: 'book',
    ref: 'p. 18',
    title: "Ain't got any (00:28)",
    theme: 'Late Night',
    summary:
      '00:28 in front of the Mac with crickets and The Kinks on loop, jotting fragments in Google Keep beside a typographic [kʁwasã] croissant specimen.',
  },
  {
    id: 'book-amare',
    source: 'book',
    ref: 'p. 19–21',
    title: "Hi, I'm Amare",
    theme: 'Fiction · Irbit',
    summary:
      'In Irbit, Russia: a dead tree hung with four ropes, Zever the oxen (“god of thorns”), Incitatus, an old Moscow crawler tractor, burying Isabis and Ma, and reading Doctor Zhivago by candlelight.',
  },
  {
    id: 'book-machinery',
    source: 'book',
    ref: 'p. 22–23',
    title: 'The machinery sounds / Cemetery & Bungalow',
    theme: 'Surreal',
    summary:
      'A 120 km/hr cyclone lighthouse set to 80s funk, a female mask beside a wall clock, and a surreal flight through a stone-throwing basement game and cemetery stairs.',
  },
  {
    id: 'book-cozy-tech',
    source: 'book',
    ref: 'p. 24–30',
    title: '80s/90s Physical Tech & Tiny Cozy Room',
    theme: 'Objects',
    summary:
      'CRT televisions, Ceylon FM static, a Walkman limited to ten songs, paper road maps, typewriter ribbon, metronome clicks, dim yellow light, aquarium bubbles, keyboard, cat, and harmonica.',
  },
  {
    id: 'book-reading-wall',
    source: 'book',
    ref: 'p. 31–39',
    title: 'Cassava, Frida Kahlo 1945 & Buster Scruggs',
    theme: 'Books & Film',
    summary:
      'Marginalia spanning The Boy Who Harnessed the Wind (“Democracy is like imported cassava”), The Invisible Man, Red Badge of Courage, Frida’s 1945 monkey portrait, Brita Olofsdotter (1569), and Kite Runner.',
  },
  {
    id: 'book-koi',
    source: 'book',
    ref: 'p. 14, 41–42',
    title: 'Call me Ishmael / Painting Koi Purple',
    theme: 'Graphic Study',
    summary:
      'Moby Dick whale notes paired with Poikkal Kuthirai and purple-on-black koi studies stamped WEDNESDAY :18 · ACTION TIME VISION.',
  },
  {
    id: 'book-ecr',
    source: 'book',
    ref: 'p. 46–47',
    title: 'Anything can cross (Solo ECR Run)',
    theme: 'Coast',
    summary:
      'Skipping NH bypasses for the older East Coast Road through Pondicherry, Vaitheeswarar koil, Poompuhar post-tsunami wall murals, Tharangambadi’s old Danish fort & church, and Karaikkal.',
  },
  {
    id: 'book-highway',
    source: 'book',
    ref: 'p. 36, 59–64',
    title: 'Pulicat, Poondi & Sambar Sadham',
    theme: 'Tamil Nadu Roads',
    summary:
      'Green-lit highway dhaba stops, Raj Kumar at yellow Adhavan rice mill (Minjur → Pulicat lighthouse, blessed nodding cow, Ennore thermal plant), RedBull at Shell Select 1:30, Poondi lake & Vel Talkies.',
  },
  {
    id: 'book-pappater-graphic',
    source: 'book',
    ref: 'p. 70, 93–94',
    title: 'EVERYONE IS A DESIGNER / pa-pp-at-er. 1821',
    theme: 'Typography',
    summary:
      'Scribbling with iron wire across floor tiles and stacking pa / pp / at / er. in stark black-and-red blocks beside Fyodor Dostoevsky 1821.',
  },
  {
    id: 'book-pain-cat-head',
    source: 'book',
    ref: 'p. 73, 86–89',
    title: '3/4 Ache / 1/4 Art, 50 Blind Books & Deepam Hay',
    theme: 'Ink & Pain',
    summary:
      'Wisdom tooth throbbing under Radio-Head / Horse Head / Cat Head cartoons, “Andha light oru masam eriyala thambi” (rusted 2000s bike & deaf father), and buying 50 used books like 1984 & No Longer Human blind.',
  },
  {
    id: 'book-dhanushkodi',
    source: 'book',
    ref: 'p. 102–103',
    title: 'The blue dizzy sky',
    theme: 'Southern Coast',
    summary:
      'Riding south past Trivandrum coastal graveyards, wind turbines, and Ervadi Dargah onto the Pamban sunset rail bridge into Dhanushkodi seashells.',
    quote: '“Wish I was a fisherman.”',
  },
  {
    id: 'book-panruti',
    source: 'book',
    ref: 'p. 106–107',
    title: 'Panruti (Feb 03, 2024)',
    theme: 'Field Note',
    summary:
      'Old tender-coconut seller with three rats by a drumstick tree, seven men and a vibing cat at Kedilam crossroad, and picking up C.S. Chellappa’s Vaadivasal at Villupuram book fair.',
  },
  {
    id: 'book-idiot-dharma',
    source: 'book',
    ref: 'p. 113–128',
    title: 'The Idiot Margins, Amma Vanthal & 59.91% Dharma',
    theme: 'Literature & Law',
    summary:
      'Prince Myshkin & Rogozhin notes, Kollidam tharaipalam stream, T. Janakiraman’s Appu & Indhu, Madras High Court 59.91% rounding case (“What feels right is dharma”), and அவரின் முகத்தில் வன்மம்.',
  },
  {
    id: 'book-fakeleghorse',
    source: 'book',
    ref: 'p. 43, 50, 129–137',
    title: 'Fakeleghorse Issues 1–3 & Tirukkural',
    theme: 'Zine Digest',
    summary:
      '“Handpicked stuff from a horse. Not a bot.” Featuring Miles Davis / Uptown Groove, Tokyo Olympiad, First Cow, and Tirukkural (அகழ்வாரைத் தாங்கும் நிலம்போல...).',
  },
  {
    id: 'notes-blank-man',
    source: 'notes',
    ref: 'Nov 2026',
    title: 'வெற்று மனிதன் / The Blank Man (Ep. 01 & 02)',
    theme: 'Notes · Tamil',
    summary:
      'A 35-year-old unscripted observer walking through a Tamil Nadu death house (saavu veedu) and a morning government hospital corridor clutching blue slips.',
  },
  {
    id: 'notes-tools',
    source: 'notes',
    ref: 'Nov 2026',
    title: 'StoreSync, CribWatch & ShopCast',
    theme: 'Notes · Software',
    summary:
      'Offline-first tools built for real rooms: SQLite WAL billing + Kadan Kanakku over shop LAN, a dim midnight baby monitor, and a bold counter display that works when Wi-Fi dies.',
  },
  {
    id: 'notes-foggy',
    source: 'notes',
    ref: '2025–2026',
    title: 'Foggy Furlough, But UGLY & The Snail',
    theme: 'Notes · Essays',
    summary:
      'Bhubaneswar–Kakinada fog and paneer pasta, monsoon moths dancing under a porch bulb, orange moon over wet clay, and saving a snail crossing the night road.',
  },
  {
    id: 'notes-yogyam',
    source: 'notes',
    ref: '2025–2026',
    title: 'யோக்கியம் இல்லை, Black & White & Monochrome Cinema',
    theme: 'Notes · Reflections',
    summary:
      'Separating intention from action, why white is powerless without black in plain HTML, and lingering chiaroscuro from The Girl with the Needle and Great Freedom.',
  },
];
