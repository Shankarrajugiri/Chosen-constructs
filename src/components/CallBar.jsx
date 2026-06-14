import React from 'react';
import './CallBar.css';
import companyInfo, { getPhoneLink } from '../config/companyInfo';

const CallBar = () => {
  return (
    <div className="call-bar">
      <div className="call-bar-info">
        <span className="call-bar-label">Call Us Now</span>
        <span className="call-bar-number">{companyInfo.contact.phone}</span>
      </div>
      <a href={getPhoneLink()} className="call-bar-btn" aria-label="Call us now">
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12a19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 3.6 1.27h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.91a16 16 0 0 0 6 6l.91-.91a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7a2 2 0 0 1 1.72 2.02z"/>
        </svg>
        Call Now
      </a>
    </div>
  );
};

export default CallBar;
