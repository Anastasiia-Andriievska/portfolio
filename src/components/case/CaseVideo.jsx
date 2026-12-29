import { useEffect, useRef, useState } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { prefersReduced, useInView } from './useScene.js'

// Відео без звуку: грає по колу, поки його видно. Кнопка ставить на паузу.
// З prefers-reduced-motion саме не запускається.
export default function CaseVideo({ src, poster, width, height, label, tall }) {
  const { t, tr } = useI18n()
  const ref = useRef(null)
  const inView = useInView(ref, 0.4)
  const [wanted, setWanted] = useState(() => !prefersReduced())

  useEffect(() => {
    const v = ref.current
    if (inView && wanted) v.play().catch(() => setWanted(false)) // автозапуск заборонив браузер
    else v.pause()
  }, [inView, wanted])

  return (
    <div className={tall ? 'clip clip--tall media' : 'clip media'} style={{ aspectRatio: `${width} / ${height}` }}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        width={width}
        height={height}
        muted
        loop
        playsInline
        preload="none"
        aria-label={tr(label)}
      />
      <button type="button" className="clip__btn" onClick={() => setWanted((w) => !w)} aria-label={t(wanted ? 'video.pause' : 'video.play')}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d={wanted ? 'M7 5h4v14H7zM13 5h4v14h-4z' : 'M8 5l12 7-12 7z'} />
        </svg>
      </button>
    </div>
  )
}
