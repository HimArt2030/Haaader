import axios from 'axios';

const API_URL = 'http://localhost:3000/api/auth'; // The base URL for our backend auth routes

// Create an axios instance
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Login function
 * @param {string} email
 * @param {string} password
 * @returns {Promise<string>} The JWT token
 */
const login = async (email, password) => {
  try {
    const response = await api.post('/login', { email, password });
    if (response.data.token) {
      // Store the token in localStorage upon successful login
      localStorage.setItem('hadir_token', response.data.token);
    }
    return response.data;
  } catch (error) {
    // Axios wraps the error, so we extract the response data
    throw error.response.data;
  }
};

/**
 * Logout function
 */
const logout = () => {
  // Remove the token from localStorage
  localStorage.removeItem('hadir_token');
};

/**
 * Get the current token
 * @returns {string|null} The JWT token or null if it doesn't exist
 */
const getCurrentUserToken = () => {
  return localStorage.getItem('hadir_token');
};

const authService = {
  login,
  logout,
  getCurrentUserToken,
};

export default authService;
