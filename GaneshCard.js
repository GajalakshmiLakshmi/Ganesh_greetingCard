import React, { useState } from 'react';
import './GaneshCard.css';

const GaneshCard = () => {
  const [isCardVisible, setIsCardVisible] = useState(false);

  const toggleCard = () => {
    setIsCardVisible(!isCardVisible);
  };

  return (
    <div className="ganesh-card-container">
      {/* Circular Button - Only visible when card is hidden */}
      {!isCardVisible && (
        <div className="button-container">
          <button className="circular-button" onClick={toggleCard}>
            🕉️
          </button>
        </div>
      )}

      {/* Card Component */}
      {isCardVisible && (
        <div className="ganesh-card">
          {/* Close Button */}
          <button className="close-button" onClick={toggleCard}>
            ✕
          </button>
          
          <div className="card-header">
            <div className="ganesh-logo">
              <img 
                src="https://img.freepik.com/premium-photo/illustration-lord-ganesha-ganesh-chaturthi-with-background-ai-generated_852336-12730.jpg?w=2000" 
                alt="Lord Ganesha"
                className="ganesha-image"
              />
            </div>
          </div>
          <div className="card-content">
            <h2 className="greeting">Happy Ganesh Chaturthi</h2>
            <p className="from-text">from</p>
            <div className="tap-academy-logo">
              <img 
                src="https://d2hqh62t23qj3u.cloudfront.net/assets/TAP%20ACADEMY%20WHITE.svg" 
                alt="TAP Academy"
                className="academy-logo"
              />
            </div>
            <p className="blessing">May Lord Ganesha bless you with wisdom, prosperity, and happiness!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GaneshCard;
