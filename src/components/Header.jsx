import { Link, NavLink } from 'react-router-dom'
import { profile } from '../data/profile.js'

export default function Header() {
  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to="/" className="logo">
          {profile.name}
        </Link>
        <nav className="nav" aria-label="Головна навігація">
          <NavLink to="/projects">Проєкти</NavLink>
          <NavLink to="/about">Про мене</NavLink>
        </nav>
      </div>
    </header>
  )
}
