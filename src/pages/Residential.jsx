import { Link } from 'react-router-dom'
import { Home as HomeIcon, Phone, Shield, Zap, Thermometer, Wind, Wrench, CheckCircle2, ArrowRight } from 'lucide-react'
import { FadeUp, SlideLeft, SlideRight, StaggerContainer, StaggerItem } from '../components/Animations'

const services = [
  {
    icon: <Zap className="w-8 h-8 text-camo-gold" />,
    title: 'AC Repair & Diagnostics',
    description: 'Fast, accurate diagnosis and repair for all AC makes and models. Our technicians arrive equipped to handle most repairs on the first visit.',
  },
  {
    icon: <Thermometer className="w-8 h-8 text-camo-gold" />,
    title: 'Heating System Repair',
    description: 'Full heating service including furnaces, heat pumps, and more. We keep your family warm when Texas winters hit.',
  },
  {
    icon: <Wrench className="w-8 h-8 text-camo-gold" />,
    title: 'System Replacement',
    description: 'When replacement is truly needed, we match you with the right system for your home and budget — never upsell.',
  },
  {
    icon: <HomeIcon className="w-8 h-8 text-camo-gold" />,
    title: 'New Installation',
    description: 'Professional installation for new construction and home additions. Properly sized and installed for maximum efficiency.',
  },
  {
    icon: <Wind className="w-8 h-8 text-camo-gold" />,
    title: 'Mini-Split Systems',
    description: 'Ductless mini-split installation and service for any space — garages, additions, converted rooms, and more.',
  },
  {
    icon: <Shield className="w-8 h-8 text-camo-gold" />,
    title: 'Emergency Service',
    description: '24/7 emergency response — we answer every call, day or night. No answering machine, no voicemail.',
  },
]

const whyChooseUs = [
  'We repair before we replace — saving you money',
  'Honest diagnosis with upfront pricing',
  'Same-day service available for most repairs',
  'Fully licensed and insured technicians',
  'We service all brands and models',
  '24/7 emergency availability',
]

export default function Residential() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 overflow-hidden bg-camo-black">
        <div className="absolute inset-0">
          <img src="/real_8_lennox.png" alt="Residential HVAC Service" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-camo-black via-camo-black/85 to-transparent" />
        </div>
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <HomeIcon className="w-4 h-4 text-camo-gold" />
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Residential HVAC</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream leading-tight tracking-wide mb-6">
              Your Home Comfort<br />
              <span className="text-gold-gradient">Is Our Mission</span>
            </h1>
            <p className="text-camo-cream/70 text-lg leading-relaxed mb-8">
              We service all residential HVAC systems in Greater Houston — from quick repairs
              to complete system installations. Whether your AC quit in a Texas summer or your
              heater stopped working, we respond fast and fix it right.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact" className="btn-gold flex items-center justify-center gap-2">
                Get a Free Quote <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="tel:8328472817" className="btn-outline-gold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> (832) 847-2817
              </a>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-4 tracking-wide">
              Our Residential <span className="text-gold-gradient">Services</span>
            </h2>
            <div className="section-divider" />
            <p className="text-camo-cream/60 mt-4 max-w-xl mx-auto">
              Complete home comfort solutions — from emergency repairs to brand new installations.
            </p>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <StaggerItem key={service.title}>
                <div className="camo-card h-full group hover:border-camo-gold/40 transition-all duration-300">
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                    {service.icon}
                  </div>
                  <h3 className="font-heading text-camo-gold text-lg tracking-wider uppercase mb-3">
                    {service.title}
                  </h3>
                  <p className="text-camo-cream/70 text-sm leading-relaxed">{service.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-camo-black relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideLeft>
              <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
                <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Why Camouflage HVAC</span>
              </div>
              <h2 className="font-heading text-4xl font-bold text-camo-cream mb-6 tracking-wide">
                We Put <span className="text-gold-gradient">Your Home First</span>
              </h2>
              <p className="text-camo-cream/70 leading-relaxed mb-8">
                At Camouflage HVAC, we understand that your home is your sanctuary. That's why we treat every
                job with the care and respect your home deserves. Our recommendations are based on what makes
                sense for you, your equipment, and your budget — never on what makes us the most money.
              </p>
              <div className="space-y-3">
                {whyChooseUs.map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-camo-gold flex-shrink-0" />
                    <span className="text-camo-cream/80 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </SlideLeft>

            <SlideRight>
              <div
                className="overflow-hidden"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
              >
                <img src="/real_7_multiminisplit.png" alt="Residential HVAC system" className="w-full h-80 lg:h-96 object-cover" />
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
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-6 tracking-wide">
              AC Quit in the <span className="text-gold-gradient">Texas Heat?</span>
            </h2>
            <p className="text-camo-cream/70 text-lg mb-10 max-w-xl mx-auto">
              Don't sweat it — Camouflage HVAC is one call away.
              24/7 emergency service, honest pricing, fast response.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-gold flex items-center justify-center">
                Request Service
              </Link>
              <a href="tel:8328472817" className="btn-outline-gold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> (832) 847-2817
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
