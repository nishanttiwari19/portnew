import { FaGithub, FaLinkedin, FaTwitter, FaCode, FaPaintBrush, FaRocket } from 'react-icons/fa';

export const personalInfo = {
  name: 'Nishant Tiwari',
  title: 'Full Stack Developer & GDG Lead',
  email: 'tiwarinishant985@gmail.com',
  location: 'Rewa, India',
  bio: 'I am a versatile Full Stack Developer and GDG Lead with a strong foundation in Java, Python, and the MERN stack. I bridge the gap between complex backend logic (MySQL, MongoDB) and immersive frontend experiences using Three.js and GSAP.'
};

export const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Work', href: '#work' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const projects = [
  {
    title: 'School Management Portal',
    description: 'A comprehensive management system for educational institutions, streamlining administration, attendance, and student data.',
    image: '/assets/school_portal.png',
    tags: ['React', 'Node.js', 'Express', 'MySQL'],
    link: 'https://anhs-wfhs.onrender.com/',
    github: '#'
  },
  {
    title: 'GDG Rewa Landing Page',
    description: 'A modern, responsive landing page for the Google Developer Group Rewa community.',
    image: 'https://images.unsplash.com/photo-1540575861501-7cf05a4b125a?auto=format&fit=crop&q=80&w=1000',
    tags: ['React', 'Tailwind', 'Vite'],
    link: '#',
    github: '#'
  },
  {
    title: 'AI Career Guidance',
    description: 'An AI-powered platform providing personalized career recommendations using Gemini AI.',
    image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1000',
    tags: ['React', 'Gemini AI', 'Node.js'],
    link: '#',
    github: '#'
  }
];

export const skills = [
  'Java', 'Python', 'HTML', 'CSS', 'JavaScript', 'React', 'Node.js', 'MongoDB', 'Express', 'MySQL', 'MERN Stack', 'OOP', 'DSA', 'Three.js', 'GSAP', 'Canva', 'PowerPoint', 'MS Word'
];

export const services = [
  {
    title: 'Full Stack Development',
    icon: FaCode,
    description: 'Building robust and scalable web applications from front to back.'
  },
  {
    title: 'Community Leadership',
    icon: FaPaintBrush, // Using as a proxy for community/design
    description: 'Leading tech communities and organizing impactful developer events.'
  },
  {
    title: 'AI & 3D Integration',
    icon: FaRocket,
    description: 'Integrating cutting-edge AI and 3D graphics into modern web experiences.'
  }
];

export const socialLinks = [
  { name: 'GitHub', icon: FaGithub, href: 'https://github.com/nishanttiwari19' },
  { name: 'LinkedIn', icon: FaLinkedin, href: 'https://www.linkedin.com/in/nishant-tiwari-7855032a6/' },
  { name: 'Twitter', icon: FaTwitter, href: 'https://twitter.com' }
];
