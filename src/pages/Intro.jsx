import { useEffect, useRef } from 'react'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { useTransition } from '../transition/TransitionContext.jsx'

export default function Intro() {
  const { t, tr } = useI18n()
  const { targets, startTransition } = useTransition()
  const numeralRef = useRef(null)
  const nameRef = useRef(null)
  const roleRef = useRef(null)
  const orbRef = useRef(null)

  // Реєструємо елементи, які перехід затягує в кулю
  useEffect(() => {
    const T = targets.current
    T.orb = orbRef.current
    T.items = [numeralRef.current, nameRef.current, roleRef.current]
    return () => {
      T.orb = null
      T.items = []
    }
  }, [targets])

  const role = tr({ uk: 'Product Designer', en: 'Product Designer' })
  const enterLabel = tr({ uk: 'Увійти до портфоліо', en: 'Enter the portfolio' })

  return (
    <section className="intro">
      <title>{`${profile.name} — ${role}`}</title>
      <meta name="description" content={tr(profile.tagline)} />

      <p className="intro__numeral" ref={numeralRef} aria-hidden="true">
        I
      </p>
      <h1 className="intro__name" ref={nameRef}>
        {profile.name}
      </h1>
      <p className="intro__role" ref={roleRef}>
        {role}
      </p>

      <div className="orb-shell" ref={orbRef}>
        <div className="orb-float">
          <span className="orb-glow" aria-hidden="true" />
          <button type="button" className="orb" aria-label={enterLabel} onClick={() => startTransition()}>
            <img className="orb__img" src="/images/orb.webp" alt="" width="840" height="840" decoding="async" />
            <span className="orb__veil" aria-hidden="true" />
            <span className="orb__label">{t('home.explore')}</span>
          </button>
        </div>
      </div>
    </section>
  )
}