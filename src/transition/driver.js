import { TRANSITION as C } from './config.js'
import { seg, lerp, ease } from './easing.js'

const setMask = (el, value) => {
  el.style.maskImage = value
  el.style.webkitMaskImage = value
}

// Готує все необхідне на момент кліку: центр кулі, зсуви елементів, розміри диска.
export function prepare(targets) {
  const orb = targets.orb
  const r = orb.getBoundingClientRect()
  const ox = r.left + r.width / 2
  const oy = r.top + r.height / 2
  const W = window.innerWidth
  const H = window.innerHeight
  const vmax = Math.max(W, H)
  const holeSize = (C.hole.target * vmax) / C.hole.core // розмір елемента диска, px

  const items = targets.items
    .filter(Boolean)
    .map((el) => {
      const b = el.getBoundingClientRect()
      return { el, dx: ox - (b.left + b.width / 2), dy: oy - (b.top + b.height / 2) }
    })

  return {
    orb,
    hole: targets.hole,
    ring: targets.ring,
    nebula: targets.nebula,
    page: targets.page,
    items,
    ox,
    oy,
    holeSize,
    holeScale0: r.width / (C.hole.core * holeSize),
    // координати центру кулі в системі координат туманності (вона на inset: -10%)
    nx: ox + 0.1 * W,
    ny: oy + 0.1 * H,
  }
}

export function start(f) {
  f.hole.style.width = f.hole.style.height = `${f.holeSize}px`
  f.hole.style.left = `${f.ox}px`
  f.hole.style.top = `${f.oy}px`
  f.page.style.transformOrigin = `${f.ox}px ${f.oy}px`
}

// Один кадр. t — мс від початку переходу.
export function frame(f, t) {
  // 1. Композиція втягується в центр кулі
  f.items.forEach(({ el, dx, dy }, i) => {
    const a = i * C.suck.stagger
    const p = ease.in(seg(t, a, a + C.suck.duration))
    el.style.transform = `translate3d(${dx * p}px, ${dy * p}px, 0) scale(${lerp(1, C.suck.scale, p)}) rotate(${C.suck.rotate * p}deg)`
    el.style.opacity = String(1 - p)
  })

  // 2. Куля
  const sp = ease.inOut(seg(t, 0, C.orb.shrink))
  f.orb.style.transform = `scale(${lerp(1, C.orb.scale, sp)})`
  f.orb.style.filter = `brightness(${lerp(1, C.orb.brightness, sp)})`
  f.orb.style.opacity = String(1 - ease.in(seg(t, C.orb.fadeStart, C.orb.fadeEnd)))

  // 3. Чорна діра з кільцем акреції
  const hp = ease.inOut(seg(t, C.hole.start, C.hole.end))
  const appear = seg(t, 0, C.hole.fadeIn)
  const leave = ease.inOut(seg(t, C.reveal.start, C.total))
  f.hole.style.transform = `translate(-50%, -50%) scale(${lerp(f.holeScale0, 1, hp)})`
  f.hole.style.opacity = String(appear * (1 - leave))
  f.ring.style.transform = `rotate(${(t / 1000) * C.hole.ringSpeed}deg)`

  // 4. Туманність: росте, крутиться, розмивається, «провалюється» маскою; потім повертається
  const n = C.nebula
  if (t < n.end) {
    const np = ease.inOut(seg(t, n.start, n.end))
    const r = lerp(-25, 100, np)
    f.nebula.style.transform = `scale(${lerp(1, n.scale, np)}) rotate(${n.rotate * np}deg)`
    f.nebula.style.filter = np > 0 ? `blur(${n.blur * np}px)` : ''
    f.nebula.style.opacity = '1'
    setMask(f.nebula, np > 0 ? `radial-gradient(circle at ${f.nx}px ${f.ny}px, transparent ${r}%, #000 ${r + 25}%)` : 'none')
  } else {
    f.nebula.style.transform = ''
    f.nebula.style.filter = ''
    setMask(f.nebula, 'none')
    f.nebula.style.opacity = String(ease.out(seg(t, n.end, C.total)))
  }

  // 5. Нова сторінка проступає з центру
  if (t >= C.reveal.start) {
    const p = ease.out(seg(t, C.reveal.start, C.reveal.end))
    f.page.style.transform = `scale(${lerp(C.reveal.scaleFrom, 1, p)})`
    f.page.style.opacity = String(p)
    f.page.style.filter = p < 1 ? `blur(${C.reveal.blurFrom * (1 - p)}px)` : ''
  }
}

// Повертає всі елементи до звичайного стану
export function cleanup(f) {
  f.items.forEach(({ el }) => {
    el.style.transform = ''
    el.style.opacity = ''
  })
  ;[f.orb, f.nebula, f.page].forEach((el) => {
    if (!el) return
    el.style.transform = ''
    el.style.opacity = ''
    el.style.filter = ''
  })
  setMask(f.nebula, '')
  f.page.style.transformOrigin = ''
  f.hole.style.opacity = '0'
}