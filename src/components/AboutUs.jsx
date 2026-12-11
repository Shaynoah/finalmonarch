import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import './about.css'

function Glyph({ children }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {children}
    </svg>
  )
}

const values = [
  {
    label: 'Professionalism',
    icon: (
      <>
        <path d="M8 14.2 4.8 11.4a1.7 1.7 0 0 1 0-2.4L8 5.6" />
        <path d="M16 14.2 19.2 11.4a1.7 1.7 0 0 0 0-2.4L16 5.6" />
        <path d="M8.2 13.2h7.6" />
        <path d="M9 16.2c.8.9 1.8 1.4 3 1.4s2.2-.5 3-1.4" />
        <path d="M4.5 17.4c1.4-1 2.8-1.5 4.4-1.5" />
        <path d="M19.5 17.4c-1.4-1-2.8-1.5-4.4-1.5" />
      </>
    ),
  },
  {
    label: 'Quality Customer Care',
    icon: (
      <>
        <circle cx="8" cy="8" r="2" />
        <circle cx="16" cy="8" r="2" />
        <path d="M4.2 18.2a3.4 3.4 0 0 1 3.4-3.2h.8" />
        <path d="M19.8 18.2a3.4 3.4 0 0 0-3.4-3.2h-.8" />
        <path d="M9.2 18.2a2.8 2.8 0 0 1 5.6 0" />
      </>
    ),
  },
  {
    label: 'Accountability',
    icon: (
      <path d="M12 3.2 5.4 6.1v5.4c0 3.8 2.6 6.4 6.6 7.8 4-1.4 6.6-4 6.6-7.8V6.1L12 3.2z" />
    ),
  },
  {
    label: 'Teamwork',
    icon: (
      <>
        <circle cx="12" cy="6.2" r="2" />
        <circle cx="5.4" cy="8.2" r="1.55" />
        <circle cx="18.6" cy="8.2" r="1.55" />
        <path d="M8.4 19.2c0-2.1 1.6-3.4 3.6-3.4s3.6 1.3 3.6 3.4" />
        <path d="M3.2 19.2c.3-1.7 1.3-2.8 2.8-3" />
        <path d="M20.8 19.2c-.3-1.7-1.3-2.8-2.8-3" />
      </>
    ),
  },
  {
    label: 'Integrity',
    icon: (
      <>
        <path d="M12 3.2v15.2" />
        <path d="M7.2 19.6h9.6" />
        <path d="M4.8 7.2h14.4" />
        <path d="M4.8 7.2 2.8 13a3.1 3.1 0 0 0 4 0L4.8 7.2z" />
        <path d="M19.2 7.2 17.2 13a3.1 3.1 0 0 0 4 0l-2-5.8z" />
      </>
    ),
  },
]

function useReveal(ref) {
  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const nodes = node.querySelectorAll('.ab-reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      nodes.forEach((item) => item.classList.add('is-in'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-in')
        })
      },
      { threshold: 0.16 },
    )
    nodes.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [ref])
}

const masks = {
  hero: {
    clip: 'M0.22,0 C0,0.36 0,0.64 0.22,1 L1,1 L1,0 Z',
    edge: 'M22,0 C0,36 0,64 22,100',
  },
  mission: {
    clip: 'M0.12,0 C0.26,0.34 0.26,0.66 0.12,1 L1,1 L1,0 Z',
    edge: 'M12,0 C26,34 26,66 12,100',
  },
  vision: {
    clip: 'M0.28,0 C0.16,0.34 0.16,0.66 0.28,1 L1,1 L1,0 Z',
    edge: 'M28,0 C16,34 16,66 28,100',
  },
  partner: {
    clip: 'M0.3,0 C0.02,0.32 0.08,0.7 0.22,1 L1,1 L1,0 Z',
    edge: 'M30,0 C2,32 8,70 22,100',
  },
  partnerSoft: {
    clip: 'M0,0.07 C0.32,0 0.68,0 1,0.05 L1,1 L0,1 Z',
    edge: 'M0,7 C32,0 68,0 100,5',
  },
}

function PhotoMask({ src, alt, position, variant }) {
  const mask = masks[variant]
  return (
    <div className="ab-photo-wrap">
      <div className={`ab-photo ab-photo-${variant}`}>
        <img src={src} alt={alt} style={{ objectPosition: position }} />
        <span className="ab-photo-fade" aria-hidden="true" />
      </div>
      <svg className="ab-photo-edge" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={mask.edge} />
      </svg>
    </div>
  )
}

