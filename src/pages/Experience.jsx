import { experience } from '../data/experience.js'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Experience() {
  const { t, tr } = useI18n()

  return (
    <section className="container section">
      <title>{`${t('exp.title')} — ${profile.name}`}</title>
      <meta name="description" content={t('exp.desc')} />

      <p className="eyebrow">{t('exp.eyebrow')}</p>
      <h1>{t('exp.title')}</h1>

      <ol className="path">
        {experience.map((item, i) => (
          <li key={i}>
            <p className="path__meta">
              {item.period} · {t(item.kind === 'work' ? 'exp.work' : 'exp.education')}
            </p>
            <h2 className="path__title">{tr(item.title)}</h2>
            <p className="path__place">{item.place}</p>
            {tr(item.text) && <p className="muted">{tr(item.text)}</p>}
          </li>
        ))}
      </ol>
    </section>
  )
}
