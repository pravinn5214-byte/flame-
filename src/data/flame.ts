export const SITE_INFO = {
  name: "FLAME COLLECTIVEX",
  shortName: "FLAME",
  tagline: "EXPERIENCE · MEDIA OPS · PRODUCTIONS",
  positioning: "Redefining Modern Execution.",
  statement: "We don't just create ideas. We make them happen.",
  location: "Chennai, India",
  locationLabel: "CHENNAI, INDIA · CREATIVE EXECUTION COMPANY",
  address: "2, VOC Street, Teynampet, Chennai – 600018",
  phone: "+91 72997 55666",
  phoneHref: "tel:+917299755666",
  whatsappNumber: "917299755666",
  email: "flamecollectivex@gmail.com",
  emailHref: "mailto:flamecollectivex@gmail.com",
  instagramHandle: "@flamecollectivex",
  instagramUrl: "https://www.instagram.com/flamecollectivex/",
  description:
    "Flame Collectivex is a Chennai-based creative execution company operating across experiences, media operations, and cinematic productions — bringing creativity, technology, and structured execution under one ecosystem.",
};

export const HERO_STATS = [
  { value: 200, suffix: "+", label: "Events Executed", detail: "Cultural, corporate & entertainment ecosystems" },
  { value: 4, suffix: "+", label: "Years of Experience", detail: "Structured execution since 2022" },
  { value: 10, suffix: "+", label: "Premium Venues", detail: "30+ malls, star hotels & nightlife footprints in Chennai" },
];

export interface Division {
  id: "experiences" | "media-ops" | "productions";
  number: string;
  title: string;
  shortTitle: string;
  personality: string;
  summary: string;
  headline: string;
  description: string;
  image: string;
  accentTone: "energetic" | "digital" | "cinematic";
  services: string[];
}

export const DIVISIONS: Division[] = [
  {
    id: "experiences",
    number: "01",
    title: "EXPERIENCES",
    shortTitle: "Experiences",
    personality: "Cinematic · Energetic · Immersive",
    summary:
      "Creating unforgettable moments through thoughtfully designed and professionally executed experiences.",
    headline: "High-impact live environments built to turn crowds into communities.",
    description:
      "Designing and delivering premium, high-impact live experiences for corporate and branded environments — from intimate private celebrations and luxury venue activations to NYE mall concerts, inter-college culturals, and product launches.",
    image: "/images/editorial/experiences-bg.jpg",
    accentTone: "energetic",
    services: [
      "Corporate Events",
      "Private Celebrations",
      "Special Occasions",
      "Premium Gigs",
      "Brand Activations",
      "Product Launches",
      "Exhibitions",
      "Experiential Setups",
      "School & College Cultural Events",
      "Audience Engagement",
      "Atmosphere Planning",
      "Premium Venue Coordination",
      "End-to-End Event Coordination",
    ],
  },
  {
    id: "media-ops",
    number: "02",
    title: "MEDIA OPS",
    shortTitle: "Media Ops",
    personality: "Modern · Intelligent · Digital",
    summary:
      "Connecting brands with audiences through intelligent marketing, content and AI-powered media operations.",
    headline: "End-to-end brand communication powered by modern systems and AI.",
    description:
      "From brand identity and website development to high-velocity social media creatives, paid acquisition, and influencer campaigns — engineered for visibility, consistency, and measurable growth.",
    image: "/images/editorial/media-ops-bg.jpg",
    accentTone: "digital",
    services: [
      "AI Voiceovers",
      "AI-Based Marketing",
      "Performance Marketing",
      "Paid Advertising",
      "Influencer Marketing Campaigns",
      "Social Media Marketing & Branding",
      "Content Creation",
      "Video Marketing",
      "SEO Strategy & Analytics",
      "WhatsApp Marketing Solutions",
      "Website & Application Development",
      "Brand Positioning",
    ],
  },
  {
    id: "productions",
    number: "03",
    title: "PRODUCTIONS",
    shortTitle: "Productions",
    personality: "Dark · Technical · Cinematic",
    summary:
      "Transforming creative concepts into cinematic visuals and technically powerful productions.",
    headline: "Full-scale technical execution for stage, screen, and commercial storytelling.",
    description:
      "Full-scale technical production for stage, sound, lighting, video, post-event coverage, and ad film shoots — blending creative direction with AI-assisted workflows for cinema-grade visual impact.",
    image: "/images/editorial/productions-bg.jpg",
    accentTone: "cinematic",
    services: [
      "Event Production Management",
      "Stage Production",
      "Sound & Lighting",
      "Video Production",
      "Ad Films",
      "Commercial Productions",
      "Editing Solutions",
      "AI-Assisted Creative Production",
      "Creative Direction",
      "Brand Visuals",
      "Post-Production",
      "Photography & Visual Production",
    ],
  },
];

