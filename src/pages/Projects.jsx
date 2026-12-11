import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import TarotCard from '../components/TarotCard.jsx'
import { projects } from '../data/projects/index.js'

export default function Projects() {
  const [params, setParams] = useSearchParams()
  const view = params.get('view') === 'list' ? 'list' : 'deck'
  const [openSlug, setOpenSlug] = useState(null)

  const setView = (v) => setParams(v === 'list' ? { view: 'list' } : {})

  return (
    <section className="container section">
      <title>Проєкти — Anastasiia</title>
      <meta name="description" content="Три кейси у вигляді розкладу таро: оберіть карту або перегляньте список." />

      <div className="page-head">
        <div>
          <p className="eyebrow">Розклад із трьох карт</p>
          <h1 style={{ marginBottom: 0 }}>Проєкти</h1>
        </div>
        <div className="toggle" role="group" aria-label="Режим перегляду">
          <button type="button" aria-pressed={view === 'deck'} onClick={() => setView('deck')}>
            Колода
          </button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            Список
          </button>
        </div>
      </div>

      {view === 'deck' ? (
        <>
          <p className="spread__hint" style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            Оберіть карту
          </p>
          <ul className="spread" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {projects.map((p) => {
              const open = openSlug === p.slug
              return (
                <li className="spread__item" key={p.slug}>
                  <TarotCard
                    project={p}
                    flipped={open}
                    onToggle={() => setOpenSlug(open ? null : p.slug)}
                  />
                  <div className="spread__preview" aria-live="polite">
                    {open && (
                      <>
                        <p>{p.summary}</p>
                        <Link to={`/projects/${p.slug}`} className="btn">
                          Відкрити кейс
                        </Link>
                      </>
                    )}
                  </div>
                </li>
              )
            })}
          </ul>
        </>
      ) : (
        <ul className="project-list">
          {projects.map((p) => (
            <li key={p.slug}>
              <Link to={`/projects/${p.slug}`}>
                <p className="eyebrow" style={{ margin: 0 }}>
                  {p.card.numeral} · {p.year} · {p.role}
                </p>
                <h2>{p.title}</h2>
                <span className="muted">{p.summary}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
