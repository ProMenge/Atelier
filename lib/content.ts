// Sample content for the fictional studio. The admin (Supabase) will replace this; field names match the planned tables.
import type { ImageId } from "./images";

export type ProjectType = "house" | "public" | "stay";

export type Project = {
  slug: string;
  number: number;
  title: string;
  place: string;
  country: string;
  year: number;
  status: "Completed" | "On site";
  type: ProjectType;
  programme: string;
  area: string;
  plot?: string;
  materials: string;
  team: string;
  cover: ImageId;
  hero: ImageId;
  lead: string;
  story: { heading: string; body: string }[];
  gallery: ImageId[];
  plan?: ImageId;
  /** Full-bleed image between the story and the credits. */
  band?: ImageId;
  credits: string;
};

export const typeLabel: Record<ProjectType, string> = {
  house: "Houses",
  public: "Public buildings",
  stay: "Places to stay",
};

export const projects: Project[] = [
  {
    slug: "casa-talude",
    number: 1,
    title: "Casa Talude",
    place: "Sintra",
    country: "Portugal",
    year: 2024,
    status: "Completed",
    type: "house",
    programme: "Family house for three generations",
    area: "412 m²",
    plot: "3,100 m², 18° slope",
    materials: "Lime, granite, larch, steel",
    team: "Inês Corbel, Marta Sousa",
    cover: "talude-card",
    hero: "talude-hero",
    lead: "A family house cut into a granite slope above the Atlantic. Its roof is replanted with the thyme and heather lifted from the site, so from the village below it barely registers.",
    story: [
      {
        heading: "The roof is the hill.",
        body: "The brief was a house for three generations that would not change the view from the village. We answered by burying most of it: living spaces are cut into the slope, and every room opens south onto a terrace through deep reveals that hold the winter sun and shade the summer one.",
      },
      {
        heading: "Nothing left the site.",
        body: "Granite excavated for the foundations was split by hand and reused in the retaining walls. Larch for the ceilings came from a managed forest two hours north; the lime render was mixed on site.",
      },
    ],
    gallery: ["talude-stair", "talude-detail", "talude-living"],
    plan: "talude-plan",
    band: "talude-dusk",
    credits: "Structure: Atlas Estruturas. Landscape: Campo Verde. Builder: Granitos do Norte.",
  },
  {
    slug: "ferry-hall-library",
    number: 2,
    title: "Ferry Hall Library",
    place: "Bergen",
    country: "Norway",
    year: 2025,
    status: "Completed",
    type: "public",
    programme: "Public library in a former ferry shed",
    area: "1,860 m²",
    materials: "Spruce, larch, stone quay, zinc",
    team: "Tomas Ash, Erik Lindqvist",
    cover: "ferry-hall-card",
    hero: "ferry-hero",
    lead: "A ferry shed on the old quay, rebuilt as a reading room. One long timber hall faces the fjord, with tables under a north light that never glares on the page.",
    story: [
      {
        heading: "One room, the length of the quay.",
        body: "We kept the shed's footprint and its gable, and replaced the rotten frame with glulam trusses at the original spacing. The stacks run along the walls so the middle of the hall stays open for long tables.",
      },
      {
        heading: "Built for weather.",
        body: "Larch cladding is left untreated to silver with the salt air. Deep eaves keep rain off the reading-room glass, and the stone quay edge is repaired in kind.",
      },
    ],
    gallery: ["ferry-stacks", "ferry-eaves", "ferry-hall-wide"],
    plan: "ferry-plan",
    band: "ferry-band",
    credits: "Structure: Fjordtre Engineering. Builder: Kai Bygg.",
  },
  {
    slug: "quarry-baths",
    number: 3,
    title: "Quarry Baths",
    place: "Estremoz",
    country: "Portugal",
    year: 2023,
    status: "Completed",
    type: "stay",
    programme: "Bath house for a small hotel",
    area: "540 m²",
    materials: "Estremoz marble offcuts, lime, oak",
    team: "Tomas Ash, Joana Reis",
    cover: "quarry-baths",
    hero: "quarry-hero",
    lead: "Baths set into a disused marble quarry. Light falls through a single shaft into each pool room, so the day is told by where the sun lands on the stone.",
    story: [
      {
        heading: "Offcuts, not blocks.",
        body: "The walls are laid from marble offcuts left by the quarry's last decades of work, sorted by colour on site. Nothing new was cut.",
      },
      {
        heading: "The water keeps the quarry's rhythm.",
        body: "Pools step down with the old quarry benches, each a few degrees cooler than the one above. Bathers move from warm to cold the way the stone was once cut, bench by bench.",
      },
    ],
    gallery: ["quarry-shaft", "quarry-wall", "quarry-pool"],
    plan: "quarry-plan",
    band: "quarry-band",
    credits: "Structure: Atlas Estruturas. Builder: Pedra Viva.",
  },
  {
    slug: "orchard-row",
    number: 4,
    title: "Orchard Row",
    place: "Porto",
    country: "Portugal",
    year: 2022,
    status: "Completed",
    type: "house",
    programme: "Six terraced houses around a shared orchard",
    area: "6 × 140 m²",
    materials: "Reclaimed brick, lime, chestnut",
    team: "Inês Corbel, Rui Matos",
    cover: "orchard-row",
    hero: "orchard-hero",
    lead: "Six houses that share one garden. The orchard was planted before the foundations were poured, so the trees and the families arrived together.",
    story: [
      {
        heading: "The garden came first.",
        body: "Each house has a small private court, and every kitchen opens onto the shared orchard. Paths are gravel, so rain stays on the site.",
      },
      {
        heading: "Brick from the street.",
        body: "The brick came from a warehouse demolished two streets away, cleaned by hand and laid in lime so it can be taken down again. Chestnut windows are deep enough to sit in.",
      },
    ],
    gallery: ["orchard-kitchen", "orchard-court", "orchard-path"],
    plan: "orchard-plan",
    band: "orchard-band",
    credits: "Landscape: Campo Verde. Builder: Casas do Norte.",
  },
  {
    slug: "larch-pavilion",
    number: 5,
    title: "Larch Pavilion",
    place: "Comporta",
    country: "Portugal",
    year: 2021,
    status: "Completed",
    type: "public",
    programme: "Open-air pavilion for concerts and markets",
    area: "320 m²",
    materials: "Larch, galvanised steel shoes",
    team: "Tomas Ash, Lena Park",
    cover: "larch-card",
    hero: "larch-hero",
    lead: "An open timber frame among umbrella pines. It has no walls and no doors; on market days it is a roof, on concert nights it is a stage.",
    story: [
      {
        heading: "A frame that can come down.",
        body: "Every joint is bolted, so the pavilion can be taken apart and rebuilt elsewhere. The posts stand on steel shoes clear of the sand.",
      },
      {
        heading: "Shade, not shelter.",
        body: "The roof is a thin larch deck on a regular grid, sized to throw shade at midday and let the pines carry the evening breeze through. Rain runs off its four edges into the sand.",
      },
    ],
    gallery: ["larch-joint", "larch-card", "larch-market"],
    plan: "larch-plan",
    band: "larch-band",
    credits: "Structure: Madeira Viva. Builder: Carpintaria Sado.",
  },
  {
    slug: "saltmarsh-studio",
    number: 6,
    title: "Saltmarsh Studio",
    place: "Aveiro",
    country: "Portugal",
    year: 2020,
    status: "Completed",
    type: "house",
    programme: "Painter's studio and guest room",
    area: "64 m²",
    materials: "Lime, cork, pine boardwalk",
    team: "Inês Corbel",
    cover: "saltmarsh",
    hero: "saltmarsh-hero",
    lead: "A painter's studio at the end of a boardwalk across the reeds. It sits on piles above the high-tide line, so the marsh runs underneath.",
    story: [
      {
        heading: "Light from the water.",
        body: "The studio's one large window faces north over the marsh. Walls are cork inside, for warmth and for pinning work.",
      },
      {
        heading: "Built from the land side.",
        body: "Everything was carried along the boardwalk by hand: no machine crossed the reeds. The piles were driven from a small raft at high tide.",
      },
    ],
    gallery: ["saltmarsh-interior", "saltmarsh-boardwalk", "saltmarsh-tide"],
    plan: "saltmarsh-plan",
    band: "saltmarsh-band",
    credits: "Builder: Ria Construções.",
  },
  {
    slug: "socalco-rooms",
    number: 7,
    title: "Socalco Rooms",
    place: "Pinhão",
    country: "Portugal",
    year: 2019,
    status: "Completed",
    type: "stay",
    programme: "Eight guest rooms for a vineyard estate",
    area: "610 m²",
    plot: "Vineyard terraces, 32° slope",
    materials: "Dry-stone schist, lime, chestnut",
    team: "Inês Corbel, Joana Reis",
    cover: "socalco-card",
    hero: "socalco-hero",
    lead: "Eight rooms built into the dry-stone terraces of a Douro vineyard. From the river they read as one more terrace wall; from inside, each room is a window onto the valley.",
    story: [
      {
        heading: "One more terrace.",
        body: "The rooms follow a single contour, so the row bends with the hill. Their fronts are laid by the same masons who rebuild the estate's terrace walls each winter, in the same schist.",
      },
      {
        heading: "Cool without machines.",
        body: "Rooms are dug back into the slope, so the earth keeps them cool through the harvest heat. Deep chestnut shutters close against the afternoon sun.",
      },
    ],
    gallery: ["socalco-room", "socalco-terrace", "socalco-pool"],
    plan: "socalco-plan",
    band: "socalco-band",
    credits: "Structure: Atlas Estruturas. Builder: Muros do Douro.",
  },
  {
    slug: "tavira-market-hall",
    number: 8,
    title: "Tavira Market Hall",
    place: "Tavira",
    country: "Portugal",
    year: 2018,
    status: "Completed",
    type: "public",
    programme: "Restoration of a municipal market hall",
    area: "1,240 m²",
    materials: "Terracotta tile vaults, steel, lime, marble",
    team: "Tomas Ash, Rui Matos",
    cover: "tavira-card",
    hero: "tavira-hero",
    lead: "A nineteenth-century market hall on the river, given back its trade. The failed roof was replaced with shallow terracotta vaults that keep the hall cool and carry its sound softly.",
    story: [
      {
        heading: "A roof of tiles.",
        body: "The vaults are laid from thin local tiles in the Catalan way, two layers thick, between slender steel beams. They span the hall with almost no material and no formwork.",
      },
      {
        heading: "The counters stayed.",
        body: "The marble fish counters were numbered, lifted, repaired and set back exactly where the stallholders remembered them.",
      },
    ],
    gallery: ["tavira-stalls", "tavira-arcade", "tavira-hall"],
    plan: "tavira-plan",
    band: "tavira-band",
    credits: "Structure: Abóbada Engenharia. Builder: Construções do Gilão.",
  },
  {
    slug: "granary-house",
    number: 9,
    title: "Granary House",
    place: "Arcos de Valdevez",
    country: "Portugal",
    year: 2017,
    status: "Completed",
    type: "house",
    programme: "Farmhouse restoration and a new timber wing",
    area: "286 m²",
    plot: "1.2 ha of meadow and oak wood",
    materials: "Granite, oak, chestnut cladding",
    team: "Inês Corbel, Erik Lindqvist",
    cover: "granary-card",
    hero: "granary-hero",
    lead: "A granite farmhouse in the Minho hills, repaired stone by stone, with a narrow timber wing for the family who came back to it. The old granary stays where it always stood.",
    story: [
      {
        heading: "Repair before addition.",
        body: "The farmhouse walls were repointed and the roof rebuilt in oak before any new room was drawn. The new wing holds only what the old house could not: bathrooms, a study, a stair.",
      },
      {
        heading: "Timber against stone.",
        body: "The wing is clad in chestnut that will grey to the colour of the granite. It touches the old house at one door, so each can be read on its own.",
      },
    ],
    gallery: ["granary-kitchen", "granary-loft", "granary-yard"],
    plan: "granary-plan",
    band: "granary-band",
    credits: "Structure: Madeira Viva. Builder: Pedra & Carvalho.",
  },
  {
    slug: "skerry-cabins",
    number: 10,
    title: "Skerry Cabins",
    place: "Hitra",
    country: "Norway",
    year: 2019,
    status: "Completed",
    type: "stay",
    programme: "Three guest cabins and a sauna on an island",
    area: "3 × 32 m², sauna 18 m²",
    materials: "Tar-stained pine, granite, zinc",
    team: "Tomas Ash, Erik Lindqvist",
    cover: "skerry-card",
    hero: "skerry-hero",
    lead: "Three small cabins and a sauna on a bare granite skerry. Each sits where the rock allowed it, joined to the others by a thin boardwalk that the sea can wash over.",
    story: [
      {
        heading: "Touch the rock lightly.",
        body: "The cabins stand on steel pins drilled into the granite, so they could be lifted away and leave no trace. Nothing was blasted, nothing was levelled.",
      },
      {
        heading: "A window each.",
        body: "Every cabin has one large window, turned to its own part of the horizon: one to the open sea, one to the mainland, one to the midsummer sun.",
      },
    ],
    gallery: ["skerry-interior", "skerry-sauna", "skerry-rocks"],
    plan: "skerry-plan",
    band: "skerry-band",
    credits: "Structure: Fjordtre Engineering. Builder: Hitra Snekkeri.",
  },
];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);
export const nextProject = (slug: string) => {
  const i = projects.findIndex((p) => p.slug === slug);
  return projects[(i + 1) % projects.length];
};

