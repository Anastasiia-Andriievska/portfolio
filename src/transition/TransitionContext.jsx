import { createContext, useCallback, useContext, useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { TRANSITION as C } from './config.js'
import * as driver from './driver.js'

const TransitionContext = createContext(null)

const targets = useRef({ orb: null, items: [], fades: [], hole: null, ring: null, nebula: null, page: null })

// Чекає, поки React справді змонтує сторінку нового маршруту (main[data-path]),
// і ще два кадри, щоб браузер її відмалював.
function whenRouteReady(to, cb) {
  const path = new URL(to, window.location.origin).pathname
  const t0 = performance.now()
  const check = () => {
    const main = document.getElementById('main')
    if ((main && main.dataset.path === path) || performance.now() - t0 > 1000) {
      requestAnimationFrame(() => requestAnimationFrame(cb))
    } else {
      requestAnimationFrame(check)
    }
  }
  check()
}

export function TransitionProvider({ children }) {
  const navigate = useNavigate()

  // clock читає canvas із SpaceBackground (режим warp, час, центр)
  const clock = useRef({ mode: 'idle', t: 0, ox: 0, oy: 0 })
  // елементи, які реєструють компоненти
  const targets = useRef({ orb: null, items: [], hole: null, ring: null, nebula: null, page: null })
  const busy = useRef(false)

  const startTransition = useCallback(
    (to = C.to) => {
      if (busy.current) return // повторні кліки ігноруємо
      const T = targets.current
      if (!T.orb || !T.hole || !T.nebula || !T.page) {
        navigate(to)
        return
      }
      busy.current = true
      const html = document.documentElement
      html.dataset.transition = 'running'

      const finish = () => {
        clock.current = { mode: 'idle', t: 0, ox: 0, oy: 0 }
        delete html.dataset.transition
        busy.current = false
        document.getElementById('main')?.focus({ preventScroll: true })
      }

      // prefers-reduced-motion: проста дисолва, без warp
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        const half = C.reducedFade / 2
        const page = T.page
        const out = page.animate([{ opacity: 1 }, { opacity: 0 }], { duration: half, fill: 'forwards' })
        out.onfinish = () => {
          navigate(to)
          const back = page.animate([{ opacity: 0 }, { opacity: 1 }], { duration: half, fill: 'both' })
          out.cancel()
          back.onfinish = () => {
            back.cancel()
            finish()
          }
        }
        return
      }

      const f = driver.prepare(T)
      driver.start(f)
      clock.current = { mode: 'warp', t: 0, ox: f.ox, oy: f.oy }

      // ФАЗА 2: прибуття. Час лічиться з моменту, коли нова сторінка вже на екрані (під чорним).
      const arrive = () => {
        const tb0 = performance.now()
        const tick = (now) => {
          const tb = Math.min(now - tb0, C.arrive.duration)
          clock.current.t = C.depart + tb
          driver.arrive(f, tb)
          if (tb >= C.arrive.duration) {
            driver.cleanup(f)
            finish()
            return
          }
          requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }

      // ФАЗА 1: відліт
      const t0 = performance.now()
      const depart = (now) => {
        const t = Math.min(now - t0, C.depart)
        clock.current.t = t
        driver.frame(f, t)
        if (t >= C.depart) {
          // екран чорний: ховаємо сторінку, міняємо маршрут, чекаємо монтування
          driver.hidePage(f)
          navigate(to)
          whenRouteReady(to, arrive)
          return
        }
        requestAnimationFrame(depart)
      }
      requestAnimationFrame(depart)
    },
    [navigate],
  )

  const value = useMemo(() => ({ clock, targets, startTransition }), [startTransition])
  return <TransitionContext.Provider value={value}>{children}</TransitionContext.Provider>
}

export function useTransition() {
  return useContext(TransitionContext)
}