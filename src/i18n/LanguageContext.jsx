import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './ui.js'

const I18nContext = createContext(null)

// Значення виду { en, ua, ko } (або { en, uk }) беремо за поточною мовою; решту (рядки, масиви) повертаємо як є.
// Внутрішній код мови 'uk', але у даних можна писати і ua, і uk.
export function pick(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value) && ('uk' in value || 'ua' in value || 'en' in value)) {
    const own = lang === 'uk' ? (value.uk ?? value.ua) : value[lang]
    return own ?? value.en ?? value.uk ?? value.ua
  }
  return value
}

// Спершу сайт англійською для всіх. Вибір людини (components/LangSwitch.jsx) запам'ятовує її браузер.
const KEY = 'lang'
const saved = () => {
  try {
    const lang = localStorage.getItem(KEY)
    return lang in ui ? lang : 'en'
  } catch {
    return 'en' // браузер заборонив сховище
  }
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(saved)

  useEffect(() => {
    document.documentElement.lang = lang
    if (lang === 'ko') import('./korean.js') // шрифти з корейськими літерами потрібні лише тут
    try {
      localStorage.setItem(KEY, lang)
    } catch {
      // без сховища мова просто не запам'ятається
    }
  }, [lang])

  const t = useCallback(
    (key, params = {}) => {
      const str = ui[lang][key] ?? ui.en[key] ?? key
      return Object.entries(params).reduce((s, [k, v]) => s.replaceAll(`{${k}}`, v), str)
    },
    [lang],
  )
  const tr = useCallback((value) => pick(value, lang), [lang])

  const value = useMemo(() => ({ lang, setLang, t, tr }), [lang, t, tr])
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  return useContext(I18nContext)
}