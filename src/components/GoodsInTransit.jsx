import React from 'react'
import { useLocation } from 'react-router-dom'
import goodsInTransitForm from '../forms/Goods-In-Transit-Proposal-Form.pdf'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const GoodsInTransit = () => {
  const isCashInTransitVariant =
    new URLSearchParams(useLocation().search).get('variant') === 'cash-in-transit-money'

  if (isCashInTransitVariant) {
    return (
      <ProductPageLayout
        badge="Cash in Transit Insurance"
        title="Cash in Transit Insurance"
        subtitle="Keeping Your Business Funds Secure"
        description="This policy covers loss of money through robbery or theft in the following circumstances:"
        items={[
          {
            label: 'In transit:',
            text: 'While being transported between your business premises and the bank.',
          },
          {
            label: 'During business hours:',
            text: 'Money held within your business premises.',
          },
          {
            label: 'Outside business hours:',
            text: 'Money kept in locked safes or strong rooms.',
          },
          {
            label: "In an employee's custody:",
            text: 'Money held by an authorized employee.',
          },
          {
            label: 'Safes and strong rooms:',
            text: 'Loss of or damage to insured safes and strong rooms during theft or attempted theft.',
          },
        ]}
        image={businessCoverMedia.cashInTransit}
        imageAlt="Business funds protected by cash in transit insurance in Kenya"
        panelTitle="Keeping Your Business Funds Secure"
        panelText="Whether handling daily cash collections or transferring funds between your premises and the bank, money is exposed to risks that can affect your business finances. Having appropriate cover in place helps manage the financial impact of such losses."
        formHref={goodsInTransitForm}
      />
    )
  }

  return (
    <ProductPageLayout
      badge="Goods in Transit Insurance"
      title="Goods in Transit Insurance"
      subtitle="Protecting Goods on the Move"
      description="This policy covers loss of or damage to goods while being transported from one location to another by road, rail, air or sea. Covered risks include accidents, theft, fire and natural disasters, subject to the policy terms and conditions."
      image={businessCoverMedia.goodsInTransit}
      imageAlt="Delivery truck transporting goods covered by transit insurance in Kenya"
      panelTitle="Protecting Goods on the Move"
      panelText="Whether transporting your own goods or delivering them to customers, unexpected incidents along the way can result in financial losses. Goods in Transit Insurance helps manage the risks associated with moving goods between locations."
      formHref={goodsInTransitForm}
    />
  )
}

export default GoodsInTransit
