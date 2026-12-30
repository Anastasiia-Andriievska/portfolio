import { TRANSITION as C } from './config.js'
import { seg, lerp, ease } from './easing.js'

// Усі ефекти тільки на transform і opacity: їх малює відеокарта, без перемальовування шарів.

// Готує все необхідне на момент кліку: центр кулі, зсуви елементів, масштаби диска.
export function prepare(targets) {
  const orb = targets.orb
  const r = orb.getBoundingClientRect()
  const ox = r.left + r.width / 2
  const oy = r.top + r.height / 2
  const vmax = Math.max(window.innerWidth, window.innerHeight)
  const E = C.hole.size
  // Відстань від кулі до найдальшого кута: диск має закрити весь екран за будь-яких пропорцій (і на вертикальному планшеті)
  const far = Math.hypot(Math.max(ox, window.innerWidth - ox), Math.max(oy, window.innerHeight - oy))

  // Елементи, що втягуються в кулю (ім'я, роль)
  const items = targets.items
    .filter(Boolean)
    .map((el) => {
      const b = el.getBoundingClientRect()
      return { el, dx: ox - (b.left + b.width / 2), dy: oy - (b.top + b.height / 2) }
    })

  return {
    orb,
    fades: (targets.fades || []).filter(Boolean), // елементи, що тільки згасають (рамка, місяці, «I»)
    hole: targets.hole,
    ring: targets.ring,
    nebula: targets.nebula,
    page: targets.page,
    items,
    ox,
    oy,
    holeScale0: r.width / (C.hole.core * E),
    holeScale1: Math.max(C.hole.target * vmax, C.hole.cover * 2 * far) / (C.hole.core * E),
  }
}

export function start(f) {
  f.hole.style.width = f.hole.style.height = `${C.hole.size}px`
  f.hole.style.left = `${f.ox}px`
  f.hole.style.top = `${f.oy}px`
  f.page.style.transformOrigin = `${f.ox}px ${f.oy}px`
}

// ФАЗА 1. t — мс від кліку.
export function frame(f, t) {
  // 1. Ім'я та роль втягуються в кулю: рухаються, зменшуються, крутяться; зникають під кінець шляху
  f.items.forEach(({ el, dx, dy }, i) => {
    const a = i * C.suck.stagger
    const p = seg(t, a, a + C.suck.duration)
    const m = ease.inOut(p)
    el.style.transform = `translate3d(${dx * m}px, ${dy * m}px, 0) scale(${lerp(1, C.suck.scale, m)}) rotate(${C.suck.rotate * m}deg)`
    el.style.opacity = String(1 - ease.in(p))
  })

  // 1b. Рамка, місяці й цифра «I» не рухаються, а просто плавно згасають
  const fp = ease.inOut(seg(t, 0, C.fade.duration))
  f.fades.forEach((el) => {
    el.style.opacity = String(1 - fp)
  })

  // 2. Куля: трохи стискається, потім схлопується в діру. Без затемнення.
  const shrink = lerp(1, C.orb.scale, ease.inOut(seg(t, 0, C.orb.shrink)))
  const collapse = 1 - ease.in(seg(t, C.orb.collapseStart, C.orb.collapseEnd))
  f.orb.style.transform = `scale(${shrink * collapse})`
  f.orb.style.opacity = t >= C.orb.collapseEnd ? '0' : '1'

  // 3. Чорна діра з кільцем акреції
  const hp = ease.inOut(seg(t, C.hole.start, C.hole.end))
  f.hole.style.transform = `translate(-50%, -50%) scale(${lerp(f.holeScale0, f.holeScale1, hp)})`
  f.hole.style.opacity = String(seg(t, C.hole.start, C.hole.start + C.hole.fadeIn))
  f.ring.style.transform = `rotate(${(t / 1000) * C.hole.ringSpeed}deg)`

  // 4. Туманність: росте, крутиться, згасає
  const np = ease.inOut(seg(t, C.nebula.start, C.nebula.end))
  f.nebula.style.transform = `scale(${lerp(1, C.nebula.scale, np)}) rotate(${C.nebula.rotate * np}deg)`
  f.nebula.style.opacity = String(1 - np)
}

// Перед зміною маршруту: ховаємо сторінку, щоб нічого не блимнуло
export function hidePage(f) {
  f.page.style.opacity = '0'
}

// ФАЗА 2. tb — мс від моменту, коли нова сторінка змонтована.
export function arrive(f, tb) {
  const p = seg(tb, 0, C.arrive.duration)
  const e = ease.out(p)

  // нова сторінка проступає з центру
  f.page.style.transform = `scale(${lerp(C.arrive.scaleFrom, 1, e)})`
  f.page.style.opacity = String(e)

  // диск тане, туманність повертається в звичайний стан
  f.hole.style.opacity = String(1 - ease.inOut(p))
  f.ring.style.transform = `rotate(${((C.depart + tb) / 1000) * C.hole.ringSpeed}deg)`
  f.nebula.style.transform = ''
  f.nebula.style.opacity = String(e)
}

// Повертає всі елементи до звичайного стану
export function cleanup(f) {
  f.items.forEach(({ el }) => {
    el.style.transform = ''
    el.style.opacity = ''
  })
  f.fades.forEach((el) => {
    el.style.opacity = ''
  })
  ;[f.orb, f.nebula, f.page].forEach((el) => {
    if (!el) return
    el.style.transform = ''
    el.style.opacity = ''
    el.style.filter = ''
  })
  f.page.style.transformOrigin = ''
  f.hole.style.opacity = '0'
}