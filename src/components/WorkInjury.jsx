import React from 'react'
import { useLocation } from 'react-router-dom'
import workInjuryForm from '../forms/WIBA-PROPOSAL-FORM.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const WorkInjury = () => {
  const variant = new URLSearchParams(useLocation().search).get('variant')

  if (variant === 'wiba') {
    return (
      <ProductPageLayout
        badge="WIBA Insurance"
        title="WIBA Insurance"
        subtitle="Meeting Your Workplace Responsibilities"
        description="This policy covers employees of the insured against accidental bodily injury, disablement or death sustained while on duty and carrying out the insured's business or any project undertaken by the insured."
        listTitle="Benefits include:"
        items={[
          {
            label: 'Medical expenses:',
            text: 'Cover up to the limits specified in the policy schedule.',
          },
          {
            label: 'Funeral expenses:',
            text: 'Cover up to the limits specified in the policy schedule.',
          },
          {
            label: 'Death or permanent total disablement:',
            text: 'Compensation based on earnings for up to 96 months.',
          },
          {
            label: 'Temporary total disablement:',
            text: 'Compensation based on earnings for up to 52 weeks.',
          },
          {
            label: 'Occupational diseases:',
            text: 'Cover up to the limit specified in the policy schedule.',
          },
        ]}
        image={businessCoverMedia.wiba}
        imageAlt="Employees protected by work injury benefits insurance in Kenya"
        panelTitle="Meeting Your Workplace Responsibilities"
        panelText="Work-related injuries and illnesses can have a significant impact on employees and their families. WIBA cover helps provide financial support when employees suffer injuries, disablement or death in the course of their work."
        formHref={workInjuryForm}
      />
    )
  }

  if (variant === 'wiba-plus') {
    return (
      <ProductPageLayout
        badge="WIBA Plus"
        title="WIBA Plus"
        subtitle="Cover Beyond the Workplace"
        description="WIBA Plus combines Work Injury Benefits Act (WIBA) cover with Group Personal Accident (GPA) insurance, providing employers with a single solution for employee insurance."
        listTitle="The cover includes:"
        items={[
          {
            label: 'During working hours:',
            text: 'WIBA covers accidental injuries, occupational diseases and death arising in the course of employment.',
          },
          {
            label: 'Outside working hours:',
            text: 'GPA extends cover to accidental injuries and death beyond the workplace.',
          },
          {
            label: '24-hour protection:',
            text: 'GPA cover applies worldwide, providing protection beyond normal working hours.',
          },
          {
            label: 'Medical expenses:',
            text: 'Under the GPA section, medical expenses are limited to bodily injuries, subject to the policy terms and limits.',
          },
        ]}
        image={businessCoverMedia.wibaPlus}
        imageAlt="Employees protected by WIBA Plus insurance in Kenya"
        panelTitle="Cover Beyond the Workplace"
        panelText="Employees face accidental risks both at work and outside working hours. WIBA Plus brings workplace and personal accident cover together, giving employers a broader insurance arrangement for their workforce."
        formHref={workInjuryForm}
      />
    )
  }

  return (
    <ProductPageLayout
      badge="Employer's Liability Insurance"
      title="Employer's Liability Insurance"
      subtitle="Supporting Employees When It Matters"
      description="This policy provides compensation for death, injury or sickness sustained by an employee directly arising out of and in the course of employment. It falls under Workmen's Compensation Legislation and provides for death benefits, lost wages for injured employees and the cost of medical care."
      image={businessCoverMedia.employersLiability}
      imageAlt="Employees protected by employer's liability insurance in Kenya"
      panelTitle="Supporting Employees When It Matters"
      panelText="An employee's injury or illness can affect their ability to work and provide for their family. Employer's Liability cover helps address the financial responsibilities that may arise when employees suffer harm in the course of their employment."
      formHref={workInjuryForm}
    />
  )
}

export default WorkInjury
