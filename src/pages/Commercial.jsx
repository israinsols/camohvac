import { Link } from 'react-router-dom'
import { Building2, Phone, Shield, Wrench, Thermometer, Users, Clock, CheckCircle2, ArrowRight } from 'lucide-react'
import { FadeUp, SlideLeft, SlideRight, StaggerContainer, StaggerItem } from '../components/Animations'

const services = [
  {
    icon: <Wrench className="w-8 h-8 text-camo-gold" />,
    title: 'Commercial Repairs',
    description: 'Minimize downtime with fast, effective commercial HVAC repairs. We understand that every hour without AC costs your business money.',
  },
  {
    icon: <Building2 className="w-8 h-8 text-camo-gold" />,
    title: 'Rooftop Equipment',
    description: 'Installation, maintenance, and repair of commercial rooftop units. We handle all major brands and configurations.',
  },
  {
    icon: <Users className="w-8 h-8 text-camo-gold" />,
    title: 'Multi-Unit Properties',
    description: 'Comprehensive solutions for apartment complexes, condos, and multi-tenant properties. Single point of contact for all your HVAC needs.',
  },
  {
    icon: <Thermometer className="w-8 h-8 text-camo-gold" />,
    title: 'New Commercial Installation',
    description: 'Full installation services for commercial buildings, offices, and tenant build-outs. Properly engineered for your space.',
  },
  {
    icon: <Shield className="w-8 h-8 text-camo-gold" />,
    title: 'Preventive Maintenance Contracts',
    description: 'Scheduled maintenance to keep your systems running efficiently and avoid costly emergency breakdowns.',
  },
  {
    icon: <Clock className="w-8 h-8 text-camo-gold" />,
    title: 'Emergency Commercial Response',
    description: 'Priority emergency service for commercial clients. We understand the urgency of keeping your business operational.',
  },
]

const industries = [
  'Offices & Corporate Buildings',
  'Retail Stores & Shopping Centers',
  'Restaurants & Food Service',
  'Medical & Dental Offices',
  'Warehouses & Industrial',
  'Apartment Complexes',
]

export default function Commercial() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 overflow-hidden bg-camo-black">
        <div className="absolute inset-0">
          <img src="/real_9_rooftop.png" alt="Commercial HVAC Service" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-camo-black via-camo-black/85 to-transparent" />
        </div>
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <Building2 className="w-4 h-4 text-camo-gold" />
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Commercial HVAC</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream leading-tight tracking-wide mb-6">
              Keeping Your Business<br />
              <span className="text-gold-gradient">Comfortable & Productive</span>
            </h1>
            <p className="text-camo-cream/70 text-lg leading-relaxed mb-8">
              From small offices to large commercial properties, we provide comprehensive
              HVAC solutions built for business. Our commercial team handles complex systems,
              multi-unit properties, and rooftop equipment with the same honesty we bring to every job.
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
              Commercial <span className="text-gold-gradient">Solutions</span>
            </h2>
            <div className="section-divider" />
            <p className="text-camo-cream/60 mt-4 max-w-xl mx-auto">
              Comprehensive HVAC services designed to keep your business running smoothly.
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

      {/* Industries We Serve */}
      <section className="py-24 bg-camo-black relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideLeft>
              <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
                <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Industries We Serve</span>
              </div>
              <h2 className="font-heading text-4xl font-bold text-camo-cream mb-6 tracking-wide">
                Trusted by <span className="text-gold-gradient">Local Businesses</span>
              </h2>
              <p className="text-camo-cream/70 leading-relaxed mb-8">
                We provide HVAC solutions for a wide range of commercial clients across Greater Houston.
                Our team understands the unique needs of each industry and delivers tailored solutions
                that keep your operations running smoothly.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {industries.map((industry) => (
                  <div key={industry} className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-camo-gold flex-shrink-0" />
                    <span className="text-camo-cream/80 text-sm">{industry}</span>
                  </div>
                ))}
              </div>
            </SlideLeft>

            <SlideRight>
              <div
                className="overflow-hidden"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
              >
                <img src="/real_commercial_close.png" alt="Commercial HVAC installation" className="w-full h-80 lg:h-96 object-cover" />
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
              Commercial HVAC <span className="text-gold-gradient">Emergency?</span>
            </h2>
            <p className="text-camo-cream/70 text-lg mb-10 max-w-xl mx-auto">
              Don't let HVAC problems disrupt your business. We provide priority
              emergency service for commercial clients — 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-gold flex items-center justify-center">
                Schedule Service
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
