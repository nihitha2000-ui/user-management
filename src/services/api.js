// src/services/api.js
import axios from "axios";

const api = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || "https://reqres.in/api",
  headers: {
    "x-api-key": process.env.REACT_APP_API_KEY || "",
  },
});

// Handle errors globally
api.interceptors.response.use(
  (response) => response,
  (error) => {
    return Promise.reject(error.response?.data?.error || "Unexpected error");
  }
);

export default api;