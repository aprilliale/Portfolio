import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Home.css'

export default function Home() {
  const [hoveredProject, setHoveredProject] = useState(null)

  return (
    <div className="home">
      <section className="hero">
        <div className="hero-grid">
          <div className="grid-area grid-1"></div>
          <div className="grid-area grid-2"></div>
          <div className="hero-content">
            <h1>Hi, I'm a Developer</h1>
            <p>Building interactive web experiences with React</p>
          </div>
          <div className="grid-area grid-3"></div>
          <div className="grid-area grid-4"></div>
        </div>
      </section>

      <section className="projects">
        <div className="projects-header">
          <h2>Featured Projects</h2>
          <Link to="/archived" className="archive-link">Go to Archive →</Link>
        </div>
        <div className="projects-grid">
          {[1, 2, 3].map((project) => (
            <div
              key={project}
              className="project-card"
              onMouseEnter={() => setHoveredProject(project)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              <div className="project-image">
                <div style={{
                  width: '100%',
                  height: '200px',
                  background: `linear-gradient(135deg, #667eea 0%, #764ba2 100%)`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '3rem',
                  color: 'white'
                }}>
                  {project}
                </div>
              </div>
              <div className="project-info">
                <h3>Project {project}</h3>
                <p>Interactive web application built with React</p>
                {hoveredProject === project && (
                  <div className="project-details">
                    <button>View Project</button>
                    <button>Source Code</button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
