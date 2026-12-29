import { useEffect, useRef, useState } from 'react'
import { prefersReduced } from './case/useScene.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

// Карта-кнопка. Три шари: button (нерухома зона наведення + віяло) > .card__lift (підйом)
// > .card__flip (перевертання). Так наведення не мерехтить, бо перевертається лише внутрішній шар.
// Малюнок оживає (коротке відео без звуку по колу), лише поки карту видно лицем.
export default function Card({ item, flipped, onPress, cardRef }) {
  const { t, tr } = useI18n()
  const art = useRef(null)
  const [near, setNear] = useState(false) // мишка або фокус на карті
  const live = near || flipped

  useEffect(() => {
    if (live && !prefersReduced()) art.current.play().catch(() => {}) // якщо браузер не дозволив, видно картинку
    else art.current.pause()
  }, [live])

  return (
    <button
      type="button"
      ref={cardRef}
      className={flipped ? 'card is-flipped' : 'card'}
      aria-label={t('card.label', { name: item.title })}
      onPointerEnter={() => setNear(true)}
      onPointerLeave={() => setNear(false)}
      onFocus={() => setNear(true)}
      onBlur={() => setNear(false)}
      onClick={(e) => onPress(item, e.currentTarget)}
    >
      <span className="card__lift">
        <span className="card__flip">
          <span className="card__face card__face--back">
            <img src="/images/card-back.webp" alt="" width="832" height="1248" decoding="async" />
          </span>
          <span className="card__face card__face--front">
            {/* Картинка лежить під відео: її видно, поки воно вантажиться або якщо не грає */}
            <img className="card__art" src={item.image} alt="" width="1000" height="1176" decoding="async" />
            <video
              ref={art}
              className="card__art"
              src={item.video}
              width="800"
              height="940"
              muted
              loop
              playsInline
              disablePictureInPicture
              preload="none"
              aria-hidden="true"
              tabIndex={-1}
            />
            <span className="card__notch">
              <span className="card__numeral">{item.numeral}</span>
            </span>
            <span className="card__ribbon">
              <span className="card__title">{item.title}</span>
              <span className="card__blurb">{tr(item.blurb)}</span>
            </span>
          </span>
        </span>
      </span>
    </button>
  )
}