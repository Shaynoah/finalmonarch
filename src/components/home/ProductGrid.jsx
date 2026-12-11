import { Link } from 'react-router-dom'
import MediaFrame from './MediaFrame'
import { productMedia } from './homeMedia'
import { useInView } from './useInView'

const products = [
  {
    name: 'Motor Insurance',
    text: 'Private Cars, Commercial Vehicles, PSV and Motorcycles.',
    href: '/general-insurance#motor-insurance',
    media: 'motor',
  },
  {
    name: 'Life & Pensions',
    text: 'Loan & Mortgage, Life Cover and Pension Plans.',
    href: '/life-insurance',
    media: 'life',
  },
  {
    name: 'Business Cover',
    text: 'Liability, Property, Engineering, Workplace, Cargo Covers and Many More.',
    href: '/general-insurance#business-cover',
    media: 'business',
  },
  {
    name: 'Home & Personal Cover',
    text: 'Home, Personal Accident, Personal Belongings and Many More.',
    href: '/general-insurance#home-personal',
    media: 'home',
  },
  {
    name: 'Bonds',
    text: 'Tender, Performance, Immigration and NEA Bonds.',
    href: '/general-insurance#bonds',
    media: 'bonds',
  },
]

export default function ProductGrid() {
  const [ref, shown] = useInView(0.15)

  return (
    <section className="mh-products" id="mh-products" aria-labelledby="mh-products-title">
      <div className="mh-wrap">
        <header className="mh-products-intro">
          <div>
            <p className="mh-products-kicker">Our insurance solutions</p>
            <h2 id="mh-products-title">
              <span>Protection for</span>
              <span>What Matters Most</span>
            </h2>
          </div>
        </header>
        <ul className={`mh-product-grid${shown ? ' is-in' : ''}`} ref={ref}>
          {products.map((product) => (
            <li key={product.href} className={`mh-product-item mh-product-item-${product.media}`}>
              <Link className={`mh-product mh-product-${product.media}`} to={product.href}>
                <span className="mh-product-media">
                  <MediaFrame media={productMedia[product.media]} decorative />
                </span>
                <span className="mh-product-body">
                  <span className="mh-product-name">{product.name}</span>
                  <span className="mh-product-note">{product.text}</span>
                  <span className="mh-product-cta">
                    <span>Explore Covers</span>
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path
                        d="M7 17L17 7M9 7h8v8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link className="mh-btn mh-products-cta" to="/general-insurance">
          View All Insurance Products
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </section>
  )
}
