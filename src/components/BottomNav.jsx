import { NavLink } from 'react-router-dom'
import Symbol from './Symbol.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'

// Фіксована нижня панель: 5 міні-карт з іконками.
const items = [
  { to: '/projects', key: 'nav.projects', icon: 'deck' },
  { to: '/about', key: 'nav.about', icon: 'person' },
  { to: '/experience', key: 'nav.experience', icon: 'path' },
  { to: '/playground', key: 'nav.playground', icon: 'crystal' },
  { to: '/contact', key: 'nav.contact', icon: 'mail' },
]

export default function BottomNav() {
  const { t } = useI18n()
  return (
    <nav className="bottom-nav" aria-label={t('nav.label')}>
      <ul>
        {items.map(({ to, key, icon }) => (
          <li key={to}>
            <NavLink to={to}>
              <Symbol name={icon} />
              <span>{t(key)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
