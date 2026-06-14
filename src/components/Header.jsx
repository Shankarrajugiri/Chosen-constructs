import React, { useState, useEffect } from 'react';
import './Header.css';
import companyInfo from '../config/companyInfo';
import ThemeToggle from './ThemeToggle';
import logoImg from '../assets/Logo.png';

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const { logo: logoConfig, name: companyName } = companyInfo;

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const sections = ['home', 'services', 'projects'];
    const handleScroll = () => {
      const scrollY = window.scrollY + 100; // offset for header
      let current = 'home';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollY) {
          current = id;
        }
      }
      setActiveSection(current);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    const offset = 70;
    const top = el.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    // Close mobile menu if open
    setMenuOpen(false);
  };

  return (
    <header className={`header ${scrolled ? 'scrolled' : ''}`}>
      <div className="header-content">
        <div className="logo-container">
          <a href="#home" className="logo" onClick={(e) => scrollToSection(e, 'home')}>
            {logoConfig.useImage ? (
              <img src={logoImg} alt={logoConfig.alt} className="logo-image" />
            ) : (
              <span className="logo-icon">{logoConfig.emoji}</span>
            )}
            <span className="logo-text">{companyName}</span>
          </a>
        </div>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <span />
          <span />
          <span />
        </button>

        <div className={`nav-overlay ${menuOpen ? 'open' : ''}`} onClick={() => setMenuOpen(false)} />
        <nav className={`nav ${menuOpen ? 'open' : ''}`}>
          <a href="#home" className={activeSection === 'home' ? 'nav-link active' : 'nav-link'} onClick={(e) => scrollToSection(e, 'home')}>Home</a>
          <a href="#services" className={activeSection === 'services' ? 'nav-link active' : 'nav-link'} onClick={(e) => scrollToSection(e, 'services')}>Services</a>
          <a href="#projects" className={activeSection === 'projects' ? 'nav-link active' : 'nav-link'} onClick={(e) => scrollToSection(e, 'projects')}>Projects</a>
          <ThemeToggle />
        </nav>
      </div>
    </header>
  );
};

export default Header;
