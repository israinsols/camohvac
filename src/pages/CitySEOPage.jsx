import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Phone, Shield, Zap, Thermometer, CheckCircle2, ArrowRight, AlertTriangle, MapPin, Wrench } from 'lucide-react'
import { FadeUp, SlideLeft, SlideRight, StaggerContainer, StaggerItem } from '../components/Animations'

const commonProblems = [
  'AC running but not cooling',
  'AC completely stopped working',
  'Weak airflow from vents',
  'Frozen evaporator coils',
  'Refrigerant leaks',
  'Low refrigerant',
  'Failed capacitors',
  'Electrical and control problems',
  'Compressor problems',
  'Condenser fan failures',
  'Blower motor problems',
  'Thermostat problems',
  'Clogged condensate drains',
  'Water leaking around the indoor unit',
  'High indoor humidity',
  'Uneven temperatures throughout the home'
]

// Helper to capitalize city names properly
function formatCityName(slug) {
  if (!slug) return ''
  return slug
    .split('-')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ')
}

export default function CitySEOPage({ citySlug }) {
  const cityName = formatCityName(citySlug) || 'Beasley'

  useEffect(() => {
    document.title = `AC Repair ${cityName} TX | 24/7 Service | Camouflage HVAC`
    
    let metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', `Need AC repair in ${cityName}, TX? Camouflage HVAC offers $75 diagnostics, same-day service, 24/7 emergency HVAC and free second opinions. Call 832-847-2817.`)
    }
    
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', `https://camohvac.net/ac-repair-${citySlug || 'beasley'}-tx/`)
    
    return () => {
      document.title = "Camouflage HVAC | Houston's Honest Heating & Air"
      if (canonical) document.head.removeChild(canonical)
    }
  }, [citySlug, cityName])

  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 overflow-hidden bg-camo-black">
        <div className="absolute inset-0">
          <img src="/real_residential.png" alt={`AC Repair ${cityName} TX`} className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-camo-black via-camo-black/85 to-transparent" />
        </div>
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-camo-gold" />
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">{cityName}, TX</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream leading-tight tracking-wide mb-6">
              AC Repair in <br />
              <span className="text-gold-gradient">{cityName}, TX</span>
            </h1>
            <p className="font-bold text-camo-gold text-xl mb-4">
              Local AC Repair - $75 Diagnostics - Same-Day Service - 24/7 Emergency HVAC
            </p>
            <p className="text-camo-cream/70 text-lg leading-relaxed mb-8">
              When your AC stops cooling in {cityName}, you shouldn't have to wait days to get someone out. 
              Camouflage HVAC provides professional AC repair in {cityName}, Texas, with same-day service available 
              and 24/7 emergency HVAC service when you need us most.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="tel:8328472817" className="btn-gold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Call (832) 847-2817
              </a>
              <Link to="/contact" className="btn-outline-gold flex items-center justify-center gap-2">
                Schedule Service <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Offers & Services */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <SlideLeft>
              <h2 className="font-heading text-3xl font-bold text-camo-cream mb-6">$75 AC Diagnostic Service Calls in {cityName}</h2>
              <p className="text-camo-cream/70 mb-4">
                Having AC trouble? We offer <strong>$75 AC diagnostic service calls in {cityName}</strong>. Our technician will inspect and diagnose the system to determine what's causing the problem.
              </p>
              
              <h2 className="font-heading text-3xl font-bold text-camo-cream mt-12 mb-6">24/7 Emergency AC Repair in {cityName}</h2>
              <p className="text-camo-cream/70 mb-4">
                Air conditioners don't always break during normal business hours. Camouflage HVAC offers <strong>24/7 emergency HVAC service in {cityName}</strong> for cooling problems that can't wait until the next business day.
              </p>
            </SlideLeft>
            <SlideRight>
              <div className="bg-camo-black/50 border border-camo-gold/20 p-8 rounded-sm">
                <h3 className="font-heading text-2xl text-camo-gold mb-6">Common AC Problems We Repair</h3>
                <div className="space-y-3">
                  {commonProblems.map((problem, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-camo-gold flex-shrink-0 mt-0.5" />
                      <span className="text-camo-cream/80 text-sm">{problem}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SlideRight>
          </div>
        </div>
      </section>
      
      {/* Emergency CTA */}
      <section className="py-20 bg-camo-olive relative overflow-hidden">
        <div className="absolute inset-0 bg-camo-black/70" />
        <div className="camo-overlay" style={{ opacity: 0.15 }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeUp>
            <h2 className="font-heading text-4xl font-bold text-camo-cream mb-6">
              Need AC Repair in <span className="text-gold-gradient">{cityName}?</span>
            </h2>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
              <a href="tel:8328472817" className="btn-gold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> Call Camouflage HVAC
              </a>
              <Link to="/contact" className="btn-outline-gold flex items-center justify-center">
                Request Service
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
