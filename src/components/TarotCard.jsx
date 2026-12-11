import Symbol from './Symbol.jsx'

/**
 * Карта таро з 3D-перевертанням (CSS rotateY).
 * Це кнопка: працює з Enter/Space, стан передається через aria-pressed.
 */
export default function TarotCard({ project, flipped, onToggle }) {
  const { card, title, year, role } = project
  const label = flipped
    ? `Карта «${card.name}», кейс ${title}. Натисніть, щоб закрити`
    : `Закрита карта ${card.numeral}. Натисніть, щоб відкрити`

  return (
    <button
      type="button"
      className="tarot"
      aria-pressed={flipped}
      aria-label={label}
      onClick={onToggle}
    >
      <span className="tarot__inner">
        <span className="tarot__face tarot__back" aria-hidden="true">
          <Symbol name="eye" />
        </span>
        <span className="tarot__face tarot__front">
          <span className="tarot__numeral">{card.numeral}</span>
          <Symbol name={card.symbol} className="tarot__symbol" />
          <span className="tarot__name">{card.name}</span>
          <span className="tarot__meta">
            {year} · {role}
          </span>
        </span>
      </span>
    </button>
  )
}
