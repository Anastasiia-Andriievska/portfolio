import { useRef } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { useInView, useSeen } from './useScene.js'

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
                    <img src={`/images/cases/pulse/suits/${s.suit}.svg`} alt="" width="300" height="340" />
                    {s.me && <span className="suits__me">{tr(s.me)}</span>}
                  </div>
                  <div className="suits__text">
                    <h3>{tr(s.role)}</h3>
                    <p>{tr(s.text)}</p>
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
