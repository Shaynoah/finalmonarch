import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import './careers.css'

const RECRUITMENT_EMAIL = 'recruitment@monarchinsurance.co.ke'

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
      'Every day presents an opportunity to learn, grow and make a difference. I\'m grateful to be part of a team that values collaboration, professionalism and personal development.',
  },
  {
    name: 'Ian Njoroge',
    quote:
      'Monarch Insurance stands out for its professionalism, reliability and customer satisfaction.',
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
  'Identify and win new business across Monarch\'s general insurance products, including motor, bonds and business covers',
  'Build and grow strong relationships with clients, brokers and agents',
  'Develop and carry out sales plans to meet agreed targets',
  'Work with underwriting and customer service to give clients accurate quotes and a smooth experience',
  'Track market trends and competitor activity, and share insights with the team',
]

const roleRequirements = [
  'A bachelor\'s degree in a business-related field',
  'A professional insurance qualification (such as ACII or AIIK), or clear progress towards one',
  'At least 2 years\' experience selling general insurance products',
  'Strong knowledge of the insurance industry and the Kenyan market',
]

const roles = [
  {
    id: 'bdo-mombasa',
    title: 'Business Development Officer',
    location: 'Mombasa',
    department: 'Sales',
    subject: 'Business Development Officer-Mombasa',
  },
  {
    id: 'bdo-nairobi',
    title: 'Business Development Officer',
    location: 'Nairobi',
    department: 'Sales',
    subject: 'Business Development Officer-Nairobi',
  },
]

function initials(name) {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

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
      { threshold: 0.12 },
    )
    items.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [ref])
}

function RoleListing({ role, index }) {
  return (
    <details className="cr-role cr-reveal" style={{ '--cr-delay': `${index * 90}ms` }}>
      <summary>
        <div className="cr-role-summary">
          <div className="cr-role-heading">
            <div className="cr-role-tags">
              <span>{role.location}</span>
              <span>{role.department}</span>
            </div>
            <h3>{role.title}</h3>
            <p className="cr-role-teaser">
              Grow Monarch&apos;s general insurance business by winning new clients and deepening
              relationships across Kenya.
            </p>
          </div>
          <span className="cr-role-toggle" aria-hidden="true" />
        </div>
      </summary>

      <div className="cr-role-body">
        <div className="cr-role-block">
          <h4>About the role</h4>
          <p>
            Do you know how to open doors, build relationships and turn conversations into business?
            We are looking for Business Development Officers to help grow The Monarch Insurance
            Company&apos;s general insurance business across Kenya.
          </p>
          <p>
            You will find and win new clients, grow existing accounts, and work closely with brokers,
            agents and our underwriting team to deliver cover that fits our clients&apos; needs. Your
            work will contribute directly to Monarch&apos;s growth, profitability and service to
            customers.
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
          <div>
            <h4>How to apply</h4>
            <p>
              Send your CV and application letter to{' '}
              <a href={`mailto:${RECRUITMENT_EMAIL}`}>{RECRUITMENT_EMAIL}</a>, with &ldquo;
              {role.subject}&rdquo; in the subject line. Applications are reviewed on a rolling basis,
              and only shortlisted candidates will be contacted.
            </p>
            <p className="cr-role-note">
              The Monarch Insurance Company does not charge any fee at any stage of recruitment. If
              anyone asks you for payment in Monarch&apos;s name, please report it to{' '}
              <a href={`mailto:${RECRUITMENT_EMAIL}`}>{RECRUITMENT_EMAIL}</a>.
            </p>
          </div>
          <a className="cr-btn" href={applyHref(role.subject)}>
            Apply for {role.location}
          </a>
        </div>
      </div>
    </details>
  )
}

