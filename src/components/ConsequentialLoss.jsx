import React from 'react'
import { useLocation } from 'react-router-dom'
import fireAndPerilsForm from '../forms/Fire-and-Perils-Proposal-form.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const ConsequentialLoss = () => {
  const isMachineryBreakdownLossVariant =
    new URLSearchParams(useLocation().search).get('variant') === 'machinery-breakdown-loss-of-profit'

  if (isMachineryBreakdownLossVariant) {
    return (
      <ProductPageLayout
        badge="Machinery Breakdown (Loss of Profit)"
        title="Protecting Profit During Machinery Downtime"
        subtitle="Cover for loss of profit or increased cost of working caused by machinery breakdown."
        description="Covers against loss of profit or increase in cost of working due to breakdown of machines."
        listTitle="Benefits"
        items={[
          'The continuing business expenses (standing charges)',
          'Protection of your net profit',
          'Salaries and wages paid to employees is covered',
          'Increase in cost of working due to machinery breakdown',
        ]}
        formHref={fireAndPerilsForm}
      />
    )
  }

  return (
    <ProductPageLayout
      badge="Business Interruption"
      title="Business Interruption – Fire Loss of Profit"
      subtitle="Managing the Financial Impact of Business Interruption"
      description="This policy covers loss of profit when business operations are interrupted due to fire or other extended perils specified in the policy schedule."
      image={businessCoverMedia.businessInterruption}
      imageAlt="Business continuity planning supported by business interruption insurance in Kenya"
      panelTitle="Managing the Financial Impact of Business Interruption"
      panelText="When a fire disrupts your business, the impact can extend beyond damage to property. Lost income and continuing overhead costs can put pressure on your finances. This cover helps cushion your business against these losses, subject to the policy terms and conditions."
      formHref={fireAndPerilsForm}
    />
  )
}

export default ConsequentialLoss
