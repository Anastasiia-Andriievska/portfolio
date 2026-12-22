import { useI18n } from '../i18n/LanguageContext.jsx'

// Карта-кнопка. Три шари: button (нерухома зона наведення + віяло) > .card__lift (підйом)
// > .card__flip (перевертання). Так наведення не мерехтить, бо перевертається лише внутрішній шар.
export default function Card({ item, index, flipped, onPress, cardRef }) {
  const { t, tr } = useI18n()
  return (
    <button
      type="button"
      ref={cardRef}
      className={flipped ? 'card is-flipped' : 'card'}
      style={{ '--i': index }}
      aria-label={t('card.label', { name: item.title })}
      onClick={(e) => onPress(item, e.currentTarget)}
    >
      <span className="card__lift">
        <span className="card__flip">
          <span className="card__face card__face--back">
            <img src="/images/card-back.webp" alt="" width="832" height="1248" decoding="async" />
          </span>
          <span className="card__face card__face--front">
            <img
              className="card__art"
              src={item.image}
              alt=""
              width="1000"
              height="1368"
              decoding="async"
              loading={index === 0 ? 'eager' : 'lazy'}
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