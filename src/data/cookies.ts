export const POLICY_VERSION = 1

export type CookieCategory = 'necessary' | 'preferences' | 'analytics' | 'marketing' | 'embeds'

export type SiteCookie = {
  name: string
  provider: string
  purpose: string
  category: CookieCategory
  duration: string
}

export const CATEGORY_COPY: Record<CookieCategory, { label: string; detail: string }> = {
  necessary: {
    label: 'Strictly necessary',
    detail: 'Required to remember this choice and to protect forms from spam.',
  },
  preferences: {
    label: 'Preferences',
    detail: 'Remembers optional settings you choose on this site. None are in use today.',
  },
  analytics: {
    label: 'Analytics',
    detail: 'Helps us understand how the site is used. No analytics script is loaded today.',
  },
  marketing: {
    label: 'Marketing',
    detail: 'Used for advertising. No marketing script is loaded today.',
  },
  embeds: {
    label: 'Maps',
    detail: 'Allows the Google map on the contact page.',
  },
}

/**
 * Confirmed cookies are ones this site sets itself.
 * TODO rows are third parties whose cookie names and lifetimes have not been confirmed.
 */
export const SITE_COOKIES: SiteCookie[] = [
  {
    name: 'monarch_consent',
    provider: 'The Monarch Insurance',
    purpose: 'Stores the cookie choices you make on this site.',
    category: 'necessary',
    duration: '12 months',
  },
  {
    name: 'TODO',
    provider: 'Google Maps',
    purpose: 'The contact page can embed a Google map. Google may set cookies when that map loads. The cookie names are not confirmed.',
    category: 'embeds',
    duration: 'TODO',
  },
  {
    name: 'TODO',
    provider: 'Cloudflare Turnstile',
    purpose: 'Used on the quote, claim, and contact forms when a site key is configured, to reduce spam. The cookie names are not confirmed.',
    category: 'necessary',
    duration: 'TODO',
  },
  {
    name: 'TODO',
    provider: 'Cloudinary',
    purpose: 'Photographs and the logo are loaded from Cloudinary. Whether those requests set a cookie is not confirmed.',
    category: 'necessary',
    duration: 'TODO',
  },
  {
    name: 'TODO',
    provider: 'Google Fonts',
    purpose: 'The SN Pro typeface is loaded from Google Fonts. Whether that request sets a cookie is not confirmed.',
    category: 'necessary',
    duration: 'TODO',
  },
]

export const THIRD_PARTIES = [
  { name: 'Google', href: 'https://policies.google.com/privacy', detail: 'Maps and fonts.' },
  { name: 'Cloudflare', href: 'https://www.cloudflare.com/privacypolicy/', detail: 'Form spam check (Turnstile), when configured.' },
  { name: 'Cloudinary', href: 'https://cloudinary.com/privacy', detail: 'Photographs and the logo.' },
]
