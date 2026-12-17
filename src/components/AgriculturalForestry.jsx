import React from 'react'
import ProductPageLayout from './product/ProductPageLayout'

const agriImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776343476/agri-copy-1_jhkawf.png'

const AgriculturalForestry = () => (
  <ProductPageLayout
    badge="Agricultural and Forestry"
    title="Fortifying Your Fields, Securing Your Harvest"
    subtitle="We've got your fields covered."
    description="The objective of this Insurance policy is to indemnify for accidental loss of or damage to agricultural vehicles (e.g. tractors, combined harvesters, etc.) while being driven by the insured or other persons carrying out related legal activity with the insured's consent, and providing financial compensation for third party bodily injury or property damage."
    image={agriImage}
    imageAlt="Agricultural operations protected by forestry and farm insurance cover in Kenya"
    panelTitle="Protect Your Agricultural Operations"
    panelText="Safeguard your agricultural vehicles and equipment with comprehensive insurance coverage. From tractors to harvesters, we ensure your farming operations are protected against unexpected losses and damages."
  />
)

export default AgriculturalForestry