import { useEffect, useRef, useState } from 'react'

export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// true, поки елемент видно на екрані
export function useInView(ref, threshold = 0.35) {
  const [inView, setInView] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [ref, threshold])
  return inView
}

// true назавжди, щойно елемент уперше з'явився на екрані
export function useSeen(ref, threshold = 0.4) {
  const inView = useInView(ref, threshold)
  const [seen, setSeen] = useState(false)
  if (inView && !seen) setSeen(true)
  return seen
}

// Сцена з кроками. steps — тривалість кожного кроку в мс, після останнього все починається спочатку.
// Поза екраном сцена стоїть. З prefers-reduced-motion одразу показано останній крок.
export function useScene(steps) {
  const ref = useRef(null)
  const inView = useInView(ref)
  const [reduced] = useState(prefersReduced)
  const [step, setStep] = useState(reduced ? steps.length - 1 : 0)

  useEffect(() => {
    if (!inView || reduced) return
    const id = setTimeout(() => setStep((s) => (s + 1) % steps.length), steps[step])
    return () => clearTimeout(id)
  }, [inView, reduced, step, steps])

  return { ref, step, playing: inView && !reduced }
}
