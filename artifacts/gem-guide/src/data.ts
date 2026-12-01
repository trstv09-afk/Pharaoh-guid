export type Artifact = {
  id: string
  name: string
  altName?: string
  dynasty: string
  era: string
  period: string
  material: string
  dimensions?: string
  found: string
  room: string
  summary: string
  highlights: string[]
  story: string[]
  funFact?: string
  glyph: string
  tone: string
}

export type Hall = {
  id: string
  name: string
  tagline: string
  floor: string
  theme: string
  description: string
  sections: string[]
  mustSee: string[]
  glyph: string
  tone: string
}

export const TONES: Record<string, { bg: string; fg: string; soft: string; border: string }> = {
  gold: { bg: '#B58A2E', fg: '#3B2B08', soft: '#F5E8C8', border: '#E3CC8E' },
  lapis: { bg: '#1E3A6E', fg: '#DCE6FA', soft: '#DCE6FA', border: '#4C6EB0' },
  turquoise: { bg: '#17706A', fg: '#062A28', soft: '#CDEAE7', border: '#54A79F' },
  carnelian: { bg: '#9A3B26', fg: '#FBEAE3', soft: '#FBEAE3', border: '#C8705A' },
  alabaster: { bg: '#8C7B5E', fg: '#2A241A', soft: '#EFE9DB', border: '#C4B694' },
  obsidian: { bg: '#3A3A44', fg: '#E8E8EE', soft: '#E2E2EA', border: '#6B6B7A' },
}

export const halls: Hall[] = [
  {
    id: 'tutankhamun',
    name: 'Tutankhamun Collection',
    tagline: 'The complete burial treasure of the boy king',
    floor: 'Ground floor',
    theme: 'gold',
    glyph: '𓂀',
    description:
      'For the first time since 1922, the entire tomb of Tutankhamun (KV62) is displayed together — more than 5,000 objects shown exactly as Howard Carter found them, gallery by gallery.',
    sections: [
      'Antechamber treasures and ritual beds',
      'The gold mask and inner coffins',
      'Jewelry, amulets and the throne',
      'Shrines, chariots and daily-use objects',
    ],
    mustSee: ['The Gold Mask', 'Nested Coffins', 'Golden Throne'],
    tone: 'gold',
  },
  {
    id: 'kings',
    name: 'Kings & Sculpture',
    tagline: 'Colossal statues across 3,000 years of pharaohs',
    floor: 'Ground floor',
    theme: 'alabaster',
    glyph: '𓁹',
    description:
      'A grand staircase of kings: colossal statues of Ramses II, Senusret III and the triad of Menkaure trace the evolution of royal image-making from Old Kingdom to the Ptolemies.',
    sections: [
      'Old Kingdom portraiture',
      'Middle Kingdom realism',
      'New Kingdom colossi',
      'Late Period revivals',
    ],
    mustSee: ['Colossus of Ramses II', 'Triad of Menkaure', 'Statue of Kaaper'],
    tone: 'alabaster',
  },
  {
    id: 'hidden',
    name: 'Hidden Things',
    tagline: 'Rare objects seen by almost no one until today',
    floor: 'Second floor',
    theme: 'lapis',
    glyph: '𓂉',
    description:
      'A dark, intimate gallery of pieces never or rarely exhibited: jewelry sketches, trial pieces, everyday tools and items whose stories were buried for millennia.',
    sections: [
      "Craftsmen's trial pieces",
      'Unpublished jewelry',
      'Daily life in the workmen’s village',
      'Conservation in progress',
    ],
    mustSee: ['Lotus-chalice pair', 'Scribe’s kit', 'Faience tiles'],
    tone: 'lapis',
  },
  {
    id: 'kingdoms',
    name: 'Kingdoms of Egypt',
    tagline: 'From unification to Cleopatra — the long story',
    floor: 'Second floor',
    theme: 'turquoise',
    glyph: '𓆓',
    description:
      'Chronological galleries walk you through the Old, Middle and New Kingdoms and beyond: writing, gods, warfare, and the daily life of a civilization that lasted three millennia.',
    sections: [
      'Unification and the Early Dynastic age',
      'The pyramids and the Old Kingdom',
      'Empire and gods of the New Kingdom',
      'Greco-Roman Egypt',
    ],
    mustSee: ['Narmer Palette cast', 'Book of the Dead papyri', 'Ptolemaic stelae'],
    tone: 'turquoise',
  },
  {
    id: 'texture',
    name: 'Texture & Color',
    tagline: 'Materials, pigments and the craftsman’s hand',
    floor: 'Second floor',
    theme: 'carnelian',
    glyph: '𓋴',
    description:
      'How the Egyptians made things: stone vessels, faience, textiles, pigments and woods — with touchable samples and microscope views of working marks.',
    sections: [
      'Stone vessel manufacture',
      'Faience and glass',
      'Textiles and basketry',
      'Pigments and painting',
    ],
    mustSee: ['Faience hippopotamus', 'Painted textiles', 'Pigment wall'],
    tone: 'carnelian',
  },
  {
    id: 'aces',
    name: 'ACES Conservation',
    tagline: 'Where the collection is healed — in the open',
    floor: 'Conservation center',
    theme: 'obsidian',
    glyph: '𓊛',
    description:
      'The grand entrance building houses the Abraham A. S. and Jeanne K. Conservation Center: glass-walled laboratories where you can watch conservators work on monumental pieces.',
    sections: [
      'Heavy artifacts lab',
      'Organic materials lab',
      'Wood and paint workshops',
      'Scientific imaging suite',
    ],
    mustSee: ['Sun boat restoration', 'Glass-walled labs', 'Imaging suite'],
    tone: 'obsidian',
  },
]

