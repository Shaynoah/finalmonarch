import React from 'react'
import { businessCoverMedia } from '../data/businessCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const MarineCargo = () => (
  <ProductPageLayout
    badge="Marine Cargo Insurance"
    title="Marine Cargo Insurance"
    subtitle="Keeping Your International Trade Moving"
    description="This policy protects the value of goods imported or exported by sea or air against risks such as loss, damage, theft and delay during transit. Cover can be arranged for individual shipments or on an annual basis, with the option to extend protection from warehouse to warehouse."
    image={businessCoverMedia.marineCargo}
    imageAlt="Container cargo shipment covered by marine cargo insurance in Kenya"
    panelTitle="Keeping Your International Trade Moving"
    panelText="For importers, exporters and freight forwarders, goods in transit represent a significant business investment. Having appropriate marine cargo cover helps manage the financial risks associated with moving goods across international markets."
  />
)

export default MarineCargo
