import React from 'react'
import { useLocation } from 'react-router-dom'
import fireAndPerilsForm from '../forms/Fire-and-Perils-Proposal-form.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const FireAndPerils = () => {
  const isPoliticalViolenceVariant =
    new URLSearchParams(useLocation().search).get('variant') === 'political-violence-terrorism'

  const content = isPoliticalViolenceVariant
    ? {
        badge: 'Political Violence Insurance',
        title: 'Political Violence Insurance',
        subtitle: 'Protecting Your Business Against Unrest',
        description:
          'This policy covers physical loss of or damage to buildings and contents belonging to the insured arising from events such as terrorism, sabotage, riots, strikes, civil commotion, looting, malicious damage, mutiny, coups, war or civil war, subject to the policy terms and conditions.',
        panelTitle: 'Protecting Your Business Against Unrest',
        panelText:
          'Events involving political or civil unrest can have serious consequences for business premises and the assets within them. Having appropriate cover in place helps businesses manage the financial impact of physical damage arising from these events.',
        imageAlt: 'Business premises protected by political violence insurance in Kenya',
      }
    : {
        badge: 'Fire & Allied Perils',
        title: 'Fire & Allied Perils',
        subtitle: 'More Than Just Protecting Your Property',
        description:
          "This policy covers your property against loss or damage caused by fire and other insured perils, subject to the policy's terms and conditions.",
        panelTitle: 'More Than Just Protecting Your Property',
        panelText:
          'The effects of a fire can extend beyond the physical damage to your premises. If your business operations are disrupted, lost profits and wages paid during the interruption can add to the financial strain. This cover provides compensation for these losses, as specified in the policy.',
        imageAlt: 'Commercial building protected by fire and perils insurance in Kenya',
      }

  return (
    <ProductPageLayout
      {...content}
      image={
        isPoliticalViolenceVariant
          ? businessCoverMedia.politicalViolence
          : businessCoverMedia.fireAlliedPerils
      }
      formHref={fireAndPerilsForm}
    />
  )
}

export default FireAndPerils
