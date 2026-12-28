import { useEffect, useRef, useState } from 'react'
import { prefersReduced } from '../components/case/useScene.js'
import { arcana } from '../data/arcana.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const DECK = 12 // скільки карт видно в колоді
const SHUFFLE = 2900 // мс, скільки триває тасування (keyframes у prediction.css)
const RETURN = 650 // мс, поки попередня карта вертається в колоду
const BACK = '/images/card-back.webp'

const artOf = (card) => card.art?.poster ?? card.art?.image ?? `/images/arcana/${card.slug}.svg`

function Face({ card }) {
  const { tr } = useI18n()
  return (
    <span className="tarot__face">
      {card.art?.video ? (
        <video src={card.art.video} poster={card.art.poster} autoPlay={!prefersReduced()} muted loop playsInline disablePictureInPicture tabIndex={-1} />
      ) : (
        <img src={artOf(card)} alt="" />
      )}
      <span className="tarot__caption">
        <i>{card.numeral}</i>
        {tr(card.name)}
      </span>
    </span>
  )
}

// Колода сорочкою вгору → натискання → тасування → випадає один старший аркан.
// phase: idle (чекає) → shuffle (тасується) → open (карта відкрита). Рухи описані в prediction.css.
export default function Prediction() {
  const { t, tr } = useI18n()
  const [phase, setPhase] = useState('idle')
  const [card, setCard] = useState(null)
  const [turn, setTurn] = useState(0) // котра це карта: з новим номером анімація випадання починається спочатку
  const timer = useRef(0)
  const deck = useRef(null)

  useEffect(() => () => clearTimeout(timer.current), [])

  const draw = () => {
    if (phase === 'shuffle') return
    const rest = arcana.filter((c) => c !== card) // та сама карта двічі поспіль не випадає
    const next = rest[Math.floor(Math.random() * rest.length)]
    new Image().src = artOf(next) // малюнок встигне завантажитися, поки колода тасується
    deck.current.focus({ preventScroll: true }) // кнопка «Ще одну» зникає, фокус лишаємо на колоді
    setPhase('shuffle')
    timer.current = setTimeout(
      () => {
        setCard(next)
        setTurn((n) => n + 1)
        setPhase('open')
      },
      prefersReduced() ? 0 : SHUFFLE + (card ? RETURN : 0),
    )
  }

  return (
    <div className="tarot" data-phase={phase} data-again={Boolean(card) || undefined}>
      <title>{t('nav.prediction')}</title>
      <h1 className="tarot__title">{t('tarot.title')}</h1>

      <div className="tarot__table">
        <button type="button" className="tarot__deck" ref={deck} onClick={draw} aria-disabled={phase === 'shuffle'} aria-label={t(card ? 'tarot.again' : 'tarot.draw')}>
          {Array.from({ length: DECK }, (_, i) => (
            <img key={i} src={BACK} alt="" width="282" height="423" draggable="false" style={{ '--i': i, '--side': i % 2 ? 1 : -1 }} />
          ))}
        </button>

        {card && (
          <div className="tarot__drawn" key={turn} aria-hidden="true">
            <div className="tarot__flip">
              <img className="tarot__back" src={BACK} alt="" />
              <Face card={card} />
            </div>
            <div className="tarot__sparks">
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} style={{ '--a': `${i * 36 + 12}deg`, '--far': i % 2 ? 1 : 0.8 }} />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="tarot__say" aria-live="polite">
        {phase === 'open' ? (
          <div className="tarot__reading" key={turn}>
            <p className="tarot__kicker">{t('tarot.yours')}</p>
            <h2>{tr(card.name)}</h2>
            <p className="tarot__text">{tr(card.text)}</p>
          </div>
        ) : (
          <p className="tarot__hint" key={phase}>
            {t(phase === 'idle' ? 'tarot.hint' : 'tarot.shuffling')}
          </p>
        )}
      </div>
      {phase === 'open' && (
        <button type="button" className="tarot__again" key={turn} onClick={draw}>
          {t('tarot.again')}
        </button>
      )}
    </div>
  )
}
