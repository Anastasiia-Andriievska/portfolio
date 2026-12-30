import { NavLink } from 'react-router-dom'
import { AboutIcon, ContactsIcon, PredictionIcon, ProjectsIcon } from './NavIcons.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'

// 4 кнопки: на комп'ютері стоять у хедері праворуч, на планшеті й телефоні живуть у бургер-меню (BurgerMenu.jsx).
const items = [
  { to: '/projects', key: 'nav.projects', Icon: ProjectsIcon },
  { to: '/about', key: 'nav.about', Icon: AboutIcon },
  { to: '/prediction', key: 'nav.prediction', Icon: PredictionIcon },
  { to: '/contacts', key: 'nav.contacts', Icon: ContactsIcon },
]

export default function Nav({ onNavigate }) {
  const { t } = useI18n()
  return (
    <nav className="nav" aria-label={t('nav.label')}>
      <ul>
        {items.map(({ to, key, Icon }) => (
          <li key={to}>
            <NavLink to={to} onClick={onNavigate}>
              <Icon />
              <span>{t(key)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}