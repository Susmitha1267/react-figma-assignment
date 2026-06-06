import React from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  return (
    <div className="app-wrapper">
      {/* Navigation */}
      <Navbar />

      {/* Main Content Area */}
      <main>
        {/* Section 1: Hero */}
        <Hero />

        {/* Section 2 & 3: About (Split layouts & SVG Squiggly Connector) */}
        <About />

        {/* Section 4: Services (Accordion) */}
        <Services />

        {/* Section 5: Testimonials (Interactive Customer Avatars & Quotes) */}
        <Testimonials />

        {/* Section 6: Newsletter Subscribe */}
        <Newsletter />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
