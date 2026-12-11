import { Link } from 'react-router-dom'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Header() {
  const { lang, setLang, t } = useI18n()
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="monogram" aria-label={profile.name}>
          {profile.initials}
        </Link>
        <div className="lang" role="group" aria-label={t('lang.label')}>
          {['uk', 'en'].map((l) => (
            <button key={l} type="button" aria-pressed={lang === l} onClick={() => setLang(l)}>
              {l.toUpperCase()}
            </button>
          ))}
        </div>
      </div>
    </header>
  )
}
