import { motion } from 'framer-motion'
import { ArrowUpRight, Play } from 'lucide-react'
import './Hero.css'

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-content">

        <motion.p
          className="hero-label"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          CREATIVE <span>•</span> STRATEGY <span>•</span> DIGITAL
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Where Creativity
          <br />
          Meets <span>Conversion.</span>
        </motion.h1>

        <motion.p
          className="hero-description"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 1 }}
        >
          We transform ideas into powerful brands through creative
          design, digital innovation and strategic solutions that
          move businesses forward.
        </motion.p>

        <motion.div
          className="hero-buttons"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <a href="#portfolio" className="hero-primary-btn">
            Explore Our Work <ArrowUpRight size={18} />
          </a>

          <a href="#contact" className="hero-secondary-btn">
            <Play size={16} /> Start a Project
          </a>
        </motion.div>

        <div className="hero-bottom">
          <span>WE BRAND. WE PILOT. WE DIGITALIZE.</span>
          <span>CREATIVITY MEETS POSSIBILITY.</span>
        </div>

      </div>

      <div className="hero-decoration">
        <div className="gold-circle"></div>
        <div className="gold-line"></div>
      </div>

    </section>
  )
}

export default Hero
