import { FaEnvelope } from 'react-icons/fa'
import { profile } from '../data/content.js'

export default function Contact() {
  return (
    <section id="contact" className="section contact-section">
      <div className="container contact-content">
        <p className="section-label">CONTACT</p>
        <h2 className="section-title">Let's Work Together</h2>
        <p>I am open to frontend development opportunities and interesting projects.</p>

        <a href={`mailto:${profile.email}`} className="primary-btn">
          <FaEnvelope /> Get In Touch
        </a>
      </div>
    </section>
  )
}
