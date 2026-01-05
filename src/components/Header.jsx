import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone, Mail } from 'lucide-react'

export default function Header({ scrollY }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isScrolled = scrollY > 50

  const menuItems = [
    { label: 'Accueil', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Équipe', href: '#equipe' },
    { label: 'À propos', href: '#apropos' },
    { label: 'Contact', href: '#contact' },
  ]

  const handleNavClick = (e, href) => {
    e.preventDefault()
    setIsMenuOpen(false)
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <motion.a
            href="#hero"
            onClick={(e) => handleNavClick(e, '#hero')}
            className="flex items-center space-x-2"
            whileHover={{ scale: 1.05 }}
          >
            <div className="flex flex-col">
              <span className={`text-2xl font-bold tracking-tight ${
                isScrolled ? 'text-bleu-principal' : 'text-white'
              }`}>
                B&A
              </span>
              <span className={`text-xs font-medium ${
                isScrolled ? 'text-gris-moyen' : 'text-white/80'
              }`}>
                Depuis 1985
              </span>
            </div>
          </motion.a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center space-x-8">
            {menuItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`text-sm font-medium transition-colors hover:text-bleu-clair ${
                  isScrolled ? 'text-gris-fonce' : 'text-white'
                }`}
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Contact Icons & CTA */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href="tel:0478000000"
              className={`p-2 rounded-full transition-colors ${
                isScrolled
                  ? 'text-gris-fonce hover:bg-gris-clair'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Téléphone"
            >
              <Phone size={18} />
            </a>
            <a
              href="mailto:contact@bertrand-associes.fr"
              className={`p-2 rounded-full transition-colors ${
                isScrolled
                  ? 'text-gris-fonce hover:bg-gris-clair'
                  : 'text-white hover:bg-white/10'
              }`}
              aria-label="Email"
            >
              <Mail size={18} />
            </a>
            <motion.a
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-2.5 bg-bleu-clair text-white rounded-full text-sm font-semibold hover:bg-bleu-principal transition-colors shadow-lg"
            >
              Prendre RDV
            </motion.a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`lg:hidden p-2 rounded-lg transition-colors ${
              isScrolled
                ? 'text-gris-fonce hover:bg-gris-clair'
                : 'text-white hover:bg-white/10'
            }`}
            aria-label="Menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-gris-clair"
          >
            <nav className="max-w-7xl mx-auto px-4 py-4 space-y-3">
              {menuItems.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="block py-2 text-gris-fonce hover:text-bleu-clair font-medium transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="flex items-center space-x-4 pt-4 border-t border-gris-clair">
                <a
                  href="tel:0478000000"
                  className="flex items-center space-x-2 text-gris-fonce hover:text-bleu-clair"
                >
                  <Phone size={18} />
                  <span className="text-sm">04 78 XX XX XX</span>
                </a>
              </div>
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, '#contact')}
                className="block w-full py-3 bg-bleu-clair text-white text-center rounded-full font-semibold"
              >
                Prendre RDV
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
