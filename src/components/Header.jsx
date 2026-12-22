import { Link } from 'react-router-dom'
import Moons from './Moons.jsx'
import Nav from './Nav.jsx'
import { site } from '../data/site.js'

// Хедер на всіх сторінках, крім Intro: ліворуч ім'я, по центру місяці, праворуч навігація.
export default function Header() {
  return (
    <header className="site-header">
      <Link to="/" className="site-header__name">
        {site.name}
      </Link>
      <Moons />
      <Nav />
    </header>
  )
}