import { useEffect, useRef } from 'react'
import Frame from '../components/Frame.jsx'
import LangSwitch from '../components/LangSwitch.jsx'
import Moons from '../components/Moons.jsx'
import { profile } from '../data/profile.js'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { useTransition } from '../transition/TransitionContext.jsx'

export default function Intro() {
  const { t, tr } = useI18n()
  const { targets, startTransition } = useTransition()
  const frameRef = useRef(null)
  const moonsRef = useRef(null)
  const langRef = useRef(null)
  const numeralRef = useRef(null)
  const nameRef = useRef(null)
  const roleRef = useRef(null)
  const orbRef = useRef(null)

  // Реєструємо елементи для переходу:
  //   items: втягуються в кулю (порядок = черга втягування)
  //   fades: просто плавно згасають
  useEffect(() => {
    const T = targets.current
    T.orb = orbRef.current
    T.items = [nameRef.current, roleRef.current]
    T.fades = [numeralRef.current, moonsRef.current, langRef.current, frameRef.current]
    return () => {
      T.orb = null
      T.items = []
      T.fades = []
    }
  }, [targets])

  const role = tr({ uk: 'Продуктова дизайнерка', en: 'Product Designer', ko: '프로덕트 디자이너' })
  const enterLabel = tr({ uk: 'Увійти до портфоліо', en: 'Enter the portfolio', ko: '포트폴리오로 들어가기' })

  return (
    <section className="intro">
      <title>{`${tr(profile.name)} — ${role}`}</title>
      <meta name="description" content={tr(profile.tagline)} />

      {/* Рамка й місяці належать цій сторінці, як і цифра «I» */}
      <div className="intro-stage">
        <Frame ref={frameRef} />
        <Moons ref={moonsRef} />
        <div className="intro__lang" ref={langRef}>
          <LangSwitch />
        </div>
      </div>

      <p className="intro__numeral" ref={numeralRef} aria-hidden="true">
        I
      </p>
      <h1 className="intro__name" ref={nameRef}>
        {tr(profile.name)}
      </h1>
      <p className="intro__role" ref={roleRef}>
        {role}
      </p>

      <div className="orb-shell" ref={orbRef}>
        <div className="orb-float">
          <span className="orb-glow" aria-hidden="true" />
          <button type="button" className="orb" aria-label={enterLabel} onClick={() => startTransition()}>
            <img className="orb__img" src="/images/orb.webp" alt="" width="840" height="840" decoding="async" />
            <span className="orb__label">{t('home.explore')}</span>
          </button>
        </div>
      </div>
    </section>
  )
}