import React from 'react';
import './TokenInfo.css';

const TokenInfo = () => {
  return (
    <section className="token-info-section">
      <div className="container token-container">
        
       
       
        <div className="token-card progress-card">
          <h2>Token sales progress</h2>
          <div className="stats-row">
            <div>
              <p className="label">TOTAL COIN</p>
              <p className="value">3,499,000</p>
            </div>
            <div className="text-right">
              <p className="label">RAISED</p>
              <p className="value">5,723 COIN</p>
            </div>
          </div>

          <div className="progress-bar-container">
            <div className="progress-bar" style={{width: '15%'}}></div>
            <span className="progress-marker" style={{left: '15%'}}></span>
          </div>

          <div className="cap-row">
            <div>
              <p className="label">SOFT CAP</p>
              <p className="value-blue">57,000</p>
            </div>
            <div className="text-right">
              <p className="label">HARD CAP</p>
              <p className="value-blue">2,500,000</p>
            </div>
          </div>

          <div className="timer-section">
            <p>Token sale ends in:</p>
            <div className="timer-display">
              48 : 15 : 57 : 30
            </div>
          </div>

          <button className="register-btn">
             REGISTER & BUY TOKEN
          </button>
        </div>

      
      
        <div className="token-card info-card">
          <h2>Sales information</h2>
          <div className="info-list">
            <div className="info-item">
              <span>PUBLIC SALES START IN</span>
              <span>JANUARY 01, 2025</span>
            </div>
            <div className="info-item">
              <span>SALE ENDS</span>
              <span>DECEMBER 30, 2026</span>
            </div>
            <div className="info-item">
              <span>TOKEN SUPPLY</span>
              <span>499,000,000</span>
            </div>
            <div className="info-item">
              <span>T. ALLOCATED FOR ICO</span>
              <span>299,000,000</span>
            </div>
            <div className="info-item">
              <span>ACCEPTED</span>
              <span className="blue-text">ETH, BTC, SHIV, CRT</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default TokenInfo;