import { useLanguage } from "../context/LanguageContext";
import aboutImg from "../assets/gkikas_bakehouse_1771680076_3837450841649627757_64959792227_1.jpg";
import "../css/About.css";

function About() {
  const { t } = useLanguage();
  return (
    <section id="about" className="about section">
      <div className="about__inner container">
        <div className="about__content">
          <h2>{t.about.h2}</h2>
          <p>{t.about.p1}</p>
          <p>{t.about.p2}</p>
        </div>
        <figure className="about__image">
          <img
            src={aboutImg}
            alt="Iced coffee and koulourakia on a lace tablecloth beside a vintage radio"
            loading="lazy"
            decoding="async"
          />
        </figure>
        <p className="about__line">{t.about.line}</p>
      </div>
    </section>
  );
}

export default About;
