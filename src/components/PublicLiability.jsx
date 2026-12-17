import React from 'react'
import { useLocation } from 'react-router-dom'
import publicLiabilityForm from '../forms/Public-Liability-Proposal-Form-1.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const PublicLiability = () => {
  const isProductsLiabilityVariant =
    new URLSearchParams(useLocation().search).get('variant') === 'products-liability'

  if (isProductsLiabilityVariant) {
    return (
      <ProductPageLayout
        badge="Product Liability"
        title="Product Liability Insurance"
        subtitle="Protect Your Business Beyond the Point of Sale"
        description="This policy protects your business against claims arising from products you manufacture, sell or supply that are alleged to be defective or harmful, resulting in bodily injury, death or damage to third-party property."
        listTitle="What the Policy Covers"
        listIntro="Subject to the policy's limits, terms and conditions, the cover provides indemnity for compensation you are legally liable to pay in respect of:"
        items={[
          {
            label: 'Bodily injury or death:',
            text: 'Claims involving third parties who suffer injury or death as a result of a covered product.',
          },
          {
            label: 'Property damage:',
            text: "Damage to third-party property arising from a covered product, subject to the policy's exclusions.",
          },
          {
            label: 'Defective or harmful products:',
            text: 'Claims arising from products that are defective, harmful or fail to perform the function for which they were manufactured, designed, sold, supplied, installed, repaired, altered, treated or recommended.',
          },
        ]}
        image={businessCoverMedia.productLiability}
        imageAlt="Manufactured goods protected by product liability insurance in Kenya"
        panelTitle="Protect Your Business Beyond the Point of Sale"
        panelText="A product can carry risks even after it has reached the customer. Having the appropriate cover in place helps your business prepare for potential liability arising from the products it puts into the market."
        formHref={publicLiabilityForm}
      />
    )
  }

  return (
    <ProductPageLayout
      badge="Public Liability"
      title="Public Liability Insurance"
      subtitle="Protect Your Business from Third-Party Claims"
      description="Businesses can face legal claims when their operations or employees cause accidental injury, illness or property damage to third parties. Public Liability Insurance covers the business against legal liability arising from such incidents, subject to the policy terms."
      image={businessCoverMedia.liability}
      imageAlt="Business premises protected with public liability insurance in Kenya"
      panelTitle="Protect Your Business from Third-Party Claims"
      panelText="Whether you operate a shop, office, hotel or manufacturing facility, your business interacts with people and property every day. Public Liability cover helps address the legal and financial responsibilities that may arise from those interactions."
      formHref={publicLiabilityForm}
    />
  )
}

export default PublicLiability
