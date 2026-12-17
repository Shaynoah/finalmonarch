import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { contact } from '../../data/contact'
import MediaFrame from './MediaFrame'
import { heroMedia } from './homeMedia'

const DURATION = 8000
const EXIT = 420

const slides = [
  {
    id: 'motor',
    media: heroMedia.motor,
    align: 'left',
    kicker: 'Motor Insurance',
    line1: 'Life Keeps Moving.',
    line2: 'Make Sure You’re Covered.',
    text: 'From the December road trips to the January rush, make sure you’re covered for every journey. Get your motor insurance with Monarch today.',
    cta: 'Get Motor Insurance',
    href: '/motor-vehicle',
    secondary: 'Get a Quote',
    secondaryHref: contact.quotationPortal,
    secondaryExternal: true,
  },
  {
    id: 'agent-bima',
    media: heroMedia.agentBima,
    align: 'left',
    kicker: 'Agent Bima',
    line1: 'Sell. Issue. Earn.',
    line2: 'All in One Place.',
    text: 'For IRA-licensed agents: sell motor cover, issue DMVIC certificates instantly, and track your commissions — from one digital dashboard.',
    cta: 'Register as an Agent',
    href: contact.agentPortal,
    external: true,
    secondary: 'Learn More',
    secondaryHref: '/agent-bima',
    secondaryExternal: false,
  },
  {
    id: 'emotor',
    media: heroMedia.emotor,
    align: 'left',
    kicker: 'E-Motor Bikes',
    line1: 'Cleaner Rides.',
    line2: 'Confident Cover.',
    text: 'Electric bikes are better for the planet — and we make sure they’re protected too. Cover built for e-motor riders who choose a cleaner, more sustainable way to move.',
    cta: 'Explore Motorcycle Cover',
    href: '/motor-cycle',
    secondary: 'Get a Quote',
    secondaryHref: contact.quotationPortal,
    secondaryExternal: true,
  },
  {
    id: 'brand',
    media: heroMedia.brand,
    align: 'left',
    kicker: 'From AIBK 2026',
    line1: 'Building Trust.',
    line2: 'Inspiring Courage.',
    text: 'As Platinum Sponsor of AIBK’s 20th Annual Regional Conference, we stood with East Africa’s brokers to ask what it will take to make insurance matter.',
    cta: 'Read More',
    href: '/blog/beyond-the-policy-making-insurance-matter',
    secondary: 'Get a Quote',
    secondaryHref: contact.quotationPortal,
    secondaryExternal: true,
  },
  {
    id: 'cio100',
    media: heroMedia.cio100,
    align: 'left',
    kicker: 'CIO100 Awards 2026',
    line1: 'Fast is Good.',
    line2: 'Trusted is Better.',
    text: 'Named among the CIO100 Top 100 finalists, Monarch joined Africa’s technology leaders in Diani to ask how AI can make insurance faster — without losing trust.',
    cta: 'Read More',
    href: '/blog/innovation-that-earns-trust-cio100-awards-2026',
  },
]

