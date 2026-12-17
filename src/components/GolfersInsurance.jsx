import React from 'react'
import { homePersonalCoverMedia } from '../data/homePersonalCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const GolfersInsurance = () => (
  <ProductPageLayout
    badge="Golfers Insurance"
    title="Golfers Insurance"
    subtitle="Cover for Your Game and Your Gear"
    description="This policy is designed for golf enthusiasts, covering accidental loss of or damage to golf equipment, including clubs, bags and accessories. It also provides personal accident cover for injuries sustained while playing, third-party liability for accidental injury or damage caused to others, and reimbursement of celebratory expenses following a hole-in-one, subject to the policy terms and conditions."
    image={homePersonalCoverMedia.golf}
    imageAlt="Golfer on course covered by golfers insurance in Kenya"
    panelTitle="Cover for Your Game and Your Gear"
    panelText="Whether you're heading to the course for a casual round or a tournament, your golf equipment goes with you. This policy helps protect the gear you rely on while bringing together additional cover for personal accidents, third-party liability and the celebratory costs of a hole-in-one."
  />
)

export default GolfersInsurance
