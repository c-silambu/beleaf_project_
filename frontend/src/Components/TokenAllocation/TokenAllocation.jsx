import React from 'react';
import './TokenAllocation.css';
import allocationImg from '../../assets/im.png'; 


const TokenAllocation = () => {
  const salesData = [
    { tag: "PRE-SALES", bonus: "25%", label: "EARLY-BONUS" },
    { tag: "ICO SALES-WEEK 1", bonus: "15%", label: "EARLY-BONUS" },
    { tag: "ICO SALES-WEEK 2", bonus: "1%", label: "EARLY-BONUS" }
  ];

  return (
    <section className="allocation-summary-section">
      <div className="container">
        
        
        
        <div className="allocation-top">
          <div className="alloc-left">
            <img src={allocationImg} alt="Allocation 3D" className="floating-3d" />
          </div>
          <div className="alloc-right">
            <div className="tag-row">
              <span className="purple-arrow">▶</span>
              <p className="sub-tag">SUMMARY OF ICO</p>
            </div>
            <h2 className="section-title">Token allocation summary</h2>

            <div className="progress-list">
              <div className="progress-item">
                <p>Token Offer - <span className="cyan-val">46.000.000</span></p>
                <div className="bar"><div className="fill" style={{width: '46%'}}></div></div>
              </div>
              <div className="progress-item">
                <p>UTO Bounties - <span className="cyan-val">11.500.000</span></p>
                <div className="bar"><div className="fill" style={{width: '25%'}}></div></div>
              </div>
              <div className="progress-item">
                <p>UTO Community Reserve - <span className="cyan-val">423.000.000</span></p>
                <div className="bar"><div className="fill" style={{width: '80%'}}></div></div>
              </div>
              <div className="progress-item">
                <p>UTO Community Building - <span className="cyan-val">23.000.000</span></p>
                <div className="bar"><div className="fill" style={{width: '15%'}}></div></div>
              </div>
            </div>
          </div>
        </div>

 
 
        <div className="sales-bonus-grid">
          {salesData.map((card, i) => (
            <div className="bonus-card" key={i}>
              <p className="bonus-tag">{card.tag}</p>
              <h1 className="bonus-percent">{card.bonus}</h1>
              <p className="bonus-label">{card.label}</p>
            </div>
          ))}
        </div>

        <div className="action-row">
          <button className="purchase-btn">PURCHASE NOW</button>
        </div>

      </div>
    </section>
  );
};

export default TokenAllocation;