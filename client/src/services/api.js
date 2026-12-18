import axios from "axios";
import { clearSession, getToken } from "../utils/storage";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5000/api",
  headers: { "Content-Type": "application/json" },
});

// Attach the JWT to every request
API.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// If the token expired or is invalid, log the user out
API.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthCall = error.config?.url?.startsWith("/auth/");
    if (error.response?.status === 401 && !isAuthCall) {
      clearSession();
      window.location.assign("/login");
    }
    return Promise.reject(error);
  }
);

// Turn any axios error into a readable message
export const getErrorMessage = (err, fallback = "Something went wrong") => {
  if (err.response?.data?.message) return err.response.data.message;
  if (err.request) return "Cannot reach the server. Is the backend running?";
  return fallback;
};

export default API;
