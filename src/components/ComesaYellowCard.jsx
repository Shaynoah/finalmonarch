import React from 'react'
import bondForm from '../forms/BOND-APPLICATION-FORM.pdf'
import ProductPageLayout from './product/ProductPageLayout'

const ComesaYellowCard = () => (
  <ProductPageLayout
    badge="COMESA YELLOW CARD INSURANCE"
    title="Seamless Cross-Border Motor Insurance"
    subtitle="Regional third-party motor insurance for seamless travel across COMESA member states"
    description="This is a regional third-party motor insurance policy that provides cross-border cover within participating COMESA countries. It protects motorists against third-party liabilities such as bodily injury or property damage while traveling across member states. The policy simplifies compliance by eliminating the need for separate insurance policies in each country, ensuring seamless regional mobility for commercial and private vehicles."
    formHref={bondForm}
  />
)

export default ComesaYellowCard