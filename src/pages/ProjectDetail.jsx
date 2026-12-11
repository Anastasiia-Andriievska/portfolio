import { Link, useParams } from 'react-router-dom'
import CaseSection from '../components/CaseSection.jsx'
import NotFound from './NotFound.jsx'
import { getProject, getNeighbours } from '../data/projects/index.js'

export default function ProjectDetail() {
  const { slug } = useParams()
  const project = getProject(slug)
  if (!project) return <NotFound />

  const { sections: s, prev, next } = { ...project, ...getNeighbours(slug) }

  return (
    <article>
      <title>{`${project.title} — кейс | Anastasiia`}</title>
      <meta name="description" content={project.summary} />

      <header className="container case-hero">
        <p className="eyebrow">
          {project.card.numeral} · {project.card.name}
        </p>
        <h1>{project.title}</h1>
        <p className="muted">{project.summary}</p>
        <div className="case-meta">
          <span>{project.year}</span>
          <span>{project.role}</span>
          <span>{project.isTeamProject ? 'Командний проєкт' : 'Індивідуальний проєкт'}</span>
        </div>
      </header>

      <div className="container" style={{ marginBottom: 'var(--space-5)' }}>
        {project.cover ? (
          <img className="case-cover" src={project.cover} alt="" loading="lazy" />
        ) : (
          <div className="case-cover">Обкладинка кейсу</div>
        )}
      </div>

      {project.isTeamProject && (
        <div className="container">
          <p className="case-note">
            <strong>Що робила саме я:</strong> {project.myContribution}
          </p>
        </div>
      )}

      <CaseSection title="Контекст">
        <p>{s.context}</p>
      </CaseSection>
      <CaseSection title="Моя роль">
        <p>{s.role}</p>
      </CaseSection>
      <CaseSection title="Проблема">
        <p>{s.problem}</p>
      </CaseSection>
      <CaseSection title="Процес">
        <ol>
          {s.process.map((step, i) => (
            <li key={i}>{step}</li>
          ))}
        </ol>
      </CaseSection>
      <CaseSection title="Рішення">
        <p>{s.solution}</p>
      </CaseSection>
      <CaseSection title="Результат">
        <p>{s.result}</p>
      </CaseSection>

      <nav className="container case-nav" aria-label="Інші кейси">
        {prev ? <Link to={`/projects/${prev.slug}`}>← {prev.title}</Link> : <span />}
        <Link to="/projects">Усі проєкти</Link>
        {next ? <Link to={`/projects/${next.slug}`}>{next.title} →</Link> : <span />}
      </nav>
    </article>
  )
}
