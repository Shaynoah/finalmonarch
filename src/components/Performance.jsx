import React from 'react'
import bondForm from '../forms/BOND-APPLICATION-FORM.pdf'
import ProductPageLayout from './product/ProductPageLayout'

const performanceImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_auto/v1796708813/BONDS_PERFOMANCE_wfmzjk.png'

const Performance = () => (
  <ProductPageLayout
    badge="Performance Bonds"
    title="Performance Bonds"
    description="A performance bond gives clients assurance that a contractor will fulfil their contractual obligations and complete the agreed work in line with the contract terms."
    image={performanceImage}
    imageAlt="Construction contract backed by performance bond insurance in Kenya"
    panelTitle="Secure Your Contract Performance"
    panelText="Need a performance bond for an upcoming contract? Understanding the bond requirements early can help you prepare the necessary documentation and avoid delays during the contracting process."
    formHref={bondForm}
  />
)

export default Performance
