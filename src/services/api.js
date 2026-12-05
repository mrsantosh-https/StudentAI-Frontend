
import axios from "axios";

// API BASE URL
export const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://studentai-backend.ethiodeploy.app/api";

// AXIOS INSTANCE
const api = axios.create({
  baseURL: API_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

// CHECK API URL
console.log("StudentAI API URL:", API_URL);

// REQUEST INTERCEPTOR
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// RESPONSE INTERCEPTOR
api.interceptors.response.use(
  (response) => response,

  (error) => {
    const status = error.response?.status;

    if (status === 401) {
      console.error(
        "401 Unauthorized:",
        error.response?.data
      );

      localStorage.removeItem("token");
    }

    if (status === 403) {
      console.error(
        "403 Forbidden:",
        error.response?.data
      );
    }

    return Promise.reject(error);
  }
);

export default api;
