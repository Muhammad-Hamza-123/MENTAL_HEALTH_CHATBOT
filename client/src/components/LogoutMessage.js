import React from 'react';
import './LogoutMessage.css';

const LogoutMessage = ({ userName }) => {
  return (
    <div className="logout-message-container fade-in-out">
      <h2>Goodbye, {userName}! 👋</h2>
      <p>Thanks for using our Mental Health Chatbot.💚</p>
      <p>Remember, you're never alone. We're always here when you need support.</p>
      <p>Redirecting you safely... 🌈</p>
    </div>
  );
};

export default LogoutMessage;
