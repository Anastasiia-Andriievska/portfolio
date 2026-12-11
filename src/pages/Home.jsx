import { Link } from 'react-router-dom'
import CardDeck from '../components/CardDeck.jsx'
import { profile } from '../data/profile.js'

export default function Home() {
  return (
    <>
      <title>{`${profile.name} — ${profile.role}`}</title>
      <meta name="description" content={profile.tagline} />

      <section className="container hero">
        <p className="hero__role">{profile.role}</p>
        <h1>{profile.name}</h1>
        <p className="hero__about">{profile.tagline}</p>

        <CardDeck count={3} />

        <div className="hero__actions">
          <Link to="/projects" className="btn">
            Explore
          </Link>
          <Link to="/projects?view=list">Усі проєкти</Link>
        </div>
      </section>
    </>
  )
}
