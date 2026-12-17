import React from 'react'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const MarineHull = () => (
  <ProductPageLayout
    badge="Marine Hull Insurance"
    title="Marine Hull Insurance"
    subtitle="Protecting Your Maritime Investment"
    description="This policy covers physical loss of or damage to vessels, boats and other watercraft arising from marine perils such as collision, grounding, fire, theft and natural disasters. It also covers third-party liability arising from the operation of the insured vessel, subject to the policy terms and conditions."
    image={businessCoverMedia.marineHull}
    imageAlt="Commercial vessel protected by marine hull insurance in Kenya"
    panelTitle="Protecting Your Maritime Investment"
    panelText="Vessels are valuable assets that play an important role in commercial and other maritime activities. Having appropriate insurance in place helps manage the financial implications of damage to your vessel and liability arising from its operation."
  />
)

export default MarineHull
