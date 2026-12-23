import axios from "axios";

// Backend API URL
const API_BASE_URL =
  import.meta.env.VITE_API_URL ||
  "https://task-tracker-backend-yf7p.onrender.com";

// Create Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Automatically attach JWT token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("taskflow_token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Handle API errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      console.error(
        "API Error:",
        error.response.status,
        error.response.data
      );
    } else {
      console.error("Network Error:", error.message);
    }

    return Promise.reject(error);
  }
);

// Authentication services
export const authService = {
  // Register user
  register: async (data) => {
    const response = await api.post("/auth/register", data);
    return response.data;
  },

  // Login user
  login: async (data) =>
