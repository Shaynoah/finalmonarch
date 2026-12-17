import React from 'react'
import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { lifeCoverMedia } from '../data/lifeCoverMedia'
import ProductPageLayout from './product/ProductPageLayout'

const benefits = [
  {
    title: 'Contribute at your pace',
    description: 'Adjust your monthly contributions to suit your financial circumstances.',
  },
  {
    title: 'Keep your savings together',
    description:
      'When you change jobs, bring together eligible retirement savings from your previous employer and your individual plan.',
  },
  {
    title: 'Choose how you receive your benefits',
    description:
      'At your selected retirement age, your accumulated benefits are paid according to the option you selected when joining the plan.',
  },
]

const IndividualPension = () => (
  <ProductPageLayout
    title="Individual Pension Plan"
    subtitle="Your working years are building towards something. Make them count."
    description="A plan that moves with you. The Monarch Individual Pension Plan gives you a way to put money aside for the future while you’re earning today. Start with regular contributions, adjust them as your circumstances change, and keep building your retirement fund through different stages of your working life."
    image={lifeCoverMedia.individualPension}
    imageAlt="Planning for retirement with The Monarch Individual Pension Plan"
  >
    <section className="pp-intro pp-details" aria-label="Plan benefits">
      <ul className="pp-list">
        {benefits.map((item) => (
          <li key={item.title}>
            <strong>{item.title}</strong>
            <span> {item.description}</span>
          </li>
        ))}
      </ul>
      <div className="pp-actions" style={{ marginTop: '1.25rem' }}>
        <a
          href={contact.quotationPortal}
          target="_blank"
          rel="noopener noreferrer"
          className="pp-btn pp-btn-primary"
        >
          Get a Quote
        </a>
        <Link to="/contact" className="pp-btn pp-btn-secondary">
          Contact Us
        </Link>
      </div>
    </section>
  </ProductPageLayout>
)

export default IndividualPension