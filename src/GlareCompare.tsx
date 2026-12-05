import { useState, type CSSProperties } from "react";

// Positions of the ceiling downlights in the living room photo (% of the image)
const LIGHTS: [number, number][] = [
  [14.0, 15.1],
  [15.4, 16.6],
  [16.9, 18.1],
  [71.4, 2.9],
  [70.2, 5.9],
  [64.2, 18.1],
];

const ROWS = [
  ["Glare", "Bare LED chip visible from across the room. Dazzles when you sit or lie down.", "Light source set back inside a deep, dark baffle, so it stays hidden from most angles."],
  ["Beam", "Wide, uneven spread with a hot centre and a ring around it.", "Controlled reflector or lens that gives a smooth, even beam."],
  ["Colour rendering", "Often around CRI 80, sometimes not stated. Colours can look flat.", "Typically CRI 90 or more, so timber, skin tones and finishes look natural."],
  ["Dimming", "Can flicker, buzz or cut out at low levels, especially on the wrong dimmer.", "Better driver that dims smoothly, matched to the dimmer we install."],
  ["Fire & insulation", "Rating isn't always clear. Some need clearances or covers in the ceiling.", "Fire-rated and insulation-rated (IC) options are available for the ceiling type."],
  ["Look in the ceiling", "Wide white trim that stands out, often with a visible ring.", "Small, dark or trimless finishes that disappear into the ceiling."],
  ["Life & warranty", "Often short-lived, with little or no warranty support.", "Longer life and a proper warranty from the manufacturer."],
  ["Cost", "Cheaper to buy.", "Costs more up front, but looks better and you don't re-do it in a few years."],
];

function Photo({ cheap }: { cheap?: boolean }) {
  return (
    <div className="gc-layer">
      <img src="/photos/work-9.jpg" alt="" aria-hidden="true" />
      {cheap && (
        <>
          <span className="gc-veil" />
          {LIGHTS.map(([x, y], i) => (
            <span key={i} className="gc-glare" style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
        </>
      )}
    </div>
  );
}

// Cross-section of a downlight in a ceiling. Rays show where the light source can be seen from.
function Section({ kind }: { kind: "cheap" | "arch" }) {
  const cheap = kind === "cheap";
  return (
    <svg viewBox="0 0 240 190" role="img" aria-label={cheap ? "Cheap downlight cross-section: LED sits flush with a shallow trim and shines out at wide angles" : "Architectural downlight cross-section: LED sits deep inside a baffle so it is only visible from below"} className="gc-svg">
      {/* ceiling */}
      <rect x="0" y="40" width="82" height="14" fill="currentColor" opacity=".22" />
      <rect x="158" y="40" width="82" height="14" fill="currentColor" opacity=".22" />
      {cheap ? (
        <>
          {/* shallow trim and bare LED */}
          <path d="M70 54 L82 54 L90 66 L150 66 L158 54 L170 54" fill="none" stroke="currentColor" strokeWidth="3" />
          <rect x="96" y="60" width="48" height="6" rx="3" fill="#fff6d6" />
          <g stroke="#fff6d6" strokeWidth="2" opacity=".85">
            <line x1="120" y1="66" x2="30" y2="170" />
            <line x1="120" y1="66" x2="60" y2="180" />
            <line x1="120" y1="66" x2="120" y2="185" />
            <line x1="120" y1="66" x2="180" y2="180" />
            <line x1="120" y1="66" x2="210" y2="170" />
          </g>
        </>
      ) : (
        <>
          {/* deep baffle with ribs, LED set back */}
          <path d="M82 54 L96 92 L144 92 L158 54" fill="none" stroke="currentColor" strokeWidth="3" />
          <g stroke="currentColor" strokeWidth="2" opacity=".6">
            <line x1="88" y1="70" x2="152" y2="70" />
            <line x1="92" y1="81" x2="148" y2="81" />
          </g>
          <rect x="102" y="46" width="36" height="6" rx="3" fill="#fff6d6" />
          <g stroke="#fff6d6" strokeWidth="2" opacity=".85">
            <line x1="120" y1="52" x2="82" y2="185" />
            <line x1="120" y1="52" x2="120" y2="185" />
            <line x1="120" y1="52" x2="158" y2="185" />
          </g>
          <g stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" opacity=".5">
            <line x1="96" y1="92" x2="40" y2="130" />
            <line x1="144" y1="92" x2="200" y2="130" />
          </g>
        </>
      )}
    </svg>
  );
}

export default function GlareCompare() {
  const [pos, setPos] = useState(50);
  const style = { "--pos": `${pos}%` } as CSSProperties;

  return (
    <section className="wrap gc">
      <p className="lt-kicker">Quality matters</p>
      <h2>Cheap downlight vs architectural low-glare</h2>
      <p className="gc-lead">
        Drag the slider. Left is a quality recessed low-glare downlight. Right is a cheap flat-trim LED downlight,
        simulated: the bare LED glares, washes the ceiling and flattens the room.
      </p>

      <div className="gc-stage" style={style}>
        <div className="gc-photo">
          <Photo />
          <div className="gc-cheap"><Photo cheap /></div>
          <span className="gc-tag gc-tag-l">Architectural low-glare</span>
          <span className="gc-tag gc-tag-r">Cheap downlight (simulated)</span>
          <span className="gc-line" aria-hidden="true" />
        </div>
        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Compare architectural and cheap downlights"
        />
      </div>

      <div className="gc-sections">
        <figure>
          <Section kind="arch" />
          <figcaption><b>Architectural low-glare.</b> The light source sits deep inside a dark baffle. You only see it when you&rsquo;re almost directly underneath, so there&rsquo;s no glare across the room.</figcaption>
        </figure>
        <figure>
          <Section kind="cheap" />
          <figcaption><b>Cheap flat-trim.</b> The bare LED sits level with the ceiling and throws light out at wide angles, straight into your eyes from across the room.</figcaption>
        </figure>
      </div>

      <div className="gc-table" role="table" aria-label="Cheap versus architectural downlights">
        <div className="gc-row gc-head" role="row">
          <span role="columnheader" />
          <span role="columnheader">Architectural low-glare</span>
          <span role="columnheader">Cheap downlight</span>
        </div>
        {ROWS.map(([k, cheap, arch]) => (
          <div className="gc-row" role="row" key={k}>
            <b role="rowheader">{k}</b>
            <span role="cell" data-label="Architectural">{arch}</span>
            <span role="cell" data-label="Cheap">{cheap}</span>
          </div>
        ))}
      </div>
      <p className="lt-small">General guide. Products vary, and there are good and bad examples at every price.</p>
    </section>
  );
}
