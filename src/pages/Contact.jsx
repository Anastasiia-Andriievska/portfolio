import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Contact() {
  const { t } = useI18n()
  const { email, linkedin, behance } = profile.contacts

  return (
    <section className="container section contact">
      <title>{`${t('contact.title')} — ${profile.name}`}</title>
      <meta name="description" content={t('contact.desc')} />

      <h1 className="contact__headline">{t('contact.headline')}</h1>
      <p className="muted">{t('contact.text')}</p>

      <div className="contact__actions">
        <a className="btn" href={`mailto:${email}`}>
          {t('contact.email')}
        </a>
        <a className="btn btn--ghost" href={linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="btn btn--ghost" href={behance} target="_blank" rel="noopener noreferrer">
          Behance
        </a>
        <a className="btn btn--ghost" href={profile.cv} download>
          {t('contact.cv')}
        </a>
      </div>
    </section>
  )
}
