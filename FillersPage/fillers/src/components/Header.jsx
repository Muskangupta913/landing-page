import React, { useState } from "react";
import "./Header.css";
import logo from "../images/logooo.png";

const Header = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header">
      <div className="header-container">
        {/* Logo */}
        <div className="logo">
          <a href="/" onClick={() => window.location.reload()}>
            <img src={logo} alt="RamaCare PolyClinic" />
          </a>
          <div className="logo-texts">
            <span className="logo-text">RAMACARE</span>
            <span className="logo-subtext">POLY CLINIC</span>
          </div>
        </div>

        {/* Hamburger for mobile */}
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        {/* Navigation */}
        <nav className={`nav ${menuOpen ? "open" : ""}`}>
          <a href="#about-section" onClick={() => setMenuOpen(false)}>About</a>
          <a href="#faq-section" onClick={() => setMenuOpen(false)}>FAQs</a>
          <a href="#contact-section" onClick={() => setMenuOpen(false)}>Contact Us</a>

          {/* Appointment button (inside mobile menu) */}
          <div className="appointment-btn mobile-btn">
            <a href="#contact-section" onClick={() => setMenuOpen(false)}>
              <button>Get Appointment</button>
            </a>
          </div>
        </nav>

        {/* Appointment button (desktop/tablet only) */}
        <div className="appointment-btn desktop-btn">
          <a href="#contact-section">
            <button>Get Appointment</button>
          </a>
        </div>
      </div>
    </header>  
  );
};

export default Header;
