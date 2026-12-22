import { useI18n } from '../i18n/LanguageContext.jsx'

// Заглушка для About / Prediction / Contacts: той самий layout, заголовок і «Coming soon».
export default function Stub({ titleKey }) {
  const { t } = useI18n()
  return (
    <section className="stub">
      <title>{t(titleKey)}</title>
      <h1>{t(titleKey)}</h1>
      <p>{t('soon')}</p>
    </section>
  )
}