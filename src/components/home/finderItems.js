import { contact } from '../../data/contact'
import { searchCatalog, searchItems } from './searchCatalog'

/** Curated shortcuts. hrefs point at real site pages. */
export const finderItems = [
  { title: 'Motor claim form', category: 'Claim form', keywords: 'car vehicle accident download forms', href: '/forms' },
  { title: 'Report a claim online', category: 'Claims', keywords: 'accident loss damage new claim', href: '/report-claim' },
  { title: 'Track my claim', category: 'Claims', keywords: 'status progress claim', href: '/report-claim' },
  { title: 'Pay premium with M-Pesa', category: 'Payments', keywords: 'mpesa m-pesa paybill pay premium pay with', href: '/contact' },
  { title: 'Renew motor insurance', category: 'Motor', keywords: 'car vehicle renewal renew', href: '/motor-vehicle' },
  { title: 'Education plan', category: 'Life insurance', keywords: 'school fees children education', href: '/life-insurance' },
  { title: 'Last expense cover', category: 'Life insurance', keywords: 'funeral burial last expense', href: '/group-life-insurance' },
  { title: 'Group life cover', category: 'Life insurance', keywords: 'employees staff sacco group life', href: '/group-life' },
  { title: 'Pension and retirement', category: 'Life insurance', keywords: 'retire savings pension', href: '/life-insurance#pensions-savings' },
  { title: 'Home insurance', category: 'General insurance', keywords: 'house domestic contents package', href: '/domestic-package' },
  { title: 'Work injury (WIBA) cover', category: 'General insurance', keywords: 'employees wiba injury work', href: '/work-injury?variant=wiba' },
  { title: 'Find a branch', category: 'Contact', keywords: 'office location near me branch', href: '/contact' },
  { title: 'Find an agent', category: 'Contact', keywords: 'broker adviser advisor agent', href: contact.agentPortal },
  { title: 'New Agent Portal', category: 'Agents', keywords: 'login portal agent', href: contact.agentPortal },
  { title: 'Frequently asked questions', category: 'Help', keywords: 'faq faqs questions', href: '/faqs' },
  { title: 'Careers at Monarch', category: 'Company', keywords: 'jobs vacancies careers', href: '/careers' },
  { title: 'Get a quote', category: 'Services', keywords: 'quotation buy cover price', href: contact.quotationPortal },
]

/** Quick shortcuts under the homepage finder. */
export const coverShortcuts = [
  { id: 'private', label: 'Motor Private', href: '/motor-vehicle' },
  { id: 'life', label: 'Life & Pensions', href: '/life-insurance' },
  { id: 'home', label: 'Home & Personal Cover', href: '/domestic-package' },
  { id: 'bonds', label: 'Bonds', href: '/general-insurance#bonds' },
  { id: 'contact', label: 'Contact Us', href: '/contact' },
  { id: 'bimabot', label: 'Bima Bot', href: contact.bimaBot, external: true },
]

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

function wordsFrom(query) {
  return normalize(query).split(' ').filter((word) => word.length > 1)
}

function matchesAll(haystack, words) {
  const text = normalize(haystack)
  return words.every((word) => text.includes(word))
}

export function matchFinderItems(query) {
  const words = wordsFrom(query)
  if (!words.length) return []

  const seen = new Set()
  const results = []

  const push = (item) => {
    const key = `${item.href}|${item.title.toLowerCase()}`
    if (seen.has(key)) return
    seen.add(key)
    results.push(item)
  }

  finderItems.forEach((item) => {
    if (matchesAll(`${item.title} ${item.category} ${item.keywords}`, words)) {
      push({
        title: item.title,
        category: item.category,
        href: item.href,
        external: item.href.startsWith('http'),
      })
    }
  })

  searchItems(searchCatalog(), query).forEach((item) => {
    push({
      title: item.label,
      category: item.kind || 'Page',
      href: item.href,
      external: Boolean(item.external),
    })
  })

  return results.slice(0, 6)
}
