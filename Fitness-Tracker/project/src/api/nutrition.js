 import axios from 'axios'



const API = axios.create({
  baseURL: import.meta.env.VITE_SERVER_URL || 'https://fitness-tracker-mern-stack.vercel.app//api',
  withCredentials: true,
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

  export const addNutrition = (data) => API.post('nutrition', data);  
export const getnutrition = (data) => API.get('nutrition', data);  
export const getnutritionbyid = (id) => API.get(`/nutrition/${id}`);
export const deletenutrition = (id) => API.delete(`/nutrition/${id}`);
export const editnutrition = (id,data) => API.put(`/nutrition/${id}`,data);
export const searchNutritionByQuery = async (query) => {
  return await axios.get(`/nutrition/search?q=${encodeURIComponent(query)}`);
};


