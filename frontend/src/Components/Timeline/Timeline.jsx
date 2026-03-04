import React from 'react';
import './Timeline.css';
import gearImage from '../../assets/Groupq.png'; 

const Timeline = () => {
  const steps = [
    { date: "JANUARY 01, 2025", text: "Creation of the idea of iconic project" },
    { date: "JANUARY 21, 2025", text: "Start of ICO project worldwide" },
    { date: "JANUARY 21, 2025", text: "Launch of the tutorial and resource" },
    { date: "JANUARY 21, 2025", text: "Launch of Iconic mobile version (iOs)" }
  ];

  return (
    <section className="timeline-section">
      <div className="container timeline-container">
        
      
      
        <div className="timeline-left">
          <p className="sub-tag">▶ OUR GOALS</p>
          <h2 className="title">Timeline about details funding & development goals.</h2>
          <div className="image-box">
            <img src={gearImage} alt="3D Gear" className="floating-gear" />
          </div>
        </div>

   
   
        <div className="timeline-right">
          <div className="main-line"></div>
          <div className="steps-list">
            {steps.map((step, index) => (
              <div className="step-item" key={index}>
                <div className="dot"></div>
                <p className="step-date">{step.date}</p>
                <p className="step-text">{step.text}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default Timeline;