 import axios from 'axios'



const API = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL || 'https://fitness-tracker-mern-stack.vercel.app/api',
  withCredentials: true,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const register = (data) => API.post('/register', data);  
export const login = (data) => API.post('/login', data);
export const getProfile = () => API.get('/profile');
export const getusers= () => API.get('/Get-Users');
export const  deleteusers = (id) => API.delete(`deleteUser/${id}`);
export const verifyEmail = (token) => API.get(`/verify-email/${token}`);
export const updateProfile = (data) => API.put('/profile', data);
export const logout = (data) => API.post('/logout');
export const Forgot_Pass = (data) => API.post('/Forgot_Password',data);
export const Check_otp = (data) => API.post('/Check_Otp',data);
export const reset_password = (data) => API.put('/reset-password',data);
export const  getnotification = (data) => API.get('/get-notification',data);
export const  gethistory = (data) => API.get('/get-history',data);
export const  deletehistory = (id) => API.delete(`/delete-history/${id}`);
export const  deletenotification = (id) => API.delete(`/delete-notification/${id}`);
export const  addfeedback = (data) => API.post('/Add-feedback',data);
export const  getfeedback = (data) => API.get('/get-Feedback',data);
export const  deletefeedback = (id) => API.delete(`/delete-feedback/${id}`);
export const  historystatus = (id) => API.delete(`/history/${id}/status`);