export const MEDIA_OPS_STRUCTURES = [
  "Social Media Creatives",
  "Story Management",
  "Social Media Marketing",
  "Content Planning",
  "Caption Writing",
  "Basic Engagement Strategy",
  "Paid Ads Management",
  "Influencer Tie-Ups",
  "Advanced Reels",
  "Performance Tracking",
  "Trend-Based Campaigns",
  "Full Brand Handling",
  "Cinematic Production",
  "AI Marketing Strategy",
  "Weekly / Monthly Shoots",
  "High-End Ad Campaigns",
  "WhatsApp Marketing",
  "Complete Brand Positioning",
  "Search Engine Optimisation",
];

export const FLAME_ADVANTAGE = [
  {
    index: "01",
    title: "AI-POWERED EXECUTION",
    detail: "Modern workflows integrated with AI systems for smarter speed, creative clarity, and scalability.",
  },
  {
    index: "02",
    title: "UNIFIED OPERATIONS",
    detail: "Experiences, Media Ops, and Production seamlessly managed under one creative ecosystem.",
  },
  {
    index: "03",
    title: "FAST TURNAROUNDS",
    detail: "Structured execution with lean teams and repeatable systems built for dependable delivery.",
  },
  {
    index: "04",
    title: "PREMIUM VISUALS",
    detail: "High-impact aesthetics crafted to cut through noise for modern, culture-first audiences.",
  },
  {
    index: "05",
    title: "STRATEGIC POSITIONING",
    detail: "Every event, campaign, and frame is engineered for real visibility, engagement, and growth.",
  },
];

export const PROBLEM_SOLUTION = {
  problem: {
    label: "THE PROBLEM",
    headline: "Built for modern brands tired of noise.",
    body: "Experiences today feel artificial. Media operations are slow and overloaded. Productions are expensive, complicated, and creatively repetitive. Too many layers, too many people, too much noise — with very little emotional impact. Brands struggle with delayed execution, inconsistent content, trend dependency, and high production costs without real originality.",
    tags: ["Delayed Execution", "Inconsistent Content", "Trend Dependency", "High Costs"],
  },
  solution: {
    label: "WHAT WE BRING",
    headline: "Clarity, speed, aesthetics, and impact.",
    body: "We build emotionally driven experiences, fast and scalable media operations, and cinematic productions using lean workflows, strong storytelling, culture-first thinking, and AI-powered execution. Instead of massive chaos, we deliver clarity, speed, aesthetics, and measurable brand impact.",
    tags: ["Lean Workflows", "Culture-First Thinking", "AI-Powered Execution", "Real Impact"],
  },
};

