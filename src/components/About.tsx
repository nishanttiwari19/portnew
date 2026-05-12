import React from 'react';
import { services, personalInfo } from '../data';
import './styles/About.css';

const About: React.FC = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Introduction</span>
          <h2 className="section-title">Professional Overview</h2>
        </div>

        <div className="about-grid">
          <div className="about-text">
            <p>
              {personalInfo.bio}
            </p>
            <p>
              Based in {personalInfo.location}, I lead technical communities and 
              build high-performance applications that push the boundaries 
              of traditional web design.
            </p>
            <div className="about-stats">
              <div className="stat-item">
                <h3>3+</h3>
                <span>Years Exp.</span>
              </div>
              <div className="stat-item">
                <h3>20+</h3>
                <span>Projects</span>
              </div>
              <div className="stat-item">
                <h3>15+</h3>
                <span>Clients</span>
              </div>
            </div>
          </div>

          <div className="about-services">
            {services.map((service, index) => (
              <div key={index} className="glass-card service-card">
                <div className="service-icon">
                  <service.icon />
                </div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
