import { useEffect } from 'react'
import { Link } from 'react-router-dom'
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
  'Uneven temperatures throughout the home',
  'AC systems running continuously',
  'Systems struggling to keep up during hot Texas weather',
  'Unusual noises or odors',
  'Older AC systems needing diagnosis or repair'
]

const recentWork = [
  {
    title: 'AC Repair - Beasley, TX',
    problem: 'System was running continuously but the house was still 80 degrees inside.',
    diagnosis: 'Found a clogged condensate drain and very dirty evaporator coils restricting airflow.',
    solution: 'Cleared the drain line, cleaned the coils, and restored proper airflow and cooling.'
  },
  {
    title: 'Emergency Service - Beasley, TX',
    problem: 'Air conditioner stopped working completely on a Saturday night.',
    diagnosis: 'Tested electrical components and found a failed dual run capacitor.',
    solution: 'Replaced the capacitor with a heavy-duty model. System was back up and running the same night.'
  },
  {
    title: 'Second Opinion - Beasley, TX',
    problem: 'Customer was told they needed a complete system replacement due to a "bad compressor."',
    diagnosis: 'We found a burnt wire at the compressor terminal and a faulty contactor, not a failed compressor.',
    solution: 'Repaired the wiring and replaced the contactor for a fraction of the cost of a new system.'
  }
]

