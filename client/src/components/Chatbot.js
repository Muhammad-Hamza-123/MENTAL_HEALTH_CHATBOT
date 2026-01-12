import React, { useState, useEffect, useRef } from 'react';
import { useAuth } from '../context/AuthContext';
import LogoutMessage from './LogoutMessage';
import { useNavigate } from 'react-router-dom';

const Chatbot = () => {
  const [messages, setMessages] = useState([]);
  const [userInput, setUserInput] = useState('');
  const [loggingOut, setLoggingOut] = useState(false);
  const { token, user, logout } = useAuth();
  const chatWindowRef = useRef(null);
  const navigate = useNavigate();

  const [showWelcome, setShowWelcome] = useState(false);
  const [welcomeMessage, setWelcomeMessage] = useState('');

  useEffect(() => {
    if (user) {
      // Use whichever user field is available: name, username, or fallback to 'User'
      const displayName = user.name || user.username || 'User';
      setWelcomeMessage(`Hi, ${displayName}! Welcome back 😊`);
      setShowWelcome(true);

      const timer = setTimeout(() => {
        setShowWelcome(false);
      }, 4000); // show for 4 seconds

      return () => clearTimeout(timer);
    }
  }, [user]);

  // Load chat history
  useEffect(() => {
    if (token) {
      fetch(`${process.env.REACT_APP_API_BASE_URL}/api/chat/history`, {
        headers: { Authorization: `Bearer ${token}` },
      })
        .then(res => res.json())
        .then(data => {
          if (Array.isArray(data.history)) {
  const formatted = data.history.map(msg => ({
    sender: msg.sender,
    message: msg.text,
  }));
  setMessages(formatted);
}

          setTimeout(() => chatWindowRef.current?.scrollTo(0, chatWindowRef.current.scrollHeight), 100);
        })
        .catch(console.error);
    }
  }, [token]);
  

  useEffect(() => {
    chatWindowRef.current?.scrollTo(0, chatWindowRef.current.scrollHeight);
  }, [messages]);

  const handleSend = async e => {
    e.preventDefault();
    if (!userInput.trim()) return;

    const newUserMessage = { sender: 'user', message: userInput };
    setMessages(prev => [...prev, newUserMessage]);

    try {
      const response = await fetch(`${process.env.REACT_APP_API_BASE_URL}/api/chat/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ message: userInput }),
      });
      const data = await response.json();
      const botReply = { sender: 'bot', message: data.message || data.reply };
      setMessages(prev => [...prev, botReply]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages(prev => [...prev, { sender: 'bot', message: 'Something went wrong. Please try again.' }]);
    }
    setUserInput('');
  };

  const handleLogout = () => {
    setLoggingOut(true);

    setTimeout(() => {
      logout();
      navigate('/');
    }, 5000); // 5 seconds delay before logout
  };

  if (loggingOut) {
    return <LogoutMessage userName={user?.name || user?.username || 'User'} />;
  }

  return (
    <div className="chatbot-container" style={{ position: 'relative', minHeight: '100vh' }}>
      <div className="chat-header">
        <h2>Mental Health Chatbot</h2>
      </div>

      <div className="chat-window" ref={chatWindowRef} style={{ overflowY: 'auto', height: '70vh', padding: '10px', border: '1px solid #ccc' }}>
        {messages.map((msg, idx) => (
          <div key={idx} className={`chat-message ${msg.sender === 'user' ? 'user-message' : 'bot-message'}`} style={{ margin: '8px 0' }}>
            {msg.message}
          </div>
        ))}
      </div>

      {showWelcome && (
        <div
          style={{
            position: 'absolute',
            top: '60px',
            left: '50%',
            transform: 'translateX(-50%)',
            backgroundColor: '#dff0d8',
            color: '#3c763d',
            padding: '10px 20px',
            borderRadius: '8px',
            fontWeight: 'bold',
            boxShadow: '0 0 10px rgba(0,0,0,0.1)',
            animation: 'fadeInOut 4s forwards',
            zIndex: 1000,
          }}
        >
          {welcomeMessage}
        </div>
      )}

      <form className="input-area" onSubmit={handleSend} style={{ display: 'flex', marginTop: '10px' }}>
        <input
          type="text"
          placeholder="Type your message..."
          value={userInput}
          onChange={e => setUserInput(e.target.value)}
          className="message-input"
          style={{ flex: 1, padding: '8px', fontSize: '16px' }}
        />
        <button type="submit" className="send-button" style={{ padding: '8px 16px', fontSize: '16px' }}>
          Send
        </button>
      </form>

      <div style={{ position: 'absolute', bottom: '10px', left: '50%', transform: 'translateX(-50%)' }}>
        <button
          onClick={handleLogout}
          style={{
            padding: '6px 12px',
            backgroundColor: '#d9534f',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
