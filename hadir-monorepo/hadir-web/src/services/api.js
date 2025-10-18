import axios from 'axios';

// The base URL for our entire backend API
const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// --- Axios Interceptor ---
// This will run on every request made by this axios instance
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('hadir_token');
    if (token) {
      // Add the token to the Authorization header
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// --- Auth Service Functions ---

export const login = async (email, password) => {
  try {
    const response = await api.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('hadir_token', response.data.token);
    }
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const joinGroup = async (invitationCode) => {
    try {
        const response = await api.post('/groups/join', { invitationCode });
        return response.data;
    } catch (error) {
        throw error.response.data;
    }
};

export const logout = () => {
  localStorage.removeItem('hadir_token');
};

export const getCurrentUserToken = () => {
  return localStorage.getItem('hadir_token');
};

// --- Group Service Functions ---

export const getGroups = async () => {
  try {
    const response = await api.get('/groups');
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const createGroup = async (groupData) => {
  try {
    const response = await api.post('/groups', groupData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};
