import { useI18n } from '../i18n/LanguageContext.jsx'

const langs = [
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'uk', short: 'УКР', name: 'УКР, українська' },
  { code: 'ko', short: 'KOR', name: 'KOR, 한국어' },
]

// Перемикач мови: стоїть у шапці біля імені, а в кейсі біля стрілки «назад».
export default function LangSwitch() {
  const { lang, setLang, t } = useI18n()
  return (
    <div className="lang" role="group" aria-label={t('lang.label')}>
      {langs.map(({ code, short, name }) => (
        <button key={code} type="button" lang={code} aria-label={name} aria-pressed={lang === code} onClick={() => setLang(code)}>
          {short}
        </button>
      ))}
    </div>
  )
}
