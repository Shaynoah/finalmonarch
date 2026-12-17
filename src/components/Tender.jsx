import React from 'react'
import bondForm from '../forms/BOND-APPLICATION-FORM.pdf'
import ProductPageLayout from './product/ProductPageLayout'

const tenderImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_auto/v1796708816/BONDS_TENDERS_lqtll2.png'

const Tender = () => (
  <ProductPageLayout
    badge="Bid and Tender Bonds"
    title="Bid and Tender Bonds"
    description="Bid or tender bonds provide assurance to the procuring organization that a successful bidder will honor their tender commitment. If the bidder fails to take up the offer, the bond can cover the cost of a new tendering process, subject to its terms."
    image={tenderImage}
    imageAlt="Tender documents supported by tender bond insurance in Kenya"
    panelTitle="Secure Your Tender Bids"
    panelText="Have the necessary bond in place as you pursue tender opportunities and demonstrate your readiness to take on new work."
    formHref={bondForm}
  />
)

export default Tender