export default function AboutUs() {
  const pageRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  useReveal(pageRef)

  const handlePlayFilm = () => {
    setIsPlaying(true)
    if (videoRef.current) {
      if (videoRef.current.currentTime > 0 && videoRef.current.paused) {
        videoRef.current.currentTime = 0
      }
      videoRef.current.play().catch(() => {})
    }
  }

  return (
    <div className="ab-page" ref={pageRef}>
      <svg className="ab-clip-defs" width="0" height="0" aria-hidden="true">
        <defs>
          {Object.entries(masks).map(([name, mask]) => (
            <clipPath id={`ab-clip-${name}`} key={name} clipPathUnits="objectBoundingBox">
              <path d={mask.clip} />
            </clipPath>
          ))}
        </defs>
      </svg>
      <section className="ab-hero" aria-labelledby="about-heading">
        <img
          className="ab-hero-bg"
          src="https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795766254/Golden-Hour_Cityscape_with_Greenery_r8fnyi.png"
          alt=""
          aria-hidden="true"
          loading="eager"
        />
        <div className="ab-hero-shade" aria-hidden="true" />
        <div className="ab-wrap ab-hero-grid ab-reveal">
          <div className="ab-hero-copy">
            <p className="ab-eyebrow">About The Monarch Insurance</p>
            <h1 id="about-heading">
              <span className="ab-line-green">Protecting You</span>
              <span className="ab-line-brown">Is Our Business</span>
            </h1>
            <p>
              For over 45 years, The Monarch Insurance Company Limited has carved a niche as a trusted composite insurer, offering exceptional underwriting services in both General and Life Insurance.
            </p>
          </div>
        </div>
        <svg className="ab-wave" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 22C320 10 640 30 960 18C1200 10 1340 16 1440 12V56H0Z" />
          <path className="ab-wave-line" vectorEffect="non-scaling-stroke" d="M0 16C320 4 640 24 960 12C1200 4 1340 10 1440 6" />
        </svg>
      </section>

      <section className="ab-purpose" aria-label="Mission and vision">
        <div className="ab-wrap">
          <div className="ab-purpose-grid">
            <article className="ab-purpose-panel ab-purpose-vision ab-reveal">
              <img
                className="ab-purpose-media"
                src="https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795766701/Golden_Sunrise_Mountain_Road_woepdz.png"
                alt="A golden sunrise over a mountain road"
                loading="lazy"
              />
              <div className="ab-purpose-shade" aria-hidden="true" />
              <div className="ab-purpose-body">
                <h3>Our Vision</h3>
                <p>To be a World Class Insurer of Choice.</p>
              </div>
            </article>

            <article className="ab-purpose-panel ab-purpose-mission ab-reveal">
              <img
                className="ab-purpose-media"
                src="https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795766705/Joyful_Family_Portrait_in_the_Park_vn6j3m.png"
                alt="A joyful family portrait in the park"
                loading="lazy"
              />
              <div className="ab-purpose-shade" aria-hidden="true" />
              <div className="ab-purpose-body">
                <h3>Our Mission</h3>
                <p>
                  A one Stop provider for innovative, unique, and affordable products and services that exceed our customers' expectations.
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="ab-values ab-film-values" aria-labelledby="about-values">
        <div className="ab-wrap">
          <div className="ab-film-values-grid">
            <div className="ab-film-frame">
              <video
                ref={videoRef}
                className="ab-film-video"
                src="https://res.cloudinary.com/diozv0xm2/video/upload/v1796978705/Video_1_-_Landscape-Monarch_rk8csu.mp4#t=2"
                controls={isPlaying}
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onEnded={() => setIsPlaying(false)}
              />
              {!isPlaying && (
                <button
                  type="button"
                  className="ab-film-overlay"
                  onClick={handlePlayFilm}
                  aria-label="Play The Monarch Insurance brand film"
                >
                  <span className="ab-film-play" aria-hidden="true">
                    <svg viewBox="0 0 24 24" fill="currentColor">
                      <path d="M8 5.5v13l11-6.5-11-6.5z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>

            <div className="ab-values-col">
              <header className="ab-values-head ab-reveal">
                <h2 id="about-values">Our Core Values</h2>
                <span className="ab-values-rule" aria-hidden="true" />
              </header>
              <ul className="ab-values-row ab-reveal">
            {values.map((value, index) => (
              <li key={value.label} style={{ '--ab-step': index }}>
                <span className="ab-orb" aria-hidden="true">
                  <Glyph>{value.icon}</Glyph>
                </span>
                <span className="ab-values-index" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="ab-values-label">{value.label}</span>
              </li>
            ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="ab-leaders" aria-labelledby="about-leaders">
        <div className="ab-wrap ab-leaders-grid ab-reveal">
          <div className="ab-leaders-copy">
            <h2 id="about-leaders">Meet Our Leadership</h2>
            <p>The board and senior management who guide The Monarch Insurance.</p>
            <Link className="ab-leaders-more" to="/team">
              Meet the team
            </Link>
          </div>
        </div>
      </section>

      <section className="ab-close" aria-labelledby="about-partner">
        <div className="ab-wrap ab-close-row ab-reveal">
          <div className="ab-close-copy">
            <h2 id="about-partner">Partner with a Trusted Insurer</h2>
            <p>Experience stability, service excellence and innovative insurance solutions tailored to your needs.</p>
            <Link className="ab-btn" to="/contact">
              Contact Us
              <Glyph>
                <path d="M5 12h14M13 6l6 6-6 6" />
              </Glyph>
            </Link>
          </div>
        </div>
        <svg className="ab-close-accent" viewBox="0 0 520 56" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 36C110 34 170 10 270 16C390 24 460 48 520 56H0Z" />
          <path className="ab-close-accent-line" vectorEffect="non-scaling-stroke" d="M0 31C110 29 170 5 270 11C390 19 460 43 520 51" />
        </svg>
        <div className="ab-close-photo">
          <PhotoMask
            src="https://res.cloudinary.com/diozv0xm2/image/upload/q_auto/f_auto/v1795767693/Professional_Handshake_in_Modern_Office_xy7un8.png"
            alt="A professional handshake in a modern office"
            position="center 42%"
            variant="partner"
          />
        </div>
      </section>
    </div>
  )
}
