import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { contact, headOffice } from '../../data/contact'
import {
  agentPortalLabel,
  companyLinks,
  isCurrentPath,
  mainNav,
  sectionIsCurrent,
} from '../../data/navigation'
import { ArrowIcon, ChevronIcon, CloseIcon, MailIcon, PhoneIcon, UserIcon } from './Icons'
import Logo from './Logo'

const phone = headOffice.phones.find((entry) => entry.main) || headOffice.phones[0]

const focusableSelector = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'

const helpLinks = [
  ...companyLinks.filter((item) => item.href === '/contact' || item.href === '/faqs'),
  ...companyLinks.filter((item) => item.href !== '/contact' && item.href !== '/faqs'),
]

export default function MobileMenu({ open, onClose, pathname, hash, panelRef }) {
  const current = mainNav.find((section) => sectionIsCurrent(section, pathname))
  const [expandedSection, setExpandedSection] = useState(current?.id || null)
  const [expandedGroup, setExpandedGroup] = useState(null)

  useEffect(() => {
    if (!open) return
    setExpandedSection(current?.id || null)
    setExpandedGroup(null)
  }, [open, current?.id])

  useEffect(() => {
    if (!open) return undefined
    const root = panelRef.current
    if (!root) return undefined

    const items = () => [...root.querySelectorAll(focusableSelector)]
    const frame = window.requestAnimationFrame(() => {
      root.querySelector('[aria-label="Close menu"]')?.focus()
    })

    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onClose()
        return
      }
      if (event.key !== 'Tab') return
      const list = items()
      if (!list.length) return
      const first = list[0]
      const last = list[list.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      window.cancelAnimationFrame(frame)
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose, panelRef])

  const toggleSection = (id) => {
    setExpandedSection((prev) => (prev === id ? null : id))
    setExpandedGroup(null)
  }

  const toggleGroup = (key) => {
    setExpandedGroup((prev) => (prev === key ? null : key))
  }

  return (
    <div
      className={`mobile-menu${open ? ' is-open' : ''}`}
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      inert={open ? undefined : true}
    >
      <div className="mobile-menu-bar">
        <Logo />
        <button type="button" className="menu-button" aria-label="Close menu" onClick={onClose}>
          <CloseIcon />
        </button>
      </div>

      <div className="mobile-menu-body">
        <section className="mobile-block" aria-labelledby="mobile-actions-title">
          <h2 id="mobile-actions-title" className="mobile-block-title">
            Quick actions
          </h2>
          <div className="mobile-actions">
            <a
              className="header-btn header-btn-buy"
              href={contact.bimaBot}
              target="_blank"
              rel="noopener noreferrer"
              onClick={onClose}
            >
              <UserIcon />
              <span>Buy now</span>
            </a>
            <a
              className="header-btn header-btn-quote"
              href={contact.quotationPortal}
              target="_blank"
              rel="noopener noreferrer"
            >
              Get a quote
            </a>
            <Link className="header-btn header-btn-claim" to={contact.claimsRoute} onClick={onClose}>
              Report a claim
            </Link>
          </div>
        </section>

        <section className="mobile-block" aria-labelledby="mobile-products-title">
          <h2 id="mobile-products-title" className="mobile-block-title">
            Insurance products
          </h2>
          <p className="mobile-block-lead">Choose a category, then open the cover you need.</p>

          <div className="mobile-sections">
            {mainNav.map((section) => {
              const isSectionOpen = expandedSection === section.id
              return (
                <div
                  key={section.id}
                  className={`mobile-section${isSectionOpen ? ' is-open' : ''}`}
                >
                  <button
                    type="button"
                    className="mobile-section-button"
                    aria-expanded={isSectionOpen}
                    onClick={() => toggleSection(section.id)}
                  >
                    <span>{section.label}</span>
                    <ChevronIcon />
                  </button>

                  {isSectionOpen ? (
                    <div className="mobile-section-panel">
                      {section.overview ? (
                        <Link
                          to={section.overview.href}
                          className="mobile-overview"
                          aria-current={
                            isCurrentPath(section.overview.href, pathname, hash) ? 'page' : undefined
                          }
                          onClick={onClose}
                        >
                          <span>{section.overview.label}</span>
                          <ArrowIcon />
                        </Link>
                      ) : null}

                      {section.groups.map((group) => {
                        const groupKey = `${section.id}-${group.title}`
                        const isGroupOpen = expandedGroup === groupKey
                        return (
                          <div
                            key={groupKey}
                            className={`mobile-group${isGroupOpen ? ' is-open' : ''}`}
                          >
                            <button
                              type="button"
                              className="mobile-group-button"
                              aria-expanded={isGroupOpen}
                              onClick={() => toggleGroup(groupKey)}
                            >
                              <span>{group.title}</span>
                              <ChevronIcon />
                            </button>

                            {isGroupOpen ? (
                              <div className="mobile-group-panel">
                                {group.href ? (
                                  <Link
                                    to={group.href}
                                    className="mobile-link is-strong"
                                    onClick={onClose}
                                  >
                                    View all {group.title.toLowerCase()}
                                  </Link>
                                ) : null}
                                {group.items.map((item) => {
                                  const currentLink = isCurrentPath(item.href, pathname, hash)
                                  return (
                                    <Link
                                      key={`${item.href}-${item.label}`}
                                      to={item.href}
                                      className={`mobile-link${item.strong ? ' is-strong' : ''}`}
                                      aria-current={currentLink ? 'page' : undefined}
                                      onClick={onClose}
                                    >
                                      {item.label}
                                    </Link>
                                  )
                                })}
                              </div>
                            ) : null}
                          </div>
                        )
                      })}
                    </div>
                  ) : null}
                </div>
              )
            })}
          </div>
        </section>

        <section className="mobile-block" aria-labelledby="mobile-help-title">
          <h2 id="mobile-help-title" className="mobile-block-title">
            Help & company
          </h2>
          <nav className="mobile-company" aria-label="Help and company">
            {helpLinks.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="mobile-company-link"
                aria-current={isCurrentPath(item.href, pathname, hash) ? 'page' : undefined}
                onClick={onClose}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <a
            className="mobile-portal"
            href={contact.agentPortal}
            target="_blank"
            rel="noopener noreferrer"
          >
            <span>{agentPortalLabel}</span>
            <ArrowIcon />
          </a>
        </section>

        <div className="mobile-reach">
          <p className="mobile-reach-label">Need to talk to us?</p>
          <a href={phone.tel}>
            <PhoneIcon />
            <span>{phone.display}</span>
          </a>
          <a href={`mailto:${contact.email}`}>
            <MailIcon />
            <span>{contact.email}</span>
          </a>
        </div>
      </div>
    </div>
  )
}
