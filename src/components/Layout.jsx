import { useCallback, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SpaceBackground from './SpaceBackground.jsx'
import TransitionHole from './TransitionHole.jsx'
import Frame from './Frame.jsx'
import Header from './Header.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'
import { useTransition } from '../transition/TransitionContext.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useI18n()
  const { targets } = useTransition()
  const isIntro = pathname === '/'

  // Нова сторінка (не кейс, він усередині Projects) — завжди з верху
  const section = pathname.split('/')[1] || ''
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [section])

  const setPage = useCallback(
    (el) => {
      targets.current.page = el
    },
    [targets],
  )

  // SpaceBackground змонтований один раз. На Intro рамка й місяці лежать усередині самої сторінки
  // (див. Intro.jsx). На інших сторінках рамка, хедер і навігація стоять усередині <main>,
  // тому з'являються разом зі сторінкою після переходу, а не раніше.
  return (
    <div className="shell">
      <SpaceBackground />
      <TransitionHole />
      <a href="#main" className="skip-link">
        {t('skip')}
      </a>
      <main id="main" tabIndex={-1} ref={setPage} data-path={pathname} className={isIntro ? 'page page--intro' : 'page'}>
        {!isIntro && (
          <>
            <div className="frame-layer">
              <Frame />
            </div>
            <Header />
          </>
        )}
        <Outlet />
      </main>
    </div>
  )
}