import React, { useState, useEffect } from 'react';
import './PageLoader.css';
import companyInfo from '../config/companyInfo';
import logoImg from '../assets/Logo.png';

const PageLoader = ({ onDone }) => {
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(onDone, 700);
    }, 2400);
    return () => clearTimeout(timer);
  }, [onDone]);

  return (
    <div className={`page-loader ${fadeOut ? 'fade-out' : ''}`}>
      <div className="loader-center">
        <img src={logoImg} alt={companyInfo.logo.alt} className="loader-logo-img" />

        <div className="loader-text">
          <p className="loader-name">{companyInfo.name}</p>
          <p className="loader-tagline">{companyInfo.tagline}</p>
        </div>

        <div className="loader-bar-wrap">
          <div className="loader-bar" />
        </div>

        <div className="loader-dots">
          <span className="ldot ld1" />
          <span className="ldot ld2" />
          <span className="ldot ld3" />
        </div>
      </div>
    </div>
  );
};

export default PageLoader;
