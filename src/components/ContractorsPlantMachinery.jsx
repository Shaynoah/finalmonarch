import React from 'react'
import contractorsAllRisksForm from '../forms/CONTRACTORS-ALL-RISKS-INSURANCE-PROPOSAL-FORM.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const contractsImage = businessCoverMedia.contractorsPlantMachinery

const ContractorsPlantMachinery = () => (
  <ProductPageLayout
    title="Elevate your construction journey"
    subtitle="Safeguard your assets with us - where resilience meets reliability"
    description="This insurance provides comprehensive and adequate protection against unforeseen loss or damage in respect to the contract works, construction plant and equipment and or construction machinery as well as against third party liability in respect to property damage or bodily injury arising in connection with the execution of the contract."
    image={contractsImage}
    imageAlt="Construction machinery covered by contractors plant and machinery insurance in Kenya"
    panelTitle="Protect Your Construction Equipment"
    panelText="Safeguard your construction plant, equipment, and machinery with comprehensive insurance coverage. Our policy provides protection against unforeseen loss or damage, ensuring your construction operations remain resilient and reliable."
    formHref={contractorsAllRisksForm}
  />
)

export default ContractorsPlantMachinery