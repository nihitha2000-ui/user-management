// src/api/userApi.js
import api from "../services/api";

// Auth
export const loginApi = (credentials) => api.post("/login", credentials);

// Users
export const fetchUsers = (page = 1) => api.get(`/users?page=${page}`);
export const createUser = (data) => api.post("/users", data);
export const updateUser = (id, data) => api.put(`/users/${id}`, data);
export const deleteUser = (id) => api.delete(`/users/${id}`);