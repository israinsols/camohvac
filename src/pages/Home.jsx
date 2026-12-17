import { Link } from 'react-router-dom'
import Hero from '../components/Hero'
import ReviewsSlideshow from '../components/ReviewsSlideshow'
import PhotoGallery from '../components/PhotoGallery'
import { Home as HomeIcon, Building2, Wrench, ShieldCheck, Target, CircleDollarSign, Clock, MapPin, ChevronRight, Phone } from 'lucide-react'
import { FadeUp, FadeIn, SlideLeft, SlideRight, StaggerContainer, StaggerItem } from '../components/Animations'

const services = [
  {
    id: 'residential',
    icon: <HomeIcon className="w-10 h-10 text-camo-gold" />,
    title: 'Residential HVAC',
    description: 'Keep your home comfortable year-round with our expert repair, maintenance, and installation services.',
    features: ['AC Repair & Installation', 'Heating Systems', 'Mini-Split Systems', 'Emergency Service'],
    image: '/real_9_rooftop.png',
  },
  {
    id: 'commercial',
    icon: <Building2 className="w-10 h-10 text-camo-gold" />,
    title: 'Commercial HVAC',
    description: 'Reliable climate control solutions designed for businesses of all sizes to ensure optimal operations.',
    features: ['Rooftop Equipment', 'Multi-Unit Properties', 'Preventive Contracts', 'Emergency Response'],
    image: '/real_8_lennox.png',
  },
  {
    id: 'maintenance',
    icon: <ShieldCheck className="w-10 h-10 text-camo-gold" />,
    title: 'Maintenance Plans',
    description: 'Preventative care to extend the life of your equipment and catch problems before they become costly.',
    features: ['Seasonal Tune-Ups', 'Filter Replacement', 'Priority Scheduling', 'Discounted Repairs'],
    image: '/Maintenance.png',
  },
]

const whyUs = [
  {
    icon: <Target className="w-12 h-12 mx-auto" />,
    title: 'Repair Before Replace',
    text: 'A 15-year-old system isn\'t automatically dead. We\'ve serviced systems 60+ years old. If it can be fixed, we\'ll fix it.',
  },
  {
    icon: <CircleDollarSign className="w-12 h-12 mx-auto" />,
    title: 'Your Money, Our Respect',
    text: 'We treat every dollar like it\'s our own. No upsells, no unnecessary replacements, no inflated quotes.',
  },
  {
    icon: <Clock className="w-12 h-12 mx-auto" />,
    title: '24/7 Emergency Line',
    text: 'AC quit in the middle of a Texas summer? We answer every call, day or night. Call (832) 847-2817.',
  },
  {
    icon: <MapPin className="w-12 h-12 mx-auto" />,
    title: 'Locally Owned',
    text: 'Founded in Houston in 2024 by HVAC veterans who wanted to do things differently — the right way.',
  },
]

