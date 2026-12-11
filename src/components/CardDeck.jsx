// Колода-віяло на головній: рубашкою догори, декоративна.
// Навігацію забезпечує кнопка «Explore», тому колода прихована від скрінрідерів.
import Symbol from './Symbol.jsx'

export default function CardDeck({ count = 3 }) {
  return (
    <div className="deck" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <div className="deck__card" key={i}>
          <span className="tarot">
            <span className="tarot__inner">
              <span className="tarot__face tarot__back">
                <Symbol name="eye" />
              </span>
            </span>
          </span>
        </div>
      ))}
    </div>
  )
}
