import Footer from '../components/Footer.jsx'
import Header from '../components/Header.jsx'
import Section3 from '../components/Section3.jsx'

export default function Products() {
  return (
    <div className="min-h-screen bg-[#070a14] font-sans text-[#eef1fb] selection:bg-[#2f6bff]/30 selection:text-white">
      <Header />
      <main>
        <Section3 standalone />
      </main>
      <Footer />
    </div>
  )
}
