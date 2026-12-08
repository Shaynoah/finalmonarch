export const generalProductFamilies = [
  {
    id: 'motor-insurance',
    title: 'Motor Insurance',
    sections: [
      {
        title: '',
        items: [
          { label: 'Private car insurance', link: '/motor-vehicle' },
          { label: 'Commercial vehicle insurance', link: '/commercial-vehicle' },
          { label: 'PSV insurance (chauffeur driven)', link: '/chauffeur-driven-psv' },
          { label: 'Motorcycle insurance', link: '/motor-cycle' },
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
          { label: 'Bid & tender bonds', link: '/tender' },
          { label: 'Performance bonds', link: '/performance' },
          { label: 'Immigration bonds', link: '/immigration-security' },
          { label: 'NEA bonds', link: '/immigration-security?variant=nea-bonds' },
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
          { label: 'Professional indemnity', link: '/professional-indemnity' },
          { label: 'Public liability', link: '/public-liability' },
          { label: 'Products liability', link: '/public-liability?variant=products-liability' },
          { label: 'Directors & officers', link: '/professional-indemnity?variant=directors-officers-liability' },
          { label: "Carriers' legal liability", link: '/carriers' },
        ],
      },
      {
        title: 'Property & premises',
        items: [
          { label: 'Fire & allied perils', link: '/fire-and-perils' },
          { label: 'Industrial all risk', link: '/industrial' },
          { label: 'Business interruption (fire loss of profit)', link: '/consequential-loss' },
          { label: 'Plate glass', link: '/domestic-package?variant=plate-glass' },
          { label: 'Political violence & terrorism', link: '/fire-and-perils?variant=political-violence-terrorism' },
        ],
      },
      {
        title: 'Theft & money',
        items: [
          { label: 'Burglary', link: '/burglary' },
          { label: 'Cash in transit', link: '/goods-in-transit?variant=cash-in-transit-money' },
          { label: 'Fidelity guarantee', link: '/surety-undertaking' },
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
          { label: 'WIBA', link: '/work-injury?variant=wiba' },
          { label: 'WIBA Plus', link: '/work-injury?variant=wiba-plus' },
          { label: "Employer's liability", link: '/work-injury' },
          { label: 'Group personal accident', link: '/group-personal-accident' },
        ],
      },
      {
        title: 'Goods & shipping',
        items: [
          { label: 'Marine cargo', link: '/marine-cargo' },
          { label: 'Goods in transit', link: '/goods-in-transit' },
          { label: 'Marine hull', link: '/marine-hull' },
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
          { label: 'Home insurance (domestic package)', link: '/domestic-package' },
          { label: 'Individual personal accident', link: '/personal-accident' },
          { label: 'Student personal accident', link: '/group-personal-accident?variant=student' },
          { label: 'Phones, laptops & valuables', link: '/valuables-all-risks' },
          { label: "Golfers' cover", link: '/golfers-insurance' },
        ],
      },
    ],
  },
]

export const lifeProductFamilies = [
  {
    id: 'loan-mortgage',
    title: 'Loan & mortgage protection',
    sections: [
      {
        title: '',
        items: [
          { label: 'Group credit assurance', link: '/group-credit-life' },
          { label: 'Group mortgage protection', link: '/group-mortgage-protection' },
        ],
      },
    ],
  },
  {
    id: 'life-protection',
    title: 'Life protection covers',
    sections: [
      {
        title: '',
        items: [
          { label: 'Group life assurance', link: '/group-life' },
          { label: 'Group last expense', link: '/group-life-insurance' },
          { label: 'Individual last expense', link: '/individual-last-expense' },
        ],
      },
    ],
  },
  {
    id: 'pensions-savings',
    title: 'Pensions & savings',
    sections: [
      {
        title: '',
        items: [
          { label: 'Individual pension plan', link: '/individual-pension' },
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
