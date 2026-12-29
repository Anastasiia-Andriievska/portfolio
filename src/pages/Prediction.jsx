import { useEffect, useRef, useState } from 'react'
import { prefersReduced } from '../components/case/useScene.js'
import { arcana } from '../data/arcana.js'
import { isBirthDate, matrixOf, portraits } from '../data/matrix.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const DECK = 12 // скільки карт видно в колоді
const SHUFFLE = 2900 // мс, скільки триває тасування (keyframes у prediction.css)
const WAIT = 650 // мс, поки попередня карта (або колода з форми) вертається на середину
const BACK = '/images/card-back.webp'

const artOf = (card) => card.art?.poster ?? card.art?.image ?? `/images/arcana/${card.slug}.webp`
const videoOf = (card) => (card.art ? card.art.video : `/images/arcana/${card.slug}.mp4`)

function Face({ card, numeral }) {
  const { tr } = useI18n()
  const video = videoOf(card)
  return (
    <span className="tarot__face">
      {video ? (
        <video src={video} poster={artOf(card)} autoPlay={!prefersReduced()} muted loop playsInline disablePictureInPicture tabIndex={-1} />
      ) : (
        <img src={artOf(card)} alt="" />
      )}
      <span className="tarot__caption">
        <i>{numeral}</i>
        {tr(card.name)}
      </span>
    </span>
  )
}

// Ромб матриці: чотири кути й центр
function Matrix({ values }) {
  const { t } = useI18n()
  const nodes = [
    ['day', 34, 150, 'tarot.dd', 34, 196],
    ['month', 150, 34, 'tarot.mm', 210, 34],
    ['year', 266, 150, 'tarot.yyyy', 266, 196],
    ['sum', 150, 266, 'tarot.sum', 206, 266],
  ]
  return (
    <svg className="tarot__matrix" viewBox="0 0 300 300" aria-hidden="true">
      <path d="M34 150L150 34L266 150L150 266zM68 68H232V232H68zM34 150H266M150 34V266" />
      {nodes.map(([key, x, y, label, lx, ly]) => (
        <g key={key}>
          <circle cx={x} cy={y} r="29" />
          <text x={x} y={y}>{values[key] || ''}</text>
          <text className="is-label" x={lx} y={ly}>{t(label)}</text>
        </g>
      ))}
      <circle className="is-center" cx="150" cy="150" r="42" />
      <text x="150" y="150">?</text>
    </svg>
  )
}

function BirthForm({ onDone, onBack }) {
  const { t } = useI18n()
  const [date, setDate] = useState({ day: '', month: '', year: '' })
  const [wrong, setWrong] = useState(false)
  const form = useRef(null)

  // З клавіатурою одразу можна вводити; на телефоні не відкриваємо клавіатуру самі
  useEffect(() => {
    if (window.matchMedia('(hover: hover)').matches) form.current.elements.day.focus({ preventScroll: true })
  }, [])

  const { day, month, year } = date
  const known = matrixOf(Number(day), Number(month), year.length === 4 ? Number(year) : 0)
  const values = day && month && year.length === 4 ? known : { ...known, sum: 0 }

  const type = (e) => {
    const { name, value } = e.target
    setDate({ ...date, [name]: value.replace(/\D/g, '') })
    setWrong(false)
  }
  const submit = (e) => {
    e.preventDefault()
    if (isBirthDate(Number(day), Number(month), Number(year))) onDone(known.center)
    else setWrong(true)
  }

  return (
    <form className="tarot__form" ref={form} onSubmit={submit} noValidate>
      <Matrix values={values} />
      <div className="tarot__fields" role="group" aria-labelledby="tarot-date">
        <h2 id="tarot-date">{t('tarot.date')}</h2>
        <div className="tarot__inputs">
          {[
            ['day', 'tarot.dd', 2],
            ['month', 'tarot.mm', 2],
            ['year', 'tarot.yyyy', 4],
          ].map(([name, label, max]) => (
            <label key={name}>
              {t(label)}
              <input name={name} value={date[name]} onChange={type} maxLength={max} inputMode="numeric" autoComplete={`bday-${name}`} aria-invalid={wrong} aria-describedby="tarot-note" />
            </label>
          ))}
        </div>
        <p className="tarot__note" id="tarot-note" key={String(wrong)} role={wrong ? 'alert' : undefined}>
          {t(wrong ? 'tarot.wrong' : 'tarot.private')}
        </p>
        <div className="tarot__row">
          <button type="submit" className="tarot__again">{t('tarot.find')}</button>
          <button type="button" className="tarot__back-link" onClick={onBack}>{t('tarot.back')}</button>
        </div>
      </div>
    </form>
  )
}

