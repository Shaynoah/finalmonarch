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
    label: 'Life & pensions',
    overview: {
      href: '/life-insurance',
      label: 'Browse all life & pensions',
      strong: true,
    },
    groups: [
      {
        title: 'Loan & mortgage',
        href: '/life-insurance#loan-mortgage',
        items: [
          { href: '/group-credit-life', label: 'Group credit assurance' },
          { href: '/group-mortgage-protection', label: 'Group mortgage protection' },
        ],
      },
      {
        title: 'Life protection',
        href: '/life-insurance#life-protection',
        items: [
          { href: '/group-life', label: 'Group life assurance' },
          { href: '/group-life-insurance', label: 'Group last expense' },
          { href: '/individual-last-expense', label: 'Individual last expense' },
        ],
      },
      {
        title: 'Pensions & savings',
        href: '/life-insurance#pensions-savings',
        items: [{ href: '/individual-pension', label: 'Individual pension plan' }],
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
  {
    id: 'general',
    label: 'General insurance',
    overview: {
      href: '/general-insurance',
      label: 'Browse all general insurance',
      strong: true,
    },
    groups: [
      {
        title: 'Motor insurance',
        href: '/general-insurance#motor-insurance',
        items: [
          { href: '/motor-vehicle', label: 'Private car' },
          { href: '/commercial-vehicle', label: 'Commercial vehicle' },
          { href: '/chauffeur-driven-psv', label: 'PSV (chauffeur driven)' },
          { href: '/motor-cycle', label: 'Motorcycle' },
        ],
      },
      {
        title: 'Bonds',
        href: '/general-insurance#bonds',
        items: [
          { href: '/tender', label: 'Bid & tender bonds' },
          { href: '/performance', label: 'Performance bonds' },
          { href: '/immigration-security', label: 'Immigration bonds' },
          { href: '/immigration-security?variant=nea-bonds', label: 'NEA bonds' },
        ],
      },
      {
        title: 'Business cover',
        href: '/general-insurance#business-cover',
        items: [
          { href: '/professional-indemnity', label: 'Professional indemnity' },
          { href: '/fire-and-perils', label: 'Fire & allied perils' },
          { href: '/work-injury?variant=wiba', label: 'WIBA' },
          { href: '/marine-cargo', label: 'Marine cargo' },
          {
            href: '/general-insurance#business-cover',
            label: 'All business covers',
            strong: true,
          },
        ],
      },
      {
        title: 'Home & personal',
        href: '/general-insurance#home-personal',
        items: [
          { href: '/domestic-package', label: 'Home (domestic package)' },
          { href: '/personal-accident', label: 'Personal accident' },
          { href: '/valuables-all-risks', label: 'Phones, laptops & valuables' },
          { href: '/golfers-insurance', label: "Golfers' cover" },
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
