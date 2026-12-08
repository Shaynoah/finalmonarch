import Footer from '../components/Footer'

const BlankProductPage = ({ title }) => {
  return (
    <>
      <section className="blank-product">
        <h1>{title}</h1>
      </section>
      <Footer />
    </>
  )
}

export default BlankProductPage
