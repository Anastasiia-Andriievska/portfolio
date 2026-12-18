import { createContext, useCallback, useContext, useMemo, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { TRANSITION as C } from './config.js'
import * as driver from './driver.js'

const TransitionContext = createContext(null)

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

      const t0 = performance.now()
      let navigated = false

      const tick = (now) => {
        const t = now - t0
        clock.current.t = t
        driver.frame(f, t)

        if (!navigated && t >= C.routeAt) {
          navigated = true
          navigate(to)
        }
        if (t >= C.total) {
          clock.current = { mode: 'idle', t: 0, ox: 0, oy: 0 }
          driver.cleanup(f)
          finish()
          return
        }
        requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    },
    [navigate],
  )

  const value = useMemo(() => ({ clock, targets, startTransition }), [startTransition])
  return <TransitionContext.Provider value={value}>{children}</TransitionContext.Provider>
}

export function useTransition() {
  return useContext(TransitionContext)
}