export const APPROACH_STEPS = [
  {
    number: "01",
    title: "DISCOVER",
    subtitle: "Understand before we build.",
    description:
      "We start by listening — understanding your brand story, audience behavior, current challenges, and budget realities before recommending a single deliverable.",
    outputs: ["Brand Audit", "Audience Alignment", "Objective Mapping", "Budget Calibration"],
  },
  {
    number: "02",
    title: "STRATEGISE",
    subtitle: "Right-sized strategy, zero upselling.",
    description:
      "We don't push clients toward the highest package. Instead, we architect a customised strategy across Experiences, Media Ops, and Productions tailored to what moves the needle right now.",
    outputs: ["Custom Roadmap", "Channel Selection", "Creative Direction", "Execution Plan"],
  },
  {
    number: "03",
    title: "CREATE",
    subtitle: "Craft assets with intention.",
    description:
      "Our team develops original concepts, visual identities, campaign creatives, event atmospheres, and AI-assisted production assets engineered to earn attention.",
    outputs: ["Concepting & Scripts", "Brand Visuals", "Campaign Creatives", "Stage & Spatial Design"],
  },
  {
    number: "04",
    title: "EXECUTE",
    subtitle: "Disciplined, fast delivery.",
    description:
      "From live venue coordination and technical stage production to launching digital campaigns and social calendars, we execute cleanly under one unified roof.",
    outputs: ["Live Production", "Campaign Rollout", "Venue & Vendor Ops", "Real-Time Coverage"],
  },
  {
    number: "05",
    title: "OPTIMISE",
    subtitle: "Measure, refine, scale.",
    description:
      "Execution doesn't end at launch. We track engagement, campaign performance, and audience response to sharpen what comes next and grow step by step.",
    outputs: ["Performance Tracking", "Analytics Review", "Iterative Creative", "Growth Scaling"],
  },
];

export const ROADMAP_TIMELINE = [
  {
    period: "2022 – 2024",
    phase: "FOUNDATION & LIVE CULTURE",
    description:
      "Launched in Chennai with a vision to simplify modern creativity through culture, storytelling, and minimal systems — executing campus culturals, farewells, and high-energy venue experiences across the city.",
  },
  {
    period: "2025",
    phase: "UNIFIED EMP ECOSYSTEM",
    description:
      "Integrated Experiences, Media Operations, and Technical Productions under one cohesive roof — expanding into hospitality branding, social media ops, websites, influencer activations, and product launches including the TVS Apache campus launch.",
  },
  {
    period: "2026",
    phase: "200+ EVENTS & CORPORATE EXPANSION",
    description:
      "Crossed 200+ events executed across 30+ Chennai malls, star hotels, lounges, and campuses — deploying AI-powered creative workflows and flagship NYE open-air and mall concerts.",
  },
  {
    period: "2027",
    phase: "NEXT-GEN CREATIVE ECOSYSTEM",
    description:
      "Building stronger corporate brand collaborations, large-scale cultural experiences, original visual IPs, and next-generation AI-assisted production systems rooted in minimalism, emotion, and impactful storytelling.",
  },
];

export type LogoRenderMode =
  | "multiply"
  | "invert-multiply"
  | "transparent-dark"
  | "transparent-color"
  | "emblem";

export interface LogoItem {
  name: string;
  image: string;
  theme: "light" | "dark";
  subtitle?: string;
  renderMode?: LogoRenderMode;
}

