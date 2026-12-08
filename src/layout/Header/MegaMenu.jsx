import { Link } from 'react-router-dom'
import { isCurrentPath } from '../../data/navigation'

export default function MegaMenu({ section, pathname, hash }) {
  if (!section) return null

  const columnCount = Math.min(Math.max(section.groups.length, 1), 4)

  return (
    <div
      className={`mega mega-${section.id}`}
      id={`mega-${section.id}`}
      role="region"
      aria-label={section.label}
    >
      <div className="bar-inner mega-inner">
        <div className="mega-main">
          <div className="mega-main-head">
            <p className="mega-kicker">{section.label}</p>
            {section.overview ? (
              <Link to={section.overview.href} className="mega-overview">
                {section.overview.label}
                <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>

          <div className={`mega-groups mega-groups-${columnCount}`}>
            {section.groups.map((group) => (
              <div className="mega-group" key={`${section.id}-${group.title}`}>
                {group.href ? (
                  <Link to={group.href} className="mega-group-title">
                    {group.title}
                  </Link>
                ) : (
                  <p className="mega-group-title is-static">{group.title}</p>
                )}
                <ul className="mega-group-links">
                  {group.items.map((item) => {
                    const current = isCurrentPath(item.href, pathname, hash)
                    return (
                      <li key={`${item.href}-${item.label}`}>
                        <Link
                          to={item.href}
                          className={`mega-link${item.strong ? ' is-strong' : ''}${current ? ' is-current' : ''}`}
                          aria-current={current ? 'page' : undefined}
                        >
                          <span className="mega-link-label">{item.label}</span>
                        </Link>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