// Одна колода на всі випадки. phase:
// choice (обираємо) → idle (карта дня: чекаємо натискання на колоду) або form (моя карта: вводимо дату)
// → shuffle (тасується) → open (карта відкрита). Рухи описані в prediction.css.
export default function Prediction() {
  const { t, tr } = useI18n()
  const [phase, setPhase] = useState('choice')
  const [card, setCard] = useState(null)
  const [center, setCenter] = useState(0) // центр матриці (1–22); 0, якщо це карта дня
  const [birth, setBirth] = useState(false) // дивимося карту за датою народження
  const [wait, setWait] = useState(false)
  const [turn, setTurn] = useState(0) // котра це карта: з новим номером анімація випадання починається спочатку
  const timer = useRef(0)
  const deck = useRef(null)
  const first = useRef(null)
  const shown = useRef(phase)

  useEffect(() => () => clearTimeout(timer.current), [])

  // Натиснута кнопка зникає разом зі своїм кроком, тож переносимо фокус на наступний
  useEffect(() => {
    if (shown.current !== phase && phase !== 'open' && phase !== 'form') (phase === 'choice' ? first : deck).current?.focus({ preventScroll: true })
    shown.current = phase
  }, [phase])

  const go = (next) => {
    setCard(null)
    setCenter(0)
    setBirth(next === 'form')
    setPhase(next)
  }

  const shuffle = (next, number, late) => {
    new Image().src = artOf(next) // малюнок встигне завантажитися, поки колода тасується
    setWait(late)
    setPhase('shuffle')
    timer.current = setTimeout(
      () => {
        setCard(next)
        setCenter(number)
        setTurn((n) => n + 1)
        setPhase('open')
      },
      prefersReduced() ? 0 : SHUFFLE + (late ? WAIT : 0),
    )
  }
  const drawDay = () => {
    const rest = arcana.filter((c) => c !== card) // та сама карта двічі поспіль не випадає
    shuffle(rest[Math.floor(Math.random() * rest.length)], 0, Boolean(card))
  }
  const drawBirth = (number) => shuffle(arcana[number % 22], number, true) // 22 у матриці це Блазень

  const again = () => (center ? go('form') : drawDay())
  const againLabel = t(center ? 'tarot.otherDate' : 'tarot.again')
  const portrait = portraits[center]

  return (
    <div className="tarot" data-phase={phase} data-wait={wait || undefined} data-birth={birth || undefined}>
      <title>{t('nav.prediction')}</title>
      <h1 className="tarot__title">{t('tarot.title')}</h1>

      <div className="tarot__table">
        <button
          type="button"
          className="tarot__deck"
          ref={deck}
          onClick={() => phase !== 'shuffle' && again()}
          disabled={phase === 'choice' || phase === 'form'}
          aria-disabled={phase === 'shuffle'}
          aria-label={card ? againLabel : t('tarot.draw')}
        >
          {Array.from({ length: DECK }, (_, i) => (
            <img key={i} src={BACK} alt="" width="282" height="423" draggable="false" style={{ '--i': i, '--side': i % 2 ? 1 : -1 }} />
          ))}
        </button>

        {card && (
          <div className="tarot__drawn" key={turn} aria-hidden="true">
            <div className="tarot__flip">
              <img className="tarot__back" src={BACK} alt="" />
              <Face card={card} numeral={center === 22 ? 'XXII' : card.numeral} />
            </div>
            <div className="tarot__sparks">
              {Array.from({ length: 10 }, (_, i) => (
                <i key={i} style={{ '--a': `${i * 36 + 12}deg`, '--far': i % 2 ? 1 : 0.8 }} />
              ))}
            </div>
          </div>
        )}
      </div>

      {phase === 'choice' && (
        <div className="tarot__choice">
          <button type="button" className="tarot__option" ref={first} onClick={() => go('form')}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <path d="M20 3L37 20L20 37L3 20zM8 8H32V32H8z" />
              <circle cx="20" cy="20" r="4.5" />
            </svg>
            <b>{t('tarot.birth')}</b>
            {t('tarot.birthText')}
          </button>
          <button type="button" className="tarot__option" onClick={() => go('idle')}>
            <svg viewBox="0 0 40 40" aria-hidden="true">
              <circle cx="20" cy="20" r="8" />
              <path d="M20 3V8M20 32V37M3 20H8M32 20H37M8 8L11.500 11.500M28.500 28.500L32 32M32 8L28.500 11.500M11.500 28.500L8 32" />
            </svg>
            <b>{t('tarot.day')}</b>
            {t('tarot.dayText')}
          </button>
        </div>
      )}
      {phase === 'form' && <BirthForm onDone={drawBirth} onBack={() => go('choice')} />}

      <div className="tarot__say" aria-live="polite">
        {phase === 'choice' && <p className="tarot__hint">{t('tarot.choose')}</p>}
        {phase === 'idle' && (
          <div className="tarot__row tarot__hint">
            <p>{t('tarot.hint')}</p>
            <button type="button" className="tarot__back-link" onClick={() => go('choice')}>{t('tarot.back')}</button>
          </div>
        )}
        {phase === 'shuffle' && <p className="tarot__hint">{t('tarot.shuffling')}</p>}
        {phase === 'open' && (
          <div className="tarot__reading" key={turn}>
            <p className="tarot__kicker">{center ? t('tarot.center', { n: center }) : t('tarot.yours')}</p>
            <h2>{tr(card.name)}</h2>
            <p className="tarot__text">{tr(portrait ? portrait.about : card.text)}</p>
            {portrait &&
              ['plus', 'minus'].map((side) => (
                <p className="tarot__trait" key={side}>
                  <b>{t(`tarot.${side}`)}</b>
                  {tr(portrait[side])}
                </p>
              ))}
          </div>
        )}
      </div>
      {phase === 'open' && (
        <div className="tarot__actions" key={turn}>
          <button type="button" className="tarot__again" onClick={again}>{againLabel}</button>
          <button type="button" className="tarot__back-link" onClick={() => go('choice')}>{t('tarot.back')}</button>
        </div>
      )}
    </div>
  )
}
