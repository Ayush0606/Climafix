import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <h1 className="hero-title">
            The CLIMAFIX Summit is a leading summit that gets together all the key Indian climate innovation stakeholders in one place.
          </h1>
          <div className="hero-image">
            <img 
              src="https://www.climafix.in/uploads/climafix_group.jpg" 
              alt="ClimaFix Group" 
              className="summit-image"
            />
          </div>
          <div className="hero-cta">
            <a 
              href="/summit/2025" 
              className="cta-button"
            >
              LEARN MORE ABOUT CLIMAFIX SUMMIT 2025...
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;