import React from 'react'
import emailjs from '@emailjs/browser'
import { motion } from 'framer-motion'
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Music2,
  MessageCircle,
  Play,
  Camera
} from 'lucide-react'
import './Contact.css'

function Contact() {
  const [loading, setLoading] = React.useState(false)
  const [status, setStatus] = React.useState('')
  const handleWhatsApp = (event) => {
    const form = event.currentTarget.closest('form')

    if (!form.reportValidity()) return

    const name = form.elements.namedItem('from_name').value
    const email = form.elements.namedItem('reply_to').value
    const service = form.elements.namedItem('service').value
    const message = form.elements.namedItem('message').value

    const whatsappMessage = `Hello BrandPilot Digital!

Name: ${name}
Email: ${email}
Service Interested In: ${service}

Project Details:
${message}`

    const phoneNumber = '2349131132788'

    const whatsappLink = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(whatsappMessage)}`

    window.open(whatsappLink, '_blank', 'noopener,noreferrer')
  }
  const handleSubmit = async (event) => {
    event.preventDefault()
  
    setLoading(true)
    setStatus('')

    const form = event.target

    try {
     await emailjs.sendForm(
  'service_qahpktv',
  'template_xerlocv',
  form,
  {
    publicKey: 't0qh1bTTLc_iRMBPy'
  }
)

      setStatus('Message sent successfully! We will get back to you soon.')
      form.reset()
    } catch (error) {
      console.error('Email sending failed:', error)
      setStatus('Message could not be sent. Please try again or contact us directly.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="contact-label">LET'S WORK TOGETHER</p>

          <h2>
            Ready to Build
            <br />
            Something <span>Great?</span>
          </h2>

          <p>
            Have an idea, a project or a business you want to grow?
            Let's talk about how BrandPilot Digital can help bring
            your vision to life.
          </p>
        </motion.div>

        <div className="contact-content">

          <div className="contact-info">
            <h3>Let's Start a Conversation</h3>

            <p>
              We're ready to listen, collaborate and create
              something meaningful with you.
            </p>

            <div className="contact-info-item">
              <Mail size={22} />
              <div>
                <span>Email</span>
                <p>
                  <a href="mailto:brandpilotdigital0@gmail.com">
                    brandpilotdigital0@gmail.com
                  </a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <Phone size={22} />
              <div>
                <span>Phone / WhatsApp</span>
                <p>
                  <a href="tel:09131132788">09131132788</a>
                  <br />
                  <a href="tel:09152395565">09152395565</a>
                </p>
              </div>
            </div>

            <div className="contact-info-item">
              <MapPin size={22} />
              <div>
                <span>Location</span>
                <p>Port Harcourt, Rivers State</p>
                <p>Available for remote projects</p>
              </div>
            </div>

            <div className="contact-socials">
              <h4>Follow Us</h4>

              <div className="contact-social-links">

                <a
                  href="https://youtube.com/@brandpilot_digital?si=SRjLx7FhodwqjA0P"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="YouTube"
                >
                  <Play size={21} />
                </a>

                <a
                  href="https://www.tiktok.com/@brandpilotdigital?_r=1&_t=ZS-99oORceNbmB"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="TikTok"
                >
                  <Music2 size={21} />
                </a>

                <a
                  href="https://www.instagram.com/brandpilot_digital01?stkn=MXAydGM4aWJxend1ZQ%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                >
                 <Camera size={21} />
                </a>

                <a
                  href="https://whatsapp.com/channel/0029Vb8SQw7CXC3QsiZUkz2x"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp Channel"
                >
                  <MessageCircle size={21} />
                </a>

              </div>
            </div>
          </div>

          <motion.form
            className="contact-form"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onSubmit={handleSubmit}
          >
            <h3>Send Us a Message</h3>

            <div className="form-group">
              <label htmlFor="contact-name">Your Name</label>
              <input
                type="text"
                id="contact-name"
                name="from_name"
                placeholder="Enter your name"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-email">Email Address</label>
              <input
                type="email"
                id="contact-email"
                name="reply_to"
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-service">Service Interested In</label>
              <select
                id="contact-service"
                name="service"
                required
                defaultValue=""
              >
                <option value="" disabled>Select a service</option>
                <option>Graphic Design</option>
                <option>Video Editing</option>
                <option>Website Design</option>
                <option>Social Media Management</option>
                <option>Digital Marketing</option>
                <option>AI Automation</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Your Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Tell us about your project..."
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="contact-submit"
              disabled={loading}
            >
              {loading ? 'Sending...' : 'Send Message'}
              <Send size={17} />
            </button>
            <button
  type="button"
  className="contact-whatsapp-submit"
  onClick={handleWhatsApp}
>
  <MessageCircle size={17} />
  Send via WhatsApp
</button>

            {status && (
              <p
                className={`contact-status ${
                  status.includes('successfully') ? 'success' : 'error'
                }`}
              >
                {status}
              </p>
            )}

          </motion.form>

        </div>
      </div>
    </section>
  )
}

export default Contact
