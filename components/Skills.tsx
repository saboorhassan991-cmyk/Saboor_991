'use client'

import React from 'react'
import { skills, education, trainingCourses, participations } from '@/data/portfolio'

export default function Skills() {
  return (
    <section id="skills" className="education-section">
      <div className="app-container">
        <h2 className="section-title">SKILLS & EDUCATION</h2>
        
        <div className="arsenal-grid">
          {skills.map((skillCategory, index) => (
            <div key={index} className="arsenal-card">
              <div className="arsenal-header">
                <div className="arsenal-icon">⚡</div>
                <h3>{skillCategory.category}</h3>
              </div>
              <div className="arsenal-list">
                {skillCategory.skills.map((skill, idx) => (
                  <div key={idx} className="skill-unit">
                    <div className="skill-meta">
                      <span>{skill.name}</span>
                      <span className="skill-lvl">{skill.level}%</span>
                    </div>
                    <div className="skill-track">
                      <div
                        className="skill-bar-fill"
                        style={{ width: `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: '4rem' }}>
          <h3 className="section-title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>
            EDUCATION
          </h3>
          <div className="arsenal-card" style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div className="arsenal-header">
              <div className="arsenal-icon">🎓</div>
              <h3>{education.degree}</h3>
            </div>
            <div style={{ color: 'var(--text-secondary)', marginBottom: '1rem' }}>
              <p style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{education.university}</p>
              <p style={{ fontSize: '0.9rem', opacity: 0.8 }}>{education.previous}</p>
            </div>
          </div>
        </div>

        <div style={{ marginTop: '4rem' }}>
          <h3 className="section-title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>
            TRAINING COURSES
          </h3>
          <div className="arsenal-grid">
            {trainingCourses.map((course, index) => (
              <div key={index} className="arsenal-card">
                <div className="arsenal-header">
                  <div className="arsenal-icon">📚</div>
                  <h3 style={{ fontSize: '1rem' }}>{course}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ marginTop: '4rem' }}>
          <h3 className="section-title" style={{ fontSize: '2rem', marginBottom: '2rem' }}>
            CONFERENCES & PARTICIPATIONS
          </h3>
          <div className="arsenal-grid">
            {participations.map((participation, index) => (
              <div key={index} className="arsenal-card">
                <div className="arsenal-header">
                  <div className="arsenal-icon">🎯</div>
                  <h3 style={{ fontSize: '1rem' }}>{participation}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
