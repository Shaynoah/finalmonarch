import React from 'react'
import ProductPageLayout from './product/ProductPageLayout'

const cartageImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776343488/cartage2-copy-0_p5onxn.png'

const GeneralCartage = () => (
  <ProductPageLayout
    badge="General Cartage"
    title="Every haul is a promise of protection"
    subtitle="We've got your general cartage covered"
    description="This policy applies to a type of vehicle that is used for the carriage of goods for others on hire and/or reward."
    image={cartageImage}
    imageAlt="Freight truck covered by general cartage insurance in Kenya"
    panelTitle="Secure Your Haulage Operations"
    panelText="Protect your commercial vehicle operations with comprehensive general cartage insurance. We ensure your goods transportation business is covered against risks, giving you peace of mind on every journey."
  />
)

export default GeneralCartage