export default function ACRepairBeasleyTX() {
  // Update SEO Meta tags for this specific page
  useEffect(() => {
    document.title = "AC Repair Beasley TX | 24/7 Service | Camouflage HVAC"
    
    // Attempt to update meta description if it exists
    let metaDescription = document.querySelector('meta[name="description"]')
    if (metaDescription) {
      metaDescription.setAttribute('content', 'Need AC repair in Beasley, TX? Camouflage HVAC offers $75 diagnostics, same-day service, 24/7 emergency HVAC and free second opinions. Call 832-847-2817.')
    }
    
    // Add canonical link for technical SEO
    let canonical = document.querySelector('link[rel="canonical"]')
    if (!canonical) {
      canonical = document.createElement('link')
      canonical.setAttribute('rel', 'canonical')
      document.head.appendChild(canonical)
    }
    canonical.setAttribute('href', 'https://camohvac.net/ac-repair-beasley-tx/')
    
    return () => {
      // Cleanup on unmount (optional, but good practice if navigating away)
      document.title = "Camouflage HVAC | Houston's Honest Heating & Air"
      if (canonical) document.head.removeChild(canonical)
    }
  }, [])

  return (
    <>
      {/* Page Hero */}
      <section className="relative py-32 overflow-hidden bg-camo-black">
        <div className="absolute inset-0">
          <img src="/real_residential.png" alt="AC Repair Beasley TX" className="w-full h-full object-cover opacity-25" />
          <div className="absolute inset-0 bg-gradient-to-r from-camo-black via-camo-black/85 to-transparent" />
        </div>
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="max-w-2xl">
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <MapPin className="w-4 h-4 text-camo-gold" />
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Beasley, TX</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream leading-tight tracking-wide mb-6">
              AC Repair in <br />
              <span className="text-gold-gradient">Beasley, TX</span>
            </h1>
            <p className="font-bold text-camo-gold text-xl mb-4">
              Local AC Repair - $75 Diagnostics - Same-Day Service - 24/7 Emergency HVAC
            </p>
            <p className="text-camo-cream/70 text-lg leading-relaxed mb-8">
              When your AC stops cooling in Beasley, you shouldn't have to wait days to get someone out. 
              Camouflage HVAC provides professional AC repair in Beasley, Texas, with same-day service available 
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
            <p className="text-camo-cream/50 mt-4 text-sm">Texas HVAC License: TACLB163551E</p>
          </FadeUp>
        </div>
      </section>

      {/* Main Content & Offers */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <SlideLeft>
              <h2 className="font-heading text-3xl font-bold text-camo-cream mb-6">$75 AC Diagnostic Service Calls in Beasley</h2>
              <p className="text-camo-cream/70 mb-4">
                Having AC trouble? We offer <strong>$75 AC diagnostic service calls in Beasley</strong>.
              </p>
              <p className="text-camo-cream/70 mb-4">
                Our technician will inspect and diagnose the system to determine what's causing the problem. Once we've identified the issue, we'll explain what we found and provide your repair options before additional work is performed.
              </p>
              <p className="text-camo-gold font-semibold mb-6">
                The $75 service-call price covers diagnosis only. Repairs and additional work are quoted separately.
              </p>

              <h2 className="font-heading text-3xl font-bold text-camo-cream mt-12 mb-6">24/7 Emergency AC Repair in Beasley</h2>
              <p className="text-camo-cream/70 mb-4">
                Air conditioners don't always break during normal business hours. Camouflage HVAC offers <strong>24/7 emergency HVAC service in Beasley</strong> for cooling problems that can't wait until the next business day.
              </p>
              <p className="text-camo-cream/70 mb-6">
                If your AC quits on a hot afternoon, late at night, over the weekend, or on a holiday, give us a call. We also offer <strong>same-day AC service when scheduling allows.</strong>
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
                <div className="mt-8 pt-8 border-t border-camo-gold/20 text-center">
                  <p className="text-camo-cream italic mb-4">Not sure what's wrong? That's what the diagnostic visit is for.</p>
                  <a href="tel:8328472817" className="btn-gold w-full flex justify-center">
                    Schedule a $75 Diagnostic
                  </a>
                </div>
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* Specific Issues Sections */}
      <section className="py-24 bg-camo-black relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="text-center mb-16">
             <h2 className="font-heading text-4xl font-bold text-camo-cream mb-4 tracking-wide">
              Expert <span className="text-gold-gradient">Diagnostics & Repair</span>
            </h2>
            <div className="section-divider" />
          </FadeUp>

          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <StaggerItem>
              <div className="camo-card h-full border border-camo-olive/30 hover:border-camo-gold/40 transition-colors">
                <Zap className="w-8 h-8 text-camo-gold mb-4" />
                <h3 className="font-heading text-xl text-camo-cream mb-3">AC Running but Not Cooling?</h3>
                <p className="text-camo-cream/70 text-sm mb-4">
                  An air conditioner can run normally at the thermostat while still failing to cool your home properly. There are many possible causes, including airflow restrictions, dirty coils, refrigerant problems, failed electrical components, ductwork issues, compressor problems, or other system faults.
                </p>
                <p className="text-camo-cream/70 text-sm">
                  Instead of guessing and replacing parts unnecessarily, we diagnose the system and determine what's actually causing the cooling problem.
                </p>
              </div>
            </StaggerItem>
            
            <StaggerItem>
              <div className="camo-card h-full border border-camo-olive/30 hover:border-camo-gold/40 transition-colors">
                <AlertTriangle className="w-8 h-8 text-camo-gold mb-4" />
                <h3 className="font-heading text-xl text-camo-cream mb-3">AC Completely Stopped Working?</h3>
                <p className="text-camo-cream/70 text-sm mb-4">
                  If your AC is completely dead, the problem doesn't automatically mean you need a new system. A no-cooling situation can sometimes be caused by a failed capacitor, contactor, thermostat, electrical problem, drain safety switch, blower issue, condenser fan problem, compressor failure, or another component.
                </p>
                <p className="text-camo-cream/70 text-sm">
                  Camouflage HVAC will troubleshoot the system, identify the failure, and explain the available options.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="camo-card h-full border border-camo-olive/30 hover:border-camo-gold/40 transition-colors">
                <Thermometer className="w-8 h-8 text-camo-gold mb-4" />
                <h3 className="font-heading text-xl text-camo-cream mb-3">Refrigerant Leaks & Low Refrigerant</h3>
                <p className="text-camo-cream/70 text-sm mb-4">
                  An AC system shouldn't routinely need refrigerant added. If a system is low on refrigerant, there may be a leak that needs to be investigated. 
                </p>
                <p className="text-camo-cream/70 text-sm">
                  Depending on the location of the leak, age of the equipment, refrigerant type, warranty status, and overall condition of the system, repair may or may not make financial sense. We'll explain what we find so you can make an informed decision.
                </p>
              </div>
            </StaggerItem>

            <StaggerItem>
              <div className="camo-card h-full border border-camo-olive/30 hover:border-camo-gold/40 transition-colors">
                <Wrench className="w-8 h-8 text-camo-gold mb-4" />
                <h3 className="font-heading text-xl text-camo-cream mb-3">AC Compressor Problems</h3>
                <p className="text-camo-cream/70 text-sm mb-4">
                  A compressor problem doesn't automatically mean the entire HVAC system must be replaced. We'll diagnose the system and determine whether the compressor itself has failed or whether another electrical, refrigerant, or system problem is affecting compressor operation.
                </p>
                <p className="text-camo-cream/70 text-sm">
                  If major repairs are needed, we'll discuss the cost of repairing the existing equipment compared with replacement.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Second Opinion & Older Systems */}
      <section className="py-24 bg-camo-olive/20 relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <SlideLeft>
              <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
                <Shield className="w-4 h-4 text-camo-gold" />
                <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Honest Assessment</span>
              </div>
              <h2 className="font-heading text-4xl font-bold text-camo-cream mb-6 tracking-wide">
                Told You Need a <span className="text-gold-gradient">New AC System?</span>
              </h2>
              <p className="text-camo-gold text-xl font-semibold mb-4">Get a Free Second Opinion.</p>
              <p className="text-camo-cream/70 leading-relaxed mb-6">
                If another HVAC company has told you that your system needs to be replaced, Camouflage HVAC offers <strong>free second opinions on major HVAC repair and replacement recommendations.</strong>
              </p>
              <p className="text-camo-cream/70 leading-relaxed mb-6">
                We believe an older system deserves a proper diagnosis just like a newer one. Some older systems should be replaced. Others can still be repaired economically. Our goal is to give you enough information to make the decision that makes the most sense for your home and budget.
              </p>
              <blockquote className="border-l-4 border-camo-gold pl-6 mb-8 py-2 bg-camo-black/30">
                <p className="text-camo-cream font-bold text-lg leading-relaxed">
                  Our approach is simple: Repair it when repairing it makes sense. Replace it when it doesn't.
                </p>
              </blockquote>
              <a href="tel:8328472817" className="btn-gold inline-flex items-center">
                Call for a Free Second Opinion
              </a>
            </SlideLeft>
            <SlideRight>
               <div className="bg-camo-black/60 p-8 border border-camo-gold/20">
                <h3 className="font-heading text-2xl text-camo-gold mb-6">We Work on Older AC Systems Too</h3>
                <p className="text-camo-cream/70 mb-4">
                  The age of an air conditioner is important, but age alone doesn't tell us whether a repair makes sense. We'll work on older equipment when a reasonable repair option exists.
                </p>
                <p className="text-camo-cream/70 mb-4">
                  When diagnosing an older system, we'll consider factors such as:
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
                  {['Overall equipment condition', 'Type and cost of the failed component', 'Refrigerant type', 'Repair cost', 'Equipment efficiency', 'Parts availability', 'Existing or potential refrigerant leaks', 'Previous repairs', 'Remaining warranty coverage', 'Likelihood of additional failures'].map(item => (
                    <li key={item} className="flex items-center gap-2 text-sm text-camo-cream/80">
                      <div className="w-1.5 h-1.5 rounded-full bg-camo-gold flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
                <p className="text-camo-cream/70 text-sm italic">
                  If replacement makes more financial sense, we'll tell you why. If repairing your existing equipment is reasonable, we'll give you that option too.
                </p>
              </div>
            </SlideRight>
          </div>
        </div>
      </section>

      {/* Local Service & Recent Work */}
      <section className="py-24 bg-camo-black relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <FadeUp className="text-center mb-16">
            <h2 className="font-heading text-4xl font-bold text-camo-cream mb-4 tracking-wide">
              Local HVAC Service in <span className="text-gold-gradient">Beasley</span>
            </h2>
            <div className="section-divider" />
            <p className="text-camo-cream/70 mt-6 max-w-3xl mx-auto text-lg">
              Camouflage HVAC is proud to serve homeowners and businesses throughout Beasley, Texas and the surrounding area. We're not just advertising in Beasley from across Houston. We regularly perform HVAC service right here in the community.
            </p>
          </FadeUp>

          <div className="mt-16">
            <h3 className="font-heading text-2xl text-camo-gold text-center mb-10 uppercase tracking-wider">Recent HVAC Work in Beasley</h3>
            <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentWork.map((work, idx) => (
                <StaggerItem key={idx}>
                  <div className="camo-card h-full bg-camo-warm/50">
                    <h4 className="font-heading text-xl text-camo-cream mb-4 border-b border-camo-gold/20 pb-3">{work.title}</h4>
                    <div className="space-y-4">
                      <div>
                        <span className="text-camo-gold text-xs uppercase tracking-wider font-bold">Problem:</span>
                        <p className="text-camo-cream/80 text-sm mt-1">{work.problem}</p>
                      </div>
                      <div>
                        <span className="text-camo-gold text-xs uppercase tracking-wider font-bold">Diagnosis:</span>
                        <p className="text-camo-cream/80 text-sm mt-1">{work.diagnosis}</p>
                      </div>
                      <div>
                        <span className="text-camo-gold text-xs uppercase tracking-wider font-bold">Solution:</span>
                        <p className="text-camo-cream/80 text-sm mt-1">{work.solution}</p>
                      </div>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>
      </section>

      {/* Why Choose Us & FAQs */}
      <section className="py-24 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <SlideLeft>
              <h2 className="font-heading text-3xl font-bold text-camo-cream mb-8">Why Choose Camouflage HVAC for AC Repair in Beasley?</h2>
              <div className="space-y-6">
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">Local Service</h3>
                  <p className="text-camo-cream/70">We regularly provide HVAC service in Beasley and the surrounding area.</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">$75 Diagnostics</h3>
                  <p className="text-camo-cream/70">Know what you're dealing with before deciding what to do next. Our $75 service call covers diagnosis; repairs are quoted separately.</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">Same-Day Service</h3>
                  <p className="text-camo-cream/70">When scheduling permits, we offer same-day AC service.</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">24/7 Emergency HVAC</h3>
                  <p className="text-camo-cream/70">HVAC emergencies don't follow business hours, and neither do we.</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">Free Second Opinions</h3>
                  <p className="text-camo-cream/70">Before committing to a major HVAC repair or replacement, you can have us take another look.</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">Repair-First Approach</h3>
                  <p className="text-camo-cream/70">We're willing to repair older equipment when doing so is practical and financially reasonable.</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">Financing Available</h3>
                  <p className="text-camo-cream/70">Financing options are available for qualifying HVAC projects.</p>
                </div>
                <div>
                  <h3 className="font-heading text-xl text-camo-gold mb-2">Licensed Texas HVAC Contractor</h3>
                  <p className="text-camo-cream/70">Texas Air Conditioning License: TACLB163551E</p>
                </div>
              </div>
            </SlideLeft>
            
            <SlideRight>
              <div className="bg-camo-black/60 p-8 border border-camo-gold/20">
                <h2 className="font-heading text-3xl font-bold text-camo-cream mb-8">AC Repair FAQs</h2>
                
                <div className="space-y-8">
                  <div>
                    <h4 className="font-bold text-camo-gold mb-2">How much is an AC service call in Beasley?</h4>
                    <p className="text-camo-cream/80 text-sm">Camouflage HVAC offers a $75 AC diagnostic service call in Beasley. The $75 covers diagnosis of the problem. Repair costs, parts, refrigerant, and additional work are quoted separately.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-camo-gold mb-2">Do you offer same-day AC repair in Beasley?</h4>
                    <p className="text-camo-cream/80 text-sm">Yes. We offer same-day AC service when scheduling and availability permit. Call 832-847-2817 to check current availability.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-camo-gold mb-2">Do you provide 24-hour emergency AC repair?</h4>
                    <p className="text-camo-cream/80 text-sm">Yes. Camouflage HVAC provides 24/7 emergency HVAC service in Beasley.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-camo-gold mb-2">My AC is running but not cooling. What could be wrong?</h4>
                    <p className="text-camo-cream/80 text-sm">There are many possible causes, including airflow problems, electrical failures, refrigerant issues, dirty coils, failed capacitors, blower or condenser-fan problems, compressor problems, and other system faults. A diagnostic visit allows us to determine the actual cause.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-camo-gold mb-2">Will you repair an older AC system?</h4>
                    <p className="text-camo-cream/80 text-sm">Yes. We don't automatically recommend replacement simply because equipment is older. We'll evaluate the condition of the system, required repair, refrigerant type, parts availability, repair cost, and other factors to determine whether repairing it is reasonable.</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-camo-gold mb-2">Another HVAC company says I need a new system. Can you check it?</h4>
                    <p className="text-camo-cream/80 text-sm">Yes. Camouflage HVAC offers free second opinions on major HVAC repair and replacement recommendations.</p>
                  </div>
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
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-camo-cream mb-6 tracking-wide">
              Need AC Repair in <span className="text-gold-gradient">Beasley?</span>
            </h2>
            <p className="text-camo-cream/90 text-xl mb-6 font-semibold">
              $75 AC Diagnostic Service Call
            </p>
            <ul className="text-camo-cream/70 text-lg mb-10 max-w-xl mx-auto flex flex-col items-center space-y-2">
               <li>• Same-Day Service Available</li>
               <li>• 24/7 Emergency HVAC Service</li>
               <li>• Free Second Opinions</li>
               <li>• Financing Available</li>
               <li>• Residential & Commercial HVAC</li>
            </ul>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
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
