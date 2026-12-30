import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import BurgerMenu from './BurgerMenu.jsx'
import Carousel from './Carousel.jsx'
import LangSwitch from './LangSwitch.jsx'
import Moons from './Moons.jsx'
import Nav from './Nav.jsx'
import { BackIcon } from './NavIcons.jsx'
import CaseBlocks from './case/CaseBlocks.jsx'
import CaseVideo from './case/CaseVideo.jsx'
import { useReveal } from './case/useReveal.js'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { caseSections, cases } from '../data/cases.js'

// Тривалості анімації кейсу (мс). Міняй тут.
const OPEN_MS = 650
const CLOSE_MS = 480
const FADE_MS = 200
const OPEN_EASE = 'cubic-bezier(.2,.8,.2,1)'
const CLOSE_EASE = 'cubic-bezier(.5,0,.2,1)'

// clip-path: inset() від прямокутника карти (із border-radius 12px) до повного екрана
function clipFor(r) {
  const vw = window.innerWidth
  const vh = window.innerHeight
  return `inset(${r.top}px ${vw - r.right}px ${vh - r.bottom}px ${r.left}px round 12px)`
}
const FULL = 'inset(0px 0px 0px 0px round 0px)'

// open — чи кейс має бути відкритий зараз (URL містить slug).
// Коли open стає false, оверлей програє закриття й викликає onClosed.
// getOrigin() повертає поточний прямокутник карти (або null).
export default function CaseOverlay({ item, open, origin, getOrigin, onOpened, onClosed, onRequestClose }) {
  const { t, tr } = useI18n()
  const ref = useRef(null)
  const scrollRef = useRef(null)
  const [opened, setOpened] = useState(false) // кейс розкрився повністю, можна показати зоряне небо
  const anim = useRef(null)
  useReveal(scrollRef, item.slug)

  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    anim.current?.cancel()

    if (open) {
      const fade = reduced || !origin
      const keyframes = fade
        ? [{ opacity: 0 }, { opacity: 1 }]
        : [{ clipPath: clipFor(origin), opacity: 0.3 }, { clipPath: FULL, opacity: 1 }]
      const a = el.animate(keyframes, { duration: fade ? FADE_MS : OPEN_MS, easing: OPEN_EASE, fill: 'both' })
      anim.current = a
      a.onfinish = () => {
        a.cancel()
        setOpened(true)
        onOpened?.()
      }
      // Фокус на тексті, щоб стрілки, пробіл і PageDown одразу гортали кейс
      scrollRef.current?.focus({ preventScroll: true })
    } else {
      setOpened(false)
      const rect = getOrigin?.()
      const fade = reduced || !rect
      const keyframes = fade
        ? [{ opacity: 1 }, { opacity: 0 }]
        : [{ clipPath: FULL, opacity: 1 }, { clipPath: clipFor(rect), opacity: 0.2 }]
      const a = el.animate(keyframes, { duration: fade ? FADE_MS : CLOSE_MS, easing: CLOSE_EASE, fill: 'both' })
      anim.current = a
      a.onfinish = () => onClosed?.()
    }
    return () => anim.current?.cancel()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  // Esc закриває кейс
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') onRequestClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, onRequestClose])

  const index = cases.findIndex((c) => c.slug === item.slug)
  const n = String(index + 1).padStart(2, '0')
  const metaKeys = ['role', 'team', 'type', 'focus', 'tools'].filter((k) => item.meta[k])

  return (
    <article className="case" ref={ref} data-sky={(open && opened) || undefined} role="dialog" aria-modal="true" aria-labelledby="case-title">
      {open && <title>{`${item.title} — ${t('case.kicker', { n })}`}</title>}

      <div className="case__bar">
        <div className="case__left">
          <button type="button" className="case__back" onClick={onRequestClose} aria-label={t('case.backLabel')}>
            <BackIcon />
          </button>
          <LangSwitch />
        </div>
        <Moons />
        <Nav />
        <BurgerMenu />
      </div>

      <div className="case__scroll" ref={scrollRef} tabIndex={0} role="region" aria-labelledby="case-title">
        <div className="case__inner">
          <header className="case__head">
            <p className="case__kicker">{t('case.kicker', { n })}</p>
            <h1 id="case-title" className="case__title">
              {item.title}
            </h1>
            <p className="case__lead">{tr(item.lead)}</p>
          </header>

          <dl className="case__meta">
            {metaKeys.map((k) => (
              <div key={k}>
                <dt>{t(`case.meta.${k}`)}</dt>
                <dd>{tr(item.meta[k])}</dd>
              </div>
            ))}
          </dl>

          {item.coverVideo ? (
            <CaseVideo {...item.coverVideo} />
          ) : item.cover && item.coverLink ? (
            <a className="case__cover media" href={item.coverLink} target="_blank" rel="noopener noreferrer">
              <img src={item.cover} alt={tr(item.coverAlt) ?? ''} />
              <span className="case__visit">
                {t('case.visit')} <span aria-hidden="true">↗</span>
                <span className="visually-hidden"> {t('case.newTab')}</span>
              </span>
            </a>
          ) : (
            <div className="case__cover media">
              {item.cover ? <img src={item.cover} alt={tr(item.coverAlt) ?? ''} /> : <span>{t('case.cover')}</span>}
            </div>
          )}

          {item.sections
            ? item.sections.map((s, i) => (
                <section key={s.id} className="case__section" aria-labelledby={`sec-${s.id}`}>
                  <p className="case__num">{String(i + 1).padStart(2, '0')}</p>
                  <h2 id={`sec-${s.id}`}>{tr(s.title)}</h2>
                  <CaseBlocks blocks={s.blocks} />
                </section>
              ))
            : caseSections.map((s, i) => {
                const body = tr(item.body[s.id])
                const paragraphs = body ? (Array.isArray(body) ? body : [body]) : null
                return (
                  <section key={s.id} className="case__section" aria-labelledby={`sec-${s.id}`}>
                    <p className="case__num">{String(i + 1).padStart(2, '0')}</p>
                    <h2 id={`sec-${s.id}`}>{tr(s.title)}</h2>
                    {paragraphs ? (
                      paragraphs.map((p, k) => <p key={k}>{p}</p>)
                    ) : (
                      <p className="case__placeholder">{t('case.placeholder', { title: tr(s.title).toLowerCase() })}</p>
                    )}
                    {s.carousel && <Carousel slides={item.slides} />}
                  </section>
                )
              })}
        </div>
      </div>
    </article>
  )
}