export const STAR_VENUES: LogoItem[] = [
  { name: "Phoenix Marketcity Chennai", image: "/images/venues/phoenix-marketcity.png", theme: "light", subtitle: "Mall Concert Venue", renderMode: "transparent-color" },
  { name: "Express Avenue (EA)", image: "/images/venues/express-avenue.jpg", theme: "light", subtitle: "Open Air Concert" },
  { name: "Hilton Chennai", image: "/images/venues/hilton-chennai.png", theme: "light", subtitle: "5-Star Hotel" },
  { name: "Radisson Blu Hotel City Centre", image: "/images/venues/radisson-blu.png", theme: "light", subtitle: "5-Star Hotel" },
  { name: "Le Royal Meridien", image: "/images/venues/le-royal-meridien.jpg", theme: "dark", subtitle: "5-Star Hotel", renderMode: "invert-multiply" },
  { name: "Hablis Chennai", image: "/images/venues/hablis.png", theme: "dark", subtitle: "Star Property", renderMode: "invert-multiply" },
  { name: "Ramada Plaza by Wyndham", image: "/images/venues/ramada-plaza.jpg", theme: "dark", subtitle: "5-Star Hotel", renderMode: "invert-multiply" },
  { name: "Park Elanza", image: "/images/venues/park-elanza.png", theme: "light", subtitle: "Hotel Property" },
  { name: "The Vijay Park", image: "/images/venues/the-vijay-park.png", theme: "light", subtitle: "Business Class Hotel", renderMode: "transparent-color" },
  { name: "Starbucks", image: "/images/venues/starbucks.png", theme: "light", subtitle: "Adyar Coffee Rave" },
  { name: "Secret Story Bar & Kitchen", image: "/images/venues/secret-story.jpg", theme: "dark", subtitle: "Nightlife Venue", renderMode: "emblem" },
  { name: "Flame Le Club", image: "/images/venues/flame-le-club.jpg", theme: "dark", subtitle: "Club Residency", renderMode: "invert-multiply" },
  { name: "Elysian — King's Flame Up", image: "/images/venues/elysian.jpg", theme: "dark", subtitle: "Lounge & Club", renderMode: "invert-multiply" },
  { name: "Kommune Bar & Grill", image: "/images/venues/kommune.jpg", theme: "dark", subtitle: "Restobar · T. Nagar", renderMode: "emblem" },
  { name: "NOCI Restobar", image: "/images/venues/noci-restobar.png", theme: "dark", subtitle: "Restobar", renderMode: "transparent-color" },
  { name: "QBar", image: "/images/venues/qbar-hilton.jpg", theme: "dark", subtitle: "Rooftop Lounge", renderMode: "emblem" },
  { name: "The Madras Tap Room", image: "/images/venues/madras-tap-room.jpg", theme: "dark", subtitle: "Tap Room", renderMode: "invert-multiply" },
  { name: "HOB Nungambakkam", image: "/images/venues/hob-nungambakkam.jpg", theme: "dark", subtitle: "Restobar", renderMode: "invert-multiply" },
  { name: "LMU — Lets Meet Up", image: "/images/venues/lmu-chennai.jpg", theme: "dark", subtitle: "Lounge", renderMode: "emblem" },
  { name: "Extase Restobar", image: "/images/venues/extase-restobar.jpg", theme: "dark", subtitle: "Restobar", renderMode: "invert-multiply" },
  { name: "Time Square Restobar", image: "/images/venues/time-square-restobar.png", theme: "dark", subtitle: "Restobar", renderMode: "invert-multiply" },
  { name: "After Hours", image: "/images/venues/after-hours.jpg", theme: "dark", subtitle: "Nightlife", renderMode: "emblem" },
  { name: "Fling by Kommune Life", image: "/images/venues/fling.jpg", theme: "dark", subtitle: "Restobar", renderMode: "emblem" },
  { name: "Sin & Tonic", image: "/images/venues/sin-and-tonic.jpg", theme: "dark", subtitle: "Lounge", renderMode: "emblem" },
  { name: "Big Bull Lounge", image: "/images/venues/big-bull-lounge.jpg", theme: "dark", subtitle: "Lounge", renderMode: "invert-multiply" },
  { name: "Shadows", image: "/images/venues/shadows.png", theme: "dark", subtitle: "Nightlife", renderMode: "transparent-dark" },
  { name: "Middle of Nowhere", image: "/images/venues/middle-of-nowhere.png", theme: "dark", subtitle: "Suburban Restobar", renderMode: "transparent-dark" },
  { name: "Off The Record", image: "/images/venues/off-the-record.png", theme: "dark", subtitle: "Lounge", renderMode: "emblem" },
  { name: "Sherlock's Pub", image: "/images/venues/sherlocks-pub.png", theme: "light", subtitle: "Pub" },
  { name: "Gully Baar", image: "/images/venues/gully-baar.jpg", theme: "light", subtitle: "Restobar" },
  { name: "Seven Sins", image: "/images/venues/seven-sins.jpg", theme: "light", subtitle: "Lounge" },
  { name: "Savoury Sea Shell", image: "/images/venues/sea-shell.png", theme: "light", subtitle: "Hospitality" },
];

