// Portfolio sources displayed in the "Portfolio" section.
//
// The `portfolio-meta` Vite plugin (plugins/portfolio-meta.js) crawls each URL
// and enriches these entries with real metadata (title, description, og:image,
// screenshot). Fields defined here act as curated overrides / fallbacks,
// which is useful when a site does not expose Open Graph tags.
//
// Order matters: entries are rendered top-to-bottom as listed here.
export const portfolioProjects = [
  {
    slug: "adekbondol",
    url: "https://adekbondol.wasmer.app/",
    name: "Adek Bondol",
    kicker: "AI Workspace · Duoloka Teams",
    summary:
      "A premium AI workspace uniting chat, web search, deep research, and autonomous multi-step agents in one transparent, source-backed interface.",
    category: "AI & Productivity",
    features: ["Multi-Agent Chat", "Web Search", "Deep Research", "Autonomous Tasks"],
    accent: { from: "#F2D089", to: "#D9A441", rgb: "226, 176, 84" },
  },
  {
    slug: "bondostay",
    url: "https://bondostay.wasmer.app/",
    name: "Bondol Stay",
    kicker: "Handpicked Stays & Villas · Bali",
    summary:
      "A private escape in Bali — handpicked villas, boutique hotels, and retreats across Ubud, Seminyak, Uluwatu, and beyond, backed by a local concierge.",
    category: "Stays & Villas",
    features: ["Stay Search", "Concierge Booking", "Destinations", "Journal"],
    accent: { from: "#EAD2A0", to: "#CFA15A", rgb: "215, 178, 110" },
  },
  {
    slug: "bondolculinary",
    url: "https://bondolculinary.freedev.app/",
    name: "Bondol Culinary",
    kicker: "Balinese Fine Dining · Canggu",
    summary:
      "A modern taste of Bali in Canggu — babi guling, bebek betutu, sate lilit, and signature drinks crafted from fresh local ingredients.",
    category: "Culinary & Dining",
    features: ["Table Reservation", "Signature Menu", "Gallery", "Articles"],
    accent: { from: "#F6B98A", to: "#E26A2C", rgb: "238, 128, 60" },
  },
  {
    slug: "bondolresto",
    url: "https://bondolresto.freehosting.dev/",
    name: "Bondol Resto",
    kicker: "Fine Dining Nusantara · Bandung",
    summary:
      "A warm fine dining Nusantara experience in Bandung — seasonal plates, signature drinks, table reservations, and curated stories.",
    category: "Restaurant & Dining",
    features: ["Table Reservation", "Signature Menu", "Gallery", "Articles"],
    accent: { from: "#F5DCA8", to: "#D9A552", rgb: "230, 184, 96" },
  },
  {
    slug: "bondolgarage",
    url: "https://bondolgarage.freedev.app/",
    name: "Bondol Garage",
    kicker: "Premium Motorcycle Atelier",
    summary:
      "A private showroom on two wheels — a handpicked premium motorcycle collection with live availability, concierge booking, and a curated journal.",
    category: "Rental & Booking",
    features: ["Reserve Your Ride", "Live Availability", "Curated Collection", "Concierge"],
    accent: { from: "#EED0A0", to: "#A8844F", rgb: "196, 160, 105" },
  },
  {
    slug: "bondolspa2",
    url: "https://bondolspa2.infinityfree.io/",
    name: "Bondol Spa V2",
    kicker: "Signature Rituals & Azure Serenity",
    summary:
      "A reimagined spa experience with the signature Azure Serenity ritual, treatment packages, online reservations, and wellness articles.",
    category: "Spa & Wellness",
    features: ["Online Reservation", "Signature Ritual", "Testimonials", "Articles"],
    accent: { from: "#C4E6FB", to: "#5B9BE0", rgb: "120, 176, 235" },
  },
  {
    slug: "bondoltour2",
    url: "https://bondoltour.freehosting.dev/",
    name: "Bondol Tour Japan",
    kicker: "Japan Private Journeys",
    summary:
      "Seasonal private journeys across Japan — Sakura, Natsu, Koyo, and Fuyu collections with curated stays, galleries, and private consultation.",
    category: "Travel & Tour",
    features: ["Seasonal Collection", "Tour Packages", "Galleries", "Private Consultation"],
    accent: { from: "#EED2A0", to: "#D27B8C", rgb: "222, 164, 138" },
  },
  {
    slug: "bondolrental",
    url: "https://bondolrental.freedev.app/",
    name: "Bondol Rental",
    kicker: "Premium Motorcycle Rental in Bali",
    summary:
      "Ride Bali on your own terms — a premium motorcycle rental platform with instant availability checks, quick booking, and a complete admin dashboard.",
    category: "Rental & Booking",
    features: ["Quick Booking", "Availability Check", "Admin Dashboard", "WhatsApp"],
    accent: { from: "#38BDF8", to: "#6366F1", rgb: "56, 189, 248" },
  },
  {
    slug: "bondolspa",
    url: "https://bondolspa.freedev.app/",
    name: "Bondol Spa",
    kicker: "Authentic Balinese Spa & Wellness",
    summary:
      "A serene spa and wellness retreat website featuring treatment menus, online reservations, guest testimonials, and curated articles.",
    category: "Spa & Wellness",
    features: ["Online Reservation", "Treatment Menu", "Testimonials", "Articles"],
    accent: { from: "#F1D492", to: "#5FBF8F", rgb: "134, 207, 160" },
  },
  {
    slug: "bondoltour",
    url: "https://bondoltour.freedev.app/",
    name: "Bondol Tour",
    kicker: "Japan Premium Travel",
    summary:
      "A premium Japan travel platform presenting curated tour packages, seasonal galleries, travel articles, and free WhatsApp consultation.",
    category: "Travel & Tour",
    features: ["Tour Packages", "Galleries", "Articles", "Free Consultation"],
    accent: { from: "#F7D07C", to: "#F0728F", rgb: "244, 146, 128" },
  },
];

export default portfolioProjects;
