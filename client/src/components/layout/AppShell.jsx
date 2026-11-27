import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Header } from './Header'
import { BottomNav } from './BottomNav'
import { Footer } from './Footer'
import { ToastHost } from '@/components/ui/Toast'
import { CookieConsent } from '@/components/seo/CookieConsent'
import { ScrollToTop } from '@/components/ui/ScrollToTop'
import { initAnalytics, trackPageView } from '@/lib/analytics'
import { hasAnalyticsConsent } from '@/lib/consent'

export function AppShell() {
  const location = useLocation()
  const { pathname } = location
  const hideChrome = pathname.startsWith('/admin')

  useEffect(() => {
    if (hasAnalyticsConsent()) initAnalytics()
  }, [])

  useEffect(() => {
    if (hasAnalyticsConsent()) {
      trackPageView(pathname + location.search, document.title)
    }
  }, [pathname, location.search])

  return (
    <div className="min-h-dvh bg-[var(--bg)] text-[var(--fg)]">
      {!hideChrome && <Header />}
      <main className={hideChrome ? 'min-h-dvh' : 'page-pad-bottom mx-auto min-h-[60dvh] max-w-[1440px]'}>
        <Outlet />
      </main>
      {!hideChrome && <Footer />}
      {!hideChrome && <BottomNav />}
      {!hideChrome && <ScrollToTop />}
      {!hideChrome && <CookieConsent />}
      <ToastHost />
    </div>
  )
}
