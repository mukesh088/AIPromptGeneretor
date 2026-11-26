const KEY = 'findmyprompt-cookie-consent'

/** @returns {'accepted' | 'rejected' | null} */
export function getCookieConsent() {
  try {
    const v = localStorage.getItem(KEY)
    if (v === 'accepted' || v === 'rejected') return v
  } catch {
    /* ignore */
  }
  return null
}

export function setCookieConsent(value) {
  try {
    localStorage.setItem(KEY, value)
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent('fmp-consent', { detail: value }))
}

export function hasAnalyticsConsent() {
  return getCookieConsent() === 'accepted'
}
