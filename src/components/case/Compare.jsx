import { useRef, useState } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'

// Порівняння «до / після»: тягни будь-де по картинці або рухай стрілками з клавіатури.
export default function Compare({ before, after, width, height }) {
  const { t, tr } = useI18n()
  const box = useRef(null)
  const handle = useRef(null)
  const [pos, setPos] = useState(50) // % ширини, яку займає «до»

  const moveTo = (clientX) => {
    const r = box.current.getBoundingClientRect()
    setPos(Math.min(100, Math.max(0, ((clientX - r.left) / r.width) * 100)))
  }
  const onPointerDown = (e) => {
    if (e.button !== 0) return
    e.preventDefault()
    e.currentTarget.setPointerCapture(e.pointerId)
    handle.current.focus({ preventScroll: true, focusVisible: false })
    moveTo(e.clientX)
  }
  const onPointerMove = (e) => {
    if (e.currentTarget.hasPointerCapture(e.pointerId)) moveTo(e.clientX)
  }
  const onKeyDown = (e) => {
    const next = {
      ArrowLeft: pos - 5,
      ArrowDown: pos - 5,
      ArrowRight: pos + 5,
      ArrowUp: pos + 5,
      Home: 0,
      End: 100,
    }[e.key]
    if (next === undefined) return
    e.preventDefault()
    setPos(Math.min(100, Math.max(0, next)))
  }

  return (
    <div
      className="compare media"
      ref={box}
      style={{ '--pos': `${pos}%`, aspectRatio: `${width} / ${height}` }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
    >
      <img src={after.src} alt={tr(after.alt)} width={width} height={height} draggable="false" />
      <img className="compare__before" src={before.src} alt={tr(before.alt)} width={width} height={height} draggable="false" />
      <span className="compare__tag compare__tag--before" data-off={pos < 12 || undefined}>{t('compare.before')}</span>
      <span className="compare__tag compare__tag--after" data-off={pos > 88 || undefined}>{t('compare.after')}</span>
      <div
        className="compare__handle"
        ref={handle}
        role="slider"
        tabIndex={0}
        aria-label={t('compare.label')}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(pos)}
        onKeyDown={onKeyDown}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 6l-6 6 6 6M15 6l6 6-6 6" />
        </svg>
      </div>
    </div>
  )
}
