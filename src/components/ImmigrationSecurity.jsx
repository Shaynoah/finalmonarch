import React from 'react'
import { useLocation } from 'react-router-dom'
import bondForm from '../forms/BOND-APPLICATION-FORM.pdf'

const immigrationImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_auto/v1796708813/BONDS_IMMIGRATION_dnsg5m.png'
const neaImage =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1400,h_1050,q_auto:best,f_auto/v1796708812/BONDS_NEA_vtiwwf.png'

const ImmigrationSecurity = () => {
  const location = useLocation()
  const isNeaBondsVariant = new URLSearchParams(location.search).get('variant') === 'nea-bonds'

  const content = isNeaBondsVariant
    ? {
        badge: 'National Employment Authority (NEA) Bonds',
        title: 'National Employment Authority (NEA) Bonds',
        subtitle: 'Financial guarantee for compliant recruitment agency operations.',
        description:
          'It acts as an financial guarantee that private recruitment agencies must execute to legally operate—specifically those deploying Kenyan citizens to foreign labor markets (such as the Gulf region, Europe, or North America).',
        image: neaImage,
        imageAlt: 'NEA bond cover for private recruitment agencies deploying Kenyan workers abroad',
        panelTitle: 'Secure Your NEA Bond',
        panelText:
          'Our NEA bonds help private recruitment agencies meet regulatory requirements and operate with confidence when placing Kenyan citizens in foreign labour markets.',
      }
    : {
        badge: 'Immigration Security',
        title: 'Your Partner in Responsible Immigration',
        subtitle:
          'From seamless travel to local solutions, our worldwide network of offices brings convenience and trust to your doorstep.',
        description:
          'Immigration or security bonds are issued to non-Kenyans whose conduct the insurer guarantees. In case the insured displays poor conduct, the insurance company is obligated to pay the costs of deportation or the consequences of her or his bad conduct. Kenyans living in foreign countries are also required to secure such bonds upon travel.',
        image: immigrationImage,
        imageAlt: 'Immigration documentation protected by immigration security bond insurance in Kenya',
        panelTitle: 'Secure Your Immigration Journey',
        panelText:
          'Our immigration and security bonds provide essential protection for travelers and non-residents. We guarantee conduct and cover deportation costs or consequences of poor conduct, ensuring peace of mind for both travelers and host countries.',
      }

  return (
    <div className="immigration-security-page">
      {/* Hero Section */}
      <section className="immigration-security-hero">
        <div className="immigration-security-hero-content">
          <div className="immigration-security-badge">
            <span>{content.badge}</span>
          </div>
          <h1 className="immigration-security-title">
            {content.title}
          </h1>
          <p className="immigration-security-subtitle">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="immigration-security-content-section">
        <div className="container">
          <div className="immigration-security-info-card">
            <div className="immigration-security-info-content">
              <p className="immigration-security-info-description">
                {content.description}
              </p>
              {!isNeaBondsVariant && (
                <p className="immigration-security-info-description" style={{ marginTop: '1.5rem' }}>
                  For answers to your questions and information on solutions our network of offices aim to be convenient and local. Visit us in person at one of our offices.
                </p>
              )}
            </div>
          </div>

          <div className="insurance-form-wrapper" style={{ marginTop: '3rem' }}>
            <div className="insurance-form-image">
              <img loading="lazy" src={content.image} alt={content.imageAlt} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{ padding: '2rem' }}>
                <h3 style={{ fontSize: '1.75rem', fontWeight: '700', color: 'var(--black)', marginBottom: '1rem' }}>
                  {content.panelTitle}
                </h3>
                <p style={{ fontSize: '1.125rem', lineHeight: '1.8', color: 'var(--text-dark)', marginBottom: '1.5rem' }}>
                  {content.panelText}
                </p>
              </div>
            </div>
          </div>

          {/* Application Form Button */}
          <div className="immigration-security-form-button-section">
            <a href={bondForm} target="_blank" rel="noopener noreferrer" className="form-button application-form-btn">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="3" width="18" height="18" rx="2" ry="2"></rect>
                <line x1="9" y1="9" x2="15" y2="9"></line>
                <line x1="9" y1="15" x2="15" y2="15"></line>
                <line x1="9" y1="12" x2="15" y2="12"></line>
              </svg>
              <span>APPLICATION FORM</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default ImmigrationSecurity