export type Person = { name: string; role: string; note: string; portrait?: ImageId };
export const partners: Person[] = [
  { name: "Inês Corbel", role: "Founding partner", note: "Houses and restoration.", portrait: "portrait-ines" },
  { name: "Tomas Ash", role: "Founding partner", note: "Public buildings.", portrait: "portrait-tomas" },
];
export const associates: Person[] = [
  { name: "Marta Sousa", role: "Associate", note: "Leads Casa Talude", portrait: "portrait-marta" },
  { name: "Erik Lindqvist", role: "Associate", note: "Leads Ferry Hall Library", portrait: "portrait-erik" },
  { name: "Joana Reis", role: "Architect", note: "Quarry Baths" },
  { name: "Rui Matos", role: "Architect", note: "Orchard Row" },
  { name: "Lena Park", role: "Interiors", note: "Larch Pavilion, Casa Talude" },
];

export const services = [
  { title: "Architecture", body: "From feasibility to completion: concept, planning, technical design and time on site." },
  { title: "Interiors", body: "Joinery, light and furniture drawn as part of the building, not added after it." },
  { title: "Restoration", body: "Old buildings repaired in kind, with lime, timber and stone." },
  { title: "Landscape", body: "Planted roofs, courtyards and gardens, designed with local growers." },
];

