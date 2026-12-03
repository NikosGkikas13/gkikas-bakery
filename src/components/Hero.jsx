import { useLanguage } from "../context/LanguageContext";
import { OPEN, CLOSE, isOpenNow } from "../data/hours";
import "../css/Hero.css";

const MAPS_URL = "https://maps.google.com/?q=Dimokratias+41,+Marathonas+19007";

function Hero() {
  const { t } = useLanguage();
  // shortcut: evaluated on render only, goes stale if the tab stays open across 06:00/20:30; add a timer if that matters
  const open = isOpenNow();

  return (
    <section id="hero" className="hero">
      <div className="hero__inner container">
        <div className="hero__content">
          <h1>{t.hero.h1a}</h1>
          <p className="hero__tagline">{t.hero.tagline}</p>
          <div className="hero__actions">
            <a href="#products" className="btn btn-primary">
              {t.hero.cta1}
            </a>
            <a href="tel:+302294067557" className="btn btn-secondary">
              {t.hero.call}
            </a>
          </div>
          <p className="hero__since">{t.hero.since}</p>
        </div>

        <aside className="hero__status" data-open={open || undefined}>
          <p className="hero__status-state">
            <span className="hero__status-dot" aria-hidden="true" />
            {open ? t.hero.statusOpen : t.hero.statusClosed}
          </p>
          <p className="hero__status-time">
            {open ? `${t.hero.openUntil} ${CLOSE}` : `${t.hero.opensAt} ${OPEN}`}
          </p>
          <address className="hero__status-address">
            Dimokratias 41
            <br />
            Marathonas 19007
          </address>
          <a href={MAPS_URL} target="_blank" rel="noopener noreferrer">
            {t.hero.directions}
          </a>
        </aside>
      </div>
    </section>
  );
}

export default Hero;
