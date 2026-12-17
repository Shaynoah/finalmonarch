import React from 'react'
import ProductPageLayout from './product/ProductPageLayout'

const lifeImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1776404840/Gemini_Generated_Image_mxelhimxelhimxel_av64l3.png'

const GroupLife = () => (
  <ProductPageLayout
    title="Comprehensive Employee Protection"
    subtitle="Group Life Assurance providing financial security for your workforce and their families"
    description={[
      "We provides Group Life Assurance as a core employee benefit solution for institutions and organizations seeking to offer meaningful financial protection to their workforce. This policy ensures that in the unfortunate event of an employee's death, permanent disability, or diagnosis of a critical illness, the employee's nominated dependents receive financial support in the form of a lump sum or structured income.",
      'The cover operates on a 24-hour basis and is valid worldwide, offering continuous protection both within and outside the workplace. Benefit structures are flexible and can be aligned to organizational policies, either as a flat benefit amount or as a multiple of the employee\'s annual salary—commonly up to five times the gross salary.',
      'To further enhance employee protection, the policy can be extended to include additional benefits such as accidental death, critical illness, permanent disability, funeral cash benefit, and cover for spouses. Eligibility for this cover extends to employees up to 65 years of age, making it a valuable component of any organization\'s staff welfare and retention strategy.',
    ]}
    image={lifeImage}
    imageAlt="Employees protected under group life insurance in Kenya"
    panelTitle="Protect Your Most Valuable Asset: Your People"
    panelText="Our Group Life Assurance provides comprehensive financial protection for your employees and their families. With 24-hour worldwide coverage, flexible benefit structures, and optional extensions, it's an essential component of any organization's employee benefits package, ensuring peace of mind and demonstrating your commitment to your workforce."
  />
)

export default GroupLife