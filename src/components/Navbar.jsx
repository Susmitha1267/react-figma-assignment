import React, { useState } from 'react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="header">
      <div className="container header-container">
        <a href="#home" className="logo">
          ELEMENTUM
        </a>

        {/* Navigation & Menu wrapper */}
        <div className="nav-wrapper">
          {/* Desktop Navigation */}
          <nav className="desktop-nav">
            <a href="#home" className="nav-link">Home</a>
            <a href="#about" className="nav-link">About</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#portfolio" className="nav-link">Portfolio</a>
            <a href="#blog" className="nav-link">Blog</a>
          </nav>
          
          {/* Hamburger Menu Toggle (always visible on desktop next to links, and on mobile) */}
          <button 
            className={`menu-toggle ${isOpen ? 'open' : ''}`} 
            onClick={toggleMenu}
            aria-label="Toggle Navigation Menu"
          >
            <span className="menu-bar"></span>
            <span className="menu-bar"></span>
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <div className={`mobile-drawer ${isOpen ? 'active' : ''}`}>
        <nav className="mobile-nav">
          <a href="#home" className="mobile-link" onClick={toggleMenu}>Home</a>
          <a href="#about" className="mobile-link" onClick={toggleMenu}>About</a>
          <a href="#services" className="mobile-link" onClick={toggleMenu}>Services</a>
          <a href="#portfolio" className="mobile-link" onClick={toggleMenu}>Portfolio</a>
          <a href="#blog" className="mobile-link" onClick={toggleMenu}>Blog</a>
          <a href="#contact" className="mobile-contact-btn" onClick={toggleMenu}>
            Get in Touch
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
