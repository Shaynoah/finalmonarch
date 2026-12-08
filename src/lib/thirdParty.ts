type ConsentLike = {
  analytics?: boolean
  marketing?: boolean
  preferences?: boolean
} | null

/** TODO: no Google Analytics measurement ID is configured. */
export const GA_MEASUREMENT_ID = ''

/** TODO: no marketing script is configured. */
export const MARKETING_SCRIPT_SRC = ''

type Gtag = (...args: unknown[]) => void

declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: Gtag
  }
}

let defaultSet = false

export function measurementScriptSrc(measurementId: string, allowed: boolean): string | null {
  if (!allowed || !measurementId) return null
  return `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`
}

export function marketingScriptSrc(src: string, allowed: boolean): string | null {
  if (!allowed || !src) return null
  return src
}

function ensureConsentMode(): void {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  if (!window.gtag) {
    window.gtag = function gtag(...args: unknown[]) {
      window.dataLayer?.push(args)
    }
  }
  if (!defaultSet) {
    defaultSet = true
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied',
      functionality_storage: 'denied',
      security_storage: 'granted',
      wait_for_update: 500,
    })
  }
}

function syncScript(id: string, src: string | null): void {
  if (typeof document === 'undefined') return
  const existing = document.querySelector(`script[data-consent-script="${id}"]`)
  if (!src) {
    existing?.remove()
    return
  }
  if (existing) return
  const script = document.createElement('script')
  script.src = src
  script.async = true
  script.dataset.consentScript = id
  document.head.appendChild(script)
}

export function applyThirdPartyConsent(consent: ConsentLike): void {
  ensureConsentMode()
  if (typeof window === 'undefined' || !window.gtag) return
  const analytics = Boolean(consent?.analytics)
  const marketing = Boolean(consent?.marketing)
  window.gtag('consent', 'update', {
    analytics_storage: analytics ? 'granted' : 'denied',
    ad_storage: marketing ? 'granted' : 'denied',
    ad_user_data: marketing ? 'granted' : 'denied',
    ad_personalization: marketing ? 'granted' : 'denied',
    functionality_storage: consent?.preferences ? 'granted' : 'denied',
  })
  syncScript('ga4', measurementScriptSrc(GA_MEASUREMENT_ID, analytics))
  syncScript('marketing', marketingScriptSrc(MARKETING_SCRIPT_SRC, marketing))
}
