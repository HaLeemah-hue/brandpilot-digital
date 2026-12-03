import { motion } from 'framer-motion'
import { ArrowUpRight, Target, Eye, Sparkles } from 'lucide-react'
import './About.css'

function About() {
  return (
    <section className="about" id="about">

      <div className="about-container">

        <motion.div
          className="about-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="about-label">GET TO KNOW US</p>

          <h2>
            We Don't Just Build Brands.
            <br />
            We Build <span>Possibilities.</span>
          </h2>
        </motion.div>

        <div className="about-content">

          <motion.div
            className="about-intro"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <Sparkles className="about-icon" size={30} />

            <h3>Who We Are</h3>

            <p>
              BrandPilot Digital is a creative and digital agency
              passionate about helping businesses build powerful
              identities, connect with their audiences and grow
              through innovative digital solutions.
            </p>

            <p>
              We bring creativity, strategy and technology together
              to turn ideas into meaningful brand experiences.
            </p>
          </motion.div>

          <div className="about-cards">

            <motion.div
              className="about-card"
              whileHover={{ y: -8 }}
            >
              <Target size={30} className="about-icon" />

              <h3>Our Mission</h3>

              <p>
                To empower businesses through creative thinking,
                strategic branding and innovative digital solutions
                that inspire growth and create lasting impact.
              </p>
            </motion.div>

            <motion.div
              className="about-card"
              whileHover={{ y: -8 }}
            >
              <Eye size={30} className="about-icon" />

              <h3>Our Vision</h3>

              <p>
                To become a trusted creative and digital partner
                known for transforming ideas into influential
                brands and meaningful digital experiences.
              </p>
            </motion.div>

          </div>

        </div>

        <div className="about-footer">
          <span>CREATIVITY WITH PURPOSE.</span>
          <span>STRATEGY WITH DIRECTION.</span>
          <span>RESULTS THAT MATTER.</span>
        </div>

      </div>

    </section>
  )
}

export default About