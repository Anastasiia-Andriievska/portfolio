import Symbol from './Symbol.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'

/**
 * Карта таро з 3D-перевертанням (CSS rotateY).
 * Це кнопка: працює з Enter/Space, стан передається через aria-pressed.
 * card = { numeral, name: {uk,en}, symbol }, meta = рядок під назвою (рік · роль)
 */
export default function TarotCard({ card, meta, flipped, onToggle, disabled = false }) {
  const { t, tr } = useI18n()
  const name = tr(card.name)
  const label = flipped
    ? t('card.openLabel', { name })
    : t('card.closedLabel', { n: card.numeral })

  return (
    <button
      type="button"
      className="tarot"
      aria-pressed={flipped}
      aria-label={label}
      aria-disabled={disabled || undefined}
      onClick={disabled ? undefined : onToggle}
    >
      <span className="tarot__inner">
        <span className="tarot__face tarot__back" aria-hidden="true">
          <Symbol name="eye" />
        </span>
        <span className="tarot__face tarot__front">
          <span className="tarot__numeral">{card.numeral}</span>
          <Symbol name={card.symbol} className="tarot__symbol" />
          <span className="tarot__name">{name}</span>
          {meta && <span className="tarot__meta">{meta}</span>}
        </span>
      </span>
    </button>
  )
}
