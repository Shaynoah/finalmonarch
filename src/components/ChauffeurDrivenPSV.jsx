import React from 'react'
import { motorCoverMedia } from '../data/motorCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const psvImage = motorCoverMedia.psv

const ChauffeurDrivenPSV = () => (
  <ProductPageLayout
    badge="Motor PSV Insurance (Chauffeur Driven)"
    title="Professional Passenger Service Vehicle Protection"
    subtitle="Comprehensive coverage for chauffeur-driven passenger service vehicles"
    description={[
      'This policy is specifically designed for chauffeur-driven Passenger Service Vehicles (PSV) used for hire and reward. It provides comprehensive coverage for accidental loss or damage to the vehicle, including standard accessories, and covers liabilities to third parties and passengers arising out of the use of the vehicle.',
      'This coverage is essential for businesses operating passenger service vehicles with professional drivers, ensuring protection for both the vehicle and passengers while maintaining compliance with regulatory requirements.',
    ]}
    image={psvImage}
    imageAlt="Chauffeur-driven passenger vehicle insured for PSV operations in Kenya"
    panelTitle="Secure Your Passenger Service Operations"
    panelText="Our chauffeur-driven PSV insurance provides comprehensive protection for your passenger service vehicles and passengers. Get the coverage you need to operate with confidence and peace of mind."
  />
)

export default ChauffeurDrivenPSV