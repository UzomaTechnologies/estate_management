import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:6000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add the JWT token to headers
api.interceptors.request.use(
  (config) => {
    const user = JSON.parse(localStorage.getItem('user')); // Get user from local storage
    if (user && user.token) {
      config.headers.Authorization = `Bearer ${user.token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor for general error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Handle specific error codes
    if (error.response) {
      if (error.response.status === 401) {
        // Unauthorized - e.g., token expired or invalid
        console.error('Unauthorized access. Redirecting to login...');
        // Optionally dispatch a logout action here if using global state
        // For now, we'll let the specific component handle it or redirect.
      }
      if (error.response.status === 403) {
        // Forbidden - user does not have required role
        console.error('Access forbidden. You do not have permission.');
        // Optionally redirect to an unauthorized page or dashboard
      }
      // You can add more specific error handling here
    }
    return Promise.reject(error);
  }
);

export default api;