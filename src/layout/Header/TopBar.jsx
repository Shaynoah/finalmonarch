import { Link } from 'react-router-dom'
import { contact, headOffice } from '../../data/contact'
import { agentPortalLabel, companyLinks, isCurrentPath } from '../../data/navigation'
import { ArrowIcon, MailIcon, PhoneIcon } from './Icons'

const phone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

export default function TopBar({ pathname, hash, barRef }) {
  return (
    <div className="topbar" ref={barRef}>
      <div className="bar-inner topbar-inner">
        <div className="topbar-contact">
          <a className="topbar-link" href={phone.tel}>
            <PhoneIcon />
            <span>{phone.display}</span>
          </a>
          <a className="topbar-link topbar-email" href={`mailto:${contact.email}`}>
            <MailIcon />
            <span>{contact.email}</span>
          </a>
        </div>
        <nav className="topbar-nav" aria-label="Company">
          {companyLinks.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`topbar-link${isCurrentPath(item.href, pathname, hash) ? ' is-current' : ''}`}
              aria-current={isCurrentPath(item.href, pathname, hash) ? 'page' : undefined}
            >
              {item.label}
            </Link>
          ))}
          <span className="topbar-rule" aria-hidden="true" />
          <a className="topbar-link topbar-portal" href={contact.agentPortal} target="_blank" rel="noopener noreferrer">
            <span>{agentPortalLabel}</span>
            <ArrowIcon />
          </a>
        </nav>
      </div>
    </div>
  )
}
