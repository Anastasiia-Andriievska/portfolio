import { useRef } from 'react'
import { createPortal } from 'react-dom'
import Frame from './Frame.jsx'
import LangSwitch from './LangSwitch.jsx'
import Moons from './Moons.jsx'
import Nav from './Nav.jsx'
import { prefersReduced } from './case/useScene.js'
import { useI18n } from '../i18n/LanguageContext.jsx'

const CLOSE_MS = 220 // мс, скільки меню згасає

// Кнопка-бургер і меню на весь екран: сторінки та мови. Де вона замінює звичайну навігацію, вирішує menu.css.
// <dialog> сам тримає фокус усередині й повертає його на кнопку після закриття.
export default function BurgerMenu() {
  const { t } = useI18n()
  const ref = useRef(null)

  const close = () => {
    const el = ref.current
    if (!el?.open) return
    if (prefersReduced()) return el.close()
    el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: CLOSE_MS, easing: 'ease' }).onfinish = () => el.close()
  }

  return (
    <>
      <button type="button" className="burger" aria-haspopup="dialog" aria-label={t('menu.open')} onClick={() => ref.current.showModal()}>
        <i /><i /><i />
      </button>
      {createPortal(
        <dialog
          ref={ref}
          className="menu"
          aria-label={t('nav.label')}
          onCancel={(e) => {
            e.preventDefault()
            close()
          }}
          onKeyDown={(e) => e.key === 'Escape' && e.stopPropagation()} // Esc закриває лише меню, а не кейс під ним
        >
          <Frame />
          <Moons />
          <button type="button" className="burger burger--close" aria-label={t('menu.close')} onClick={close}>
            <i /><i />
          </button>
          <Nav onNavigate={close} />
          <LangSwitch />
        </dialog>,
        document.body,
      )}
    </>
  )
}
