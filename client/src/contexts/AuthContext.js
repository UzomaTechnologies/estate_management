import React, { createContext, useState, useEffect, useContext } from 'react';
import api from '../services/api'; // Our Axios instance
import { useNavigate } from 'react-router-dom';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // On initial load, try to get user from localStorage and validate token
  useEffect(() => {
    const loadUser = async () => {
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        if (parsedUser && parsedUser.token) {
          // Attempt to validate token by fetching user profile
          try {
            const response = await api.get('/auth/me'); // This uses the token from interceptor
            setUser(response.data);
            console.log('User loaded from localStorage and verified:', response.data.email);
          } catch (error) {
            console.error('Token validation failed or user not found:', error);
            localStorage.removeItem('user'); // Clear invalid token
            setUser(null);
          }
        }
      }
      setLoading(false);
    };

    loadUser();
  }, []); // Run only once on component mount

  // Login function
  const login = async (email, password) => {
    try {
      const response = await api.post('/auth/login', { email, password });
      const userData = response.data;
      localStorage.setItem('user', JSON.stringify(userData)); // Store user in local storage
      setUser(userData);
      console.log('Login successful:', userData.email);
      navigate('/dashboard'); // Redirect to dashboard after login
    } catch (error) {
      console.error('Login failed:', error.response?.data?.message || error.message);
      throw error; // Re-throw to be caught by the component
    }
  };

  // Register function
  const register = async (userData) => {
    try {
      const response = await api.post('/auth/register', userData);
      const newUser = response.data;
      localStorage.setItem('user', JSON.stringify(newUser)); // Log in user immediately after registration
      setUser(newUser);
      console.log('Registration successful:', newUser.email);
      navigate('/dashboard'); // Redirect to dashboard after registration
    } catch (error) {
      console.error('Registration failed:', error.response?.data?.message || error.message);
      throw error;
    }
  };

  // Logout function
  const logout = () => {
    localStorage.removeItem('user');
    setUser(null);
    console.log('User logged out.');
    navigate('/login'); // Redirect to login page after logout
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {!loading && children} {/* Render children only after user loading check */}
    </AuthContext.Provider>
  );
};

// Custom hook to use AuthContext easily
export const useAuth = () => {
  return useContext(AuthContext);
};