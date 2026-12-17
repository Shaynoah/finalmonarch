export const generalProductFamilies = [
  {
    id: 'motor-insurance',
    title: 'Motor Insurance',
    sections: [
      {
        title: '',
        items: [
          { label: 'Motor Private Car Insurance', link: '/motor-vehicle' },
          { label: 'Motor Commercial Vehicle Insurance', link: '/commercial-vehicle' },
          { label: 'Motor PSV Insurance (Chauffeur Driven)', link: '/chauffeur-driven-psv' },
          { label: 'Motorcycle Insurance', link: '/motor-cycle' },
        ],
      },
    ],
  },
  {
    id: 'bonds',
    title: 'Bonds',
    sections: [
      {
        title: '',
        items: [
          { label: 'Bid and Tender Bonds', link: '/tender' },
          { label: 'Performance Bonds', link: '/performance' },
          { label: 'Immigration Bonds', link: '/immigration-security' },
          { label: 'NEA Bonds', link: '/immigration-security?variant=nea-bonds' },
        ],
      },
    ],
  },
  {
    id: 'business-cover',
    title: 'Business Cover',
    sections: [
      {
        title: 'Liability insurance',
        items: [
          { label: 'Professional Indemnity', link: '/professional-indemnity' },
          { label: 'Public Liability', link: '/public-liability' },
          { label: 'Product Liability', link: '/public-liability?variant=products-liability' },
          { label: 'Directors & Officers', link: '/professional-indemnity?variant=directors-officers-liability' },
          { label: "Carriers' Legal Liability", link: '/carriers' },
        ],
      },
      {
        title: 'Property & premises',
        items: [
          { label: 'Fire & Allied Perils', link: '/fire-and-perils' },
          { label: 'Industrial All Risks', link: '/industrial' },
          { label: 'Business Interruption – Fire Loss of Profit', link: '/consequential-loss' },
          { label: 'Plate Glass', link: '/domestic-package?variant=plate-glass' },
          { label: 'Political Violence Insurance', link: '/fire-and-perils?variant=political-violence-terrorism' },
        ],
      },
      {
        title: 'Theft & money',
        items: [
          { label: 'Burglary Insurance', link: '/burglary' },
          { label: 'Cash in Transit Insurance', link: '/goods-in-transit?variant=cash-in-transit-money' },
          { label: 'Fidelity Guarantee Insurance', link: '/surety-undertaking' },
        ],
      },
      {
        title: 'Engineering, machinery & equipment',
        items: [
          { label: "Contractor's all risk", link: '/contractors-all-risks' },
          { label: 'Erection all risk', link: '/erection-all-risks' },
          { label: "Contractors' plant & machinery", link: '/contractors-plant-machinery' },
          { label: 'Machinery breakdown', link: '/machinery-breakdown' },
          { label: 'Electronic equipment', link: '/electronic-equipment' },
        ],
      },
      {
        title: 'Work injury & accident',
        items: [
          { label: 'WIBA Insurance', link: '/work-injury?variant=wiba' },
          { label: 'WIBA Plus', link: '/work-injury?variant=wiba-plus' },
          { label: "Employer's Liability Insurance", link: '/work-injury' },
          { label: 'Group Personal Accident', link: '/group-personal-accident' },
        ],
      },
      {
        title: 'Goods & shipping',
        items: [
          { label: 'Marine Cargo Insurance', link: '/marine-cargo' },
          { label: 'Goods in Transit Insurance', link: '/goods-in-transit' },
          { label: 'Marine Hull Insurance', link: '/marine-hull' },
        ],
      },
    ],
  },
  {
    id: 'home-personal',
    title: 'Home & Personal Cover',
    sections: [
      {
        title: '',
        items: [
          { label: 'Domestic Package Insurance', link: '/domestic-package' },
          { label: 'Personal Accident Insurance', link: '/personal-accident' },
          { label: 'Student Personal Accident Insurance', link: '/group-personal-accident?variant=student' },
          { label: 'Personal All Risks - Phones, Laptops & Valuables', link: '/valuables-all-risks' },
          { label: 'Golfers Insurance', link: '/golfers-insurance' },
        ],
      },
    ],
  },
]

export const lifeProductFamilies = [
  {
    id: 'loan-mortgage',
    title: 'Loan & Mortgage Protection',
    sections: [
      {
        title: '',
        items: [
          { label: 'Group Credit Assurance', link: '/group-credit-life' },
          { label: 'Group Mortgage Protection', link: '/group-mortgage-protection' },
        ],
      },
    ],
  },
  {
    id: 'life-protection',
    title: 'Life Protection Covers',
    sections: [
      {
        title: '',
        items: [
          { label: 'Group Life Assurance', link: '/group-life' },
          { label: 'Group Last Expense', link: '/group-life-insurance' },
          { label: 'Individual Last Expense', link: '/individual-last-expense' },
        ],
      },
    ],
  },
  {
    id: 'pensions-savings',
    title: 'Pensions & Savings',
    sections: [
      {
        title: '',
        items: [
          { label: 'Individual Pension Plan', link: '/individual-pension' },
        ],
      },
    ],
  },
]

export function catalogLinks(families) {
  return families.flatMap((family) =>
    family.sections.flatMap((section) =>
      section.items.map((item) => ({
        label: item.label,
        link: item.link,
        family: family.title,
        section: section.title,
      })),
    ),
  )
}
