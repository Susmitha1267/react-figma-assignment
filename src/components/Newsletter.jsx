import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(''); // 'success', 'error', or ''

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email) {
      setStatus('error');
      return;
    }
    
    // Simple email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setStatus('error');
      return;
    }

    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus(''), 5000);
  };

  return (
    <section className="newsletter-section">
      <div className="container newsletter-container">
        
        {/* Left abstract squiggly decoration */}
        <div className="newsletter-decor-left">
          <svg width="60" height="100" viewBox="0 0 60 100" fill="none">
            <path d="M10,10 Q30,40 10,70 T50,90" stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.15" />
          </svg>
        </div>

        {/* Right abstract purple half-circle */}
        <div className="newsletter-decor-right float-slow"></div>

        <div className="newsletter-box">
          <h2 className="newsletter-title">Subscribe to <br />our newsletter</h2>
          <p className="newsletter-subtitle">
            Receive curated design insights, structural coding tips, and agency news directly in your inbox. No spam, ever.
          </p>

          <form className="newsletter-form" onSubmit={handleSubscribe}>
            <div className="newsletter-input-wrapper">
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="newsletter-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email Address for Newsletter"
              />
              <button type="submit" className="newsletter-submit-btn">
                Subscribe
              </button>
            </div>
          </form>

          {status === 'success' && (
            <p className="newsletter-message success-message">
              Thank you for subscribing! Check your inbox soon.
            </p>
          )}
          {status === 'error' && (
            <p className="newsletter-message error-message">
              Please enter a valid email address.
            </p>
          )}
        </div>

      </div>
    </section>
  );
};

export default Newsletter;
