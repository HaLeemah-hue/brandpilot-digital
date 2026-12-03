import { motion } from 'framer-motion'
import {
  Palette,
  Video,
  Monitor,
  Share2,
  TrendingUp,
  Bot,
  ArrowUpRight
} from 'lucide-react'
import './Services.css'

function Services() {
  const services = [
    {
      number: '01',
      title: 'Graphic Design & Visual Branding',
      description:
        'We create compelling visual identities, designs and brand materials that make businesses stand out.',
      icon: Palette,
    },
    {
      number: '02',
      title: 'Video Editing & Content Creation',
      description:
        'We transform ideas into engaging videos and creative content that capture attention.',
      icon: Video,
    },
    {
      number: '03',
      title: 'Website Design & Development',
      description:
        'We build modern, responsive websites that strengthen your online presence.',
      icon: Monitor,
    },
    {
      number: '04',
      title: 'Social Media Management',
      description:
        'We help brands build stronger online communities through strategic social media management.',
      icon: Share2,
    },
    {
      number: '05',
      title: 'Digital Marketing',
      description:
        'We use creative digital strategies to increase visibility, reach audiences and support business growth.',
      icon: TrendingUp,
    },
    {
      number: '06',
      title: 'AI Automation',
      description:
        'We leverage intelligent tools and automation to simplify workflows and improve productivity.',
      icon: Bot,
    },
  ]

  return (
    <section className="services" id="services">
      <div className="services-container">

        <motion.div
          className="services-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="services-label">WHAT WE DO</p>

          <h2>
            Creative Solutions.
            <br />
            <span>Digital Results.</span>
          </h2>

          <p className="services-intro">
            From building memorable brand identities to creating
            powerful digital experiences, we provide solutions
            that help businesses move forward.
          </p>
        </motion.div>

        <div className="services-grid">
          {services.map((service, index) => {
            const Icon = service.icon

            return (
              <motion.div
                className="service-card"
                key={service.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
              >
                <div className="service-card-top">
                  <span>{service.number}</span>
                  <Icon size={30} className="service-icon" />
                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact" className="service-link">
                  Let's Talk <ArrowUpRight size={17} />
                </a>
              </motion.div>
            )
          })}
        </div>

      </div>
    </section>
  )
}

export default Services