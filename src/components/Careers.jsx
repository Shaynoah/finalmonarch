import { useEffect, useRef } from 'react'
import './careers.css'

const RECRUITMENT_EMAIL = 'recruitment@monarchinsurance.co.ke'

const CAREER_BANNER =
  'https://res.cloudinary.com/diozv0xm2/image/upload/c_fill,g_auto,w_1600,h_640,q_auto:eco,f_auto/v1797490809/CAREER_PAGE_4_vawhaz.png'

const principles = [
  {
    title: 'Care in every interaction',
    text: 'Insurance is ultimately about people. We believe in approaching our work with empathy, respect, and a genuine understanding of the people who depend on us, whether they are our customers or colleagues.',
  },
  {
    title: 'Take ownership',
    text: 'We believe good work starts with personal responsibility. We encourage people to take initiative, follow through on their commitments, and look for ways to make things better.',
  },
  {
    title: 'Better, together',
    text: 'Great work rarely happens in isolation. We value different perspectives, open communication, and collaboration across teams. We achieve more when we support one another.',
  },
  {
    title: 'Keep moving forward',
    text: 'The world around us is changing, and so are the needs of our customers. We stay curious, embrace new ideas, and remain open to learning, adapting, and improving.',
  },
]

const voices = [
  {
    name: 'Selina Sericho',
    quote:
      "Every day presents an opportunity to learn, grow and make a difference. I'm grateful to be part of a team that values collaboration, professionalism and personal development.",
  },
  {
    name: 'Ian Njoroge',
    quote: 'Monarch Insurance stands out for its professionalism, reliability and customer satisfaction.',
  },
  {
    name: 'Moses Okello Olale',
    quote:
      'I enjoy my work because it gives me the opportunity to interact and collaborate with different, proactive teams and departments.',
  },
  {
    name: 'Karuthi Margaret Wangui',
    quote:
      'What I enjoy most about working here is being the first warm welcome for our clients; making sure they feel heard, and the teamwork within my department, which has helped me grow in confidence.',
  },
]

const roleDuties = [
  "Identify and win new business across Monarch's general insurance products, including motor, bonds and business covers",
  'Build and grow strong relationships with clients, brokers and agents',
  'Develop and carry out sales plans to meet agreed targets',
  'Work with underwriting and customer service to give clients accurate quotes and a smooth experience',
  'Track market trends and competitor activity, and share insights with the team',
]

const roleRequirements = [
  "A bachelor's degree in a business-related field",
  'A professional insurance qualification (such as ACII or AIIK), or clear progress towards one',
  "At least 2 years' experience selling general insurance products",
  'Strong knowledge of the insurance industry and the Kenyan market',
]

const roles = [
  {
    id: 'bdo-mombasa',
    title: 'Business Development Officer',
    location: 'Mombasa, Kenya',
    subject: 'Business Development Officer-Mombasa',
  },
  {
    id: 'bdo-nairobi',
    title: 'Business Development Officer',
    location: 'Nairobi, Kenya',
    subject: 'Business Development Officer-Nairobi',
  },
]

function applyHref(subject) {
  return `mailto:${RECRUITMENT_EMAIL}?subject=${encodeURIComponent(subject)}`
}

