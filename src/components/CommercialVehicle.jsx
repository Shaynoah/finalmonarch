import React from 'react'
import { motorCoverMedia } from '../data/motorCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const commercialImage = motorCoverMedia.commercial

const CommercialVehicle = () => (
  <ProductPageLayout
    badge="Motor Commercial Vehicle Insurance"
    title="Cover Built for Business on the Road"
    subtitle="Protect commercial vehicles used for trade, haulage and delivery operations"
    description={[
      'Commercial vehicle insurance covers accidental loss or damage to vehicles registered and used for business, including standard accessories, and provides liability cover to third parties arising from their use.',
      'Cover options can be arranged as Third Party Only or Comprehensive, depending on how the vehicle is used and the level of protection your business needs.',
    ]}
    image={commercialImage}
    imageAlt="Commercial vehicles covered by motor insurance in Kenya"
    panelTitle="Keep Your Fleet Moving"
    panelText="From light commercials to heavier business vehicles, get motor cover that supports day-to-day operations and protects against accident, theft, fire and third-party liability."
  />
)

export default CommercialVehicle