export const MEDIA_CLIENTS: LogoItem[] = [
  {
    name: "City Pro Drivers",
    image: "/images/clients/city-pro-drivers.png",
    theme: "light",
    subtitle: "Logo & Website Development",
    renderMode: "transparent-color",
  },
  {
    name: "Kaleeswari Tea House",
    image: "/images/clients/kaleeswari-tea-house.png",
    theme: "light",
    subtitle: "Branding, Content & Social Media",
    renderMode: "transparent-color",
  },
  {
    name: "Chamber of Potions",
    image: "/images/clients/chamber-of-potions.png",
    theme: "dark",
    subtitle: "Social Media & Campaign Creatives",
    renderMode: "transparent-color",
  },
  {
    name: "Kommune Bar & Grill",
    image: "/images/clients/kommune-bar-grill.png",
    theme: "dark",
    subtitle: "Social Media, Events & Branding",
    renderMode: "transparent-color",
  },
  {
    name: "Stay Hiigh Restobar & Lounge",
    image: "/images/clients/stay-hiigh.png",
    theme: "dark",
    subtitle: "Social Media & Promotions",
    renderMode: "transparent-dark",
  },
  {
    name: "AK Events & Production",
    image: "/images/clients/ak-events-gold.png",
    theme: "dark",
    subtitle: "Branding, NYE Concerts & Campaigns",
    renderMode: "transparent-color",
  },
  {
    name: "The Elephant Production",
    image: "/images/clients/the-elephant-production.jpg",
    theme: "dark",
    subtitle: "Production & Creative Partner",
    renderMode: "emblem",
  },
];

export const EDUCATIONAL_INSTITUTIONS: LogoItem[] = [
  {
    name: "Shri Krishnaswamy College for Women",
    image: "/images/institutions/krishnaswamy-college.jpg",
    theme: "light",
    subtitle: "2026 Inter College Culturals",
  },
  {
    name: "Dr. M.G.R. Educational & Research Institute",
    image: "/images/institutions/dr-mgr-university.png",
    theme: "light",
    subtitle: "2022–2025 Culturals · TVS Apache Launch",
  },
  {
    name: "Sathyabama Institute of Science & Technology",
    image: "/images/institutions/sathyabama-university.jpg",
    theme: "light",
    subtitle: "B.Com, BA & BBA LLB Batch Parties",
  },
  {
    name: "M.O.P. Vaishnav College for Women",
    image: "/images/institutions/mop-vaishnav.jpg",
    theme: "light",
    subtitle: "Campus & Cultural Collaborations",
  },
  {
    name: "Sacred Heart Church Park",
    image: "/images/institutions/church-park.jpg",
    theme: "light",
    subtitle: "2026 Batch Party & Aftermovie",
  },
  {
    name: "Kendriya Vidyalaya",
    image: "/images/institutions/kendriya-vidyalaya.png",
    theme: "light",
    subtitle: "Anna Nagar 2025 Farewell",
  },
  {
    name: "DG Vaishnav College",
    image: "/images/institutions/dg-vaishnav-college.jpg",
    theme: "light",
    subtitle: "Farewell Events",
  },
  {
    name: "C.S.I. Ewart School",
    image: "/images/institutions/csi-ewart-school.jpg",
    theme: "light",
    subtitle: "2026 Batch Farewell",
  },
  {
    name: "Velammal Bodhi Campus",
    image: "/images/institutions/velammal-bodhi-campus.jpg",
    theme: "light",
    subtitle: "Farewell Events",
  },
  {
    name: "Velammal Vidyalaya Alapakkam",
    image: "/images/institutions/velammal-alapakkam.png",
    theme: "light",
    subtitle: "Campus Celebrations",
  },
  {
    name: "St. Bede's Anglo Indian Higher Secondary School",
    image: "/images/institutions/st-bedes-chennai.jpg",
    theme: "light",
    subtitle: "Farewell Events",
  },
  {
    name: "Maharishi Vidya Mandir, Mogappair",
    image: "/images/institutions/maharishi-vidya-mandir.jpg",
    theme: "light",
    subtitle: "Farewell Events",
  },
  {
    name: "Vedanta Academy",
    image: "/images/institutions/vedanta-academy.jpg",
    theme: "light",
    subtitle: "Farewell Events",
  },
];

