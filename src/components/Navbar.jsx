import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { AlertTriangle, Phone, ChevronDown } from 'lucide-react'

const serviceLinks = [
  { to: '/services/residential', label: 'Residential' },
  { to: '/services/commercial', label: 'Commercial' },
  { to: '/services/maintenance', label: 'Maintenance Plans' },
]

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setServicesOpen(false)
  }, [location])

  const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/about', label: 'About Us' },
    { to: '/services', label: 'Services', hasDropdown: true },
    { to: '/ac-repair-beasley-tx', label: 'AC Repair ' },
    { to: '/giveaway', label: 'Giveaway' },
    { to: '/contact', label: 'Contact' },
  ]

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/'
    return location.pathname.startsWith(path)
  }

  return (
    <>
      {/* Emergency top bar */}
      <div className="bg-camo-gold text-camo-black text-center py-2 px-4 text-sm font-heading font-semibold tracking-widest relative z-50 flex items-center justify-center">
        <span className="mr-2 flex items-center gap-1"><AlertTriangle className="w-4 h-4" /> 24/7 EMERGENCY LINE:</span>
        <a href="tel:8328472817" className="underline hover:no-underline font-bold text-base">
          (832) 847-2817
        </a>
        <span className="ml-2 hidden sm:inline">— We Answer Every Call</span>
      </div>

      {/* Main Navbar */}
      <nav className={`sticky top-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-camo-black/98 shadow-camo border-b border-camo-gold/20 backdrop-blur-md'
          : 'bg-camo-black/95 border-b border-camo-olive/30'
      }`}>
        <div className="relative">
          <div className="camo-overlay absolute inset-0 pointer-events-none" style={{ opacity: 0.05 }} />
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-20">

              {/* Logo */}
              <Link to="/" className="flex items-center group flex-shrink-0 py-2">
                <img
                  src="/logo.png"
                  alt="Camouflage HVAC Logo"
                  className="h-20 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                  onError={(e) => { e.target.style.display = 'none' }}
                />
              </Link>

              {/* Desktop Nav */}
              <div className="hidden md:flex items-center gap-8">
                {navLinks.map((link) =>
                  link.hasDropdown ? (
                    <div
                      key={link.to}
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <Link
                        to={link.to}
                        className={`nav-link flex items-center gap-1 ${isActive(link.to) ? 'active' : ''}`}
                      >
                        {link.label}
                        <ChevronDown className={`w-3 h-3 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                      </Link>

                      {/* Dropdown */}
                      <div className={`absolute top-full left-0 pt-2 z-50 transition-all duration-200 ${
                        servicesOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible -translate-y-2'
                      }`}>
                        <div className="bg-camo-dark border border-camo-olive/40 shadow-lg min-w-[200px]">
                          <Link
                            to={link.to}
                            className="block px-4 py-3 font-heading text-sm tracking-wider uppercase text-camo-cream/80 hover:text-camo-gold hover:bg-camo-olive/20 transition-colors border-b border-camo-olive/20"
                          >
                            All Services
                          </Link>
                          {serviceLinks.map((sub) => (
                            <Link
                              key={sub.to}
                              to={sub.to}
                              className={`block px-4 py-3 font-heading text-sm tracking-wider uppercase transition-colors ${
                                location.pathname === sub.to
                                  ? 'text-camo-gold bg-camo-gold/10'
                                  : 'text-camo-cream/80 hover:text-camo-gold hover:bg-camo-olive/20'
                              }`}
                            >
                              {sub.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <Link
                      key={link.to}
                      to={link.to}
                      className={`nav-link ${isActive(link.to) ? 'active' : ''}`}
                    >
                      {link.label}
                    </Link>
                  )
                )}
              </div>

              {/* CTA + Hamburger */}
              <div className="flex items-center gap-4">
                <a
                  href="tel:8328472817"
                  className="hidden lg:flex items-center gap-2 btn-gold text-sm py-2 px-5"
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                  Call Now
                </a>
                {/* Hamburger */}
                <button
                  id="mobile-menu-toggle"
                  onClick={() => setMenuOpen(!menuOpen)}
                  className="md:hidden text-camo-cream hover:text-camo-gold transition-colors p-2"
                  aria-label="Toggle menu"
                >
                  <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                  <div className={`w-6 h-0.5 bg-current mb-1.5 transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
                  <div className={`w-6 h-0.5 bg-current transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className={`md:hidden transition-all duration-300 overflow-hidden ${menuOpen ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
          <div className="bg-camo-dark border-t border-camo-olive/30 px-4 py-6 space-y-4">
            {/* Home */}
            <Link
              to="/"
              className={`block font-heading text-lg uppercase tracking-wider transition-colors ${
                isActive('/') ? 'text-camo-gold' : 'text-camo-cream/80 hover:text-camo-gold'
              }`}
            >
              Home
            </Link>

            {/* About */}
            <Link
              to="/about"
              className={`block font-heading text-lg uppercase tracking-wider transition-colors ${
                isActive('/about') ? 'text-camo-gold' : 'text-camo-cream/80 hover:text-camo-gold'
              }`}
            >
              About Us
            </Link>

            {/* Services with sub-links */}
            <div>
              <button
                onClick={() => setServicesOpen(!servicesOpen)}
                className={`flex items-center gap-2 font-heading text-lg uppercase tracking-wider transition-colors w-full ${
                  isActive('/services') ? 'text-camo-gold' : 'text-camo-cream/80 hover:text-camo-gold'
                }`}
              >
                Services
                <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`overflow-hidden transition-all duration-300 ${servicesOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="pl-4 pt-2 space-y-3">
                  <Link
                    to="/services"
                    className={`block font-heading text-sm uppercase tracking-wider transition-colors ${
                      location.pathname === '/services' ? 'text-camo-gold' : 'text-camo-cream/60 hover:text-camo-gold'
                    }`}
                  >
                    All Services
                  </Link>
                  {serviceLinks.map((sub) => (
                    <Link
                      key={sub.to}
                      to={sub.to}
                      className={`block font-heading text-sm uppercase tracking-wider transition-colors ${
                        location.pathname === sub.to ? 'text-camo-gold' : 'text-camo-cream/60 hover:text-camo-gold'
                      }`}
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact */}
            <Link
              to="/giveaway"
              className={`block font-heading text-lg uppercase tracking-wider transition-colors ${
                isActive('/giveaway') ? 'text-camo-gold' : 'text-camo-cream/80 hover:text-camo-gold'
              }`}
            >
              Giveaway
            </Link>

            <Link
              to="/contact"
              className={`block font-heading text-lg uppercase tracking-wider transition-colors ${
                isActive('/contact') ? 'text-camo-gold' : 'text-camo-cream/80 hover:text-camo-gold'
              }`}
            >
              Contact
            </Link>

            <a
              href="tel:8328472817"
              className="flex items-center justify-center gap-2 btn-gold text-center mt-4"
            >
              <Phone className="w-5 h-5" /> (832) 847-2817
            </a>
          </div>
        </div>
      </nav>
    </>
  )
}
