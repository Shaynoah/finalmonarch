import React from 'react'
import bondForm from '../forms/BOND-APPLICATION-FORM.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const SuretyUndertaking = () => (
  <ProductPageLayout
    badge="Fidelity Guarantee Insurance"
    title="Fidelity Guarantee Insurance"
    subtitle="Protecting Your Business from Internal Risks"
    description="This policy protects employers against financial losses arising from dishonest acts committed by employees in the course of their employment. It covers loss of money, stock or other property resulting from:"
    items={[
      {
        label: 'Dishonesty:',
        text: 'Losses arising from dishonest acts by employees.',
      },
      {
        label: 'Fraud:',
        text: 'Financial losses resulting from fraudulent acts by employees.',
      },
      {
        label: 'Loss of property:',
        text: 'Loss of business property attributable to employee dishonesty.',
      },
    ]}
    image={businessCoverMedia.fidelityGuarantee}
    imageAlt="Employer protected by fidelity guarantee insurance in Kenya"
    panelTitle="Protecting Your Business from Internal Risks"
    panelText="Trust is essential in any working relationship, but businesses also need safeguards against financial losses caused by employee misconduct. Fidelity Guarantee Insurance provides an additional layer of financial protection against such risks."
    formHref={bondForm}
  />
)

export default SuretyUndertaking
