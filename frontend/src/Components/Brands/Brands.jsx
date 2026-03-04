import React from 'react';
import './Brands.css';

import logo1 from '../../assets/Item6.png'; 
import logo2 from '../../assets/Item5.png';
import logo3 from '../../assets/Item4.png';
import logo4 from '../../assets/Item3.png';
import logo5 from '../../assets/Item2.png';
import logo6 from '../../assets/Item1.png';

const Brands = () => {
  return (
    <section className="brands-section">
      <div className="container">
        <h4 className="brands-title">SUPPORTED BY GLOBAL BRANDS</h4>
        
        <div className="brands-wrapper">
          <div className="brands-grid">
            <img src={logo1} alt="Brand 1" />
            <img src={logo2} alt="Brand 2" />
            <img src={logo3} alt="Brand 3" />
            <img src={logo4} alt="Brand 4" />
            <img src={logo5} alt="Brand 5" />
            <img src={logo6} alt="Brand 6" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Brands;