import { useRef } from 'react'
import { useI18n } from '../../i18n/LanguageContext.jsx'
import { useInView, useSeen } from './useScene.js'

// Межа Бородянської громади, обведена з мапи дашборда
const BORDER =
  'M10 17 28 15 33 11.500 42 11.500 44 7 53.500 3.500 59 8.500 57.500 14 61 21 64 18 75.500 18 77 9.500 89 11.500 97.500 9.500 95 12.500 96.500 22.500 92.500 34 95 47 89 58.500 81 54 90 67 84.500 77.500 74 76 66.500 93.500 50.500 92.500 45 87 44.500 84 37 84.500 31 97 23 87.500 21 79.500 10.500 82 3 75.500 8 70 5 61 25.500 54.500 24.500 50 12 46.500 11 38.500 13 37.500Z'
// Населені пункти: на нашій мапі це зірки
const STARS = [
  [34, 22], [43, 18], [46, 25], [48, 37], [40, 41], [71, 26], [90, 20], [83, 41], [76, 43], [69, 56], [73, 60],
  [36, 54], [44, 58], [31, 62], [15, 66], [17, 73], [53, 67], [60, 63], [40, 72], [33, 79], [38, 80], [80, 66], [58, 86],
]

// Команда як мітки на зоряній мапі: падають по черзі, між ними прокладається маршрут,
// потім від кожної розходяться хвилі. Рухи описано в case-blocks.css.
export default function TeamMap({ pins }) {
  const { tr } = useI18n()
  const ref = useRef(null)
  const seen = useSeen(ref, 0.35)
  const inView = useInView(ref, 0.1)
  return (
    <div className="tmap" ref={ref} data-seen={seen || undefined} data-playing={inView || undefined}>
      <svg viewBox="0 0 100 100" aria-hidden="true">
        <path className="tmap__land" d={BORDER} />
        <path className="tmap__road" d="M-2 44 24 52 47 56 64 66 82 72 102 84M58 102 55 78 61 63 82 43 86 30 98 4M3 92 24 52" />
        {STARS.map(([x, y], i) => (
          <circle key={i} className="tmap__star" cx={x} cy={y} r={i % 3 ? 0.45 : 0.7} style={{ '--i': i % 7 }} />
        ))}
        {pins.slice(1).map((p, i) => (
          <path key={i} className="tmap__route" d={`M${pins[i].x} ${pins[i].y}L${p.x} ${p.y}`} style={{ '--i': i + 1 }} />
        ))}
      </svg>
      <ul>
        {pins.map((p, i) => (
          <li key={i} data-me={p.me ? true : undefined} style={{ '--i': i, left: `${p.x}%`, top: `${p.y}%` }}>
            <span className="tmap__wave" />
            <svg className="tmap__pin" viewBox="0 0 32 40" aria-hidden="true">
              <path d="M16 39C10 30 2 24 2 15a14 14 0 0 1 28 0c0 9-8 15-14 24z" />
              <path className="tmap__spark" d="M16 6l2.300 6.700 6.700 2.300-6.700 2.300-2.300 6.700-2.300-6.700-6.700-2.300 6.700-2.300z" />
            </svg>
            <div className="tmap__label">
              {tr(p.name)}
              {p.me && <b>{tr(p.me)}</b>}
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
