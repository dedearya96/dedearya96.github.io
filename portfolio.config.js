// Portfolio sources displayed in the "Portfolio" section.
//
// The `portfolio-meta` Vite plugin (plugins/portfolio-meta.js) crawls each URL
// and enriches these entries with real metadata (title, description, og:image,
// screenshot). Fields defined here act as curated overrides / fallbacks,
// which is useful when a site does not expose Open Graph tags.
export const portfolioProjects = [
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
