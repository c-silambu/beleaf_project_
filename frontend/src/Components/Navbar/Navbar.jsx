import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/Group3.png";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">
          <img src={logo} alt="ironic" />
        </div>

        
        <div
          className={`hamburger ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
          <li><a href="#home">HOME</a></li>
          <li><a href="#about">ABOUT</a></li>
          <li><a href="#features">FEATURES</a></li>
          <li><a href="#roadmap">ROADMAP</a></li>
          <li><a href="#faq">FAQ</a></li>
          <li><a href="#insights">INSIGHTS</a></li>
          <div className="mobile-btn">
            <button className="btn-try">
              <span>✨</span> TRY IT NOW
            </button>
          </div>
        </ul>

        <div className="nav-btn-wrapper">
          <button className="btn-try">
            <span>✨</span> TRY IT NOW
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;