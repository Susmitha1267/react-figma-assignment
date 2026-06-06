import React, { useState } from 'react';
import './Services.css';

const Services = () => {
  const [expandedIndex, setExpandedIndex] = useState(null);

  const toggleRow = (index) => {
    setExpandedIndex(expandedIndex === index ? null : index);
  };

  const serviceData = [
    {
      leftText: "Office of multiple\ninterest content",
      title: "Colaborative & partnership",
      description: "We work as an extension of your team, not just an outsourced vendor. By aligning our design goals with your business operations, we build long-term partnerships that ensure product consistency and rapid iteration.",
      tags: ["Joint Strategy", "Co-creation Workshops", "Dedicated Teams", "Weekly Syncs"],
    },
    {
      leftText: "The hanger US Air force\ndigital experimental",
      title: "We talk about our weight",
      description: "Transparency is our foundation. We don't hide behind jargon or black-box designs. We share our processes, our research, and our reasoning every step of the way, helping you understand the value behind every design choice.",
      tags: ["Open Process", "Case Studies", "Design Systems", "Shared Roadmaps"],
    },
    {
      leftText: "Delta faucet content,\nsocial, digital",
      title: "Piloting digital confidence",
      description: "Empowering your brand to own its digital presence. We deliver thorough design libraries, clean codebases, and tailored training so your team can confidently scale and maintain the products we build together.",
      tags: ["Component Libraries", "Code Handoffs", "Training Sessions", "Technical Support"],
      hasSticker: true
    }
  ];

  return (
    <section id="services" className="services-section">
      {/* Red/pink squiggly line in the background on the right */}
      <div className="services-bg-squiggly">
        <svg width="400" height="600" viewBox="0 0 400 600" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M 100,0 Q 350,150 150,300 T 350,600" stroke="rgba(251, 197, 216, 0.6)" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </div>

      <div className="container">
        {/* Centered or left-aligned section title */}
        <div className="services-header-top">
          <h2 className="services-title-main">
            What we <span className="highlight-pill-mint">can</span><br />
            <span className="highlight-underline-yellow">offer</span> you!
          </h2>
        </div>

        {/* Services Rows List */}
        <div className="services-rows-list">
          {serviceData.map((service, index) => {
            const isExpanded = expandedIndex === index;
            return (
              <div 
                key={index} 
                className={`services-row-item ${isExpanded ? 'active' : ''}`}
              >
                {/* Main Row Header (Grid) */}
                <div 
                  className="services-row-main"
                  onClick={() => toggleRow(index)}
                  role="button"
                  aria-expanded={isExpanded}
                >
                  {/* Left Column: Row metadata/editorial label */}
                  <div className="services-row-meta">
                    {service.leftText.split('\n').map((line, lIdx) => (
                      <span key={lIdx} className="meta-line">{line}</span>
                    ))}
                  </div>

                  {/* Center Column: Big Title */}
                  <div className="services-row-title-col">
                    <h3 className="services-row-title">
                      {service.title}
                    </h3>
                  </div>

                  {/* Right Column: Arrow */}
                  <div className="services-row-arrow-col">
                    <div className="arrow-circle">
                      <svg className="services-arrow-svg" width="32" height="32" viewBox="0 0 24 24" fill="none">
                        <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Expanding Description Panel */}
                <div className="services-row-expandable">
                  <div className="expandable-inner">
                    <p className="services-row-desc">{service.description}</p>
                    <div className="services-row-tags">
                      {service.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="services-row-tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};

export default Services;
