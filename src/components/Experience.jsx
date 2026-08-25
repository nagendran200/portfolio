import Reveal from './Reveal.jsx'
import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <p className="section-label">EXPERIENCE</p>
        <h2 className="section-title">Professional Journey</h2>

        {experience.map((job) => (
          <Reveal className="experience-card" key={job.company}>
            <div className="experience-header">
              <div>
                <h3>{job.title}</h3>
                <p className="company">{job.company}</p>
              </div>
              <span>{job.period}</span>
            </div>

            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
