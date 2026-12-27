import { useI18n } from '../../i18n/LanguageContext.jsx'
import { useScene } from './useScene.js'

// Кроки: 20 доданих вручну → агент читає сайти, і зірок (університетів) стає більше → 250+
const STEPS = [2200, 1300, 1300, 1300, 1300, 4200]
const COUNT = [20, 60, 120, 180, 250, 250]
const FIELDS = ['tuition', 'scholarships', 'deadlines', 'language']

// 250 зірок по спіралі. group — крок, на якому зірка з'являється.
const STARS = Array.from({ length: 250 }, (_, i) => {
  const r = 5.9 * Math.sqrt(i + 0.5)
  const a = i * 2.39996
  return {
    x: +(100 + r * Math.cos(a)).toFixed(1),
    y: +(100 + r * Math.sin(a)).toFixed(1),
    r: i % 7 === 0 ? 2.5 : 1.6,
    group: COUNT.findIndex((n) => i < n),
  }
})
const GROUPS = [0, 1, 2, 3, 4].map((g) => STARS.filter((s) => s.group === g))

export default function AgentScene() {
  const { t } = useI18n()
  const { ref, step, playing } = useScene(STEPS)
  const working = step >= 1 && step <= 4

  return (
    <div className="scene scene--agent media" ref={ref} data-playing={playing || undefined} role="img" aria-label={t('scene.agent.label')}>
      <div className="scene__col" aria-hidden="true">
        <p className="scene__cap">{t('scene.agent.sites')}</p>
        <div className="site" data-on={working || undefined}>
          <div className="app__bar"><i /><i /><i /></div>
          <ul>
            {FIELDS.map((f, i) => (
              <li key={f} data-found={step > i || undefined}>
                <i /><span>{t(`scene.agent.${f}`)}</span><i />
              </li>
            ))}
          </ul>
          <div className="site__beam" />
        </div>
      </div>

      <div className="wire" data-on={working || undefined} aria-hidden="true"><i /><i /><i /></div>

      <div className="scene__col scene__col--core" aria-hidden="true">
        <svg className="eye" viewBox="0 0 200 200" data-on={working || undefined}>
          <g className="eye__rays">
            {Array.from({ length: 24 }, (_, i) => (
              <path key={i} d={i % 2 ? 'M100 18v10' : 'M100 6v22'} transform={`rotate(${i * 15} 100 100)`} />
            ))}
          </g>
          <circle className="eye__ring" cx="100" cy="100" r="64" />
          <path className="eye__lid" d="M46 100c16-25 34-36 54-36s38 11 54 36c-16 25-34 36-54 36s-38-11-54-36z" />
          <g className="eye__iris">
            <circle cx="100" cy="100" r="22" />
            <path d="M100 84l4 12 12 4-12 4-4 12-4-12-12-4 12-4z" />
          </g>
        </svg>
        <p className="scene__name">{t('scene.agent.name')}</p>
      </div>

      <div className="wire" data-on={working || undefined} aria-hidden="true"><i /><i /><i /></div>

      <div className="scene__col scene__col--core" aria-hidden="true">
        <svg className="stars" viewBox="0 0 200 200">
          <circle className="stars__ring" cx="100" cy="100" r="98" />
          {GROUPS.map((g, k) => (
            <g key={k} data-on={step >= k || undefined} className={k ? undefined : 'stars__first'}>
              {g.map((s, i) => (
                <circle key={i} cx={s.x} cy={s.y} r={s.r} />
              ))}
            </g>
          ))}
        </svg>
        <p className="scene__count">
          <b>{step >= 4 ? '250+' : COUNT[step]}</b> {t(step === 0 ? 'scene.agent.byHand' : 'scene.agent.unis')}
        </p>
      </div>
    </div>
  )
}
