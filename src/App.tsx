import { useEffect, useState } from "react";
import { AREAS, BUSINESS, FAQ, REVIEWS, REVIEWS_URL, SERVICES, TOWNS, WORK } from "./config";
import Icon from "./Icon";
import Photo from "./Photo";
import QuoteForm from "./QuoteForm";
import SolarCalc from "./SolarCalc";

const tel = (p: string) => `tel:${p.replace(/[^\d+]/g, "")}`;

// Official Instagram and Facebook glyphs (Simple Icons, CC0). Trademarks belong to Meta.
const SOCIAL_PATH = {
  instagram: "M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077",
  facebook: "M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z",
};

function SocialIcon({ kind, size = 28 }: { kind: "instagram" | "facebook"; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="currentColor" aria-hidden="true">
      <path d={SOCIAL_PATH[kind]} />
    </svg>
  );
}

export default function App() {
  const { phone, email, licence, saa, abn, instagram, facebook } = BUSINESS;
  const [open, setOpen] = useState(false);

  // Arriving from another page with a #section in the link: scroll once the page has rendered
  useEffect(() => {
    if (window.location.hash) document.querySelector(window.location.hash)?.scrollIntoView();
  }, []);

  // FAQ structured data for Google (generated from the same list shown on the page)
  useEffect(() => {
    const el = document.createElement("script");
    el.type = "application/ld+json";
    el.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    });
    document.head.appendChild(el);
    return () => { el.remove(); };
  }, []);

  // Scroll reveals: add "in" to anything marked data-reveal once it scrolls into view
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("in"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <>
      <header className="nav">
        <div className="wrap nav-in">
          <a href="#top" aria-label="DLEC home">
            <span className="brand">
              <img src="/logo-tagline.png" alt="DLEC – Electrical, Solar & Storage" className="logo" width="1442" height="355" />
            </span>
          </a>
          <button
            className="menu-btn"
            aria-label="Menu"
            aria-expanded={open}
            aria-controls="main-nav"
            onClick={() => setOpen((o) => !o)}
          >
            <span /><span /><span />
          </button>
          <nav id="main-nav" aria-label="Main" className={open ? "open" : ""} onClick={() => setOpen(false)}>
            <a href="#about">About</a>
            <a href="#services">Services</a>
            <a href="#work">Projects</a>
            <a href="/lighting">Lighting</a>
            <a href="#solar">Solar</a>
            <a href="#area">Service area</a>
            <a href="#quote">Contact</a>
            <a href="#quote" className="btn btn-sm">Free quote</a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="hero">
          <Photo name="hero" alt="A recent DLEC project" eager />
          <div className="hero-center">
            <h1 className="sr-only">DLEC – Electrical, Solar &amp; Storage, Narooma NSW</h1>
            <div className="hero-logo" aria-hidden="true">
              <div className="wm">
                <span className="part word"><img src="/logo-tagline.png" alt="" width="1442" height="355" /></span>
                <span className="part tag"><img src="/logo-tagline.png" alt="" width="1442" height="355" /></span>
                <span className="shine" />
                <span className="strip l" />
                <span className="strip r" />
              </div>
            </div>
            <p className="eyebrow-box">Narooma · NSW Far South Coast</p>
            {phone && <a href={tel(phone)} className="hero-phone" aria-label={`Call now: DLEC on ${phone}`}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></svg>
              <span><small>Call now</small>{phone}</span>
            </a>}
            <a href="#quote" className="btn hero-btn">Free quote</a>
          </div>
        </section>

        <section id="about" className="band">
          <div className="wrap about">
            <h2 data-reveal>About</h2>
            <p data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              DLEC is Dixon Electrical, locally owned and run out of Narooma. We do electrical, solar and battery
              work for homes and businesses along the south coast. You get a clear quote, and the work is done to the standards.
            </p>
            <p data-reveal style={{ "--i": 2 } as React.CSSProperties}>
              DLEC is local through and through. We grew up on the Far South Coast, and after some years in Perth
              we've recently moved back home to Narooma. These are our streets, our beaches and our community, and
              we're proud to be working here again.
            </p>
            <div className="trust" data-reveal style={{ "--i": 3 } as React.CSSProperties}>
              <div>
                <h3>Licensed &amp; accredited</h3>
                <ul>
                  {licence && <li><b>Electrical licence</b> {licence}</li>}
                  {saa && <li><b>SAA accredited</b> {saa}</li>}
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="dark services">
          <div className="wrap">
            <h2 data-reveal>Services</h2>
            <div className="svc-grid">
              {SERVICES.map((s, i) => (
                <article className="svc" key={s.title} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                  <Icon name={s.icon} />
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="work" className="work">
          <div className="wrap">
            <h2 data-reveal>Projects</h2>
          </div>
          <div className="gallery">
            {WORK.map((w, i) => (
              <figure key={w.photo} data-reveal="wipe" style={{ "--i": i % 4 } as React.CSSProperties}><Photo name={w.photo} alt={w.alt} /></figure>
            ))}
          </div>
        </section>

        {REVIEWS.length > 0 && (
          <section id="reviews" className="band">
            <div className="wrap">
              <h2 data-reveal>What customers say</h2>
              <div className="reviews">
                {REVIEWS.map((r, i) => (
                  <figure key={r.name + i} className="review" data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                    <blockquote>“{r.quote}”</blockquote>
                    <figcaption>{r.name}{r.source ? ` · ${r.source}` : ""}</figcaption>
                  </figure>
                ))}
              </div>
              {REVIEWS_URL && <p data-reveal><a className="btn" href={REVIEWS_URL} target="_blank" rel="noopener noreferrer">See all reviews</a></p>}
            </div>
          </section>
        )}

        <section id="lighting" className="lt-promo">
          <div className="wrap lt-promo-in">
            <div data-reveal="wipe" className="lt-promo-img"><Photo name="work-9" alt="Living room with recessed downlights" /></div>
            <div data-reveal style={{ "--i": 1 } as React.CSSProperties}>
              <h2>See the difference lighting makes</h2>
              <p>Try our lighting demo: switch a real room between warm and cool white, dim it, and compare a cheap downlight with a quality low-glare one.</p>
              <a href="/lighting" className="btn">Try the lighting demo</a>
            </div>
          </div>
        </section>

        <section id="solar" className="dark">
          <div className="wrap">
            <h2 data-reveal>Solar &amp; battery calculator</h2>
            <p data-reveal style={{ "--i": 1 } as React.CSSProperties}>Get a rough idea of the solar and battery size that suits your home, using your electricity bill.</p>
            <div data-reveal style={{ "--i": 2 } as React.CSSProperties}><SolarCalc /></div>
          </div>
        </section>

        <section id="faq" className="band">
          <div className="wrap">
            <h2 data-reveal>Common questions</h2>
            <div className="faq">
              {FAQ.map((f, i) => (
                <details key={f.q} data-reveal style={{ "--i": i % 3 } as React.CSSProperties}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="area" className="band">
          <div className="wrap">
            <h2 data-reveal>Servicing area</h2>
            <ul className="towns">
              {AREAS.map((a, i) => <li key={a} data-reveal style={{ "--i": i % 4 } as React.CSSProperties}>{TOWNS.find((t) => t.name === a) ? <a href={`/electrician-${TOWNS.find((t) => t.name === a)!.slug}`}>{a}</a> : a}</li>)}
            </ul>
            <p className="note">Not on the list? Ask anyway.</p>
          </div>
        </section>

        <section id="quote" className="dark">
          <div className="wrap quote">
            <div data-reveal>
              <h2 data-reveal>Contact us</h2>
              <p className="sub">Tell us about the job and we'll get back to you.</p>
              <ul className="contact">
                {phone && <li><a href={tel(phone)}>{phone}</a></li>}
                {email && <li><a href={`mailto:${email}`}>{email}</a></li>}
                <li>{BUSINESS.location}</li>
                <li>{BUSINESS.hours}</li>
              </ul>
            </div>
            <div data-reveal style={{ "--i": 2 } as React.CSSProperties}><QuoteForm /></div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap foot-in">
          <p>© {new Date().getFullYear()} DLEC – {BUSINESS.fullName}. {BUSINESS.location}.</p>
          <p>{licence && <>Electrical licence {licence}. </>}{saa && <>SAA accreditation {saa}. </>}{abn && <>ABN {abn}.</>}</p>
          {instagram && (
            <p>
              <a className="foot-ig" href={`https://instagram.com/${instagram}`} target="_blank" rel="noopener noreferrer">
                <SocialIcon kind="instagram" />
                @{instagram}
              </a>
              {facebook && (
                <a className="foot-ig" href={facebook} target="_blank" rel="noopener noreferrer" style={{ marginLeft: 20 }}>
                  <SocialIcon kind="facebook" />
                  Facebook
                </a>
              )}
            </p>
          )}
        </div>
      </footer>
      {(phone || instagram || facebook) && (
        <aside className="side-social" aria-label="Social media">
          {phone && (
            <a href={tel(phone)} aria-label={`Call DLEC on ${phone}`} title={phone}>
              <svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
              </svg>
            </a>
          )}
          {instagram && <a href={`https://instagram.com/${instagram}`} target="_blank" rel="noopener noreferrer" aria-label="DLEC on Instagram"><SocialIcon kind="instagram" size={26} /></a>}
          {facebook && <a href={facebook} target="_blank" rel="noopener noreferrer" aria-label="DLEC on Facebook"><SocialIcon kind="facebook" size={26} /></a>}
        </aside>
      )}
      {phone && <a href={tel(phone)} className="fab">Call {phone}</a>}
    </>
  );
}
