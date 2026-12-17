import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden" id="home-hero">
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="/hvac_truck_hero.jpg"
          alt="Camouflage HVAC Service Truck"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-camo-black/50" />
      </div>

      {/* Camo texture overlay */}
      <div className="camo-overlay" style={{ opacity: 0.12 }} />

      {/* Animated vertical lines (military aesthetic) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden opacity-5">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute h-full w-px bg-camo-gold"
            style={{ left: `${(i + 1) * 12.5}%` }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 py-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-camo-gold/10 border border-camo-gold/30 px-4 py-2 mb-8"
          >
            <div className="w-2 h-2 bg-camo-gold rounded-full animate-pulse" />
            <span className="font-heading text-camo-gold text-xs tracking-[0.3em] uppercase">
              Greater Houston, TX — Est. 2024
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="font-heading text-5xl sm:text-6xl lg:text-7xl font-bold text-camo-cream leading-none mb-6"
          >
            WE FIX WHAT<br />
            <span className="text-gold-gradient">OTHER COMPANIES</span><br />
            WANT TO REPLACE.
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
            className="text-camo-cream/70 text-lg sm:text-xl leading-relaxed mb-10 max-w-xl"
          >
            Locally owned HVAC in Houston. Honest answers, fair pricing,
            and we'll repair your system instead of replacing it — when it makes sense.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link to="/contact" id="hero-quote-btn" className="btn-gold text-center">
              Get a Free Quote
            </Link>
            <a href="tel:8328472817" id="hero-call-btn" className="btn-outline-gold text-center flex items-center justify-center gap-2">
              <Phone className="w-5 h-5" /> Call Now: (832) 847-2817
            </a>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.68 }}
            className="flex flex-wrap gap-8 mt-16"
          >
            {[
              { number: '24/7', label: 'Emergency Service' },
              { number: '60+', label: 'Years Systems Serviced' },
              { number: '100%', label: 'Honest Recommendations' },
            ].map((stat) => (
              <div key={stat.label} className="border-l-2 border-camo-gold pl-4">
                <div className="font-heading text-3xl font-bold text-camo-gold">{stat.number}</div>
                <div className="text-camo-cream/60 text-xs uppercase tracking-widest">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce-slow"
      >
        <div className="w-6 h-10 border-2 border-camo-gold/50 flex items-start justify-center pt-2">
          <div className="w-1 h-3 bg-camo-gold/70 rounded-full animate-pulse" />
        </div>
      </motion.div>
    </section>
  )
}
