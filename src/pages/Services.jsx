import { Link } from 'react-router-dom'
import { Home as HomeIcon, Building2, Wrench, AlertTriangle, Phone, ChevronRight } from 'lucide-react'
import { FadeUp, SlideLeft, SlideRight, StaggerContainer, StaggerItem } from '../components/Animations'

const services = [
  {
    id: 'residential',
    icon: <HomeIcon className="w-10 h-10 text-camo-gold" />,
    title: 'Residential HVAC',
    tagline: 'Your home comfort is our mission',
    description: 'We service all residential HVAC systems in the Greater Houston area — from quick repairs to complete system installations. Whether your AC quit in the middle of a Texas summer or your heater stopped working, we respond fast and fix it right.',
    image: '/real_9_rooftop.png',
    link: '/services/residential',
    items: [
      { name: 'AC Repair & Diagnostics', desc: 'Fast, accurate diagnosis and repair for all AC makes and models.' },
      { name: 'Heating System Repair', desc: 'Full heating service including furnaces, heat pumps, and more.' },
      { name: 'System Replacement', desc: 'When replacement is truly needed, we match you with the right system.' },
      { name: 'New Installation', desc: 'Professional installation for new construction and additions.' },
      { name: 'Mini-Split Systems', desc: 'Ductless mini-split installation and service for any space.' },
      { name: 'Emergency Service', desc: '24/7 emergency response — we answer every call.' },
    ],
  },
  {
    id: 'commercial',
    icon: <Building2 className="w-10 h-10 text-camo-gold" />,
    title: 'Commercial HVAC',
    tagline: 'Keeping your business comfortable & productive',
    description: 'From small offices to large commercial properties, we provide comprehensive HVAC solutions built for business. Our commercial team handles complex systems, multi-unit properties, and rooftop equipment with the same honesty we bring to every job.',
    image: '/real_8_lennox.png',
    link: '/services/commercial',
    items: [
      { name: 'Commercial Repairs', desc: 'Minimize downtime with fast, effective commercial HVAC repairs.' },
      { name: 'Rooftop Equipment', desc: 'Installation, maintenance, and repair of commercial rooftop units.' },
      { name: 'Multi-Unit Properties', desc: 'Comprehensive solutions for apartment complexes and multi-tenant properties.' },
      { name: 'New Commercial Installation', desc: 'Full installation services for commercial buildings and tenant build-outs.' },
      { name: 'Preventive Maintenance Contracts', desc: 'Scheduled maintenance to keep your systems running efficiently.' },
      { name: 'Emergency Commercial Response', desc: 'Priority emergency service for commercial clients.' },
    ],
  },
  {
    id: 'maintenance',
    icon: <Wrench className="w-10 h-10 text-camo-gold" />,
    title: 'Maintenance Plans',
    tagline: 'Prevent problems before they happen',
    description: 'Our maintenance plans are designed to extend the life of your HVAC system, improve energy efficiency, and prevent costly emergency breakdowns. Regular maintenance is the single best investment you can make in your comfort system.',
    image: '/real_7_multiminisplit.png',
    link: '/services/maintenance',
    items: [
      { name: 'Spring/Fall Tune-Ups', desc: 'Seasonal maintenance to prep your system before peak demand.' },
      { name: 'Filter Replacement', desc: 'Regular filter service to maintain air quality and efficiency.' },
      { name: 'Coil Cleaning', desc: 'Cleaning evaporator and condenser coils for peak performance.' },
      { name: 'Refrigerant Check', desc: 'Checking and adjusting refrigerant levels as needed.' },
      { name: 'Priority Scheduling', desc: 'Plan members get priority scheduling and faster response times.' },
      { name: 'Discounted Repair Rates', desc: 'Save on any repairs needed between scheduled visits.' },
    ],
  },
]

