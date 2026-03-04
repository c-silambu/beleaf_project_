import React, { useState } from 'react';
import './Platform.css';


import appleImg from '../../assets/ContainerA.png'; 
import androidImg from '../../assets/ContainerB.png';
import windowsImg from '../../assets/ContainerC.png';
import webImg from '../../assets/Link.png';


import plusIcon from '../../assets/Overlay.png'; 
import closeIcon from '../../assets/Background.png';

const Platform = () => {
  const [openIndex, setOpenIndex] = useState(1);

  const faqs = [
    { question: "How does blockchain ensure transaction security?" },
    { 
      question: "How do you store cryptocurrencies securely?", 
      answer: "Once a transaction is recorded in a block and added to the blockchain, it cannot be altered without consensus from the network, ensuring data integrity." 
    },
    { question: "How does blockchain ensure transaction security?" },
    { question: "How does blockchain ensure transaction security?" }
  ];

  const devices = [appleImg, androidImg, windowsImg, webImg];

  return (
    <section className="platform-section">
      <div className="platform-container">
        
     
        <div className="platform-left">
          <div className="tag-row">
            <span className="purple-arrow">▶</span>
            <p className="sub-tag">AVAILABLE PLATFORM</p>
          </div>
          <h2 className="platform-title">Our Iconic is available in multi-device</h2>
          <p className="platform-desc">Try it now for free on iOS, Android, PC, Web.</p>

          <div className="device-grid">
            {devices.map((img, i) => (
              <div className="icon-wrapper" key={i}>
         
                <img src={img} alt="device platform" className="platform-device-img" />
              </div>
            ))}
          </div>
        </div>

        
        <div className="faq-right">
          {faqs.map((faq, index) => (
            <div 
              className={`faq-item ${openIndex === index ? 'active' : ''}`} 
              key={index}
              onClick={() => setOpenIndex(index)}
            >
              <div className="faq-header">
                <img 
                  src={openIndex === index ? closeIcon : plusIcon} 
                  alt="toggle icon" 
                  className="toggle-icon-img" 
                />
                <h4>{faq.question}</h4>
              </div>
              {openIndex === index && faq.answer && (
                <div className="faq-body">
                  <p>{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Platform;