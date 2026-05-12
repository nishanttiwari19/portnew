import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Landing from './components/Landing';
import About from './components/About';
import Work from './components/Work';
import TechStack from './components/TechStack';
import Contact from './components/Contact';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      setCursorPos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', moveCursor);
    return () => window.removeEventListener('mousemove', moveCursor);
  }, []);

  useGSAP(() => {
    const sections = document.querySelectorAll('.section');
    sections.forEach((section) => {
      gsap.fromTo(section, 
        { opacity: 0, y: 50 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1,
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            end: 'bottom 20%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    });
  });

  return (
    <main style={{ background: 'var(--bg-color)' }}>
      {/* Custom Cursor */}
      <div 
        className="cursor-dot" 
        style={{ left: cursorPos.x, top: cursorPos.y, position: 'fixed', zIndex: 9999, pointerEvents: 'none' }}
      />
      <div 
        className="cursor-outline" 
        style={{ left: cursorPos.x - 16, top: cursorPos.y - 16, position: 'fixed', zIndex: 9998, pointerEvents: 'none' }}
      />

      <Navbar />
      <Landing />
      <About />
      <Work />
      <TechStack />
      <Contact />
      
      <footer style={{ 
        padding: '2rem', 
        textAlign: 'center', 
        borderTop: '1px solid var(--glass-border)',
        color: 'var(--text-secondary)',
        fontSize: '0.9rem'
      }}>
        <p>© {new Date().getFullYear()} Nishant Tiwari. Designed for Innovation.</p>
      </footer>
    </main>
  );
};

export default App;
