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
