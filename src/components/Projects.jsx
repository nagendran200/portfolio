import Reveal from './Reveal.jsx'
import { projects } from '../data/content.js'

export default function Projects() {
  return (
    <section id="projects" className="section dark-section">
      <div className="container">
        <p className="section-label">PROJECTS</p>
        <h2 className="section-title">Featured Work</h2>

        <div className="projects-grid">
          {projects.map((project, i) => (
            <Reveal
              as="article"
              className="project-card"
              key={project.title}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="project-image">
                <span>{project.tag}</span>
              </div>

              <div className="project-content">
                <h3>{project.title}</h3>
                <p className="project-client">{project.client}</p>
                <p>{project.description}</p>

                <div className="tech-stack">
                  {project.technologies.map((tech) => (
                    <span key={tech}>{tech}</span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
