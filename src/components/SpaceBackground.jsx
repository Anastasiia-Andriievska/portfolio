import { useEffect, useRef } from 'react'
import '../styles/SpaceBackground.css'

// ---- Налаштування (міняй тут) ----
const MAX_STARS = 320 // максимум зірок
const DENSITY = 5200 // 1 зірка на стільки px². Менше число = більше зірок
const DRIFT = 0.05 // швидкість дрейфу вгору. 0 = зірки стоять
const PARALLAX_X = 14 // сила паралаксу по X (px). 0 = вимкнено
const PARALLAX_Y = 10 // сила паралаксу по Y (px)
const FOLLOW = 0.04 // плавність, з якою зірки наздоганяють курсор

export default function SpaceBackground() {
  const canvasRef = useRef(null)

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
        })
      }
    }

    function draw(t) {
      const dt = Math.min((t - last) / 16.7 || 1, 3)
      last = t
      mx += (tx - mx) * FOLLOW
      my += (ty - my) * FOLLOW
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
  }, [])

  return (
    <>
      <div className="space-nebula" aria-hidden="true" />
      <canvas ref={canvasRef} className="space-sky" aria-hidden="true" />
    </>
  )
}