export type JournalKind = "Essay" | "Process" | "Site notes";
export type Entry = {
  slug: string;
  kind: JournalKind;
  date: string; // ISO
  minutes: number;
  title: string;
  summary: string;
  image: ImageId;
  body: string[];
};

export const journal: Entry[] = [
  {
    slug: "cork-from-the-tree-to-the-wall",
    kind: "Essay",
    date: "2026-12-10",
    minutes: 5,
    title: "Cork, from the tree to the wall.",
    summary: "A cork oak is stripped every nine years and grows its bark back. Why the Cork House is built from it, and what we had to learn first.",
    image: "journal-cork",
    body: [
      "A cork oak is first stripped at about twenty-five years old, and then every nine years for the rest of a life that can pass two centuries. The tree is not felled. Harvesters cut the bark with an axe, lift it away in curved planks and leave the trunk a raw red-orange that darkens to brown by the next spring.",
      "Planks too thin or too broken for stoppers are ground, packed into moulds and heated with steam. The cork's own resin binds the granules into dark blocks: no glue, no additives. That is what the walls of the Cork House are made of, thirty centimetres thick, insulation and wall in one.",
      "We were cautious at first. Would it hold a render? Would birds peck at it? We built a test wall in the studio's sample yard in the spring of 2024 and left it through two summers. It shed the rain, kept its shape, and the birds lost interest after a week.",
      "The house is now at first-floor level. The montado it looks over is the same kind of forest its blocks came from, forty kilometres away. A building made of something that grows back is rare; we would like to make more of them.",
    ],
  },
  {
    slug: "why-we-keep-returning-to-lime",
    kind: "Essay",
    date: "2026-11-12",
    minutes: 6,
    title: "Why we keep returning to lime.",
    summary: "It breathes, it can be repaired, and it gets better with rain. Notes from three years of testing renders on the Atlantic coast.",
    image: "journal-lime",
    body: [
      "Every house we have built on the coast has a lime render. Not because it is traditional, but because it fails gently: a crack in lime is a repair you can make in an afternoon with a bucket and a trowel.",
      "Cement renders trap water behind them. Lime lets the wall dry out between storms, and the carbonation that hardens it keeps going for years after we leave the site.",
      "For Casa Talude we tested eleven mixes on sample panels facing the sea. The ones that weathered best were the simplest: slaked lime, local sand, a little crushed tile.",
    ],
  },
  {
    slug: "drawing-the-joint",
    kind: "Process",
    date: "2026-10-08",
    minutes: 4,
    title: "Drawing the joint at 1:5.",
    summary: "Before anything is ordered, every place where two materials meet is drawn at a fifth of its size. A window sill from the Ferry Hall Library, step by step.",
    image: "journal-joint",
    body: [
      "Most of what goes wrong in a building goes wrong at a joint: where timber meets stone, where a window meets a wall, where a roof meets the sky. So before anyone orders anything, we draw those places at 1:5, large enough to show every layer and every gap.",
      "Take the reading-room windows of the Ferry Hall Library. Bergen has more than two hundred days of rain a year. At 1:20 the sill was a single line. At 1:5 it became an oak sill with a drip cut on its underside, a fall of eight degrees, an air gap behind the cladding and a sheet of zinc lapped under the frame.",
      "We draw by hand first, in ink on tracing paper, because a pen makes you decide. Only when the joint makes sense on paper does it go into the model, and then to the joiner, who usually improves it.",
      "There were forty-one of these drawings for the library. They take time. They also meant no leaks in the first winter, which is when a building tells you what you got wrong.",
    ],
  },
  {
    slug: "models-before-renders",
    kind: "Process",
    date: "2026-09-03",
    minutes: 4,
    title: "Models before renders.",
    summary: "Why every project starts as basswood on the long table, and why clients understand a slope better in their hands than on a screen.",
    image: "journal-model",
    body: [
      "Our first meeting with a client is around a model, not a screen. A site model at 1:200 shows the slope, the sun and the neighbours in a way a render flatters away.",
      "We build them in basswood and cork, cheap enough to cut into. When a client moves a block with their own hand, the conversation changes.",
    ],
  },
  {
    slug: "five-years-of-weather",
    kind: "Site notes",
    date: "2026-07-21",
    minutes: 5,
    title: "Five years of weather on the Larch Pavilion.",
    summary: "Untreated larch, five summers and five winters later: what silvered, what checked, and what we would detail differently.",
    image: "journal-larch",
    body: [
      "We left the pavilion's larch untreated on purpose. Five years on, the south faces have turned silver and the north faces a darker grey, which we like more than we expected.",
      "Two posts on the windward side checked deeply where the end grain met the steel shoe. On the next frame we will cap the end grain and leave a wider gap for drainage.",
    ],
  },
  {
    slug: "shade-is-a-material",
    kind: "Essay",
    date: "2026-05-14",
    minutes: 4,
    title: "Shade is a material.",
    summary: "In the south, a roof is mostly there to make shadow. Notes on slatted timber, whitewash, and why we draw the sun's path before the plan.",
    image: "journal-shade",
    body: [
      "In the Algarve in July, light is not something you let in; it is something you sift. The old market halls and packing sheds of the coast knew this. Many are roofed, in part or whole, with timber slats that turn the noon sun into stripes.",
      "A slatted roof does three things at once. It cuts the heat by more than half, it lets hot air rise and leave, and it keeps the floor moving with light through the day, so a long hall never feels dead.",
      "Whitewash does the rest. A limewashed wall throws back most of the sun that reaches it and softens the light inside. It is cheap, it is renewed every spring, and the renewing is part of the life of the building.",
      "On every project south of Lisbon we now draw the sun's path on the site plan before we draw a single wall. The Tide School in Porto is the first northern project where we have done the same, for the opposite reason: to catch as much winter light as we can.",
    ],
  },
  {
    slug: "granite-split-where-it-lies",
    kind: "Site notes",
    date: "2026-03-25",
    minutes: 4,
    title: "Granite, split where it lies.",
    summary: "Everything we dug out for Casa Talude went back into its walls. Notes from five months of splitting stone on site.",
    image: "journal-granite",
    body: [
      "Casa Talude sits on an eighteen-degree granite slope above the sea. Digging out the house produced around six hundred tonnes of stone, and the cheapest thing to do would have been to truck it away and buy cut stone back.",
      "Instead, the masons of Granitos do Norte set up on site for five months. They split the blocks the old way: a line of holes, steel wedges and patience. The faces are left as they broke, so the walls show the grain of the rock they came from.",
      "The retaining walls on the terraces are dry-stone, with no mortar. Water runs through them instead of building up behind them, and the thyme and heather we lifted at the start have already rooted in the joints.",
      "Nothing left the site, and almost nothing arrived. It took longer. It cost less than we had budgeted, and the house now looks as if the hill made it.",
    ],
  },
  {
    slug: "seven-winters-on-the-skerry",
    kind: "Site notes",
    date: "2026-02-10",
    minutes: 5,
    title: "Seven winters on the Skerry Cabins.",
    summary: "Tar-stained pine, steel pins and a boardwalk the sea washes over. What the island's weather has done since 2019, and the one thing we changed.",
    image: "journal-skerry",
    body: [
      "We go back to Hitra every February, when the weather is at its worst and the cabins are empty. This year the boardwalk had been under water twice since Christmas, and the north wall of the sauna wore a crust of frost each morning.",
      "The tar stain on the pine has held better than we hoped. We recoat the south and west faces every three years; the north face, which never sees the sun, still has its first coat. The iron nails have rusted at the heads and marked the boards around them, which we have decided we like.",
      "The steel pins in the rock are unchanged. Two boardwalk planks were lost in a storm in 2023 and replaced from a stock we had left in the sauna loft, a habit we now keep on every remote project.",
      "One change: the deep window sills were sloped too gently and held snow against the frames. We added a zinc capping with a steeper fall. It was the only joint on the cabins we had not drawn at 1:5.",
    ],
  },
];

