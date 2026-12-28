import { useLayoutEffect } from 'react'
import { prefersReduced } from './useScene.js'

const ITEMS = '.case__head > *, .case__meta, .case__cover, .case__inner > .clip, .case__section > :not(.insights, .stagger, .trail), .stagger > *, .arcana, .ins__art, .insights h3, .insights p'

// Поява при прокрутці: елементи кейсу чекають унизу (data-reveal="wait") і вилітають, коли до них доскролили.
// Вигляд описано в case-blocks.css. З prefers-reduced-motion нічого не ховаємо.
export function useReveal(ref, slug) {
  useLayoutEffect(() => {
    if (prefersReduced()) return
    const items = [...ref.current.querySelectorAll(ITEMS)]
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries.filter((e) => e.isIntersecting)
        seen.forEach((e, i) => {
          e.target.style.setProperty('--reveal-delay', `${Math.min(i, 5) * 90}ms`)
          e.target.dataset.reveal = 'in'
          io.unobserve(e.target)
        })
      },
      // Великий відступ угорі: блоки, які швидко проскочили, теж вважаються побаченими
      { root: ref.current, rootMargin: '100000px 0px -8% 0px' },
    )
    items.forEach((el) => {
      el.dataset.reveal = 'wait'
      io.observe(el)
    })
    return () => {
      io.disconnect()
      items.forEach((el) => delete el.dataset.reveal)
    }
  }, [ref, slug])
}
