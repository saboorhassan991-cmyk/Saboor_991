'use client'

import React from 'react'
import { experiences, expertise } from '@/data/portfolio'

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="app-container">
        <h2 className="section-title">EXPERIENCE</h2>
        
        <div className="section-header-wrapper">
          <div className="service-status-bar">
            <div className="status-indicator">
              <div className="blink-dot"></div>
              <span className="status-text">ACTIVE</span>
            </div>
            <div className="service-marquee-container">
              <div className="service-marquee-content">
                {expertise.map((skill, index) => (
                  <span key={index}>
                    {skill}
                    {index < expertise.length - 1 && <span className="separator"> • </span>}
                  </span>
                ))}
                {expertise.map((skill, index) => (
                  <span key={`duplicate-${index}`}>
                    {skill}
                    {index < expertise.length - 1 && <span className="separator"> • </span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="timeline-container">
          <div className="timeline-spine"></div>
          {experiences.map((exp, index) => (
            <div
              key={index}
              className={`timeline-node ${index % 2 === 0 ? 'left' : 'right'}`}
            >
              <div className="timeline-marker">
                <div className="hex-inner"></div>
              </div>
              <div className="company-card">
                <div className="hud-corner top-left"></div>
                <div className="hud-corner bottom-right"></div>
                <div className="scan-line"></div>
                <div className="card-header">
                  <div>
                    <h3 className="role-title">{exp.role}</h3>
                    <div className="company-badge">
                      <span>→</span>
                      <span>{exp.company}</span>
                    </div>
                  </div>
                  <div className="timestamp-badge">{exp.period}</div>
                </div>
                <ul className="sys-logs">
                  {exp.responsibilities.map((responsibility, idx) => (
                    <li key={idx}>
                      <span className="log-bullet">→</span>
                      <span>{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
