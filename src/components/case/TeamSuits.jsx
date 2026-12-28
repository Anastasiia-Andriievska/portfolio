import { useRef } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { useInView, useSeen } from './useScene.js'

const suits = {
  wands: 'M36 106L78 30M44 92l-12-8M56 70l14 4M64 56l-13-7M78 30c-8-6-6-16 4-22 0 8 10 10 4 20-2 3-5 4-8 2zM26 40v10M21 45h10M94 78v12M88 84h12',
  swords: 'M60 6l8 12v58H52V18zM60 18v50M38 76h44M34 72v8M86 72v8M56 76v24h8V76M60 100a6 6 0 1 0 0 12 6 6 0 0 0 0-12M24 34v10M19 39h10M96 34v10M91 39h10',
  cups: 'M30 40h60c0 26-12 40-30 40S30 66 30 40zM60 80v20M42 108c2-6 8-8 18-8s16 2 18 8zM36 54c8 6 16-6 24 0s16-6 24 0M60 8c-6 8-9 11-9 16a9 9 0 0 0 18 0c0-5-3-8-9-16z',
  pentacles: 'M60 14a46 46 0 1 0 0 92 46 46 0 0 0 0-92M60 22a38 38 0 1 0 0 76 38 38 0 0 0 0-76M60 22l22.300 68.700L24 48.300h72L37.700 90.700z',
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
                  {s.me && <span className="suits__me">{tr(s.me)}</span>}
                  <svg viewBox="0 0 120 120" aria-hidden="true">
                    <path d={suits[s.suit]} />
                  </svg>
                  <h3>{tr(s.role)}</h3>
                  <p>{tr(s.text)}</p>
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
