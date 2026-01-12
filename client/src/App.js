import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Chatbot from './components/Chatbot';
import History from './components/History';
import Login from './components/Login';
import Register from './components/Register'; // Import Register page
import LandingPage from './components/LandingPage'; // Import Landing page
import { AuthProvider, useAuth } from './context/AuthContext'; // Import AuthProvider
import './App.css';
import { Outlet } from 'react-router-dom';

const Layout = () => (
  <div className="app-container">
    <h1 className="animated-title">Mental Health Chatbot</h1>
    <div className="content-area">
      <Outlet /> {/* renders nested routes */}
    </div>
  </div>
);

// Protected Route Component (Ensures User is Logged In)
const ProtectedRoute = ({ children }) => {
  const { token } = useAuth();

  if (!token) {
    return <Navigate to="/" />; // Redirect to landing page if not authenticated
  }

  return children;
};

const App = () => {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Landing page with options */}
          <Route path="/" element={<LandingPage />} />

          {/* Auth routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          {/* Protected Routes */}
          <Route element={<Layout />}>
            <Route
              path="/chat"
              element={
                <ProtectedRoute>
                  <Chatbot />
                </ProtectedRoute>
              }
            />
            <Route
              path="/history"
              element={
                <ProtectedRoute>
                  <History />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 404 Route */}
          <Route path="*" element={<div>Page not found</div>} />
        </Routes>
      </Router>
    </AuthProvider>
  );
};

export default App;
