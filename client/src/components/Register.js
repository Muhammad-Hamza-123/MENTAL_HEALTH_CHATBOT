import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password || !name) {
      setError('Please fill in all fields');
      return;
    }

    try {
      const BASE_URL = process.env.REACT_APP_API_BASE_URL || 'https://my-backend-production-192f.up.railway.app';

const response = await fetch(`${BASE_URL}/api/auth/signup`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password, username: name }),
});


      if (response.ok) {
        navigate('/login');
      } else {
        const data = await response.json();
        setError(data.message || 'Something went wrong');
      }
    } catch (err) {
      console.error(err);
      setError('Failed to register. Try again.');
    }
  };

  return (
    <div className="auth-container">
      <form onSubmit={handleSubmit}>
        <h2 className="animated-name">Sign Up</h2>
        
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="text"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Sign Up</button>

        {error && <div className="error-message">{error}</div>}
      </form>

      <p style={{ marginTop: '15px', color: '#2c3e50' }}>
        Already have an account? <a href="/login" className="toggle-link">Login here</a>
      </p>

      <p className="auth-quote">“Your mental health matters. We're here for you.”</p>
    </div>
  );
};

export default Register;
