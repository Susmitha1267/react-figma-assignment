import React from 'react';
import './Hero.css';

const Hero = () => {
  const avatars = [
    {
      id: 1,
      name: "Marcus",
      role: "Strategy",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=120&h=120&fit=crop&crop=face",
      offset: "translateY(40px)"
    },
    {
      id: 2,
      name: "Elena",
      role: "Design",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=120&h=120&fit=crop&crop=face",
      offset: "translateY(15px)"
    },
    {
      id: 3,
      name: "Kenji",
      role: "Branding",
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=120&h=120&fit=crop&crop=face",
      offset: "translateY(0px)"
    },
    {
      id: 4,
      name: "Sophia",
      role: "Dev",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=120&h=120&fit=crop&crop=face",
      offset: "translateY(-10px)"
    },
    {
      id: 5,
      name: "David",
      role: "Creative",
      img: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=120&h=120&fit=crop&crop=face",
      offset: "translateY(0px)"
    },
    {
      id: 6,
      name: "Amara",
      role: "Product",
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&h=120&fit=crop&crop=face",
      offset: "translateY(15px)"
    },
    {
      id: 7,
      name: "Tobias",
      role: "Motion",
      img: "https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=120&h=120&fit=crop&crop=face",
      offset: "translateY(40px)"
    }
  ];

  return (
    <section id="home" className="hero-section">
      {/* Decorative floating elements */}
      <div className="decor-shape shape-purple float-slow"></div>
      <div className="decor-shape shape-pink float-medium"></div>
      
      <div className="container hero-container">
        {/* Squiggly decoration on far left */}
        <div className="left-squiggly">
          <svg width="40" height="120" viewBox="0 0 40 120" fill="none">
            <path d="M10 10C25 30 5 50 20 70C35 90 15 110 30 130" stroke="#FBC5D8" strokeWidth="3" strokeLinecap="round" fill="none" />
          </svg>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            The <span className="highlight-underline-yellow">thinkers</span> and doers were <span className="highlight-pill-pink">changing</span> the <span className="highlight-pill-mint">status Quo</span> with
          </h1>
          
          <p className="hero-subtitle">
            We are a modern creative agency designed for digital-first brands. By merging strategic design, technological craftsmanship, and clear messaging, we build digital products that move companies forward.
          </p>
        </div>

        {/* Avatar Wave Container */}
        <div className="avatar-wave-wrapper">
          <div className="avatar-wave">
            {avatars.map((avatar) => (
              <div 
                key={avatar.id} 
                className="avatar-card" 
                style={{ transform: avatar.offset }}
              >
                <div className="avatar-image-container">
                  <img src={avatar.img} alt={avatar.name} className="avatar-img" />
                  <div className="avatar-hover-info">
                    <span className="avatar-name">{avatar.name}</span>
                    <span className="avatar-role">{avatar.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