export interface FaqItem {
  category: "General" | "Events & Productions" | "Digital Marketing & AI" | "Pricing & Booking";
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    category: "General",
    question: "What does Flame Collectivex do in Chennai?",
    answer:
      "Flame Collectivex is a Chennai-based creative execution company operating across three integrated divisions: live Experiences (corporate events, brand activations, product launches, and campus culturals), AI-powered Media Operations (social media marketing, branding, paid ads, SEO, and web/app development), and technical Productions (stage, sound, lighting, ad films, and post-production).",
  },
  {
    category: "General",
    question: "How experienced is Flame Collectivex and how many events have you executed?",
    answer:
      "Flame Collectivex brings 4+ years of hands-on creative execution experience, with 200+ events executed across 30+ malls, star hotels, nightlife lounges, and educational campuses in Chennai, Tamil Nadu.",
  },
  {
    category: "Events & Productions",
    question: "What types of events and brand activations does Flame Collectivex manage?",
    answer:
      "Our Experiences division executes corporate events, NYE mall and open-air concerts, product launches, exhibitions, brand activations, experiential setups, school and college cultural fests, graduating batch farewells, premium gigs, and private celebrations — including atmosphere planning, venue coordination, and end-to-end on-ground management.",
  },
  {
    category: "General",
    question: "Which venues, brands, and institutions has Flame Collectivex worked with?",
    answer:
      "Across Chennai, we have curated experiences at Phoenix Marketcity, Express Avenue, Hilton, Radisson Blu City Centre, Le Royal Meridien, Hablis, Ramada Plaza, Starbucks Adyar, Flame Le Club, and Secret Story; handled branding and media operations for Kaleeswari Tea House, City Pro Drivers, Kommune Bar & Grill, Chamber of Potions, Stay Hiigh, AK Events & Production, and The Elephant Production; and delivered campus culturals and farewells for Sathyabama University, Sacred Heart Church Park, Kendriya Vidyalaya Anna Nagar, Dr. M.G.R. University (TVS Apache Launch), Shri Krishnaswamy College for Women, M.O.P. Vaishnav College, and C.S.I. Ewart School.",
  },
  {
    category: "Events & Productions",
    question: "Does Flame Collectivex handle stage, sound, lighting, and ad film production?",
    answer:
      "Yes. Our Productions division delivers full-scale event production management covering stage design, sound and lighting systems, live video coverage, event aftermovies and reels, commercial ad films, creative direction, photography, editing, and post-production under one unified team.",
  },
  {
    category: "Digital Marketing & AI",
    question: "How does Flame Collectivex use AI in digital marketing and media operations?",
    answer:
      "We integrate AI workflows directly into our Media Operations and Productions pipelines — spanning AI-based marketing strategy, AI voiceovers, AI-assisted creative production, performance marketing, paid ads, influencer campaigns, WhatsApp marketing, SEO analytics, and website or application development.",
  },
  {
    category: "Pricing & Booking",
    question: "How does Flame Collectivex price services for startups, local businesses, and corporates?",
    answer:
      "Rather than pushing a fixed highest-tier package, we understand your brand goals, required deliverables, and budget first, then customise a step-by-step scope across Experiences, Media Ops, or Productions tailored to your stage of growth.",
  },
  {
    category: "Pricing & Booking",
    question: "Where is Flame Collectivex located and how can I request a quote?",
    answer:
      "Flame Collectivex is located at 2, VOC Street, Teynampet, Chennai – 600018, Tamil Nadu, India. You can request a custom quote via our Contact page, call or WhatsApp +91 72997 55666, or email flamecollectivex@gmail.com.",
  },
];

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Our Work", href: "/work" },
  { label: "Our Approach", href: "/approach" },
  { label: "FAQs", href: "/faqs" },
  { label: "Contact", href: "/contact" },
];

export const LEGAL_LINKS = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms", href: "/terms" },
  { label: "Cancellation & Refunds", href: "/cancellation-refunds" },
];
