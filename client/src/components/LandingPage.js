// client/src/components/LandingPage.js
import React from 'react';
import { Link } from 'react-router-dom';
import './LandingPage.css'; // make sure this CSS file exists

const LandingPage = () => {
  return (
    <div className="landing-container">
      <div className="landing-card">
        <h2 className="animated-title">Welcome to the Mental Health Chatbot</h2>
        <p className="landing-subtitle">Choose an option to continue:</p>
        <div className="landing-buttons">
          <Link to="/Login">
            <button className="landing-btn">Login</button>
          </Link>
          <Link to="/Register">
            <button className="landing-btn">Sign Up</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LandingPage;
