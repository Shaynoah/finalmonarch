import { catalogLinks, generalProductFamilies, lifeProductFamilies } from '../../data/productCatalog'
import { companyLinks } from '../../data/navigation'
import { contact } from '../../data/contact'

const resources = [
  { label: 'Get a quote', href: contact.quotationPortal, external: true, keywords: 'quote quotation buy cover price' },
  { label: 'Quote enquiry', href: '/get-a-quote', keywords: 'quote quotation enquiry form' },
  { label: 'Report a claim', href: '/report-claim', keywords: 'claim accident loss' },
  { label: 'Roadside assistance', href: '/service-providers#roadside-assistance', keywords: 'roadside tow breakdown' },
  { label: 'Service providers', href: '/service-providers', keywords: 'garage hospital panel' },
  { label: 'Forms and downloads', href: '/forms', keywords: 'form proposal download' },
  { label: 'Life insurance', href: '/life-insurance', keywords: 'life assurance family' },
  { label: 'General insurance', href: '/general-insurance', keywords: 'business commercial products' },
  { label: 'Our team', href: '/team', keywords: 'leadership management' },
]

const extras = {
  home: 'domestic house household',
  car: 'motor vehicle private',
  vehicle: 'motor private car',
  bike: 'motorcycle cycle boda',
  boda: 'motorcycle',
  business: 'general commercial industrial',
  accident: 'personal injury wiba',
  ship: 'marine cargo hull',
  cargo: 'marine',
  fire: 'industrial perils',
  worker: 'wiba injury workmen',
  employee: 'group life wiba accident',
  quote: 'quotation',
  claim: 'accident report',
}

function add(list, seen, item) {
  const key = `${item.href}|${item.label.toLowerCase()}`
  if (seen.has(key)) return
  seen.add(key)
  list.push({
    label: item.label,
    href: item.href,
    external: Boolean(item.external),
    kind: item.kind || 'Page',
    keywords: `${item.label} ${item.keywords || ''}`.toLowerCase(),
  })
}

export function searchCatalog() {
  const list = []
  const seen = new Set()

  generalProductFamilies.forEach((family) => {
    add(list, seen, { label: family.title, href: `/general-insurance#${family.id}`, kind: 'Product', keywords: 'general insurance' })
    catalogLinks([family]).forEach((item) => {
      add(list, seen, { label: item.label, href: item.link, kind: 'Product', keywords: `${family.title} ${item.section}` })
    })
  })

  lifeProductFamilies.forEach((family) => {
    add(list, seen, { label: family.title, href: `/life-insurance#${family.id}`, kind: 'Product', keywords: 'life pension' })
    catalogLinks([family]).forEach((item) => {
      add(list, seen, { label: item.label, href: item.link, kind: 'Product', keywords: `life ${family.title}` })
    })
  })

  resources.forEach((item) => add(list, seen, item))
  companyLinks.forEach((item) => add(list, seen, { label: item.label, href: item.href, kind: 'Page' }))

  return list
}

function normalize(text) {
  return String(text)
    .toLowerCase()
    .replace(/[’']/g, '')
    .replace(/[-–—]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

export function searchItems(catalog, raw) {
  const query = normalize(raw)
  if (!query) return []
  const folded = query
    .split(' ')
    .map((word) => `${word} ${extras[word] || ''}`)
    .join(' ')
  const terms = folded.split(' ').filter((term) => term.length > 1)

  return catalog
    .map((item) => {
      const haystack = normalize(`${item.label} ${item.keywords}`)
      const label = normalize(item.label)
      let score = 0
      terms.forEach((term) => {
        if (label === term) score += 8
        else if (label.startsWith(term)) score += 5
        else if (label.includes(term)) score += 3
        else if (haystack.includes(term)) score += 1
      })
      return { item, score }
    })
    .filter((entry) => entry.score > 0)
    .sort((a, b) => b.score - a.score || a.item.label.localeCompare(b.item.label))
    .slice(0, 6)
    .map((entry) => entry.item)
}
