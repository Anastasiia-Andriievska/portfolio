import { Fragment, useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { prefersReduced, useInView } from './useScene.js'

const STEP_MS = 3600
const icons = {
  moon: 'M21 5a11 11 0 1 0 6 17A10 10 0 0 1 21 5z',
  moonBack: 'M11 5a11 11 0 1 1-6 17A10 10 0 0 0 11 5z',
  sun: 'M16 11a5 5 0 1 0 0 10 5 5 0 0 0 0-10zM16 3v4M16 25v4M3 16h4M25 16h4M6.8 6.8l2.9 2.9M22.3 22.3l2.9 2.9M25.2 6.8l-2.9 2.9M9.7 22.3l-2.9 2.9',
  branch: 'M10 11v10M22 13c0 5-12 3-12 8M10 5a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM10 21a3 3 0 1 0 0 6 3 3 0 0 0 0-6zM22 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
  planet: 'M16 8a8 8 0 1 0 0 16 8 8 0 0 0 0-16zM8.6 19C4 22 2 24.500 3 26c2 2.500 10-1 17-7s10-11.500 8.500-13c-1-1-4 .2-7.500 2.300',
  database: 'M6 8v16c0 2.200 4.500 4 10 4s10-1.800 10-4V8M6 16c0 2.200 4.500 4 10 4s10-1.800 10-4M16 4C10.500 4 6 5.800 6 8s4.500 4 10 4 10-1.800 10-4-4.500-4-10-4z',
}

// Коло роботи команди: вузли підсвічуються по черзі, клік по вузлу зупиняє показ на ньому.
export default function TeamFlow({ nodes, links, loop }) {
  const { tr } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, 0.3)
  const [active, setActive] = useState(0)
  const [auto, setAuto] = useState(() => !prefersReduced())

  useEffect(() => {
    if (!inView || !auto) return
    const id = setTimeout(() => setActive((a) => (a + 1) % nodes.length), STEP_MS)
    return () => clearTimeout(id)
  }, [inView, auto, active, nodes.length])

  const node = (n, i) => (
    <button
      key={i}
      type="button"
      className="flow__node"
      aria-pressed={active === i}
      onClick={() => {
        setAuto(false)
        setActive(i)
      }}
    >
      <span className="flow__name">{tr(n.name)}</span>
      <span className="flow__role">{tr(n.role)}</span>
      <svg viewBox="0 0 32 32" aria-hidden="true">
        <path d={icons[n.icon]} />
      </svg>
    </button>
  )

  return (
    <div className="flow" ref={ref} data-playing={(inView && auto) || undefined}>
      <div className="flow__row">
        <div className="flow__people">{nodes.slice(0, 2).map(node)}</div>
        {nodes.slice(2).map((n, i) => (
          <Fragment key={i}>
            <span className="flow__link" data-on={active === i + 2 || undefined}>
              <span>{tr(links[i])}</span>
            </span>
            {node(n, i + 2)}
          </Fragment>
        ))}
      </div>
      <div className="flow__loop">
        <span>{tr(loop)}</span>
      </div>
      {/* Усі тексти лежать в одній клітинці, тому висота блоку не стрибає */}
      <div className="flow__texts">
        {nodes.map((n, i) => (
          <p key={i} data-on={active === i || undefined} aria-hidden={active !== i}>
            <b>{tr(n.name)}</b> · {tr(n.text)}
          </p>
        ))}
      </div>
    </div>
  )
}
