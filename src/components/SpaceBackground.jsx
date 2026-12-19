import { useEffect, useRef } from 'react'
import { useTransition } from '../transition/TransitionContext.jsx'
import { TRANSITION as C } from '../transition/config.js'
import { seg, ease } from '../transition/easing.js'
import '../styles/SpaceBackground.css'

// ---- Налаштування (міняй тут) ----
const MAX_STARS = 320 // максимум зірок
const DENSITY = 5200 // 1 зірка на стільки px². Менше число = більше зірок
const DRIFT = 0.05 // швидкість дрейфу вгору. 0 = зірки стоять
const PARALLAX_X = 14 // сила паралаксу по X (px). 0 = вимкнено
const PARALLAX_Y = 10 // сила паралаксу по Y (px)
const FOLLOW = 0.04 // плавність, з якою зірки наздоганяють курсор

// Множник швидкості warp за часом переходу: 0 → 1 (тримається до depart) → 0 під час прибуття
function warpEnvelope(t) {
  const w = C.warp
  if (t < w.start) return 0
  if (t < w.end) return ease.in(seg(t, w.start, w.end))
  if (t < C.depart) return 1
  return 1 - ease.inOut(seg(t, C.depart, C.depart + C.arrive.duration))
}

export default function SpaceBackground() {
  const canvasRef = useRef(null)
  const { clock, targets } = useTransition()

  useEffect(() => {
    const c = canvasRef.current
    const g = c.getContext('2d')
    const RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = 0
    let H = 0
    let stars = []
    let mx = 0
    let my = 0
    let tx = 0
    let ty = 0
    let last = 0
    let raf = 0
    let warping = false
    let cx = 0
    let cy = 0
    let maxR = 0

    function build() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      W = window.innerWidth
      H = window.innerHeight
      c.width = W * dpr
      c.height = H * dpr
      g.setTransform(dpr, 0, 0, dpr, 0, 0)

      const n = Math.round(Math.min((W * H) / DENSITY, MAX_STARS))
      stars = []
      for (let i = 0; i < n; i++) {
        const z = [0.3, 0.6, 1][i % 3]
        stars.push({
          x: Math.random() * W,
          y: Math.random() * H,
          z,
          r: (0.35 + Math.random() * 0.9) * (0.6 + z * 0.6),
          p: Math.random() * 6.28,
          s: 0.4 + Math.random() * 1.4,
          gold: Math.random() < 0.14,
          rad: 0,
          ang: 0,
          sx: 0,
          sy: 0,
        })
      }
      warping = false
    }

    const screenPos = (s) => ({
      x: (((s.x + mx * s.z * PARALLAX_X) % W) + W) % W,
      y: s.y + my * s.z * PARALLAX_Y,
    })

    // Перехід у warp: переводимо зірки в полярні координати відносно кулі.
    // Паралакс заморожено (mx, my не оновлюються), тому стрибка немає.
    function enterWarp() {
      warping = true
      cx = clock.current.ox
      cy = clock.current.oy
      maxR = Math.hypot(Math.max(cx, W - cx), Math.max(cy, H - cy)) + 20
      for (const s of stars) {
        const p = screenPos(s)
        s.rad = Math.hypot(p.x - cx, p.y - cy)
        s.ang = Math.atan2(p.y - cy, p.x - cx)
        s.sx = p.x
        s.sy = p.y
      }
    }

    // Вихід із warp: повертаємо зірки в звичайні координати
    function exitWarp() {
      warping = false
      for (const s of stars) {
        if (s.sx < 0 || s.sx > W || s.sy < 0 || s.sy > H) {
          s.x = Math.random() * W
          s.y = Math.random() * H
        } else {
          s.x = s.sx - mx * s.z * PARALLAX_X
          s.y = s.sy - my * s.z * PARALLAX_Y
        }
      }
    }

    function drawWarp(t, dt, wt) {
      const wc = C.warp
      const e = warpEnvelope(wt)
      const mult = 1 + (wc.maxSpeed - 1) * e
      const tail = W < 640 ? wc.tailMobile : wc.tail
      g.clearRect(0, 0, W, H)
      g.lineCap = 'round'

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        s.rad += DRIFT * s.z * mult * dt * (1 + s.rad * wc.perspective)
        let respawned = false
        if (s.rad > maxR) {
          s.rad = Math.random() * maxR * 0.08
          s.ang = Math.random() * Math.PI * 2
          respawned = true
        }
        const a = s.ang + wc.spiral * Math.min(s.rad / maxR, 1)
        const x = cx + Math.cos(a) * s.rad
        const y = cy + Math.sin(a) * s.rad
        if (respawned) {
          s.sx = x
          s.sy = y
        }

        let dx = (x - s.sx) * tail
        let dy = (y - s.sy) * tail
        const len = Math.hypot(dx, dy)
        if (len > wc.tailMax) {
          dx *= wc.tailMax / len
          dy *= wc.tailMax / len
        }

        const tw = 0.55 + 0.45 * Math.sin((t / 1000) * s.s + s.p)
        g.globalAlpha = Math.min(1, tw * (0.4 + s.z * 0.6) * (1 + e))
        g.strokeStyle = s.gold ? '#f2d38e' : '#f4ecff'
        g.lineWidth = Math.max(0.6, s.r * 1.1)
        g.beginPath()
        g.moveTo(x - dx, y - dy)
        g.lineTo(x + 0.01, y)
        g.stroke()

        s.sx = x
        s.sy = y
      }
      g.globalAlpha = 1
    }

    function draw(t) {
      const dt = Math.min((t - last) / 16.7 || 1, 3)
      last = t

      const tr = clock.current
      const inTransition = tr.mode === 'warp'

      // Паралакс вимкнено на час переходу
      if (!inTransition) {
        mx += (tx - mx) * FOLLOW
        my += (ty - my) * FOLLOW
      }

      if (inTransition && tr.t >= C.warp.start) {
        if (!warping) enterWarp()
        drawWarp(t, dt, tr.t)
        raf = requestAnimationFrame(draw)
        return
      }
      if (warping) exitWarp()

      g.clearRect(0, 0, W, H)
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        if (!RM) {
          s.y -= DRIFT * s.z * dt
          if (s.y < -4) s.y = H + 4
        }
        const px = (((s.x + mx * s.z * PARALLAX_X) % W) + W) % W
        const py = s.y + my * s.z * PARALLAX_Y
        const a = RM ? 0.8 : 0.55 + 0.45 * Math.sin((t / 1000) * s.s + s.p)
        g.globalAlpha = a * (0.4 + s.z * 0.6)
        g.fillStyle = s.gold ? '#f2d38e' : '#f4ecff'
        g.beginPath()
        g.arc(px, py, s.r, 0, 6.283)
        g.fill()
      }
      g.globalAlpha = 1
      if (!RM) raf = requestAnimationFrame(draw)
    }

    const onResize = () => {
      build()
      if (RM) draw(0)
    }
    const onMove = (e) => {
      tx = (e.clientX / W - 0.5) * 2
      ty = (e.clientY / H - 0.5) * 2
    }

    build()
    raf = requestAnimationFrame(draw)
    window.addEventListener('resize', onResize)
    window.addEventListener('pointermove', onMove)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('pointermove', onMove)
    }
  }, [clock])

  return (
    <>
      <div
        className="space-nebula"
        ref={(el) => {
          targets.current.nebula = el
        }}
        aria-hidden="true"
      >
        <div className="space-nebula__drift" />
      </div>
      <canvas ref={canvasRef} className="space-sky" aria-hidden="true" />
    </>
  )
}