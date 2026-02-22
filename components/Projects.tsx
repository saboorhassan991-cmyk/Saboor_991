'use client'

import React from 'react'
import { projects } from '@/data/portfolio'

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="section-container">
        <h2 className="section-title">PROJECTS</h2>
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div key={index} className="project-card">
              <div className="card-glass"></div>
              <div className="card-glow"></div>
              <div className="project-header">
                <div className="project-icon-wrapper">📱</div>
                <h3 className="project-title">{project.title}</h3>
              </div>
              <ul className="project-summary">
                {project.description.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
              <div className="project-tech-grid">
                {project.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-chip">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
