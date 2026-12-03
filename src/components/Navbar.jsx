import { useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { motion } from 'framer-motion'
import logo from '../assets/brandpilot-logo.PNG'
import './Navbar.css'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Our Work', href: '#portfolio' },
    { name: 'Contact', href: '#contact' },
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
    >
      <a href="#home" className="navbar-logo" onClick={closeMenu}>
        <img src={logo} alt="BrandPilot Digital" />
      </a>

      <div className={`navbar-links ${menuOpen ? 'active' : ''}`}>
        {navLinks.map((link) => (
          <a
            key={link.name}
            href={link.href}
            onClick={closeMenu}
          >
            {link.name}
          </a>
        ))}
      </div>

      <a href="#contact" className="navbar-cta" onClick={closeMenu}>
        Let's Talk <ArrowUpRight size={17} />
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
        aria-expanded={menuOpen}
      >
        {menuOpen ? <X size={25} /> : <Menu size={25} />}
      </button>
    </motion.nav>
  )
}

export default Navbar