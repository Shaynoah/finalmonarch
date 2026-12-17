import React from 'react'
import { useLocation } from 'react-router-dom'
import professionalIndemnityForm from '../forms/PROFESSIONAL-INDEMNITY-PROPOSAL-FORM-.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const ProfessionalIndemnity = () => {
  const isDirectorsOfficersVariant =
    new URLSearchParams(useLocation().search).get('variant') === 'directors-officers-liability'

  if (isDirectorsOfficersVariant) {
    return (
      <ProductPageLayout
        badge="Directors and Officers Liability"
        title="Directors and Officers Liability Cover"
        subtitle="Support for Those Leading Your Business"
        description="This policy protects directors and officers against claims arising from alleged wrongful acts committed in their capacity as directors or officers. It covers claims made against them during the period of insurance, subject to the policy's terms and conditions."
        image={businessCoverMedia.directorsOfficers}
        imageAlt="Business leaders protected by directors and officers liability insurance"
        panelTitle="Support for Those Leading Your Business"
        panelText="Directors and officers make decisions that carry significant responsibility. This cover helps address the personal liability risks that may arise from the decisions and actions they take while carrying out their duties."
        formHref={professionalIndemnityForm}
      />
    )
  }

  return (
    <ProductPageLayout
      badge="Professional Indemnity"
      title="Professional Indemnity Insurance"
      subtitle="Protect Your Professional Practice"
      description="This policy covers professionals against legal liability arising from negligence, errors or omissions in the delivery of their professional services, including failure to provide those services."
      listTitle="Cover is available for, among others:"
      items={[
        'Lawyers',
        'Trustees (Liability)',
        'Medical professionals, including general practitioners, nurses, dentists and physiotherapists.',
      ]}
      image={businessCoverMedia.professionalIndemnity}
      imageAlt="Professionals discussing liability protection under professional indemnity insurance"
      panelTitle="Protect Your Professional Practice"
      panelText="Professional decisions carry responsibility. Whether you advise clients, manage assets or provide medical care, professional indemnity cover can help you manage the financial implications of claims arising from your professional work."
      formHref={professionalIndemnityForm}
    />
  )
}

export default ProfessionalIndemnity
