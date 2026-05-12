import React, { useRef } from 'react';
import CharacterScene from './Character/CharacterScene';
import { personalInfo } from '../data';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import './styles/Landing.css';

const Landing: React.FC = () => {
  const container = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const btnRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    
    tl.from(titleRef.current, {
      y: 100,
      opacity: 0,
      duration: 1,
      ease: 'power4.out',
      delay: 0.5
    })
    .from(subtitleRef.current, {
      y: 50,
      opacity: 0,
      duration: 0.8,
      ease: 'power3.out'
    }, '-=0.5')
    .from(btnRef.current, {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: 'power2.out'
    }, '-=0.3');
  }, { scope: container });

  return (
    <section id="home" className="landing-section" ref={container}>
      <div className="landing-bg">
        <CharacterScene />
      </div>
      
      <div className="container landing-content">
        <h1 ref={titleRef} className="landing-title">
          I'm <span className="gradient-text">{personalInfo.name}</span>
        </h1>
        <p ref={subtitleRef} className="landing-subtitle">
          {personalInfo.title}. Specializing in immersive experiences, 
          community building, and modern AI-driven applications.
        </p>
        <div ref={btnRef} className="landing-actions">
          <a href="#work" className="btn-primary">View My Work</a>
          <a href="#about" className="btn-secondary">About Me</a>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="mouse">
          <div className="wheel"></div>
        </div>
        <span>Scroll Down</span>
      </div>
    </section>
  );
};

export default Landing;
