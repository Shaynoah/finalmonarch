import React from 'react'
import { homePersonalCoverMedia } from '../data/homePersonalCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const ValuablesAllRisks = () => (
  <ProductPageLayout
    badge="Personal All Risks Insurance"
    title="Personal All Risks Insurance - Phones, Laptops & Valuables"
    subtitle="Cover That Moves With You"
    description="This policy covers personal belongings such as phones, laptops and other valuables against accidental loss, theft and damage, whether at home, at work or while on the move, subject to the policy terms and conditions."
    image={homePersonalCoverMedia.personalBelongings}
    imageAlt="Phones, laptops and personal belongings covered by valuables insurance in Kenya"
    panelTitle="Cover That Moves With You"
    panelText="Your personal belongings go wherever daily life takes you. From your commute to the workplace and beyond, having cover that extends beyond the home helps you manage the financial impact of unexpected incidents involving the items you rely on."
  />
)

export default ValuablesAllRisks
