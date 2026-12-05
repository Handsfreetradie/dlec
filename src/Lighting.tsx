import { useMemo, useState, type CSSProperties } from "react";
import { BUSINESS } from "./config";
import GlareCompare from "./GlareCompare";

const FITTINGS = [
  {
    name: "Fixed downlight",
    best: "General lighting in living areas, hallways, kitchens",
    note: "Recessed into the ceiling and pointing straight down. Clean, simple and the most common choice. Spacing and beam angle decide whether you get even light or pools of light.",
  },
  {
    name: "Tilt / gimbal",
    best: "Feature walls, artwork, bookshelves, sloped ceilings",
    note: "The light head swivels so you can aim it. Great for picking out a feature without lighting the whole room, and for sloped ceilings where a fixed light would point sideways.",
  },
  {
    name: "Wall washer",
    best: "Feature walls, curtains, stone or timber cladding",
    note: "Sits close to a wall and spreads light evenly down its face. Makes a room feel taller and wider. Texture shows up nicely, so the wall finish matters.",
  },
  {
    name: "Track & spots",
    best: "Open-plan spaces, shops, studios, anywhere the layout may change",
    note: "Spots slide along a track and can be re-aimed any time. Handy when you rearrange furniture or want to light different things through the year.",
  },
  {
    name: "Pendants",
    best: "Over dining tables, kitchen islands, stairwells",
    note: "Hang down on a cord and double as a feature. Height over the table matters, and a dimmer lets the same light work for dinner or homework.",
  },
  {
    name: "LED strip & niche lighting",
    best: "Under benches, in shower niches, along walls, toe-kicks",
    note: "A continuous line of soft light. Good for a gentle glow at night and for showing off texture. Needs the right driver and a dimmer that suits the strip.",
  },
];

const TEMPS = [
  { k: 2700, label: "Warm white", use: "Living rooms and bedrooms. Cosy and relaxed, similar to an old halogen globe." },
  { k: 3000, label: "Soft white", use: "Dining areas and kitchens where you want warm but a bit crisper." },
  { k: 4000, label: "Neutral white", use: "Kitchens, bathrooms, laundries and offices. Clean, balanced light." },
  { k: 5000, label: "Cool white", use: "Garages, workshops and task areas where you need to see detail." },
  { k: 6500, label: "Daylight", use: "Commercial and utility spaces. Bright and bluish, can feel harsh at home." },
];

// How each photo gets re-lit.
// The whole photo takes the light colour, except daylight areas (windows) listed in `holes`.
// `ref` is the colour temperature the photo was already lit with. Coordinates are % of the photo.
type Pt = [number, number];
type Room = {
  key: string;
  name: string;
  photo: string;
  alt: string;
  ref: number;
  startK: number;
  holes?: Pt[][];
};
const ROOMS: Room[] = [
  {
    key: "living",
    name: "Living & dining",
    photo: "/photos/work-9.jpg",
    alt: "Living and dining room with recessed downlights and a pendant",
    ref: 4000,
    startK: 4000,
    holes: [[[41.3, 31], [41.3, 59], [67.6, 59], [67.6, 31]]],
  },
  {
    key: "bathroom",
    name: "Bathroom",
    photo: "/photos/work-12.jpg",
    alt: "Bathroom with recessed downlights and a lit shower niche",
    ref: 4000,
    startK: 4000,
    holes: [
      [[52.3, 25.8], [53.4, 39.1], [76.7, 35.7], [76.9, 22]],
      [[91.5, 17], [92.5, 32], [100, 33], [100, 14]],
    ],
  },
];

// Colour swatches to show how everyday colours shift
const SWATCHES = [
  { name: "White wall", c: "#efefef" },
  { name: "Grey", c: "#8d8d8d" },
  { name: "Timber", c: "#b07a45" },
  { name: "Green", c: "#4f8a3a" },
  { name: "Terracotta", c: "#c4553d" },
  { name: "Blue", c: "#3f7da6" },
];

