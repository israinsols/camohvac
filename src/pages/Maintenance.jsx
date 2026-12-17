import { Link } from 'react-router-dom'
import { Shield, Phone, Calendar, Filter, Droplets, Thermometer, Clock, DollarSign, CheckCircle2, ArrowRight } from 'lucide-react'
import { FadeUp, SlideLeft, SlideRight, StaggerContainer, StaggerItem } from '../components/Animations'

const plans = [
  {
    icon: <Calendar className="w-8 h-8 text-camo-gold" />,
    title: 'Spring/Fall Tune-Ups',
    description: 'Seasonal maintenance to prep your system before peak demand. We check, clean, and optimize your system for the season ahead.',
  },
  {
    icon: <Filter className="w-8 h-8 text-camo-gold" />,
    title: 'Filter Replacement',
    description: 'Regular filter service to maintain air quality and system efficiency. Clean filters mean better airflow and lower energy bills.',
  },
  {
    icon: <Droplets className="w-8 h-8 text-camo-gold" />,
    title: 'Coil Cleaning',
    description: 'Cleaning evaporator and condenser coils for peak performance. Dirty coils reduce efficiency and can cause system failures.',
  },
  {
    icon: <Thermometer className="w-8 h-8 text-camo-gold" />,
    title: 'Refrigerant Check',
    description: 'Checking and adjusting refrigerant levels as needed. Proper refrigerant levels are critical for cooling performance.',
  },
  {
    icon: <Clock className="w-8 h-8 text-camo-gold" />,
    title: 'Priority Scheduling',
    description: 'Plan members get priority scheduling and faster response times. Skip the line when you need service most.',
  },
  {
    icon: <DollarSign className="w-8 h-8 text-camo-gold" />,
    title: 'Discounted Repair Rates',
    description: 'Save on any repairs needed between scheduled visits. Our maintenance members enjoy exclusive pricing.',
  },
]

const benefits = [
  'Extended system lifespan — avoid premature replacements',
  'Improved energy efficiency — lower utility bills',
  'Fewer unexpected breakdowns — peace of mind',
  'Better indoor air quality — healthier home',
  'Priority scheduling — faster service when you need it',
  'Discounted repairs — save money on any issues',
]

export default function Maintenance() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 overflow-hidden bg-camo-black">
        <div className="absolute inset-0">
          <img src="/real_7_multiminisplit.png" alt="HVAC Maintenance Service" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-camo-black via-camo-black/85 to-transparent" />
        </div>
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <Shield className="w-4 h-4 text-camo-gold" />
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Maintenance Plans</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream leading-tight tracking-wide mb-6">
              Prevent Problems<br />
              <span className="text-gold-gradient">Before They Happen</span>
            </h1>
            <p className="text-camo-cream/70 text-lg leading-relaxed mb-8">
              Our maintenance plans are designed to extend the life of your HVAC system,
              improve energy efficiency, and prevent costly emergency breakdowns. Regular
              maintenance is the single best investment you can make in your comfort system.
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
              What's Included <span className="text-gold-gradient">In Our Plans</span>
            </h2>
            <div className="section-divider" />
            <p className="text-camo-cream/60 mt-4 max-w-xl mx-auto">
              Comprehensive maintenance services to keep your HVAC system running at its best.
            </p>
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {plans.map((plan) => (
              <StaggerItem key={plan.title}>
                <div className="camo-card h-full group hover:border-camo-gold/40 transition-all duration-300">
                  <div className="mb-4 group-hover:scale-110 transition-transform duration-300 inline-block">
                    {plan.icon}
                  </div>
                  <h3 className="font-heading text-camo-gold text-lg tracking-wider uppercase mb-3">
                    {plan.title}
                  </h3>
                  <p className="text-camo-cream/70 text-sm leading-relaxed">{plan.description}</p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-24 bg-camo-black relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideLeft>
              <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
                <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">The Benefits</span>
              </div>
              <h2 className="font-heading text-4xl font-bold text-camo-cream mb-6 tracking-wide">
                Why <span className="text-gold-gradient">Regular Maintenance</span> Matters
              </h2>
              <p className="text-camo-cream/70 leading-relaxed mb-8">
                Think of maintenance like an oil change for your car — skipping it might be fine
                for a while, but eventually it leads to expensive problems. A well-maintained HVAC
                system runs more efficiently, lasts longer, and keeps your family more comfortable.
              </p>
              <div className="space-y-3">
                {benefits.map((item) => (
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
                <img src="/real_maintenance.png" alt="HVAC maintenance service" className="w-full h-80 lg:h-96 object-cover" />
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-camo-olive relative overflow-hidden">
        <div className="absolute inset-0 bg-camo-black/70" />
        <div className="camo-overlay" style={{ opacity: 0.15 }} />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeUp>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-6 tracking-wide">
              Ready to <span className="text-gold-gradient">Protect Your System?</span>
            </h2>
            <p className="text-camo-cream/70 text-lg mb-10 max-w-xl mx-auto">
              Join our maintenance plan today and save money while extending the life
              of your HVAC system. Ask about our seasonal specials.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-gold flex items-center justify-center">
                Start Your Plan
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
