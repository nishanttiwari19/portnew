import React, { useRef } from 'react';
import { skills } from '../data';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './styles/TechStack.css';

const TechStack: React.FC = () => {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const marqueeRef2 = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const marquee = marqueeRef.current;
    if (marquee) {
      const w = marquee.offsetWidth / 2;
      gsap.to(marquee, {
        x: -w,
        duration: 20,
        ease: 'none',
        repeat: -1,
      });
    }

    const marquee2 = marqueeRef2.current;
    if (marquee2) {
      const w = marquee2.offsetWidth / 2;
      gsap.to(marquee2, {
        x: w,
        duration: 25,
        ease: 'none',
        repeat: -1,
      });
    }
  });

  return (
    <section id="skills" className="section tech-section">
      <div className="container">
        <div className="section-header">
          <span className="section-subtitle">Abilities</span>
          <h2 className="section-title">Technical Arsenal</h2>
        </div>
      </div>

      <div className="marquee-wrapper">
        <div className="marquee-content" ref={marqueeRef}>
          {skills.concat(skills).map((skill, index) => (
            <div key={index} className="skill-item glass-card">
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="marquee-wrapper reverse">
        <div className="marquee-content" ref={marqueeRef2} style={{ transform: 'translateX(-50%)' }}>
          {skills.concat(skills).map((skill, index) => (
            <div key={index} className="skill-item glass-card">
              <span className="skill-name">{skill}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TechStack;
