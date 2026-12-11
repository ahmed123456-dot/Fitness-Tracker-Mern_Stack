import axios from 'axios';

const API = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL || 'https://fitness-tracker-mern-stack.vercel.app/api',
  withCredentials: true,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const AddtheProgress = (data) => API.post('/progress', data);
export const getprogress = (data) => API.get('/progress', data);
export const getprogressbyid = (id) => API.get(`/progress/${id}`);
export const deleteprogress = (id) => API.delete(`/progress/${id}`);
export const editprogress = (id, data) => API.put(`/progress/${id}`, data);
