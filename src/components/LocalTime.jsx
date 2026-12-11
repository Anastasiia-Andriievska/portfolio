import { useEffect, useState } from 'react'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function LocalTime() {
  const { lang, t } = useI18n()
  const format = () =>
    new Intl.DateTimeFormat(lang === 'uk' ? 'uk-UA' : 'en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: profile.timezone,
    }).format(new Date())

  const [time, setTime] = useState(format)

  useEffect(() => {
    setTime(format())
    const id = setInterval(() => setTime(format()), 30_000)
    return () => clearInterval(id)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lang])

  return (
    <span className="local-time">
      {t('home.city')} · {time}
    </span>
  )
}
