import { useLanguage } from '../context/LanguageContext'
import { OPEN, CLOSE } from '../data/hours'
import '../css/Contact.css'

function Contact() {
  const { t } = useLanguage()
  return (
    <section id="contact" className="contact section">
      <div className="container contact__grid">
        <div>
          <div className="section-header">
            <h2>{t.contact.h2}</h2>
            <p>{t.contact.p}</p>
          </div>

          <dl className="contact__info">
            <div>
              <dt>{t.contact.hours}</dt>
              <dd>
                {t.contact.everyDay} {OPEN}–{CLOSE}
              </dd>
            </div>
            <div>
              <dt>{t.contact.address}</dt>
              <dd>
                <a href="https://maps.google.com/?q=Dimokratias+41,+Marathonas+19007" target="_blank" rel="noopener noreferrer">
                  Dimokratias 41, Marathonas 19007
                </a>
              </dd>
            </div>
            <div>
              <dt>{t.contact.phone}</dt>
              <dd><a href="tel:+302294067557">22940-67557</a></dd>
            </div>
            <div>
              <dt>{t.contact.email}</dt>
              <dd><a href="mailto:fournosgkika@gmail.com">fournosgkika@gmail.com</a></dd>
            </div>
          </dl>
        </div>

        <div className="contact__map">
          <iframe
            className="contact__map-embed"
            title="Gkikas Bakery location"
            src="https://maps.google.com/maps?q=4XX8%2BM8+Marathon&output=embed&z=16"
            allowFullScreen
            loading="lazy"
            onLoad={(e) => (e.currentTarget.dataset.loaded = '')}
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  )
}

export default Contact
