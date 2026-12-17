import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ServiceAreasGrid from './components/ServiceAreasGrid'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Residential from './pages/Residential'
import Commercial from './pages/Commercial'
import Maintenance from './pages/Maintenance'
import Contact from './pages/Contact'
import ACRepairBeasleyTX from './pages/ACRepairBeasleyTX'
import CitySEOPage from './pages/CitySEOPage'
import FurnaceSEOPage from './pages/FurnaceSEOPage'
import Giveaway from './pages/Giveaway'
import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Layout({ children }) {
  const { pathname } = useLocation()
  const isGiveaway = pathname === '/giveaway'

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {children}
      </main>
      {!isGiveaway && <ServiceAreasGrid />}
      {!isGiveaway && <Footer />}
    </div>
  )
}

export default function App() {
  const seoCities = ['bellville', 'boling-iago', 'brookshire', 'columbus', 'eagle-lake', 'east-bernard', 'el-campo', 'fulshear', 'katy', 'needville', 'orchard', 'pleak', 'richmond', 'rosenberg', 'sealy', 'simonton', 'sugar-land', 'wallis', 'wharton', 'beasley']

  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/residential" element={<Residential />} />
          <Route path="/services/commercial" element={<Commercial />} />
          <Route path="/services/maintenance" element={<Maintenance />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/giveaway" element={<Giveaway />} />
          <Route path="/ac-repair-beasley-tx" element={<ACRepairBeasleyTX />} />
          
          {/* Explicit routes for all AC Repair SEO cities */}
          {seoCities.map(citySlug => (
            <Route key={`ac-${citySlug}`} path={`/ac-repair-${citySlug}-tx`} element={<CitySEOPage citySlug={citySlug} />} />
          ))}

          {/* Explicit routes for all Furnace Repair SEO cities */}
          {seoCities.map(citySlug => (
            <Route key={`furnace-${citySlug}`} path={`/furnace-repair-${citySlug}-tx`} element={<FurnaceSEOPage citySlug={citySlug} />} />
          ))}
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
