import React from 'react'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const ErectionAllRisks = () => (
  <ProductPageLayout
    badge="Erection All Risks"
    title="Erection All Risks"
    subtitle="Protect installation and erection works from site loss through to commissioning."
    description={[
      'Erection All Risks insurance covers loss or damage arising from the erection and installation of machinery, plant and steel structures.',
      'The cover typically includes physical damage to the contract works, equipment and machinery, as well as liability for third-party bodily injury or property damage connected with the erection operations.',
    ]}
    image={businessCoverMedia.erectionAllRisks}
    imageAlt="Erection and installation works protected by erection all risks insurance in Kenya"
    panelTitle="Protect Your Installation Project"
    panelText="Safeguard erection and installation works with engineering cover built for plant, machinery and structural assembly — including third-party liability arising from site operations."
  />
)

export default ErectionAllRisks
