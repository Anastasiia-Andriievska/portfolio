import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import SpaceBackground from './SpaceBackground.jsx'
import Header from './Header.jsx'
import BottomNav from './BottomNav.jsx'
import { useI18n } from '../i18n/LanguageContext.jsx'

export default function Layout() {
  const { pathname } = useLocation()
  const { t } = useI18n()

  // Нова сторінка — завжди з верху
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <SpaceBackground />
      <a href="#main" className="skip-link">
        {t('skip')}
      </a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Outlet />
      </main>
      <BottomNav />
    </>
  )
}