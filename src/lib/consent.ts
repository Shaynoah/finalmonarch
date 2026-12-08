import { useEffect, useState } from 'react'
import { POLICY_VERSION } from '../data/cookies.ts'
import { applyThirdPartyConsent } from './thirdParty.ts'

export const CONSENT_COOKIE = 'monarch_consent'
export const CONSENT_MAX_AGE = 60 * 60 * 24 * 365
export const CONSENT_EVENT = 'monarch-consent-change'
export const OPEN_PREFERENCES_EVENT = 'monarch-open-preferences'

export type ConsentChoices = {
  preferences: boolean
  analytics: boolean
  marketing: boolean
  embeds: boolean
}

export type StoredConsent = ConsentChoices & {
  v: number
  date: string
}

export const blankChoices = (): ConsentChoices => ({
  preferences: false,
  analytics: false,
  marketing: false,
  embeds: false,
})

export const acceptAllChoices = (): ConsentChoices => ({
  preferences: true,
  analytics: true,
  marketing: true,
  embeds: true,
})

export function serializeConsent(record: StoredConsent): string {
  return encodeURIComponent(JSON.stringify(record))
}

export function parseConsent(raw: string | null | undefined): StoredConsent | null {
  if (!raw) return null
  try {
    const value = JSON.parse(decodeURIComponent(raw)) as Partial<StoredConsent>
    if (!value || typeof value.v !== 'number' || typeof value.date !== 'string') return null
    if (typeof value.preferences !== 'boolean') return null
    if (typeof value.analytics !== 'boolean') return null
    if (typeof value.marketing !== 'boolean') return null
    if (typeof value.embeds !== 'boolean') return null
    return {
      v: value.v,
      date: value.date,
      preferences: value.preferences,
      analytics: value.analytics,
      marketing: value.marketing,
      embeds: value.embeds,
    }
  } catch {
    return null
  }
}

export function readConsentValue(cookieString: string): string | null {
  if (!cookieString) return null
  for (const part of cookieString.split(';')) {
    const trimmed = part.trim()
    const splitAt = trimmed.indexOf('=')
    if (splitAt === -1) continue
    if (trimmed.slice(0, splitAt) === CONSENT_COOKIE) return trimmed.slice(splitAt + 1)
  }
  return null
}

export function consentCookieAttributes(hostname: string): string {
  const attrs = [`Path=/`, `SameSite=Lax`, `Max-Age=${CONSENT_MAX_AGE}`]
  const production = hostname === 'monarchinsurance.co.ke' || hostname.endsWith('.monarchinsurance.co.ke')
  if (production) attrs.push('Domain=.monarchinsurance.co.ke', 'Secure')
  return attrs.join('; ')
}

export function bannerNeeded(cookieString: string, version = POLICY_VERSION): boolean {
  const stored = parseConsent(readConsentValue(cookieString))
  return !stored || stored.v !== version
}

export function getConsent(): StoredConsent | null {
  if (typeof document === 'undefined') return null
  return parseConsent(readConsentValue(document.cookie))
}

export function setConsent(choices: ConsentChoices): StoredConsent {
  const record: StoredConsent = {
    ...choices,
    v: POLICY_VERSION,
    date: new Date().toISOString(),
  }
  if (typeof document !== 'undefined') {
    const hostname = window.location.hostname
    document.cookie = `${CONSENT_COOKIE}=${serializeConsent(record)}; ${consentCookieAttributes(hostname)}`
    applyThirdPartyConsent(record)
    window.dispatchEvent(new Event(CONSENT_EVENT))
  }
  return record
}

export function allowEmbeds(): StoredConsent {
  const current = getConsent()
  const base = current && current.v === POLICY_VERSION ? current : blankChoices()
  return setConsent({ ...base, embeds: true })
}

export function openCookieSettings(): void {
  if (typeof window === 'undefined') return
  window.dispatchEvent(new Event(OPEN_PREFERENCES_EVENT))
}

export function useConsent(): StoredConsent | null {
  const [value, setValue] = useState<StoredConsent | null>(() => getConsent())
  useEffect(() => {
    const refresh = () => setValue(getConsent())
    window.addEventListener(CONSENT_EVENT, refresh)
    return () => window.removeEventListener(CONSENT_EVENT, refresh)
  }, [])
  return value
}
