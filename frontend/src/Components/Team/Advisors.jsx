import React from 'react';
import './Advisors.css';



import member1 from '../../assets/team1.png';
import member2 from '../../assets/team2.png';
import member3 from '../../assets/team3.png';
import telegramIcon from '../../assets/tel.png';
import youtubeIcon from '../../assets/yt.png';
import veilIcon from '../../assets/phantomledger.png'; 
import secretIcon from '../../assets/secretbyte.png';
import mysticIcon from '../../assets/mystery.png';
import phantomIcon from '../../assets/phantomledger.png';
import mystiChainIcon from '../../assets/secretbyte.png';
import cipherIcon from '../../assets/ciphervault.png';
import mysteryIcon from '../../assets/mystery.png';

const Advisors = () => {
  const advisors = [
    { name: "Javier C. Emerson", role: "FOUNDER", img: member1 },
    { name: "Diego H. Redmond", role: "CEO", img: member2 },
    { name: "Julian T. Beaumont", role: "HEAD ADVISOR", img: member3 }
  ];

  const tickerData = [
    { name: "veilCrypto", price: "-$0.839", color: "red", icon: veilIcon },
    { name: "SecretByte", price: "-$1.315", color: "red", icon: secretIcon },
    { name: "MysticHash", price: "-$1.004", color: "red", icon: mysticIcon },
    { name: "PhantomLedger", price: "-$0.562", color: "red", icon: phantomIcon },
    { name: "MystiChain", price: "+$0.723", color: "cyan", icon: mystiChainIcon },
    { name: "CipherVault", price: "+$0.912", color: "cyan", icon: cipherIcon },
    { name: "SecretByte", price: "-$1.315", color: "red", icon: secretIcon },
    { name: "MYSTERY", price: "", color: "white", icon: mysteryIcon }
  ];

  return (
    <section className="advisors-section">
   
      <div className="black-oval-glow"></div>

      <div className="container">
        <p className="sub-tag">▶ OUR ADVISORS</p>
        <h2 className="section-title">Meet with our avengers</h2>



        <div className="advisors-grid">
          {advisors.map((person, index) => (
            <div className="advisor-card" key={index}>
              <img src={person.img} alt={person.name} className="profile-photo" />
              <div className="advisor-details">
                <p className="role">{person.role}</p>
                <div className="name-social-row">
                  <h3>{person.name}</h3>
                  <div className="social-links">
                    <img src={telegramIcon} alt="TG" className="social-img" />
                    <img src={youtubeIcon} alt="YT" className="social-img" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

   
   
        <div className="ticker-wrapper">
          <div className="ticker-row">
            {tickerData.slice(0, 4).map((coin, i) => (
              <div className="ticker-item" key={i}>
                <img src={coin.icon} alt="" className="coin-circle" />
                <span className="coin-name">{coin.name}</span>
                <span className={`coin-price ${coin.color}`}>{coin.price}</span>
              </div>
            ))}
          </div>
          <div className="ticker-row">
            {tickerData.slice(4).map((coin, i) => (
              <div className="ticker-item" key={i}>
                <img src={coin.icon} alt="" className="coin-circle" />
                <span className="coin-name">{coin.name}</span>
                <span className={`coin-price ${coin.color}`}>{coin.price}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Advisors;