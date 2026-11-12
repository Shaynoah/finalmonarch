import { Link } from 'react-router-dom'
import { contact, headOffice } from '../../data/contact'
import { isCurrentPath } from '../../data/navigation'

const phone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

export default function MegaMenu({ section, pathname, hash }) {
  if (!section) return null

  return (
    <div className="mega" id={`mega-${section.id}`} role="region" aria-label={section.label}>
      <div className="bar-inner mega-inner">
        <div className="mega-main">
          <p className="mega-kicker">{section.label}</p>
          <ul className="mega-links">
            {section.links.map((item) => {
              const current = isCurrentPath(item.href, pathname, hash)
              return (
                <li key={item.href}>
                  <Link
                    to={item.href}
                    className={`mega-link${item.strong ? ' is-strong' : ''}${current ? ' is-current' : ''}`}
                    aria-current={current ? 'page' : undefined}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
        <aside className="mega-card">
          <p className="mega-card-title">{section.shortcut.title}</p>
          <p className="mega-card-text">{section.shortcut.text}</p>
          {section.shortcut.kind === 'call' ? (
            <a className="mega-call" href={phone.tel}>
              {section.shortcut.label}
            </a>
          ) : (
            <a className="mega-quote" href={contact.quotationPortal} target="_blank" rel="noopener noreferrer">
              {section.shortcut.label}
            </a>
          )}
        </aside>
      </div>
    </div>
  )
}
