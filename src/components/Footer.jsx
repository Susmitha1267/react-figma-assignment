import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer-section">
      <div className="container footer-container">
        
        {/* Horizontal Line above footer columns */}
        <div className="footer-divider"></div>

        {/* Footer Navigation Columns */}
        <div className="footer-grid">
          
          {/* Company Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Company</h4>
            <ul className="footer-links">
              <li><a href="#home" className="footer-link">Home</a></li>
              <li><a href="#about" className="footer-link">Studio</a></li>
              <li><a href="#services" className="footer-link">Service</a></li>
              <li><a href="#blog" className="footer-link">Blog</a></li>
            </ul>
          </div>

          {/* Terms & Policies Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Terms & Policies</h4>
            <ul className="footer-links">
              <li><a href="#privacy" className="footer-link">Privacy Policy</a></li>
              <li><a href="#terms" className="footer-link">Terms & Conditions</a></li>
              <li><a href="#explore" className="footer-link">Explore</a></li>
              <li><a href="#accessibility" className="footer-link">Accessibility</a></li>
            </ul>
          </div>

          {/* Follow Us Column */}
          <div className="footer-col">
            <h4 className="footer-col-title">Follow Us</h4>
            <ul className="footer-links">
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer" className="footer-link">Instagram</a></li>
              <li><a href="https://linkedin.com" target="_blank" rel="noreferrer" className="footer-link">LinkedIn</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noreferrer" className="footer-link">Youtube</a></li>
              <li><a href="https://twitter.com" target="_blank" rel="noreferrer" className="footer-link">Twitter</a></li>
            </ul>
          </div>

          {/* Terms & Policies (Contact Details) Column */}
          <div className="footer-col contact-col">
            <h4 className="footer-col-title">Terms & Policies</h4>
            <ul className="footer-links contact-details">
              <li>1498w Fulton ste, STE</li>
              <li>20 Chicago, IL 60607.</li>
              <li className="contact-gap"></li>
              <li>(123)456789000</li>
              <li className="contact-gap"></li>
              <li><a href="mailto:info@elementum.com" className="footer-link">info@elementum.com</a></li>
            </ul>
          </div>

        </div>

        {/* Footer Bottom Bar - Centered Copyright */}
        <div className="footer-bottom">
          <p className="copyright">
            ©2023 elementum. All rights reserved
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
