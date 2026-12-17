import React from 'react'
import contractorsAllRisksForm from '../forms/CONTRACTORS-ALL-RISKS-INSURANCE-PROPOSAL-FORM.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const contractorsImage = businessCoverMedia.contractorsAllRisks

const ContractorsAllRisks = () => (
  <ProductPageLayout
    title="Elevate your construction journey"
    subtitle="From contract works to construction machinery, we shield your project comprehensively."
    description="Provides cover against loss arising out of the erection and installation of machinery plant and steel structures, including physical damage to the contract works, equipment and machinery, and liability for third party bodily injury or property damage arising out of these operations."
    image={contractorsImage}
    imageAlt="Construction site protected by contractors all risks insurance in Kenya"
    panelTitle="Protect Your Contract Works"
    panelText="Safeguard contract works, plant and equipment with engineering cover built for construction projects, including third-party liability arising from site operations."
    formHref={contractorsAllRisksForm}
  />
)

export default ContractorsAllRisks