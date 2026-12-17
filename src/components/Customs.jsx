import React from 'react'
import bondForm from '../forms/BOND-APPLICATION-FORM.pdf'
import ProductPageLayout from './product/ProductPageLayout'

const custImage = 'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776343491/cust_wzewbt.png'

const Customs = () => (
  <ProductPageLayout
    badge="Customs"
    title="Securing Borders, Protecting Markets"
    subtitle="We've got your duties covered, ensuring fair trade and market integrity at every border and zone."
    description="Customs and imports bonds ensure that goods which are pending payment of duties are not smuggled into the local market without payment. Should the untaxed goods end up in the market; the insurer will meet the duty payable by the insured. Customs bonds are given for goods in transit through the country or those produced in duty free zones targeting the export markets. Import bonds are given to cover duty for goods imported into the country."
    image={custImage}
    imageAlt="Imported goods cleared under customs bond insurance in Kenya"
    panelTitle="Secure Your Customs Operations"
    panelText="Our customs and imports bonds ensure that goods pending payment of duties are not smuggled into the local market. We protect your business operations, whether goods are in transit, produced in duty-free zones, or imported into the country."
    formHref={bondForm}
  />
)

export default Customs