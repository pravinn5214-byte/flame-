export type ProjectCategory =
  | "Experiences"
  | "Media Ops"
  | "Productions"
  | "Branding & Creative"
  | "Social Media Campaigns"
  | "Corporate Events"
  | "College Culturals"
  | "Product Launches"
  | "Brand Activations";

export interface ProjectItem {
  slug: string;
  title: string;
  client: string;
  primaryDivision: "Experiences" | "Media Ops" | "Productions";
  categories: ProjectCategory[];
  year: string;
  location: string;
  coverImage: string;
  coverFit?: "cover" | "contain";
  coverSurface?: "dark" | "light";
  logo?: string;
  logoTheme?: "dark" | "light";
  shortDescription: string;
  description: string;
  deliverables: string[];
  videoUrl?: string;
  gallery: {
    src: string;
    caption: string;
    aspect?: "portrait" | "landscape" | "square";
  }[];
  featured?: boolean;
  aspectClass?: "tall" | "wide" | "square";
}

export interface EventReel {
  id: string;
  title: string;
  client: string;
  category: "Campus Farewell" | "Cultural IP" | "Nightlife";
  year: string;
  video: string;
  poster: string;
  description: string;
}

export const PORTFOLIO_FILTER_CATEGORIES: ("All" | ProjectCategory)[] = [
  "All",
  "Experiences",
  "Media Ops",
  "Branding & Creative",
  "Social Media Campaigns",
  "Brand Activations",
  "Product Launches",
  "College Culturals",
  "Corporate Events",
];

