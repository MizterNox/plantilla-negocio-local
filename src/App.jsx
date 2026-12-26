import siteData from './config/siteData.json'
import Catalog from './components/Catalog'
import Footer from './components/Footer'
import Hero from './components/Hero'
import Location from './components/Location'
import Navbar from './components/Navbar'
import Reviews from './components/Reviews'
import TrustBar from './components/TrustBar'
import WhatsAppFloat from './components/WhatsAppFloat'

export default function App() {
  return (
    <div className="min-h-screen bg-bg text-dark overflow-x-hidden">
      <Navbar site={siteData} />
      <main>
        <Hero site={siteData} />
        <TrustBar site={siteData} />
        <Catalog site={siteData} />
        <Reviews site={siteData} />
        <Location site={siteData} />
      </main>
      <Footer site={siteData} />
      <WhatsAppFloat site={siteData} />
    </div>
  )
}
