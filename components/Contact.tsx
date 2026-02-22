'use client'

import React from 'react'
import { contactInfo, personalInfo } from '@/data/portfolio'

// SVG Icons
const EmailIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="16" height="16" rx="2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M22 6L12 13L2 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const PhoneIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M22 16.92V19.92C22.0011 20.1985 21.9441 20.4742 21.8325 20.7292C21.7209 20.9841 21.5573 21.2126 21.3522 21.3995C21.1472 21.5864 20.9053 21.7275 20.6423 21.8141C20.3793 21.9007 20.1012 21.9309 19.8262 21.9029C16.7427 21.5712 13.7819 20.4271 11.19 18.5629C8.77382 16.8747 6.72533 14.6499 5.20999 12.0599C3.34597 9.46889 2.20159 6.50826 1.86999 3.42492C1.84197 3.15014 1.87218 2.87219 1.95879 2.60919C2.0454 2.34619 2.18651 2.10424 2.37341 1.89919C2.56031 1.69414 2.78889 1.53051 3.04383 1.41889C3.29877 1.30727 3.57447 1.25026 3.85299 1.25134H6.85299C7.37556 1.20539 7.89714 1.30929 8.36158 1.55199C8.82602 1.79469 9.21632 2.16756 9.49199 2.62692L11.044 5.33692C11.2852 5.74714 11.4051 6.21607 11.3896 6.68993C11.3741 7.16379 11.2238 7.62284 10.956 7.99992L9.33199 10.3319C10.4287 12.3391 12.0033 14.0137 14.01 15.1109L16.342 13.4869C16.7191 13.2191 17.1781 13.0688 17.652 13.0533C18.1259 13.0378 18.5948 13.1577 19.005 13.3989L21.715 14.9509C22.1742 15.2267 22.5469 15.6171 22.7894 16.0816C23.0319 16.5461 23.1356 17.0677 23.0896 17.5903L22.9996 20.5903H22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

const LocationIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="10" r="3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
)

export default function Contact() {
  const contactMethods = [
    {
      label: 'Email',
      value: contactInfo.email,
      href: `mailto:${contactInfo.email}`,
      icon: <EmailIcon />,
      gradient: 'linear-gradient(135deg, #00f3ff, #0099cc)',
    },
    {
      label: 'Phone',
      value: contactInfo.phone,
      href: `tel:${contactInfo.phone}`,
      icon: <PhoneIcon />,
      gradient: 'linear-gradient(135deg, #bc13fe, #8b0fc7)',
    },
    {
      label: 'Location',
      value: contactInfo.location,
      href: '#',
      icon: <LocationIcon />,
      gradient: 'linear-gradient(135deg, #ff0055, #cc0044)',
    },
  ]

  return (
    <section id="contact" className="contact-section-alt">
      <div className="contact-wrapper-alt">
        {/* Left Side - Info */}
        <div className="contact-info-panel">
          <div className="info-header">
            <div className="status-indicator-alt">
              <span className="pulse-dot"></span>
              <span className="status-text-alt">AVAILABLE NOW</span>
            </div>
          </div>
          
          <h2 className="contact-title-alt">
            Let&apos;s Build<br />
            <span className="title-highlight">Something Amazing</span>
          </h2>
          
          <p className="contact-subtitle-alt">
            I&apos;m always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
          </p>

          <div className="contact-stats">
            <div className="stat-item">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Response Time</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">100%</span>
              <span className="stat-label">Committed</span>
            </div>
          </div>
        </div>

        {/* Right Side - Contact Cards */}
        <div className="contact-cards-panel">
          <div className="contact-cards-grid">
            {contactMethods.map((method, index) => (
              <a
                key={index}
                href={method.href}
                className="contact-card-alt"
                style={{ '--card-gradient': method.gradient } as React.CSSProperties}
              >
                <div className="card-glow-effect"></div>
                <div className="card-content-alt">
                <div className="card-icon-wrapper">
                  <div className="card-icon">{method.icon}</div>
                </div>
                  <div className="card-text-wrapper">
                    <span className="card-label-alt">{method.label}</span>
                    <span className="card-value-alt">{method.value}</span>
                  </div>
                  <div className="card-hover-indicator">
                    <span>→</span>
                  </div>
                </div>
              </a>
            ))}
          </div>

          {/* Social Links */}
          <div className="social-panel-alt">
            <div className="social-title-alt">Follow Me</div>
            <div className="social-buttons-alt">
              {contactInfo.socials.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-button-alt"
                >
                  <span>{social.name}</span>
                  <span className="external-icon">↗</span>
                </a>
              ))}
            </div>
          </div>

          {/* Main CTA */}
          <a
            href={`mailto:${contactInfo.email}`}
            className="main-cta-alt"
          >
            <span className="cta-text">Start a Conversation</span>
            <span className="cta-icon">→</span>
            <div className="cta-shine"></div>
          </a>
        </div>
      </div>

      {/* Footer */}
      <div className="contact-footer-alt">
        <div className="footer-line"></div>
        <p className="footer-content">
          <span className="footer-name-alt">{personalInfo.name}</span>
          <span className="footer-divider">|</span>
          <span>{personalInfo.location}</span>
          <span className="footer-divider">|</span>
          <span>{new Date().getFullYear()}</span>
        </p>
      </div>
    </section>
  )
}
