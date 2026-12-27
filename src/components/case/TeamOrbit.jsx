import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { prefersReduced, useInView } from './useScene.js'

const STEP_MS = 4200
const icons = {
  sun: 'M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.9 2.9M22.3 22.3l2.9 2.9M25.2 6.8l-2.9 2.9M9.7 22.3l-2.9 2.9',
  branch: 'M10 11v10M22 13c0 5-12 3-12 8M10 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM10 21a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM22 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  planet: 'M16 8a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM8.6 19C4 22 2 24.5 3 26c2 2.5 10-1 17-7s10-11.5 8.5-13c-1-1-4 .2-7.5 2.3',
  database: 'M6 8v16c0 2.2 4.5 4 10 4s10-1.800 10-4V8M6 16c0 2.200 4.500 4 10 4s10-1.800 10-4M16 4C10.500 4 6 5.800 6 8s4.500 4 10 4 10-1.800 10-4-4.500-4-10-4z',
}

// Команда як планетна система: двоє людей-місяців у центрі, інструменти на орбіті.
// Активна планета підпливає до тексту (праворуч, на телефоні донизу). Клік зупиняє автопоказ.
export default function TeamOrbit({ people, tools }) {
  const { tr } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, 0.3)
  const [auto, setAuto] = useState(() => !prefersReduced())
  const [{ active, turn }, setState] = useState({ active: 0, turn: 0 })
  const all = [...people, ...tools]
  const angle = 360 / tools.length

  const show = (next) =>
    setState((s) => {
      const i = next(s.active)
      const k = i - people.length
      if (k < 0) return { active: i, turn: s.turn }
      // Найкоротший поворот, який ставить планету k навпроти тексту
      const delta = ((((-k * angle - s.turn) % 360) + 540) % 360) - 180
      return { active: i, turn: s.turn + delta }
    })

  useEffect(() => {
    if (!inView || !auto) return
    const id = setTimeout(() => show((a) => (a + 1) % all.length), STEP_MS)
    return () => clearTimeout(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, auto, active])

  const pick = (i) => () => {
    setAuto(false)
    show(() => i)
  }

  return (
    <div className="orbit" ref={ref} data-playing={inView || undefined} style={{ '--turn': `${turn}deg` }}>
      <div className="orbit__sky">
        <svg className="orbit__chart" viewBox="0 0 400 400" aria-hidden="true">
          <circle cx="200" cy="200" r="150" />
          <circle className="orbit__dash" cx="200" cy="200" r="112" />
          {Array.from({ length: 48 }, (_, i) => (
            <path key={i} d={i % 4 ? 'M200 44v6' : 'M200 38v12'} transform={`rotate(${i * 7.5} 200 200)`} />
          ))}
        </svg>
        <svg className="orbit__comet" viewBox="0 0 400 400" aria-hidden="true">
          <path d="M200 88A112 112 0 0 0 103 144" pathLength="1" />
          <path className="orbit__star" d="M200 78l2.600 7.400 7.400 2.600-7.400 2.600-2.600 7.400-2.600-7.400-7.400-2.600 7.400-2.600z" />
        </svg>

        <div className="orbit__ring">
          {tools.map((n, k) => {
            const i = k + people.length
            return (
              <div key={n.icon} className="orbit__slot" style={{ '--a': `${k * angle}deg` }}>
                <button type="button" className="orbit__planet" aria-pressed={active === i} onClick={pick(i)}>
                  <svg viewBox="0 0 32 32" aria-hidden="true">
                    <path d={icons[n.icon]} />
                  </svg>
                  <span>{tr(n.name)}</span>
                </button>
              </div>
            )
          })}
        </div>

        <div className="orbit__people">
          {people.map((n, i) => (
            <button key={i} type="button" className="orbit__moon" aria-pressed={active === i} onClick={pick(i)}>
              {tr(n.name)}
            </button>
          ))}
        </div>
      </div>

      {/* Усі тексти лежать в одній клітинці, тому висота блоку не стрибає */}
      <div className="orbit__texts">
        {all.map((n, i) => (
          <div key={i} data-on={active === i || undefined} aria-hidden={active !== i}>
            <h3>{tr(n.name)}</h3>
            <p>{tr(n.text)}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
