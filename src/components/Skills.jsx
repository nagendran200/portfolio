import { FaReact, FaNodeJs, FaJs, FaHtml5, FaCss3Alt, FaGitAlt, FaProjectDiagram, FaCubes, FaExchangeAlt } from 'react-icons/fa'
import { SiTypescript, SiRedux, SiExpress } from 'react-icons/si'
import Reveal from './Reveal.jsx'
import { skills } from '../data/content.js'

const ICONS = {
  react: <FaReact />,
  typescript: <SiTypescript />,
  javascript: <FaJs />,
  nodejs: <FaNodeJs />,
  express: <SiExpress />,
  component: <FaCubes />,
  rest: <FaExchangeAlt />,
  context: <FaProjectDiagram />,
  redux: <SiRedux />,
  html5: <FaHtml5 />,
  css3: <FaCss3Alt />,
  git: <FaGitAlt />,
}

export default function Skills() {
  return (
    <section id="skills" className="section dark-section">
      <div className="container">
        <p className="section-label">SKILLS</p>
        <h2 className="section-title">Technologies I Work With</h2>

        <div className="skills-grid">
          {skills.map((skill, i) => (
            <Reveal key={skill.name} className="skill-card" style={{ transitionDelay: `${i * 60}ms` }}>
              <div className="skill-icon">{ICONS[skill.icon]}</div>
              <h3>{skill.name}</h3>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
