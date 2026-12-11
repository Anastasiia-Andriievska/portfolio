import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <section className="container section" style={{ textAlign: 'center' }}>
      <title>404</title>
      <p className="eyebrow">404</p>
      <h1>{t('nf.title')}</h1>
      <p className="muted">{t('nf.text')}</p>
      <Link to="/projects" className="btn">
        {t('nf.back')}
      </Link>
    </section>
  )
}
