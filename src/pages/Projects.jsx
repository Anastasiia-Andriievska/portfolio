import { useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import Card from '../components/Card.jsx'
import CaseOverlay from '../components/CaseOverlay.jsx'
import { cases, findCase } from '../data/cases.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

// /projects і /projects/:slug. Колода завжди на місці, кейс відкривається поверх неї.
export default function Projects() {
  const { slug } = useParams()
  const navigate = useNavigate()
  const { t } = useI18n()
  const item = slug ? findCase(slug) : null

  const [shown, setShown] = useState(item ? item.slug : null) // який кейс зараз у оверлеї
  const [flipped, setFlipped] = useState(item ? item.slug : null) // яка карта перевернута (тач і відкритий кейс)
  const [deckHidden, setDeckHidden] = useState(false)
  const origin = useRef({ el: null })
  const cardEls = useRef({})
  const restoreFocus = useRef(null) // карта, на яку повертаємо фокус після закриття кейсу

  // URL змінився: відкриваємо кейс або (коли slug зник) вертаємо колоду, щоб закриття було видно
  useEffect(() => {
    if (item) setShown(item.slug)
    else setDeckHidden(false)
  }, [item])

  // Поки кейс відкритий, хедер недоступний із клавіатури, а коли кейс уже розкрився, ще й прихований
  // (щоб не просвічував крізь шар кейсу). На час закриття він знову видимий.
  useEffect(() => {
    const header = document.querySelector('.site-header')
    header?.toggleAttribute('inert', Boolean(shown))
    if (header) header.style.visibility = deckHidden ? 'hidden' : ''
    return () => {
      header?.removeAttribute('inert')
      if (header) header.style.visibility = ''
    }
  }, [shown, deckHidden])

  const onPress = useCallback(
    (c, el) => {
      const touch = window.matchMedia('(hover: none)').matches
      // Тач: перший тап перевертає карту, інший тап (по ній же) відкриває кейс.
      if (touch && flipped !== c.slug) {
        setFlipped(c.slug)
        return
      }
      origin.current = { el }
      setFlipped(c.slug)
      navigate(`/projects/${c.slug}`)
    },
    [flipped, navigate],
  )

  const close = useCallback(() => navigate('/projects'), [navigate])

  const getOrigin = useCallback(() => {
    const el = origin.current.el ?? cardEls.current[shown]
    return el ? el.getBoundingClientRect() : null
  }, [shown])

  const onClosed = useCallback(() => {
    const el = origin.current.el ?? cardEls.current[shown]
    setShown(null)
    setFlipped(null) // після закриття карта знову перевернута назад
    origin.current = { el: null }
    restoreFocus.current = el
  }, [shown])

  // Фокус повертаємо вже після того, як колода перестала бути inert
  useEffect(() => {
    if (!shown && restoreFocus.current) {
      restoreFocus.current.focus({ preventScroll: true })
      restoreFocus.current = null
    }
  }, [shown])

  if (slug && !item) return <Navigate to="/projects" replace />

  const shownItem = shown ? findCase(shown) : null

  return (
    <>
      {!shown && <title>{t('nav.projects')}</title>}
      <div className="projects" inert={Boolean(shown)} data-hidden={deckHidden || undefined}>
        <h1 className="projects__title">{t('choose')}</h1>
        <p className="projects__subtitle">{t('subtitle')}</p>
        <div className="deck">
          {cases.map((c, i) => (
            <Card
              key={c.slug}
              item={c}
              index={i}
              flipped={flipped === c.slug}
              onPress={onPress}
              cardRef={(el) => {
                cardEls.current[c.slug] = el
              }}
            />
          ))}
        </div>
        <p className="projects__hint">
          <span className="hint--mouse">{t('hint')}</span>
          <span className="hint--touch">{t('hintTouch')}</span>
        </p>
      </div>

      {shownItem && (
        <CaseOverlay
          item={shownItem}
          open={Boolean(item)}
          origin={origin.current.el ? origin.current.el.getBoundingClientRect() : null}
          getOrigin={getOrigin}
          onOpened={() => setDeckHidden(true)}
          onClosed={onClosed}
          onRequestClose={close}
        />
      )}
    </>
  )
}