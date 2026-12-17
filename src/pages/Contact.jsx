import { useState } from 'react'
import { AlertTriangle, Phone, CheckCircle2, Calendar, MapPin, Clock, ChevronRight } from 'lucide-react'
import { FadeUp, SlideLeft, SlideRight, FadeIn, StaggerContainer, StaggerItem } from '../components/Animations'

const serviceTypes = [
  'AC Repair',
  'Heating Repair',
  'System Replacement',
  'New Installation',
  'Mini-Split System',
  'Maintenance Plan',
  'Commercial Service',
  'Emergency Service',
  'Other',
]

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '', phone: '', email: '', service: '', message: '', urgency: 'regular'
  })
  const [submitted, setSubmitted] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)
    // Simulate form submission (integrate with Formspree, Netlify Forms, or your backend)
    await new Promise((r) => setTimeout(r, 1500))
    setSubmitted(true)
    setIsSubmitting(false)
  }

  return (
    <>
      {/* Emergency Banner */}
      <div className="bg-red-900/90 border-b border-red-700 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse" />
            <span className="font-heading text-white tracking-wider uppercase text-sm flex items-center gap-2">
              <AlertTriangle className="w-4 h-4" /> 24/7 Emergency HVAC Service Available
            </span>
          </div>
          <a
            href="tel:8328472817"
            id="contact-emergency-call-btn"
            className="font-heading text-white font-bold text-lg hover:text-red-200 transition-colors flex items-center gap-2"
          >
            <Phone className="w-5 h-5" /> (832) 847-2817
          </a>
        </div>
      </div>

      {/* Page Hero */}
      <section className="relative py-28 overflow-hidden bg-camo-black">
        <div className="camo-overlay" />
        <div className="absolute inset-0 bg-gradient-to-b from-camo-olive/10 to-camo-black" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <FadeUp>
            <div className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-6">
              <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">Get In Touch</span>
            </div>
            <h1 className="font-heading text-5xl md:text-6xl font-bold text-camo-cream tracking-wide mb-6">
              Contact <span className="text-gold-gradient">Camouflage HVAC</span>
            </h1>
            <p className="text-camo-cream/70 text-lg max-w-xl mx-auto">
              Whether it's an emergency or you just need a tune-up — we're ready.
              Fill out the form below or call us directly at <strong className="text-camo-gold">(832) 847-2817</strong>.
            </p>
          </FadeUp>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 bg-camo-warm relative overflow-hidden">
        <div className="camo-overlay" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">

            {/* Contact Form */}
            <div className="lg:col-span-3">
              <h2 className="font-heading text-3xl font-bold text-camo-cream tracking-wide mb-8">
                Request <span className="text-gold-gradient">Service</span>
              </h2>

              {submitted ? (
                <div className="camo-card text-center py-12">
                  <CheckCircle2 className="w-16 h-16 text-camo-gold mx-auto mb-6" />
                  <h3 className="font-heading text-2xl text-camo-gold tracking-wider mb-4">
                    Message Received!
                  </h3>
                  <p className="text-camo-cream/70 leading-relaxed max-w-md mx-auto">
                    Thank you for reaching out to Camouflage HVAC. We'll be in touch shortly.
                    For urgent matters, please call <strong className="text-camo-gold">(832) 847-2817</strong> directly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6" id="contact-form">
                  {/* Urgency selector */}
                  <div>
                    <label className="font-heading text-camo-gold text-xs tracking-widest uppercase block mb-3">
                      Request Type
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                      {[
                        { value: 'emergency', label: <span className="flex items-center gap-2"><AlertTriangle className="w-4 h-4" /> Emergency (ASAP)</span>, color: 'border-red-600 bg-red-900/30 text-red-300' },
                        { value: 'regular', label: <span className="flex items-center gap-2"><Calendar className="w-4 h-4" /> Schedule Service</span>, color: 'border-camo-gold bg-camo-gold/10 text-camo-gold' },
                      ].map((opt) => (
                        <label
                          key={opt.value}
                          className={`flex items-center gap-2 p-4 border cursor-pointer transition-all ${
                            formData.urgency === opt.value
                              ? opt.color
                              : 'border-camo-olive/40 text-camo-cream/60 hover:border-camo-olive'
                          }`}
                        >
                          <input
                            type="radio"
                            name="urgency"
                            value={opt.value}
                            checked={formData.urgency === opt.value}
                            onChange={handleChange}
                            className="hidden"
                          />
                          <span className="text-sm font-heading tracking-wide">{opt.label}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="contact-name" className="font-heading text-camo-gold text-xs tracking-widest uppercase block mb-2">
                        Full Name *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        name="name"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="John Smith"
                        className="w-full bg-camo-black border border-camo-olive/40 text-camo-cream placeholder-camo-cream/30 px-4 py-3 focus:outline-none focus:border-camo-gold transition-colors font-body text-sm"
                      />
                    </div>
                    <div>
                      <label htmlFor="contact-phone" className="font-heading text-camo-gold text-xs tracking-widest uppercase block mb-2">
                        Phone Number *
                      </label>
                      <input
                        id="contact-phone"
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="(832) 555-0100"
                        className="w-full bg-camo-black border border-camo-olive/40 text-camo-cream placeholder-camo-cream/30 px-4 py-3 focus:outline-none focus:border-camo-gold transition-colors font-body text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="font-heading text-camo-gold text-xs tracking-widest uppercase block mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@email.com"
                      className="w-full bg-camo-black border border-camo-olive/40 text-camo-cream placeholder-camo-cream/30 px-4 py-3 focus:outline-none focus:border-camo-gold transition-colors font-body text-sm"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-service" className="font-heading text-camo-gold text-xs tracking-widest uppercase block mb-2">
                      Service Needed *
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      required
                      value={formData.service}
                      onChange={handleChange}
                      className="w-full bg-camo-black border border-camo-olive/40 text-camo-cream px-4 py-3 focus:outline-none focus:border-camo-gold transition-colors font-body text-sm appearance-none cursor-pointer"
                    >
                      <option value="">Select a service...</option>
                      {serviceTypes.map((s) => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="font-heading text-camo-gold text-xs tracking-widest uppercase block mb-2">
                      Tell Us About Your Issue
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Describe your HVAC issue or what service you need..."
                      className="w-full bg-camo-black border border-camo-olive/40 text-camo-cream placeholder-camo-cream/30 px-4 py-3 focus:outline-none focus:border-camo-gold transition-colors font-body text-sm resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    disabled={isSubmitting}
                    className={`btn-gold w-full flex items-center justify-center gap-3 ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-camo-black/50 border-t-camo-black rounded-full animate-spin" />
                        Sending...
                      </>
                    ) : (
                      'Send Request'
                    )}
                  </button>

                  <p className="text-camo-cream/40 text-xs text-center">
                    For immediate assistance, call <a href="tel:8328472817" className="text-camo-gold hover:underline">(832) 847-2817</a> directly.
                  </p>
                </form>
              )}
            </div>

            {/* Info Sidebar */}
            <StaggerContainer className="lg:col-span-2 space-y-6">
              {/* Phone CTA */}
              <StaggerItem>
                <div className="camo-card bg-camo-gold/5 border-camo-gold/30">
                  <h3 className="font-heading text-camo-gold text-lg tracking-wider uppercase mb-2 flex items-center gap-2">
                    <Phone className="w-5 h-5" /> Emergency Line
                  </h3>
                  <a
                    href="tel:8328472817"
                    id="contact-sidebar-phone"
                    className="font-heading text-3xl font-bold text-camo-cream hover:text-camo-gold transition-colors block mb-2"
                  >
                    (832) 847-2817
                  </a>
                  <p className="text-camo-cream/60 text-sm">We answer every call, 24 hours a day, 7 days a week.</p>
                </div>
              </StaggerItem>

              {/* Service Area */}
              <StaggerItem>
                <div className="camo-card">
                  <h3 className="font-heading text-camo-gold text-lg tracking-wider uppercase mb-4 flex items-center gap-2">
                    <MapPin className="w-5 h-5" /> Service Area
                  </h3>
                  <p className="text-camo-cream/70 text-sm leading-relaxed mb-3">
                    We primarily serve <strong className="text-camo-cream">Greater Houston, Texas</strong>,
                    with a focus on Houston's west side including:
                  </p>
                  <ul className="text-camo-cream/60 text-sm space-y-1">
                    {['Katy', 'Sugar Land', 'Richmond', 'Cypress', 'Stafford', 'Missouri City', 'West Houston'].map((area) => (
                      <li key={area} className="flex items-center gap-2">
                        <ChevronRight className="w-4 h-4 text-camo-gold flex-shrink-0" />
                        {area}
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>

              {/* Social Links */}
              <StaggerItem>
                <div className="camo-card">
                  <h3 className="font-heading text-camo-gold text-lg tracking-wider uppercase mb-4">
                    Find Us Online
                  </h3>
                  <div className="space-y-3">
                    <a
                      href="https://www.facebook.com/share/1E6MAUujYD/?mibextid=wwXIfr"
                      target="_blank"
                      rel="noopener noreferrer"
                      id="contact-facebook-link"
                      className="flex items-center gap-3 p-3 border border-camo-olive/40 hover:border-blue-600 hover:bg-blue-900/20 transition-all group"
                    >
                      <svg className="w-6 h-6" fill="#1877F2" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                      <div>
                        <div className="font-heading text-camo-cream text-sm tracking-wider group-hover:text-blue-400 transition-colors">Facebook</div>
                        <div className="text-camo-cream/40 text-xs">Camouflage HVAC</div>
                      </div>
                    </a>
                    <a
                      href="https://share.google/jciVsKTHp9wAY7UZR"
                      target="_blank"
                      rel="noopener noreferrer"
                      id="contact-google-link"
                      className="flex items-center gap-3 p-3 border border-camo-olive/40 hover:border-red-500 hover:bg-red-900/20 transition-all group"
                    >
                      <svg className="w-6 h-6" viewBox="0 0 24 24">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57C21.36 18.39 22.56 15.56 22.56 12.25z" fill="#4285F4"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" fill="#FBBC05"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                      </svg>
                      <div>
                        <div className="font-heading text-camo-cream text-sm tracking-wider group-hover:text-red-400 transition-colors">Google Business</div>
                        <div className="text-camo-cream/40 text-xs">Camouflage Climate Solutions LLC</div>
                      </div>
                    </a>
                  </div>
                </div>
              </StaggerItem>

              {/* Hours */}
              <StaggerItem>
                <div className="camo-card">
                  <h3 className="font-heading text-camo-gold text-lg tracking-wider uppercase mb-4 flex items-center gap-2">
                    <Clock className="w-5 h-5" /> Availability
                  </h3>
                  <div className="space-y-2">
                    {[
                      { day: 'Mon – Fri', hours: '8:00 AM – 6:00 PM' },
                      { day: 'Saturday', hours: '9:00 AM – 4:00 PM' },
                      { day: 'Emergency', hours: '24/7 — Always Available' },
                    ].map((h) => (
                      <div key={h.day} className="flex justify-between items-center py-2 border-b border-camo-olive/20">
                        <span className="text-camo-cream/60 text-sm">{h.day}</span>
                        <span className={`font-heading text-sm tracking-wider ${h.day === 'Emergency' ? 'text-camo-gold' : 'text-camo-cream'}`}>
                          {h.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </StaggerItem>
            </StaggerContainer>
          </div>
        </div>
      </section>
    </>
  )
}
