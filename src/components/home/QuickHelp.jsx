import { Link } from 'react-router-dom'
import { contact } from '../../data/contact'
import SectionHeading from './SectionHeading'
import { useInView } from './useInView'

const actions = [
  {
    label: 'Get Insurance',
    note: 'Start a quotation',
    href: contact.quotationPortal,
    external: true,
    icon: 'shield',
  },
  {
    label: 'Renew My Cover',
    note: 'Talk to us about an existing policy',
    href: '/contact',
    icon: 'refresh',
  },
  {
    label: 'Report a Claim',
    note: 'Open a claim',
    href: '/report-claim',
    icon: 'file',
  },
  {
    label: 'Explore Products',
    note: 'General and life covers',
    href: '#mh-products',
    icon: 'grid',
  },
  {
    label: 'Contact Support',
    note: 'Call or write to us',
    href: '/contact',
    icon: 'chat',
  },
  {
    label: 'Become an Agent',
    note: 'Open the agent portal',
    href: contact.agentPortal,
    external: true,
    icon: 'agent',
  },
]

function Icon({ name }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: '1.6', strokeLinecap: 'round', strokeLinejoin: 'round' }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      {name === 'shield' && (
        <>
          <path {...common} d="M12 3.5l7 3v4.5c0 4.4-2.9 7.4-7 9-4.1-1.6-7-4.6-7-9V6.5l7-3z" />
          <path {...common} d="M9 12l2 2 4-4" />
        </>
      )}
      {name === 'refresh' && (
        <>
          <path {...common} d="M20 12a8 8 0 1 1-2.2-5.5" />
          <path {...common} d="M20 4v5h-5" />
        </>
      )}
      {name === 'file' && (
        <>
          <path {...common} d="M7 3.5h7l4 4V20a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1z" />
          <path {...common} d="M14 3.5V8h4M9 13h6M9 17h4" />
        </>
      )}
      {name === 'grid' && (
        <>
          <rect {...common} x="4" y="4" width="6.5" height="6.5" rx="1" />
          <rect {...common} x="13.5" y="4" width="6.5" height="6.5" rx="1" />
          <rect {...common} x="4" y="13.5" width="6.5" height="6.5" rx="1" />
          <rect {...common} x="13.5" y="13.5" width="6.5" height="6.5" rx="1" />
        </>
      )}
      {name === 'chat' && (
        <>
          <path {...common} d="M5 6.5h14v9H8l-3 2.5v-2.5H5z" />
          <path {...common} d="M8.5 10.5h7M8.5 13h4" />
        </>
      )}
      {name === 'agent' && (
        <>
          <circle {...common} cx="12" cy="8" r="3" />
          <path {...common} d="M5.5 19c1.2-2.6 3.4-4 6.5-4s5.3 1.4 6.5 4" />
        </>
      )}
    </svg>
  )
}

export default function QuickHelp() {
  const [ref, shown] = useInView(0.2)

  return (
    <section className={`mh-help${shown ? ' is-in' : ''}`} aria-labelledby="mh-help-title" ref={ref}>
      <div className="mh-wrap">
        <SectionHeading
          id="mh-help-title"
          title="How can we help you?"
          text="Everything you need, just a few clicks away."
        />
        <ul className="mh-help-grid">
          {actions.map((action) => {
            const inner = (
              <>
                <span className="mh-help-icon"><Icon name={action.icon} /></span>
                <span className="mh-help-copy">
                  <span className="mh-help-label">{action.label}</span>
                  <span className="mh-help-note">{action.note}</span>
                </span>
                <span className="mh-help-go" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </>
            )
            return (
              <li key={action.label}>
                {action.external ? (
                  <a className="mh-help-card" href={action.href} target="_blank" rel="noopener noreferrer">{inner}</a>
                ) : action.href.startsWith('#') ? (
                  <a className="mh-help-card" href={action.href}>{inner}</a>
                ) : (
                  <Link className="mh-help-card" to={action.href}>{inner}</Link>
                )}
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
