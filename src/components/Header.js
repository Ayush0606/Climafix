import React, { useState } from 'react';
import ThemeToggle from './ThemeToggle';
import './Header.css';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="header">
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">
            <a href="/" className="logo-link">
              <span className="logo-text">ClimaFix</span>
            </a>
          </div>
          
          <div className="nav-right">
            <ul className={`nav-menu ${isMenuOpen ? 'active' : ''}`}>
              <li className="nav-item">
                <a href="/" className="nav-link" onClick={closeMenu}>Home</a>
              </li>
              <li className="nav-item">
                <a href="/about" className="nav-link" onClick={closeMenu}>About</a>
              </li>
              <li className="nav-item">
                <a href="/blog" className="nav-link" onClick={closeMenu}>Blog</a>
              </li>
              <li className="nav-item">
                <a href="/summit" className="nav-link active" onClick={closeMenu}>Summit</a>
              </li>
              <li className="nav-item">
                <a href="/videos" className="nav-link" onClick={closeMenu}>Videos</a>
              </li>
            </ul>
            
            <ThemeToggle />
            
            <div className="nav-toggle" onClick={toggleMenu}>
              <span className={`nav-toggle-bar ${isMenuOpen ? 'open' : ''}`}></span>
              <span className={`nav-toggle-bar ${isMenuOpen ? 'open' : ''}`}></span>
              <span className={`nav-toggle-bar ${isMenuOpen ? 'open' : ''}`}></span>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;