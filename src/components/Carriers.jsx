import React from 'react'
import carriersForm from '../forms/Carriers-Legal-Liability-Proposal-Form-_Monarch.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const Carriers = () => (
  <ProductPageLayout
    badge="Carriers' Legal Liability"
    title="Safeguarding Your Shipments Every Mile of the Way"
    subtitle="Moving goods for others comes with responsibilities. Make sure your business is prepared for the risks that can arise while goods are in transit."
    introHeading="Carriers Liability Insurance"
    description="This policy covers the insured's legal liability for accidental loss of or damage to goods in their custody or control while in transit by road, rail or other specified means. Cover applies during the period of insurance and within the territorial limits stated in the policy schedule."
    image={businessCoverMedia.carriersLiability}
    imageAlt="Cargo carrier operations protected by carriers liability insurance in Kenya"
    panelTitle="Confidence in Every Delivery"
    panelText="From collection to delivery, your clients trust you with their goods. Having appropriate liability cover in place is one way to manage the risks that come with that responsibility."
    formHref={carriersForm}
  />
)

export default Carriers
