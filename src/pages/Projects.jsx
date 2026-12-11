import { useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import TarotCard from '../components/TarotCard.jsx'
import { projects } from '../data/projects/index.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const statusKey = (p) => (p.status === 'coming-soon' ? 'status.soon' : 'status.published')

export default function Projects() {
  const { t, tr } = useI18n()
  const [params, setParams] = useSearchParams()
  const view = params.get('view') === 'list' ? 'list' : 'deck'
  const [openSlug, setOpenSlug] = useState(null)

  const setView = (v) => setParams(v === 'list' ? { view: 'list' } : {})

  return (
    <section className="container section">
      <title>{`${t('projects.title')} — Anastasiia`}</title>
      <meta name="description" content={t('projects.desc')} />

      <div className="page-head">
        <div>
          <p className="eyebrow">{t('projects.eyebrow')}</p>
          <h1 style={{ marginBottom: 0 }}>{t('projects.title')}</h1>
        </div>
        <div className="toggle" role="group" aria-label={t('projects.view')}>
          <button type="button" aria-pressed={view === 'deck'} onClick={() => setView('deck')}>
            {t('projects.deck')}
          </button>
          <button type="button" aria-pressed={view === 'list'} onClick={() => setView('list')}>
            {t('projects.list')}
          </button>
        </div>
      </div>

      {view === 'deck' ? (
        <>
          <p className="spread__hint" style={{ textAlign: 'center', marginBottom: 'var(--space-6)' }}>
            {t('projects.hint')}
          </p>
          <ul className="spread" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {projects.map((p) => {
              const open = openSlug === p.slug
              const soon = p.status === 'coming-soon'
              return (
                <li className="spread__item" key={p.slug}>
                  <TarotCard
                    card={p.card}
                    meta={`${p.year} · ${tr(p.role)}`}
                    flipped={open}
                    onToggle={() => setOpenSlug(open ? null : p.slug)}
                  />
                  <div className="spread__preview" aria-live="polite">
                    {open && (
                      <>
                        <h2 className="spread__title">{p.title}</h2>
                        <p>{tr(p.summary)}</p>
                        <p className="status" data-soon={soon || undefined}>
                          {t(statusKey(p))}
                        </p>
                        {!soon && (
                          <Link to={`/projects/${p.slug}`} className="btn">
                            {t('projects.open')}
                          </Link>
                        )}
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
          {projects.map((p) => {
            const soon = p.status === 'coming-soon'
            const body = (
              <>
                <p className="eyebrow" style={{ margin: 0 }}>
                  {p.card.numeral} · {p.year} · {tr(p.role)}
                </p>
                <h2>{p.title}</h2>
                <span className="muted">{tr(p.summary)}</span>
                <span className="status" data-soon={soon || undefined}>
                  {t(statusKey(p))}
                </span>
              </>
            )
            return (
              <li key={p.slug}>
                {soon ? <div className="project-list__row">{body}</div> : <Link to={`/projects/${p.slug}`}>{body}</Link>}
              </li>
            )
          })}
        </ul>
      )}
    </section>
  )
}
