import React, { useState, useEffect } from 'react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      name: "Sarah Jenkins",
      role: "Founder, Bloom Studio",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face",
      quote: "Elementum delivered the site with inthe timeline as they requested. Inthe end, the client found a 50% increase in traffic with in days since its launch. They also had an impressive ability to use technologies that the company hasn't used, which have also proved to be easy to use and reliable",
      style: { top: '15%', left: '12%', width: '70px', height: '70px' }
    },
    {
      id: 2,
      name: "Liam O'Connor",
      role: "Product Lead, Apex Tech",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face",
      quote: "Working with Elementum has completely changed how our company approaches digital design. They didn't just deliver mockups; they reshaped our design system and helped us confidently launch our product ahead of schedule.",
      style: { top: '48%', left: '8%', width: '85px', height: '85px' }
    },
    {
      id: 3,
      name: "Mia Lin",
      role: "Marketing Director, Vibe",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face",
      quote: "The attention to detail, spacing, and modern typography was exactly what we were looking for. Our website traffic increased by 45% within the first month after launch. Highly recommended team!",
      style: { top: '80%', left: '15%', width: '60px', height: '60px' }
    },
    {
      id: 4,
      name: "Aisha Rahman",
      role: "Creative Director, Synthesis",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=face",
      quote: "Elementum stands out in a sea of generic agencies. They brought deep strategy, structural cleanliness, and a highly collaborative mindset. The transition between phases was incredibly seamless.",
      style: { top: '12%', right: '14%', width: '60px', height: '60px' }
    },
    {
      id: 5,
      name: "Mateo Silva",
      role: "CTO, Nextwave",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face",
      quote: "A rare mix of design creativity and technical execution. The modular structure of the code they delivered makes it easy for our internal developers to build and expand. Pure gold.",
      style: { top: '46%', right: '10%', width: '90px', height: '90px' }
    },
    {
      id: 6,
      name: "Chloe Dupont",
      role: "Brand Specialist, L'Atelier",
      img: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face",
      quote: "From our first kick-off call, we knew we were in safe hands. The team asked deeply incisive questions that forced us to clarify our goals, leading to an output that surpassed our high expectations.",
      style: { top: '78%', right: '16%', width: '75px', height: '75px' }
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [fadeState, setFadeState] = useState('fade-in');

  const handleAvatarSelect = (index) => {
    if (index === activeIndex) return;
    setFadeState('fade-out');
    setTimeout(() => {
      setActiveIndex(index);
      setFadeState('fade-in');
    }, 250); // Matches transition duration
  };

  const activeTestimonial = testimonials[activeIndex];

  return (
    <section id="testimonials" className="testimonials-section">
      <div className="container testimonials-container">
        
        <div className="testimonials-header">
          <h2 className="testimonials-title">
            <span className="highlight-pill-mint">What</span> our customer <br />
            says <span className="highlight-double-underline-yellow">About Us</span>
          </h2>
        </div>

        {/* Testimonials Interactive Workspace */}
        <div className="testimonials-workspace">
          
          {/* Floating Avatars (Left Side) */}
          <div className="floating-avatars-group">
            {testimonials.slice(0, 3).map((item, idx) => {
              const globalIndex = idx;
              const isActive = activeIndex === globalIndex;
              return (
                <button
                  key={item.id}
                  className={`floating-avatar-btn float-medium ${isActive ? 'active' : ''}`}
                  style={item.style}
                  onClick={() => handleAvatarSelect(globalIndex)}
                  onMouseEnter={() => handleAvatarSelect(globalIndex)}
                  aria-label={`View testimonial from ${item.name}`}
                >
                  <img src={item.img} alt={item.name} className="floating-avatar-img" />
                </button>
              );
            })}
          </div>

          {/* Central Quote Card */}
          <div className={`quote-card-wrapper ${fadeState}`}>
            <div className="quote-card">
              <p className="quote-text">
                <span className="quote-mark-inline left">“</span>
                {activeTestimonial.quote}
                <span className="quote-mark-inline right">”</span>
              </p>
            </div>
          </div>

          {/* Floating Avatars (Right Side) */}
          <div className="floating-avatars-group">
            {testimonials.slice(3, 6).map((item, idx) => {
              const globalIndex = idx + 3;
              const isActive = activeIndex === globalIndex;
              return (
                <button
                  key={item.id}
                  className={`floating-avatar-btn float-slow ${isActive ? 'active' : ''}`}
                  style={item.style}
                  onClick={() => handleAvatarSelect(globalIndex)}
                  onMouseEnter={() => handleAvatarSelect(globalIndex)}
                  aria-label={`View testimonial from ${item.name}`}
                >
                  <img src={item.img} alt={item.name} className="floating-avatar-img" />
                </button>
              );
            })}
          </div>

        </div>

        {/* Small screen mobile avatar list (fallback layout for usability) */}
        <div className="mobile-avatars-list">
          {testimonials.map((item, index) => (
            <button
              key={item.id}
              className={`mobile-avatar-btn ${index === activeIndex ? 'active' : ''}`}
              onClick={() => handleAvatarSelect(index)}
            >
              <img src={item.img} alt={item.name} />
            </button>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
