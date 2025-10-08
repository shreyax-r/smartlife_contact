import React from 'react';
import './ContactInfo.css'; // create this if not already

export default function ContactInfo() {
  return (
    <div className="contact-info-container">
      <h2>REACH US HERE</h2>

      <div className="contact-item">
        <div>📍</div>
        <p>2nd Floor, Office No 204, 
          Farooqi Gym Building, 
          Al Quoz Dubai, UAE</p>
      </div>

      <div className="contact-item">
        <div>☎️</div>
        <p>+971 544320123</p>
      </div>

      <div className="contact-item">
        <div>✉️</div>
        <p>admin@smartlifefoundation.org</p>
      </div>

      <div className="social-section">
        <div className="social-icons">
          <a href="https://www.facebook.com/SmartLifeFoundation" target="_blank" rel="noreferrer">
            <img src="/icons/facebook.png" alt="Facebook" />
          </a>
          <a href="https://www.instagram.com/smartlifeorg" target="_blank" rel="noreferrer">
            <img src="/icons/instagram.png" alt="Instagram" />
          </a>
          <a href="https://www.linkedin.com/company/smart-life-foundation" target="_blank" rel="noreferrer">
            <img src="/icons/linkedin.png" alt="LinkedIn" />
          </a>
          <a href="https://x.com/SmartLife_Sapna" target="_blank" rel="noreferrer">
            <img src="/icons/twitter.png" alt="Twitter" />
          </a>
        </div>
      </div>
    </div>
  );
}
