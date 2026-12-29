import { Link } from 'react-router-dom'
import CardDeck from '../components/CardDeck.jsx'
import Typewriter from '../components/Typewriter.jsx'
import LocalTime from '../components/LocalTime.jsx'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Home() {
  const { t, tr } = useI18n()
  const heading = `${t('home.greeting')} ${tr(profile.name)}`

  return (
    <>
      <title>{`${tr(profile.name)} — ${tr(profile.role)}`}</title>
      <meta name="description" content={tr(profile.tagline)} />

      <section className="container hero">
        <div className="hero__status">
          {profile.available && (
            <span className="badge">
              <i className="badge__dot" aria-hidden="true" />
              {t('home.available')}
            </span>
          )}
          <LocalTime />
        </div>

        <p className="hero__role">{tr(profile.role)}</p>
        <Typewriter text={heading} />
        <p className="hero__about">{tr(profile.tagline)}</p>

        <CardDeck count={3} />

        <div className="hero__actions">
          <Link to="/projects" className="btn">
            {t('home.explore')}
          </Link>
        </div>
      </section>
    </>
  )
}
