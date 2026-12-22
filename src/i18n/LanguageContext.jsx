import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import { ui } from './ui.js'

const I18nContext = createContext(null)

// Значення виду { en, ua } (або { en, uk }) беремо за поточною мовою; решту (рядки, масиви) повертаємо як є.
// Внутрішній код мови 'uk', але у даних можна писати і ua, і uk.
export function pick(value, lang) {
  if (value && typeof value === 'object' && !Array.isArray(value) && ('uk' in value || 'ua' in value || 'en' in value)) {
    const own = lang === 'uk' ? (value.uk ?? value.ua) : value.en
    return own ?? value.en ?? value.uk ?? value.ua
  }
  return value
}

function initialLang() {
  try {
    const saved = localStorage.getItem('lang')
    if (saved === 'uk' || saved === 'en') return saved
  } catch {
    /* storage недоступний */
  }
  return navigator.language?.toLowerCase().startsWith('uk') ? 'uk' : 'en'
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(initialLang)

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      localStorage.setItem('lang', lang)
    } catch {
      /* ignore */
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