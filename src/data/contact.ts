import { getOpenStatus } from '../lib/openStatus'

/**
 * Single source for The Monarch Insurance contact details.
 *
 * TODO: whatsappReplyTime — no typical reply time was provided.
 * TODO: emailReplyTime — no email reply time was provided.
 * TODO: privacyPolicyUrl — no privacy policy URL was confirmed. The consent link stays hidden.
 */

export const COMPANY_NAME = 'The Monarch Insurance Company'
export const SITE_URL = 'https://www.monarchinsurance.co.ke'

export type PhoneNumber = {
  e164: string
  display: string
  tel: string
  main?: boolean
}

export type Branch = {
  id: string
  city: string
  name: string
  addressLines: string[]
  postalLine?: string
  phones: PhoneNumber[]
  mapQuery: string
  mapLabel: string
  postalAddress: {
    '@type': 'PostalAddress'
    streetAddress: string
    addressLocality: string
    addressCountry: 'KE'
    postOfficeBoxNumber?: string
  }
}

const phone = (localDigits: string, main = false): PhoneNumber => {
  const national = localDigits.replace(/\D/g, '')
  const subscriber = national.replace(/^0/, '')
  return {
    e164: `+254${subscriber}`,
    display: national.replace(/(\d{4})(\d{3})(\d{3})/, '$1 $2 $3'),
    tel: `tel:+254${subscriber}`,
    ...(main ? { main: true } : {}),
  }
}

export const contact = {
  email: 'info@monarchinsurance.co.ke',
  /** Product enquiries and quote requests */
  requestsEmail: 'requests@monarchinsurance.co.ke',
  /** Same line already linked from the site: https://wa.me/254738669931 */
  whatsappE164: '+254738669931',
  whatsappDisplay: '0738 669 931',
  /** TODO: WhatsApp typical reply time */
  whatsappReplyTime: '',
  /** TODO: Email reply time */
  emailReplyTime: '',
  /** TODO: Privacy policy URL */
  privacyPolicyUrl: '',
  claimsRoute: '/report-claim',
  quotationPortal: 'https://quotations.monarchinsurance.co.ke',
  agentPortal: 'https://agent.monarchinsurance.co.ke',
  bimaBot: 'https://bima.monarchinsurance.co.ke/',
  whatsappGreeting: 'Hello The Monarch Insurance, I would like some help.',
  hoursLabel: 'Monday – Friday: 8:00 AM – 5:00 PM, Saturday: 9:00 AM – 1:00 PM',
  officeHours: [
    { days: 'Monday – Friday', time: '8:00 AM – 5:00 PM' },
    { days: 'Saturday', time: '9:00 AM – 1:00 PM' },
  ],
  hoursNote: 'Committed to serving you 24/7. Reach out to us anytime, our team is happy to assist.',
  hours: {
    1: [8 * 60, 17 * 60],
    2: [8 * 60, 17 * 60],
    3: [8 * 60, 17 * 60],
    4: [8 * 60, 17 * 60],
    5: [8 * 60, 17 * 60],
    6: [9 * 60, 13 * 60],
  } as Record<number, [number, number]>,
}

export const branches: Branch[] = [
  {
    id: 'nairobi',
    city: 'Nairobi',
    name: 'Head office',
    addressLines: ['Chester House, 1st Floor', 'Koinange Street', 'Nairobi'],
    postalLine: 'P.O. Box 44003-00100 Nairobi GPO',
    phones: [
      phone('0724635700', true),
      phone('0705426931'),
      phone('0738669931'),
      phone('0102981480'),
    ],
    mapQuery: 'Chester House, Koinange Street, Nairobi',
    mapLabel: 'Chester House',
    postalAddress: {
      '@type': 'PostalAddress',
      streetAddress: 'Chester House, 1st Floor, Koinange Street',
      postOfficeBoxNumber: '44003-00100',
      addressLocality: 'Nairobi',
      addressCountry: 'KE',
    },
  },
  {
    id: 'mombasa',
    city: 'Mombasa',
    name: 'Mombasa branch',
    addressLines: ['Shazmeer Building, 2nd Floor', 'Mombasa'],
    phones: [phone('0785320626', true)],
    mapQuery: 'Shazmeer Building, Mombasa',
    mapLabel: 'Shazmeer Building',
    postalAddress: {
      '@type': 'PostalAddress',
      streetAddress: 'Shazmeer Building, 2nd Floor',
      addressLocality: 'Mombasa',
      addressCountry: 'KE',
    },
  },
]

export const headOffice = branches[0]

export const getOfficeStatus = (date = new Date()) => getOpenStatus(contact.hours, date)

export const whatsAppLink = () => {
  if (!contact.whatsappE164) return ''
  const digits = contact.whatsappE164.replace(/\D/g, '')
  return `https://wa.me/${digits}?text=${encodeURIComponent(contact.whatsappGreeting)}`
}

export const normalizeKenyanMobile = (value: string) => {
  const compact = String(value || '').replace(/[\s-]/g, '')
  const match = compact.match(/^(?:\+254|254|0)(7\d{8}|1\d{8})$/)
  return match ? `+254${match[1]}` : ''
}

export const directionsUrl = (query: string) =>
  `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(query)}`

export const mapsSearchUrl = (query: string) =>
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`

export const mapEmbedUrl = (query: string) =>
  `https://maps.google.com/maps?q=${encodeURIComponent(query)}&z=16&output=embed`

const openingHours = [
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
    opens: '08:00',
    closes: '17:00',
  },
  {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: 'Saturday',
    opens: '09:00',
    closes: '13:00',
  },
]

const branchSchema = (branch: Branch) => ({
  '@type': 'InsuranceAgency',
  name: `${COMPANY_NAME} — ${branch.name}`,
  url: `${SITE_URL}/contact#branches`,
  telephone: branch.phones.map((entry) => entry.e164),
  email: contact.email,
  address: branch.postalAddress,
  openingHoursSpecification: openingHours,
})

export const buildContactSchema = () => ({
  '@context': 'https://schema.org',
  ...branchSchema(headOffice),
  name: COMPANY_NAME,
  url: `${SITE_URL}/contact`,
  department: branches.slice(1).map(branchSchema),
})

export type ContactPayload = {
  name: string
  email: string
  phone: string
  subject: string
  message: string
  captchaToken?: string
}

export async function submitContact(payload: ContactPayload) {
  const endpoint = import.meta.env.VITE_CONTACT_API_URL || '/api/contact'
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })
  const body = await res.json().catch(() => ({}))
  if (!res.ok) {
    throw new Error(body.error || 'The message could not be sent. Please try again, or call us.')
  }
  return body
}
