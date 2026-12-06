import { useEffect, useState } from "react";
import { BUSINESS, SERVICES, TOWNS } from "./config";
import QuoteForm from "./QuoteForm";

// One page per town (e.g. /electrician-dalmeny) so people searching "electrician <town>" land on a page about that town.
export default function Town({ slug }: { slug: string }) {
  const town = TOWNS.find((t) => t.slug === slug)!;
  const [menu, setMenu] = useState(false);
  const { phone, licence, saa, abn } = BUSINESS;

  useEffect(() => {
    document.title = `Electrician in ${town.name} | DLEC – Electrical, Solar & Battery`;
    const desc = document.querySelector('meta[name="description"]');
    desc?.setAttribute("content", town.meta);
    window.scrollTo(0, 0);
    const ld = document.createElement("script");
    ld.type = "application/ld+json";
    ld.textContent = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "Electrician",
      name: "DLEC – Dixon Electrical",
      telephone: "+61407405768",
      areaServed: town.name,
      address: { "@type": "PostalAddress", addressLocality: "Narooma", addressRegion: "NSW", postalCode: "2546", addressCountry: "AU" },
    });
    document.head.appendChild(ld);
    return () => { ld.remove(); };
  }, [town]);

  return (
    <>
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
            <a href="/#solar">Solar</a>
            <a href="#quote" className="btn btn-sm">Free quote</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="band town-hero">
          <div className="wrap">
            <p className="eyebrow">Servicing {town.name} and nearby</p>
            <h1>Electrician in {town.name}</h1>
            {town.intro.map((p) => <p key={p} className="town-p">{p}</p>)}
            <p className="town-p">
              Licensed NSW electrical contractor {licence && <>(licence {licence})</>}{saa && <>, Solar Accreditation Australia {saa}</>}. Open {BUSINESS.hours}.
            </p>
            <a href="#quote" className="btn">Get a free quote</a>
          </div>
        </section>

        <section className="dark">
          <div className="wrap">
            <h2>What we do in {town.name}</h2>
            <div className="town-svcs">
              {SERVICES.map((s) => (
                <article key={s.title}>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              ))}
            </div>
            <p className="town-p"><a href="/#solar">Try our solar and battery calculator</a> for a rough idea of the system size that suits your home.</p>
          </div>
        </section>

        <section id="quote" className="dark">
          <div className="wrap">
            <h2>Free quote in {town.name}</h2>
            <p className="town-p">Tell us about the job and we'll get back to you.{phone && <> Or call <a href={`tel:${phone.replace(/[^\d+]/g, "")}`}>{phone}</a>.</>}</p>
            <QuoteForm />
            <p className="town-p">Also servicing: {TOWNS.filter((t) => t.slug !== slug).map((t, i) => (
              <span key={t.slug}>{i > 0 && ", "}<a href={`/electrician-${t.slug}`}>{t.name}</a></span>
            ))} and the wider <a href="/#area">Eurobodalla and Bega Valley</a>.</p>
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
