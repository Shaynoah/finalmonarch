import React from 'react'
import industrialForm from '../forms/INDUSTRIAL-ALL-RISKS-PROPOSAL-FORM.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const Industrial = () => (
  <ProductPageLayout
    badge="Industrial All Risks Insurance"
    title="Industrial All Risks Insurance"
    subtitle="Multiple Risks, One Policy"
    description="This policy provides cover for insured property against loss or damage from any cause not specifically excluded under the policy. It incorporates Fire and Allied Perils, Burglary, Accidental Damage and Business Interruption."
    image={businessCoverMedia.industrialAllRisks}
    imageAlt="Industrial facility protected by industrial all risks insurance in Kenya"
    panelTitle="Multiple Risks, One Policy"
    panelText="For businesses managing substantial stocks and property, arranging cover against different risks can be complex. Industrial All Risks Insurance brings several areas of protection together under one policy, offering a consolidated insurance solution for corporate clients."
    formHref={industrialForm}
  />
)

export default Industrial
