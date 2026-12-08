import Footer from '../components/Footer'
import HeroCarousel from '../components/home/HeroCarousel'
import InsuranceSearch from '../components/home/InsuranceSearch'
import ProductGrid from '../components/home/ProductGrid'
import StatisticsBand from '../components/home/StatisticsBand'
import LatestNews from '../components/home/LatestNews'
import '../components/home/home.css'

const Home = () => {
  return (
    <div className="mh">
      <HeroCarousel />
      <div className="mh-assist">
        <InsuranceSearch />
      </div>
      <ProductGrid />
      <StatisticsBand />
      <LatestNews />
      <Footer />
    </div>
  )
}

export default Home