export default function Services() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 overflow-hidden bg-camo-black">
        <div className="absolute inset-0">
          <img src="/real_9_rooftop.png" alt="HVAC Services" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-camo-black via-camo-black/85 to-transparent" />
        </div>
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Services</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream leading-tight tracking-wide mb-6">
              Complete HVAC <span className="text-gold-gradient">Solutions</span><br />
              for Houston
            </h1>
            <p className="text-camo-cream/70 text-lg leading-relaxed">
              Residential, commercial, and preventive maintenance — all delivered with
              honest recommendations and expert craftsmanship.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Service Sections */}
      {services.map((service, index) => (
        <section
          key={service.id}
          id={`service-${service.id}`}
          className={`py-24 relative overflow-hidden ${index % 2 === 0 ? 'bg-camo-warm' : 'bg-camo-black'}`}
        >
          <div className="camo-overlay" />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-start ${index % 2 !== 0 ? 'lg:grid-flow-col' : ''}`}>
              {/* Image */}
              <SlideRight className={`${index % 2 !== 0 ? 'lg:order-2' : ''}`}>
                <div
                  className="overflow-hidden mb-6"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
                >
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-72 lg:h-96 object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>

                {/* Emergency CTA box */}
                <div className="bg-camo-gold/10 border border-camo-gold/30 p-6">
                  <div className="flex items-center gap-3 mb-3">
                    <AlertTriangle className="w-6 h-6 text-camo-gold" />
                    <h4 className="font-heading text-camo-gold tracking-wider uppercase">Need Emergency Service?</h4>
                  </div>
                  <p className="text-camo-cream/70 text-sm mb-4">
                    We answer every call 24/7. No answering machine, no after-hours voicemail.
                  </p>
                  <a href="tel:8328472817" id={`service-${service.id}-emergency-call`} className="btn-gold text-sm inline-flex items-center gap-2">
                    <Phone className="w-4 h-4" /> (832) 847-2817
                  </a>
                </div>
              </SlideRight>

              {/* Content */}
              <SlideLeft className={`${index % 2 !== 0 ? 'lg:order-1' : ''}`}>
                <div className="inline-flex items-center gap-3 mb-4">
                  {service.icon}
                  <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-3 py-1.5">
                    <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">{service.tagline}</span>
                  </div>
                </div>
                <h2 className="font-heading text-4xl font-bold text-camo-cream mb-4 tracking-wide">
                  {service.title}
                </h2>
                <div className="w-16 h-1 bg-camo-gold mb-6"
                  style={{ clipPath: 'polygon(4px 0%, 100% 0%, calc(100% - 4px) 100%, 0% 100%)' }}
                />
                <p className="text-camo-cream/70 leading-relaxed mb-8">{service.description}</p>

                {/* Service items grid */}
                <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {service.items.map((item) => (
                    <StaggerItem key={item.name}>
                      <div className="flex gap-2">
                        <ChevronRight className="w-4 h-4 text-camo-gold flex-shrink-0 mt-0.5" />
                        <div>
                          <div className="font-heading text-camo-cream text-sm tracking-wider uppercase mb-1">
                            {item.name}
                          </div>
                          <div className="text-camo-cream/55 text-xs leading-relaxed">{item.desc}</div>
                        </div>
                      </div>
                    </StaggerItem>
                  ))}
                </StaggerContainer>

                <div className="mt-8 flex flex-col sm:flex-row gap-4">
                  <Link to={service.link} id={`service-${service.id}-details-btn`} className="btn-gold">
                    Learn More
                  </Link>
                  <Link to="/contact" id={`service-${service.id}-quote-btn`} className="btn-outline-gold">
                    Get a Free Quote
                  </Link>
                </div>
              </SlideLeft>
            </div>
          </div>
        </section>
      ))}

      {/* Why Trust Us */}
      <section className="py-24 bg-camo-olive/20 relative overflow-hidden">
        <div className="camo-overlay" />
        <FadeUp className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-4 tracking-wide">
            The <span className="text-gold-gradient">Camouflage Difference</span>
          </h2>
          <div className="section-divider" />
          <p className="text-camo-cream/60 mt-6 max-w-2xl mx-auto text-lg">
            The camouflage branding may help us stand out from the typical HVAC company —
            but it's the way we take care of our customers that we want you to remember.
          </p>
          <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" id="services-contact-cta" className="btn-gold">
              Schedule Service
            </Link>
            <Link to="/about" id="services-about-cta" className="btn-outline-gold">
              Learn About Us
            </Link>
          </div>
        </FadeUp>
      </section>
    </>
  )
}
