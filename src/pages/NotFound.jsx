import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section className="container section" style={{ textAlign: 'center' }}>
      <title>Сторінку не знайдено</title>
      <p className="eyebrow">404</p>
      <h1>Цієї карти немає в колоді</h1>
      <p className="muted">Схоже, сторінка переїхала або ніколи не існувала.</p>
      <Link to="/projects" className="btn">
        До проєктів
      </Link>
    </section>
  )
}
