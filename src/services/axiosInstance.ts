import axios from 'axios';
import { api } from './api';

const axiosInstance = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 5000,
});

// Inject Bearer token on every request
axiosInstance.interceptors.request.use(config => {
  const token = api.getAuthToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Unwrap { success, message, data } envelope; handle 401 auto-logout
axiosInstance.interceptors.response.use(
  res => {
    // Safely unwrap the API envelope — fall back to the full response body
    // if the envelope structure is absent (e.g. plain 200 with no wrapper)
    const body = res.data;
    return body && typeof body === 'object' && 'data' in body
      ? body.data
      : body;
  },
  err => {
    if (err.response?.status === 401) {
      api.clearAuth();
      // Dispatch a DOM event so the React Router listener in App.tsx handles navigation
      // This avoids window.location.href which bypasses React Router state
      window.dispatchEvent(new CustomEvent('auth:logout'));
    }
    const message =
      err.response?.data?.message ||
      err.message ||
      'Request failed';
    return Promise.reject(new Error(message));
  }
);

export default axiosInstance;