function Arrow({ direction }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d={direction === 'left' ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function Cta({ slide, active }) {
  const className = 'mh-btn'
  if (slide.external || slide.href.startsWith('http') || slide.href.startsWith('#')) {
    return (
      <a
        className={className}
        href={slide.href}
        tabIndex={active ? 0 : -1}
        {...(slide.external || slide.href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {slide.cta}
      </a>
    )
  }
  return <Link className={className} to={slide.href} tabIndex={active ? 0 : -1}>{slide.cta}</Link>
}

function SecondaryCta({ slide, active }) {
  if (!slide.secondary || !slide.secondaryHref) return null
  const className = 'mh-btn mh-btn-ghost'
  if (slide.secondaryExternal || slide.secondaryHref.startsWith('http')) {
    return (
      <a
        className={className}
        href={slide.secondaryHref}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={active ? 0 : -1}
      >
        {slide.secondary}
      </a>
    )
  }
  if (slide.secondaryHref.startsWith('#')) {
    return (
      <a className={className} href={slide.secondaryHref} tabIndex={active ? 0 : -1}>
        {slide.secondary}
      </a>
    )
  }
  return (
    <Link className={className} to={slide.secondaryHref} tabIndex={active ? 0 : -1}>
      {slide.secondary}
    </Link>
  )
}

export default function HeroCarousel() {
  const count = slides.length
  const [index, setIndex] = useState(0)
  const [leaving, setLeaving] = useState(null)
  const [phase, setPhase] = useState('in')
  const [hidden, setHidden] = useState(false)
  const [paused, setPaused] = useState(false)
  const lock = useRef(false)
  const reduce = useRef(false)
  const touch = useRef(null)
  const rootRef = useRef(null)
  const goRef = useRef(() => {})

  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const onHide = () => setHidden(document.hidden)
    document.addEventListener('visibilitychange', onHide)
    return () => document.removeEventListener('visibilitychange', onHide)
  }, [])

  const go = (target) => {
    const next = (target + count) % count
    if (next === index || lock.current) return
    if (reduce.current) {
      setLeaving(null)
      setIndex(next)
      setPhase('in')
      return
    }
    lock.current = true
    setPhase('out')
    window.setTimeout(() => {
      setLeaving(index)
      setIndex(next)
      setPhase('in')
      window.setTimeout(() => {
        setLeaving(null)
        lock.current = false
      }, 1100)
    }, EXIT)
  }

  goRef.current = go

  useEffect(() => {
    if (hidden || paused) return undefined
    const id = window.setTimeout(() => goRef.current(index + 1), DURATION)
    return () => window.clearTimeout(id)
  }, [index, hidden, paused])

  const slide = slides[index]

  return (
    <section
      ref={rootRef}
      className="mh-hero"
      aria-roledescription="carousel"
      aria-label="Featured cover"
      onClick={(event) => {
        if (event.target.closest('a, button')) return
        setPaused((prev) => !prev)
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(index + 1)
        if (event.key === 'ArrowLeft') go(index - 1)
      }}
      onTouchStart={(event) => {
        const point = event.changedTouches[0]
        touch.current = { x: point.clientX, y: point.clientY }
      }}
      onTouchEnd={(event) => {
        if (!touch.current) return
        const point = event.changedTouches[0]
        const dx = point.clientX - touch.current.x
        const dy = point.clientY - touch.current.y
        touch.current = null
        if (Math.abs(dx) < 56 || Math.abs(dx) < Math.abs(dy)) return
        go(dx < 0 ? index + 1 : index - 1)
      }}
    >
      {slides.map((item, slideIndex) => {
        const current = slideIndex === index
        const prior = slideIndex === leaving
        return (
          <div
            className={`mh-hero-slide${current ? ' is-current' : ''}${prior ? ' is-leaving' : ''}${item.media.zoom === false ? ' is-natural' : ''}`}
            key={item.id}
            aria-hidden={!current}
          >
            <MediaFrame media={item.media} eager={slideIndex === 0} decorative />
            <div className={`mh-hero-shade mh-hero-shade-${item.align}`} />
          </div>
        )
      })}

      <div
        className={`mh-hero-copy mh-hero-copy-${slide.align} ${phase === 'out' ? 'is-out' : 'is-in'}`}
        key={slide.id}
      >
        <p className="mh-kicker">{slide.kicker}</p>
        {index === 0 ? (
          <h1 className="mh-hero-title">
            <span>{slide.line1}</span>
            <span className="mh-hero-accent">{slide.line2}</span>
          </h1>
        ) : (
          <p className="mh-hero-title">
            <span>{slide.line1}</span>
            <span className="mh-hero-accent">{slide.line2}</span>
          </p>
        )}
        <p className="mh-hero-text">{slide.text}</p>
        <div className="mh-hero-actions">
          <Cta slide={slide} active />
          <SecondaryCta slide={slide} active />
        </div>
      </div>

      <span key={`fold-${index}`} className="mh-fold" aria-hidden="true" />

      <button type="button" className="mh-hero-arrow mh-hero-arrow-left" aria-label="Previous slide" onClick={() => go(index - 1)}>
        <Arrow direction="left" />
      </button>
      <button type="button" className="mh-hero-arrow mh-hero-arrow-right" aria-label="Next slide" onClick={() => go(index + 1)}>
        <Arrow direction="right" />
      </button>

      <div className="mh-progress" role="tablist" aria-label="Slides">
        {slides.map((item, dotIndex) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-label={item.line1}
            aria-selected={dotIndex === index}
            className={`mh-dot${dotIndex === index ? ' is-active' : ''}`}
            onClick={() => go(dotIndex)}
          />
        ))}
      </div>

    </section>
  )
}
