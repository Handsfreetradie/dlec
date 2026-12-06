// Single place for business details. Empty values are hidden on the site until filled in.
export const BUSINESS = {
  name: "DLEC",
  fullName: "Dixon Electrical",
  tagline: "Electrical, Solar & Storage",
  phone: "0407 405 768",
  email: "kyledixonelectrical@gmail.com",
  licence: "265992C", // NSW electrical licence
  saa: "S2348533", // Solar Accreditation Australia
  abn: "81 483 485 015",
  instagram: "dlec.electrical",
  facebook: "https://www.facebook.com/share/1QffkJbEsQ/",
  location: "Narooma NSW 2546",
  hours: "Mon–Fri 7am – 5pm",
};

export const SERVICES = [
  { title: "Design & Consulting", icon: "consulting", text: "Electrical planning for new builds and renovations: lighting layouts, power and data plans and switchboard design, sorted before the walls go up." },
  { title: "Residential", icon: "residential", text: "New builds, renovations, lighting, power and safety switches for your home, from a single power point to the whole house." },
  { title: "Commercial", icon: "commercial", text: "Fit-outs, lighting and electrical work for shops, offices and other local businesses, done around your trading hours." },
  { title: "Data & Communications", icon: "data", text: "Data points, structured cabling and network setups so your Wi-Fi, TVs and systems work properly." },
  { title: "EV Charging", icon: "ev", text: "Home chargers installed with the right circuit and protection, so you can charge at home instead of at a station." },
  { title: "Solar & Battery", icon: "solar", text: "Solar and battery systems sized to your home or business, designed and installed by an accredited installer." },
  { title: "Switchboards & Safety", icon: "switchboard", text: "Switchboard upgrades, RCDs, smoke alarms and fault finding, so your place is safe and reliable." },
] as const;

export const WORK = [
  { photo: "work-1", alt: "Bathroom with backlit mirrors" },
  { photo: "work-2", alt: "LED-lit timber handrail" },
  { photo: "work-3", alt: "Driveway wall lighting" },
  { photo: "work-4", alt: "Bathroom with lit wall niche" },
  { photo: "work-5", alt: "Hallway with recessed LED strip" },
  { photo: "work-6", alt: "Feature pendant under skylight" },
  { photo: "work-7", alt: "Solar rails with Wagonga Inlet view" },
  { photo: "work-8", alt: "Rooftop solar panels" },
  { photo: "work-9", alt: "Living room with recessed lighting and pendant" },
  { photo: "work-10", alt: "Completed home with garden wall lighting" },
  { photo: "work-11", alt: "Home theatre with recessed lighting" },
  { photo: "work-12", alt: "Bathroom with lit wall niche" },
] as const;

export const LANDMARKS = [
  { name: "Wagonga Inlet", photo: "wagonga", text: "Narooma's tidal inlet. Waterfront homes, boat sheds and marinas." },
  { name: "Gulaga (Mount Dromedary)", photo: "", text: "The mountain over Tilba and the hinterland, and sunny rural blocks made for solar." },
  { name: "Montague Island", photo: "", text: "Offshore neighbour. A reminder salt air is hard on electrical gear, so we install for it." },
] as const;

export const AREAS = [
  "Narooma", "Dalmeny", "Kianga", "Central Tilba", "Tilba Tilba", "Bermagui",
  "Tathra", "Merimbula", "Moruya", "Mogo", "Batemans Bay", "Bodalla",
];

// Real customer reviews only. The Reviews section stays hidden until this has entries.
// Add: { quote: "…", name: "First name, Suburb", source: "Google" } (only with the customer's OK).
export const REVIEWS: { quote: string; name: string; source?: string }[] = [];
// Link to leave/see Google reviews (from Google Business Profile). Shown with the reviews when set.
export const REVIEWS_URL = "";

export const FAQ = [
  { q: "Are you licensed?", a: `Yes. We hold NSW electrical licence ${BUSINESS.licence} and Solar Accreditation Australia accreditation ${BUSINESS.saa}.` },
  { q: "Where do you work?", a: "Narooma and the surrounding South Coast area. See the servicing area list above, and if you're not sure we cover you, just ask." },
  { q: "When can you come out?", a: `We work ${BUSINESS.hours}. Send a quote request or give us a call and we'll let you know the earliest we can fit you in.` },
  { q: "Is the quote really free?", a: "Yes. Tell us about the job through the form or by phone and we'll talk it through with you. For bigger jobs we'll arrange a time to look at it on site." },
  { q: "How big a solar system do I need?", a: "It depends on how much power you use, your roof and your goals. Try the solar and battery calculator above for a rough idea, then we confirm the details on site." },
  { q: "Do you install home EV chargers?", a: "Yes. We install home chargers with the right circuit and protection for your switchboard." },
  { q: "My power keeps tripping. What should I do?", a: "Tripping can point to a fault, so don't keep resetting it. Give us a call and we'll find the cause. If you smell burning or see scorch marks, switch off at the main switch and call us or emergency services." },
];

// Town landing pages (/electrician-<slug>). Keep each intro different and only say things that are true.
export const TOWNS = [
  {
    slug: "narooma",
    name: "Narooma",
    meta: "Licensed electrician in Narooma NSW. Home and business electrical, switchboards, lighting, EV chargers, solar and battery. Local, accredited. Free quote.",
    intro: [
      "Narooma is home for us. DLEC is based here, so a call-out in Narooma, Narooma Flats or Whale Beach means a short drive, not a long trip from another town.",
      "From a single power point or a faulty switch to a full switchboard upgrade, new lighting, an EV charger or a solar and battery system, we do the work properly and leave the place tidy.",
    ],
  },
  {
    slug: "dalmeny",
    name: "Dalmeny",
    meta: "Licensed electrician in Dalmeny NSW. Electrical repairs, switchboards, lighting, EV chargers, solar and battery storage. Narooma based. Free quote.",
    intro: [
      "Dalmeny is a short drive north of our Narooma base, so we're regularly working in Dalmeny and nearby Kianga.",
      "Whether it's a renovation, a tripping circuit, a switchboard that needs upgrading, a home EV charger or solar and battery for your place, we can look after it. Tell us what you need and we'll be in touch.",
    ],
  },
];
