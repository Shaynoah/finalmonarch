import React from 'react'
import { lifeCoverMedia } from '../data/lifeCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const GroupMortgageProtection = () => (
  <ProductPageLayout
    title="Securing Mortgage Loans, Protecting Families"
    subtitle="Comprehensive protection for mortgage loans ensuring property remains with families"
    description={[
      "This policy is structured to secure mortgage loans by providing cover for the outstanding balance in the event of the borrower's death or total permanent disability during the term of the loan. Group Mortgage Protection provides peace of mind to both borrowers and lenders by ensuring that the property remains with the family without additional financial burden. It is a key product for mortgage lenders, housing cooperatives, and property developers seeking to reduce credit risk and offer value-added protection to clients.",
      'Provides protection to mortgage lenders for long-term property loans, renewable annually for ages 18-75. Offers high premium values due to substantial loan amounts with annual premium adjustment opportunities.',
    ]}
    image={lifeCoverMedia.groupMortgageProtection}
    imageAlt="Family home protected by group mortgage protection insurance in Kenya"
  />
)

export default GroupMortgageProtection