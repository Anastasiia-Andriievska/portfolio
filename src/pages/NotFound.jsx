import { Link } from 'react-router-dom'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function NotFound() {
  const { t } = useI18n()
  return (
    <section className="stub">
      <title>404</title>
      <h1>{t('nf.title')}</h1>
      <p>
        <Link to="/projects">{t('nf.back')}</Link>
      </p>
    </section>
  )
}