export const artifacts: Artifact[] = [
  {
    id: 'gold-mask',
    name: 'The Gold Mask',
    altName: 'Funerary mask of Tutankhamun',
    dynasty: '18th Dynasty',
    era: 'c. 1323 BC',
    period: 'New Kingdom',
    material: 'Gold, lapis lazuli, quartz, obsidian',
    dimensions: '54 cm tall, 11 kg',
    found: 'Tomb KV62, Valley of the Kings, 1922',
    room: 'Tutankhamun Collection',
    summary:
      'The most famous object in Egyptology: 11 kilograms of beaten gold inlaid with semiprecious stones, covering the face of a king who died around age 19.',
    highlights: [
      'Inlaid eyes of obsidian and quartz with painted arched brows',
      'Nemes headdress in lapis-inlaid gold, kingly cobra and vulture at the brow',
      'Collar of lapis lazuli, carnelian, feldspar and colored glass',
    ],
    story: [
      'The mask lay over the head of the innermost coffin, protecting the king’s face on his journey to the afterlife — a spell for the dead is inscribed on the back and shoulders.',
      'It was lifted from the mummy in 1925, three years after the tomb was opened, and it took conservators a decade to stabilize it. It left Egypt only once, in 2019.',
    ],
    funFact: 'The eyes have slits at the corner, so the mask seems to blink in changing light.',
    glyph: '𓂀',
    tone: 'gold',
  },
  {
    id: 'nested-coffins',
    name: 'Nested Coffins',
    altName: 'Sarcophagus and coffins of Tutankhamun',
    dynasty: '18th Dynasty',
    era: 'c. 1323 BC',
    period: 'New Kingdom',
    material: 'Granite quartzite, gilded wood',
    found: 'Tomb KV62, Valley of the Kings',
    room: 'Tutankhamun Collection',
    summary:
      'Four gilded shrines, a quartzite sarcophagus and three coffins — one solid gold — protected the king in seven layers, each decorated with gods who guarded his body.',
    highlights: [
      'Outermost coffin of over 6 kg of hammered gold sheet',
      'Isis and Nephthys spreading wings across each chest',
      'A cracked quartzite sarcophagus, reused in antiquity',
    ],
    story: [
      'Howard Carter needed scaffolding and 8 years to remove all layers in order. The middle coffin was found fused to the face by resins poured in antiquity — a restoration still studied today.',
      'The granite quartzite lid was slightly too small: it cracked during carving, and craftsmen disguised the repair with paint. It was only spotted again in the 1990s.',
    ],
    funFact: 'The third, innermost coffin is the largest single object of solid gold from the ancient world.',
    glyph: '𓊪',
    tone: 'gold',
  },
  {
    id: 'golden-throne',
    name: 'The Golden Throne',
    dynasty: '18th Dynasty',
    era: 'c. 1327 BC',
    period: 'New Kingdom',
    material: 'Wood, gold sheet, silver, glass paste',
    found: 'Antechamber of tomb KV62, 1922',
    room: 'Tutankhamun Collection',
    summary:
      'A ceremonial chair of gold and silver, whose back panel shows an intimate scene: the young queen Ankhesenamun anointing the seated king with perfume.',
    highlights: [
      'Sun disk between the couple — the Aten, hint of Amarna art',
      'Lion heads on the arms, clawed feet in solid silver',
      'Cartouches of Tutankhamun and his queen on the backrest',
    ],
    story: [
      'The throne is the only piece of Tutankhamun’s furniture that was never restored after Carter: the gold and inlay were stable enough to leave exactly as found.',
      'The scene on the back is Amarna in spirit — the sun disk Aten was the symbol of the god Akhenaten worshipped — so it likely dates to the king’s earliest years.',
    ],
    glyph: '𓋹',
    tone: 'gold',
  },
  {
    id: 'ramses-colossus',
    name: 'Colossus of Ramses II',
    dynasty: '19th Dynasty',
    era: 'c. 1279 BC',
    period: 'New Kingdom',
    material: 'Limestone',
    dimensions: 'Over 7 m tall',
    found: 'Memphis, Heliopolis and Mit Rahina',
    room: 'Kings & Sculpture',
    summary:
      'One of the mightiest royal images ever carved: the god-king Ramses II striding forward, wearing the double crown of Upper and Lower Egypt.',
    highlights: [
      'The double crown unites the two lands on one head',
      'Nemes headdress with uraeus, arms pinned to the torso',
      'Carved from a single block of limestone from Tura',
    ],
    story: [
      'Ramses II reigned 66 years and built more monuments than any other pharaoh. Statues of him stood in every major temple of Egypt — this is one of the largest ever moved.',
      'The statue was transported to the museum in a custom steel cradle — engineers built a route and reinforced roads so the colossus would arrive intact.',
    ],
    funFact: 'Ramses II fathered more than 100 children and outlived many of his heirs.',
    glyph: '𓁾',
    tone: 'alabaster',
  },
  {
    id: 'menkaure-triad',
    name: 'Triad of Menkaure',
    dynasty: '4th Dynasty',
    era: 'c. 2530 BC',
    period: 'Old Kingdom',
    material: 'Greywacke',
    dimensions: '92 cm high',
    found: 'Valley Temple of Menkaure, Giza',
    room: 'Kings & Sculpture',
    summary:
      'The builder of the third pyramid at Giza stands flanked by the goddess Hathor and a nome deity — a perfect image of eternal harmony between king and gods.',
    highlights: [
      'Carved in hardest greywacke with astonishing detail',
      'Hathor wears a sun disk between cow horns',
      'One of a set of triads from the king’s valley temple',
    ],
    story: [
      'Old Kingdom sculptors worked with copper and stone tools, yet achieved surfaces that still feel alive. The king’s body is idealized; his face is calm and ageless.',
      'The triads were found broken and buried — deliberately? — and were painstakingly reassembled; the museum displays them in a climate-controlled case.',
    ],
    glyph: '𓁹',
    tone: 'alabaster',
  },
  {
    id: 'kaaper',
    name: 'Statue of Kaaper',
    altName: 'The Sheikh el-Beled',
    dynasty: 'Late 4th / early 5th Dynasty',
    era: 'c. 2500 BC',
    period: 'Old Kingdom',
    material: 'Sycamore fig wood, copper eyes',
    dimensions: '112 cm tall',
    found: 'Mastaba of Kaaper, Saqqara, 1860',
    room: 'Kings & Sculpture',
    summary:
      'A portly village official so lifelike that his excavation workers gasped “the sheikh el-beled!” — our village mayor — when it first came out of the sand.',
    highlights: [
      'Realistic,unidealized body of a well-fed official',
      'Eyes of rock crystal and copper, still glistening',
      'One of the finest wooden statues to survive from any era',
    ],
    story: [
      'Egyptian statues of officials were more naturalistic than those of kings: Kaaper’s body shows prosperity, not an ideal. His wife’s smaller statue originally stood beside him.',
      'The statue’s arms were carved separately and attached — ancient joinery so precise it has never been improved.',
    ],
    funFact: 'Statues like this acted as a home for the spirit: the ka could inhabit them and receive offerings.',
    glyph: '𓀨',
    tone: 'alabaster',
  },
  {
    id: 'scribe-kit',
    name: 'The Scribe’s Kit',
    dynasty: 'New Kingdom',
    era: 'c. 1300 BC',
    period: 'New Kingdom',
    material: 'Reed, wood, ink cakes',
    found: 'Workmen’s village, Deir el-Medina',
    room: 'Hidden Things',
    summary:
      'Everything a boy needed to become a bureaucrat: reed pens, a palette with two ink wells, and black and red ink cakes — the tools that wrote an empire’s paperwork.',
    highlights: [
      'Black ink from soot, red from ochre — red for corrections',
      'Pen case of reed that holds pens at the exact angle',
      'Palette carved with the name of its owner',
    ],
    story: [
      'Scribes were the engine of the state: taxes, letters, hymns and love poetry all flowed through palettes like this one. Literacy gave access to the elite.',
      'From Deir el-Medina we have actual school exercises — including a student copybook where the teacher’s corrections are still visible in red.',
    ],
    funFact: 'The phrase “be a scribe” opens many advice texts — it was every parent’s dream for their son.',
    glyph: '𓏞',
    tone: 'lapis',
  },
  {
    id: 'faience-hippo',
    name: 'Faience Hippopotamus',
    dynasty: 'Middle Kingdom',
    era: 'c. 1900 BC',
    period: 'Middle Kingdom',
    material: 'Faience, painted lotus decoration',
    dimensions: 'About 20 cm long',
    found: 'Tomb context, Middle Egypt',
    room: 'Texture & Color',
    summary:
      'Blue-green hippo figures were placed in tombs as symbols of rebirth — but their dangerous power had to be tamed first, so legs were often snapped off deliberately.',
    highlights: [
      'Glazed faience, the Egyptian invention of “first porcelain”',
      'Lotus flowers painted on the body — marshes of rebirth',
      'Legs sometimes broken before burial to disable it',
    ],
    story: [
      'The hippo was a double symbol: danger of the river and the lush life of the marshes. In the tomb it could serve the deceased — or turn on him.',
      'Faience was made by grinding quartz, adding soda and lime, and firing — the shimmering glaze symbolized the shine of the sun and the green of new life.',
    ],
    funFact: 'Similar hippos survive in museums worldwide — and are nicknamed “William”.',
    glyph: '𓇪',
    tone: 'carnelian',
  },
  {
    id: 'book-of-dead',
    name: 'Book of the Dead',
    altName: 'Papyrus of Ani (exemplar tradition)',
    dynasty: '19th Dynasty',
    era: 'c. 1275 BC',
    period: 'New Kingdom',
    material: 'Papyrus, ink',
    dimensions: 'Up to 20 m long rolls',
    found: 'Theban tombs',
    room: 'Kingdoms of Egypt',
    summary:
      'A scroll of spells for the journey through the underworld, placed in or near the coffin: weighing of the heart, gates of night, and a field of eternal abundance.',
    highlights: [
      'Spell 125 — the weighing of the heart against the feather of truth',
      'Vignettes in full color showing the afterlife as a map',
      'A custom product: each roll was made to order for its owner',
    ],
    story: [
      'The journey was dangerous: demons, gates and questions from the gods. The spells gave the dead the knowledge and words to pass every test.',
      'Only the pure of heart passed the weighing. A heart heavier than the feather was fed to the monster Ammit — and the soul ceased to exist.',
    ],
    funFact: 'Egyptians called these rolls “spells for going out by day” — not a book at all.',
    glyph: '𓆄',
    tone: 'turquoise',
  },
  {
    id: 'sun-boat',
    name: 'The Sun Boat',
    altName: 'Solar barque restoration',
    dynasty: 'various periods',
    era: 'Restoration ongoing',
    period: '—',
    material: 'Cedar, acacia',
    found: 'Giza plateau and Abydos boat graves',
    room: 'ACES Conservation',
    summary:
      'A royal ritual vessel of wood, being reassembled in the glass-walled lab before your eyes: pharaoh sailed the sky with the sun god in a boat like this.',
    highlights: [
      'Planks sewn with rope, no keel — river and afterlife craft',
      'Watch conservators stabilizing 4,000-year-old cedar',
      'X-ray and wood-species analysis happen on site',
    ],
    story: [
      'The sun crossed the sky by day and the underworld by night in a barque; kings buried boats to join that journey. Some boat graves are older than the pyramids.',
      'Conservation here is a public performance: the lab sits behind glass at the heart of the museum, so treatment becomes part of the exhibition.',
    ],
    glyph: '𓊛',
    tone: 'obsidian',
  },
  {
    id: 'narmer-cast',
    name: 'Narmer Palette (cast)',
    dynasty: '1st Dynasty',
    era: 'c. 3100 BC',
    period: 'Early Dynastic',
    material: 'Siltstone (original), plaster cast',
    dimensions: '64 cm high',
    found: 'Hierakonpolis, 1898',
    room: 'Kingdoms of Egypt',
    summary:
      'A cast of the palette that may record the unification of Egypt: King Narmer smiting an enemy on one side, inspecting beheaded foes on the other.',
    highlights: [
      'Earliest recognizable image of a king wearing both crowns',
      'Two serpopards with intertwined necks form the grinding circle',
      'First “news reel” of Egyptian history, 5,000 years old',
    ],
    story: [
      'Cosmetic palettes were everyday objects, but this one is monumental, carved like a temple relief and probably used in rituals of kingship.',
      'The original is in Cairo; the GEM displays a precise cast beside the galleries where the story of unification is told.',
    ],
    glyph: '𓆓',
    tone: 'turquoise',
  },
  {
    id: 'pigment-wall',
    name: 'The Pigment Wall',
    dynasty: '—',
    era: 'Timeless',
    period: '—',
    material: 'Mineral pigments',
    found: 'Demonstration display',
    room: 'Texture & Color',
    summary:
      'The painter’s palette of Egypt in real pigment: Egyptian blue — the first synthetic pigment in history — plus ochres, orpiment, malachite and carbon black.',
    highlights: [
      'Egyptian blue, invented c. 2600 BC, still studied by physicists',
      'Red and yellow ochres, white gypsum, black soot',
      'Touchable samples under the microscope camera',
    ],
    story: [
      'Every color had a source and a story: yellow from the desert, green from the mines of Sinai, blue from a copper-calcium silicate invented by craftsmen.',
      'Egyptian blue glows in infrared light, so conservators use it today to find traces of paint invisible to the eye.',
    ],
    glyph: '𓋴',
    tone: 'carnelian',
  },
]

export const visitors = [
  {
    time: '09:00',
    title: 'Doors open',
    note: 'Arrive early — the lobby with the colossal statue is worth 20 minutes alone.',
  },
  {
    time: '09:30',
    title: 'Tutankhamun first',
    note: 'Go straight to the Tutankhamun galleries before the crowds build up.',
  },
  {
    time: '11:00',
    title: 'Grand stairs & kings',
    note: 'Walk the monumental staircase — every landing is a new statue viewpoint.',
  },
  {
    time: '12:30',
    title: 'Lunch with a view',
    note: 'Terraces overlook the pyramids — the only cafeteria with a Giza panorama.',
  },
  {
    time: '13:30',
    title: 'Hidden Things & Texture',
    note: 'The quiet galleries on the second floor are best after lunch.',
  },
  {
    time: '15:00',
    title: 'Conservation labs',
    note: 'Catch conservators at work while daylight is still strong.',
  },
]
