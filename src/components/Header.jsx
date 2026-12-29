import { Link } from 'react-router-dom'
import LangSwitch from './LangSwitch.jsx'
import Moons from './Moons.jsx'
import Nav from './Nav.jsx'
import { site } from '../data/site.js'

// Хедер на всіх сторінках, крім Intro: ліворуч ім'я й мова, по центру місяці, праворуч навігація.
export default function Header() {
  return (
    <header className="site-header">
      <div className="site-header__left">
        <Link to="/" className="site-header__name">
          {site.name}
        </Link>
        <LangSwitch />
      </div>
      <Moons />
      <Nav />
    </header>
  )
}