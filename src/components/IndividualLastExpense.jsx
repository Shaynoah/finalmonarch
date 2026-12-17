import React from 'react'
import ProductPageLayout from './product/ProductPageLayout'
import { lifeCoverMedia } from '../data/lifeCoverMedia'
import funeralCoverForm from '../forms/PROPOSAL-FORM_Funeral_Cover-Current.pdf'

const IndividualLastExpense = () => (
  <ProductPageLayout
    badge="Individual Last Expense"
    title="Individual Last Expense"
    subtitle="Immediate last-expense support for individuals and families when it matters most."
    description={[
      'Individual Last Expense cover helps meet funeral and related costs quickly, easing the financial pressure on loved ones at a difficult time.',
      'The cover is designed for individuals and families seeking straightforward last-expense protection, with clear benefits and a simple application process.',
    ]}
    image={lifeCoverMedia.individualLastExpense}
    imageAlt="Family supported by Individual Last Expense cover"
    formHref={funeralCoverForm}
    formLabel="Funeral Cover Proposal Form"
  />
)

export default IndividualLastExpense
