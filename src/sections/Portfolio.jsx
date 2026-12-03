import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import './Portfolio.css'

function Portfolio() {
  const projects = [
    {
      number: '01',
      title: "D Treine's Hub",
      category: 'Brand Identity Design',
      description: 'A visual identity created for a food business, bringing its brand personality to life.',
      image: '/images/portfolio/brandpilot/dtreines-logo.jpg',
      type: 'image',
    },
    {
      number: '02',
      title: "D Treine's Hub",
      category: 'Promotional Graphic Design',
      description: 'Promotional artwork designed to showcase food offerings and attract customers.',
      image: '/images/portfolio/brandpilot/dtreines-flyer.jpg',
      type: 'image',
    },
    {
      number: '03',
      title: "D Treine's Hub",
      category: 'Branding & Design',
      description: 'A branded promotional sticker designed to reinforce business identity.',
      image: '/images/portfolio/brandpilot/dtreines-sticker.png',
      type: 'image',
    },
    {
      number: '04',
      title: 'Al Usrah FTF Bootcamp',
      category: 'Event Promotional Design',
      description: 'Creative promotional artwork for the third edition of the Faith, Tech & Fun Bootcamp.',
      image: '/images/portfolio/brandpilot/al-usrah-ftf.jpg',
      type: 'image',
    },
    {
      number: '05',
      title: 'Creative Video Project 01',
      category: 'Video Editing',
      description: 'Visual storytelling and promotional video production.',
      video: '/images/portfolio/brandpilot/video-project-1.mp4',
      type: 'video',
    },
    {
      number: '06',
      title: 'Creative Video Project 02',
      category: 'Video Editing',
      description: 'Engaging video content created to communicate ideas visually.',
      video: '/images/portfolio/brandpilot/video-project-2.mp4',
      type: 'video',
    },
  ]

  return (
    <section className="portfolio" id="portfolio">
      <div className="portfolio-container">

        <motion.div
          className="portfolio-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <p className="portfolio-label">SELECTED PROJECTS</p>

          <h2>
            Ideas Into <span>Impact.</span>
          </h2>

          <p>
            A glimpse into the creativity, strategy and digital
            solutions we bring to life.
          </p>
        </motion.div>

        <div className="portfolio-grid">
          {projects.map((project, index) => (
            <motion.div
              className="portfolio-card"
              key={project.number}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <div className="portfolio-image">
                <span className="portfolio-number">
                  {project.number}
                </span>

                {project.type === 'image' ? (
                  <img
                    src={project.image}
                    alt={project.title}
                  />
                ) : (
                  <video
                    src={project.video}
                    controls
                    preload="metadata"
                  />
                )}
              </div>

              <div className="portfolio-details">
                <span className="portfolio-category">
                  {project.category}
                </span>

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <a href="#contact" className="portfolio-link">
                  Discuss a Similar Project
                  <ArrowUpRight size={17} />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Portfolio