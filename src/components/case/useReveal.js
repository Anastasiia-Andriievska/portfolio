import { useLayoutEffect } from 'react'
import { prefersReduced } from './useScene.js'

const ITEMS = '.case__head > *, .case__meta, .case__cover, .case__inner > .clip, .case__section > :not(.insights, .stagger, .trail), .stagger > *, .arcana, .ins__art, .insights h3, .insights p'

const LINE = 0.82 // нижче цієї частки висоти екрана блоки сховані

// Поява при прокрутці в кейсах і на About: униз блоки з'являються, вгору зникають.
// Вигляд data-reveal="wait" описано в case-blocks.css. З prefers-reduced-motion нічого не ховаємо.
// key — що показано зараз (slug кейса): коли змінюється, блоки шукаємо заново.
export function useReveal(ref, key) {
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const box = ref.current
    const items = [...box.querySelectorAll(ITEMS)]
    let starts = []
    let raf = 0

    // Де сховати чи показати блок, рахуємо з його місця без transform.
    // Блоки в самому кінці сторінки до лінії не доходять, тож показуємо їх трохи раніше, ніж закінчиться прокрутка.
    const measure = () => {
      const end = box.scrollHeight - box.clientHeight - 40
      starts = items.map((item) => {
        let top = 0
        for (let e = item; e && e !== box && box.contains(e); e = e.offsetParent) top += e.offsetTop
        return Math.min(top - box.clientHeight * LINE, end)
      })
    }
    const draw = () => {
      raf = 0
      let shown = 0
      items.forEach((el, i) => {
        const state = box.scrollTop >= starts[i] ? 'in' : 'wait'
        if (el.dataset.reveal === state) return
        el.style.setProperty('--reveal-delay', state === 'in' ? `${Math.min(shown++, 5) * 90}ms` : '0ms')
        el.dataset.reveal = state
      })
    }
    const wake = () => (raf ||= requestAnimationFrame(draw))
    const ro = new ResizeObserver(() => {
      measure()
      wake()
    })

    items.forEach((el) => (el.dataset.reveal = 'wait'))
    ro.observe(box)
    ro.observe(box.firstElementChild)
    box.addEventListener('scroll', wake, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      box.removeEventListener('scroll', wake)
      items.forEach((el) => delete el.dataset.reveal)
    }
  }, [ref, key])
}