export const EVENT_REELS: EventReel[] = [
  {
    id: "fake-ratri-highlight",
    title: "Fake Ratri — Live Energy Reel",
    client: "The Slate × Flame × Secret Story",
    category: "Cultural IP",
    year: "2025",
    video: "/videos/reels/fake-ratri-highlight.mp4",
    poster: "/images/events/fake-ratri-dj-stage.jpg",
    description: "Fast-paced nightlife and cultural dancefloor highlights from Flame Cultures Vol. 1.",
  },
  {
    id: "church-park-sneak-peek",
    title: "Church Park 2026 — 20s Sneak Peek",
    client: "Sacred Heart Church Park",
    category: "Campus Farewell",
    year: "2026",
    video: "/videos/reels/church-park-2026-sneak-peek.mp4",
    poster: "/images/events/confetti-nightlife-toast.jpg",
    description: "High-energy teaser edit from the Sacred Heart Church Park 2026 batch celebration.",
  },
  {
    id: "sist-ba-llb-2026",
    title: "SIST BA LLB 2026 Batch Party",
    client: "Sathyabama Institute of Science & Technology",
    category: "Campus Farewell",
    year: "2026",
    video: "/videos/reels/sist-ba-llb-2026-party.mp4",
    poster: "/images/events/sathyabama-bba-llb-farewell.jpg",
    description: "Aftermovie capturing group arrivals, stage moments, and late-evening celebrations.",
  },
  {
    id: "sist-bcom-llb-2026",
    title: "SIST B.Com LLB 2026 Batch Party",
    client: "Sathyabama Institute of Science & Technology",
    category: "Campus Farewell",
    year: "2026",
    video: "/videos/reels/sist-bcom-llb-2026-party.mp4",
    poster: "/images/events/farewell-squad-portrait.jpg",
    description: "Full batch celebration reel produced for Sathyabama's graduating B.Com LLB cohort.",
  },
  {
    id: "kv-anna-nagar-2025",
    title: "KV Anna Nagar — 2025 Farewell",
    client: "Kendriya Vidyalaya, Anna Nagar",
    category: "Campus Farewell",
    year: "2025",
    video: "/videos/reels/kv-anna-nagar-2025-farewell.mp4",
    poster: "/images/events/farewell-cake-moment.jpg",
    description: "Emotional and celebratory highlights from Kendriya Vidyalaya Anna Nagar's 2025 farewell.",
  },
  {
    id: "fake-ratri-2025-aftermovie",
    title: "Fake Ratri 2025 — Official Aftermovie",
    client: "The Slate × Flame × Secret Story",
    category: "Cultural IP",
    year: "2025",
    video: "/videos/reels/fake-ratri-2025-aftermovie.mp4",
    poster: "/images/events/fake-ratri-dhol-night.jpg",
    description: "Complete aftermovie blending live dhol, DJ sets, and packed crowd energy.",
  },
  {
    id: "church-park-batch-party",
    title: "Church Park 2026 — Batch Party Edit",
    client: "Sacred Heart Church Park",
    category: "Campus Farewell",
    year: "2026",
    video: "/videos/reels/church-park-2026-batch-party.mp4",
    poster: "/images/events/batch-group-lounge.jpg",
    description: "Full celebration recap featuring candid portraits, music, and floor energy.",
  },
  {
    id: "church-park-aftermovie",
    title: "Church Park 2026 — Full Aftermovie",
    client: "Sacred Heart Church Park",
    category: "Campus Farewell",
    year: "2026",
    video: "/videos/reels/church-park-2026-aftermovie.mp4",
    poster: "/images/events/chandelier-crowd-hands.jpg",
    description: "Extended cinematic coverage of the 2026 Church Park batch celebration.",
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    slug: "sensation-nye-2027-phoenix",
    title: "Sensation NYE 2027 — Phoenix Marketcity",
    client: "Phoenix Marketcity Chennai × AK Events × Flame",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Productions", "Brand Activations", "Social Media Campaigns"],
    year: "2026–2027",
    location: "Phoenix Marketcity, Velachery, Chennai",
    coverImage: "/images/creatives/phoenix-sensation-nye-2027.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/venues/phoenix-marketcity.png",
    logoTheme: "light",
    shortDescription:
      "Chennai's mega mall New Year's Eve concert at Phoenix Marketcity featuring live artists, LED visuals, and multi-channel ticketing campaigns.",
    description:
      "A flagship New Year's Eve live production at Palladium & Phoenix Marketcity Chennai, bringing together Vinaaita (Live), VDJ Alx, Mangai, synchronized LED visuals, countdown production, and citywide ticketing across District, Kyn, and Ticketprix.",
    deliverables: [
      "Large-Scale Concert Production",
      "Main Stage & LED Visual Direction",
      "3x High-Res Campaign Artwork",
      "Multi-Platform Ticketing Promotion",
    ],
    gallery: [
      {
        src: "/images/creatives/phoenix-sensation-nye-2027.jpg",
        caption: "Sensation NYE 2027 — official 3x main flyer at Phoenix Marketcity",
        aspect: "portrait",
      },
      {
        src: "/images/creatives/ea-nye-2027-open-air.jpg",
        caption: "Sister New Year's Eve open-air concert at Express Avenue Mall",
        aspect: "portrait",
      },
      {
        src: "/images/creatives/noci-one-last-encore-nye-2027.jpg",
        caption: "One Last Encore NYE 2027 — NOCI × AK × Flame at EA Mall",
        aspect: "portrait",
      },
    ],
    featured: true,
    aspectClass: "tall",
  },
  {
    slug: "ea-nye-2027-open-air",
    title: "NYE 2027 — Express Avenue Open Air & Encore",
    client: "Express Avenue × AK Events × NOCI × Flame",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Productions", "Social Media Campaigns"],
    year: "2026–2027",
    location: "Express Avenue Mall, Chennai",
    coverImage: "/images/creatives/ea-nye-2027-open-air.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/venues/express-avenue.jpg",
    logoTheme: "light",
    shortDescription:
      "Chennai's biggest open-air mall New Year's Eve concert and rooftop Encore experience at Express Avenue.",
    description:
      "Executed dual flagship NYE 2027 properties at Express Avenue Mall — the Open Air Mall Concert featuring MC Aravindh, DJ Navz, and Dosa Kallu alongside NOCI Restobar's One Last Encore NYE 2027.",
    deliverables: [
      "Open-Air Concert Coordination",
      "Stage, Sound & Confetti Production",
      "Key Visuals & Social Media Rollout",
    ],
    gallery: [
      {
        src: "/images/creatives/ea-nye-2027-open-air.jpg",
        caption: "NYE 2027 Open Air Mall Concert — Express Avenue, 31 Dec",
        aspect: "portrait",
      },
      {
        src: "/images/creatives/noci-one-last-encore-nye-2027.jpg",
        caption: "One Last Encore NYE 2027 — NOCI Restobar, EA Mall",
        aspect: "portrait",
      },
    ],
    featured: true,
    aspectClass: "tall",
  },
  {
    slug: "starbucks-brew-party",
    title: "Starbucks Brew Party — Coffee Rave",
    client: "Starbucks Adyar × Flame × Secret Session × Dreamin",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Brand Activations", "Social Media Campaigns"],
    year: "2026",
    location: "Starbucks, Adyar, Chennai",
    coverImage: "/images/creatives/starbucks-brew-party.jpg",
    coverFit: "cover",
    coverSurface: "light",
    logo: "/images/venues/starbucks.png",
    logoTheme: "light",
    shortDescription:
      "Mid-day coffee rave activation merging specialty café culture with curated live music and high-energy social promotion.",
    description:
      "Executed in collaboration with Secret Session and Dreamin at Starbucks Adyar, the Brew Party transformed a classic mid-day café slot into a ticketed Coffee Rave experience featuring live sets by Rzwn & Jaifi, redeemable bookings, and high-visibility digital campaign artwork.",
    deliverables: [
      "Experiential Event Curation",
      "Campaign Poster & Creative Direction",
      "Booking & Reservation Promotion",
      "Venue Collaboration",
    ],
    gallery: [
      {
        src: "/images/creatives/starbucks-brew-party.jpg",
        caption: "Official event campaign poster — 01 February, 3PM onwards at Starbucks, Adyar",
        aspect: "portrait",
      },
      {
        src: "/images/creatives/brew-and-bounce-coffee-rave.jpg",
        caption: "Brew & Bounce Sundowner × Coffee Rave — The Locals Cafe, Perungudi",
        aspect: "portrait",
      },
      {
        src: "/images/creatives/all-white-awakening-sunrise.jpg",
        caption: "All White Awakening Sun-Rise-Story (5AM onwards)",
        aspect: "portrait",
      },
    ],
    featured: true,
    aspectClass: "tall",
  },
  {
    slug: "hilton-qbar-skyline-rave",
    title: "Hilton QBar — Skyline Rave & After Hours",
    client: "Hilton Chennai × QBar × After Hours × Flame",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Productions", "Social Media Campaigns"],
    year: "2026",
    location: "QBar, Hilton Chennai",
    coverImage: "/images/creatives/hilton-qbar-skyline-rave.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/venues/hilton-chennai.png",
    logoTheme: "light",
    shortDescription:
      "12-hour luxury rooftop marathon with 12 artists at Hilton Chennai's iconic QBar.",
    description:
      "High-altitude rooftop nightlife programming at Hilton Chennai featuring Skyline Rave (12 hours, 12 artists from 3PM to 3AM) and After Hours takeovers with Vatzz, Rzwn, Crisro, and Karty.",
    deliverables: [
      "5-Star Rooftop Programming",
      "Artist Lineup & Sound Curation",
      "Campaign Poster Design",
    ],
    gallery: [
      {
        src: "/images/creatives/hilton-qbar-skyline-rave.jpg",
        caption: "Skyline Rave — 12 Hours, 12 Artists at Hilton Chennai",
        aspect: "portrait",
      },
      {
        src: "/images/creatives/hilton-after-hours-qbar.jpg",
        caption: "After Hours takeover at QBar, Hilton Chennai",
        aspect: "portrait",
      },
    ],
    featured: true,
    aspectClass: "tall",
  },
  {
    slug: "vibe-tamil-night-magazines",
    title: "Vibe — Tamil Night Magazines & Residency",
    client: "Vibe × AK Events × Flame Collectivex",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Social Media Campaigns", "Branding & Creative", "Experiences"],
    year: "2025–2026",
    location: "T. Nagar, Chennai",
    coverImage: "/images/creatives/vibe-tamil-night-thamizh.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/clients/ak-events-gold.png",
    logoTheme: "dark",
    shortDescription:
      "Editorial magazine-inspired social campaign system and weekly live residency visuals for Vibe Chennai.",
    description:
      "Developed an unmistakable editorial poster system for Vibe's weekly Tamil Night Magazines and themed nights — blending bold magazine mastheads with live artist photography across Thamizh Aadhavan, Dosa Kallu, Suman, Barbie's Ladies Night, and Fashion Show editions.",
    deliverables: [
      "Editorial Poster System",
      "Weekly Residency Social Media Ops",
      "Artist Spotlight Creatives",
      "Reservation Campaign Layouts",
    ],
    gallery: [
      { src: "/images/creatives/vibe-tamil-night-thamizh.jpg", caption: "Tamil Night Magazines — Thamizh Aadhavan Live", aspect: "portrait" },
      { src: "/images/creatives/vibe-tamil-night-dosa-kallu.jpg", caption: "Tamil Night Magazines — Dosa Kallu Live", aspect: "portrait" },
      { src: "/images/creatives/vibe-tamil-night-suman.jpg", caption: "Tamil Night Magazines — Suman feat. Hary & Den", aspect: "portrait" },
      { src: "/images/creatives/vibe-barbies-christmas-night.jpg", caption: "Barbie's Pre-Christmas Ladies Night", aspect: "portrait" },
      { src: "/images/creatives/vibe-tamil-night-fashion.jpg", caption: "Tamil Night Magazines — Grand Launch & Fashion Show", aspect: "portrait" },
    ],
    featured: true,
    aspectClass: "tall",
  },
  {
    slug: "flame-cultures-fake-ratri",
    title: "Flame Cultures Vol. 1 — Fake Ratri",
    client: "The Slate × Flame Collectivex × Secret Story",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Brand Activations", "Productions", "Social Media Campaigns"],
    year: "2025",
    location: "Secret Story, Chennai",
    coverImage: "/images/creatives/flame-cultures-fake-ratri.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/venues/secret-story.jpg",
    logoTheme: "dark",
    videoUrl: "/videos/reels/fake-ratri-2025-aftermovie.mp4",
    shortDescription:
      "Original Flame cultural IP night blending 6 hours of music, garba-meets-nightlife dress code, live dhol, and full aftermovie coverage.",
    description:
      "Hosted at Secret Story in partnership with The Slate, Flame Cultures Vol. 1 — Fake Ratri brought together an electric crowd for 6 hours of curated entertainment, high-impact visual branding, live dhol energy, and multi-edit aftermovie reels.",
    deliverables: [
      "Original Event IP & Concepting",
      "Artist & Venue Coordination",
      "Aftermovie & Reels Production",
      "Social Media Amplification",
    ],
    gallery: [
      { src: "/images/creatives/flame-cultures-fake-ratri.jpg", caption: "Flame Cultures Vol. 1 — Fake Ratri official artwork", aspect: "portrait" },
      { src: "/images/events/fake-ratri-dj-stage.jpg", caption: "DJ stage & Flame Collectivex lighting truss", aspect: "portrait" },
      { src: "/images/events/fake-ratri-dhol-night.jpg", caption: "Live dhol & percussion performance at Secret Story", aspect: "portrait" },
      { src: "/images/events/fake-ratri-crowd-collage.jpg", caption: "Night highlights & packed dancefloor", aspect: "portrait" },
    ],
    featured: true,
    aspectClass: "tall",
  },
  {
    slug: "onamaya-rooftop-experience",
    title: "Onamaya — Cultural Rooftop Experience",
    client: "Flame Collectivex",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Productions", "Social Media Campaigns"],
    year: "2026",
    location: "Chennai",
    coverImage: "/images/creatives/onamaya-rooftop-experience.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    shortDescription:
      "Elite cultural rooftop experience pairing traditional Chenda Melam and floral Pookalam artistry with contemporary event production.",
    description:
      "Onamaya reimagined Onam celebrations for Chennai's youth and lifestyle audience — uniting live traditional percussionists, hand-crafted floral Pookalam installations, custom golden visual branding, and candid portrait photography.",
    deliverables: [
      "Cultural IP Direction",
      "Chenda Melam & Atmosphere Curation",
      "Event Photography & Key Artwork",
    ],
    gallery: [
      { src: "/images/creatives/onamaya-rooftop-experience.jpg", caption: "Onamaya — official campaign poster", aspect: "portrait" },
      { src: "/images/events/onam-chenda-melam-live.jpg", caption: "Live Chenda Melam performance", aspect: "portrait" },
      { src: "/images/events/onam-pookalam-celebration.jpg", caption: "Traditional Pookalam installation & guests", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "square",
  },
  {
    slug: "kommune-bar-and-grill",
    title: "Kommune Bar & Grill — Brand & Event Campaigns",
    client: "Kommune Bar & Grill",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Social Media Campaigns", "Branding & Creative", "Experiences"],
    year: "2025–2026",
    location: "T. Nagar, Chennai",
    coverImage: "/images/creatives/kommune-kavin-live.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/clients/kommune-bar-grill.png",
    logoTheme: "dark",
    shortDescription:
      "Full social media visual storytelling, food & beverage campaign creatives, and live headline show promotions including Kavin Centre Stage & Kollywood Kollective.",
    description:
      "Partnered with Kommune Bar & Grill across editorial food and cocktail creatives, bold typographic grid design, and live event promotions — including the invite-only Kavin Centre Stage Experience and Kollywood Kollective Saturday Tamil Nights.",
    deliverables: [
      "Social Media Creatives",
      "Food & Cocktail Art Direction",
      "Live Event Promotion (Kavin & Kollywood Kollective)",
      "Content Planning & Brand Styling",
    ],
    gallery: [
      { src: "/images/creatives/kommune-kavin-live.jpg", caption: "Kavin Centre Stage Experience — Kommune Bar & Grill, T. Nagar", aspect: "portrait" },
      { src: "/images/creatives/kommune-kollywood-kollective.jpg", caption: "Kollywood Kollective — OG Saturday Tamil Night", aspect: "portrait" },
      { src: "/images/creatives/kommune-threaded-shrimps.jpg", caption: "Crispy Threaded Shrimps — editorial food creative", aspect: "portrait" },
      { src: "/images/creatives/kommune-cocktail.jpg", caption: "Life is like a Cocktail — beverage visual", aspect: "portrait" },
      { src: "/images/creatives/kommune-bold-aromas.jpg", caption: "Bold Aromas — typographic social grid campaign", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "tall",
  },
  {
    slug: "chamber-of-potions",
    title: "Chamber of Potions — Culinary, Cocktail & NYE",
    client: "Chamber of Potions",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Social Media Campaigns", "Branding & Creative", "Experiences"],
    year: "2025–2026",
    location: "Anna Nagar, Chennai",
    coverImage: "/images/creatives/chamber-enchanted-nye-2026.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/clients/chamber-of-potions.png",
    logoTheme: "dark",
    shortDescription:
      "Moody cocktail and culinary campaign system plus Enchanted NYE 2026 flagship property.",
    description:
      "A cohesive suite of signature drink and dish launch creatives alongside Enchanted NYE 2026 — blending dark moody lighting, refined typography, and high-contrast visual framing across Euphoria, Armadillo, Fire Cracker Lotus Stem, Nasi Goreng, and Shooters & Bombs.",
    deliverables: [
      "Social Media Visual System",
      "Cocktail & Culinary Creative Direction",
      "Enchanted NYE Event Branding",
    ],
    gallery: [
      { src: "/images/creatives/chamber-enchanted-nye-2026.jpg", caption: "Enchanted NYE 2026 — A Night of Wizards & Wonders", aspect: "portrait" },
      { src: "/images/creatives/chamber-euphoria.jpg", caption: "Euphoria — sundown cocktail campaign", aspect: "portrait" },
      { src: "/images/creatives/chamber-armadillo.jpg", caption: "Armadillo — summer beverage poster", aspect: "portrait" },
      { src: "/images/creatives/chamber-lotus-stem.jpg", caption: "Fire Cracker Lotus Stem — dish feature", aspect: "portrait" },
      { src: "/images/creatives/chamber-nasi-goreng.jpg", caption: "Nasi Goreng — culinary spotlight", aspect: "portrait" },
      { src: "/images/creatives/chamber-shooters-bombs.jpg", caption: "Shooters & Bombs — nightlife poster", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "tall",
  },
  {
    slug: "kaleeswari-tea-house",
    title: "Kaleeswari Tea House — Heritage Brand Ops",
    client: "Kaleeswari Tea House (Estd. 2009)",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Branding & Creative", "Social Media Campaigns"],
    year: "2025–2026",
    location: "Chennai",
    coverImage: "/images/creatives/kaleeswari-bun-maska.jpg",
    coverFit: "cover",
    coverSurface: "light",
    logo: "/images/clients/kaleeswari-tea-house.png",
    logoTheme: "light",
    shortDescription:
      "Branding, content creation, and product-launch social media storytelling celebrating Chennai tea heritage.",
    description:
      "For Kaleeswari Tea House (established 2009), Flame Collectivex built warm, nostalgic brand visuals balancing tradition with contemporary appetite appeal — spanning the Bun Maska with Badam Milk launch, editorial Tea House showcases, and heritage-led social storytelling.",
    deliverables: [
      "Branding & Visual Identity Support",
      "Content Creation",
      "Social Media Marketing",
      "Product Launch Creatives",
    ],
    gallery: [
      { src: "/images/creatives/kaleeswari-bun-maska.jpg", caption: "Bun Maska with Badam Milk — product launch creative", aspect: "portrait" },
      { src: "/images/creatives/kaleeswari-steeped-tradition.jpg", caption: "Steeped in Tradition, Served with Love — heritage post", aspect: "portrait" },
      { src: "/images/creatives/kaleeswari-tea-house.jpg", caption: "Tea House editorial composite creative", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "square",
  },
  {
    slug: "chennai-campus-farewells",
    title: "2022–2026 Campus & School Farewells",
    client: "Sathyabama · Church Park · KV Anna Nagar · CSI Ewart & more",
    primaryDivision: "Experiences",
    categories: ["Experiences", "College Culturals", "Productions"],
    year: "2022–2026",
    location: "Chennai",
    coverImage: "/images/events/flame-collectivex-club-banner.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/institutions/sathyabama-university.jpg",
    logoTheme: "light",
    videoUrl: "/videos/reels/church-park-2026-sneak-peek.mp4",
    shortDescription:
      "Four years of unforgettable batch parties, farewells, and cinematic aftermovies across 13 Chennai schools and universities.",
    description:
      "Across 2022–2026, Flame Collectivex curated milestone farewell experiences and aftermovie reels for Sathyabama Institute of Science & Technology (B.Com LLB, BA LLB & BBA LLB), Sacred Heart Church Park (2026 Batch Party), Kendriya Vidyalaya Anna Nagar (2025 Farewell), C.S.I. Ewart School, DG Vaishnav College, M.O.P. Vaishnav College, Velammal Bodhi & Alapakkam, St. Bede's, Maharishi Vidya Mandir, and Vedanta Academy.",
    deliverables: [
      "Premium Venue Coordination",
      "Atmosphere, Sound & Lighting",
      "Event Aftermovie & Reels Production",
      "End-to-End Batch Party Ops",
    ],
    gallery: [
      { src: "/images/events/flame-collectivex-club-banner.jpg", caption: "Full house under the Flame Collectivex backdrop", aspect: "square" },
      { src: "/images/events/csi-ewart-2026-hd.jpg", caption: "C.S.I. Ewart School — 2026 Batch Party", aspect: "square" },
      { src: "/images/events/csi-ewart-global-batch.jpg", caption: "C.S.I. Ewart Global School celebration", aspect: "square" },
      { src: "/images/events/sathyabama-bba-llb-farewell.jpg", caption: "Sathyabama BBA LLB farewell celebration", aspect: "portrait" },
      { src: "/images/events/farewell-red-sofa-friends.jpg", caption: "Friends celebrating at Flame lounge", aspect: "landscape" },
      { src: "/images/events/farewell-cake-moment.jpg", caption: "Milestone cake-cutting celebration", aspect: "square" },
    ],
    featured: true,
    aspectClass: "wide",
  },
  {
    slug: "vaibhava-intercollege-culturals",
    title: "Vaibhava 2026 — Inter-College Culturals",
    client: "Shri Krishnaswamy College for Women",
    primaryDivision: "Experiences",
    categories: ["Experiences", "College Culturals", "Productions"],
    year: "2026",
    location: "Chennai",
    coverImage: "/images/events/vaibhava-intercollege-cultural.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/institutions/krishnaswamy-college.jpg",
    logoTheme: "light",
    shortDescription:
      "Large-scale inter-college cultural stage execution and live audience experience for Shri Krishnaswamy College for Women.",
    description:
      "Delivered end-to-end event coordination, stage presence, LED backdrop execution, and high-energy audience management for Vaibhava Intercollege Culturals (27th February), bringing campuses together under one curated stage.",
    deliverables: [
      "Inter-College Cultural Execution",
      "Stage & LED Backdrop Production",
      "Audience Engagement & Flow",
      "On-Ground Event Coordination",
    ],
    gallery: [
      { src: "/images/events/vaibhava-intercollege-cultural.jpg", caption: "On stage during Vaibhava Intercollege Culturals", aspect: "portrait" },
      { src: "/images/events/campus-host-hd.jpg", caption: "Open-air stage hosting & crowd interaction", aspect: "portrait" },
      { src: "/images/events/stage-guitarist-live.jpg", caption: "Live acoustic performance on stage", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "tall",
  },
  {
    slug: "dr-mgr-tvs-apache-launch",
    title: "Inter-College Culturals & TVS Apache Launch",
    client: "Dr. M.G.R. Educational & Research Institute",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Product Launches", "College Culturals", "Brand Activations"],
    year: "2022–2025",
    location: "Chennai",
    coverImage: "/images/events/campus-audience-seated.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/institutions/dr-mgr-university.png",
    logoTheme: "light",
    shortDescription:
      "Multi-year campus cultural partnerships (2022–2025) featuring high-impact automotive product launch execution for TVS Apache.",
    description:
      "Showcased in Flame Collectivex's official portfolio, our multi-year run with Dr. M.G.R. Educational and Research Institute spanned inter-college cultural editions from 2022 through 2025 alongside the campus TVS Apache product launch — uniting youth audience scale with structured brand activation.",
    deliverables: [
      "Product Launch Activation",
      "Multi-Year Cultural Coordination",
      "Stage & Crowd Execution",
      "Brand Visibility Setup",
    ],
    gallery: [
      { src: "/images/institutions/dr-mgr-university.png", caption: "Dr. M.G.R. Educational & Research Institute — 2022–2025 Culturals & TVS Apache Launch", aspect: "square" },
      { src: "/images/events/campus-audience-seated.jpg", caption: "Packed auditorium audience during campus programming", aspect: "landscape" },
    ],
    featured: false,
    aspectClass: "square",
  },
  {
    slug: "ramada-sin-and-tonic-campaigns",
    title: "Hospitality & Club Takeover Campaigns",
    client: "Ramada Plaza · Sin & Tonic · Fling · LMU · Basement Theory",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Social Media Campaigns", "Experiences"],
    year: "2025–2026",
    location: "Chennai",
    coverImage: "/images/creatives/sin-and-tonic-house-of-hogwarts.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/venues/ramada-plaza.jpg",
    logoTheme: "dark",
    shortDescription:
      "High-velocity club night identities and promotional social flyers across Ramada Plaza, Sin & Tonic, LMU, Fling, and Basement Theory.",
    description:
      "Built distinct visual themes for recurring nightlife and afternoon social properties across Chennai — from Mid Week Madras at Ramada Plaza and House of Hogwarts / Kitty's House Party at Sin & Tonic to Run N Rave Vol. 1, Techno Theatre, and Stinova.",
    deliverables: [
      "Themed Night Key Art",
      "Weekly Club Promo Flyers",
      "Artist & DJ Feature Layouts",
    ],
    gallery: [
      { src: "/images/creatives/sin-and-tonic-house-of-hogwarts.jpg", caption: "House of Hogwarts — Sin & Tonic", aspect: "portrait" },
      { src: "/images/creatives/sin-and-tonic-kittys-house-party.jpg", caption: "Kitty's House Party — Sin & Tonic", aspect: "portrait" },
      { src: "/images/creatives/ramada-mid-week-madras.jpg", caption: "Mid Week Madras — Ramada Plaza", aspect: "portrait" },
      { src: "/images/creatives/techno-theatre-rzwn.jpg", caption: "Techno Theatre feat. RZWN", aspect: "portrait" },
      { src: "/images/creatives/basement-theory-run-n-rave.jpg", caption: "Run N Rave Vol. 1 — Basement Theory", aspect: "portrait" },
      { src: "/images/creatives/stinova-vatzz-rzwn.jpg", caption: "Stinova feat. Vatzz & RZWN", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "tall",
  },
  {
    slug: "city-pro-drivers",
    title: "City Pro Drivers — Logo & Website",
    client: "City Pro Drivers",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Branding & Creative"],
    year: "2025–2026",
    location: "Chennai",
    coverImage: "/images/clients/city-pro-drivers.png",
    coverFit: "contain",
    coverSurface: "light",
    logo: "/images/clients/city-pro-drivers.png",
    logoTheme: "light",
    shortDescription:
      "Complete brand mark design and web platform development for Chennai driver-training brand City Pro Drivers.",
    description:
      "From visual identity to web execution, Flame Collectivex crafted the bold City Pro Drivers logotype — integrating academic, road, and driver iconography — alongside responsive website development designed to establish immediate local trust and clarity.",
    deliverables: [
      "Logo Design & Brand Identity",
      "Website Development",
      "Digital Brand Positioning",
    ],
    gallery: [
      { src: "/images/clients/city-pro-drivers.png", caption: "Official City Pro Drivers logo identity", aspect: "landscape" },
    ],
    featured: false,
    aspectClass: "square",
  },
  {
    slug: "stay-hiigh-happy-hour",
    title: "Stay Hiigh — Hospitality Promotions",
    client: "Stay Hiigh Restobar • Lounge",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Social Media Campaigns", "Branding & Creative"],
    year: "2025–2026",
    location: "Chennai",
    coverImage: "/images/creatives/stay-hiigh-happy-hour.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/clients/stay-hiigh.png",
    logoTheme: "dark",
    shortDescription:
      "High-energy promotional social media creative built to drive weekday footfall and table reservations.",
    description:
      "Created energetic promotional collateral for Stay Hiigh Restobar & Lounge spotlighting their weekday Happy Hour offer with punchy typography, warm golden palette, and direct reservation callouts.",
    deliverables: [
      "Promotional Social Creatives",
      "Offer Positioning & Copy Layout",
      "Brand Visual Consistency",
    ],
    gallery: [
      { src: "/images/creatives/stay-hiigh-happy-hour.jpg", caption: "Stay Hiigh Happy Hour — Mon–Thurs promotional poster", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "square",
  },
  {
    slug: "ak-events-production",
    title: "AK Events & Production — Concerts & Campaigns",
    client: "AK Events & Production",
    primaryDivision: "Media Ops",
    categories: ["Media Ops", "Social Media Campaigns", "Branding & Creative", "Experiences"],
    year: "2025–2027",
    location: "Chennai",
    coverImage: "/images/creatives/ak-gaana-gang-live.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/clients/ak-events-gold.png",
    logoTheme: "dark",
    shortDescription:
      "Live concert campaigns (Gaana Gang, Phoenix & EA NYE 2027) and commercial client collateral for AK Events & Production.",
    description:
      "Collaborated across live music IP campaigns — including Gaana Gang Vol. 01 featuring Gaana Vinoth, MC Aravind, and DJ Lash — alongside commercial client recruitment creatives and mega NYE concert branding.",
    deliverables: [
      "Live Concert Key Artwork",
      "Commercial Client Campaigns",
      "Social Distribution Creatives",
    ],
    gallery: [
      { src: "/images/creatives/ak-gaana-gang-live.jpg", caption: "Gaana Gang Vol. 01 — AK Events Presents", aspect: "portrait" },
      { src: "/images/creatives/salon-urgent-hiring.jpg", caption: "Commercial recruitment campaign creative — Villivakkam, Chennai", aspect: "portrait" },
    ],
    featured: false,
    aspectClass: "square",
  },
  {
    slug: "star-property-experiences",
    title: "Star Property & Nightlife Experiences",
    client: "Radisson Blu · Hablis · Le Royal Meridien · Hilton · Secret Story",
    primaryDivision: "Experiences",
    categories: ["Experiences", "Corporate Events", "Productions"],
    year: "2022–2026",
    location: "Chennai",
    coverImage: "/images/events/dj-booth-hd.jpg",
    coverFit: "cover",
    coverSurface: "dark",
    logo: "/images/venues/hablis.png",
    logoTheme: "dark",
    shortDescription:
      "Curated gigs, club nights, private celebrations, and corporate-ready experiences hosted across 30+ Chennai venues.",
    description:
      "Flame Collectivex has delivered atmospheric nightlife, curated gigs, and high-touch hosted experiences across premier Chennai properties including Phoenix Marketcity, Express Avenue, Hilton, Radisson Blu City Centre, Le Royal Meridien, Hablis, Ramada Plaza, Park Elanza, The Vijay Park, Starbucks, Flame Le Club, and Secret Story.",
    deliverables: [
      "Star Property Venue Coordination",
      "Sound, Lighting & DJ Production",
      "Atmosphere & Guest Experience",
      "Post-Event Coverage",
    ],
    gallery: [
      { src: "/images/events/dj-booth-hd.jpg", caption: "DJ console and moody lighting setup", aspect: "portrait" },
      { src: "/images/events/confetti-nightlife-toast.jpg", caption: "Confetti celebration moment", aspect: "square" },
      { src: "/images/events/chandelier-crowd-hands.jpg", caption: "Packed venue under grand chandeliers", aspect: "square" },
      { src: "/images/events/club-group-cheers.jpg", caption: "Full crowd celebration shot", aspect: "landscape" },
      { src: "/images/events/club-fin-hd.jpg", caption: "Late-night crowd moment", aspect: "portrait" },
      { src: "/images/events/nightlife-neon-friends-hd.jpg", caption: "Evening hospitality atmosphere", aspect: "landscape" },
    ],
    featured: true,
    aspectClass: "wide",
  },
];

export const ALL_SOCIAL_CREATIVES = [
  { src: "/images/creatives/phoenix-sensation-nye-2027.jpg", title: "Sensation NYE 2027", client: "Phoenix Marketcity × AK × Flame" },
  { src: "/images/creatives/ea-nye-2027-open-air.jpg", title: "NYE 2027 Open Air Concert", client: "Express Avenue × AK × Flame" },
  { src: "/images/creatives/noci-one-last-encore-nye-2027.jpg", title: "One Last Encore NYE 2027", client: "NOCI × AK × Flame" },
  { src: "/images/creatives/chamber-enchanted-nye-2026.jpg", title: "Enchanted NYE 2026", client: "Chamber of Potions × Flame" },
  { src: "/images/creatives/hilton-qbar-skyline-rave.jpg", title: "Skyline Rave", client: "Hilton Chennai × QBar" },
  { src: "/images/creatives/hilton-after-hours-qbar.jpg", title: "After Hours", client: "Hilton Chennai × QBar" },
  { src: "/images/creatives/brew-and-bounce-coffee-rave.jpg", title: "Brew & Bounce", client: "The Locals Cafe · Perungudi" },
  { src: "/images/creatives/brew-and-bounce-lineup.jpg", title: "Brew & Bounce Lineup", client: "The Locals Cafe · Perungudi" },
  { src: "/images/creatives/onamaya-rooftop-experience.jpg", title: "Onamaya Rooftop", client: "Flame Collectivex" },
  { src: "/images/creatives/vibe-tamil-night-thamizh.jpg", title: "Tamil Night Magazines", client: "Vibe × AK × Flame" },
  { src: "/images/creatives/vibe-tamil-night-dosa-kallu.jpg", title: "Dosa Kallu Live", client: "Vibe × AK × Flame" },
  { src: "/images/creatives/vibe-tamil-night-suman.jpg", title: "Suman Live", client: "Vibe × AK × Flame" },
  { src: "/images/creatives/vibe-barbies-christmas-night.jpg", title: "Barbie's Ladies Night", client: "Vibe × AK × Flame" },
  { src: "/images/creatives/vibe-tamil-night-fashion.jpg", title: "Fashion Show Night", client: "Vibe × AK × Flame" },
  { src: "/images/creatives/sin-and-tonic-house-of-hogwarts.jpg", title: "House of Hogwarts", client: "Sin & Tonic × Flame" },
  { src: "/images/creatives/sin-and-tonic-kittys-house-party.jpg", title: "Kitty's House Party", client: "Sin & Tonic × Flame" },
  { src: "/images/creatives/ramada-mid-week-madras.jpg", title: "Mid Week Madras", client: "Ramada Plaza × Flame" },
  { src: "/images/creatives/ramada-grand-launch-madras.jpg", title: "Grand Launch Madras", client: "Ramada Plaza × AK × Extase" },
  { src: "/images/creatives/kommune-kollywood-kollective.jpg", title: "Kollywood Kollective", client: "Kommune × Flame" },
  { src: "/images/creatives/techno-theatre-rzwn.jpg", title: "Techno Theatre", client: "Flame × Dreamin × Parallax" },
  { src: "/images/creatives/stinova-vatzz-rzwn.jpg", title: "Stinova", client: "Vibe × AK" },
  { src: "/images/creatives/basement-theory-run-n-rave.jpg", title: "Run N Rave Vol. 1", client: "Basement Theory × Flame" },
  { src: "/images/creatives/mad-melancia-full-moon.jpg", title: "Full Moon Dance Ritual", client: "Mad Melancia × Flame" },
  { src: "/images/creatives/ak-gaana-gang-live.jpg", title: "Gaana Gang Vol. 01", client: "AK Events Presents" },
  { src: "/images/creatives/fling-saturdaze-noon-flux.jpg", title: "Saturdaze Noon Flux", client: "Fling × Flame" },
  { src: "/images/creatives/lmu-sunday-funday.jpg", title: "Sunday Funday", client: "LMU × Flame" },
  { src: "/images/creatives/kaleeswari-bun-maska.jpg", title: "Bun Maska with Badam Milk", client: "Kaleeswari Tea House" },
  { src: "/images/creatives/chamber-armadillo.jpg", title: "Armadillo", client: "Chamber of Potions" },
  { src: "/images/creatives/chamber-lotus-stem.jpg", title: "Fire Cracker Lotus Stem", client: "Chamber of Potions" },
  { src: "/images/creatives/kaleeswari-tea-house.jpg", title: "Tea House Editorial", client: "Kaleeswari Tea House" },
  { src: "/images/creatives/all-white-awakening-sunrise.jpg", title: "All White Awakening", client: "Flame × Secret Session × Dreamin" },
  { src: "/images/creatives/starbucks-brew-party.jpg", title: "Starbucks Brew Party", client: "Starbucks Adyar × Flame" },
  { src: "/images/creatives/chamber-euphoria.jpg", title: "Euphoria", client: "Chamber of Potions" },
  { src: "/images/creatives/kommune-instagram-post.jpg", title: "Feed Story Creative", client: "Kommune Bar & Grill" },
  { src: "/images/creatives/kaleeswari-steeped-tradition.jpg", title: "Steeped in Tradition", client: "Kaleeswari Tea House" },
  { src: "/images/creatives/stay-hiigh-happy-hour.jpg", title: "Happy Hour", client: "Stay Hiigh Restobar" },
  { src: "/images/creatives/flame-cultures-fake-ratri.jpg", title: "Flame Cultures Vol. 1", client: "The Slate × Flame × Secret Story" },
  { src: "/images/creatives/kommune-kavin-live.jpg", title: "Kavin Centre Stage", client: "Kommune Bar & Grill" },
  { src: "/images/creatives/kommune-threaded-shrimps.jpg", title: "Crispy Threaded Shrimps", client: "Kommune Bar & Grill" },
  { src: "/images/creatives/kommune-cocktail.jpg", title: "Life is like a Cocktail", client: "Kommune Bar & Grill" },
  { src: "/images/creatives/chamber-nasi-goreng.jpg", title: "Nasi Goreng", client: "Chamber of Potions" },
  { src: "/images/creatives/kommune-bold-aromas.jpg", title: "Bold Aromas", client: "Kommune Bar & Grill" },
  { src: "/images/creatives/chamber-shooters-bombs.jpg", title: "Shooters & Bombs", client: "Chamber of Potions" },
  { src: "/images/creatives/salon-urgent-hiring.jpg", title: "Talent Recruitment", client: "AK Events & Production" },
];

export const COMMUNITY_MOMENTS = [
  { src: "/images/events/flame-collectivex-club-banner.jpg", caption: "Full house under Flame Collectivex", alt: "Large group smiling in front of Flame Collectivex backdrop" },
  { src: "/images/events/onam-chenda-melam-live.jpg", caption: "Onamaya — Live Chenda Melam", alt: "Traditional Chenda Melam drummers performing live" },
  { src: "/images/events/confetti-nightlife-toast.jpg", caption: "Confetti & celebration energy", alt: "Confetti falling over celebrating guests at nightlife party" },
  { src: "/images/events/fake-ratri-dj-stage.jpg", caption: "Fake Ratri — DJ & Truss Rig", alt: "DJ performing beneath Flame Collectivex stage lighting" },
  { src: "/images/events/vaibhava-intercollege-cultural.jpg", caption: "Vaibhava Inter-College Culturals", alt: "Performer on stage at Shri Krishnaswamy College for Women Vaibhava culturals" },
  { src: "/images/events/onam-pookalam-celebration.jpg", caption: "Onamaya — Pookalam Showcase", alt: "Guests smiling beside floral Onam pookalam" },
  { src: "/images/events/stage-guitarist-live.jpg", caption: "Live acoustic performance", alt: "Guitarist performing live on stage" },
  { src: "/images/events/fake-ratri-dhol-night.jpg", caption: "Live dhol & percussion set", alt: "Dhol player energizing the crowd during Fake Ratri" },
  { src: "/images/events/chandelier-crowd-hands.jpg", caption: "Ballroom crowd atmosphere", alt: "Hands raised on packed dancefloor beneath chandeliers" },
  { src: "/images/events/dj-booth-hd.jpg", caption: "Production & lighting atmosphere", alt: "DJ booth and ambient lighting during a Flame Collectivex nightlife event" },
  { src: "/images/events/vocalist-stage-hd.jpg", caption: "Live vocal stage performance", alt: "Vocalist performing with microphone on stage" },
  { src: "/images/events/banquet-stage-hd.jpg", caption: "Banquet hall engagement", alt: "Interactive stage session with seated guests" },
  { src: "/images/events/csi-ewart-2026-hd.jpg", caption: "C.S.I. Ewart School 2026 Batch", alt: "CSI Ewart School 2026 Batch Party" },
  { src: "/images/events/sathyabama-bba-llb-farewell.jpg", caption: "Sathyabama BBA LLB Batch", alt: "Sathyabama BBA LLB farewell celebration photo" },
  { src: "/images/events/club-group-cheers.jpg", caption: "From crowd to community", alt: "Full room raising glasses and cheering at Flame Collectivex event" },
  { src: "/images/events/farewell-cake-moment.jpg", caption: "Milestone batch cake cutting", alt: "Students cutting cake together at batch farewell" },
  { src: "/images/events/farewell-red-sofa-friends.jpg", caption: "Candid lounge moments", alt: "Friends relaxing and smiling at Flame event" },
  { src: "/images/events/campus-host-hd.jpg", caption: "Open-air campus hosting", alt: "Host addressing audience on an outdoor college stage" },
  { src: "/images/events/dancefloor-crowd-energy.jpg", caption: "Dancefloor energy — live gig", alt: "Overhead crowd energy at a Flame Collectivex event" },
  { src: "/images/events/club-crowd-wide.jpg", caption: "Late-night crowd capture", alt: "Wide crowd shot under club lighting" },
];
