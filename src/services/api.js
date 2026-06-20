import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor: Attach JWT Token if present
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor: Flatten backend error messages for easy UI rendering
API.interceptors.response.use(
  (response) => response,
  (error) => {
    // If rate limited, or validation errors failed, or server crashed, format message
    const message = 
      error.response?.data?.message || 
      error.response?.data?.errors?.map(e => e.message).join(', ') ||
      'An unexpected error occurred. Please try again.';
    return Promise.reject(message);
  }
);

export default API;
