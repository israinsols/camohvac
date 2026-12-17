import { Link } from 'react-router-dom'
import ReviewsSlideshow from '../components/ReviewsSlideshow'
import { Target, Wrench, Handshake, Lightbulb, Phone } from 'lucide-react'
import { FadeUp, FadeIn, SlideLeft, SlideRight, StaggerContainer, StaggerItem } from '../components/Animations'

const timeline = [
  { year: '2024', title: 'Founded', text: 'Camouflage HVAC founded with a mission to provide honest, customer-first HVAC service in Houston.' },
  { year: '2024', title: 'West Houston Focus', text: 'Established primary service area on Houston\'s west side with rapid response capability.' },
  { year: '2025', title: 'Growing Family', text: 'Expanding our team while maintaining the personal touch of a locally owned business.' },
  { year: 'Now', title: 'Your Comfort Matters', text: 'Serving hundreds of homeowners and commercial clients across Greater Houston.' },
]

const values = [
  { icon: <Target className="w-10 h-10 text-camo-gold" />, title: 'Honesty First', text: 'We never recommend what you don\'t need. Our advice is based on your equipment, your budget, and what genuinely makes sense for you.' },
  { icon: <Wrench className="w-10 h-10 text-camo-gold" />, title: 'Repair Over Replace', text: 'A 20-year-old system isn\'t automatically a replacement. We\'ve worked on equipment running for 60+ years. If it can be fixed, we\'ll fix it.' },
  { icon: <Handshake className="w-10 h-10 text-camo-gold" />, title: 'True Partnership', text: 'We treat every customer like a neighbor. Your home is important to us, and we show up with that attitude every single time.' },
  { icon: <Lightbulb className="w-10 h-10 text-camo-gold" />, title: 'Education Not Pressure', text: 'We explain everything clearly. When replacement truly is the better option, we\'ll explain exactly why and help you find the right fit.' },
]

