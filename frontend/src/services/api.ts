import axios from "axios";

// Central Axios instance — all requests flow through here
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:8000/api",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor — inject Bearer token from localStorage
API.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("threatx_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — handle 401 globally
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("threatx_token");
      localStorage.removeItem("threatx_user");
      window.location.href = "/";
    }
    return Promise.reject(error);
  }
);

export default API;
