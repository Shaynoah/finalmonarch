import React from 'react'
import burglaryForm from '../forms/Burglary-Proposal-Form.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const Burglary = () => (
  <ProductPageLayout
    badge="Burglary Insurance"
    title="Burglary Insurance"
    subtitle="Protecting the Assets Your Business Depends On"
    description="This policy covers loss of or damage to property following forcible or violent entry into or exit from business premises. Insured assets may include office equipment, furniture, fixtures and fittings, and stock in trade, subject to the policy terms and conditions."
    image={businessCoverMedia.burglary}
    imageAlt="Business premises protected by burglary insurance in Kenya"
    panelTitle="Protecting the Assets Your Business Depends On"
    panelText="Replacing stolen or damaged business assets can be costly and disrupt daily operations. Burglary Insurance helps your business manage the financial impact of such losses."
    formHref={burglaryForm}
  />
)

export default Burglary
