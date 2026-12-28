import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { prefersReduced, useInView } from '../components/case/useScene.js'
import { useReveal } from '../components/case/useReveal.js'
import { about } from '../data/about.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const h = about.headings

function Star() {
  return (
    <svg className="node" viewBox="0 0 32 32" aria-hidden="true">
      <path d="M16 1l2.600 12.400L31 16l-12.400 2.600L16 31l-2.600-12.400L1 16l12.400-2.600z" />
    </svg>
  )
}

// Фаза місяця: світла частина праворуч, lit = 0…1
function Moon({ lit }) {
  const r = 16 * Math.abs(1 - 2 * lit)
  return (
    <svg viewBox="0 0 36 36" aria-hidden="true">
      <circle cx="18" cy="18" r="16" />
      <path d={`M18 2A16 16 0 0 1 18 34A${r} 16 0 0 ${lit > 0.5 ? 1 : 0} 18 2Z`} />
    </svg>
  )
}

// Карта «Імператриця» замість фото: ілюстрація, що оживає (коротке відео без звуку по колу).
// Грає, лише поки її видно; з prefers-reduced-motion лишається нерухома картинка.
function ArcanaCard() {
  const { tr } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, 0.1)

  useEffect(() => {
    if (inView && !prefersReduced()) ref.current.play().catch(() => {}) // якщо браузер не дозволив, видно постер
    else ref.current.pause()
  }, [inView])

  return (
    <div className="arcana">
      <video
        ref={ref}
        src="/images/about/empress.mp4"
        poster="/images/about/empress.webp"
        width="864"
        height="1182"
        muted
        loop
        playsInline
        disablePictureInPicture
        preload="none"
        aria-hidden="true"
        tabIndex={-1}
      />
      <p>
        <b>{tr(about.card.name)}</b>
        {tr(about.card.text)}
      </p>
    </div>
  )
}

function Section({ id, title, children }) {
  const { tr } = useI18n()
  return (
    <section className="case__section" aria-labelledby={id}>
      <h2 id={id}>{tr(title)}</h2>
      {children}
    </section>
  )
}

// Сторінка для рекрутерів: усе видно без кліків, найважливіше згори.
// Прокрутка, відступи й поява блоків спільні з кейсами (case.css, useReveal.js).
export default function About() {
  const { t, tr } = useI18n()
  const scrollRef = useRef(null)
  useReveal(scrollRef, 'about')

  // Фокус на тексті, щоб стрілки, пробіл і PageDown одразу гортали сторінку
  useEffect(() => scrollRef.current.focus({ preventScroll: true }), [])

  return (
    <div className="case about">
      <title>{t('nav.about')}</title>
      <div className="case__scroll" ref={scrollRef} tabIndex={0} role="region" aria-labelledby="about-title">
        <div className="case__inner">
          <div className="about__hero">
            <header className="case__head">
              <p className="case__kicker">{t('nav.about')}</p>
              <h1 id="about-title" className="case__title">
                {tr(about.title)}
              </h1>
              <p className="case__lead">{tr(about.lead)}</p>
            </header>
            <ArcanaCard />
          </div>
          <dl className="case__meta">
            {about.facts.map((f) => (
              <div key={f.label.en}>
                <dt>{tr(f.label)}</dt>
                <dd>{tr(f.value)}</dd>
              </div>
            ))}
          </dl>

          <Section id="experience" title={h.experience}>
            <ol className="jobs stagger">
              {about.experience.map((j) => (
                <li key={j.period.en} data-now={j.now}>
                  <p className="jobs__when">
                    <Star />
                    {tr(j.period)}
                  </p>
                  <div>
                    <h3>{tr(j.role)}</h3>
                    <p className="jobs__place">
                      {tr(j.place)}
                      {j.link && <Link to={j.link.to}>{tr(j.link.text)} →</Link>}
                    </p>
                    <ul>
                      {j.points.map((p) => (
                        <li key={p.en}>{tr(p)}</li>
                      ))}
                    </ul>
                  </div>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="leadership" title={h.leadership}>
            <ul className="lead stagger">
              {about.leadership.map((l) => (
                <li key={l.period.en}>
                  <p className="about__when">{tr(l.period)}</p>
                  <h3>{tr(l.place)}</h3>
                  <p className="lead__role">{tr(l.role)}</p>
                  <p>{tr(l.text)}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="education" title={h.education}>
            <ol className="route stagger">
              {about.education.map((e) => (
                <li key={e.period}>
                  <Star />
                  <p className="about__when">
                    {tr(e.country)}, {e.period}
                  </p>
                  <h3>{tr(e.place)}</h3>
                  <p>{tr(e.text)}</p>
                </li>
              ))}
            </ol>
          </Section>

          <Section id="skills" title={h.skills}>
            <div className="skills stagger">
              {about.skills.map((g) => (
                <div key={g.title.en}>
                  <h3>{tr(g.title)}</h3>
                  <ul>
                    {g.items.map((s) => (
                      <li key={s.en ?? s}>{tr(s)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Section>

          <Section id="languages" title={h.languages}>
            <ul className="langs stagger">
              {about.languages.map((l) => (
                <li key={l.name.en}>
                  <Moon lit={l.lit} />
                  <b>{tr(l.name)}</b>
                  <span>{tr(l.level)}</span>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="certificates" title={h.certificates}>
            <ul className="certs stagger">
              {about.certificates.map((c) => (
                <li key={c.name}>
                  <b>{c.name}</b>
                  <span>
                    {c.by}, {c.year}
                  </span>
                </li>
              ))}
            </ul>
          </Section>

          <section className="case__section next" aria-labelledby="next">
            <img src="/images/card-back.webp" alt="" width="832" height="1248" />
            <div>
              <h2 id="next">{tr(about.next.title)}</h2>
              <p className="case__text">{tr(about.next.text)}</p>
              <p className="next__links">
                <a href={about.next.linkedin} target="_blank" rel="noopener noreferrer">
                  {tr(h.linkedin)}
                  <span className="visually-hidden"> {t('case.newTab')}</span>
                </a>
                <Link to="/projects">{tr(h.projects)}</Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
