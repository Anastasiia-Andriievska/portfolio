import { Link, useParams } from 'react-router-dom'
import CaseSection from '../components/CaseSection.jsx'
import NotFound from './NotFound.jsx'
import { getProject, getNeighbours } from '../data/projects/index.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function ProjectDetail() {
  const { slug } = useParams()
  const { t, tr } = useI18n()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const s = project.sections
  const { prev, next } = getNeighbours(slug)
  const process = tr(s.process)

  return (
    <article>
      <title>{`${project.title} — ${t('case.titleSuffix')} | Anastasiia`}</title>
      <meta name="description" content={tr(project.summary)} />

      <header className="container case-hero">
        <p className="eyebrow">
          {project.card.numeral} · {tr(project.card.name)}
        </p>
        <h1>{project.title}</h1>
        <p className="muted">{tr(project.summary)}</p>
        <div className="case-meta">
          <span>{project.year}</span>
          <span>{tr(project.role)}</span>
          <span>{project.isTeamProject ? t('case.team') : t('case.solo')}</span>
        </div>
      </header>

      <div className="container" style={{ marginBottom: 'var(--space-5)' }}>
        {project.cover ? (
          <img className="case-cover" src={project.cover} alt="" loading="lazy" />
        ) : (
          <div className="case-cover">{t('case.cover')}</div>
        )}
      </div>

      {project.isTeamProject && (
        <div className="container">
          <p className="case-note">
            <strong>{t('case.mine')}</strong> {tr(project.myContribution)}
          </p>
        </div>
      )}

      <CaseSection title={t('case.context')}>
        <p>{tr(s.context)}</p>
      </CaseSection>
      <CaseSection title={t('case.role')}>
        <p>{tr(s.role)}</p>
      </CaseSection>
      <CaseSection title={t('case.problem')}>
        <p>{tr(s.problem)}</p>
      </CaseSection>
      <CaseSection title={t('case.process')}>
        <ol>
          {process.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </CaseSection>
      <CaseSection title={t('case.solution')}>
        <p>{tr(s.solution)}</p>
      </CaseSection>
      <CaseSection title={t('case.result')}>
        <p>{tr(s.result)}</p>
      </CaseSection>

      <nav className="container case-nav" aria-label={t('case.nav')}>
        {prev ? <Link to={`/projects/${prev.slug}`}>← {prev.title}</Link> : <span />}
        <Link to="/projects">{t('case.all')}</Link>
        {next ? <Link to={`/projects/${next.slug}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  )
}
