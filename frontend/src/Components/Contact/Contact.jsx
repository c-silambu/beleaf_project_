import React, { useState } from "react";
import axios from "axios"; 

import "./Contact.css";
import leftObject from "../../assets/cont2.png";
import rightObject from "../../assets/cont2.png";

const Contact = () => {
 
  
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: ""
  });


  
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      
      
      const response = await axios.post("http://localhost:5000/api/contact/submit", formData);
      
      if (response.status === 201) {
        alert("Message sent successfully,");
        
        
        setFormData({ fullName: "", email: "", message: "" });
      }
    } catch (err) {
      console.error("Error sending message:", err);
      alert("Something went wrong.");
    }
  };

  return (
    <section className="contact-wrapper">
      <img src={leftObject} alt="" className="floating-obj obj-left" />
      <img src={rightObject} alt="" className="floating-obj obj-right" />

      <div className="contact-container">
        <div className="contact-purple-card">
          <div className="tag-flex-row">
            <span className="purple-arrow">▶</span>
            <p className="sub-tag">GET IN TOUCH</p>
          </div>

          <h2 className="contact-heading">Ask anything from anywhere!</h2>

          <form className="contact-form-layout" onSubmit={handleSubmit}>
            <div className="input-flex-row">
              <div className="field-group">
                <label>Full Name</label>
                <input 
                  type="text" 
                  name="fullName" 
                  placeholder="E.g. Jhon" 
                  value={formData.fullName}
                  onChange={handleChange}
                  required 
                />
              </div>

              <div className="field-group">
                <label>Email address</label>
                <input 
                  type="email" 
                  name="email" 
                  placeholder="info@" 
                  value={formData.email}
                  onChange={handleChange}
                  required 
                />
              </div>
            </div>

            <div className="field-group">
              <label>Message</label>
              <textarea
                name="message"
                placeholder="Let us know"
                value={formData.message}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="submit-action">
              <button type="submit" className="neon-submit-btn">
                ⚡ SUBMIT
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default Contact;