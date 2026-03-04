import React from 'react';
import './Features.css';

const Features = () => {
  const featuresData = [
    {
      title: "Lower transaction fee",
      desc: "A decentralized all-in-one platform accessible to consumers & brands with lower transaction fees & operational costs."
    },
    {
      title: "C2C transactions",
      desc: "C2C transactions involve direct exchanges of goods or services between consumers, usually via online platforms."
    },
    {
      title: "Secure & flexibility",
      desc: "Our site provides secure encryption and flexible, customizable options for a safe, personalized experience."
    }
  ];

  return (
    <section className="features-section">
      <div className="features-grid">
        {featuresData.map((item, index) => (
          <div className="feature-card" key={index}>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Features;