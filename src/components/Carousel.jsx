import { useRef } from 'react'
import { useI18n } from '../i18n/LanguageContext.jsx'

// Нативний scroll-snap слайдер: кнопки prev/next і стрілки ← → з клавіатури.
export default function Carousel({ slides }) {
  const { t } = useI18n()
  const track = useRef(null)

  const go = (dir) => {
    const el = track.current
    if (!el || !el.firstElementChild) return
    const gap = parseFloat(getComputedStyle(el).columnGap) || 0
    const step = el.firstElementChild.getBoundingClientRect().width + gap
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollBy({ left: dir * step, behavior: reduced ? 'auto' : 'smooth' })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      go(1)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      go(-1)
    }
  }

  return (
    <div className="carousel" role="region" aria-roledescription="carousel" aria-label={t('carousel.label')}>
      <ul className="carousel__track" ref={track} tabIndex={0} onKeyDown={onKeyDown}>
        {slides.map((src, i) => (
          <li
            key={i}
            className="carousel__slide"
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} / ${slides.length}`}
          >
            {src ? <img src={src} alt="" loading="lazy" /> : <span className="carousel__ph">{t('carousel.slide', { n: i + 1 })}</span>}
          </li>
        ))}
      </ul>
      <div className="carousel__controls">
        <button type="button" onClick={() => go(-1)} aria-label={t('carousel.prev')}>
          ←
        </button>
        <button type="button" onClick={() => go(1)} aria-label={t('carousel.next')}>
          →
        </button>
      </div>
    </div>
  )
}