function kelvinToRgb(k: number): [number, number, number] {
  const t = k / 100;
  const clamp = (n: number) => Math.max(0, Math.min(255, Math.round(n)));
  const r = t <= 66 ? 255 : 329.698727446 * Math.pow(t - 60, -0.1332047592);
  const g = t <= 66 ? 99.4708025861 * Math.log(t) - 161.1195681661 : 288.1221695283 * Math.pow(t - 60, -0.0755148492);
  const b = t >= 66 ? 255 : t <= 19 ? 0 : 138.5177312231 * Math.log(t - 10) - 305.0447927307;
  return [clamp(r), clamp(g), clamp(b)];
}

const toLinear = (v: number) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
};

// Light of another colour temperature scales each
// colour channel (in linear light) by the ratio between the two light colours.
const ADAPT = 0.55; // eyes and cameras adapt, so the shift is only partly applied

function tintGains(k: number, refK: number): [number, number, number] {
  const a = kelvinToRgb(k).map(toLinear);
  const ref = kelvinToRgb(refK).map(toLinear);
  const ratio = a.map((v, i) => Math.pow(v / ref[i], ADAPT));
  const y = 0.2126 * ratio[0] + 0.7152 * ratio[1] + 0.0722 * ratio[2];
  return [ratio[0] / y, ratio[1] / y, ratio[2] / y];
}