export const getEntry = (slug: string) => journal.find((e) => e.slug === slug);

export const studio = {
  address: ["Rua das Janelas 00", "1200 Lisbon, Portugal"],
  email: "studio@corbelash.example",
  phone: "+351 000 000 000",
  coordinates: "38°42′ N, 9°09′ W",
  hours: "Weekdays, 9:30 to 18:00",
};

export const formatMonth = (iso: string, style: "short" | "long" = "long") =>
  new Date(iso).toLocaleDateString(style === "short" ? "en-US" : "en-GB", { month: style, year: "numeric", timeZone: "UTC" });

/** The five stages every project goes through (the Approach page). */
export const stages = [
  {
    title: "Walk the ground.",
    short: "Walk the ground",
    body: "Before we draw, we spend a day on the site with the client: where the sun lands, where water runs, what the neighbours see. We leave with a survey, a sketchbook and a bag of soil.",
    image: "talude-hero",
  },
  {
    title: "Model before render.",
    short: "Model",
    body: "The first proposal is a basswood model at 1:200, cheap enough to cut into. Clients move blocks with their own hands; renders come later, if at all.",
    image: "journal-model",
  },
  {
    title: "Choose three materials.",
    short: "Materials",
    body: "Each building gets three or four materials, chosen for the place and for how they age. We test them on sample panels left to the weather for a full season.",
    image: "journal-lime",
  },
  {
    title: "Draw every joint.",
    short: "Joints",
    body: "Where two materials meet, we draw it at 1:5 before anyone orders anything. Most of a building's life is decided at its joints.",
    image: "talude-plan",
  },
  {
    title: "Stay on site.",
    short: "On site",
    body: "A partner visits every week until handover, and once a year for five years after. What we learn goes into the next building.",
    image: "talude-stair",
  },
] as const satisfies readonly { title: string; short: string; body: string; image: ImageId }[];