export default function Careers() {
  const pageRef = useRef(null)
  useReveal(pageRef)

  return (
    <div className="cr-page" id="careers" ref={pageRef}>
      <section className="cr-hero" aria-labelledby="cr-hero-title">
        <div className="cr-wrap cr-hero-grid">
          <div className="cr-hero-copy">
            <p className="cr-kicker cr-reveal">Careers at Monarch</p>
            <h1 id="cr-hero-title" className="cr-reveal">
              <span>A career where</span>
              <span>you make a difference.</span>
            </h1>
            <p className="cr-hero-lead cr-reveal">
              We don&apos;t just work in insurance. We help people protect everything they&apos;ve
              worked for, everything they love and everything they&apos;re building, because we are{' '}
              <em>A Friend for Life</em>.
            </p>
          </div>

          <aside className="cr-hero-aside cr-reveal" aria-label="Open roles snapshot">
            <p className="cr-hero-aside-label">Open now</p>
            <p className="cr-hero-aside-count">
              <strong>02</strong>
              <span>roles hiring</span>
            </p>
            <ul>
              <li>
                <span>Business Development Officer</span>
                <span>Mombasa</span>
              </li>
              <li>
                <span>Business Development Officer</span>
                <span>Nairobi</span>
              </li>
            </ul>
            <a className="cr-hero-aside-link" href="#open-roles">
              View openings
            </a>
          </aside>
        </div>

        <svg className="cr-wave" viewBox="0 0 1440 56" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0,28 C240,56 480,0 720,22 C960,44 1200,56 1440,18 L1440,56 L0,56 Z" />
          <path
            className="cr-wave-line"
            d="M0,28 C240,56 480,0 720,22 C960,44 1200,56 1440,18"
          />
        </svg>
      </section>

      <section className="cr-principles" aria-labelledby="cr-principles-title">
        <div className="cr-wrap">
          <header className="cr-section-head cr-section-head-wide cr-reveal">
            <div>
              <p className="cr-kicker cr-kicker-dark">How we work</p>
              <h2 id="cr-principles-title">The Way We Work</h2>
            </div>
            <p>
              These principles shape how we show up for customers, for each other, and for the work
              in front of us.
            </p>
          </header>

          <ol className="cr-principle-list">
            {principles.map((item, index) => (
              <li key={item.title} className="cr-reveal" style={{ '--cr-delay': `${index * 80}ms` }}>
                <span className="cr-principle-index" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="cr-principle-copy">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="cr-roles" id="open-roles" aria-labelledby="cr-roles-title">
        <div className="cr-wrap">
          <header className="cr-section-head cr-reveal">
            <p className="cr-kicker cr-kicker-dark">Open roles</p>
            <h2 id="cr-roles-title">Current Opportunities</h2>
            <p>
              Expand an opening to read the full role, then apply directly to our recruitment team.
            </p>
          </header>

          <div className="cr-role-list">
            {roles.map((role, index) => (
              <RoleListing key={role.id} role={role} index={index} />
            ))}
          </div>
        </div>
      </section>

      <section className="cr-voices" aria-labelledby="cr-voices-title">
        <div className="cr-wrap">
          <header className="cr-section-head cr-section-head-wide cr-reveal">
            <div>
              <p className="cr-kicker cr-kicker-dark">From the team</p>
              <h2 id="cr-voices-title">Employee Testimonials</h2>
            </div>
            <p>Hear from colleagues across Monarch about what it means to work here.</p>
          </header>

          <div className="cr-voice-stage">
            <blockquote className="cr-voice-featured cr-reveal">
              <span className="cr-voice-mark" aria-hidden="true">
                “
              </span>
              <p>{voices[0].quote}</p>
              <footer>
                <span className="cr-voice-avatar" aria-hidden="true">
                  {initials(voices[0].name)}
                </span>
                <div>
                  <cite>{voices[0].name}</cite>
                  <span className="cr-voice-role">Monarch Insurance</span>
                </div>
              </footer>
            </blockquote>

            <ul className="cr-voice-grid">
              {voices.slice(1).map((voice, index) => (
                <li
                  key={voice.name}
                  className="cr-reveal"
                  style={{ '--cr-delay': `${(index + 1) * 90}ms` }}
                >
                  <blockquote>
                    <p>&ldquo;{voice.quote}&rdquo;</p>
                    <footer>
                      <span className="cr-voice-avatar" aria-hidden="true">
                        {initials(voice.name)}
                      </span>
                      <cite>{voice.name}</cite>
                    </footer>
                  </blockquote>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="cr-join" aria-labelledby="cr-join-title">
        <div className="cr-wrap cr-join-inner cr-reveal">
          <div>
            <p className="cr-kicker">Join the team</p>
            <h2 id="cr-join-title">Ready to grow with Monarch?</h2>
            <p>
              Apply for an open role above, or send your CV to{' '}
              <a href={`mailto:${RECRUITMENT_EMAIL}`}>{RECRUITMENT_EMAIL}</a> if you&apos;d like to be
              considered for future opportunities.
            </p>
          </div>
          <div className="cr-join-actions">
            <a className="cr-btn" href={`mailto:${RECRUITMENT_EMAIL}?subject=Career%20enquiry`}>
              Email recruitment
            </a>
            <Link className="cr-btn-ghost" to="/contact">
              Contact Monarch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
