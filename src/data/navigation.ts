export type NavLinkItem = {
  href: string
  label: string
  strong?: boolean
  note?: string
}

export type NavGroup = {
  title: string
  href?: string
  items: NavLinkItem[]
}

export type NavSection = {
  id: string
  label: string
  /** Optional overview CTA shown above / beside groups. */
  overview?: NavLinkItem
  groups: NavGroup[]
  /** Pathnames that mark this section as the current one. */
  active: string[]
}

export const companyLinks: NavLinkItem[] = [
  { href: '/about', label: 'About Us' },
  { href: '/careers', label: 'Careers' },
  { href: '/blog', label: 'News & Insights' },
  { href: '/faqs', label: 'FAQs' },
  { href: '/contact', label: 'Contact Us' },
]

export const agentPortalLabel = 'Agent Portal'

export const mainNav: NavSection[] = [
  {
    id: 'general',
    label: 'General Insurance',
    overview: {
      href: '/general-insurance',
      label: 'Browse All General Insurance',
      strong: true,
    },
    groups: [
      {
        title: 'Motor Insurance',
        href: '/general-insurance#motor-insurance',
        items: [
          { href: '/motor-vehicle', label: 'Motor Private Car' },
          { href: '/commercial-vehicle', label: 'Motor Commercial Vehicle' },
          { href: '/chauffeur-driven-psv', label: 'Motor PSV (Chauffeur Driven)' },
          { href: '/motor-cycle', label: 'Motorcycle' },
        ],
      },
      {
        title: 'Bonds',
        href: '/general-insurance#bonds',
        items: [
          { href: '/tender', label: 'Bid and Tender Bonds' },
          { href: '/performance', label: 'Performance Bonds' },
          { href: '/immigration-security', label: 'Immigration Bonds' },
          { href: '/immigration-security?variant=nea-bonds', label: 'NEA Bonds' },
        ],
      },
      {
        title: 'Business Cover',
        href: '/general-insurance#business-cover',
        items: [
          { href: '/professional-indemnity', label: 'Professional Indemnity' },
          { href: '/fire-and-perils', label: 'Fire & Allied Perils' },
          { href: '/work-injury?variant=wiba', label: 'WIBA' },
          { href: '/marine-cargo', label: 'Marine Cargo' },
          {
            href: '/general-insurance#business-cover',
            label: 'All Business Covers',
            strong: true,
          },
        ],
      },
      {
        title: 'Home & Personal',
        href: '/general-insurance#home-personal',
        items: [
          { href: '/domestic-package', label: 'Home (Domestic Package)' },
          { href: '/personal-accident', label: 'Personal Accident' },
          { href: '/valuables-all-risks', label: 'Phones, Laptops & Valuables' },
          { href: '/golfers-insurance', label: "Golfers' Cover" },
        ],
      },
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
      '/commercial-vehicle',
      '/erection-all-risks',
      '/personal-accident',
      '/valuables-all-risks',
      '/group-personal-accident',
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
  },
  {
    id: 'life',
    label: 'Life & Pensions',
    overview: {
      href: '/life-insurance',
      label: 'Browse All Life & Pensions',
      strong: true,
    },
    groups: [
      {
        title: 'Loan & Mortgage',
        href: '/life-insurance#loan-mortgage',
        items: [
          { href: '/group-credit-life', label: 'Group Credit Assurance' },
          { href: '/group-mortgage-protection', label: 'Group Mortgage Protection' },
        ],
      },
      {
        title: 'Life Protection',
        href: '/life-insurance#life-protection',
        items: [
          { href: '/group-life', label: 'Group Life Assurance' },
          { href: '/group-life-insurance', label: 'Group Last Expense' },
          { href: '/individual-last-expense', label: 'Individual Last Expense' },
        ],
      },
      {
        title: 'Pensions & Savings',
        href: '/life-insurance#pensions-savings',
        items: [{ href: '/individual-pension', label: 'Individual Pension Plan' }],
      },
    ],
    active: [
      '/life-insurance',
      '/group-life',
      '/group-life-insurance',
      '/group-mortgage-protection',
      '/group-credit-life',
      '/individual-last-expense',
      '/individual-pension',
    ],
  },
]

/** Flat link list for search, sitemap helpers, and active-path checks. */
export const sectionLinks = (section: NavSection): NavLinkItem[] => {
  const links = section.groups.flatMap((group) => group.items)
  if (section.overview) links.unshift(section.overview)
  return links
}

export const isCurrentPath = (href: string, pathname: string, hash: string) => {
  const [path, queryAndHash] = href.split('?')
  const [cleanPath, fragmentFromHref] = path.split('#')
  const fragment = fragmentFromHref || queryAndHash?.split('#')[1]
  const pathOnly = cleanPath

  if (pathOnly === '/blog' && (pathname === '/blog' || pathname.startsWith('/blog/'))) return true
  if (pathname !== pathOnly) return false
  if (fragment) return hash === `#${fragment}`
  if (pathOnly === '/service-providers') return hash !== '#roadside-assistance'
  return true
}

export const sectionIsCurrent = (section: NavSection, pathname: string) =>
  section.active.includes(pathname)
