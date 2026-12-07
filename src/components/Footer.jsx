import { Link } from 'lucide-react'
import logo from '../assets/brandpilot-logo.PNG'
import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <img src={logo} alt="BrandPilot Digital" />

          <p>
            Where Creativity Meets Conversion.
            We Brand. We Pilot. We Digitalize.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="#home">Home</a>
          <a href="#about">About Us</a>
          <a href="#services">Services</a>
          <a href="#portfolio">Our Work</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-links">
          <h3>Our Services</h3>
          <a href="#services">Graphic Design</a>
          <a href="#services">Video Editing</a>
          <a href="#services">Website Development</a>
          <a href="#services">Digital Marketing</a>
          <a href="#services">AI Automation</a>
        </div>

        <div className="footer-contact">
          <h3>Let's Connect</h3>
          <p>Have a project in mind?</p>
          <a href="#contact" className="footer-cta">
            Let's Work Together
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© {currentYear} BrandPilot Digital. All rights reserved.</p>
        <span>Where Creativity Meets Conversion.</span>
      </div>
    </footer>
  )
}

export default Footer