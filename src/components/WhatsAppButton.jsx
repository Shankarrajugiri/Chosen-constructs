import React from 'react';
import './WhatsAppButton.css';
import { getWhatsAppURL } from '../config/companyInfo';
import companyInfo from '../config/companyInfo';

const WhatsAppButton = () => {
  const handleWhatsAppClick = () => {
    window.open(getWhatsAppURL(), '_blank');
  };

  return (
    <button
      className="whatsapp-button visible"
      onClick={handleWhatsAppClick}
      aria-label="Contact us on WhatsApp"
    >
      <div className="whatsapp-icon-wrap">
        <svg
          className="whatsapp-icon"
          viewBox="0 0 32 32"
          fill="currentColor"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M16 0c-8.837 0-16 7.163-16 16 0 2.825 0.737 5.607 2.137 8.048l-2.137 7.952 8.144-2.112c2.366 1.256 5.053 1.925 7.856 1.925 8.837 0 16-7.163 16-16s-7.163-16-16-16zM16 29.297c-2.544 0-5.031-0.731-7.2-2.112l-0.519-0.306-5.375 1.394 1.431-5.325-0.331-0.544c-1.519-2.256-2.319-4.894-2.319-7.619 0-7.319 5.956-13.275 13.275-13.275s13.275 5.956 13.275 13.275c0 7.319-5.956 13.275-13.275 13.275zM23.294 19.175c-0.394-0.197-2.331-1.15-2.694-1.281s-0.625-0.197-0.888 0.197c-0.262 0.394-1.019 1.281-1.25 1.544s-0.462 0.297-0.856 0.1c-0.394-0.197-1.663-0.613-3.169-1.956-1.169-1.044-1.962-2.331-2.194-2.725s-0.025-0.606 0.175-0.8c0.181-0.175 0.394-0.462 0.594-0.694s0.262-0.394 0.394-0.656c0.131-0.262 0.069-0.494-0.031-0.694s-0.888-2.144-1.219-2.938c-0.319-0.775-0.644-0.669-0.888-0.681-0.231-0.012-0.494-0.012-0.756-0.012s-0.694 0.1-1.056 0.494c-0.363 0.394-1.387 1.356-1.387 3.306s1.419 3.831 1.619 4.1c0.2 0.262 2.794 4.269 6.769 5.981 0.944 0.406 1.681 0.65 2.256 0.831 0.95 0.3 1.813 0.256 2.494 0.156 0.762-0.113 2.331-0.95 2.663-1.869s0.331-1.706 0.231-1.869c-0.094-0.175-0.356-0.275-0.75-0.469z" />
        </svg>
      </div>
      <span className="whatsapp-pill-text">Chat with us</span>
    </button>
  );
};

export default WhatsAppButton;
