import React from 'react';
import { socialLinks, personalInfo } from '../data';
import './styles/Contact.css';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Get In Touch</span>
          <h2 className="section-title">Let's Collaborate</h2>
        </div>

        <div className="contact-grid">
          <div className="contact-info">
            <h3>Ready to start a project?</h3>
            <p>
              I'm always open to discussing new projects, creative ideas or 
              opportunities to be part of your visions.
            </p>
            
            <div className="info-items">
              <div className="info-item">
                <span>Email</span>
                <h4>{personalInfo.email}</h4>
              </div>
              <div className="info-item">
                <span>Location</span>
                <h4>{personalInfo.location}</h4>
              </div>
            </div>

            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a key={index} href={social.href} className="social-icon">
                  <social.icon />
                </a>
              ))}
            </div>
          </div>

          <form className="contact-form glass-card">
            <div className="form-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" placeholder="Your Email" />
            </div>
            <div className="form-group">
              <label>Message</label>
              <textarea placeholder="Your Message" rows={5}></textarea>
            </div>
            <button type="submit" className="btn-primary w-full">Send Message</button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;
