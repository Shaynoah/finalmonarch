import React from 'react'
import { Link } from 'react-router-dom'
import { contact } from '../data/contact'
import { lifeCoverMedia } from '../data/lifeCoverMedia'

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

const IndividualPension = () => {
  return (
    <div className="group-life-page">
      <section className="group-life-hero">
        <div className="group-life-hero-content">
          <h1 className="group-life-title">Individual Pension Plan</h1>
          <p className="group-life-subtitle">
            Your working years are building towards something. Make them count.
          </p>
        </div>
      </section>

      <section className="group-life-content-section">
        <div className="container">
          <div className="group-life-info-card">
            <div className="group-life-info-content">
              <p className="group-life-info-description">
                The Monarch Individual Pension Plan gives you a way to put money aside for the future while you’re earning today. Start with regular contributions, adjust them as your circumstances change, and keep building your retirement fund through different stages of your working life.
              </p>
            </div>
          </div>

          <div className="insurance-form-wrapper" style={{ marginTop: '3rem' }}>
            <div className="insurance-form-image">
              <img
                loading="lazy"
                src={lifeCoverMedia.pension}
                alt="Planning for retirement with The Monarch Individual Pension Plan"
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ padding: '2rem', width: '100%' }}>
                <h2
                  style={{
                    fontSize: '1.75rem',
                    fontWeight: '700',
                    color: '#064b32',
                    marginBottom: '1.25rem',
                  }}
                >
                  A plan that moves with you
                </h2>

                <div style={{ display: 'grid', gap: '1rem', marginBottom: '1.75rem' }}>
                  {benefits.map((item) => (
                    <div
                      key={item.title}
                      style={{
                        padding: '1rem 1.25rem',
                        borderRadius: '12px',
                        background: '#f5f8f6',
                        border: '1px solid #dce7e1',
                      }}
                    >
                      <h3
                        style={{
                          fontSize: '1.05rem',
                          fontWeight: '700',
                          color: '#0f2920',
                          margin: '0 0 0.35rem 0',
                        }}
                      >
                        {item.title}
                      </h3>
                      <p
                        style={{
                          fontSize: '0.98rem',
                          lineHeight: '1.6',
                          color: '#364b43',
                          margin: 0,
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
                  <a
                    href={contact.quotationPortal}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '999px',
                      background: '#064b32',
                      color: '#fff',
                      fontWeight: '700',
                      textDecoration: 'none',
                    }}
                  >
                    Get a Quote
                  </a>
                  <Link
                    to="/contact"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: '0.75rem 1.5rem',
                      borderRadius: '999px',
                      border: '1.5px solid #064b32',
                      color: '#064b32',
                      fontWeight: '700',
                      textDecoration: 'none',
                    }}
                  >
                    Contact Us
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default IndividualPension
