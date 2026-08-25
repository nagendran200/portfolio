import Reveal from './Reveal.jsx'
import { about } from '../data/content.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <p className="section-label">ABOUT ME</p>
        <h2 className="section-title">Building Modern Web Experiences</h2>

        <Reveal className="about-card">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}

          <div className="stats">
            {about.stats.map((stat) => (
              <div key={stat.label}>
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