function useReveal(ref) {
  useEffect(() => {
    const node = ref.current
    if (!node) return undefined
    const items = node.querySelectorAll('.cr-reveal')
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      items.forEach((item) => item.classList.add('is-in'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-in')
        })
      },
      { threshold: 0.14 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [ref])
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M5 12h14M13 6l6 6-6 6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function RoleListing({ role }) {
  return (
    <article className="cr-role">
      <div className="cr-role-top">
        <div>
          <p className="cr-role-location">{role.location}</p>
          <h3>{role.title}</h3>
          <p className="cr-role-teaser">
            Help drive business growth, develop client relationships and identify new market
            opportunities.
          </p>
        </div>
        <a className="cr-btn" href={applyHref(role.subject)}>
          Apply Now
          <ArrowIcon />
        </a>
      </div>

      <details className="cr-role-details">
        <summary>
          <span>Role details</span>
          <span className="cr-role-toggle" aria-hidden="true" />
        </summary>
        <div className="cr-role-body">
          <div className="cr-role-block cr-role-about">
            <h4>About the role</h4>
            <p>
              Do you know how to open doors, build relationships and turn conversations into
              business? We are looking for Business Development Officers to help grow The Monarch
              Insurance Company&apos;s general insurance business across Kenya.
            </p>
            <p>
              You will find and win new clients, grow existing accounts, and work closely with
              brokers, agents and our underwriting team to deliver cover that fits our clients&apos;
              needs. Your work will contribute directly to Monarch&apos;s growth, profitability and
              service to customers.
            </p>
          </div>

          <div className="cr-role-split">
            <div className="cr-role-block">
              <h4>What you will do</h4>
              <ul>
                {roleDuties.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="cr-role-block">
              <h4>What you will bring</h4>
              <ul>
                {roleRequirements.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="cr-role-apply">
            <p className="cr-role-apply-label">How to apply</p>
            <p>
              Send your CV and application letter to{' '}
              <a href={`mailto:${RECRUITMENT_EMAIL}`}>{RECRUITMENT_EMAIL}</a>, with &ldquo;
              {role.subject}&rdquo; in the subject line. Applications are reviewed on a rolling
              basis, and only shortlisted candidates will be contacted.
            </p>
            <p className="cr-role-note">
              The Monarch Insurance Company does not charge any fee at any stage of recruitment. If
              anyone asks you for payment in Monarch&apos;s name, please report it to{' '}
              <a href={`mailto:${RECRUITMENT_EMAIL}`}>{RECRUITMENT_EMAIL}</a>.
            </p>
            <a className="cr-btn cr-role-apply-btn" href={applyHref(role.subject)}>
              Apply Now
              <ArrowIcon />
            </a>
          </div>
        </div>
      </details>
    </article>
  )
}

export default function Careers() {
  const pageRef = useRef(null)
  useReveal(pageRef)

  return (
    <div className="cr-page" id="careers" ref={pageRef}>
      <section
        className="cr-hero"
        aria-labelledby="cr-hero-title"
        style={{ '--cr-banner': `url('${CAREER_BANNER}')` }}
      >
        <div className="cr-hero-media" aria-hidden="true" />
        <div className="cr-hero-shade" aria-hidden="true" />
        <div className="cr-wrap cr-hero-content">
          <p className="cr-eyebrow cr-reveal">Careers at Monarch</p>
          <h1 id="cr-hero-title" className="cr-reveal">
            A career where you make a difference.
          </h1>
          <p className="cr-hero-lead cr-reveal">
            We don&apos;t just work in insurance. We help people protect everything they&apos;ve
            worked for, everything they love and everything they&apos;re building, because we are{' '}
            <em>A Friend for Life</em>.
          </p>
          <div className="cr-hero-actions cr-reveal">
            <a className="cr-btn" href="#open-roles">
              Explore Opportunities
              <ArrowIcon />
            </a>
            <a className="cr-btn cr-btn-ghost" href="#voices">
              Hear from the team
            </a>
          </div>
        </div>
      </section>

      <section className="cr-section" aria-labelledby="cr-principles-title">
        <div className="cr-wrap">
          <header className="cr-section-head cr-reveal">
            <p className="cr-kicker">How we show up</p>
            <h2 id="cr-principles-title">The way we work</h2>
          </header>
          <div className="cr-principles">
            {principles.map((item, index) => (
              <article
                key={item.title}
                className="cr-principle cr-reveal"
                style={{ '--cr-delay': `${index * 70}ms` }}
              >
                <span className="cr-principle-num" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="cr-section cr-section-soft" id="voices" aria-labelledby="cr-voices-title">
        <div className="cr-wrap">
          <header className="cr-section-head cr-reveal">
            <p className="cr-kicker">From the team</p>
            <h2 id="cr-voices-title">Employee Testimonials</h2>
          </header>
          <div className="cr-voices">
            {voices.map((voice, index) => (
              <blockquote
                key={voice.name}
                className="cr-voice cr-reveal"
                style={{ '--cr-delay': `${index * 70}ms` }}
              >
                <p>&ldquo;{voice.quote}&rdquo;</p>
                <footer>
                  <cite>{voice.name}</cite>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="cr-section" id="open-roles" aria-labelledby="cr-roles-title">
        <div className="cr-wrap">
          <header className="cr-section-head cr-reveal">
            <p className="cr-kicker">Join us</p>
            <h2 id="cr-roles-title">Current Opportunities</h2>
            <p>Explore available roles and take the next step in your career with us.</p>
          </header>
          <div className="cr-role-list cr-reveal">
            {roles.map((role) => (
              <RoleListing key={role.id} role={role} />
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
