import { useEffect, useRef } from 'react'
import { prefersReduced } from './case/useScene.js'

const VIEW = 0.72 // на якій висоті екрана летить зірка
const FLIGHT = 3200 // скільки мс триває політ з auto
const clamp = (v, max) => Math.min(Math.max(v, 0), max)

// Зірка летить від однієї .node до наступної разом із прокруткою, а [data-step] з'являються, коли вона до них долітає, і зникають, коли летить назад.
// Якщо зірки стоять в один ряд, шлях горизонтальний, якщо одна під одною — вертикальний.
// auto — зірка летить сама, щойно блок з'явився на екрані; прокрутка на неї не впливає.
// scroller — ref контейнера з прокруткою. З prefers-reduced-motion усе видно одразу.
export default function StarTrail({ scroller, auto = false, children }) {
  const ref = useRef(null)

  // Саме useEffect: ref прокрутки належить батькові й у layout-ефекті ще порожній
  useEffect(() => {
    const el = ref.current
    const box = scroller.current
    const nodes = [...el.querySelectorAll('.node')]
    const steps = [...el.querySelectorAll('[data-step]')]
    let row, len, stops
    let at = null
    let start = 0
    let raf = 0

    // Положення без урахування transform, щоб анімація появи не збивала розрахунок
    const pos = (node) => {
      let e = node instanceof SVGElement ? node.parentElement : node
      let x = 0
      let y = 0
      for (; e && e !== el; e = e.offsetParent) {
        x += e.offsetLeft
        y += e.offsetTop
      }
      return { x, y }
    }
    const measure = () => {
      const p = nodes.map(pos)
      row = p.at(-1).x - p[0].x > 20
      len = row ? p.at(-1).x - p[0].x : p.at(-1).y - p[0].y
      const seg = len / (nodes.length - 1)
      stops = steps.map((s) => {
        if (!row) return pos(s).y - p[0].y
        const li = s.closest('li')
        return li.offsetLeft - p[0].x + [...li.querySelectorAll('[data-step]')].indexOf(s) * seg * 0.12
      })
      el.dataset.dir = row ? 'row' : 'col'
      el.style.setProperty('--len', `${len}px`)
    }
    const target = () => {
      if (box.scrollTop + box.clientHeight >= box.scrollHeight - 4) return Infinity
      const top = el.getBoundingClientRect().top - box.getBoundingClientRect().top
      return box.clientHeight * VIEW - top
    }
    const max = () => Math.max(len, ...stops) + 1
    const draw = (now) => {
      raf = 0
      let goal = clamp(target(), max())
      if (auto) {
        if (!start && goal > 0) start = now
        if (start && target() < -box.clientHeight * (1 - VIEW)) start = 0 // блок пішов за нижній край: наступного разу політ почнеться знову
        goal = start ? max() : 0
        at = goal * clamp((now - start) / FLIGHT, 1)
      } else at = at === null || Math.abs(goal - at) < 0.5 ? goal : at + (goal - at) * 0.12
      const star = clamp(at, len)
      el.style.setProperty('--at', `${star}px`)
      el.style.setProperty('--part', star / len)
      el.toggleAttribute('data-flying', at > 0 && star < len)
      // Униз текст з'являється, вгору зникає у зворотному порядку
      steps.forEach((s, i) => {
        const step = at > 0 && at >= stops[i] ? 'in' : 'wait'
        if (s.dataset.step !== step) s.dataset.step = step
      })
      if (at !== goal) raf = requestAnimationFrame(draw)
    }
    const wake = () => (raf ||= requestAnimationFrame(draw))
    const still = prefersReduced()
    const ro = new ResizeObserver(() => {
      measure()
      if (!still) wake()
    })
    ro.observe(el)
    if (still) {
      el.style.setProperty('--part', 1)
      return () => ro.disconnect()
    }

    steps.forEach((s) => (s.dataset.step = 'wait'))
    measure()
    box.addEventListener('scroll', wake, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      box.removeEventListener('scroll', wake)
      steps.forEach((s) => (s.dataset.step = ''))
    }
  }, [scroller, auto])

  return (
    <div className="trail" ref={ref}>
      <div className="trail__line" aria-hidden="true">
        <i />
        <svg viewBox="0 0 32 32">
          <path d="M16 1l2.600 12.400L31 16l-12.400 2.600L16 31l-2.600-12.400L1 16l12.400-2.600z" />
        </svg>
      </div>
      {children}
    </div>
  )
}
