'use client'

import React from 'react'
import Image from 'next/image'
import { personalInfo } from '@/data/portfolio'
import Link from 'next/link'

export default function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-subtitle">
            <div className="line"></div>
            <span>{personalInfo.subtitle}</span>
          </div>
          <h1 className="hero-title">
            SABOOR <span className="text-gradient">UL HASSAN</span>
          </h1>
          <p className="hero-bio">
            {personalInfo.bio}
          </p>
          <div className="hero-cta">
            <Link href="#contact" className="btn btn-filled">
              Get In Touch
            </Link>
            <Link href="#projects" className="btn btn-outlined">
              View Work
            </Link>
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-profile-wrapper">
            <div className="hero-profile-image">
              <div className="hero-profile-image-inner">
                <Image
                  src="/profile.png"
                  alt="Saboor Ul Hassan - Full Stack Developer"
                  width={300}
                  height={300}
                  className="main-profile-image"
                  priority
                />
              </div>
              <div className="profile-border-glow"></div>
              <div className="profile-particles"></div>
            </div>
          </div>
          <div className="stats-card">
            <div className="card-top">
              <div className="operator-avatar">SH</div>
              <div className="operator-status">
                <h3>{personalInfo.title}</h3>
                <div className="status-indicator">
                  <div className="blink"></div>
                  <span>{personalInfo.status}</span>
                </div>
              </div>
            </div>
            <div className="card-stats">
              <div className="stat-row">
                <span>EXPERIENCE</span>
                <span className="stat-val">{personalInfo.experience}</span>
              </div>
              <div className="stat-row">
                <span>LOCATION</span>
                <span className="stat-val">{personalInfo.location}</span>
              </div>
              <div className="stat-row">
                <span>STATUS</span>
                <span className="stat-val">{personalInfo.status}</span>
              </div>
            </div> 
            <div className="card-footer">
              <div className="hero-socials">
                <a href={`mailto:${personalInfo.email}`} className="social-icon" aria-label="Email">
                  ✉
                </a>
                <a href={`tel:${personalInfo.phone}`} className="social-icon" aria-label="Phone">
                  📞
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
