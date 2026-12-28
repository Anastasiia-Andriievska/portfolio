import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import StarTrail from '../components/StarTrail.jsx'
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

function CaseLink({ link }) {
  const { tr } = useI18n()
  return link ? (
    <Link className="about__link" to={link}>
      {tr(h.project)} →
    </Link>
  ) : null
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
          <Section id="experience" title={h.experience}>
            <StarTrail scroller={scrollRef}>
              <ol className="jobs">
                {about.experience.map((j) => (
                  <li key={j.period.en}>
                    <p className="jobs__when" data-step="">
                      <Star />
                      {tr(j.period)}
                    </p>
                    <div>
                      <h3 data-step="">{tr(j.role)}</h3>
                      <p className="jobs__place" data-step="">
                        {tr(j.place)}
                        <CaseLink link={j.link} />
                      </p>
                      <ul>
                        {j.points.map((p) => (
                          <li key={p.en} data-step="">
                            {tr(p)}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </li>
                ))}
              </ol>
            </StarTrail>
          </Section>

          <Section id="leadership" title={h.leadership}>
            <ul className="lead stagger">
              {about.leadership.map((l) => (
                <li key={l.period.en}>
                  <p className="about__when">{tr(l.period)}</p>
                  <h3>{tr(l.place)}</h3>
                  <p className="lead__role">{tr(l.role)}</p>
                  <p>{tr(l.text)}</p>
                  <CaseLink link={l.link} />
                </li>
              ))}
            </ul>
          </Section>

          <Section id="education" title={h.education}>
            <StarTrail scroller={scrollRef} auto>
              <ol className="route">
                {about.education.map((e) => (
                  <li key={e.period}>
                    <p className="about__when" data-step="">
                      <Star />
                      {tr(e.country)}, {e.period}
                    </p>
                    <h3 data-step="">{tr(e.place)}</h3>
                    <p data-step="">{tr(e.text)}</p>
                  </li>
                ))}
              </ol>
            </StarTrail>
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
        </div>
      </div>
    </div>
  )
}
