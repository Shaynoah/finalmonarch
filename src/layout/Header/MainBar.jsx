import { Link } from 'react-router-dom'
import { contact } from '../../data/contact'
import { mainNav, sectionIsCurrent } from '../../data/navigation'
import { ChevronIcon, MenuIcon, UserIcon } from './Icons'
import Logo from './Logo'
import MegaMenu from './MegaMenu'

export default function MainBar({ openId, pathname, hash, onToggle, onOpenMobile, triggerRefs }) {
  const openSection = mainNav.find((section) => section.id === openId) || null

  return (
    <div className="mainbar">
      <div className="bar-inner mainbar-inner">
        <Logo />
        <nav className="main-nav" aria-label="Main">
          {mainNav.map((section) => {
            const open = openId === section.id
            const current = sectionIsCurrent(section, pathname)
            return (
              <button
                key={section.id}
                type="button"
                className={`main-trigger${open || current ? ' is-current' : ''}${open ? ' is-open' : ''}`}
                aria-expanded={open}
                aria-controls={`mega-${section.id}`}
                ref={(node) => {
                  triggerRefs.current[section.id] = node
                }}
                onClick={() => onToggle(section.id)}
              >
                <span>{section.label}</span>
                <ChevronIcon />
              </button>
            )
          })}
        </nav>
        <div className="main-actions">
          <a
            className="header-btn header-btn-buy"
            href={contact.bimaBot}
            target="_blank"
            rel="noopener noreferrer"
          >
            <UserIcon />
            <span>Buy Now</span>
          </a>
          <Link className="header-btn header-btn-claim" to={contact.claimsRoute}>
            Report a Claim
          </Link>
          <a className="header-btn header-btn-quote" href={contact.quotationPortal} target="_blank" rel="noopener noreferrer">
            Get a Quote
          </a>
        </div>
        <button type="button" className="menu-button" aria-label="Open menu" onClick={onOpenMobile}>
          <MenuIcon />
        </button>
      </div>
      <MegaMenu section={openSection} pathname={pathname} hash={hash} />
    </div>
  )
}
