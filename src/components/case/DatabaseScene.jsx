import { useI18n } from '../../i18n/LanguageContext.jsx'
import { useScene } from './useScene.js'

// Кроки: порожній екран → три університети по черзі йдуть у базу → дані заповнюють картки → пауза
const STEPS = [1600, 900, 900, 1100, 1100, 4200]
const SEEDS = [
  { name: 'Kyushu University', program: 'Graphic Design' },
  { name: 'Seoul National University', program: 'Design' },
  { name: 'Maryland Institute College of Art', program: 'Graphic Design, MA' },
]

export default function DatabaseScene() {
  const { t } = useI18n()
  const { ref, step, playing } = useScene(STEPS)
  const filled = step >= 4

  return (
    <div className="scene scene--db media" ref={ref} data-playing={playing || undefined} role="img" aria-label={t('scene.db.label')}>
      <div className="scene__col" aria-hidden="true">
        <p className="scene__cap">{t('scene.db.seed')}</p>
        <ul className="seeds">
          {SEEDS.map((s, i) => (
            <li key={s.name} data-sent={step > i || undefined}>
              <div className="seeds__slot" />
              <div className="seeds__card">
                <b>{s.name}</b>
                <span>{s.program}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="wire" data-on={(step >= 1 && step <= 3) || undefined} aria-hidden="true"><i /><i /><i /></div>

      <div className="scene__col scene__col--core" aria-hidden="true">
        <svg className="db" viewBox="0 0 200 200">
          <g className="db__orbit">
            <circle cx="100" cy="100" r="92" />
            <path d="M100 2l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM192 94l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" />
            <circle className="db__dot" cx="35" cy="165" r="3" />
          </g>
          {[0, 1, 2].map((i) => (
            <g key={i} className="db__tier" data-on={step > i || undefined}>
              <path className="db__fill" d={`M50 ${128 - i * 32}v22c0 9 22 16 50 16s50-7 50-16v-22c0 9-22 16-50 16s-50-7-50-16z`} />
              <path className="db__line" d={`M50 ${128 - i * 32}v22c0 9 22 16 50 16s50-7 50-16v-22`} />
              <circle className="db__dot" cx="64" cy={146 - i * 32} r="3" />
            </g>
          ))}
          <ellipse className="db__top" cx="100" cy="64" rx="50" ry="16" />
        </svg>
        <p className="scene__name">Supabase</p>
      </div>

      <div className="wire" data-on={step === 3 || step === 4 || undefined} aria-hidden="true"><i /><i /><i /></div>

      <div className="scene__col" aria-hidden="true">
        <p className="scene__cap">{t('scene.db.screen')}</p>
        <div className="app" data-filled={filled || undefined}>
          <div className="app__bar"><i /><i /><i /></div>
          <ul>
            {[0, 1, 2, 3].map((i) => (
              <li key={i} style={{ '--i': i }}>
                <span className="app__empty">?</span>
                <span className="app__card">
                  <svg viewBox="0 0 60 34" preserveAspectRatio="xMidYMax slice">
                    <path d="M8 34V18h44v16M4 18L30 5l26 13zM16 22v12M25 22v12M35 22v12M44 22v12" />
                  </svg>
                  <i /><i />
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
