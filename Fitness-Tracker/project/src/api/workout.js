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

  export const AddWorkouts = (data) => API.post('workout', data);  
export const getworkout = (data) => API.get('workout', data);  
export const getworkoutbyid = (id) => API.get(`/workout/${id}`);
export const deleteworkout = (id) => API.delete(`/workout/${id}`);
export const editworkout = (id,data) => API.put(`/workout/${id}`,data);


// export const login = (data) => API.post('/login', data);
// export const getProfile = () => API.get('/profile');
// export const verifyEmail = (token) => API.get(`/verify-email/${token}`);
// export const updateProfile = (data) => API.put('/profile', data);
// export const logout = (data) => API.post('/logout');
// export const Forgot_Pass = (data) => API.post('/Forgot_Password',data);
// export const Check_otp = (data) => API.post('/Check_Otp',data);
// export const reset_password = (data) => API.put('/reset-password',data);
