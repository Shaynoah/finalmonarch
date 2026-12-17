import React from 'react'
import electronicEquipmentForm from '../forms/Electronic-Equipment-Proposal-Form.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const electronicImage = businessCoverMedia.electronicEquipment

const ElectronicEquipment = () => (
  <ProductPageLayout
    title="All-Risk Resilience for Your Electronics"
    subtitle="We've got your back against sudden and unforeseen losses, ensuring your electronic equipment stays resilient and ready for the future"
    description='Electronic equipment insurance is "accident" on an all risk basis, covering sudden and unforeseen losses which physically affect the equipment insured.'
    image={electronicImage}
    imageAlt="Business electronic equipment protected by insurance coverage in Kenya"
    panelTitle="Protect Your Electronic Assets"
    panelText="Ensure your electronic equipment is protected against sudden and unforeseen losses with comprehensive all-risk coverage. Our insurance provides resilience for your valuable electronics, keeping them ready for the future."
    formHref={electronicEquipmentForm}
  />
)

export default ElectronicEquipment