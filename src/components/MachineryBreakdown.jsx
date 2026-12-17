import React from 'react'
import machineryBreakdownForm from '../forms/MACHINERY-BREAKDOWN-PROPOSAL-FORM-1.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const mach2Image = businessCoverMedia.machineryBreakdown

const MachineryBreakdown = () => (
  <ProductPageLayout
    title="Your go-to accident insurance for machinery"
    subtitle="Whether it's sudden or unforeseen, we've got your machinery covered, making financial risks more manageable"
    description={[
      'Machinery Breakdown insurance is an accident Insurance cover for Machinery, which provides cover against unforeseen and sudden physical loss or damage to the Insured machinery.',
      'Majority of losses in machines are usually very costly and cover for machinery makes the financial risks involved to become more manageable.',
    ]}
    image={mach2Image}
    imageAlt="Industrial machinery protected by machinery breakdown insurance in Kenya"
    panelTitle="Protect Your Machinery"
    panelText="Safeguard your machinery against unforeseen and sudden physical loss or damage with comprehensive breakdown insurance. Our coverage makes costly machinery losses more manageable, providing you with financial protection and peace of mind."
    formHref={machineryBreakdownForm}
  />
)

export default MachineryBreakdown