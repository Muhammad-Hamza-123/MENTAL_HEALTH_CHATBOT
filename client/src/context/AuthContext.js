import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export const useAuth = () => {
  return useContext(AuthContext);
};

export const AuthProvider = ({ children }) => {
  const [token, setToken] = useState(localStorage.getItem('authToken'));
  const [user, setUser] = useState(null);
  

  // Fetch user data when token is available
  useEffect(() => {
    if (token) {
      const fetchUser = async () => {
        try {
          const response = await axios.get('http://localhost:5000/api/user', {
            headers: { Authorization: `Bearer ${token}` },
          });
          setUser(response.data);
        } catch (error) {
          console.error(error);
        }
      };
      fetchUser();
    }
  }, [token]);

  

  
  const login = (token) => {
    localStorage.setItem('authToken', token);
    setToken(token);
  };

  const logout = () => {
  setToken(null);
  setUser(null);
  localStorage.removeItem('authToken');
};


  return (
    <AuthContext.Provider value={{ token, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
