import { useEffect, useState } from 'react'
import { prefersReduced } from './useScene.js'

const MS = 1500

// Число, що рахується від 0, коли run стає true. Справжнє значення лежить під ним прозоре:
// воно тримає ширину, і його читають скрінрідери.
export default function Count({ value, suffix = '', run, delay = 0 }) {
  const [n, setN] = useState(() => (prefersReduced() ? value : 0))

  useEffect(() => {
    if (!run || prefersReduced()) return
    let raf = 0
    let start = 0
    const tick = (t) => {
      start ||= t + delay
      const p = Math.min(1, Math.max(0, (t - start) / MS))
      setN(Math.round(value * (1 - (1 - p) ** 3)))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run, value, delay])

  return (
    <b className="count">
      <span className="count__real">{value}{suffix}</span>
      <span aria-hidden="true">{n}{suffix}</span>
    </b>
  )
}
