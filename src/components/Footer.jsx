import React from 'react';
import './Footer.css';
import companyInfo, { getFullAddress, getEmailLink, getPhoneLink } from '../config/companyInfo';

const IconFacebook = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const IconInstagram = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" fill="none" stroke="currentColor" strokeWidth="2"/>
    <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2"/>
    <circle cx="17.5" cy="6.5" r="1.5"/>
  </svg>
);

const IconLinkedin = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect x="2" y="9" width="4" height="12"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
);

const IconTwitter = () => (
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/>
  </svg>
);

const Footer = () => {
  return (
    <footer id="contact" className="footer">
      <div className="footer-container">
        <div className="footer-content">

          <div className="footer-section">
            <h3 className="footer-title">{companyInfo.name}</h3>
            <p className="footer-description">
              Built on trust, transparency, and integrity — we prioritise your desire and turn hard work into timeless structures. Your dream is the foundation of everything we build.
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Get In Touch</h4>
            <div className="contact-info">
              <div className="contact-item">
                <span className="contact-icon-dot" />
                <a href={getEmailLink()} className="contact-link">{companyInfo.contact.email}</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon-dot" />
                <a href={getPhoneLink()} className="contact-link">{companyInfo.contact.phone}</a>
              </div>
              <div className="contact-item">
                <span className="contact-icon-dot" />
                <span className="contact-text">{getFullAddress()}</span>
              </div>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Quick Links</h4>
            <div className="footer-links">
              <a href="#home"     className="footer-link">Home</a>
              <a href="#services" className="footer-link">Services</a>
              <a href="#projects" className="footer-link">Projects</a>
              <a href="#contact"  className="footer-link">Contact</a>
            </div>
          </div>

          <div className="footer-section">
            <h4 className="footer-heading">Follow Us</h4>
            <div className="social-links">
              {companyInfo.social.facebook && (
                <a href={companyInfo.social.facebook} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Facebook">
                  <IconFacebook />
                </a>
              )}
              {companyInfo.social.instagram && (
                <a href={companyInfo.social.instagram} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Instagram">
                  <IconInstagram />
                </a>
              )}
              {companyInfo.social.linkedin && (
                <a href={companyInfo.social.linkedin} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="LinkedIn">
                  <IconLinkedin />
                </a>
              )}
              {companyInfo.social.twitter && (
                <a href={companyInfo.social.twitter} target="_blank" rel="noopener noreferrer" className="social-link" aria-label="Twitter">
                  <IconTwitter />
                </a>
              )}
            </div>
          </div>

        </div>

        <div className="footer-bottom">
          <p className="copyright">© {new Date().getFullYear()} {companyInfo.name}. All rights reserved.</p>
          <p className="tagline">{companyInfo.tagline}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
