import React from 'react'
import { homePersonalCoverMedia } from '../data/homePersonalCoverMedia'

const valuablesImage = homePersonalCoverMedia.personalBelongings

const ValuablesAllRisks = () => {
  return (
    <div className="valuables-all-risks-page">
      <section className="domestic-package-hero">
        <div className="domestic-package-hero-content">
          <div className="domestic-package-badge">
            <span>Phones, Laptops & Valuables</span>
          </div>
          <h1 className="domestic-package-title">
            Protect the Things You Carry Every Day
          </h1>
        </div>
      </section>

      <section className="domestic-package-content-section">
        <div className="container">
          <div className="domestic-package-info-card">
            <div className="domestic-package-info-content">
              <p className="domestic-package-info-description">
                Cover phones, laptops and other personal valuables against accidental loss, theft and damage
                while at home, at work or on the move. Ideal for the devices and belongings you rely on daily.
              </p>
            </div>
          </div>

          <div className="insurance-form-wrapper" style={{ marginTop: '3rem' }}>
            <div className="insurance-form-image">
              <img
                loading="lazy"
                src={valuablesImage}
                alt="Phones, laptops and personal belongings covered by valuables insurance in Kenya"
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--black)', marginBottom: '1rem' }}>
                  All-Risk Cover for Personal Belongings
                </h3>
                <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--text-dark)', marginBottom: '1.5rem' }}>
                  Keep your gadgets and valuables protected with flexible cover designed for modern lifestyles,
                  whether you are commuting, travelling or working remotely.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ValuablesAllRisks
