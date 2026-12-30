import { Link } from 'react-router-dom'
import BurgerMenu from './BurgerMenu.jsx'
import LangSwitch from './LangSwitch.jsx'
import Moons from './Moons.jsx'
import Nav from './Nav.jsx'
import { site } from '../data/site.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

// Хедер на всіх сторінках, крім Intro: ліворуч ім'я й мова, по центру місяці, праворуч навігація (на планшеті й телефоні бургер).
export default function Header() {
  const { tr } = useI18n()
  return (
    <header className="site-header">
      <div className="site-header__left">
        <Link to="/" className="site-header__name">
          {tr(site.name)}
        </Link>
        <LangSwitch />
      </div>
      <Moons />
      <Nav />
      <BurgerMenu />
    </header>
  )
}