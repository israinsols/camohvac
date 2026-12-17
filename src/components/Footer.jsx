import { Link } from 'react-router-dom'
import { Phone, MapPin, Clock, ChevronRight } from 'lucide-react'
import { FadeUp, StaggerContainer, StaggerItem } from './Animations'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-camo-dark border-t border-camo-gold/20 relative overflow-hidden">
      <div className="camo-overlay" style={{ opacity: 0.06 }} />

      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10">
        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">

          {/* Brand */}
          <StaggerItem className="lg:col-span-2">
            <div className="flex items-center mb-6">
              <img src="/logo.png" alt="Camouflage HVAC" className="h-28 w-auto object-contain" />
            </div>
            <p className="text-camo-cream/70 text-sm leading-relaxed mb-6 max-w-sm">
              Locally owned HVAC company serving Greater Houston since 2024.
              Honest answers. Fair prices. We treat your money like it's our own.
            </p>
            <div className="font-heading text-camo-gold/80 italic text-sm tracking-wider">
              "Comfort. Reliability. Solutions."
            </div>

            {/* Social Links */}
            <div className="flex gap-4 mt-6">
              <a
                href="https://www.facebook.com/share/1E6MAUujYD/?mibextid=wwXIfr"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-facebook-link"
                className="w-10 h-10 bg-camo-olive/40 border border-camo-olive/60 flex items-center justify-center text-camo-cream hover:bg-blue-700 hover:border-blue-600 transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a
                href="https://share.google/jciVsKTHp9wAY7UZR"
                target="_blank"
                rel="noopener noreferrer"
                id="footer-google-link"
                className="w-10 h-10 bg-camo-olive/40 border border-camo-olive/60 flex items-center justify-center text-camo-cream hover:bg-red-600 hover:border-red-500 transition-all duration-300"
                aria-label="Google"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                  <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                  <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                  <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                </svg>
              </a>
            </div>
          </StaggerItem>

          {/* Quick Links */}
          <StaggerItem>
            <h3 className="font-heading text-camo-gold tracking-widest uppercase text-sm mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Us' },
                { to: '/services', label: 'Services' },
                { to: '/contact', label: 'Contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-camo-cream/60 hover:text-camo-gold transition-colors text-sm flex items-center gap-1"
                  >
                    <ChevronRight className="w-4 h-4 text-camo-gold/60" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            <h3 className="font-heading text-camo-gold tracking-widest uppercase text-sm mb-4 mt-8">Service Areas</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  to="/ac-repair-beasley-tx"
                  className="text-camo-cream/60 hover:text-camo-gold transition-colors text-sm flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4 text-camo-gold/60" />
                  AC Repair Beasley TX
                </Link>
              </li>
            </ul>
          </StaggerItem>

          {/* Contact Info */}
          <StaggerItem>
            <h3 className="font-heading text-camo-gold tracking-widest uppercase text-sm mb-6">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Phone className="w-5 h-5 text-camo-gold mt-0.5" />
                <div>
                  <div className="text-camo-cream/60 text-xs uppercase tracking-wider mb-1">Emergency Line</div>
                  <a href="tel:8328472817" className="text-camo-cream hover:text-camo-gold transition-colors font-semibold">
                    (832) 847-2817
                  </a>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-camo-gold mt-0.5" />
                <div>
                  <div className="text-camo-cream/60 text-xs uppercase tracking-wider mb-1">Service Area</div>
                  <div className="text-camo-cream text-sm">Greater Houston, TX</div>
                  <div className="text-camo-cream/60 text-xs">Primary: Houston's West Side</div>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-5 h-5 text-camo-gold mt-0.5" />
                <div>
                  <div className="text-camo-cream/60 text-xs uppercase tracking-wider mb-1">Availability</div>
                  <div className="text-camo-cream text-sm">24/7 Emergency Service</div>
                </div>
              </li>
            </ul>
          </StaggerItem>
        </StaggerContainer>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-camo-olive/30 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-camo-cream/40 text-xs text-center sm:text-left">
            © {year} Camouflage Climate Solutions LLC. All rights reserved.
          </p>
          <p className="text-camo-cream/40 text-xs">
            Serving Greater Houston, TX
          </p>
        </div>
      </div>
    </footer>
  )
}
