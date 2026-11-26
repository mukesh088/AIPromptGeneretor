import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { getCookieConsent, setCookieConsent } from '@/lib/consent'
import { initAnalytics, trackPageView } from '@/lib/analytics'
import { brand } from '@/lib/brand'

export function CookieConsent() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    setVisible(getCookieConsent() == null)
  }, [])

  const choose = (value) => {
    setCookieConsent(value)
    setVisible(false)
    if (value === 'accepted') {
      initAnalytics()
      trackPageView(window.location.pathname + window.location.search, document.title)
    }
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label="Cookie consent"
      className="fixed inset-x-0 bottom-0 z-[80] border-t border-[var(--border)] bg-[var(--surface)] p-4 shadow-lg md:bottom-4 md:left-4 md:right-auto md:max-w-md md:rounded-[var(--radius-card)] md:border"
    >
      <p className="font-display text-sm font-semibold">{brand.name} uses cookies</p>
      <p className="mt-1 text-xs leading-relaxed text-[var(--muted)]">
        We use essential cookies to run the site and optional analytics cookies (Google Analytics)
        to understand traffic. See our{' '}
        <Link className="text-[var(--accent)] underline" to="/privacy">
          Privacy Policy
        </Link>{' '}
        and{' '}
        <Link className="text-[var(--accent)] underline" to="/cookies">
          Cookie Policy
        </Link>
        .
      </p>
      <div className="mt-3 flex flex-wrap gap-2">
        <Button size="sm" variant="gradient" onClick={() => choose('accepted')}>
          Accept analytics
        </Button>
        <Button size="sm" variant="secondary" onClick={() => choose('rejected')}>
          Essential only
        </Button>
      </div>
    </div>
  )
}
