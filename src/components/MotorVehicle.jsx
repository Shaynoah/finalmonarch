import React from 'react'
import ProductPageLayout from './product/ProductPageLayout'

const motorVehicleImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/v1796981588/Kenyan_Highway_Through_Green_Hills_eqz08i.png'

const MotorVehicle = () => (
  <ProductPageLayout
    badge="Motor Private Car Insurance"
    title="Your Comprehensive Road Protection"
    subtitle="Your road, your protection – because every journey deserves assurance"
    description={[
      'This policy covers accidental loss or damage to motor vehicles including the standard accessories. It also provides cover for liabilities to third parties arising out of the use of the motor vehicle.',
      'Cover is taken depending on whether the vehicle is used and legally registered for private use, commercial purposes or use for hire.',
    ]}
    listTitle="There are different types of covers as follows:"
    items={[
      {
        label: 'Third Party Only –',
        text: 'covers liability to third parties only.',
      },
      {
        label: 'Comprehensive –',
        text: 'covers liability to third parties as well as cover to the motor vehicle in case of fire, theft and or accidental damage',
      },
    ]}
    image={motorVehicleImage}
    imageAlt="Insured motor vehicle on a road in Kenya"
    panelTitle="Get Protected Today"
    panelText="Our comprehensive motor vehicle insurance provides you with peace of mind on every journey. Choose the coverage that best fits your needs and protect what matters most."
  />
)

export default MotorVehicle
