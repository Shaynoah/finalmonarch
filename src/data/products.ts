export type ProductIcon = 'car' | 'motorcycle' | 'heart' | 'flame' | 'document'

export type Product = {
  id: string
  name: string
  tag: string
  icon: ProductIcon
  href: string
  description: string
}

/** Product ids the blog can point at. Descriptions are the existing one-line cover copy. */
export const products: Record<string, Product> = {
  'private-motor': {
    id: 'private-motor',
    name: 'Private motor',
    tag: 'Motor',
    icon: 'car',
    href: '/motor-vehicle',
    description:
      'This policy covers accidental loss or damage to motor vehicles including the standard accessories.',
  },
  motorcycle: {
    id: 'motorcycle',
    name: 'Motorcycle',
    tag: 'Motorcycle',
    icon: 'motorcycle',
    href: '/motor-cycle',
    description:
      'The Monarch Insurance offers an insurance policy for motorcycles including commercial motorcycles popularly known as Boda-boda.',
  },
  'life-insurance': {
    id: 'life-insurance',
    name: 'Life insurance',
    tag: 'Life',
    icon: 'heart',
    href: '/life-insurance',
    description:
      'The Monarch Insurance Company offers a comprehensive range of life assurance products designed to meet diverse customer needs.',
  },
  'fire-loss-of-profit': {
    id: 'fire-loss-of-profit',
    name: 'Fire loss of profit',
    tag: 'Fire',
    icon: 'flame',
    href: '/consequential-loss',
    description:
      'Covers loss of profit upon business interruption due to fire or other extended perils covered under the policy schedule.',
  },
}

export const productIds = Object.keys(products)
