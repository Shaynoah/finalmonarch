import React from 'react'
import { useLocation } from 'react-router-dom'
import domesticPackageForm from '../forms/Domestic-Package-Proposal-Form.pdf'
import plateGlassForm from '../forms/PLATE-GLASS-INSURANCE-PROPOSAL-FORM-1.pdf'
import { homePersonalCoverMedia } from '../data/homePersonalCoverMedia'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const DomesticPackage = () => {
  const isPlateGlassVariant = new URLSearchParams(useLocation().search).get('variant') === 'plate-glass'

  const content = isPlateGlassVariant
    ? {
        badge: 'Plate Glass',
        title: 'Plate Glass Insurance Cover',
        subtitle: 'Keeping Your Business Premises Presentable',
        description:
          'This policy covers accidental breakage of fixed plate glass on business premises arising from events such as fire, malicious damage, riots and strikes, impact from vehicles or animals, and natural events, subject to the policy terms and conditions.',
        image: businessCoverMedia.plateGlass,
        imageAlt: 'Commercial premises protected by plate glass insurance in Kenya',
        panelTitle: 'Keeping Your Business Premises Presentable',
        panelText:
          'Glass installations are an important part of many commercial spaces, from shopfronts and office partitions to display windows. Damage to these fixtures can disrupt daily business activities and require costly repairs or replacement. Plate Glass Insurance helps manage the financial impact of such incidents.',
        formHref: plateGlassForm,
      }
    : {
        badge: 'Domestic Package Insurance',
        title: 'Domestic Package Insurance',
        subtitle: 'Protection for Your Home and the People in It',
        description:
          "This policy provides a package of protection for homeowners and occupiers, covering the dwelling house, household contents and personal belongings against loss or damage caused by fire, natural catastrophes and theft. It also covers the insured's personal liability to third parties and provides compensation for domestic servants in the event of death or injury sustained in the course of their duties, subject to the policy terms and conditions.",
        image: homePersonalCoverMedia.home,
        imageAlt: 'Residential home protected by domestic package insurance in Kenya',
        panelTitle: 'Protection for Your Home and the People in It',
        panelText:
          'Your home is more than the building you live in. It holds your personal belongings and is a place where you share everyday life with others. Having a domestic package policy brings together different areas of cover under one policy, helping you manage a range of risks associated with your home.',
        formHref: domesticPackageForm,
      }

  return <ProductPageLayout {...content} />
}

export default DomesticPackage
