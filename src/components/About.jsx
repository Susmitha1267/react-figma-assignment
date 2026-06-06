import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="about-section">
      {/* Visual connection: Squiggly SVG path running through the background */}
      <div className="connector-path-container">
        <svg className="connector-path-svg" viewBox="0 0 1440 800" fill="none" preserveAspectRatio="none">
          <path 
            d="M -100,50 Q 300,-100 700,200 T 1500,750" 
            stroke="rgba(251, 197, 216, 0.4)" 
            strokeWidth="4" 
            strokeDasharray="8 8" 
            fill="none" 
          />
          <path 
            d="M -100,50 Q 300,-100 700,200 T 1500,750" 
            stroke="var(--accent-pink)" 
            strokeWidth="4" 
            strokeLinecap="round"
            fill="none" 
            className="animated-path"
          />
        </svg>
      </div>

      <div className="container">
        {/* Subsection 1: Tomorrow should be better than today */}
        <div className="about-row about-row-1">
          <div className="about-col-text">
            <h2 className="about-title">
              Tomorrow should <br />
              be <span className="highlight-pill-pink">better than today</span>
            </h2>
            <p className="about-paragraph">
              We help companies define their digital future. By questioning standard conventions and looking at problems from fresh angles, we craft custom digital systems that create lasting impact and separate you from the noise.
            </p>
            <a href="#services" className="about-cta-link">
              <span>Explore our services</span>
              <svg className="cta-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>

          <div className="about-col-graphic">
            <div className="graphic-wrapper-1">
              {/* Background gradient bubble */}
              <div className="graphic-bubble-gradient pulse-soft"></div>
              {/* Main image container */}
              <div className="image-circle-container main-image-circle float-slow">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=500&h=500&fit=crop" 
                  alt="Team collaboration" 
                  className="graphic-img"
                />
              </div>
              {/* Floating decorative mini shape */}
              <div className="graphic-shape-mini float-medium"></div>
            </div>
          </div>
        </div>

        {/* Subsection 2: See how we can help you progress */}
        <div className="about-row about-row-2">
          <div className="about-col-graphic">
            <div className="graphic-wrapper-2">
              {/* Floating decorative triangles */}
              <div className="triangle float-slow triangle-1"></div>
              <div className="triangle float-medium triangle-2"></div>
              
              {/* Image Container */}
              <div className="image-circle-container secondary-image-circle float-medium">
                <img 
                  src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&h=500&fit=crop" 
                  alt="Developer working on laptop" 
                  className="graphic-img"
                />
              </div>
            </div>
          </div>

          <div className="about-col-text">
            <h2 className="about-title">
              See how we can <br />
              <span className="highlight-underline-yellow">help you progress</span>
            </h2>
            <p className="about-paragraph">
              From refining your product concept to building a scalable technological infrastructure, we cover the full cycle of web and app creation. Our collaborative approach ensures your brand's core values are embedded in every pixel.
            </p>
            <a href="#services" className="about-cta-link">
              <span>Read more</span>
              <svg className="cta-arrow" width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
