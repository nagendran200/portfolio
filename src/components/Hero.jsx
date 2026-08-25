import { FaLinkedin, FaEnvelope, FaArrowDown, FaPhoneAlt } from 'react-icons/fa'
import { profile } from '../data/content.js'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="container hero-content">
        <p className="intro">Hi, I'm</p>
        <h1>{profile.name}</h1>
        <h2>{profile.role}</h2>
        <p className="hero-description">{profile.heroDescription}</p>

        <div className="hero-buttons">
          <a href="#projects" className="primary-btn">
            View My Work
          </a>
          <a href="#contact" className="secondary-btn">
            Contact Me
          </a>
        </div>

        <div className="social-links">
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FaLinkedin />
          </a>
          <a href={`mailto:${profile.email}`} aria-label="Email">
            <FaEnvelope />
          </a>
          <a href={`tel:${profile.phone}`} aria-label="Phone">
            <FaPhoneAlt />
          </a>
        </div>

        <a href="#about" className="scroll-down" aria-label="Scroll to About section">
          <FaArrowDown />
        </a>
      </div>
    </section>
  )
}