export default function Home() {
  return (
    <>
      {/* Hero */}
      <Hero />

      {/* Why Choose Us */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-4 tracking-wide">
              Why <span className="text-gold-gradient">Camouflage HVAC</span>?
            </h2>
            <div className="section-divider" />
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {whyUs.map((item) => (
              <StaggerItem key={item.title}>
                <div className="camo-card text-center group h-full">
                  <div className="text-5xl mb-5 group-hover:scale-110 transition-transform duration-300 inline-block">
                    {item.icon}
                  </div>
                  <h3 className="font-heading text-camo-gold text-lg tracking-wider mb-3 uppercase">
                    {item.title}
                  </h3>
                  <p className="text-camo-cream/70 text-sm leading-relaxed">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-24 bg-camo-black relative overflow-hidden" id="services-preview">
        <div className="absolute inset-0 bg-gradient-to-b from-camo-warm/30 to-camo-black" />
        <div className="camo-overlay" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-4 tracking-wide">
              Our <span className="text-gold-gradient">Services</span>
            </h2>
            <div className="section-divider" />
            <p className="text-camo-cream/60 mt-4 max-w-xl mx-auto">
              Complete residential and commercial HVAC solutions for Greater Houston.
            </p>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => (
              <StaggerItem key={service.id}>
                <div
                  className="group relative overflow-hidden border border-camo-olive/30 hover:border-camo-gold/50 transition-all duration-500 h-full"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 16px) 0, 100% 16px, 100% 100%, 16px 100%, 0 calc(100% - 16px))' }}
                >
                  {/* Image */}
                  <div className="h-52 overflow-hidden relative">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-camo-black/60" />
                    <div className="absolute top-4 left-4 p-2 bg-camo-black/80 rounded-sm">
                      {service.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="bg-camo-warm p-6">
                    <h3 className="font-heading text-xl text-camo-gold tracking-wider uppercase mb-3">
                      {service.title}
                    </h3>
                    <p className="text-camo-cream/70 text-sm leading-relaxed mb-5">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6">
                      {service.features.map((f) => (
                        <li key={f} className="text-camo-cream/60 text-xs flex items-center gap-2">
                          <ChevronRight className="w-3 h-3 text-camo-gold flex-shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <Link
                      to="/services"
                      id={`home-service-${service.id}-link`}
                      className="btn-gold text-sm inline-block w-full text-center"
                    >
                      Learn More
                    </Link>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          <FadeUp className="text-center mt-12" delay={0.2}>
            <Link to="/services" id="home-all-services-btn" className="btn-outline-gold">
              View All Services
            </Link>
          </FadeUp>
        </div>
      </section>

      {/* About snippet */}
      <section className="py-24 relative overflow-hidden bg-camo-olive/10">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <SlideLeft>
              <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
                <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Our Story</span>
              </div>
              <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-6 leading-tight tracking-wide">
                Built on <span className="text-gold-gradient">Honesty.</span><br />
                Driven by <span className="text-gold-gradient">Results.</span>
              </h2>
              <p className="text-camo-cream/70 leading-relaxed mb-6">
                Camouflage HVAC was founded in 2024 with a simple goal: take care of customers the way we believe they should be taken care of. After working in the HVAC industry and seeing how company policies can dictate solutions, we wanted to do things differently.
              </p>
              <blockquote className="border-l-4 border-camo-gold pl-6 mb-8">
                <p className="text-camo-cream italic text-lg leading-relaxed">
                  "We want every customer to walk away thinking, 'They gave me an honest answer and treated my money like it was their own.'"
                </p>
              </blockquote>
              <Link to="/about" id="home-about-btn" className="btn-gold">
                Our Full Story
              </Link>
            </SlideLeft>

            {/* Image */}
            <SlideRight>
              <div className="relative">
                <div
                  className="overflow-hidden"
                  style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
                >
                  <img
                    src="/real_commercial_close.png"
                    alt="HVAC repair specialist"
                    className="w-full h-80 lg:h-96 object-cover"
                  />
                </div>
                {/* Gold accent badge */}
                <div className="absolute -bottom-6 -left-6 bg-camo-gold text-camo-black p-6 font-heading"
                  style={{ clipPath: 'polygon(8px 0%, 100% 0%, calc(100% - 8px) 100%, 0% 100%)' }}
                >
                  <div className="text-3xl font-bold">60+</div>
                  <div className="text-xs uppercase tracking-wider font-semibold">Yr Systems<br/>Serviced</div>
                </div>
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* Reviews Slideshow */}
      <ReviewsSlideshow />

      {/* Gallery */}
      <PhotoGallery />

      {/* CTA Section */}
      <section className="py-24 bg-camo-olive relative overflow-hidden">
        <div className="absolute inset-0 bg-camo-black/70" />
        <div className="camo-overlay" style={{ opacity: 0.15 }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeUp>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-6 tracking-wide">
              Ready to Get <span className="text-gold-gradient">Comfortable?</span>
            </h2>
            <p className="text-camo-cream/70 text-lg mb-10 max-w-xl mx-auto">
              Don't sweat it — Camouflage HVAC is one call away.
              Honest service, fair pricing, and 24/7 emergency response.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" id="home-cta-contact-btn" className="btn-gold flex items-center justify-center">
                Request Service
              </Link>
              <a href="tel:8328472817" id="home-cta-call-btn" className="btn-outline-gold flex items-center justify-center gap-2">
                <Phone className="w-5 h-5" /> (832) 847-2817
              </a>
            </div>
          </FadeUp>
        </div>
      </section>
    </>
  )
}