/** Buildings under construction (home "Now on site"). Sample data. */
export type OnSite = { title: string; kind: string; place: string; completion: number; stage: 1 | 2 | 3 | 4 | 5; note: string; lastVisit: string; image: ImageId };
export const onSite: OnSite[] = [
  {
    title: "Cork House",
    kind: "House",
    place: "Alentejo, Portugal",
    completion: 2027,
    stage: 4,
    note: "Cork-block walls at first floor. The roof timbers arrive in January.",
    lastVisit: "2026-12-12",
    image: "cork-house-site",
  },
  {
    title: "Tide School",
    kind: "Public building",
    place: "Porto, Portugal",
    completion: 2027,
    stage: 1,
    note: "Groundworks. Foundations are being set out above the winter tide line.",
    lastVisit: "2026-12-09",
    image: "tide-school-site",
  },
];

/** Studio numbers strip. Years never count up; the rest do. */
export const practice = [
  { value: 15, label: "years, since 2011", count: false },
  { value: 11, label: "people at the long table", count: true },
  { value: 38, label: "buildings completed", count: true },
  { value: 6, label: "countries", count: true },
];

/** Fictional awards and publications. */
export const recognition = [
  { year: 2026, title: "Timber Building Prize, shortlist", project: "ferry-hall-library", publication: "Nordic Wood Review" },
  { year: 2025, title: "Small Public Building of the Year", project: "ferry-hall-library", publication: "Atlantic Architecture" },
  { year: 2024, title: "House of the Year, Iberia", project: "casa-talude", publication: "Casa & Terra" },
  { year: 2024, title: "Featured monograph", project: "casa-talude", publication: "Quarterly of Building, no. 41" },
  { year: 2023, title: "Restoration Award, commendation", project: "quarry-baths", publication: "Stone & Lime Journal" },
  { year: 2021, title: "Temporary Structures Prize", project: "larch-pavilion", publication: "Pavilion Review" },
];

export const formatDay = (iso: string) =>
  new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
