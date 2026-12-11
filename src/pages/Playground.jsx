import { useState } from 'react'
import TarotCard from '../components/TarotCard.jsx'
import { readings } from '../data/readings.js'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const DEAL_SIZE = 7
const POSITIONS = ['play.past', 'play.present', 'play.future']

// Перетасувати 22 карти і взяти 7 «закритих» для вибору.
function dealCards() {
  const deck = [...readings]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck.slice(0, DEAL_SIZE)
}

export default function Playground() {
  const { t, tr } = useI18n()
  const [deal, setDeal] = useState(dealCards)
  const [picks, setPicks] = useState([]) // індекси карт з deal у порядку вибору

  const left = POSITIONS.length - picks.length
  const pick = (i) => {
    if (picks.includes(i) || left === 0) return
    setPicks([...picks, i])
  }
  const reset = () => {
    setDeal(dealCards())
    setPicks([])
  }

  return (
    <section className="container section">
      <title>{`${t('play.title')} — ${profile.name}`}</title>
      <meta name="description" content={t('play.desc')} />

      <p className="eyebrow">{t('play.eyebrow')}</p>
      <h1>{t('play.title')}</h1>
      <p className="muted">{t('play.intro')}</p>

      <p className="spread__hint" aria-live="polite">
        {left > 0 ? t('play.left', { n: left }) : t('play.done')}
      </p>

      <ul className="deal">
        {deal.map((r, i) => {
          const order = picks.indexOf(i)
          return (
            <li key={r.id}>
              <TarotCard
                card={r.card}
                flipped={order !== -1}
                disabled={order !== -1 || left === 0}
                onToggle={() => pick(i)}
              />
              {order !== -1 && <span className="deal__label">{t(POSITIONS[order])}</span>}
            </li>
          )
        })}
      </ul>

      {picks.length > 0 && (
        <ol className="reading" aria-live="polite">
          {picks.map((idx, order) => {
            const r = deal[idx]
            return (
              <li key={r.id}>
                <p className="eyebrow">{t(POSITIONS[order])}</p>
                <h2>
                  {r.card.numeral} · {tr(r.card.name)}
                </h2>
                <p>{tr(r.text)}</p>
              </li>
            )
          })}
        </ol>
      )}

      <div className="playground__footer">
        <button type="button" className="btn btn--ghost" onClick={reset}>
          {t('play.again')}
        </button>
        <p className="muted" style={{ margin: 0 }}>
          {t('play.note')}
        </p>
      </div>
    </section>
  )
}
