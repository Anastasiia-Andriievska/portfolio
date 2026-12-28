import { useRef } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { useInView, useSeen } from './useScene.js'

// Рухомі шари поверх нерухомої основи {масть}.svg. Рухи описано в case-blocks.css (art--…).
const layers = {
  wands: ['glow', 'embers', 'flame-1', 'flame-2', 'flame-3'],
  swords: ['blade', 'crown', 'glint'],
  cups: ['streams', 'surface', 'drop-1', 'drop-2', 'wave-1', 'lotus-1', 'wave-2', 'lotus-2'],
  pentacles: ['mask', 'spark-1', 'spark-2', 'spark-3'],
}
// Маска з рухомими картинками всередині: вода у струменях і в кубку, блиск на ободі монети
const masked = { streams: ['flow'], surface: ['shimmer-1', 'shimmer-2', 'ripple'], mask: ['rim'] }

function SuitArt({ suit }) {
  const src = (name) => `/images/cases/pulse/suits/${suit}${name ? `-${name}` : ''}.svg`
  const img = (name) => <img key={name} className={`art art--${name}`} src={src(name)} alt="" />
  return (
    <div className="suits__scene">
      <img className="art" src={src()} alt="" />
      {layers[suit].map((name) =>
        masked[name] ? (
          <div key={name} className="art art--masked" style={{ '--mask': `url(${src(name)})` }}>
            {masked[name].map(img)}
          </div>
        ) : (
          img(name)
        ),
      )}
    </div>
  )
}

// Кардіограма: чотири удари, по одному під кожною картою
const beat = 'h32l5-6 5 6h3l4-24 6 38 5-22 3 8h37'.repeat(4)
const Line = () => (
  <svg viewBox="0 0 400 60" preserveAspectRatio="none" aria-hidden="true">
    <path d={`M0 34${beat}`} />
  </svg>
)

// Команда як чотири масті таро. Пульс біжить уздовж лінії: першого разу він перевертає карти,
// далі кожна карта здригається в такт. Час пульсу й карт узгоджено в case-blocks.css (--beat).
export default function TeamSuits({ items }) {
  const { tr } = useI18n()
  const ref = useRef(null)
  const seen = useSeen(ref, 0.35)
  const inView = useInView(ref, 0.1)
  return (
    <div className="suits" ref={ref} data-seen={seen || undefined} data-playing={inView || undefined}>
      <ul>
        {items.map((s, i) => (
          <li key={s.suit} style={{ '--i': i }}>
            <div className="suits__beat">
              <div className="suits__flip">
                <img className="suits__back" src="/images/card-back.webp" alt="" width="832" height="1248" />
                <div className="suits__front">
                  <div className="suits__art">
                    <SuitArt suit={s.suit} />
                    {s.me && <span className="suits__me">{tr(s.me)}</span>}
                  </div>
                  <div className="suits__text">
                    <h3>{tr(s.role)}</h3>
                    <p>
                      <b>{tr(s.name)}</b> {tr(s.text)}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <div className="suits__pulse">
        <Line />
        <div className="suits__spark">
          <Line />
        </div>
      </div>
    </div>
  )
}
