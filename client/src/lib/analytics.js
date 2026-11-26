import { hasAnalyticsConsent } from '@/lib/consent'

const GA_ID = String(import.meta.env.VITE_GA_MEASUREMENT_ID || '').trim()

let booted = false

function canTrack() {
  return (
    typeof window !== 'undefined' &&
    !!GA_ID &&
    !GA_ID.startsWith('G-XXXX') &&
    hasAnalyticsConsent()
  )
}

/** Load GA4 (gtag) once after cookie consent. Safe to call multiple times. */
export function initAnalytics() {
  if (!canTrack() || booted) return
  booted = true

  window.dataLayer = window.dataLayer || []
  window.gtag = function gtag() {
    window.dataLayer.push(arguments)
  }
  window.gtag('js', new Date())
  window.gtag('config', GA_ID, {
    send_page_view: false,
    anonymize_ip: true,
  })

  const script = document.createElement('script')
  script.async = true
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_ID)}`
  document.head.appendChild(script)
}

/** Send a GA4 page_view for SPA navigations. */
export function trackPageView(path, title) {
  if (!canTrack()) return
  initAnalytics()
  if (typeof window.gtag !== 'function') return
  window.gtag('event', 'page_view', {
    page_path: path || window.location.pathname + window.location.search,
    page_title: title || document.title,
    page_location: window.location.href,
  })
}

/** Optional custom event helper. */
export function trackEvent(name, params = {}) {
  if (!canTrack()) return
  initAnalytics()
  if (typeof window.gtag !== 'function') return
  window.gtag('event', name, params)
}

export function getGaMeasurementId() {
  return GA_ID && !GA_ID.startsWith('G-XXXX') ? GA_ID : ''
}
