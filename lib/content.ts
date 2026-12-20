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
    hero: "ferry-hall-wide",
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
    gallery: ["ferry-hall-wide", "ferry-hall-card"],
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
    hero: "quarry-baths",
    lead: "Baths set into a disused marble quarry. Light falls through a single shaft into each pool room, so the day is told by where the sun lands on the stone.",
    story: [
      {
        heading: "Offcuts, not blocks.",
        body: "The walls are laid from marble offcuts left by the quarry's last decades of work, sorted by colour on site. Nothing new was cut.",
      },
    ],
    gallery: ["quarry-baths"],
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
    hero: "orchard-row",
    lead: "Six houses that share one garden. The orchard was planted before the foundations were poured, so the trees and the families arrived together.",
    story: [
      {
        heading: "The garden came first.",
        body: "Each house has a small private court, and every kitchen opens onto the shared orchard. Paths are gravel, so rain stays on the site.",
      },
    ],
    gallery: ["orchard-row"],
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
    hero: "larch-pavilion",
    lead: "An open timber frame among umbrella pines. It has no walls and no doors; on market days it is a roof, on concert nights it is a stage.",
    story: [
      {
        heading: "A frame that can come down.",
        body: "Every joint is bolted, so the pavilion can be taken apart and rebuilt elsewhere. The posts stand on steel shoes clear of the sand.",
      },
    ],
    gallery: ["larch-card", "larch-pavilion"],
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
    hero: "saltmarsh",
    lead: "A painter's studio at the end of a boardwalk across the reeds. It sits on piles above the high-tide line, so the marsh runs underneath.",
    story: [
      {
        heading: "Light from the water.",
        body: "The studio's one large window faces north over the marsh. Walls are cork inside, for warmth and for pinning work.",
      },
    ],
    gallery: ["saltmarsh"],
    credits: "Builder: Ria Construções.",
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
