import { profile } from '../data/profile.js'
import { tools } from '../data/tools.js'
import { certificates } from '../data/certificates.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function About() {
  const { t, tr } = useI18n()

  return (
    <section className="container section">
      <title>{`${t('about.title')} — ${profile.name}`}</title>
      <meta name="description" content={t('about.desc')} />

      <h1>{t('about.hi', { name: profile.name })}</h1>

      <div className="photos">
        {profile.photos.map((src, i) =>
          src ? (
            <img key={i} className="photo" src={src} alt="" loading="lazy" />
          ) : (
            <div key={i} className="photo">
              {t('about.photo')} {i + 1}
            </div>
          ),
        )}
      </div>

      <div className="about-block about-story">
        {tr(profile.story).map((text, i) => (
          <p key={i}>{text}</p>
        ))}
      </div>

      <div className="about-block">
        <h2>{t('about.tools')}</h2>
        <ul className="chips">
          {tools.map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>

      <div className="about-block">
        <h2>{t('about.certs')}</h2>
        <ul className="cards-grid">
          {certificates.map((c, i) => (
            <li className="cert-card" key={i}>
              <strong>{tr(c.title)}</strong>
              <span className="muted">
                {c.issuer} · {c.year}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