export default function About() {
  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 overflow-hidden bg-camo-black">
        <div className="absolute inset-0">
          <img src="/real_commercial_close.png" alt="About Camouflage HVAC" className="w-full h-full object-cover opacity-30" />
          <div className="absolute inset-0 bg-gradient-to-r from-camo-black via-camo-black/80 to-transparent" />
        </div>
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">About Us</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream leading-tight tracking-wide mb-6">
              About <span className="text-gold-gradient">Camouflage HVAC</span>
            </h1>
            <p className="text-camo-cream/70 text-lg leading-relaxed">
              We're not your typical HVAC company. We're a locally owned team of professionals who
              believe that honest service and customer respect should never be negotiable.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Main Story */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideLeft>
              <h2 className="font-heading text-4xl font-bold text-camo-cream mb-8 tracking-wide">
                Our <span className="text-gold-gradient">Story</span>
              </h2>
              <div className="space-y-5 text-camo-cream/75 leading-relaxed">
                <p>
                  Camouflage HVAC was founded in 2024 with a simple goal: take care of customers
                  the way we believe they should be taken care of. After working in the HVAC industry
                  and seeing how company policies can sometimes dictate what solutions are offered to
                  a customer, we wanted to do things differently.
                </p>
                <p>
                  At Camouflage HVAC, our recommendations are based on what makes sense for
                  <strong className="text-camo-cream"> you</strong>, your equipment, and your budget.
                  We are a locally owned HVAC company serving the Greater Houston area, with a
                  primary focus on Houston's west side.
                </p>
                <p>
                  We provide complete residential and commercial HVAC services, from everyday repairs
                  and preventative maintenance to full system replacements, new installations,
                  mini-splits, rooftop equipment, and commercial HVAC solutions.
                </p>
              </div>
            </SlideLeft>
            <SlideRight>
              <div
                className="overflow-hidden"
                style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
              >
                <img src="/real_maintenance.png" alt="Camouflage HVAC team" className="w-full h-80 lg:h-96 object-cover" />
              </div>
              {/* Floating quote */}
              <div className="absolute -bottom-8 -right-4 lg:-right-8 bg-camo-black border border-camo-gold/40 p-6 max-w-xs shadow-gold">
                <div className="text-camo-gold text-3xl font-heading mb-2">"</div>
                <p className="text-camo-cream text-sm italic leading-relaxed">
                  Honest answer and treated my money like it was their own.
                </p>
                <div className="text-camo-gold/60 text-xs mt-2 font-heading tracking-wider">— OUR PROMISE</div>
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* Repair Before Replace */}
      <section className="py-24 bg-camo-black relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideRight
              className="overflow-hidden order-2 lg:order-1"
              style={{ clipPath: 'polygon(0 0, calc(100% - 20px) 0, 100% 20px, 100% 100%, 20px 100%, 0 calc(100% - 20px))' }}
            >
              <img src="/real_commercial_close.png" alt="Repairing old HVAC system" className="w-full h-80 lg:h-96 object-cover" />
            </SlideRight>
            <SlideLeft className="order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
                <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Our Philosophy</span>
              </div>
              <h2 className="font-heading text-4xl font-bold text-camo-cream mb-6 tracking-wide">
                We Believe in <span className="text-gold-gradient">Repairing Before Replacing</span>
              </h2>
              <div className="space-y-4 text-camo-cream/75 leading-relaxed">
                <p>
                  One of the biggest things that sets Camouflage HVAC apart is our approach to
                  older equipment. A system being 10, 15, or even 20+ years old doesn't automatically
                  mean it needs to be replaced.
                </p>
                <p>
                  We've worked on HVAC equipment that's been in service for more than 60 years.
                  If your system can reasonably be repaired and you want to keep it running,
                  we'll do everything we can to make that happen.
                </p>
                <p>
                  And when replacement truly is the better option, we'll explain why — clearly,
                  honestly, without pressure — and help you find a solution that fits your needs.
                </p>
              </div>
              <div className="mt-8 bg-camo-gold/10 border-l-4 border-camo-gold p-6">
                <p className="font-heading text-camo-cream text-lg tracking-wide">
                  "We fix what other companies want to replace."
                </p>
              </div>
            </SlideLeft>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="text-center mb-16">
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-4 tracking-wide">
              What We <span className="text-gold-gradient">Stand For</span>
            </h2>
            <div className="section-divider" />
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((value) => (
              <StaggerItem key={value.title}>
                <div className="camo-card flex gap-6 h-full">
                  <div className="text-4xl flex-shrink-0">{value.icon}</div>
                  <div>
                    <h3 className="font-heading text-camo-gold text-lg tracking-wider uppercase mb-2">
                      {value.title}
                    </h3>
                    <p className="text-camo-cream/70 text-sm leading-relaxed">{value.text}</p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-24 bg-camo-black relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold text-camo-cream mb-4 tracking-wide">
              Our <span className="text-gold-gradient">Journey</span>
            </h2>
            <div className="section-divider" />
          </FadeUp>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-16 sm:left-24 top-0 bottom-0 w-px bg-camo-gold/30" />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <FadeUp key={i} delay={i * 0.15}>
                  <div className="flex gap-8 items-start relative">
                    {/* Year bubble */}
                    <div className="w-16 sm:w-24 flex-shrink-0 text-right">
                      <span className="font-heading text-camo-gold font-bold text-sm sm:text-base tracking-wider">
                        {item.year}
                      </span>
                    </div>
                    {/* Dot */}
                    <div className="relative z-10 mt-1">
                      <div className="w-4 h-4 bg-camo-gold border-2 border-camo-black flex-shrink-0" />
                    </div>
                    {/* Content */}
                    <div className="flex-1 pb-2">
                      <h3 className="font-heading text-camo-cream text-lg tracking-wider uppercase mb-2">
                        {item.title}
                      </h3>
                      <p className="text-camo-cream/60 text-sm leading-relaxed">{item.text}</p>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <ReviewsSlideshow />

      {/* CTA */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <FadeUp className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-6 tracking-wide">
            Ready to Experience the <span className="text-gold-gradient">Difference?</span>
          </h2>
          <p className="text-camo-cream/70 text-lg mb-10 max-w-xl mx-auto">
            Bring us the problem — we'll find the solution. That's the Camouflage HVAC promise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/contact" id="about-contact-btn" className="btn-gold flex items-center justify-center">
              Contact Us Today
            </Link>
            <a href="tel:8328472817" id="about-call-btn" className="btn-outline-gold flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> (832) 847-2817
            </a>
          </div>
        </FadeUp>
      </section>
    </>
  )
}
