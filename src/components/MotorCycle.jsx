import React from 'react'
import { motorCoverMedia } from '../data/motorCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const motor2Image = motorCoverMedia.motorcycle
const electricBikeImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/v1796818693/electric_b456fc.jpg'

const MotorCycle = () => (
  <ProductPageLayout
    badge="Motorcycle Insurance"
    title="Safeguarding Every Journey, Two Wheels at a Time"
    subtitle="Whether for personal rides or commercial cruises, we've got your two-wheeled adventures covered"
    description="The Monarch Insurance offers an insurance policy for motorcycles including commercial motorcycles popularly known as Boda-boda."
    image={motor2Image}
    imageAlt="Insured motorbike rider on a Kenyan road"
    panelTitle="Ride with Confidence"
    panelText="Protect your motorcycle and your peace of mind. Our comprehensive coverage extends to both personal and commercial motorcycles, ensuring you're covered on every ride."
  >
    <section className="pp-spotlight" aria-label="Electric Bikes">
      <div className="pp-spotlight-copy">
        <h2>Electric Bikes</h2>
        <p>
          Our cover extends to electric motorcycles, supporting riders who are embracing cleaner, more
          sustainable mobility options.
        </p>
      </div>
      <div className="pp-spotlight-media">
        <img
          loading="lazy"
          src={electricBikeImage}
          alt="Electric motorcycle covered under Monarch Insurance"
        />
      </div>
    </section>
  </ProductPageLayout>
)

export default MotorCycle