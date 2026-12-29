import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Footer() {
  const { tr } = useI18n()
  const { email, linkedin, behance } = profile.contacts
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p className="muted" style={{ margin: 0 }}>
          © {new Date().getFullYear()} {tr(profile.name)}
        </p>
        <ul className="contact-list" aria-label="Контакти">
          <li>
            <a href={`mailto:${email}`}>{email}</a>
          </li>
          <li>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
            </a>
          </li>
          <li>
            <a href={behance} target="_blank" rel="noopener noreferrer">
              Behance
            </a>
          </li>
        </ul>
      </div>
    </footer>
  )
}
