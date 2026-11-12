import { headOffice } from './contact'

const mainPhone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

export type NavLinkItem = {
  href: string
  label: string
  strong?: boolean
}

export type NavShortcut = {
  kind: 'quote' | 'call'
  title: string
  text: string
  label: string
}

export type NavSection = {
  id: string
  label: string
  links: NavLinkItem[]
  /** Pathnames that mark this section as the current one. */
  active: string[]
  shortcut: NavShortcut
}

export const companyLinks: NavLinkItem[] = [
  { href: '/about', label: 'About us' },
  { href: '/careers', label: 'Careers' },
  { href: '/blog', label: 'Blog' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/contact', label: 'Contact us' },
]

export const agentPortalLabel = 'New Agent Portal'

export const mainNav: NavSection[] = [
  {
    id: 'life',
    label: 'Life insurance',
    links: [
      { href: '/life-insurance', label: 'Life insurance products', strong: true },
      { href: '/group-life', label: 'Group life' },
    ],
    active: [
      '/life-insurance',
      '/group-life',
      '/group-life-insurance',
      '/group-mortgage-protection',
      '/group-credit-life',
      '/group-personal-accident',
    ],
    shortcut: {
      kind: 'quote',
      title: 'Get a quotation online',
      text: 'Compare life cover for you and your family.',
      label: 'Get a quote',
    },
  },
  {
    id: 'general',
    label: 'General insurance',
    links: [
      { href: '/motor-vehicle', label: 'Private motor' },
      { href: '/motor-cycle', label: 'Motorcycle' },
      { href: '/marine-cargo', label: 'Marine' },
      { href: '/consequential-loss', label: 'Fire loss of profit' },
      { href: '/electronic-equipment', label: 'Electronic equipment' },
      { href: '/general-insurance', label: 'All general insurance', strong: true },
    ],
    active: [
      '/general-insurance',
      '/motor-vehicle',
      '/motor-cycle',
      '/marine-cargo',
      '/marine-hull',
      '/goods-in-transit',
      '/consequential-loss',
      '/fire-and-perils',
      '/industrial',
      '/electronic-equipment',
      '/machinery-breakdown',
      '/contractors-all-risks',
      '/contractors-plant-machinery',
      '/golfers-insurance',
      '/domestic-package',
      '/burglary',
      '/customs',
      '/immigration-security',
      '/performance',
      '/surety-undertaking',
      '/tender',
      '/comesa-yellow-card',
      '/carriers',
      '/professional-indemnity',
      '/public-liability',
      '/work-injury',
      '/institutional-fleet',
      '/chauffeur-driven-psv',
      '/general-cartage',
    ],
    shortcut: {
      kind: 'quote',
      title: 'Get a motor quote online',
      text: 'Cover for your car, motorcycle, home or business.',
      label: 'Get a quote',
    },
  },
  {
    id: 'claims',
    label: 'Claims and assistance',
    links: [
      { href: '/report-claim', label: 'Report a claim', strong: true },
      { href: '/service-providers#roadside-assistance', label: 'Roadside assistance' },
      { href: '/service-providers', label: 'Service providers' },
      { href: '/forms', label: 'Forms and downloads' },
    ],
    active: ['/report-claim', '/service-providers', '/forms'],
    shortcut: {
      kind: 'call',
      title: 'Had an accident?',
      text: 'Call us and we’ll guide you through your claim.',
      label: `Call ${mainPhone.display}`,
    },
  },
]

export const isCurrentPath = (href: string, pathname: string, hash: string) => {
  const [path, fragment] = href.split('#')
  if (path === '/blog' && (pathname === '/blog' || pathname.startsWith('/blog/'))) return true
  if (pathname !== path) return false
  if (fragment) return hash === `#${fragment}`
  if (path === '/service-providers') return hash !== '#roadside-assistance'
  return true
}

export const sectionIsCurrent = (section: NavSection, pathname: string) =>
  section.active.includes(pathname)
