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

  export const createreminder = (data) => API.post('/reminders', data);  
export const getreminder = (data) => API.get('/reminders', data);  
export const getreminderbyid = (id) => API.get(`/reminders/${id}`);
export const deletereminder = (id) => API.delete(`/reminders/${id}`);

export const editreminder = (id,data) => API.put(`/reminders/${id}`,data);
// export const searchNutritionByQuery = async (query) => {
//   return await axios.get(`/nutrition/search?q=${encodeURIComponent(query)}`);
// };


