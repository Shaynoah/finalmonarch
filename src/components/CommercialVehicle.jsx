import React from 'react'
import { motorCoverMedia } from '../data/motorCoverMedia'

const commercialImage = motorCoverMedia.commercial

const CommercialVehicle = () => {
  return (
    <div className="motor-vehicle-page">
      <section className="motor-vehicle-hero">
        <div className="motor-vehicle-hero-content">
          <div className="motor-vehicle-badge">
            <span>Commercial Vehicle</span>
          </div>
          <h1 className="motor-vehicle-title">
            Cover Built for Business on the Road
          </h1>
          <p className="motor-vehicle-subtitle">
            Protect commercial vehicles used for trade, haulage and delivery operations
          </p>
        </div>
      </section>

      <section className="motor-vehicle-content-section">
        <div className="container">
          <div className="motor-vehicle-info-card">
            <div className="motor-vehicle-info-content">
              <p className="motor-vehicle-info-description">
                Commercial vehicle insurance covers accidental loss or damage to vehicles registered and used for business,
                including standard accessories, and provides liability cover to third parties arising from their use.
              </p>
              <p className="motor-vehicle-info-description" style={{ marginTop: '1.5rem' }}>
                Cover options can be arranged as Third Party Only or Comprehensive, depending on how the vehicle is used
                and the level of protection your business needs.
              </p>
            </div>
          </div>

          <div className="insurance-form-wrapper" style={{ marginTop: '3rem' }}>
            <div className="insurance-form-image">
              <img
                loading="lazy"
                src={commercialImage}
                alt="Commercial vehicles covered by motor insurance in Kenya"
              />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--black)', marginBottom: '1rem' }}>
                  Keep Your Fleet Moving
                </h3>
                <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--text-dark)', marginBottom: '1.5rem' }}>
                  From light commercials to heavier business vehicles, get motor cover that supports day-to-day operations
                  and protects against accident, theft, fire and third-party liability.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default CommercialVehicle
