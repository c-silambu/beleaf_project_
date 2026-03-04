import React from 'react';
import './Hero.css';
import heroImg from '../../assets/imgd.png'; 

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <p className="sub-title">
            <span className="arrow">▶</span> A NEW SMART BLOCK CHAIN
          </p>
          
          <h1 className="main-title">
            Investing in <br /> 
            thing <br /> 
            backed <br /> 
            by products
          </h1>

          <div className="hero-actions">
            <button className="btn-purple">
              <span className="icon">⬢</span> WHITEPAPER
            </button>
            <button className="btn-glass">
              <span className="icon">⚡</span> PURCHASE TOKEN
            </button>
          </div>
        </div>

        <div className="hero-visual">
          <img src={heroImg} alt="Crypto Visual" className="float-anim" />
        </div>
      </div>
      
      {/* Wave Background Overlay */}
      <div className="hero-wave"></div>
    </section>
  );
};

export default Hero;