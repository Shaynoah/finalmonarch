import { useParams } from 'react-router-dom'
import Footer from '../components/Footer'

export default function ArticlePage() {
  const { slug } = useParams()
  return (
    <main id="main-content">
      <h1>{slug}</h1>
      <Footer />
    </main>
  )
}