export default function Lighting() {
  const { phone, licence, saa, abn } = BUSINESS;
  const [roomKey, setRoomKey] = useState("living");
  const [kelvin, setKelvin] = useState(4000);
  const [dim, setDim] = useState(100);
  const [menu, setMenu] = useState(false);

  const room = ROOMS.find((r) => r.key === roomKey)!;
  const temp = TEMPS.find((t) => t.k === kelvin)!;
  const [gr, gg, gb] = useMemo(() => tintGains(kelvin, room.ref), [kelvin, room.ref]);
  const [sr, sg, sb] = useMemo(() => tintGains(kelvin, 4000), [kelvin]);

  const outer = "0 0, 100% 0, 100% 100%, 0 100%, 0 0";
  const holePath = (room.holes ?? []).map((h) => `${h.map(([x, y]) => `${x}% ${y}%`).join(", ")}, ${h[0][0]}% ${h[0][1]}%, 0 0`).join(", ");
  const hole = `polygon(evenodd, ${outer}${holePath ? ", " + holePath : ""})`;
  const bright = (0.35 + 0.65 * (dim / 100)).toFixed(3);
  const litStyle: CSSProperties = { filter: `url(#lt-tint) brightness(${bright})`, clipPath: hole };

  return (
    <>
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true" focusable="false">
        <filter id="lt-tint" colorInterpolationFilters="linearRGB">
          <feColorMatrix type="matrix" values={`${gr.toFixed(4)} 0 0 0 0  0 ${gg.toFixed(4)} 0 0 0  0 0 ${gb.toFixed(4)} 0 0  0 0 0 1 0`} />
        </filter>
        <filter id="lt-sw" colorInterpolationFilters="linearRGB">
          <feColorMatrix type="matrix" values={`${sr.toFixed(4)} 0 0 0 0  0 ${sg.toFixed(4)} 0 0 0  0 0 ${sb.toFixed(4)} 0 0  0 0 0 1 0`} />
        </filter>
      </svg>

      <header className="nav">
        <div className="wrap nav-in">
          <a href="/" aria-label="DLEC home">
            <span className="brand">
              <img src="/logo-tagline.png" alt="DLEC – Electrical, Solar & Storage" className="logo" width="1442" height="355" />
            </span>
          </a>
          <button className="menu-btn" aria-label="Menu" aria-expanded={menu} aria-controls="main-nav" onClick={() => setMenu((o) => !o)}>
            <span /><span /><span />
          </button>
          <nav id="main-nav" aria-label="Main" className={menu ? "open" : ""} onClick={() => setMenu(false)}>
            <a href="/">Home</a>
            <a href="/#services">Services</a>
            <a href="/#quote">Contact</a>
            <a href="/?service=Design%20%26%20Consulting#quote" className="btn btn-sm">Free quote</a>
          </nav>
        </div>
      </header>

      <main className="lt">
        <section className="lt-intro wrap">
          <p className="lt-kicker">Lighting design</p>
          <h1>See the difference light colour makes</h1>
          <p>
            Same room, same lights, different colour temperature. Pick a room, change the colour and try the dimmer.
          </p>
        </section>

        <section className="wrap lt-demo">
          <div className="lt-stage">
            <div className="lt-photo" style={{ aspectRatio: "1090 / 728" }}>
              <img className="lt-base" src={room.photo} alt={room.alt} />
              <img className="lt-lit" src={room.photo} alt="" aria-hidden="true" style={litStyle} />
            </div>
            <p className="lt-cap">{temp.k}K &middot; {temp.label} &middot; {dim}% brightness</p>

            <p className="lt-sw-title">How your colours will look under this light</p>
            <div className="lt-swatches" aria-label="How common colours look under this light">
              {SWATCHES.map((s) => (
                <figure key={s.name}>
                  <span style={{ background: s.c, filter: `url(#lt-sw) brightness(${bright})` }} />
                  <figcaption>{s.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>

          <div className="lt-panel">
            <fieldset>
              <legend>Room</legend>
              <div className="lt-opts">
                {ROOMS.map((r) => (
                  <button key={r.key} type="button" aria-pressed={roomKey === r.key} onClick={() => { setRoomKey(r.key); setKelvin(r.startK); }}>{r.name}</button>
                ))}
              </div>
            </fieldset>

            <fieldset>
              <legend>Colour temperature</legend>
              <div className="lt-opts">
                {TEMPS.map((t) => {
                  const [tr, tg, tb] = kelvinToRgb(t.k);
                  return (
                    <button key={t.k} type="button" aria-pressed={kelvin === t.k} onClick={() => setKelvin(t.k)}>
                      <i style={{ background: `rgb(${tr}, ${tg}, ${tb})` }} />{t.k}K
                    </button>
                  );
                })}
              </div>
            </fieldset>

            <label className="lt-dim">
              <span>Dimmer <b>{dim}%</b></span>
              <input type="range" min={10} max={100} value={dim} onChange={(e) => setDim(Number(e.target.value))} />
            </label>

            <div className="lt-temp-note">
              <h2>{temp.k}K &middot; {temp.label}</h2>
              <p>{temp.use}</p>
            </div>
            <p className="lt-small">
              The photos are of real jobs. The colour change is calculated from the light colour, so it&rsquo;s a very
              good guide, but screens vary and finishes look different in the flesh. We can bring samples on site.
            </p>
          </div>
        </section>

        <GlareCompare />

        <section className="wrap lt-fit">
          <h2>Types of lighting</h2>
          <div className="lt-fit-grid">
            {FITTINGS.map((f) => (
              <article key={f.name}>
                <h3>{f.name}</h3>
                <p className="lt-best"><b>Best for:</b> {f.best}</p>
                <p>{f.note}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wrap lt-good">
          <h2>Things we sort out in a layout</h2>
          <ul>
            <li>Where lights go, so you get even light without dark patches or glare.</li>
            <li>Fire-rated and insulation-rated fittings where the ceiling needs them.</li>
            <li>Dimmers matched to the lights, so they don&rsquo;t flicker or buzz.</li>
            <li>Switching and zones, so the kitchen, dining and living can be set separately.</li>
            <li>One colour temperature through connected rooms so the light looks consistent.</li>
          </ul>
        </section>

        <section className="lt-cta">
          <div className="wrap">
            <h2>Planning a new build or renovation?</h2>
            <p>We&rsquo;ll go through your plans and put together a lighting layout.</p>
            <a href="/?service=Design%20%26%20Consulting#quote" className="btn">Get a lighting layout quote</a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-in">
          <p>© {new Date().getFullYear()} DLEC – {BUSINESS.fullName}. {BUSINESS.location}.</p>
          <p>{licence && <>Electrical licence {licence}. </>}{saa && <>SAA accreditation {saa}. </>}{abn && <>ABN {abn}.</>}</p>
        </div>
      </footer>
      {phone && <a href={`tel:${phone.replace(/[^\d+]/g, "")}`} className="fab">Call {phone}</a>}
    </>
  );
}
