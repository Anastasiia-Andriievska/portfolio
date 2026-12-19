import { useCallback, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SpaceBackground from './SpaceBackground.jsx'
import TransitionHole from './TransitionHole.jsx'
import Header from './Header.jsx'
import BottomNav from './BottomNav.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { useTransition } from '../transition/TransitionContext.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useI18n()
  const { targets } = useTransition()
  const isIntro = pathname === '/'

  // Нова сторінка — завжди з верху
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  const setPage = useCallback(
    (el) => {
      targets.current.page = el
    },
    [targets],
  )

  // Рамка й місяці тепер частина сторінки Intro (як цифра «I»), у layout їх немає.
  return (
    <div className="shell">
      <SpaceBackground />
      <TransitionHole />
      <a href="#main" className="skip-link">
        {t('skip')}
      </a>
      {/* На Intro шапки й нижньої панелі немає (макет), на інших сторінках вони є */}
      {!isIntro && <Header />}
      <main
        id="main"
        tabIndex={-1}
        ref={setPage}
        data-path={pathname}
        className={isIntro ? 'page page--intro' : 'page'}
      >
        <Outlet />
      </main>
      {!isIntro && <BottomNav />}
    </div>
  )
}